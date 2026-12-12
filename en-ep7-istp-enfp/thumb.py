# 커버(썸네일): 첫 장면(벤치) + 타이틀 크게, 자막·칩 없이
import json,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8146),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
T=float(sys.argv[1]) if len(sys.argv)>1 else 1.6
CSS='''.clock,.cap{display:none!important}
.tag,.title1,.title2{opacity:1!important}
.tag{top:170px!important;font-size:64px!important;padding:8px 34px!important;transform:translateX(-50%)!important}
.title1{top:290px!important;font-size:168px!important;letter-spacing:-4px!important;transform:none!important}
.title2{top:520px!important;font-size:124px!important;letter-spacing:-3px!important;white-space:nowrap!important;transform:none!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8146/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))})")
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')
    pg.screenshot(path='cover_ISTPxENFP_EN.jpg',type='jpeg',quality=92)
    b.close()
