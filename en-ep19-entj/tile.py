import sys,glob
from PIL import Image
fs=sys.argv[2:];out=sys.argv[1];n=len(fs);cols=min(n,4);rows=(n+cols-1)//cols
W,H=270,480;im=Image.new('RGB',(W*cols,H*rows),'white')
for i,f in enumerate(fs):im.paste(Image.open(f).convert('RGB').resize((W,H)),((i%cols)*W,(i//cols)*H))
im.save(out,quality=85)
