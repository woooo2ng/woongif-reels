ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -i voice.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart woongif_broken_ENFP.mp4
python3 - <<'P'
import json,subprocess,numpy as np
V=json.load(open('voice.json'));X=json.load(open('extra.json'));a=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i','woongif_broken_ENFP.mp4','-vn','-ac','1','-ar','16000','-f','s16le','-']),np.int16)/32768
st=0
for i,v in enumerate(V):
  s=a[int((st+.1)*16000):int((st+.1+v)*16000)];db=[20*np.log10(np.sqrt((s[j:j+16000]**2).mean())+1e-9) for j in range(0,len(s)-16000,16000)]
  n=round((v+.25+(.3 if i==4 else 0)+X[i])*30);f=int(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','csv=p=0',f'out/scene_{i}.mp4']))
  print(i,[round(x) for x in db],n==f);st+=n/30
print('total',st,'peak',20*np.log10(abs(a).max()))
P
ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 woongif_broken_ENFP.mp4
