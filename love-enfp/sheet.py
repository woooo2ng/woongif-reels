import sys
from PIL import Image
f=sys.argv[2:];c=min(4,len(f));r=-(-len(f)//c);o=Image.new('RGB',(c*400,r*711))
for i,x in enumerate(f):o.paste(Image.open('shots/'+x+'.png').convert('RGB').resize((400,711)),((i%c)*400,i//c*711))
o.save(sys.argv[1])
