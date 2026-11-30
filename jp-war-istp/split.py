# 일본어 음성: 역할별 1테이크를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB(속삭임 -23dB)로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,3.8),'n2':(3.9,8.8),'n3':(8.9,15.05),'n4':(15.1,22.0),'n5':(22.1,28.1),'n6':(28.2,33.1),'n7':(33.15,38.45),'n8':(38.5,42.8),'n9':(42.85,49.0),'n10':(49.05,53.9)},
 'raw/ej.mp3':  {'e1':(0.0,3.5),'e2':(3.6,7.5)},
 'raw/gen.mp3': {'g1':(0.0,1.0),'g2':(1.05,2.75),'g3':(2.9,4.15)},
 'raw/sol.mp3': {'s1':(0.1,1.8),'s2':(1.9,3.8),'s5':(3.9,6.1),'s4':(6.1,8.2),'s6':(8.3,9.35),'s7':(9.4,10.3)},
 'raw/foe.mp3': {'f4':(0.0,2.2),'gw':(2.25,5.2),'fN':(5.3,7.25),'f6':(7.3,8.22)},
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
