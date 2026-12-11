# 업로드 전 소리 검사: 대사(사람 목소리) 구간 1초 창 RMS, -27dB 이하 2연속이면 실패. max 0dB도 실패. (좀비 신음 제외)
import json,subprocess,numpy as np,sys
f=sys.argv[1]
raw=subprocess.check_output(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar','16000','-f','s16le','-'])
a=np.frombuffer(raw,np.int16).astype(float)/32768
tm=json.load(open('audio/timing.json'));V=json.load(open('voice.json'))
n=[round((v+0.7+(0.3 if i==len(V)-1 else 0))*30) for i,v in enumerate(V)]
starts=[];acc=0
for k in n: starts.append(acc/30);acc+=k
fail=False;allv=[]
for si,sc in enumerate(tm):
    for nm,(st,d) in sc['lines'].items():
        if nm[0]=='z': continue
        s=starts[si]+0.25+st;seg=a[int(s*16000):int((s+d)*16000)]
        db=[20*np.log10(np.sqrt(np.mean(seg[j:j+16000]**2))+1e-9) for j in range(0,max(1,len(seg)-8000),16000)]
        if not db: db=[20*np.log10(np.sqrt(np.mean(seg**2))+1e-9)]
        bad=any(db[j]<=-27 and db[j+1]<=-27 for j in range(len(db)-1)) or max(db)<-27
        fail|=bad;allv+=db
        print(si,nm,[round(x) for x in db],'FAIL' if bad else '')
mx=np.abs(a).max();print('max sample dB',round(20*np.log10(mx),1))
if mx>=0.999: fail=True
print('range',round(min(allv)),round(max(allv)));print('SOUND','FAIL' if fail else 'PASS')
