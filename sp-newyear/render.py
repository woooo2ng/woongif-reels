import sys,os,subprocess,json
from web import *
# 사용: render.py 0,1,2  (장면별 mp4 → out/)
os.makedirs('out',exist_ok=True)
with sync_playwright() as p:
    b,pg=page(p);D=pg.evaluate('getDUR()')
    for si in [int(x) for x in sys.argv[1].split(',')]:
        n=round(D[si]*30);tmp=f'out/tmp_{si}.mp4'
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30',tmp],stdin=subprocess.PIPE)
        for f in range(n):
            pg.evaluate(f'renderFrame({si},{f/30})');ff.stdin.write(pg.screenshot(type='jpeg',quality=93))
        ff.stdin.close()
        if ff.wait()==0:os.replace(tmp,f'out/scene_{si}.mp4');print('done',si,n,flush=True)
    b.close()
