# 문장 경계를 가장 조용한 지점으로 잡아 장면별 음성 자르기 (말끝 보존)
import numpy as np, subprocess, json
SR=48000
x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i','raw/narr.mp3','-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).copy()
ENDS=[6.56,10.48,13.92,16.0,20.32]; STARTS=[0.0,6.64,10.56,14.0,16.08,20.4]
CW=[[0,2.4,4.72],[6.64,7.76,9.6],[10.56,11.8],[14.0],[16.08,18.48],[20.4,23.04,25.68]]
MKW={1:{'link':7.04,'xm':8.44,'go':9.6},2:{'me':10.8,'w1':12.44,'w2':12.8,'w3':13.2},3:{'age':14.48,'reg':15.0},4:{'intro':16.48,'insta':17.36,'submit':18.0,'pay':18.96,'done':19.68},5:{'reveal':21.76,'like':23.36,'open':24.32,'dl':25.68},0:{'boom':2.64}}
MK={}
def quiet(a,b):
    i0,i1=int(a*SR),int(b*SR);w=int(0.01*SR);best=None
    for i in range(i0,i1-w,w//2):
        e=np.sqrt(np.mean(x[i:i+w]**2))
        if best is None or e<best[0]:best=(e,i+w//2)
    return best[1]/SR
B=[0.0]+[quiet(e-0.3,s+0.3) for e,s in zip(ENDS,STARTS[1:])]+[len(x)/SR]
TEMPO=1.1;V=[];CAPT={}
for k in range(6):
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
D=[v+LEAD+TAIL for v in V];D[-1]+=0.6
json.dump({'LEAD':LEAD,'V':V,'D':[round(d,3) for d in D],'CAPT':CAPT,'MK':MK},open('timing.json','w'))
print(V,round(sum(D),2));print(CAPT);print(json.dumps(MK))
