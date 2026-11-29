# 역할별 1테이크 음성을 대사별로 자른다. -ss/-t는 반드시 -i 앞에 (클립 기준 페이드).
import subprocess, json, os
for n in ["narr","sol","cap","esol","ecap"]:
    if not os.path.exists(f"audio/{n}.wav"): subprocess.run(["ffmpeg","-y","-loglevel","error","-i",f"audio/{n}.mp3","-ac","1","-ar","44100",f"audio/{n}.wav"],check=True)
# (역할, 시작, 끝, 영상 위치, 다음 대사 위치)
L=[('narr',0.03,2.42,0.15,2.30),('narr',2.46,3.70,2.32,4.35),
('sol',0.02,1.60,4.35,5.80),('sol',2.26,3.68,5.85,8.40),
('cap',0.02,3.76,8.40,12.30),
('sol',4.26,5.42,12.32,13.57),('sol',6.02,8.08,13.60,15.83),('sol',8.57,10.24,15.85,17.33),('sol',10.72,12.36,17.35,19.50),
('sol',12.91,14.95,19.55,22.30),
('cap',4.05,6.50,22.35,27.70),
('esol',0.00,1.95,27.95,32.30),('esol',2.42,4.18,32.32,33.85),('esol',4.42,6.13,33.88,36.10),('esol',6.41,8.42,36.15,39.40),
('ecap',0.02,2.72,39.42,41.72),('ecap',2.89,4.16,41.75,44.85),
('narr',4.54,6.31,44.88,46.40),('narr',6.70,8.68,46.42,49.0)]
out=[]
for i,(n,a,b,at,nxt) in enumerate(L):
    d=round(b-a,3); avail=nxt-at-0.08
    tempo=round(min(1.25,max(1.0,d/avail)),3)
    af=f'afade=t=in:d=0.02,afade=t=out:st={d-0.05:.3f}:d=0.05'+(f',atempo={tempo}' if tempo>1 else '')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(a),'-t',str(d),'-i',f'audio/{n}.wav','-af',af,'-ar','48000','-ac','1',f'audio/c{i:02d}.wav'],check=True)
    r=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/c{i:02d}.wav'],capture_output=True,text=True).stdout.strip()
    v=subprocess.run(['ffmpeg','-i',f'audio/c{i:02d}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mv=float(v.split('mean_volume:')[1].split('dB')[0])
    tgt=-23 if 5<=i<=8 else -20   # 속마음(속삭임)은 조금 작게
    g=tgt-mv
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'audio/c{i:02d}.wav','-af',f'volume={g:.1f}dB,alimiter=limit=0.89:level=false',f'audio/v{i:02d}.wav'],check=True)
    v=subprocess.run(['ffmpeg','-i',f'audio/v{i:02d}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mv=float(v.split('mean_volume:')[1].split('dB')[0])
    exp=round(d/tempo,3)
    print(i,n,'dur',r,'exp',exp,'tempo',tempo,'mean',mv, 'FAIL' if mv<-35 or abs(float(r)-exp)>0.1 or float(r)/1>avail+0.15 else 'ok')
    out.append({'at':at,'dur':float(r),'role':n})
json.dump(out,open('voice.json','w'),indent=0)
