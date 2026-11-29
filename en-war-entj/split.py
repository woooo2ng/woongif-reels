# 영어 음성: 역할별 한 번에 뽑은 파일(eleven_v4, 1테이크)을 Scribe 단어 타임스탬프 + silencedetect 무음 중간점에서 자름
# 주의: -ss/-t는 반드시 -i 앞에 (뒤에 두면 afade 시점이 원본 기준이 되어 무음 클립이 됨)
import subprocess, os, re
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0,3.78),'n2':(3.78,8.30),'n3':(8.30,12.08),'n4':(12.08,17.12),'n5':(17.12,20.46),'n6':(20.46,25.36),'n7':(25.36,30.38),'n8':(30.38,35.52)},
 'raw/gen.mp3': {'g0':(0,4.36),'gc':(4.36,5.72),'g1':(5.72,7.53),'g2':(7.53,9.82),'g3':(9.82,14.58),'g4':(14.58,15.94),'g5':(15.94,19.77),'g6':(19.77,22.08),'g7':(22.08,23.0),'g8':(23.0,24.88)},
 'raw/ej.mp3':  {'e3':(0,2.72),'e4':(2.72,5.48),'e5':(5.48,8.78),'e6':(8.78,10.5),'e7':(10.5,13.04),'e8':(13.04,14.09),'ec':(14.09,15.49)},
 'raw/sol.mp3': {'sc':(0,1.19),'s1':(1.19,3.08)},
 'raw/foe.mp3': {'fc':(0,1.306)},
}
bad = []
for f, d in R.items():
    for k, (a, b) in d.items():
        L = b - a
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',f,
                        '-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.04:.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{k}.wav'],check=True)
        o = subprocess.run(['ffmpeg','-i',f'lines/{k}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1))
        dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'lines/{k}.wav']))
        ok = mv > -35 and abs(dur - L) <= 0.1
        if not ok: bad.append(k)
        print(k, round(L,2), round(dur,2), mv, 'OK' if ok else 'FAIL')
print('FAILED', bad) if bad else print('all clips ok')
