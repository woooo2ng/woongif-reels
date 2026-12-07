import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8145),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CSS='''.clock,.cap,.chip2{display:none!important}
.tag{top:200px!important;font-size:50px!important;white-space:nowrap!important;opacity:1!important;transform:translateX(-50%)!important}
.title1,.title2,.title3{opacity:1!important;transform:none!important}
.title1{top:290px!important;font-size:150px!important;letter-spacing:-4px}
.title2{top:445px!important;font-size:215px!important;letter-spacing:-7px!important}
.title3{top:700px!important;font-size:92px!important;letter-spacing:-3px!important}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8145/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('timing.json')),ensure_ascii=False)});window.noCap=true")
    pg.evaluate('renderFrame(0,1.2)');pg.add_style_tag(content=CSS);pg.evaluate('renderFrame(0,1.2)')
    pg.screenshot(path='thumb_ENTJ_island_JP.jpg',type='jpeg',quality=92)
    b.close()
