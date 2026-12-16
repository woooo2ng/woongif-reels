# 커버: 위에서 본 하트 인파 + 큰 타이틀 + 오늘 밤 12시 마감
from playwright.sync_api import sync_playwright
import json
T=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8125/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming({T['LEAD']},{json.dumps(T['V'])})")
    pg.evaluate('renderFrame(4,2.2)')
    pg.evaluate("""()=>{const ui=document.getElementById('ui');ui.innerHTML='';
      ui.innerHTML=`<div class="tag" style="top:200px;background:#e0474f;color:#fff">크리스마스 매칭</div>
      <div class="out" style="position:absolute;left:0;right:0;top:290px;text-align:center;font-size:120px;line-height:1.12;letter-spacing:-4px"><span style="color:#ffd84d;font-size:150px">3,000명</span><br>가까이 신청한<br><span style="color:#ffd84d">MBTI 소개팅</span></div>
      <div style="position:absolute;left:50%;top:1620px;transform:translateX(-50%) rotate(-3deg);white-space:nowrap;background:#ffd84d;border:8px solid #1a1a1a;border-radius:30px;box-shadow:0 12px 0 #1a1a1a;padding:14px 40px;font-weight:900;font-size:76px;color:#1a1a1a">오늘 밤 12시 마감</div>`}""")
    pg.screenshot(path='cover.jpg',type='jpeg',quality=92);b.close()
