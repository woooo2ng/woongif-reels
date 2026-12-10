# 커버(썸네일): 장면 5 = 벚꽃 공원 + 방망이 든 INFP와 구조대 조끼 좀비 + 타이틀 크게
import json,os,sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8147),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
OUT=sys.argv[1] if len(sys.argv)>1 else 'thumb_INFP_zombie_JP.jpg'
CSS='''.cap,.chip2{display:none!important}
.tag{top:200px!important;font-size:60px!important;white-space:nowrap!important;opacity:1!important;transform:translateX(-50%)!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:290px!important;font-size:135px!important;letter-spacing:-3px}
.title2{top:440px!important;font-size:200px!important;letter-spacing:-6px!important}
.title3{top:690px!important;font-size:86px!important;letter-spacing:-2px!important;white-space:nowrap!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8147/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    pg.evaluate('renderFrame(5,1.2)');pg.add_style_tag(content=CSS);pg.evaluate('renderFrame(5,1.2)')
    pg.screenshot(path=OUT,type='jpeg',quality=92)
    b.close()
