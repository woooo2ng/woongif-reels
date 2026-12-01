# 커버(썸네일): 첫 장면 — 새벽 국경의 '戦争開始ボタン / 絶対に押すな' 팻말과 빨간 버튼 위로 타이틀을 크게, 자막 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8179),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.tag{top:110px!important;font-size:56px!important}
.title1{top:185px!important;font-size:130px!important}
.title2{top:320px!important;font-size:210px!important;letter-spacing:-6px!important}
.title3{top:560px!important;font-size:118px!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8179/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    pg.evaluate('renderFrame(0,1.6)');pg.add_style_tag(content=CSS);pg.evaluate('renderFrame(0,1.6)')
    pg.screenshot(path='thumb_ENTP_war_JP_v2.jpg',type='jpeg',quality=92)
    b.close()
