# [EN] cover (thumbnail): scene 0 flag-forest frame + big title, no captions/chips
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8137),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
V=json.load(open('voice.json'))
CSS='''.clock,.cap{display:none!important}
.title1{opacity:1!important;transform:none!important;top:250px!important;font-size:112px!important;letter-spacing:-2px!important;white-space:nowrap}
.title2{opacity:1!important;transform:none!important;top:390px!important;font-size:172px!important;letter-spacing:-4px!important;white-space:nowrap}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8137/index.html');pg.wait_for_function('window.ready===true',timeout=60000);pg.evaluate(f'setTiming(0.25,{json.dumps(V)})')
    pg.evaluate('renderFrame(0,5.2)');pg.add_style_tag(content=CSS)
    pg.evaluate("""()=>{const d=document.createElement('div');d.className='out';d.style.cssText='position:absolute;left:0;right:0;top:1570px;text-align:center;font-size:96px;font-weight:900;color:#ffd84d;white-space:nowrap';d.textContent='31 tour guides?!';document.getElementById('ui').appendChild(d)}""")
    pg.evaluate('renderFrame(0,5.2)')
    pg.screenshot(path='cover_ESTJ2_EN.jpg',type='jpeg',quality=92);b.close()
