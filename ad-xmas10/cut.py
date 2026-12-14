# 문장 경계를 가장 조용한 지점으로 잡아 장면별 음성 자르기 (말끝 보존)
import numpy as np, subprocess, json
SR=48000
x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i','raw/narr.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).copy()
ENDS=[3.44,5.6,7.92,13.92]; STARTS=[0.0,3.52,5.76,8.08,14.0]
CW=[[0,2.2],[3.52,4.4],[5.76,6.92],[8.08,10.32,11.68],[14.0,15.08]]
MKW={0:{'close':2.56},1:{'d3':4.4},2:{'boom':6.68},3:{'mb':8.08,'age':8.96,'reg':9.48,'pay':10.32,'done':10.96,'res':11.68},4:{'link':15.08}}
MK={}
def quiet(a,b):
    i0,i1=int(a*SR),int(b*SR);w=int(0.01*SR);best=None
    for i in range(i0,i1-w,w//2):
        e=np.sqrt(np.mean(x[i:i+w]**2))
        if best is None or e<best[0]:best=(e,i+w//2)
    return best[1]/SR
B=[0.0]+[quiet(e-0.3,s+0.3) for e,s in zip(ENDS,STARTS[1:])]+[len(x)/SR]
TEMPO=1.1;V=[];CAPT={}
for k in range(5):
    a,b=B[k],B[k+1]
    seg=x[int(a*SR):int(b*SR)]
    idx=np.where(np.abs(seg)>0.004)[0]
    s=max(0,idx[0]-int(0.025*SR));e=min(len(seg),idx[-1]+int(0.15*SR));seg=seg[s:e].copy()
    n=int(0.008*SR);seg[:n]*=np.linspace(0,1,n);seg[-n:]*=np.linspace(1,0,n)
    seg.astype(np.float32).tofile('/tmp/seg.f32')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','/tmp/seg.f32','-af',f'atempo={TEMPO}','raw/v%d.wav'%k],check=True)
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','raw/v%d.wav'%k]))
    y=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i','raw/v%d.wav'%k,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
    h=int(0.03*SR);db=lambda z:20*np.log10(np.sqrt(np.mean(z**2))+1e-9)
    print(k,round(a,2),round(b,2),'dur',round(d,2),'head',round(db(y[:h]),1),'tail',round(db(y[-h:]),1))
    V.append(round(d,3));t0=(a*SR+s)/SR;CAPT[k]=[0]+[round(max(0,(w-t0)/TEMPO-0.03),2) for w in CW[k][1:]];MK[k]={n:round(max(0,(w-t0)/TEMPO),2) for n,w in MKW.get(k,{}).items()}
LEAD,TAIL=0.25,0.45
D=[v+LEAD+TAIL for v in V];D[-1]+=0.8
json.dump({'LEAD':LEAD,'V':V,'D':[round(d,3) for d in D],'CAPT':CAPT,'MK':MK},open('timing.json','w'))
print(V,round(sum(D),2));print(CAPT);print(json.dumps(MK))
