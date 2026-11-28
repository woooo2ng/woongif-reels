# 커버(썸네일): 첫 장면 타이틀이 다 뜬 시점, 자막 없이, 타이틀을 크게
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8129),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.tag{top:300px!important;font-size:60px!important}
.title1{top:400px!important;font-size:150px!important;letter-spacing:-4px}
.title2{top:560px!important;font-size:205px!important;letter-spacing:-7px!important}
.title3{top:810px!important;font-size:104px!important;letter-spacing:-3px!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8129/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    pg.evaluate('renderFrame(0,6.0)');pg.add_style_tag(content=CSS);pg.evaluate('renderFrame(0,6.0)')
    pg.screenshot(path='thumb_ESFP_war_EN.jpg',type='jpeg',quality=92)
    b.close()
