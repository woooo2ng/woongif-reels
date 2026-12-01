# [JP ENTP 전쟁편] 일본어 음성: 역할별 1테이크를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,3.6),'n2':(4.1,8.5),'n3':(9.15,16.7),'n4':(17.25,22.1),'n5':(22.65,27.85),'n6':(28.3,32.5)},
 'raw/gen.mp3': {'g1':(0.05,2.8),'g2':(3.15,4.1),'g3':(4.3,7.45),'g4':(7.7,12.1),'g5':(12.5,17.2),'g6':(17.5,20.85)},
 'raw/ej.mp3':  {'e1':(0.15,2.3),'e2':(3.1,5.35),'e3':(5.6,6.25),'e4':(6.4,8.85),'e5a':(9.2,12.25),'e5b':(12.35,13.3),'e6':(13.42,16.1),'e7':(16.2,18.4)},
 'raw/sol.mp3': {'s1':(0.02,1.95),'s2':(2.95,5.75),'s3':(6.3,8.5),'s4':(9.2,12.9),'s5':(13.05,15.7),'s6':(15.78,19.1),'s7':(19.3,19.85),'sc':(19.95,22.9)},
 'raw/foe.mp3': {'f1':(0.0,1.1),'f2':(1.18,4.95),'fc':(5.0,8.0)},
}
WHISPER = set()
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
def dur(f):
    return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
bad = 0
for f, d in R.items():
    for k, (a, b) in d.items():
        L = round(b - a, 3); tmp = f'lines/_{k}.wav'
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',f,
            '-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar','48000','-ac','1',tmp],check=True)
        g = (-23 if k in WHISPER else -20) - mean(tmp)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-af',f'volume={g:.1f}dB,alimiter=limit=0.89:level=false',f'lines/{k}.wav'],check=True)
        os.remove(tmp)
        m, D = mean(f'lines/{k}.wav'), dur(f'lines/{k}.wav')
        ok = m > -35 and abs(D - L) <= 0.1
        bad += not ok
        print(k, 'len', L, 'got', round(D, 3), 'mean', m, 'ok' if ok else 'FAIL')
print('FAIL count', bad)

