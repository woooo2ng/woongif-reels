import json,subprocess,numpy as np,sys
f=sys.argv[1];SR=48000
x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32)
TM=json.load(open('timing.json'));nf=[round(d*30) for d in TM['durs']];starts=[sum(nf[:i])/30 for i in range(len(nf))]
def db(a,b):
    s=x[int(a*SR):int(b*SR)];return 20*np.log10(np.sqrt(np.mean(s**2))+1e-9) if len(s) else -99
fails=0;lo=[];hi=[]
for si in range(len(nf)):
    vals=[]
    for l in [l for l in TM['lines'] if l['s']==si]:
        a=starts[si]+l["t0"];b=starts[si]+l["t1"];t=a;w=[]
        while t+1<=b+0.01 or (not w and b-a>0.3):
            e=min(t+1,b);w.append(db(t,e));t+=1
            if e>=b:break
        vals+=w
        for i in range(len(w)-1):
            if w[i]<=-27 and w[i+1]<=-27: fails+=1;print('FAIL 2연속',si,l['k'],[round(v,1) for v in w])
    if vals: print('scene',si,'dialogue windows dB',round(min(vals),1),'~',round(max(vals),1))
    lo+=vals
print('mean',round(db(0,len(x)/SR),1),'max',round(20*np.log10(np.abs(x).max()),1),'fails',fails)
