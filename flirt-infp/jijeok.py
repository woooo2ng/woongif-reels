# '지적' 확인: 10ms마다 전체 음량 / 저음(80~350Hz, 성대 울림) / 고음(3~9kHz, 마찰) dB. '지'와 '저' 사이 저음이 끊기면 [지쩍], 이어지면 [지적]
import subprocess,numpy as np,sys
SR=48000
def show(f,a,b):
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
    print(f,a,b)
    for t in np.arange(a,b,0.01):
        s=x[int(t*SR):int((t+.02)*SR)];F=np.abs(np.fft.rfft(s*np.hanning(len(s)),4096))**2/len(s);q=np.fft.rfftfreq(4096,1/SR);d=lambda l,h:round(10*np.log10(F[(q>l)&(q<h)].sum()+1e-9))
        print(f"{t:.2f}:{d(60,10000)}/{d(80,350)}/{d(3000,9000)}",end='  ')
    print()
if __name__=='__main__': show(sys.argv[1],float(sys.argv[2]),float(sys.argv[3]))
