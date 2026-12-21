"""Check the public planner's duration decisions, without any model calls.

Run with python tests/availability.py after installing Playwright and Chromium.
CHROMIUM_PATH can point to an existing Chromium executable.
"""

import os
from pathlib import Path

from playwright.sync_api import sync_playwright


STUDIO = (Path(__file__).resolve().parents[1] / "docs/index.html").as_uri()

# Independent answer key for the eight fictional notices. A missing threshold
# must stay unresolved even for a student available for the full sixteen weeks.
NOTICES = (
    (0, "Willow Studio", "柳岸工作室", 8),
    (0, "Field Notes", "田野手记", None),
    (0, "Elm Library", "榆树图书馆", 4),
    (1, "Paper Kite Lab", "纸鸢实验室", 12),
    (1, "Open Methods", "开放方法小组", 6),
    (2, "Greenhouse", "青禾计划", 6),
    (2, "Coast Academy", "海岸学社", None),
    (3, "North Grid", "北格数据", 9),
)


def check_duration(page, zh):
    count = 0
    for path in range(4):
        page.evaluate("path => { S.route = path }", path)
        before = page.evaluate("S")
        for weeks in range(1, 17):
            question = f"我只有 {weeks} 周，能申请吗？" if zh else f"I have {weeks} weeks. Can I apply?"
            idea = page.evaluate("question => suggest(question)", question)
            assert (idea["r"], idea["weeks"]) == (path, weeks), idea
            assert page.evaluate("S") == before, "A preview changed the student's record"
            for route, english, chinese, minimum in NOTICES:
                name = chinese if zh else english
                rows = [line for line in idea["body"].splitlines() if name in line]
                assert len(rows) == int(route == path), (path, name, rows)
                if route != path:
                    continue
                if minimum is None:
                    expected = "需询问时长" if zh else "ask about duration"
                elif weeks >= minimum:
                    expected = "时长符合" if zh else "duration fits"
                else:
                    gap = minimum - weeks
                    expected = f"{gap} 周缺口" if zh else f"{gap} wk short"
                assert rows[0].partition(" — ")[2].split(" · ")[0 if minimum is None else 1] == expected, (name, weeks, expected, rows[0])
                count += 1
    return count


def check_confirmation(page, zh):
    page.reload()
    question = "我只有 6 周" if zh else "I have 6 weeks"
    apply = page.locator("[data-chat=apply]")

    def preview():
        before = page.evaluate("S")
        page.fill("#ask textarea", question)
        page.press("#ask textarea", "Enter")
        apply.wait_for()
        assert page.evaluate("S") == before
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

    preview()
    # Simulate another control changing the record after the button rendered.
    page.evaluate("S.hours = 12")
    apply.click()
    assert page.evaluate("S.hours") == 12, "A stale preview overwrote a newer edit"
    assert page.url.endswith("#assistant")
    preview()
    apply.click()
    page.wait_for_url("**#discover")
    assert page.input_value("#weeks") == "6"
    page.reload()
    assert page.input_value("#weeks") == "6"


def main():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        for locale, width in (("zh-CN", 375), ("en-US", 1280)):
            page = browser.new_page(locale=locale, viewport={"width": width, "height": 900})
            page.set_default_timeout(4000)
            page.route("https://**/*", lambda route: route.abort())
            page.route("http://**/*", lambda route: route.abort())
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.goto(STUDIO + "#assistant")
            zh = locale == "zh-CN"
            count = check_duration(page, zh)
            check_confirmation(page, zh)
            assert not errors, errors
            print(f"{locale}: {count} notice checks, stale edit and confirmed save passed")
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
