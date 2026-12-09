# 커버(썸네일): 첫 장면(아파트 외출중) + 타이틀 크게, 자막 없음
import json,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8146),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
T=float(sys.argv[1]) if len(sys.argv)>1 else 1.6
D=json.load(open('audio/timing.json'))
CSS='''.cap{display:none!important}
.tag{display:none!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important;white-space:nowrap!important}
.title1{top:170px!important;font-size:130px!important;letter-spacing:-2px}
.title2{top:330px!important;font-size:330px!important;letter-spacing:-8px!important}
.title3{top:700px!important;font-size:170px!important;letter-spacing:-2px}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8146/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(D['voice'])},{json.dumps(D['capt'])})")
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')
    pg.screenshot(path='thumb_ESTP_JP.jpg',type='jpeg',quality=92)
    b.close()
