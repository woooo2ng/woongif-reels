import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8211),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
TM=json.load(open('timing.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8211/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    for l in TM['lines']:
        for part in l['parts']:
            r=pg.evaluate('''(t)=>{const e=document.createElement('div');e.className='cap out';e.style.visibility='hidden';e.textContent=t;ui.appendChild(e);const h=e.getBoundingClientRect().height;const lh=parseFloat(getComputedStyle(e).lineHeight);
            const rg=document.createRange();rg.selectNodeContents(e);const rects=[...rg.getClientRects()].map(r=>Math.round(r.top));const n=new Set(rects).size;
            const w=[...rg.getClientRects()].map(r=>Math.round(r.width));ui.removeChild(e);return [n,w]}''',part)
            print(r[0],r[1],part)
    b.close()
