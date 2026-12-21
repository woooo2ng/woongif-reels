# 업로드 전 소리 검사: 장면별 내레이션 구간 1초 창 음량(dB), -27dB 이하 2연속이면 FAIL
import json, subprocess, numpy as np, sys
F = sys.argv[1]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',F,'-vn','-ac','1','-ar','16000','-f','s16le','/tmp/claude-0/en_intj_a.raw'],check=True)
a = np.frombuffer(open('/tmp/claude-0/en_intj_a.raw','rb').read(), np.int16).astype(float)/32768
V = json.load(open('voice.json'))
ORDER=[0,1,2,3,5,6]
st={};acc=0
for i in ORDER: st[i]=acc/30; acc+=round((V[i]+0.7+(0.3 if i==len(V)-1 else 0))*30)
fail=0;allv=[]
for i in ORDER:
    v=V[i]
    seg=a[int((st[i]+0.25)*16000):int((st[i]+0.25+v)*16000)]
    db=[20*np.log10(np.sqrt(np.mean(seg[j:j+16000]**2))+1e-9) for j in range(0,len(seg)-16000+1,16000)]
    bad=any(db[k]<=-27 and db[k+1]<=-27 for k in range(len(db)-1)); fail+=bad; allv+=db
    print(i,[round(x) for x in db],'FAIL' if bad else '')
print('min/max',round(min(allv)),round(max(allv)),'FAIL',fail)
