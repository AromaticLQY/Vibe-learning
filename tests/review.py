"""Exercise locked advice, transfer, timing and local-only exports."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / "docs/review.html").as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for locale, width, delayed in (("zh-CN", 375, True), ("en-US", 1280, False)):
        page = browser.new_page(locale=locale, viewport={"width": width, "height": 900})
        page.set_default_timeout(3000)
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.on("request", lambda req: errors.append(req.url) if req.url.startswith("http") else None)
        page.goto(url)
        def submit(*answers):
            for i, value in enumerate(answers):
                page.locator(f'[name=q{i}][value="{value}"]').check()
            page.click("#lock")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            assert not errors, errors

        page.locator("[name=q0]").first.check()
        page.click("#lang")
        assert page.locator("[name=q0]").first.is_checked()
        page.click("#lang")
        assert page.locator(".sample").count() == 0
        submit(1, 1)
        assert page.locator(".sample").count() == 1
        submit(0, 0, 1)
        submit(1, 1)
        submit(1, 1, 2)
        page.click("#save")
        page.reload()
        if delayed:
            page.evaluate("Date.now=()=>new Date().getTime()+8*86400000")
            page.click("#lang")
        page.click("#transfer")
        assert not page.locator(".sample").count()
        submit(1, 1, 0)
        assert not page.locator(".score").count()
        submit(0, 0, 1)
        assert page.locator(".miss").count() == 1
        with page.expect_download() as download:
            page.click("#export")
        log = json.loads(Path(download.value.path()).read_text())
        assert log["timing"] == ("delayed" if delayed else "immediate")
        assert log["cases"][0]["changed_decision"]
        assert log["cases"][-1]["decision_ok"] and not log["cases"][-1]["reason_ok"]
        assert not page.evaluate("localStorage.getItem('mixyouth.review.v1')")
        assert not errors, errors
        page.close()
        print(locale, "passed")
    browser.close()
