import json,subprocess,numpy as np,sys
F=sys.argv[1];a=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',F,'-vn','-ac','1','-ar','16000','-f','s16le','-']),np.int16).astype(float)/32768
TM=json.load(open('audio/timing.json'));V=json.load(open('voice.json'));acc=0;fail=0
for si,sc in enumerate(TM):
    st=acc/30;acc+=round((V[si]+0.25+(0.3 if si==len(V)-1 else 0))*30)
    for n,(s,d) in sc['lines'].items():
        t=st+0.1+s;g=a[int(t*16000):int((t+d)*16000)];W=min(16000,len(g));db=[20*np.log10(np.sqrt(np.mean(g[j:j+W]**2))+1e-9) for j in range(0,max(1,len(g)-W+1),W)]
        bad=any(x<=-27 and y<=-27 for x,y in zip(db,db[1:])) or (len(db)==1 and db[0]<=-27);fail+=bad;print(si,n,[round(x) for x in db],'FAIL' if bad else '')
print('FAIL',fail)
