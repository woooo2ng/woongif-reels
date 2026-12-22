import os,json,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8129),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8129/index.html');pg.wait_for_function('window.ready===true',timeout=90000)
    pg.evaluate(f'setTiming(0.1,{json.dumps(json.load(open("voice.json")))})');pg.evaluate('renderFrame(0,1.6)')
    pg.evaluate("""()=>{const s=document.createElement('style');s.textContent=`.tag{top:300px!important;font-size:58px!important}.title1{top:395px!important;font-size:158px!important}.title2{top:560px!important;font-size:215px!important}`;document.head.appendChild(s)}""")
    pg.evaluate('renderFrame(0,1.61)');pg.screenshot(path='MBTI 소개팅 현실 반응 커버.jpg',type='jpeg',quality=95);b.close()
