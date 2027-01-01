import os;os.makedirs('audio',exist_ok=True)
# [INTJ 꼬시는 법] 내레이션 1테이크 → 문장 경계의 가장 조용한 지점에서 자르기, 문장 간격 0.18초, 1.15배속. 단어 시각도 장면 기준으로 변환(marks.json)
import json, subprocess, numpy as np, re
SR=48000; W=[w for w in json.load(open('raw/scribe.json'))['words'] if (w.get('text') or '').strip()]
PER=[4, 5, 5, 7, 4, 5, 6, 5]; NW=[len(p.split()) for p in json.load(open('raw/scribe.json'))['text'].split('\n\n')]
assert len(NW)==41
assert sum(NW)==len(W),(sum(NW),len(W))
def load(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
x=load('raw/nar.mp3');h=480;e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)])
S=[];i=0
for n in NW: S.append(W[i:i+n]); i+=n
def quiet(a,b): i0,i1=max(0,int(a*100)),min(len(e)-1,int(b*100)); return (i0+int(np.argmin(np.convolve(np.pad(e[i0:i1],2,mode='edge'),np.ones(5)/5,'valid'))))/100+0.005
CUT=[0]+[quiet(max(S[k][-1]['end']-0.3,(S[k][-1]['start']+S[k][-1]['end'])/2),min(S[k+1][0]['start']+0.3,(S[k+1][0]['start']+S[k+1][0]['end'])/2)) for k in range(40)]+[len(x)/SR]
GAP=0.15;SP=1.15;V=[];CAPT=[];MK=[];sus=[];k=0
for si,n in enumerate(PER):
    out=[];st=[];mk=[];t=0
    for j in range(n):
        if 36<=k<=39:k+=1;continue  # 3줄 요약은 지웅 요청으로 이번 편만 뺌
        c0,c1=CUT[k],CUT[k+1];i0,i1=int(c0*100),min(len(e)-1,int(c1*100));idx=np.where(e[i0:i1]>0.004)[0]
        a=max(c0,(i0+idx[0])/100-0.025);b=min(c1,(i0+idx[-1])/100+0.16)
        y=x[int(a*SR):int(b*SR)].copy()
        for nm,s in (('head',y[:1440]),('tail',y[-1440:])):
            db=20*np.log10(np.sqrt((s**2).mean())+1e-9)
            if db>-38:sus.append((k,nm,round(db,1)))
        f=960;y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
        y*=0.1/np.sqrt((y[np.abs(y)>0.01]**2).mean())
        # 문장 안 쉼(0.24초 넘는 무음)은 0.18초로 줄임. '1분, 5분, 10분' 줄은 그대로
        gm=[]
        if True:
            hh=240;ee=np.array([np.sqrt((y[q:q+hh]**2).mean()) for q in range(0,len(y)-hh,hh)]);q=0;keep=[];last=0
            while q<len(ee):
                if ee[q]<0.004:
                    r0=q
                    while q<len(ee) and ee[q]<0.004:q+=1
                    L=(q-r0)*hh/SR
                    if L>0.24 and r0>10 and q<len(ee)-10:
                        c=int((L-0.18)*SR);m0=r0*hh+int(0.11*SR);keep.append(y[last:m0]);last=m0+c;gm.append((m0/SR,c/SR))
                else:q+=1
            keep.append(y[last:]);y=np.concatenate(keep)
        mp=lambda tt:tt-sum(min(c,max(0,tt-m0)) for m0,c in gm)
        sc=1.0
        if False:  # 첫 줄 제목만 1.25배속
            sc=1.25/SP;y=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={sc}','-f','f32le','-'],input=y.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32).copy()
        if out: g={1: 0.3, 2: 0.3, 3: 0.4, 5: 0.25, 6: 0.35, 7: 0.3, 8: 0.3, 10: 0.3, 11: 0.3, 12: 0.35, 13: 0.5, 15: 0.3, 16: 0.15, 17: 0.45, 18: 0.3, 19: 0.25, 20: 0.4, 22: 1.0, 23: 0.5, 24: 0.95, 26: 0.3, 27: 0.45, 28: 0.55, 29: 1.1, 31: 0.35, 32: 0.13, 33: 0.45, 34: 0.5, 35: 0.3, 37: 0.24, 38: 0.24, 39: 0.24, 40: 0.35}.get(k,GAP);out.append(np.zeros(int(g*SR),np.float32));t+=g
        st.append(round(t/SP,2));mk+=[[w['text'],round((t+mp(max(0,w['start']-a))/sc)/SP,2)] for w in S[k]]
        out.append(y);t+=len(y)/SR;k+=1
    y=np.clip(np.concatenate(out),-0.95,0.95).astype(np.float32)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={SP}',f'audio/v{si+1}.wav'],input=y.tobytes(),check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.wav']))
    V.append(round(d,3));CAPT.append(st);MK.append(mk);print(si,V[-1],st)
print('경계 음량(dB)',[round(20*np.log10(e[int(c*100)]+1e-9)) for c in CUT[1:-1]]);print('잘림 의심',sus,'total',sum(V)+0.25*8+0.3+sum(json.load(open('extra.json'))))
json.dump(V,open('voice.json','w'));json.dump(CAPT,open('capt.json','w'));json.dump(MK,open('marks.json','w'),ensure_ascii=False)
# I/E 첫소리: 아 > 0, 이 < 0
def feat(t0):
    s=x[int(t0*SR):int((t0+0.14)*SR)];F=np.abs(np.fft.rfft(s*np.hanning(len(s)),16384))**2;fr=np.fft.rfftfreq(16384,1/SR)
    return round(10*np.log10(F[(fr>600)&(fr<1100)].sum()/F[(fr>200)&(fr<450)].sum()),1)
for w in W:
    if w['text'].strip("'").startswith('아이엔티제이'):
        t=w['start'];print('MBTI',w['text'],[feat(max(0,t+o)) for o in (-0.08,-0.04,0,0.04,0.08)])
