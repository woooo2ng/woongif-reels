# [JP] 커버(썸네일): 첫 장면 부감 — 격자 INTJ 군대 vs 제각각 INTP 군대 + 타이틀 크게, 자막·칩 없이
import json,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8139),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
T=float(sys.argv[1]) if len(sys.argv)>1 else None
CSS='''.clock,.cap,.vig2,.timer{display:none!important}
.tag{top:150px!important;font-size:62px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:240px!important;font-size:150px!important;letter-spacing:-2px;line-height:1.08!important;white-space:nowrap}
.title1 span{font-size:96px!important}
.title2{top:570px!important;font-size:150px!important;letter-spacing:-2px!important;white-space:nowrap}
.title3{top:760px!important;font-size:124px!important;letter-spacing:0!important;white-space:nowrap}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8139/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    if T is None: T=1.2
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')

    pg.screenshot(path='thumb_INTJ_INTP_war_JP.jpg',type='jpeg',quality=92)
    b.close()
