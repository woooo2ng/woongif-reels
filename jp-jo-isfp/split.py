# 役別の音声 → 行ごとのwav。無音区間の中央で切る。-ss/-t は -i の前。
import subprocess,os
os.makedirs('lines',exist_ok=True)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
# (名前, 開始, 終了) 開始/終了は前後の無音の中央
R={
 'nar':[('n1',0,4.69),('n2',4.69,8.10),('n3',8.10,14.56),('n4',14.56,20.48),('n5',20.48,24.27),('n6',24.27,None)],
 'king':[('k1',0,4.09),('k2',4.09,6.75),('k3',6.75,7.82),('k4',7.82,10.17),('k5',10.17,11.40),('k6',11.40,14.08),('k7',14.08,16.35),('k8',16.35,18.43),('k9',18.43,23.22),('kc',23.22,None)],
 'reb':[('r1',0,2.65),('r2',2.65,4.98),('r3',4.98,8.03),('rc',8.03,None)],
 'ser':[('s1',0,2.38),('s2',2.38,3.95),('s3',3.95,6.78),('s4',6.78,8.35),('s5',8.35,10.58),('sc',10.58,None)],
}
for f,L in R.items():
    D=dur(f'raw/{f}.mp3')
    for n,a,b in L:
        b=D if b is None else b
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f'raw/{f}.mp3','-ar','48000','-ac','1',f'lines/{n}.wav'],check=True)
for n in sorted(os.listdir('lines')):
    v=subprocess.run(['ffmpeg','-i',f'lines/{n}','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    m=float(v.split('mean_volume:')[1].split('dB')[0]); print(n,round(dur('lines/'+n),2),m); assert m>-35
