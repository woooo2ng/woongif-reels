# MBTI 첫소리 검사: 단어 시작 0.14초의 600~1100Hz/200~450Hz 비(dB). 아(I 유형) ≈ +4~+18, 이(E 유형) ≈ -7~-17. INTJ인데 음수면 "이엔티제이"로 읽힌 것.
import numpy as np,subprocess,sys,json
SR=16000
def load(f):return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
def feat(x,t0,dur=0.14):
    s=x[int(t0*SR):int((t0+dur)*SR)];
    if len(s)<256: return None
    w=s*np.hanning(len(s));F=np.abs(np.fft.rfft(w,4096))**2;fr=np.fft.rfftfreq(4096,1/SR)
    lo=F[(fr>200)&(fr<450)].sum();mid=F[(fr>600)&(fr<1100)].sum();hi=F[(fr>1900)&(fr<2800)].sum()
    return round(10*np.log10((mid+1e-12)/(lo+1e-12)),1),round(10*np.log10((hi+1e-12)/(mid+1e-12)),1)
