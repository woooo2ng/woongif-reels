# 업로드 전 소리 검사: 대사 구간 1초 창 RMS, -27dB 이하 2연속이면 실패. max 0dB도 실패
import json,subprocess,numpy as np,sys,re
f=sys.argv[1]
raw=subprocess.check_output(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar','16000','-f','s16le','-'])
a=np.frombuffer(raw,np.int16).astype(float)/32768
tm=json.load(open('timing.json'));D=tm['durs'];starts=[];acc=0
for d in D: starts.append(acc);acc+=round(d*30)/30
fail=False;allmin=[];allmax=[]
for l in tm['lines']:
    s=starts[l['s']]+l['t0'];seg=a[int(s*16000):int((l['t1'])*16000+int(starts[l['s']]*16000))]
    db=[20*np.log10(np.sqrt(np.mean(seg[j:j+16000]**2))+1e-9) for j in range(0,max(1,len(seg)-8000),16000)]
    if not db: db=[20*np.log10(np.sqrt(np.mean(seg**2))+1e-9)]
    bad=any(db[j]<=-27 and db[j+1]<=-27 for j in range(len(db)-1)) or max(db)<-27
    fail|=bad;allmin+=db
    print(l['s'],l['k'],[round(x) for x in db],'FAIL' if bad else '')
print('max sample dB',round(20*np.log10(np.abs(a).max()),1)); 
if np.abs(a).max()>=0.999: fail=True
print('range',round(min(allmin)),round(max(allmin)));print('SOUND','FAIL' if fail else 'PASS')
