import json
from playwright.sync_api import sync_playwright
import threading,http.server,functools,os
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8127),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
V=json.load(open('voice.json'))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8127/index.html');pg.wait_for_function('window.ready===true',timeout=60000);pg.evaluate(f'setTiming(0.25,{json.dumps(V)})')
    pg.evaluate('renderFrame(0,4.7)')
    pg.evaluate("""()=>{for(const s of ['.tag','.title1','.title2']){const e=document.querySelector(s);e.style.opacity=1;e.style.transform=s==='.tag'?'translateX(-50%) scale(1.2)':'scale(1.15)'}
      document.querySelector('.title1').style.top='300px';document.querySelector('.title2').style.top='470px';document.querySelector('.tag').style.top='200px';
      document.querySelectorAll('.clock,.cap').forEach(e=>e.style.display='none');
      const d=document.createElement('div');d.className='out';d.style.cssText='position:absolute;left:0;right:0;top:1340px;text-align:center;font-size:92px;font-weight:900;color:#ffd84d';d.textContent='가이드가 31명?!';document.getElementById('ui').appendChild(d)}""")
    pg.screenshot(path='cover_020_ESTJ2.jpg',type='jpeg',quality=92);b.close()
