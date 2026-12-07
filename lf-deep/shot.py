import sys,json,os,time
from playwright.sync_api import sync_playwright
import threading,http.server,functools
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
PORT=int(os.environ.get('PORT',8162))
srv=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
TM=json.load(open('timing.json'));K={s['key']:i for i,s in enumerate(TM)}
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
pairs=[]
for x in sys.argv[1].split(','):
    k,t=x.split(':');si=K[k];t=TM[si]['dur']*float(t[:-1])/100 if t.endswith('%') else float(t);pairs.append((k,si,t))
os.makedirs('shots',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.on('console',lambda m: print('CONSOLE',m.text) if m.type=='error' else None)
    pg.on('pageerror',lambda e: print('ERR',e))
    pg.goto(f'http://localhost:{PORT}/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    out=[]
    for k,si,t in pairs:
        pg.evaluate(f'renderFrame({si},{t})');f=f'shots/{k}_{t:.1f}.jpg';pg.screenshot(path=f,type='jpeg',quality=80);out.append(f)
    b.close()
from PIL import Image
n=len(out);cols=3 if n>4 else 2;rows=(n+cols-1)//cols;W,H=640,360
im=Image.new('RGB',(W*cols,H*rows))
for i,f in enumerate(out):im.paste(Image.open(f).resize((W,H)),((i%cols)*W,(i//cols)*H))
im.save('shots/sheet.jpg',quality=85);print('sheet',n)
