# [JP ISTP vs ENFJ 나라 대결편] 일본어 음성: 역할별 1테이크를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB(속삭임 -23dB)로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,5.25),'n2':(5.25,11.75),'n3':(11.75,15.85),'n4':(15.85,21.8),'n5':(21.8,28.35),'n7':(28.35,38.6),'n8':(38.6,50.0)},
 'raw/eg.mp3':  {'g1':(0.0,6.95),'g3':(6.95,10.1),'g4':(10.1,12.64)},
 'raw/ig.mp3':  {'k1':(0.0,1.9),'k2':(1.9,3.8),'k3':(3.8,6.4),'k4':(6.4,8.08)},
 'raw/es.mp3':  {'e1':(0.0,4.6),'e2':(4.6,8.25),'e3':(8.25,11.0),'e6':(11.0,17.65),'e7':(17.65,20.6),'e5':(20.6,24.24)},
 'raw/es2.mp3': {'e4':(0.0,2.72)},
 'raw/is.mp3':  {'s1':(0.0,2.4),'s2':(2.4,4.3),'s3':(4.3,5.5),'s4':(5.5,7.28)},
}
WHISPER = {'e5'}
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


# 4번 장면(롤링페이퍼)은 안 쓰지만 build_audio가 돌도록 무음 더미
for k in ['g2','n6']:
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i','anullsrc=r=48000:cl=mono','-t','2','lines/%s.wav'%k],check=True)
