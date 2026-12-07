# 커버(썸네일): 첫 장면(카페) 타이틀을 크게, 자막 없이. 두 사람 얼굴을 가리지 않게 타이틀은 위쪽에
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8209),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.cap{display:none!important}.tag{top:170px!important;font-size:58px!important}
.title1{top:250px!important;font-size:150px!important}
.title2{top:440px!important;font-size:118px!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8209/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))})")
    pg.evaluate('renderFrame(0,1.6)');pg.add_style_tag(content=CSS);pg.evaluate('renderFrame(0,1.6)')
    pg.screenshot(path='cover_ENTPxINFP_EN.jpg',type='jpeg',quality=92)
    b.close()
