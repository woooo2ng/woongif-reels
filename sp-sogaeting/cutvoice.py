import json,numpy as np,subprocess,sys
sys.path.insert(0,'../cp-enfp-intj')
import check_mbti_onset as c
SR=48000;TEMPO=1.2;GAP=.1;h=int(.01*SR)
def src(mp3,wj):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',mp3,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
    S=[];cur=[]
    for w in [w for w in json.load(open(wj)) if w['type']=='word']:
        cur.append(w)
        if w['text'][-1] in '.!?' and w['text']!='굳이?': S.append(cur);cur=[]
    def quiet(a,b):
        k=[(np.sqrt(np.mean(x[int(t*SR):int(t*SR)+h]**2)) if int(t*SR)+h<len(x) else 0,t) for t in np.arange(a,b,.005)]
        m=min(k)[0];q=[t for v,t in k if v<=m*1.5+1e-4];return q[len(q)//2]
    B=[0]+[quiet(S[i][-1]['end']-.3,S[i+1][0]['start']+.3) for i in range(len(S)-1)]+[len(x)/SR]
    y=c.load(mp3);R=[]
    for i,s in enumerate(S):
        g=x[int(B[i]*SR):int(B[i+1]*SR)].copy();a=np.where(np.abs(g)>.006)[0];st=max(0,a[0]-int(.025*SR));g=g[st:min(len(g),a[-1]+int(.12*SR))]
        R.append((g,c.feat(y,B[i]+st/SR+.025)[0],' '.join(w['text'] for w in s)))
    return R
def squeeze(g): # 문장 안 쉼표 무음을 GAP초로 줄임
    n=len(g)//h;r=np.array([np.sqrt(np.mean(g[k*h:(k+1)*h]**2)) for k in range(n)]);q=r<.008;out=[];k=0
    while k<n:
        if q[k]:
            e=k
            while e<n and q[e]: e+=1
            L=(e-k)*h;keep=int(GAP*SR)
            if L>keep and e<n and k>0: out+= [g[k*h:k*h+keep//2]*np.linspace(1,.6,keep//2),g[e*h-keep//2:e*h]*np.linspace(.6,1,keep//2)]
            else: out.append(g[k*h:e*h])
            k=e
        else: out.append(g[k*h:(k+1)*h]);k+=1
    return np.concatenate(out+[g[n*h:]])
A=src('audio/narr.mp3','words.json');X=src('audio/fix.mp3','words_fix.json');A[5]=X[0];A[13]=X[1];A[0]=src('audio/intro.mp3','words_intro.json')[0];A[8]=src('audio/isfp.mp3','words_isfp.json')[0]
T=['','ISTP','ENFP','ISTJ','INFP','ESTP','INTJ','ESFJ','ISFP','ENTP','ISFJ','ESTJ','INFJ','ESFP','INTP','ENFJ','ENTJ','']
V=[]
for i,(g,f,txt) in enumerate(A):
    g=squeeze(g);n=int(.012*SR);g[:n]*=np.linspace(0,1,n);g[-n:]*=np.linspace(1,0,n);g=g/np.sqrt(np.mean(g**2))*.09
    g.astype(np.float32).tofile('/tmp/s.f32')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/s.f32','-af',f'atempo={TEMPO}','-c:a','pcm_f32le',f'audio/v{i}.wav'],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{i}.wav']));V.append(round(d,3))
    print(i,T[i],V[-1],round(float(f),1),'' if not T[i] else ('OK' if (f>0)==(T[i][0]=='I') else '<<< 틀림'),txt)
json.dump(V,open('voice.json','w'));print('TOTAL',sum(V)+.25*len(V)+2)
