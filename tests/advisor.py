"""Offline journey by default. MODEL_URL opts into a real browser model download."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

local = (Path(__file__).resolve().parents[1] / 'docs/index.html').as_uri()
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width, locale in [(375, 'zh-CN'), (1280, 'en-US')]:
        page = browser.new_page(viewport={'width':width,'height':900},locale=locale)
        page.set_default_timeout(4000)
        errors, remote = [], []
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('request', lambda r: remote.append(r.url) if r.url.startswith('http') else None)
        page.goto(local+'#assistant')
        def ask(question):
            page.fill('#ask textarea',question)
            page.press('#ask textarea','Enter')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            assert not errors, errors
        ask('我只有7周，可以申请吗？')
        assert page.evaluate('S.hours===9 && thread.at(-1).idea.weeks===7')
        assert 'Willow' in page.inner_text('#history') or '柳岸' in page.inner_text('#history')
        ask('那 8 周呢？')
        page.click('[data-chat=apply]')
        page.wait_for_url('**#discover')
        assert page.input_value('#weeks')=='8'
        page.click('nav [data-a="go:8"]')
        ask('Switch to data analysis')
        assert page.evaluate('S.route===0')
        page.click('[data-chat=apply]')
        page.wait_for_url('**#plan')
        assert page.evaluate('S.route===3')
        page.click('nav [data-a="go:8"]')
        ask('<img src=x onerror=alert(1)>')
        assert not page.locator('#history img').count()
        page.click('[data-chat=wipe]')
        assert not page.inner_text('#history') and not remote
        page.click('nav [data-a="go:3"]')
        page.click('main [data-chat=review]')
        page.wait_for_url('**#assistant')
        assert page.input_value('#ask textarea')
        page.press('#ask textarea','Enter')
        page.fill('#commitment','Review <i>assumptions</i>')
        page.click('[data-chat=commit]')
        page.wait_for_url('**#plan')
        page.click('main [data-a="go:7"]')
        page.wait_for_url('**#mentor')
        assert 'Review <i>assumptions</i>' in page.inner_text('main')
        page.click('nav [data-a="go:3"]')
        page.click('[data-a=advance]')
        page.click('[data-a=roll]')
        assert 'Review <i>assumptions</i>' in page.inner_text('main')
        page.click('[data-a=reset]')
        page.click('[data-a=clear]')
        assert page.evaluate('!thread.length && !S.weekly')
        assert not errors and not remote
        page.close()
    if os.getenv('MODEL_URL'):
        page = browser.new_page(locale='zh-CN')
        page.goto(os.environ['MODEL_URL']+'#assistant')
        page.click('[data-chat=power]')
        page.wait_for_function("phase==='ready'||phase==='failed'",timeout=600000)
        assert page.evaluate("phase==='ready'")
        page.fill('#ask textarea','我想做产品设计，怎么用图书馆选座做一个作品？')
        page.press('#ask textarea','Enter')
        page.wait_for_function('!!thread.at(-1)?.answer',timeout=310000)
        print(page.input_value('#commitment')[:240],flush=True)
        assert page.evaluate('!S.weekly')
        page.fill('#commitment','<b>画出选座流程</b>')
        page.click('[data-chat=commit]')
        page.wait_for_url('**#plan')
        page.reload()
        assert page.inner_text('.weekly')=='<b>画出选座流程</b>'
        page.click('[data-a=forget]')
        assert not page.locator('.weekly').count()
    browser.close()
print('Planner flow passed')
