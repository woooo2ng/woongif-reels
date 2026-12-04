# [JP INTJ 전쟁편] 역할별 1테이크를 무음 구간 중간점에서 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에. 대사 평균 -20dB(속삭임 -23dB).
import subprocess, os, json, re
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0,4.55),'n2':(4.55,11.43),'n3':(11.43,16.47),'n4':(16.47,21.65),'n5':(21.65,29.31),'n6':(29.31,34.11),'n7':(34.11,39.92)},
 'raw/gen.mp3': {'g1':(0,0.87),'g2':(0.87,2.43),'g3':(2.43,7.43),'g4':(7.43,10.2),'g5':(10.2,12.34),'g6':(12.34,14.42),'g7':(14.42,15.6),'g8':(15.6,18.85),'g9':(18.85,20.08)},
 'raw/foeg.mp3':{'e1':(0,0.81),'e2':(0.81,2.26),'e3':(2.26,3.75),'e4':(3.75,7.12)},
 'raw/sol.mp3': {'s1':(0,1.58),'s2':(1.58,4.43),'s3':(4.43,6.24)},
 'raw/foe.mp3': {'f1':(0,6.08),'f2':(6.08,10.37),'f3':(10.37,12.24)},
}
WHISPER = {'g8','g9','e4'}
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.search(r'mean_volume: ([-\d.]+)',v).group(1))
def dur(f):
    return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
bad = 0; cuts = {}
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
        bad += not ok; cuts[k] = [a, 0]
        print(k, 'len', L, 'got', round(D, 3), 'mean', m, 'ok' if ok else 'FAIL')
json.dump(cuts, open('lines/cuts.json','w'))
print('FAIL count', bad)
