# 모든 대사 구간을 0.1초 간격으로 훑어 자막이 보이는지, 그 대사의 글자가 맞는지 검사
import json,os,threading,http.server,functools
from playwright.sync_api import sync_playwright
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8127),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
T=json.load(open('audio/timing.json'));bad={}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('http://localhost:8127/index.html');pg.wait_for_function('window.ready===true');pg.evaluate(f'setTiming(0.1,{json.dumps(json.load(open("voice.json")))})')
    for si,c in enumerate(T):
        for nm,(a,d) in c['lines'].items():
            if nm in('t1','k1','k2'): continue
            seen=[];t=0.1+a+0.1
            while t<0.1+a+d:
                r=pg.evaluate(f'''()=>{{capOnly({si},{t});const e=document.querySelector('.cap');const R=e.getBoundingClientRect();return [getComputedStyle(e).opacity,e.textContent,TXT_({json.dumps(nm)}),e.scrollWidth>e.clientWidth+2,e.offsetHeight]}}''')
                if float(r[0])<0.9 or r[1] not in r[2]: bad.setdefault((si,nm),[]).append(round(t,2))
                if r[1] not in seen: seen.append(r[1])
                want=r[2];t+=0.1
            print(si,nm,'OK' if (si,nm) not in bad and seen==want else 'BAD',seen if seen==want else (seen,want))
    b.close()
print('빠진 대사:',{k:f'{v[0]}~{v[-1]}' for k,v in bad.items()} or '없음')
