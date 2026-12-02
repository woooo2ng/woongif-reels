# [JP ENTJ 전쟁편] 일본어 음성: 역할별 1테이크를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB(속삭임 -23dB)로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,4.45),'n3':(11.43,17.2),'n4':(17.2,22.6),'n5':(22.6,26.9),'n6':(26.9,33.6),'n7':(33.6,40.2)},
 'raw/nar2.mp3': {'n2':(0.0,6.95),'n8':(6.95,14.56)},  # 일본어 검토 반영 재녹음
 'raw/ej2.mp3': {'e4':(0.0,3.9),'e6':(3.9,6.72)},
 'raw/gen2.mp3': {'g3':(0.0,3.68)},
 'raw/gen.mp3': {'g0':(0.0,3.95),'gc':(3.95,5.9),'g1':(5.9,7.8),'g2':(7.8,10.6),'g4':(14.34,16.35),'g5':(16.35,20.98),'g6':(20.98,23.8),'g7':(23.8,25.16),'g8':(25.16,26.88)},
 'raw/ej.mp3':  {'e3':(0.0,3.73),'e5':(6.93,11.6),'e7':(14.15,18.03),'e8':(18.03,19.28),'ec':(19.28,21.36)},
 'raw/sol.mp3': {'sc':(0.0,1.99),'s1':(1.99,4.88)},
 'raw/foe.mp3': {'fc':(0.0,2.16)},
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

