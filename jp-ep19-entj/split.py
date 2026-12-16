# 역할별 1테이크 음성을 대사 단위로 자름(Scribe/TTS 단어 시각 근처에서 가장 조용한 지점). -ss/-t는 -i 앞.
import subprocess, os, re, numpy as np
os.makedirs('lines', exist_ok=True)
SR=48000
def rd(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
# (이름, 말 끝, 다음 말 시작) — Scribe(내레이션) / TTS 단어 시각(그 외)
R={
 'raw/nar.mp3':[('n1',3.6,3.64),('n2',10.48,10.68),('n3a',15.04,15.12),('n3b',19.52,19.6),('n5a',21.6,21.76),('n5b',29.68,29.8),('n6',35.68,35.68),('n7',46.08,46.08),('n8',54.4,54.4),('n9',63.92,63.92),('n10',67.6,None)],
 'raw/entj.mp3':[('e1',1.84,1.96),('e3',4.4,4.68),('e4',6.32,6.48),('e5',9.92,None)],
 'raw/sato.mp3':[('j1',1.6,1.68),('j3',4.16,None)],
 'raw/takeru.mp3':[('k1',1.52,1.6),('k2',5.84,None)],
 'raw/tetsu.mp3':[('c1',1.44,None)],
 'raw/nao.mp3':[('f1',2.4,3.12),('f2',5.84,None)],
}
fr=int(0.01*SR)
for f,L in R.items():
    x=rd(f);n=len(x)//fr;lv=np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(n)])
    sd=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',sd)];en=[float(v) for v in re.findall(r'silence_end: ([\d.]+)',sd)]
    sil=list(zip(st,en[:len(st)]))
    cuts=[0.0]
    for (nm,e,s),(nm2,_,_) in zip(L,L[1:]):
        b=(e+(s if s is not None else e))/2
        c=min(sil,key=lambda p:abs((p[0]+p[1])/2-b+0.15) if p[0]<b+0.25 else 99)
        cuts.append((c[0]+c[1])/2);print('  cut',nm,'->',nm2,'b=',round(b,2),'sil',[round(v,2) for v in c])
    cuts.append(len(x)/SR)
    for k,(nm,_,_) in enumerate(L):
        a,b=cuts[k],cuts[k+1]
        tmp=f'lines/{nm}_raw.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f,'-ar','48000','-ac','1',tmp],check=True)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-af','loudnorm=I=-20:TP=-2:LRA=7','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        y=rd(f'lines/{nm}.wav');e0=20*np.log10(np.sqrt(np.mean(y[:int(0.03*SR)]**2))+1e-9);e1=20*np.log10(np.sqrt(np.mean(y[-int(0.03*SR):]**2))+1e-9)
        vd=subprocess.run(['ffmpeg','-i',f'lines/{nm}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv=[l.split(':')[1].strip() for l in vd.split('\n') if 'mean_volume' in l or 'max_volume' in l]
        print(nm,round(a,2),round(b,2),'edge dB',round(e0),round(e1),'!!' if max(e0,e1)>-38 else '',mv)
