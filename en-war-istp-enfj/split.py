# 영어 음성: 역할별 한 번에 뽑은 파일(eleven_v4, 1테이크)을 Scribe 단어 타임스탬프 + silencedetect 무음 중간점에서 자름
# 주의: -ss/-t는 반드시 -i 앞에 (뒤에 두면 afade 시점이 원본 기준이 되어 무음 클립이 됨)
import subprocess, os, re
os.makedirs('lines', exist_ok=True)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
R = {
 'raw/nar.mp3': {'n1':(0,4.35),'n2':(4.35,9.65),'n3':(9.65,12.90),'n4':(12.90,17.38),'n5':(17.38,23.12),'n7':(23.12,30.59),'n8':(30.59,None)},
 'raw/eg.mp3':  {'g1':(0,5.90),'g3':(5.90,8.83),'g4':(8.83,None)},
 'raw/ig.mp3':  {'k1':(0,1.60),'k2':(1.60,3.06),'k3':(3.06,4.92),'k4':(4.92,None)},
 'raw/es.mp3':  {'e1':(0,4.41),'e2':(4.41,8.65),'e3':(8.65,11.21),'e5':(11.21,15.08),'e6':(15.08,20.87),'e7':(20.87,None)},
 'raw/es2.mp3': {'e4':(0,None)},
 'raw/is.mp3':  {'s1':(0,1.87),'s2':(1.87,3.72),'s3':(3.72,4.75),'s4':(4.75,None)},
}
bad = []
for f, d in R.items():
    D = dur(f)
    for k, (a, b) in d.items():
        b = D if b is None else b; L = b - a
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',f,
                        '-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.04:.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{k}.wav'],check=True)
        o = subprocess.run(['ffmpeg','-i',f'lines/{k}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1))
        dd = dur(f'lines/{k}.wav')
        ok = mv > -35 and abs(dd - L) <= 0.1
        if not ok: bad.append(k)
        print(k, round(L,2), round(dd,2), mv, 'OK' if ok else 'FAIL')
print('FAILED', bad) if bad else print('all clips ok')
