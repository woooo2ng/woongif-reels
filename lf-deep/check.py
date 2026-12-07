import json,os
from playwright.sync_api import sync_playwright
import threading,http.server,functools
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8163),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
TM=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.on('pageerror',lambda e: print('ERR',e))
    pg.goto('http://localhost:8163/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    for si,s in enumerate(TM):
        for f in [0.05,0.5,0.97]:
            t=s['dur']*f;pg.evaluate(f'renderFrame({si},{t})')
            w=pg.evaluate("(()=>{const c=document.querySelector('.cap');return c&&getComputedStyle(c).opacity>0.5?c.getBoundingClientRect().width:0})()")
            if w>1780:print('WIDE',s['key'],round(t,1),w)
    # 모든 자막 조각 길이
    L=pg.evaluate("Object.values(CAPL).flat().filter(x=>x[1]).map(x=>x[1])")
    print('caption pieces',len(L),'max len',max(len(x) for x in L));print([x for x in L if len(x)>32])
    b.close()
