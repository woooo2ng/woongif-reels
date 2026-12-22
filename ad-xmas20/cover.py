# 커버: 거리 전광판 + 1,200명+ 신청 + 오늘 밤 12시 마감
from playwright.sync_api import sync_playwright
import json
T=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8140/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming({T['LEAD']},{json.dumps(T['V'])})")
    pg.evaluate('renderFrame(0,4.4)')
    pg.evaluate("""()=>{const ui=document.getElementById('ui');ui.innerHTML='';
      ui.innerHTML=`
      <div class="out" style="position:absolute;left:0;right:0;top:150px;text-align:center;font-size:120px;line-height:1.12;letter-spacing:-4px">크리스마스<br><span style="color:#ffd84d">MBTI 소개팅</span><br><span style="color:#ffd84d;font-size:150px">1,200명+</span> 신청</div>
      <div style="position:absolute;left:50%;top:1620px;transform:translateX(-50%) rotate(-3deg);white-space:nowrap;background:#ffd84d;border:8px solid #1a1a1a;border-radius:30px;box-shadow:0 12px 0 #1a1a1a;padding:14px 40px;font-weight:900;font-size:76px;color:#1a1a1a">오늘 밤 12시 마감</div>`}""")
    pg.screenshot(path='cover.jpg',type='jpeg',quality=92);b.close()
