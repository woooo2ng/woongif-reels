# 커버: 첫 장면(100일 카페 이벤트) + 큰 타이틀, 자막·칩 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8236),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.cap,.clock{display:none!important}.tag{top:150px!important;font-size:58px!important;opacity:1!important;transform:translateX(-50%)!important}
.title1{top:230px!important;font-size:132px!important;opacity:1!important;transform:none!important}
.title2{top:400px!important;font-size:150px!important;opacity:1!important;transform:none!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8236/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))})")
    pg.add_style_tag(content=CSS)
    TITLE='<div class="tag">궁합편</div><div class="title1 out"><span style="color:#ff8fa8">ENFJ</span><span style="font-size:80px">♂</span>×<span style="color:#9df2c8">ISFP</span><span style="font-size:80px">♀</span></div><div class="title2 out" style="color:#fff">커플이라면?</div>'
    for name,si,t in [('B',1,1.95)]:
        pg.evaluate(f'renderFrame({si},{t})')
        if si: pg.evaluate("(h)=>{const d=document.createElement('div');d.id='tt';d.innerHTML=h;document.getElementById('ui').appendChild(d)}",TITLE)
        pg.evaluate("document.querySelectorAll('.cap,.clock').forEach(e=>e.style.display='none')")
        pg.screenshot(path=f'cover_{name}.jpg',type='jpeg',quality=92)
        pg.evaluate("document.getElementById('tt')&&document.getElementById('tt').remove()")
    b.close()
