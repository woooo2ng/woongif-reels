import os;os.makedirs('audio',exist_ok=True)
# [ESTJ가 사랑에 빠지면] 내레이션 1테이크 → 문장 경계의 가장 조용한 지점에서 자르기, 문장 간격 0.18초, 1.15배속. 단어 시각도 장면 기준으로 변환(marks.json)
import json, subprocess, numpy as np, re
SR=48000; W=[w for w in json.load(open('raw/scribe.json'))['words'] if (w.get('text') or '').strip()]
PER=[5,4,4,5,3,8,2]; NW=[len(p.split()) for p in json.load(open('raw/scribe.json'))['text'].split('\n\n')]
assert len(NW)==31
assert sum(NW)==len(W),(sum(NW),len(W))
def load(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
x=load('raw/nar.mp3');h=480;e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)])
S=[];i=0
for n in NW: S.append(W[i:i+n]); i+=n
def quiet(a,b): i0,i1=max(0,int(a*100)),min(len(e)-1,int(b*100)); return (i0+int(np.argmin(np.convolve(np.pad(e[i0:i1],2,mode='edge'),np.ones(5)/5,'valid'))))/100+0.005
CUT=[0]+[quiet(max(S[k][-1]['end']-0.3,(S[k][-1]['start']+S[k][-1]['end'])/2),min(S[k+1][0]['start']+0.3,(S[k+1][0]['start']+S[k+1][0]['end'])/2)) for k in range(30)]+[len(x)/SR]
GAP=0.15;SP=1.15;V=[];CAPT=[];MK=[];sus=[];k=0
for si,n in enumerate(PER):
    out=[];st=[];mk=[];t=0
    for j in range(n):
        c0,c1=CUT[k],CUT[k+1];i0,i1=int(c0*100),min(len(e)-1,int(c1*100));idx=np.where(e[i0:i1]>0.004)[0]
        a=max(c0,(i0+idx[0])/100-0.025);b=min(c1,(i0+idx[-1])/100+0.16)
        y=x[int(a*SR):int(b*SR)].copy()
        for nm,s in (('head',y[:1440]),('tail',y[-1440:])):
            db=20*np.log10(np.sqrt((s**2).mean())+1e-9)
            if db>-38:sus.append((k,nm,round(db,1)))
        f=960;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
        y*=0.1/np.sqrt((y[np.abs(y)>0.01]**2).mean())
        sc=1.0
        if k==0:  # 첫 줄 제목만 1.25배속
            sc=1.25/SP;y=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={sc}','-f','f32le','-'],input=y.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32).copy()
        if j: g=0.11 if k==1 else GAP;out.append(np.zeros(int(g*SR),np.float32));t+=g
        st.append(round(t/SP,2));mk+=[[w['text'],round((t+max(0,w['start']-a)/sc)/SP,2)] for w in S[k]]
        out.append(y);t+=len(y)/SR;k+=1
    y=np.clip(np.concatenate(out),-0.95,0.95).astype(np.float32)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={SP}',f'audio/v{si+1}.wav'],input=y.tobytes(),check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.wav']))
    V.append(round(d,3));CAPT.append(st);MK.append(mk);print(si,V[-1],st)
print('경계 음량(dB)',[round(20*np.log10(e[int(c*100)]+1e-9)) for c in CUT[1:-1]]);print('잘림 의심',sus,'total',sum(V)+0.25*7+0.3)
json.dump(V,open('voice.json','w'));json.dump(CAPT,open('capt.json','w'));json.dump(MK,open('marks.json','w'),ensure_ascii=False)
# I/E 첫소리: 아 > 0, 이 < 0
def feat(t0):
    s=x[int(t0*SR):int((t0+0.14)*SR)];F=np.abs(np.fft.rfft(s*np.hanning(len(s)),16384))**2;fr=np.fft.rfftfreq(16384,1/SR)
    return round(10*np.log10(F[(fr>600)&(fr<1100)].sum()/F[(fr>200)&(fr<450)].sum()),1)
for w in W:
    if w['text'].strip("'").startswith('이에스'):
        t=w['start'];print('MBTI',w['text'],[feat(max(0,t+o)) for o in (-0.08,-0.04,0,0.04,0.08)])
