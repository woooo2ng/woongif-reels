import glob,sys
from PIL import Image,ImageDraw
fs=sorted(glob.glob('shots/*.png'),key=lambda f:(int(f.split('/')[1].split('_')[0][1:]),float(f.split('_')[1][:-4])))
C=8;w,h=250,444
im=Image.new('RGB',(w*C,h*((len(fs)+C-1)//C)))
for i,f in enumerate(fs): im.paste(Image.open(f).convert('RGB').resize((w,h)),((i%C)*w,(i//C)*h))
im.save('tile_all.jpg',quality=90);print(len(fs))
