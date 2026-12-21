"""Run the comparison UI offline with disposable fixtures and the shared scorer."""
import json
import os
import tempfile
import shutil
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/'evals'))
from compare import DOCS, KEY, bundle, evaluate, load


def fixture():
    rows = [dict(id=k, **v) for k, v in KEY.items()]
    constant = [dict(id=k, verdict='yes', source='A') for k in KEY]
    return {
        'model': 'fixture',
        'date': 'TEST',
        'prompts': {'direct':'<em>literal</em>', 'evidence':'case'},
        'runs': [
            {'model':'fixture-alpha', 'condition':'direct', 'rows':constant, 'ms':456},
            {'model':'fixture-alpha', 'condition':'evidence', 'rows':rows},
            {'model':'fixture-beta', 'condition':'direct', 'rows':rows[:-1]},
            {'model':'fixture-beta', 'condition':'evidence', 'rows':[], 'error':'timeout'},
        ],
    }


assert bundle() == (DOCS/'cases.js').read_text()
with tempfile.TemporaryDirectory() as td, sync_playwright() as p:
    target = Path(td)
    for name in ('results.html', 'results.js', 'cases.js'):
        shutil.copyfile(DOCS/name, target/name)
    (target/'runs.js').write_text('window.MIX_RUNS = '+json.dumps(fixture())+';')
    data=load(target/'runs.js')
    calc=evaluate(data)['models']
    assert calc[0]['direct']['joint_correct']==2
    assert len(calc[0]['matched']['gains'])==22
    assert calc[1]['matched']['n']==0
    try:
        evaluate(dict(runs=data['runs']+data['runs'][:1]))
        raise AssertionError('Duplicate batch accepted')
    except ValueError:
        pass
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width,locale in ((320,'en-US'), (375,'zh-CN'), (1280,'en-US')):
        page=browser.new_page(viewport={'width':width,'height':950},locale=locale)
        page.set_default_timeout(3000)
        errors,network=[],[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('request',lambda r: network.append(r.url) if r.url.startswith('http') else None)
        page.goto((target/'results.html').as_uri())
        def check():
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), width
            assert not errors and not network, (errors,network)
        check()
        assert page.locator('.totals strong').all_inner_texts()==['2/24','24/24']
        assert page.locator('#pair .wrong').count()>=1
        assert page.locator('[data-item]').count()==22
        page.click("details:has([data-item]) summary")
        page.locator("[data-item]").first.click()
        page.check('#baseline')
        check()
        page.click('#language')
        page.select_option('#lang','zh')
        page.select_option('#topic','missing')
        assert '实验室' in page.inner_text('#pair')
        page.click('details:has(#batch) summary')
        assert not page.locator('pre em').count()
        check()
        page.click('[data-model="1"]')
        assert page.locator('.totals strong').all_inner_texts()==['—','—']
        check()
        with page.expect_download() as dl:
            page.click('#export')
        assert json.loads(Path(dl.value.path()).read_text()) == data
        page.close()
        print(width,locale,'passed')
    browser.close()
