# [JP] 커버(썸네일): 작전 지도 테이블 앞 장군 컷(첫 장면, 말풍선 뜨기 직전) + 타이틀 크게, 자막 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8133),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.tag{top:960px!important;font-size:60px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:1040px!important;font-size:140px!important;letter-spacing:0!important}
.title2{top:1195px!important;font-size:215px!important;letter-spacing:-6px!important}
.title3{top:1460px!important;font-size:118px!important;letter-spacing:0!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8133/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true")
    T=pg.evaluate('(async()=>{const tm=await (await fetch("audio/timing.json")).json();return 0.25+tm[0].lines.g1[0]-0.1})()')
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')
    pg.screenshot(path='thumb_ESTJ_war_JP.jpg',type='jpeg',quality=92)
    b.close()
