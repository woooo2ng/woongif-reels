import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8139),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920});g.goto('http://localhost:8139/index.html');g.wait_for_function('window.ready===true',timeout=60000)
    g.evaluate(f"setTiming(0.1,{json.dumps(json.load(open('voice.json')))})");g.evaluate('renderFrame(5,0)');g.screenshot(path='thumb_INTP_edo_JP.jpg',type='jpeg',quality=92);b.close()
