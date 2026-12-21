"""Run with Python and Playwright Chromium installed."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / "docs/practice.html").as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for width, locale in [(375, "zh-CN"), (1280, "en-US")]:
        page = browser.new_page(locale=locale, viewport={"width":width,"height":800})
        page.set_default_timeout(3000)
        page.goto(url)
        page.click("#start")
        page.click("form button")
        assert page.locator("progress").get_attribute("value") == "1"
        for i, values in enumerate([(0,12,0),(1,8,1),(1,10,0),(0,6,1)]):
            for j,v in enumerate(values):
                selector = f'input[name="q{j}"][value="{v}"]'
                page.check(selector)
                if i == j == 0:
                    page.click("#lang")
                    assert page.is_checked(selector)
                    page.click("#lang")
            assert page.evaluate("document.body.scrollWidth <= innerWidth")
            page.click("form button")
        assert page.inner_text("h1") == "12 / 12"
        assert page.evaluate("score(cases()[0],[1,8,1])") == 0
        assert page.evaluate("score(cases()[1],[1,8,0])") == 2
        page.click("#reset")
        assert page.evaluate("answers.length") == 0
        print(locale, "passed")
        page.close()
    browser.close()
