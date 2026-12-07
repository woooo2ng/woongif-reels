import sys,glob
from PIL import Image
fs=sys.argv[2:]
ims=[Image.open(f).convert('RGB').resize((432,768)) for f in fs]
W=Image.new('RGB',(432*len(ims),768))
for i,im in enumerate(ims): W.paste(im,(432*i,0))
W.save(sys.argv[1],quality=88)
