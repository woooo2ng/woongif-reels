# [EN #005 INTP] 내레이션 1테이크 → Scribe 단어 시각으로 문장 경계 → 실제 소리 구간으로 자른 뒤
# 장면별로 자막 단위(문장 묶음) 사이 쉼 0.2초로 이어 붙이고 1.15배속 → audio/v{n}.mp3, voice.json, capt.json
# -ss/-t는 반드시 -i 앞. 클립 음량 -20dB로 맞춤.
import json, re, subprocess, numpy as np, os
SR=48000; SPEED=1.15; GAP=0.2
w=[x for x in json.load(open('raw/words.json'))['words'] if x.get('type','word')=='word']
sents=[];cur=[]
for x in w:
    cur.append(x)
    if re.search(r'[.?!]["”]?$',x['text']): sents.append((cur[0]['start'],cur[-1]['end'])); cur=[]
assert len(sents)==19,len(sents)
UNITS=[[[0]],[[1],[2]],[[3],[4]],[[5],[6]],[[7],[8]],[[9],[10]],[[11],[12]],[[13],[14]],[[15],[16]],[[17],[18]]]
def load(f):
    r=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r,np.float32).copy()
x=load('raw/nar.mp3'); hop=480
e=np.array([np.sqrt((x[i:i+hop]**2).mean()) for i in range(0,len(x)-hop,hop)]); act=e>0.012
flat=[u for sc in UNITS for u in sc]
rms10=np.array([np.sqrt((x[i:i+480]**2).mean()) for i in range(0,len(x)-480,48)])  # 1ms hop, 10ms window
def quiet(lo,hi):  # [lo,hi]초 안에서 10ms 음량이 가장 작은 지점(가운데에 가까운 것 우선)
    i0,i1=max(0,int(lo*1000)),min(len(rms10)-1,int(hi*1000))
    seg=rms10[i0:i1+1]; m=seg.min(); c=np.where(seg<=m*1.5+1e-4)[0]
    return (i0+c[len(c)//2])/1000
CUT=[]  # 단위별 [시작,끝] — 인접 단위는 두 문장 사이 가장 조용한 지점을 공유
st=[sents[u[0]][0] for u in flat]; en=[sents[u[-1]][1] for u in flat]
for k in range(len(flat)):
    a=max(0,st[k]-0.06) if k==0 else quiet(en[k-1]-0.12,st[k]+0.12)
    b=min(len(x)/SR-0.01,en[k]+0.6) if k==len(flat)-1 else quiet(en[k]-0.12,st[k+1]+0.12)
    CUT.append((a,b))
def bounds(a,b): raise SystemExit
os.makedirs('audio',exist_ok=True);os.makedirs('parts',exist_ok=True)
def mean(f):
    v=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
V=[];CAPT=[];k=0
for si,units in enumerate(UNITS):
    segs=[]
    for u in units:
        a,b=CUT[k]; L=round(b-a,3); p=f'parts/p{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i','raw/nar.mp3','-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
        m=mean(p); assert m>-35,(k,m)
        y=load(p)*10**((-20-m)/20); segs.append(y); k+=1
    out=[];st=[];t=0
    for j,y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR)));t+=GAP
        st.append(t);out.append(y);t+=len(y)/SR
    y=np.clip(np.concatenate(out).astype(np.float32),-0.95,0.95)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={SPEED}','-b:a','192k',f'audio/v{si+1}.mp3'],input=y.tobytes(),check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'],capture_output=True,text=True).stdout)
    V.append(round(d,3));CAPT.append([round(s/SPEED,2) for s in st])
    print(si,round(d,2),CAPT[-1],round(mean(f'audio/v{si+1}.mp3'),1))
json.dump(V,open('voice.json','w'));json.dump(CAPT,open('capt.json','w'))
CW={}
for si,c in enumerate(CAPT):
    if len(c)>1: CW[si]=[round(b-a,2) for a,b in zip(c,c[1:]+[V[si]])]
json.dump(CW,open('capw.json','w'))
print('total',round(sum(v+0.7 for v in V)+0.3,2))
