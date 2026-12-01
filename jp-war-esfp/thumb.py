# 커버(썸네일): 첫 장면 타이틀(넓은 화면, 폰 든 병사들)을 크게, 자막 없이. 장군 얼굴을 가리지 않게 타이틀을 위로
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8129),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.tag{top:200px!important;font-size:56px!important}
.title1{top:280px!important;font-size:138px!important}
.title2{top:420px!important;font-size:225px!important;letter-spacing:-6px!important}
.title3{top:690px!important;font-size:122px!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8129/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    pg.evaluate('renderFrame(0,2.6)');pg.add_style_tag(content=CSS);pg.evaluate('renderFrame(0,2.6)')
    pg.screenshot(path='thumb_ESFP_war_JP.jpg',type='jpeg',quality=92)
    b.close()
