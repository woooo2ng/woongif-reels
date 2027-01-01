import sys,os
from web import *
# 사용: shot.py 이름 장면:시각,...  → 타일 한 장
from PIL import Image
pairs=[x.split(':') for x in sys.argv[2].split(',')];ims=[]
with sync_playwright() as p:
    b,pg=page(p)
    for s,t in pairs:
        pg.evaluate(f'renderFrame({s},{t})');pg.screenshot(path='/tmp/s.jpg',type='jpeg',quality=85);ims.append(Image.open('/tmp/s.jpg').convert('RGB').resize((432,768)))
    b.close()
n=6;rows=(len(ims)+n-1)//n;T=Image.new('RGB',(432*n,768*rows))
for i,m in enumerate(ims):T.paste(m,(432*(i%n),768*(i//n)))
T.save(sys.argv[1],quality=85)
