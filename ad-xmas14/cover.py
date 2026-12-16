# 커버: 알림이 가득 쌓인 잠금화면 + 큰 타이틀
from playwright.sync_api import sync_playwright
import json
T=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8124/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming({T['LEAD']},{json.dumps(T['V'])})")
    for f in range(0,100,3): pg.evaluate(f'renderFrame(0,{f/30})')
    pg.evaluate("""()=>{const ui=document.getElementById('ui');ui.querySelectorAll('.cap,.boom14').forEach(e=>e.remove());
      const w=ui.querySelector('.phx');w.style.transform='translateY(330px) scale(0.92)';
      const d=document.createElement('div');d.innerHTML=`<div class="tag" style="top:70px;background:#e0474f;color:#fff">크리스마스 MBTI 소개팅</div>
      <div class="out" style="position:absolute;left:0;right:0;top:150px;text-align:center;font-size:138px;line-height:1.1;letter-spacing:-5px">단톡방 <span style="color:#ffd84d">난리 남</span></div>
      <div style="position:absolute;left:50%;top:1640px;transform:translateX(-50%) rotate(-3deg);white-space:nowrap;background:#ffd84d;border:8px solid #1a1a1a;border-radius:30px;box-shadow:0 12px 0 #1a1a1a;padding:14px 40px;font-weight:900;font-size:66px;color:#1a1a1a">3,000명 가까이 신청 · 마감 D-1</div>`;ui.appendChild(d)}""")
    pg.screenshot(path='cover.jpg',type='jpeg',quality=92);b.close()
