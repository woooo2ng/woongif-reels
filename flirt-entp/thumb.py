# 커버: 꽃다발을 내민 여자와 팔짱 낀 ENTP + 큰 타이틀, 자막·칩 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8436),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='.cap,.clock{display:none!important}#ui>.out:not(.ct),#ui>.tag:not(.ct),#ui>div:not(.ct){display:none!important}'
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8436/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.1,{json.dumps(json.load(open('voice.json')))})")
    pg.evaluate('window.COVER=1;renderFrame(0,3)');pg.add_style_tag(content=CSS)
    pg.evaluate("document.querySelector('.stampc')&&document.querySelector('.stampc').classList.add('ct');const z=document.querySelector('.stampc');z.style.top='1330px';z.style.left='270px';z.style.fontSize='92px'")
    pg.evaluate("""()=>{document.getElementById('ui').insertAdjacentHTML('beforeend','<div class="tag ct" style="top:120px;font-size:62px;background:#ff5c8f;color:#fff;transform:translateX(-50%)">연애 공략집</div><div class="out ct" style="position:absolute;left:0;right:0;top:190px;text-align:center;font-size:250px;letter-spacing:-5px;color:#ffe14d">ENTP</div><div class="out ct" style="position:absolute;left:0;right:0;top:470px;text-align:center;font-size:180px;letter-spacing:-5px;white-space:nowrap">꼬시는 법</div>')}""")
    pg.screenshot(path='cover_flirt_ENTP.jpg',type='jpeg',quality=92)
    b.close()
