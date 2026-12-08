# 업로드 전 소리 검사: 장면별 대사 구간 1초 창 음량(dB), -27dB 이하 2연속이면 FAIL, max 0dB면 FAIL
import json, subprocess, numpy as np, sys
F = sys.argv[1]
ORD=[0,1,3,4,5,6,7,8]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',F,'-vn','-ac','1','-ar','16000','-f','s16le','a.raw'],check=True)
a = np.frombuffer(open('a.raw','rb').read(), np.int16).astype(float)/32768
TM = json.load(open('timing.json')); V=[TM[i]['len'] for i in ORD]
n = [round((v+0.4+(0.3 if i==len(V)-1 else 0))*30) for i,v in enumerate(V)]
st=[];acc=0
for k in n: st.append(acc/30); acc+=k
fail=0;allv=[]
for si,i in enumerate(ORD):
    L=TM[i]['lines']; a0=min(v[0] for v in L.values()); a1=max(v[0]+v[1] for v in L.values())
    seg=a[int((st[si]+0.25+a0)*16000):int((st[si]+0.25+a1)*16000)]
    db=[20*np.log10(np.sqrt(np.mean(seg[j:j+16000]**2))+1e-9) for j in range(0,max(1,len(seg)-16000+1),16000)]
    bad=any(db[k]<=-27 and db[k+1]<=-27 for k in range(len(db)-1)); fail+=bad; allv+=db
    print(i,[round(x) for x in db],'FAIL' if bad else '')
    # 줄별 평균
    for nm,(s0,ln) in L.items():
        sg=a[int((st[si]+0.25+s0)*16000):int((st[si]+0.25+s0+ln)*16000)]
        d=20*np.log10(np.sqrt(np.mean(sg**2))+1e-9)
        if d<-30: print('   LOW LINE',nm,round(d,1)); fail+=1
mx=np.abs(a).max(); print('max',round(20*np.log10(mx+1e-9),2),'dBFS'); 
if mx>=0.999: fail+=1
print('min/max',round(min(allv)),round(max(allv)),'FAIL',fail)
