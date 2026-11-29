import json
from playwright.sync_api import sync_playwright
J=json.load(open('voice.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8132/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(J['VOICE'])},{json.dumps(J['CAPT'])})")
    pg.evaluate('renderFrame(0,2.0)')
    pg.evaluate("""()=>{const c=document.querySelector('.cap');if(c)c.remove();
      const t1=document.querySelector('.title1'),t2=document.querySelector('.title2');
      t1.style.fontSize='132px';t1.style.top='420px';t2.style.fontSize='136px';document.querySelector('.title1').style.letterSpacing='0';t2.style.top='590px';document.querySelector('.tag').style.top='310px';}""")
    pg.screenshot(path='thumb_ISTP_JP.jpg',type='jpeg',quality=92)
    b.close()
