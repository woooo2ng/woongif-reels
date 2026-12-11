import sys, json, subprocess, os
from playwright.sync_api import sync_playwright
T=json.load(open('timing.json'))
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
os.makedirs('out',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('console',lambda m: print('console',m.text) if m.type=='error' else None); pg.on('pageerror',lambda e: print('pageerror',e))
    pg.goto('http://localhost:8124/index.html'); pg.wait_for_function('window.ready===true',timeout=60000)
    pg.evaluate(f"setTiming({T['LEAD']},{json.dumps(T['V'])})")
    if sys.argv[1]=='prev2':   # 미리보기: scene:t,...
        os.makedirs('prev2',exist_ok=True)
        for st in sys.argv[2].split(','):
            si,t=st.split(':');si=int(si);t=float(t)
            pg.evaluate('renderFrame(99,0)') if False else None
            for f in range(0,int(t*30)+1,3): pg.evaluate(f'renderFrame({si},{f/30})')
            pg.evaluate(f'renderFrame({si},{t})');pg.screenshot(path=f'prev2/s{si}_{t}.jpg',type='jpeg',quality=80)
        b.close();sys.exit()
    for si in [int(x) for x in sys.argv[1].split(',')]:
        n=round(T['D'][si]*30); tmp,final=f'out/tmp_{si}.mp4',f'out/scene_{si}.mp4'
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30',tmp],stdin=subprocess.PIPE)
        for f in range(n):
            pg.evaluate(f'renderFrame({si},{f/30})')
            ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        ff.stdin.close()
        if ff.wait()==0: os.replace(tmp,final); print('done',si,n,flush=True)
    b.close()
