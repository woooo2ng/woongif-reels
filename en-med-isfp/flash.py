import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
from PIL import Image
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8141),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8141/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.1,{json.dumps(json.load(open('voice.json')))});window.noCap=true");pg.evaluate('renderFrame(0,5.6);window.noCap=true;document.querySelectorAll(".cap,.chip,.tag,.title1,.title2,.title3").forEach(e=>e.style.display="none")')
    pg.screenshot(path='/tmp/claude-0/f.png');b.close()
Image.open('/tmp/claude-0/f.png').convert('RGB').crop((40,320,1080,1360)).resize((430,430)).save('img/flash.jpg',quality=92)
