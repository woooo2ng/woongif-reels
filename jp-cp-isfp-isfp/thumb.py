# 커버: 첫 장면 끝(같은 기둥 뒤에서 둘이 동시에 빼꼼 「…！」) + 큰 타이틀, 자막·칩 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8233),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.cap,.clock{display:none!important}.tag{top:150px!important;font-size:58px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1{top:230px!important;font-size:128px!important;opacity:1!important;transform:none!important}
.title2{top:400px!important;font-size:150px!important;opacity:1!important;transform:none!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8233/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))})")
    pg.evaluate('renderFrame(0,12.47)');pg.add_style_tag(content=CSS);pg.evaluate('renderFrame(0,12.47)')
    pg.screenshot(path='thumb_ISFPxISFP_JP.jpg',type='jpeg',quality=92)
    b.close()
