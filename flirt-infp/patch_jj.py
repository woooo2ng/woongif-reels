# '지적'이 [지쩍]으로 읽힌 두 곳을 새 테이크(raw/fix.mp3, '지저기에요'·'지저카지'로 입력)로 교체 → raw/nar_fix.wav, raw/scribe.json
import json,subprocess,numpy as np
SR=48000
ld=lambda f:np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
def q(x,a,b):
    T=np.arange(a,b,0.01);return float(T[np.argmin([np.sqrt((x[max(0,int(t*SR)-480):int(t*SR)+480]**2).mean()) for t in T])])
rms=lambda s:np.sqrt((s[np.abs(s)>0.01]**2).mean())
x=ld('raw/nar.mp3');y=ld('raw/fix.mp3');d=json.load(open('raw/scribe_orig.json'));W=d['words']
FW=[('제일',0,.24),('안',.32,.4),('되는',.48,.68),('건,',.8,1.12),('지적이에요.',1.36,2.45),None,('들이대지',6.08,6.48),('말고,',6.56,7.2),('지적하지',7.52,8.0),('말고,',8.12,8.75),('천천히',9.12,9.6),('옆에',9.76,9.96),('있기.',10.0,10.5)]
ix=lambda t:[k for k,w in enumerate(W) if w['text']==t][0]
i1,i2=ix('제일'),ix('들이대지')
jobs=[(i1,i1+5,FW[:5],0.0,q(y,2.45,2.85)),(i2,i2+7,FW[6:],q(y,5.75,6.12),len(y)/SR)]
out=[];words=[];pos=0;pw=0;off=0
for a,b,fw,f0,f1 in jobs:
    t0=q(x,W[a-1]['end']-0.3,W[a]['start']+0.06);t1=q(x,W[b-1]['end']-0.3,W[b]['start']+0.03)
    out.append(x[int(pos*SR):int(t0*SR)]);words+=[{'text':w['text'],'start':w['start']+off,'end':w['end']+off} for w in W[pw:a]]
    s=y[int(f0*SR):int(f1*SR)].copy();s*=rms(x[int(t0*SR):int(t1*SR)])/rms(s);n=240;s[:n]*=np.linspace(0,1,n);s[-n:]*=np.linspace(1,0,n)
    P=np.zeros(int(.15*SR),np.float32);st=t0+off+.15;out+=[P,s,P];words+=[{'text':w,'start':st+p-f0,'end':st+e-f0} for w,p,e in fw]
    print('교체',round(t0,2),round(t1,2),'<-',round(f0,2),round(f1,2));off+=len(s)/SR+.3-(t1-t0);pos=t1;pw=b
out.append(x[int(pos*SR):]);words+=[{'text':w['text'],'start':w['start']+off,'end':w['end']+off} for w in W[pw:]]
assert [w['text'] for w in words]==[w['text'] for w in W]
for w in words:w['start']=round(max(0,w['start']),3);w['end']=round(w['end'],3)
json.dump({'text':d['text'],'words':words},open('raw/scribe.json','w'),ensure_ascii=False)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','raw/nar_fix.wav'],input=np.concatenate(out).astype(np.float32).tobytes(),check=True)
