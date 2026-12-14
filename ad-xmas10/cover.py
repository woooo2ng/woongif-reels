# 커버(썸네일): 2,000명 장면 위에 큰 타이틀 + 마감 D-4
from playwright.sync_api import sync_playwright
import json
T=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8124/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming({T['LEAD']},{json.dumps(T['V'])})")
    for f in range(0,73,3): pg.evaluate(f'renderFrame(0,{f/30})')
    pg.evaluate('renderFrame(0,2.42)')
    pg.evaluate("""()=>{const ui=document.getElementById('ui');ui.querySelectorAll('.cap,.shut').forEach(e=>e.remove());
      const d=document.createElement('div');d.innerHTML=`<div class="tag" style="top:580px;background:#e0474f;color:#fff">신청 마감 임박</div>
      <div class="out" style="position:absolute;left:0;right:0;top:660px;text-align:center;font-size:140px;line-height:1.12;letter-spacing:-5px">MBTI<br>소개팅 <span style="color:#ffd84d">D-3</span></div>
      <div style="position:absolute;left:50%;top:1250px;transform:translateX(-50%) rotate(-3deg);white-space:nowrap;background:#ffd84d;border:8px solid #1a1a1a;border-radius:30px;box-shadow:0 12px 0 #1a1a1a;padding:14px 34px;font-weight:900;font-size:58px;color:#1a1a1a">2,000명+ 신청 중 · 문 닫히기 전에!</div>`;ui.appendChild(d)}""")
    pg.screenshot(path='cover.jpg',type='jpeg',quality=92);b.close()
