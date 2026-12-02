# [JP] 커버(썸네일): 한국판 커버처럼 별 네 개 장군들이 정면을 보는 컷(첫 장면 한 발 나오기 직후, 말풍선 뜨기 전) + 타이틀 크게, 자막 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8133),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.tag{top:120px!important;font-size:60px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:200px!important;font-size:140px!important;letter-spacing:0!important}
.title2{top:345px!important;font-size:230px!important;letter-spacing:-6px!important}
.title3{top:600px!important;font-size:128px!important;letter-spacing:0!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8133/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))});window.noCap=true;window.thumbMode=true")
    T=pg.evaluate('(async()=>{const tm=await (await fetch("audio/timing.json")).json();return tm[0].ev.step+0.6})()')
    pg.evaluate(f'renderFrame(0,{T})');pg.add_style_tag(content=CSS);pg.evaluate(f'renderFrame(0,{T})')
    pg.screenshot(path='thumb_ENTJ_war_JP.jpg',type='jpeg',quality=92)
    b.close()
