# 커버: 거리 전광판 + 3,000명+ 신청 + 오늘 밤 12시 마감
from playwright.sync_api import sync_playwright
import json
T=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8126/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming({T['LEAD']},{json.dumps(T['V'])})")
    pg.evaluate('renderFrame(1,2.3)')
    pg.evaluate("""()=>{const ui=document.getElementById('ui');ui.innerHTML='';
      ui.innerHTML=`
      <div class="out" style="position:absolute;left:0;right:0;top:130px;text-align:center;font-size:84px;line-height:1.15;letter-spacing:-3px">1차 때 <span style="color:#ffd84d">3,500명</span> 신청한<br>MBTI 소개팅</div>
      <div class="out" style="position:absolute;left:0;right:0;top:370px;text-align:center;font-size:170px;line-height:1.05;letter-spacing:-6px;color:#ffd84d;transform:rotate(-3deg)">막차<br>열었습니다</div>
      <div style="position:absolute;left:50%;top:1600px;transform:translateX(-50%) rotate(-2deg);white-space:nowrap;background:#ffd84d;border-radius:999px;box-shadow:0 14px 34px rgba(0,0,0,.35);padding:18px 50px;font-weight:900;font-size:72px;color:#1a1a1a">내일 밤 12시 마감</div>`}""")
    pg.screenshot(path='cover.jpg',type='jpeg',quality=92);b.close()
