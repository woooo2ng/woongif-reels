# 커버(썸네일): 첫 장면 — 창밖 좀비 떼 + 책 읽는 INTJ + 타이틀 크게, 자막·칩 없이
import json,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8134),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
T=float(sys.argv[1]) if len(sys.argv)>1 else None
CSS='''.clock,.cap,.chip2{display:none!important}
.tag{top:230px!important;font-size:60px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:320px!important;font-size:150px!important;letter-spacing:-4px}
.title2{top:475px!important;font-size:215px!important;letter-spacing:-7px!important}
.title3{top:735px!important;font-size:88px!important;letter-spacing:-3px!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8134/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    if T is None: T=1.6
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')
    pg.evaluate('''()=>{const u=document.getElementById('ui');if(!u.querySelector('.title1'))u.insertAdjacentHTML('beforeend',`<div class="tag">INTJ × ZOMBIES</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:#a9b6ff">was INTJ</div><div class="title3 out">and zombies attacked?</div>`)}''')
    pg.screenshot(path='cover_INTJ_zombie_EN.jpg',type='jpeg',quality=92)
    b.close()
