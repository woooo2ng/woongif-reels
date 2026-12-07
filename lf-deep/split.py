import subprocess,re,json,os
import numpy as np
exec(open('lines.py').read())
def sil(f,d=0.25,n=-40):
    o=subprocess.run(['ffmpeg','-i',f,'-af',f'silencedetect=noise={n}dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    s=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)];e=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
    return list(zip(s,e))
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32)
def w(t): return len(re.sub(r'\s','',t))+t.count(',')*3+t.count('.')*4+t.count('…')*5+t.count('?')*4
os.makedirs('lines',exist_ok=True)
DUR={}
for ci,(a,b) in enumerate(CHUNKS):
    f=f'raw/c{ci+1}.mp3';T=[L[2] for L in LINES[a-1:b]];ids=[L[0] for L in LINES[a-1:b]]
    x=load(f);dur=len(x)/48000
    S=[s for s in sil(f) if s[0]>0.1 and s[1]<dur-0.1]
    W=[w(t) for t in T];tot=sum(W);cum=[sum(W[:i+1])/tot*dur for i in range(len(T)-1)]
    N=len(cum);M=len(S);INF=1e18
    dp=[[INF]*M for _ in range(N)];bk=[[-1]*M for _ in range(N)]
    cost=lambda i,k:(((S[k][0]+S[k][1])/2-cum[i])/3.0)**2-8*(S[k][1]-S[k][0])
    for k in range(M):dp[0][k]=cost(0,k)
    for i in range(1,N):
        best=INF;bj=-1
        for k in range(M):
            if k-1>=0 and dp[i-1][k-1]<best:best=dp[i-1][k-1];bj=k-1
            if best<INF:dp[i][k]=best+cost(i,k);bk[i][k]=bj
    k=min(range(M),key=lambda k:dp[N-1][k]);ch=[k]
    for i in range(N-1,0,-1):k=bk[i][k];ch.append(k)
    ch=ch[::-1]
    # 경계: 무음 구간 가운데
    bounds=[0]+[(S[k][0]+S[k][1])/2 for k in ch]+[dur]
    env=np.sqrt(np.convolve(x**2,np.ones(480)/480,'same'))
    for i,id_ in enumerate(ids):
        s0=int(bounds[i]*48000);s1=int(bounds[i+1]*48000);seg=x[s0:s1]
        e=env[s0:s1];idx=np.where(e>0.004)[0]
        if len(idx)==0:print('EMPTY',id_);continue
        st=max(0,idx[0]-int(0.025*48000));en=min(len(seg),idx[-1]+int(0.15*48000))
        clip=seg[st:en].copy();fade=int(0.01*48000);clip[:fade]*=np.linspace(0,1,fade);clip[-fade:]*=np.linspace(1,0,fade)
        clip.astype(np.float32).tofile('/tmp/c.f32')
        subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','48000','-ac','1','-i','/tmp/c.f32',f'lines/{id_}.wav'],check=True)
        d=len(clip)/48000;DUR[id_]=round(d,3)
        print(id_,round(bounds[i],2),round(d,2),round(d/w(T[i]),3),T[i][:20])
json.dump(DUR,open('linedur.json','w'))
