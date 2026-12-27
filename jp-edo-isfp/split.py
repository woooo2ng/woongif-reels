# 役別の音声 → 行ごとのwav。無音区間の中央で切る。-ss/-t は -i の前。
import subprocess,os
os.makedirs('lines',exist_ok=True)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
# (名前, 開始, 終了) 開始/終了は前後の無音の中央
R={
 'nar':[('n1',0,4.22),('n2',4.22,7.31),('n3',7.31,13.62),('n4',13.62,18.72),('n5',18.72,22.00),('n6',22.00,None)],
 'king':[('k1',0,3.98),('k2',3.98,7.47),('k3',7.47,9.03),('k4',9.03,11.66),('k5',11.66,13.03),('k6',13.03,16.15),('k7',16.15,18.60),('k8',18.60,20.94),('k9',20.94,26.23),('kc',26.23,None)],
 'reb':[('r1',0,3.06),('r2',3.06,5.54),('r3',5.54,8.62),('rc',8.62,None)],
 'ser':[('s1',0,2.16),('s2',2.16,3.59),('s3',3.59,6.00),('s4',6.00,7.50),('s5',7.50,10.02),('sc',10.02,None)],
}
for f,L in R.items():
    D=dur(f'raw/{f}.mp3')
    for n,a,b in L:
        b=D if b is None else b
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{b-a:.3f}','-i',f'raw/{f}.mp3','-ar','48000','-ac','1',f'lines/{n}.wav'],check=True)
for n in sorted(os.listdir('lines')):
    v=subprocess.run(['ffmpeg','-i',f'lines/{n}','-af','silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.1:stop_threshold=-45dB,volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    m=float(v.split('mean_volume:')[1].split('dB')[0]); print(n,round(dur('lines/'+n),2),m); assert m>-35
