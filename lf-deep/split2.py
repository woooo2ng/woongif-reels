import subprocess,json,os,re
import numpy as np
exec(open('lines.py').read())
d=json.load(open('scribe.json'))
SRC={'dBHBLLkaF6aaGqmvgp5e':0,'h6ke7jDGKPHq199HXqG1':1,'dJkVRbuwFBSfTm4N46Rj':2,'vxdv4RPbgY38RR2w5IHq':3}
TR={}
for t in d['transcripts']:
    gid=t['source']['url'].split('/')[-2];W=t['words'];W=W if isinstance(W,list) else eval(W)
    TR[SRC[gid]]=[w for w in W if w['type']=='word']
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32)
SR=48000
def quiet(env,a,b):
    a=max(0,int(a*SR));b=min(len(env),int(b*SR))
    if b<=a+10:return a/SR
    i=np.argmin(env[a:b]);return (a+i)/SR
os.makedirs('lines',exist_ok=True);DUR={};BAD=[]
for ci,(a,b) in enumerate(CHUNKS):
    x=load(f'raw/c{ci+1}.mp3');dur=len(x)/SR
    env=np.convolve(np.abs(x),np.ones(480)/480,'same')
    W=TR[ci];T=LINES[a-1:b];k=0;spans=[]
    for L in T:
        n=len(L[2].split());ws=W[k:k+n];k+=n
        if not ws:print('NOWORDS',L[0]);continue
        spans.append((ws[0]['start'],ws[-1]['end']))
        got=''.join(w['text'] for w in ws).replace(' ','');exp=L[2].replace(' ','')
        if got!=exp:BAD.append((L[0],got[:30],exp[:30]))
    print('chunk',ci+1,'words',len(W),'used',k)
    cuts=[0]
    for i in range(len(spans)-1):
        e=spans[i][1];s=spans[i+1][0];cuts.append(quiet(env,min(e,s)-0.3,max(e,s)+0.3) if s>e else quiet(env,s-0.15,e+0.15))
    cuts.append(dur)
    for i,L in enumerate(T):
        s0=int(cuts[i]*SR);s1=int(cuts[i+1]*SR);seg=x[s0:s1];e=env[s0:s1]
        idx=np.where(e>0.004)[0]
        st=max(0,idx[0]-int(0.025*SR));en=min(len(seg),idx[-1]+int(0.15*SR))
        clip=seg[st:en].copy();f=int(0.012*SR);clip[:f]*=np.linspace(0,1,f);clip[-f:]*=np.linspace(1,0,f)
        # 잘림 검사
        h=lambda z:20*np.log10(np.sqrt(np.mean(z**2))+1e-9)
        if h(seg[st:st+int(0.03*SR)])>-38 and i>0:print('HEAD?',L[0],round(h(seg[st:st+1440]),1))
        if h(seg[max(0,en-1440):en])>-38:print('TAIL?',L[0],round(h(seg[en-1440:en]),1))
        clip.astype(np.float32).tofile('/tmp/c.f32')
        subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','48000','-ac','1','-i','/tmp/c.f32',f'lines/{L[0]}.wav'],check=True)
        DUR[L[0]]=round(len(clip)/SR,3)
for b in BAD:print('MISMATCH',b)
json.dump(DUR,open('linedur.json','w'))
print(len(DUR),round(sum(DUR.values()),1))
