import sys,os,time
from playwright.sync_api import sync_playwright
import threading,http.server,functools
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
PORT=int(os.environ.get('PORT',8161))
srv=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
page=sys.argv[1];pairs=[(int(a.split(':')[0]),float(a.split(':')[1])) for a in sys.argv[2].split(',')]
os.makedirs('shots',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.on('console',lambda m: print('CONSOLE',m.text) if m.type in('error','warning') else None)
    pg.on('pageerror',lambda e: print('ERR',e))
    pg.goto(f'http://localhost:{PORT}/{page}');pg.wait_for_function('window.ready===true',timeout=60000)
    for si,t in pairs:
        t0=time.time();pg.evaluate(f'renderFrame({si},{t})');pg.screenshot(path=f'shots/{page[:-5]}_{si:02d}_{t:.1f}.jpg',type='jpeg',quality=80);print(si,t,round(time.time()-t0,2),flush=True)
    b.close()
