# 커버: 리모컨에 대고 노래하는 장면 + 큰 타이틀, 자막·칩 없이
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8236),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='.cap,.clock{display:none!important}#ui>.out:not(.ct){display:none!important}'
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8236/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.1,{json.dumps(json.load(open('voice.json')))})")
    pg.evaluate('window.COVER=1;renderFrame(2,4.45)');pg.add_style_tag(content=CSS)
    pg.evaluate("""()=>document.getElementById('ui').insertAdjacentHTML('beforeend','<div class="tag" style="top:150px;font-size:60px;background:#ff4a5e;color:#fff;transform:translateX(-50%)">⚠ 고장 주의</div><div class="out ct" style="position:absolute;left:0;right:0;top:262px;text-align:center;font-size:102px;letter-spacing:-4px;white-space:nowrap">좋아하는 사람 앞에서만</div><div class="out ct" style="position:absolute;left:0;right:0;top:396px;text-align:center;font-size:152px;letter-spacing:-6px;white-space:nowrap">고장 나는 <span style="color:#ff8fc8">ENFP</span></div>')""")
    pg.screenshot(path='cover_broken_ENFP.jpg',type='jpeg',quality=92)
    b.close()
