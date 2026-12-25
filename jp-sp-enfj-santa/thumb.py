import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8213),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e: print('ERR',e))
    pg.goto('http://localhost:8213/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('timing.json')))})")
    pg.evaluate('renderFrame(0,2.2)')
    pg.add_style_tag(content='.cap{display:none!important}.tag{top:240px!important}.title1,.title2,.title3{white-space:nowrap!important}.title1{top:320px!important;font-size:118px!important}.title2{top:445px!important;font-size:150px!important}.title3{top:590px!important;font-size:112px!important}')
    pg.screenshot(path='cover_ENFJ_SANTA_EN.jpg',type='jpeg',quality=92)
    b.close()
