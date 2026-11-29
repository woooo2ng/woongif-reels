# 일본어 음성: 역할별 1테이크를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB(속삭임 -23dB)로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,4.85),'n2':(5.65,14.25),'n3':(15.05,19.05),'n9':(19.95,24.85),'n5':(25.68,30.37),'n6':(31.18,36.1),'n7':(36.9,44.25),'n8':(45.1,47.1)},
 'raw/eg.mp3': {'g1':(0.06,2.06),'g2':(2.48,7.93),'g3':(8.32,9.37),'gc':(9.74,10.91)},
 'raw/ig.mp3': {'k1':(1.2,3.88),'k2':(4.55,7.56)},
 'raw/es.mp3': {'e1':(0.02,4.01),'e4':(4.27,9.2),'e2':(9.63,12.78),'e3':(13.13,15.54),'ec':(15.77,16.77)},
 'raw/is.mp3': {'s4':(0.07,5.45),'s5':(5.7,8.39),'s6':(8.95,9.62),'s1':(9.97,11.46),'s2':(11.78,14.58),'s3':(14.68,16.8)},
}
WHISPER = {'s4', 's1'}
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
