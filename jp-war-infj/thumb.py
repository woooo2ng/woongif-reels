# 커버(썸네일): 첫 장면 — 두 장군이 국경 가운데서 웃는 가면을 쓴 순간 + 타이틀 크게, 자막·칩 없이
import json,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8133),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
T=float(sys.argv[1]) if len(sys.argv)>1 else None
CSS='''.clock,.cap{display:none!important}
.tag{top:230px!important;font-size:60px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:320px!important;font-size:150px!important;letter-spacing:-4px}
.title2{top:475px!important;font-size:215px!important;letter-spacing:-7px!important}
.title3{top:735px!important;font-size:94px!important;letter-spacing:-3px!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8133/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    if T is None: T=pg.evaluate('(async()=>{const tm=await (await fetch("audio/timing.json")).json();return tm[0].ev.mask+0.42})()')
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')
    pg.evaluate('''()=>{const u=document.getElementById('ui');if(!u.querySelector('.title1'))u.insertAdjacentHTML('beforeend',`<div class="tag">INFJ × WAR</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:#c9a7ff">was INFJ</div><div class="title3 out">and a war broke out?</div>`)}''')
    pg.screenshot(path='cover_INFJ_war_EN.jpg',type='jpeg',quality=92)
    b.close()
