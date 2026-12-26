import sys,glob
from PIL import Image
fs=sys.argv[2:]; w,h=360,640
im=Image.new('RGB',(w*min(len(fs),5),h*((len(fs)+4)//5)))
for i,f in enumerate(fs): im.paste(Image.open(f).resize((w,h)),((i%5)*w,(i//5)*h))
im.save(sys.argv[1])
