import os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
def page(p):
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()))
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('console',lambda m:print('CONSOLE',m.text) if m.type=='error' else None);pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html');pg.wait_for_function('window.ready===true',timeout=60000);import json;pg.evaluate(f'setTiming(0.1,{json.dumps(json.load(open("voice.json")))})');return b,pg
