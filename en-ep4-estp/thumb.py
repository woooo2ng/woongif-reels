# 커버(썸네일): 첫 장면(영화관 2배속) + 타이틀 크게, 자막·칩 없이
import json,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8146),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
T=float(sys.argv[1]) if len(sys.argv)>1 else 1.3
CSS='''.clock,.cap{display:none!important}
.tag{display:none!important}
.title1,.title2{opacity:1!important;transform:none!important}
.title1{top:150px!important;font-size:116px!important;letter-spacing:-3px}
.title2{top:300px!important;font-size:150px!important;letter-spacing:-5px!important;white-space:nowrap!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8146/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps([2.508,3.709,4.676,5.407,6.191,6.426,4.206,6.269,5.251])})")
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')
    pg.screenshot(path='cover_ESTP_EN.jpg',type='jpeg',quality=92)
    b.close()
