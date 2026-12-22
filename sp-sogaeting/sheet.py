import sys,glob,os
from PIL import Image
fs=sorted(glob.glob('shots/*.jpg'),key=os.path.getmtime);W,H=432,768;n=6
c=Image.new('RGB',(W*n,H*((len(fs)+n-1)//n)))
for i,f in enumerate(fs):c.paste(Image.open(f).resize((W,H)),(i%n*W,i//n*H))
c.save('/tmp/sheet.jpg',quality=85)
