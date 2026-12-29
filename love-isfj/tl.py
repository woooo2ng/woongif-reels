import sys
from PIL import Image
L=sys.argv[2].split(',');n=int(sys.argv[3]) if len(sys.argv)>3 else 6;w=360;h=640
im=Image.new('RGB',(w*n,h*((len(L)+n-1)//n)))
for i,p in enumerate(L):
    s,t=p.split(':');im.paste(Image.open(f'shots/s{s}_{float(t)}.png').convert('RGB').resize((w,h)),(i%n*w,i//n*h))
im.save(sys.argv[1],quality=88)
