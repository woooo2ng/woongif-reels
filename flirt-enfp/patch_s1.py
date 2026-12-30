# 2번 장면(밀당) 내레이션만 새 테이크(raw/s1.mp3)로 교체 → raw/nar_fix.wav, raw/scribe.json, raw/script.txt
import json,subprocess,numpy as np
SR=48000
def ld(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
def q(x,a,b): # 가장 조용한 10ms
    T=np.arange(a,b,0.01);return float(T[np.argmin([np.sqrt((x[int(t*SR)-960:int(t*SR)+960]**2).mean()) for t in T])])
x=ld('raw/nar.mp3');y=ld('raw/s1.mp3');d=json.load(open('raw/scribe_orig.json'));W=d['words'];N=[w for w in json.load(open('raw/s1_words.json')) if w['type']=='word']
i=[k for k,w in enumerate(W) if w['text']=='밀당도,'][0];j=[k for k,w in enumerate(W) if w['text']=='제일'][0]
a=q(x,W[i-1]['end']-0.3,W[i]['start']+0.1);b=q(x,W[j-1]['end']-0.25,W[j]['start'])
rms=lambda s:np.sqrt((s[np.abs(s)>0.01]**2).mean());s=y*rms(x[int(a*SR):int(b*SR)])/rms(y);f=480;s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f)
pad=np.zeros(int(0.15*SR),np.float32);print('자른 곳',round(a,2),round(b,2))
out=np.concatenate([x[:int(a*SR)],pad,s,pad,x[int(b*SR):]]);t0=a+0.15;dl=len(s)/SR+0.3-(b-a)
nw=[{'text':w['text'],'start':round(w['start']+t0,3),'end':round(w['end']+t0,3)} for w in N];rest=[{**w,'start':round(w['start']+dl,3),'end':round(w['end']+dl,3)} for w in W[j:]]
P=d['text'].split('\n\n');txt='\n\n'.join(P[:6]+["밀당도, 하지 마세요.","일부러, 답장을 안 했어요.","지금쯤, 애타겠죠?","이엔에프피는, 벌써 까먹고, 신나게 놀고 있어요.","폰만 보고 있는 건, 저예요."]+P[10:])
al=W[:i]+nw+rest;assert [w['text'] for w in al]==txt.split(),'단어 불일치'
json.dump({'text':txt,'words':al},open('raw/scribe.json','w'),ensure_ascii=False);open('raw/script.txt','w').write(txt+'\n')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','raw/nar_fix.wav'],input=out.astype(np.float32).tobytes(),check=True)
