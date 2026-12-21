import subprocess,json
V=json.load(open('voice.json'));ORDER=[0,1,2,3,5,6]
open('list.txt','w').write(''.join(f"file 'out/scene_{i}.mp4'\n" for i in ORDER))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','list.txt','-c','copy','video.mp4'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','video.mp4','-i','voice.m4a','-map','0:v','-map','1:a','-c:v','copy','-c:a','copy','-shortest','-movflags','+faststart','woongif_INTJ_ISFP_couple_EN.mp4'],check=True)
