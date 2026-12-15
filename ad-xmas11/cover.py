# 커버(썸네일): 2,000명 장면 위에 큰 타이틀 + 마감 D-4
from playwright.sync_api import sync_playwright
import json
T=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8124/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming({T['LEAD']},{json.dumps(T['V'])})")
    for f in range(0,121,3): pg.evaluate(f'renderFrame(0,{f/30})')
    pg.evaluate("""()=>{const ui=document.getElementById('ui');ui.querySelectorAll('.cap,.boom,.counter,.d3').forEach(e=>e.remove());
      const d=document.createElement('div');d.innerHTML=`<div class="tag" style="top:220px;background:#e0474f;color:#fff">크리스마스 매칭</div>
      <div class="out" style="position:absolute;left:0;right:0;top:320px;text-align:center;font-size:150px;line-height:1.12;letter-spacing:-5px"><span style="color:#ffd84d">MBTI 소개팅</span><br>신청 방법</div>
      <div style="position:absolute;left:50%;top:1250px;transform:translateX(-50%) rotate(-3deg);white-space:nowrap;background:#ffd84d;border:8px solid #1a1a1a;border-radius:30px;box-shadow:0 12px 0 #1a1a1a;padding:14px 40px;font-weight:900;font-size:72px;color:#1a1a1a">마감 D-2 · 2,000명+ 신청 중</div>`;ui.appendChild(d)}""")
    pg.screenshot(path='cover.jpg',type='jpeg',quality=92);b.close()
