# [JP ENTP 전쟁편 v2] 일본어 음성: 역할별 1테이크를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB(속삭임 -23dB)로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,3.75),'nb':(4.0,7.55),'nk':(8.1,13.15),'nm':(13.7,18.7),'ne':(19.3,26.75)},
 'raw/gen.mp3': {'gb':(0.05,4.75),'gn':(5.05,6.2),'gj':(6.45,9.3),'gm1':(9.4,12.0),'gm2':(12.1,12.8),'gq':(12.9,16.45),'gw':(16.55,18.72)},
 'raw/ej.mp3':  {'eo2':(0.0,0.5),'en':(0.55,3.15),'eo':(3.3,4.62)},
 'raw/sol.mp3': {'s4':(0.05,2.85),'sm':(2.95,4.4),'sm1':(4.42,7.5),'sm2':(7.9,9.95),'sq':(10.25,13.1)},
 'raw/foe.mp3': {'fs':(0.0,2.35),'f1':(2.6,3.95),'f2':(4.0,8.15),'fm1':(8.3,10.6),'fm2':(10.65,13.9)},
 'raw/bt.mp3':  {'bt':(0.0,3.5)},
}
WHISPER = {'gn','sq'}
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

