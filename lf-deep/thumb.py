import json,os
from playwright.sync_api import sync_playwright
import threading,http.server,functools
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8164),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
TM=json.load(open('timing.json'));K={s['key']:i for i,s in enumerate(TM)}
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.goto('http://localhost:8164/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate("window.noCap=true");pg.evaluate(f"renderFrame({K['i5']},{TM[K['i5']]['dur']-0.2})")
    pg.evaluate("""(()=>{document.querySelectorAll('.hud,.cap,.lbl').forEach(e=>e.remove());const u=document.getElementById('ui');
      u.insertAdjacentHTML('beforeend','<div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.1) 60%)"></div><div class="out" style="position:absolute;left:90px;top:170px;font-size:110px;line-height:1.15;letter-spacing:-4px;color:#fff;font-weight:900">지구에서<br>가장 깊은 곳에<br>있던 것</div><div style="position:absolute;left:96px;top:620px;background:#ffd84d;color:#2a2100;font-weight:900;font-size:64px;padding:8px 30px;border-radius:16px">10,898m에서 발견됨</div>')})()""")
    pg.screenshot(path='thumbnail_deep.jpg',type='jpeg',quality=92);b.close()
