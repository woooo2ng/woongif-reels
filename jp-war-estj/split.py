# [JP ESTJ 전쟁편] 일본어 음성: 역할별 1테이크를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB(속삭임 -23dB)로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,4.0),'n2':(4.0,10.9),'n3':(10.9,14.65),'n4':(14.65,19.1),'n5':(19.1,24.2),'n6':(24.2,30.0),'n7':(30.0,34.4),'n8':(34.4,41.84)},
 'raw/gen.mp3': {'g1':(0.0,7.0),'g2':(7.0,9.05),'g3':(9.05,10.45),'g4':(10.45,15.05),'g5':(15.05,19.1),'g6':(19.1,20.32)},
 'raw/ej.mp3':  {'e1':(0.0,4.85),'e2':(4.85,9.0),'e3':(9.0,13.05),'e4':(13.05,16.24)},
 'raw/sol.mp3': {'sc':(0.0,1.4),'s1':(1.4,3.55),'s2':(3.55,8.6),'s3':(8.6,9.75),'s4':(9.75,16.05),'s5':(16.05,17.75),'s6':(17.75,20.1),'s7':(20.1,23.12)},
 'raw/foe.mp3': {'fc':(0.0,1.45),'f1':(1.45,2.25),'f2':(2.25,6.45),'f3':(6.45,10.4),'r1':(10.4,13.52)},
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

