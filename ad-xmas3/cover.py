# 커버(썸네일) 전용 장면: 신청함 장면 위에 큰 타이틀
from playwright.sync_api import sync_playwright
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8124/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate("setTiming(0.25,[4.3,3,3,3,3,3,6])")
    for f in range(0,121,3): pg.evaluate(f'renderFrame(0,{f/30})')
    pg.evaluate("""()=>{const ui=document.getElementById('ui');ui.querySelectorAll('.toast,.cap').forEach(e=>e.remove());
      const c=ui.querySelector('.counter');c.style.top='1180px';c.style.transform='translateX(-50%) scale(1.15)';
      const d=document.createElement('div');d.innerHTML=`<div class="tag" style="top:230px;background:#e0474f;color:#fff">크리스마스 MBTI 소개팅</div>
      <div class="out" style="position:absolute;left:0;right:0;top:330px;text-align:center;font-size:118px;line-height:1.18;letter-spacing:-4px">MBTI마다<br><span style="color:#ffd84d">신청하는 방법</span>이<br>다르다?!</div>`;ui.appendChild(d)}""")
    pg.screenshot(path='cover.jpg',type='jpeg',quality=92);b.close()
