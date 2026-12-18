# 커버(썸네일): 첫 장면(장관 브리핑) + 타이틀 크게, 자막·칩 없이
import json,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8145),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
T=float(sys.argv[1]) if len(sys.argv)>1 else 1.0
CSS='''.clock,.cap,.tag,.live{display:none!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:250px!important;font-size:122px!important;letter-spacing:-3px}
.title2{top:400px!important;font-size:190px!important;letter-spacing:-4px!important;white-space:nowrap!important}
.title3{top:640px!important;font-size:96px!important;letter-spacing:-3px!important;white-space:nowrap!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8145/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('timing.json')))})")
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')
    pg.screenshot(path='thumb_ESTP_lockdown_JP.jpg',type='jpeg',quality=92)
    b.close()
