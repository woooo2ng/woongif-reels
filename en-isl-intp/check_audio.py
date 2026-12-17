import json,subprocess,numpy as np,sys
F=sys.argv[1]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',F,'-vn','-ac','1','-ar','16000','-f','s16le','/tmp/a_en_isl_intp.raw'],check=True)
a=np.frombuffer(open('/tmp/a_en_isl_intp.raw','rb').read(),np.int16).astype(float)/32768
TM=json.load(open('timing.json'));nf=[round(d*30) for d in TM['durs']];st=[sum(nf[:i])/30 for i in range(len(nf))]
fail=0;allv=[]
for l in TM['lines']:
    t0=st[l['s']]+l['t0'];seg=a[int(t0*16000):int(l['t1']*16000+st[l['s']]*16000)]
    W=16000 if len(seg)>=16000 else len(seg)
    db=[20*np.log10(np.sqrt(np.mean(seg[j:j+W]**2))+1e-9) for j in range(0,max(1,len(seg)-W+1),W)]
    bad=any(db[i]<=-27 and db[i+1]<=-27 for i in range(len(db)-1)) or (len(db)==1 and db[0]<=-27)
    fail+=bad;allv+=db;print(l['s'],l['k'],[round(x) for x in db],'FAIL' if bad else '')
print('min/max',round(min(allv)),round(max(allv)),'FAIL',fail,'peak',round(20*np.log10(np.abs(a).max()),1))
