import json,os
from playwright.sync_api import sync_playwright
import threading,http.server,functools
http.server.SimpleHTTPRequestHandler.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8165),functools.partial(http.server.SimpleHTTPRequestHandler,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
TM=json.load(open('timing.json'));K={s['key']:i for i,s in enumerate(TM)}
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
CLEAN="document.getElementById('ui').innerHTML='';"
V={
'A':(('i5',-0.2),"""<div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.1) 60%)"></div><div class="out" style="position:absolute;left:90px;top:170px;font-size:110px;line-height:1.15;letter-spacing:-4px;color:#fff;font-weight:900">지구에서<br>가장 깊은 곳에<br>있던 것</div><div style="position:absolute;left:96px;top:620px;background:#ffd84d;color:#2a2100;font-weight:900;font-size:64px;padding:8px 30px;border-radius:16px">10,898m에서 발견됨</div>"""),
'B':(('i5',0.42),"""<div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.6),rgba(0,0,0,0) 45%)"></div><div style="position:absolute;left:840px;top:330px;width:440px;height:440px;border:14px solid #ff3b3b;border-radius:50%;box-shadow:0 0 30px rgba(255,0,0,.6)"></div><div class="out" style="position:absolute;left:1450px;top:330px;font-size:260px;color:#fff;font-weight:900">?</div><div class="out" style="position:absolute;left:80px;top:140px;font-size:150px;letter-spacing:-6px;color:#ffd84d;font-weight:900">10,898m</div><div class="out" style="position:absolute;left:86px;top:330px;font-size:100px;letter-spacing:-3px;color:#fff;font-weight:900">에서 발견된 것</div>"""),
'C':(('b4',4.0),"""<div class="out" style="position:absolute;left:0;right:0;top:110px;text-align:center;font-size:120px;letter-spacing:-4px;color:#fff;font-weight:900">심해 <span style="color:#ffd84d">10,900m</span>까지</div><div class="out" style="position:absolute;left:0;right:0;top:270px;text-align:center;font-size:150px;letter-spacing:-6px;color:#fff;font-weight:900">내려가 봤다</div><div style="position:absolute;left:50%;transform:translateX(-50%);top:880px;background:#ff3b3b;color:#fff;font-weight:900;font-size:52px;padding:6px 30px;border-radius:14px">전부 실화</div>"""),
}
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.goto('http://localhost:8165/index.html');pg.wait_for_function('window.ready===true',timeout=60000);pg.evaluate("window.noCap=true")
    for k,((sk,t),html) in V.items():
        si=K[sk];tt=TM[si]['dur']+t if t<0 else t
        pg.evaluate("renderFrame(0,0)");pg.evaluate(f"renderFrame({si},{tt})");pg.evaluate("(h=>{"+CLEAN+"document.getElementById('ui').insertAdjacentHTML('beforeend',h)})",html)
        pg.screenshot(path=f'thumb_{k}.jpg',type='jpeg',quality=92)
    b.close()
from PIL import Image,ImageDraw,ImageFont
im=Image.new('RGB',(960*3+40,540+90),(20,20,24));d=ImageDraw.Draw(im);f=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc',48)
for i,k in enumerate('ABC'):im.paste(Image.open(f'thumb_{k}.jpg').resize((960,540)),(i*980,80));d.text((i*980+20,15),k+'안',font=f,fill=(255,216,77))
im.save('thumb_compare.jpg',quality=88)
