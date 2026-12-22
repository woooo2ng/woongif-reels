from PIL import Image
import glob
f=sorted(glob.glob('prev2/*.jpg'));n=len(f);c=7;r=-(-n//c);W=Image.new('RGB',(330*c,587*r))
for i,p in enumerate(f):W.paste(Image.open(p).resize((330,587)),(330*(i%c),587*(i//c)))
W.save('/tmp/s.jpg')
