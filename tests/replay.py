"""Stored dialogue, rule card and optional service check. Remote traffic is mocked."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

docs = Path(__file__).resolve().parents[1] / "docs"
log = json.loads((docs / "dialogue.js").read_text().split(" = ", 1)[1].strip().removesuffix(";"))
assert len(log["runs"]) == 3
assert len({x["sha256"] for x in log["runs"]}) == 3
for run in log["runs"]:
    assert len(run["turns"]) == 3
    assert all(t["finish"] == "stop" and t["answer"].strip() for t in run["turns"])
    assert run["turns"][1]["answer"].startswith("Yes")
    assert [t["question"] for t in run["turns"]] == [t["question"] for t in log["runs"][0]["turns"]]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for lang, width in [("en", 320), ("zh", 375), ("en", 1280)]:
        page = b.new_page(locale=lang, viewport={"width": width, "height": 900})
        page.set_default_timeout(4000)
        calls, errors = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))

        def service(route):
            r = route.request
            calls.append(r.method)
            assert r.method == "GET" and r.post_data is None
            assert r.url.endswith("/portfolio/coach")
            assert all(name not in r.headers for name in ["cookie", "authorization", "referer"])
            route.fulfill(headers={"Access-Control-Allow-Origin": "*"}, json={"available": len(calls) == 2})

        page.route("https://**/*", service)
        page.goto((docs / "index.html").as_uri() + "?replay=1#assistant")
        page.wait_for_selector(".recorded")
        assert page.locator(".checkItem").count() == 3
        for i, run in enumerate(reversed(log["runs"])):
            page.select_option("#checkpoint", str(i))
            for j, turn in enumerate(run["turns"]):
                page.locator(f".replayTabs [data-turn='{j}']").click()
                assert page.inner_text(".savedAnswer").strip() == turn["answer"].strip()
                page.click("[data-judge='1']")
                assert page.inner_text(".replayPane [role=status]").strip()
                assert page.evaluate("document.body.scrollWidth <= innerWidth")
        page.click("[data-ai=swap]")
        assert page.evaluate("S.hours === 7 && coachScenario().weeks === 8")
        assert page.locator(".checkDuration.ready").count() == 2
        assert not page.evaluate("S.proof[2]")
        page.locator(".checkItem summary").first.click()
        page.locator("[data-ai=check]").first.click()
        assert "8" in page.input_value("#coachQuestion")
        page.evaluate("S.weekly={1:'SECRET_TEST'}")
        page.fill("#coachQuestion", "What can change?")
        assert "SECRET_TEST" not in page.input_value("#copyBrief")
        assert "What can change?" in page.input_value("#copyBrief")
        assert not calls
        for expected in ["offline", "ready"]:
            page.click("[data-ai=probe]")
            page.wait_for_function("v => serviceState === v", arg=expected)
        assert calls == ["GET", "GET"] and not errors, (calls, errors)
        assert page.input_value("#coachQuestion") == "What can change?"
        assert page.evaluate("document.body.scrollWidth <= innerWidth")
        page.evaluate("S.weekly={}")
        page.click("#proposeWeek")
        page.fill("#auditNote", "Check the threshold")
        assert not page.evaluate("S.weekly[1]")
        page.click("#saveAuditNote")
        page.wait_for_url("**#plan")
        assert page.inner_text(".weekly") == "Check the threshold"
        assert page.evaluate("S.hours === 7 && !S.proof[2]")
        page.close()
        print(lang, width, "OK")
    b.close()
