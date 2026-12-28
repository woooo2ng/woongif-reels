# n1 = 좀비편 "온 세상이 아이엔티피인데"(아이 또렷) + 이번 녹음 "조선시대라면?"
import subprocess,numpy as np
SR=48000
def rd(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-']),np.float32).copy()
def quiet(x,a,b):
    h=480;r=[np.sqrt(np.mean(x[i:i+h]**2)) for i in range(int(a*SR),int(b*SR),h)];return a+int(np.argmin(r))*0.01
A=rd('raw/nar_zombie.mp3');B=rd('raw/nar1.mp3')
ca=quiet(A,1.9,2.3);cb=quiet(B,2.45,2.72);print('cut',ca,cb)
a=A[:int(ca*SR)];b=B[int(cb*SR):];act=lambda x:np.sqrt(np.mean(x[np.abs(x)>0.02]**2));b=b*act(a)/act(b)
g=np.zeros(int(0.12*SR));y=np.concatenate([a,g,b]);
for n,x in(('a',a),('b',b)): print(n,len(x)/SR)
print('조선 onset',(len(a)+len(g)+np.where(np.abs(b)>0.02)[0][0])/SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','lines/n1.wav'],input=y.astype(np.float32).tobytes(),check=True)
