#!/usr/bin/env python3
"""Browser smoke test: opens every page of every exam in headless Chromium, clicks through each feature,
and fails on any JavaScript error, failed request or unmounted demo. Saves screenshots to tools/shots/.

    python3 tools/smoke.py            (needs: pip install playwright && playwright install chromium,
                                       or a system Chrome at /usr/bin/google-chrome)
"""
import json, os, re, subprocess, sys, time, socket
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, 'tools', 'shots')
os.makedirs(SHOTS, exist_ok=True)

course = json.loads(subprocess.check_output(['node', '-e', '''
const vm = require("vm"), fs = require("fs"), w = {};
vm.runInNewContext(fs.readFileSync(process.argv[1], "utf8"), { window: w });
console.log(JSON.stringify(w.COURSE));''', os.path.join(ROOT, 'course.js')]))

s = socket.socket(); s.bind(('', 0)); PORT = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
BASE = f'http://localhost:{PORT}/'
problems = []

def launch(p):
    for path in ('/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'):
        if os.path.exists(path):
            return p.chromium.launch(executable_path=path, args=['--no-sandbox'])
    return p.chromium.launch()

try:
    with sync_playwright() as p:
        b = launch(p)
        for width in (1280, 390):
            c = b.new_context(viewport={'width': width, 'height': 900})
            c.route(re.compile(r'fonts\.(googleapis|gstatic)\.com'), lambda r: r.abort())
            pg = c.new_page()
            where = {'url': ''}
            pg.on('pageerror', lambda e: problems.append(f'{where["url"]}: JS error: {e}'))
            pg.on('console', lambda m: m.type in ('error', 'warning') and 'net::ERR_FAILED' not in m.text and problems.append(f'{where["url"]}: console {m.type}: {m.text}'))
            pg.on('requestfailed', lambda r: 'fonts.g' not in r.url and problems.append(f'{where["url"]}: failed request {r.url}'))
            pg.on('response', lambda r: r.status >= 400 and problems.append(f'{where["url"]}: HTTP {r.status} {r.url}'))
            pg.on('dialog', lambda d: d.accept())

            def go(u):
                where['url'] = u
                pg.goto(BASE + u)
                pg.wait_for_timeout(250)

            go('index.html'); pg.wait_for_timeout(1500); pg.screenshot(path=f'{SHOTS}/course_{width}.png', full_page=True)
            for e in course['exams']:
                x = e['id']
                pages = ['index.html', 'read.html', 'flashcards.html', 'quiz.html', 'exam.html'] + (['review.html'] if e.get('review') else [])
                for page in pages:
                    go(f'{x}/{page}')
                    if width == 1280 or page == 'index.html':
                        pg.wait_for_timeout(1300 if page == 'index.html' else 0)
                        pg.screenshot(path=f'{SHOTS}/{x}_{page[:-5]}_{width}.png', full_page=True)
                if width != 1280:
                    continue
                # Read: every demo mounts and its first controls respond
                go(f'{x}/read.html')
                nd, nm = pg.locator('.demo').count(), pg.locator('.demo .demo-head').count()
                if nd != nm: problems.append(f'{x}/read.html: {nm} of {nd} demos mounted')
                for i in range(nd):
                    btns = pg.locator('.demo').nth(i).locator('.demo-controls .demo-btn, .demo-modes .demo-btn')
                    for k in range(min(btns.count(), 4)):
                        btns.nth(k).click()
                    for sl in pg.locator('.demo').nth(i).locator('input[type=range]').all():
                        sl.fill(sl.get_attribute('max') or '1')
                pg.wait_for_timeout(600)
                # Flashcards
                go(f'{x}/flashcards.html'); pg.click('#card'); pg.click('#got')
                # Quiz: every topic, answer everything with the first option
                go(f'{x}/quiz.html')
                pg.select_option('#length', 'all')
                topics = pg.locator('#topic-list button').count()
                for t in range(topics - 1):
                    go(f'{x}/quiz.html'); pg.select_option('#length', 'all'); pg.locator('#topic-list button').nth(t).click()
                    for _ in range(400):
                        if pg.is_visible('#results'): break
                        pg.locator('#options .option').first.click()
                        if pg.is_visible('#check'): pg.click('#check')
                        pg.click('#next')
                # Exam: every version start to results
                go(f'{x}/exam.html')
                nv = pg.locator('#versions button').count()
                for v in range(nv):
                    go(f'{x}/exam.html'); pg.locator('#versions button').nth(v).click(); pg.click('#begin')
                    n = pg.locator('#questions .exam-q').count()
                    for i in range(n): pg.locator(f'#q-{i} .option').first.click()
                    pg.click('#submit'); pg.wait_for_selector('#results:not([hidden])')
                    pg.click('#review-filter [data-f="all"]')
                    if pg.locator('#review .exam-q').count() != n: problems.append(f'{x} exam version {v}: review incomplete')
                    if v == 0: pg.screenshot(path=f'{SHOTS}/{x}_results_{width}.png')
                print(f'{x}: {nd} demos, {topics - 1} quiz topics, {nv} exam versions checked')
            c.close()
        b.close()
finally:
    srv.terminate()

problems = list(dict.fromkeys(problems))
for m in problems: print('PROBLEM:', m)
print(f'{len(problems)} problems. Screenshots in tools/shots/')
sys.exit(1 if problems else 0)
