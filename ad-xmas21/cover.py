# 커버: 거리 전광판 + 1,200명+ 신청 + 오늘 밤 12시 마감
from playwright.sync_api import sync_playwright
import json
T=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8141/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming({T['LEAD']},{json.dumps(T['V'])})")
    pg.evaluate('renderFrame(0,2.45)')
    pg.evaluate("""()=>{const ui=document.getElementById('ui');ui.querySelector('.cap').remove();ui.insertAdjacentHTML('beforeend',`<div style="position:absolute;left:50%;top:1330px;transform:translateX(-50%) rotate(-3deg);white-space:nowrap;text-align:center;background:#ffd84d;border:8px solid #1a1a1a;border-radius:34px;box-shadow:0 12px 0 #1a1a1a;padding:16px 46px 20px;font-weight:900;color:#1a1a1a;font-size:62px;line-height:1.25">크리스마스 MBTI 소개팅<br><span style="font-size:82px;color:#d61f45">오늘 밤 12시 마감</span></div>`)}""")
    pg.screenshot(path='cover.jpg',type='jpeg',quality=92);b.close()
