import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8215),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e: print('ERR',e))
    pg.goto('http://localhost:8215/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))})")
    pg.evaluate('renderFrame(0,1.0)')
    pg.add_style_tag(content='.cap{display:none!important}.alertb{display:none!important}.tag{top:300px!important}.title1,.title2,.title3{white-space:nowrap!important}.title1{top:400px!important;font-size:130px!important}.title2{top:550px!important;font-size:190px!important}.title3{top:790px!important;font-size:84px!important}')
    pg.screenshot(path='thumb_ISTP_zombie_JP.jpg',type='jpeg',quality=92)
    b.close()
