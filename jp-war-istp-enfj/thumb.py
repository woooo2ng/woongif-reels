# [JP] 커버(썸네일): 첫 장면 좌우 분할(이어폰 ISTP vs 돌진하는 ENFJ 대군, VS) + 타이틀 크게, 자막 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8133),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.tag{top:105px!important;font-size:62px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:190px!important;font-size:162px!important;letter-spacing:-3px!important;line-height:1.05!important}
.title1 span{font-size:104px!important}
.title2{top:495px!important;font-size:162px!important;letter-spacing:-3px!important}
.title3{top:660px!important;font-size:132px!important;letter-spacing:0!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8133/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    pg.evaluate('renderFrame(0,1.2)');pg.add_style_tag(content=CSS);pg.evaluate('renderFrame(0,1.2)')
    pg.screenshot(path='thumb_ISTP_ENFJ_war_JP.jpg',type='jpeg',quality=92)
    b.close()
