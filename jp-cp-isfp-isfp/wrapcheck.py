# 자막이 화면 폭을 넘어 자동 줄바꿈되는지 검사: \n 줄 수 vs 실제 줄 수
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8235),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8235/index.html');pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming(0.25,{json.dumps(json.load(open('voice.json')))})")
    import re
    src=open('top.js',encoding='utf-8').read();CAPS=json.loads(re.search(r'const CAPS=(\{.*?\n\});',src,re.S).group(1).replace('\n ',' ').replace(',\n}','}')) if False else None
    CT=json.loads(re.search(r'const CAPT=(\{.*?\});',src).group(1))
    bad=0
    for si in range(6):
        n=len(CT[str(si)])
        for i in range(n):
            t=0.25+CT[str(si)][i]+0.3;pg.evaluate(f'renderFrame({si},{t})')
            r=pg.evaluate("(()=>{const e=document.querySelector('.cap');const lh=parseFloat(getComputedStyle(e).lineHeight);return [e.textContent,Math.round(e.getBoundingClientRect().height/lh)]})()")
            want=r[0].count('\n')+1;ok=r[1]==want;bad+=not ok;print(si,i,repr(r[0]),r[1],want,'' if ok else 'WRAP!')
    print('bad',bad);b.close()
