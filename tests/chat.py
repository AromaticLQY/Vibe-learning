"""Browser contract tests. All remote traffic is intercepted. Uses no API quota."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'docs/index.html').as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width, language in [(320, "zh"), (375, "en"), (1280, "en")]:
        page = browser.new_page(viewport={"width": width, "height": 880}, locale=language)
        page.set_default_timeout(4000)
        errors, payloads, pending = [], [], []
        page.on("pageerror", lambda e: errors.append(str(e)))

        def mock(route):
            req = route.request
            payloads.append(json.loads(req.post_data))
            assert req.url.endswith("/portfolio/coach")
            assert req.method == "POST"
            assert req.headers["content-type"].startswith("text/plain")
            assert not {"authorization", "cookie", "referer"} & req.headers.keys()
            if status == 0:
                pending.append(route)
                return
            route.fulfill(status=status, headers={"Access-Control-Allow-Origin": "*"},
                          json={"answer": "<em>Check first</em>"} if status == 200
                          else {"available": False})

        page.route("https://**/*", mock)
        page.route("http://**/*", lambda route: route.abort())
        page.goto(url + "#assistant")
        page.evaluate("S.notes[2]='PRIVATE_NOTE'")
        page.evaluate("S.weekly={0:'PRIVATE_WEEK'}")
        page.select_option("[data-setting=weeks]", "6")
        page.click("[data-ai=example]")
        assert page.input_value("#coachQuestion")
        assert not payloads
        page.fill("#coachQuestion", "example@example.test")
        page.click("#coachSend")
        page.wait_for_selector(".coachWarning")
        assert not payloads
        assert page.evaluate("document.body.scrollWidth<=innerWidth")
        for status in [429, 502]:
            page.fill("#coachQuestion", "A question about seven weeks")
            page.click("#coachSend")
            page.wait_for_selector(".coachWarning")
            assert page.input_value("#coachQuestion") == "A question about seven weeks"
            assert not page.locator(".coachReply").count()
        status = 200
        page.click("#coachSend")
        page.wait_for_selector(".coachReply")
        assert payloads[-1]["language"] == language
        assert "6" in payloads[-1]["context"]
        assert len(payloads[-1]["context"]) <= 900
        assert payloads[-1]["prior"] == ""
        assert not page.locator(".coachReply em").count()
        assert "<em>" in page.inner_text(".coachReply")
        for i in [2,3,4]:
            if i==4:
                page.uncheck("#coachPrior")
            page.fill("#coachQuestion", f"Follow up {i}")
            page.click("#coachSend")
            page.wait_for_selector(f".coachExchange:nth-child({i})")
            if i==2:
                assert "seven weeks" in payloads[-1]["prior"]
            if i==3:
                assert "Follow up 2" in payloads[-1]["prior"]
                assert "seven weeks" not in payloads[-1]["prior"]
            if i==4:
                assert payloads[-1]["prior"] == ""
        assert page.evaluate("document.body.scrollWidth<=innerWidth")
        page.click("[data-ai=edit]")
        page.fill("#coachNote", "Try a prototype")
        assert page.evaluate("!S.weekly[1]")
        page.click("[data-ai=save]")
        page.wait_for_url("**#plan")
        assert page.inner_text(".weekly") == "Try a prototype"
        assert page.evaluate("S.hours===7")
        page.click('nav [data-a="go:8"]')
        assert not page.locator("[data-ai=edit]").count()
        assert not page.locator("#coachPrior").count()
        status = 0
        page.fill("#coachQuestion", "One more question")
        page.click("#coachSend")
        page.click("[data-ai=stop]")
        assert page.input_value("#coachQuestion") == "One more question"
        assert len(pending) == 1
        pending[0].abort()
        page.click("[data-ai=clear]")
        assert not page.locator(".coachReply").count()
        assert all(set(p) == {"language","question","context","prior"} for p in payloads)
        assert "PRIVATE_" not in json.dumps(payloads)
        assert "Try a prototype" not in json.dumps(payloads)
        assert not errors, errors
        print(width, language, "passed")
        page.close()
    browser.close()
