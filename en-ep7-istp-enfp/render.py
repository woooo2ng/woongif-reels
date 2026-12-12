import sys, json, subprocess, os
from playwright.sync_api import sync_playwright
PORT=os.environ.get('PORT','8124')
import threading,http.server,functools
try:
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',int(PORT)),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
except OSError: pass
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
VOICE = [3.768, 5.232, 6.6, 7.08, 5.712, 5.472, 4.584, 6.216, 6.024, 3.168]
LEAD, TAIL = 0.25, 0.45
DURS = [v + LEAD + TAIL for v in VOICE]
DURS[-1] += 0.3
EXTRA={6: 0.3, 7: 0.332, 0: 0, 1: 0.175, 2: 0.009, 3: 0, 4: 0.401, 5: 0.484, 8: 0.977, 9: 1.273}
for k, e in EXTRA.items(): DURS[k] += e
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
scenes = [int(x) for x in sys.argv[1].split(',')]
os.makedirs('out', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto(f'http://localhost:{PORT}/index.html')
    pg.wait_for_function('window.ready===true', timeout=60000)
    pg.evaluate(f'setTiming({LEAD},{json.dumps(VOICE)})')
    for si in scenes:
        n = round(DURS[si] * 30)
        tmp, final = f'out/tmp_{si}.mp4', f'out/scene_{si}.mp4'
        ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30',tmp], stdin=subprocess.PIPE)
        for f in range(n):
            pg.evaluate(f'renderFrame({si},{f/30})')
            ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close()
        if ff.wait() == 0:
            os.replace(tmp, final); print('done', si, n, flush=True)
    b.close()
