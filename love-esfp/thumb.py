# 커버: 복도에서 하이파이브하는 첫 장면 + 큰 타이틀, 자막·칩 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8236),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.cap,.clock{display:none!important}.tag{top:150px!important;font-size:58px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1{top:230px!important;font-size:220px!important;opacity:1!important;transform:none!important}
.title2{top:495px!important;font-size:156px!important;opacity:1!important;transform:none!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8236/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.1,{json.dumps(json.load(open('voice.json')))})")
    pg.evaluate('renderFrame(0,1.02)');pg.add_style_tag(content=CSS+'.msgy{display:none!important}#ui>.out:not(.title1):not(.title2){display:none!important}')
    pg.evaluate('''()=>document.getElementById('ui').insertAdjacentHTML('beforeend','<div class="tag">사랑에 빠지면</div><div class="title1 out" style="letter-spacing:-5px;color:#3fe0d0">ESFP가</div><div class="title2 out" style="color:#fff">사랑에 빠지면?</div>')''')
    pg.screenshot(path='cover_love_ESFP.jpg',type='jpeg',quality=92)
    b.close()
