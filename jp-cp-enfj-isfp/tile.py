# shots/*.png를 모아 한 장으로 (점검용)
import sys,glob
from PIL import Image,ImageDraw
fs=sys.argv[2:];W,H=360,640;cols=min(7,len(fs));rows=(len(fs)+cols-1)//cols
im=Image.new('RGB',(W*cols,H*rows),'white');d=ImageDraw.Draw(im)
for i,f in enumerate(fs):
    x=Image.open(f).convert('RGB').resize((W,H));im.paste(x,((i%cols)*W,(i//cols)*H));d.text(((i%cols)*W+6,(i//cols)*H+6),f.split('/')[-1],fill='red')
im.save(sys.argv[1],quality=85)
