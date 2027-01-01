# MBTI 첫소리 자세히: 단어 앞 0.35초~뒤 0.35초를 40ms 간격으로 (에너지 dB, 아/이 비율)
import json,subprocess,numpy as np
SR=48000;x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i','raw/nar.mp3','-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
for w in json.load(open('raw/scribe.json'))['words']:
    if w['text'].startswith('아이엔티'):
        r=[]
        for o in np.arange(-0.36,0.33,0.04):
            a=int((w['start']+o)*SR)
            if a<0: continue
            s=x[a:a+int(.05*SR)];F=np.abs(np.fft.rfft(s*np.hanning(len(s)),16384))**2;f=np.fft.rfftfreq(16384,1/SR)
            e=20*np.log10(np.sqrt((s**2).mean())+1e-9);r.append(f"{o:+.2f}:{'--' if e<-45 else round(10*np.log10(F[(f>600)&(f<1100)].sum()/F[(f>200)&(f<450)].sum()))}")
        print(w['text'],round(w['start'],2),round(w['end'],2),' '.join(r))
