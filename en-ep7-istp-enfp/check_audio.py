# 업로드 전 소리 검사: 장면별 내레이션 구간 1초 창 음량(dB), -27dB 이하 2연속이면 FAIL
import json, subprocess, numpy as np, sys
F = sys.argv[1]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',F,'-vn','-ac','1','-ar','16000','-f','s16le','a.raw'],check=True)
a = np.frombuffer(open('a.raw','rb').read(), np.int16).astype(float)/32768
V = json.load(open('voice.json'))
EXTRA={6: 0.3, 7: 0.332, 0: 0, 1: 0.175, 2: 0.009, 3: 0, 4: 0.401, 5: 0.484, 8: 0.977, 9: 1.273}
n = [round((v+0.7+(0.3 if i==len(V)-1 else 0)+EXTRA.get(i,0))*30) for i,v in enumerate(V)]
st=[];acc=0
for k in n: st.append(acc/30); acc+=k
fail=0;allv=[]
for i,v in enumerate(V):
    seg=a[int((st[i]+0.25)*16000):int((st[i]+0.25+v)*16000)]
    db=[20*np.log10(np.sqrt(np.mean(seg[j:j+16000]**2))+1e-9) for j in range(0,len(seg)-16000+1,16000)]
    bad=any(db[k]<=-27 and db[k+1]<=-27 for k in range(len(db)-1)); fail+=bad; allv+=db
    print(i,[round(x) for x in db],'FAIL' if bad else '')
print('min/max',round(min(allv)),round(max(allv)),'FAIL',fail)
