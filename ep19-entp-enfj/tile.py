import sys,glob
from PIL import Image
fs=sys.argv[2:];out=sys.argv[1]
ims=[Image.open(f).resize((270,480)) for f in fs]
cols=min(7,len(ims));rows=(len(ims)+cols-1)//cols
T=Image.new('RGB',(cols*270,rows*480),'white')
for i,im in enumerate(ims):T.paste(im,((i%cols)*270,(i//cols)*480))
T.save(out,quality=88)
