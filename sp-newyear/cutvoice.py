# 태형 내레이션 → 문장별 v0~v17.wav, 첫소리(아/이) 검사. INTP·INFJ는 '아이'가 뭉개져 fix.mp3로 교체
import json,numpy as np,subprocess,sys
sys.path.insert(0,'../cp-enfp-intj')
import check_mbti_onset as c
SR=48000;TEMPO=1.15;GAP=.1;h=int(.01*SR)
S=[(0,4.24),(4.32,7.44),(7.52,11.2),(11.28,15.2),(15.28,19.04),(19.12,22.88),(22.96,26.96),(27.04,31.2),(31.28,35.84),(35.92,39.84),(39.92,43.68),(43.76,47.36),(47.44,51.36),(51.4,55.92),(56,59.36),(59.44,63.52),(63.6,67.36),(67.44,71.3)]
T=['','ISFP','ESTJ','INFP','INTJ','ESFP','INTP','ESFJ','INFJ','ESTP','ISFJ','ENTJ','ISTJ','ENFJ','ENTP','ENFP','ISTP','']
def src(mp3,S):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',mp3,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32);y=c.load(mp3)
    def quiet(a,b):
        k=[(np.sqrt(np.mean(x[int(t*SR):int(t*SR)+h]**2)),t) for t in np.arange(a,b,.005)];m=min(k)[0];q=[t for v,t in k if v<=m*1.5+1e-4];return q[len(q)//2]
    B=[0]+[quiet(S[i][1]-.45,S[i+1][0]+.25) for i in range(len(S)-1)]+[len(x)/SR];R=[]
    for i in range(len(S)):
        g=x[int(B[i]*SR):int(B[i+1]*SR)].copy();a=np.where(np.abs(g)>.006)[0];st=max(0,a[0]-int(.025*SR));g=g[st:min(len(g),a[-1]+int(.12*SR))];R.append((g,c.feat(y,B[i]+st/SR+.025)[0]))
    return R
def squeeze(g):
    n=len(g)//h;r=np.array([np.sqrt(np.mean(g[k*h:(k+1)*h]**2)) for k in range(n)]);q=r<.008;out=[];k=0
    while k<n:
        if q[k]:
            e=k
            while e<n and q[e]: e+=1
            L=(e-k)*h;keep=int(GAP*SR)
            if L>keep and e<n and k>0: out+=[g[k*h:k*h+keep//2]*np.linspace(1,.6,keep//2),g[e*h-keep//2:e*h]*np.linspace(.6,1,keep//2)]
            else: out.append(g[k*h:e*h])
            k=e
        else: out.append(g[k*h:(k+1)*h]);k+=1
    return np.concatenate(out+[g[n*h:]])
A=src('audio/narr.mp3',S);X=src('audio/fix.mp3',[(0,4.32),(4.4,9.04)]);A[6]=X[0];A[8]=X[1];Y=src('audio/fix2.mp3',[(0,4.4),(4.48,9.04)]);A[7]=Y[0];A[10]=Y[1]  # ESFJ·ISFJ 장면 교체
V=[]
for i,(g,f) in enumerate(A):
    tail=20*np.log10(np.sqrt(np.mean(g[-int(.03*SR):]**2))+1e-9)
    g=squeeze(g);n=int(.012*SR);g[:n]*=np.linspace(0,1,n);g[-n:]*=np.linspace(1,0,n);g=g/np.sqrt(np.mean(g**2))*.09
    g.astype(np.float32).tofile('/tmp/s.f32')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/s.f32','-af',f'atempo={TEMPO}','-c:a','pcm_f32le',f'audio/v{i}.wav'],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{i}.wav']));V.append(round(d,3))
    print(i,T[i],V[-1],'첫소리',round(float(f),1),'' if not T[i] else('OK' if(f>0)==(T[i][0]=='I') else '<<< 확인'),'끝',round(float(tail)),'dB')
json.dump(V,open('voice.json','w'));print('TOTAL',sum(V)+.25*18+1)
