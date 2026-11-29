# 커버: 일본어판 첫 프레임(글씨 없는 화면)을 1.3배 확대 + 큰 일본어 타이틀
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
src,out=sys.argv[1],sys.argv[2]
im=Image.open(src).convert('RGB');W,H=im.size
ch=1232;cw=int(ch*W/H);cx=(W-cw)//2;cy=0  # 자막 줄(1236~) 아래는 잘라냄
im=im.crop((cx,cy,cx+cw,cy+ch)).resize((W,H),Image.LANCZOS)
def font(s,k='Black'): return ImageFont.truetype(f'/usr/share/fonts/opentype/noto/NotoSansCJK-{k}.ttc',s,index=0)
d=ImageDraw.Draw(im)
def text(y,t,f,fill,stroke=(42,34,56),sw=14):
    w=d.textlength(t,font=f);x=(W-w)/2
    sh=Image.new('RGBA',im.size,(0,0,0,0));sd=ImageDraw.Draw(sh)
    sd.text((x+6,y+10),t,font=f,fill=(30,20,50,120),stroke_width=sw,stroke_fill=(30,20,50,120))
    sh=sh.filter(ImageFilter.GaussianBlur(8));im.paste(sh,(0,0),sh)
    d.text((x,y),t,font=f,fill=fill,stroke_width=sw,stroke_fill=stroke);return w
cf=font(56,'Bold');ct='INFP × 戦争';cwid=d.textlength(ct,font=cf)
d.rounded_rectangle(((W-cwid)/2-40,410,(W+cwid)/2+40,410+100),radius=30,fill=(255,214,74))
d.text((W/2,460),ct,font=cf,fill=(42,34,56),anchor='mm')
text(540,'もし世界中が',font(128),(255,255,255))
text(690,'INFPで、',font(196),(196,160,255))
text(940,'戦争が',font(150),(255,255,255))
text(1120,'起きたら？',font(150),(255,255,255))
im.save(out,quality=92)
