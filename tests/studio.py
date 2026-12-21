"""Exercise the public journey in both languages, including persistence."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os

url = (Path(__file__).resolve().parents[1] / 'docs/index.html').as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width, locale in [(1280, 'en-US'), (375, 'zh-CN')]:
        page = browser.new_page(viewport={'width':width,'height':920},locale=locale)
        page.set_default_timeout(2500)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(url)
        def check():
            assert not errors, errors
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),page.url
        def click(key):
            page.locator(f'[data-a="{key}"]').first.click()
            if key.startswith('go:'):
                page.wait_for_function('n=>document.querySelector(".active").dataset.a===n',arg=key)
            check()
        check()
        if os.getenv('CAPTURE'):
            page.screenshot(path='/tmp/home'+str(width)+'.png')
        click('advise:1')
        assert page.locator('main .item').count() >= 3
        click('advise:2')
        assert page.locator('main [data-a^="route:"]').count()==3
        click('advise:0')
        assert page.evaluate('!S.busy')
        click('short')
        assert page.evaluate('S.busy')
        click('busy')
        for i in range(8):
            click('go:'+str(i))
        click('ask')
        click('add:2')
        click('busy')
        click('proof:2')
        page.fill('#note','<b>sample</b>')
        click('draft:2')
        assert page.evaluate('!S.proof[2]')
        click('advance')
        click('roll')
        click('proof:2')
        click('confirm:2')
        page.reload()
        assert page.evaluate('count(route())===3 && S.week===2')
        click('go:4')
        assert '<b>sample</b>' in page.inner_text('main')
        with page.expect_download() as download: click('export')
        assert 'sample' in Path(download.value.path()).read_text()
        click('go:1')
        click('route:1')
        click('switch:1')
        assert page.evaluate('count(route())===2 && !!S.proof[2]')
        click('go:5')
        page.select_option('#weeks','7')
        click('save:0')
        click('track:0')
        assert not page.locator('[data-a="next:0"]').count()
        click('go:5')
        page.select_option('#weeks','8')
        page.select_option('#filter','maybe')
        assert page.locator('main section').count()==2
        click('go:6')
        for n in range(3): click('next:0')
        assert page.evaluate('S.applications[0]===4')
        click('reset')
        click('clear')
        assert page.evaluate('S.week===1 && count(route())===2')
        print(locale,'passed')
        page.close()
    browser.close()
