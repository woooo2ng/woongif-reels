# 업로드 전 소리 검사: 장면별 대사 구간 1초 창 RMS, -27dB 이하 2연속이면 실패 / max_volume 0dB 실패
import json,subprocess,numpy as np,re,sys
f=sys.argv[1] if len(sys.argv)>1 else 'woongif_JP_036_ENTP.mp4'
raw=subprocess.check_output(['ffmpeg','-v','error','-i',f,'-vn','-ac','1','-ar','16000','-f','s16le','-'])
a=np.frombuffer(raw,np.int16).astype(float)/32768
V=json.load(open('voice.json'))
n=[round((v+0.25+(0.3 if i==len(V)-1 else 0))*30) for i,v in enumerate(V)];starts=[];acc=0
for k in n: starts.append(acc/30);acc+=k
fail=False
for i,v in enumerate(V):
    s=starts[i]+0.1;seg=a[int(s*16000):int((s+v)*16000)]
    db=[20*np.log10(np.sqrt(np.mean(seg[j:j+16000]**2))+1e-9) for j in range(0,max(1,len(seg)-8000),16000)]
    bad=any(db[j]<=-27 and db[j+1]<=-27 for j in range(len(db)-1)) or max(db)<-27
    fail|=bad;print(i,[round(x) for x in db],'FAIL' if bad else '')
o=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-vn','-f','null','-'],capture_output=True,text=True).stderr
mx=float(re.search(r'max_volume: ([-\d.]+)',o).group(1));print('max_volume',mx,'mean',re.search(r'mean_volume: ([-\d.]+)',o).group(1))
if mx>=-0.1: fail=True
print('SOUND','FAIL' if fail else 'PASS')
