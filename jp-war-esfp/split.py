# [JP ESFP 전쟁편] 역할별 1테이크(eleven_v4)를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,4.0),'n3':(4.3,9.8),'n4':(9.85,14.0),'n5':(14.1,18.55),'n6a':(18.6,22.65),'n6b':(22.7,27.0),
                 'n7a':(27.3,29.1),'n7b':(29.15,30.6),'n7c':(30.7,33.76)},
 'raw/gen2.mp3': {'g1':(0.0,2.88)},  # v2: 지웅 피드백 — 연설·NG 대신 '前置きはいい。戦争、始めるぞ！'
 'raw/gen.mp3': {'g2':(3.35,4.8),'g4':(4.85,8.1),'g5a':(8.15,9.55),'g5b':(9.6,12.0),'g6a':(12.05,14.2),
                 'g6b':(14.25,15.1),'g7a':(15.15,18.55),'g7b':(18.6,20.32)},
 'raw/sol.mp3': {'s2a':(0.0,2.65),'s2b':(2.7,3.9),'s3':(4.0,7.15),'c5a':(7.2,10.6),'c5b':(10.65,13.04)},
 'raw/foe.mp3': {'e3a':(0.0,1.88),'e3b':(1.88,3.7),'t5a':(3.75,7.45),'t5b':(7.5,10.0)},
 'raw/ej.mp3':  {'j6a':(0.0,1.25),'j6b':(1.25,2.88)},
}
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
        g = -20 - mean(tmp)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tmp,'-af',f'volume={g:.1f}dB,alimiter=limit=0.89:level=false',f'lines/{k}.wav'],check=True)
        os.remove(tmp)
        m, D = mean(f'lines/{k}.wav'), dur(f'lines/{k}.wav')
        ok = m > -35 and abs(D - L) <= 0.1
        bad += not ok
        print(k, 'len', L, 'got', round(D, 3), 'mean', m, 'ok' if ok else 'FAIL')
print('FAIL count', bad)
