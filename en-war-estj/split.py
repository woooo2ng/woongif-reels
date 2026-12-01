# 영어 음성: 역할별 1테이크(eleven_v4)를 Scribe 단어 타임스탬프 + silencedetect 무음 중간점에서 자름
# 주의: -ss/-t는 반드시 -i 앞에 (뒤에 두면 afade 시점이 원본 기준이 되어 무음 클립이 됨)
import subprocess, os, re
os.makedirs('lines', exist_ok=True)
E_ = 99
R = {
 'raw/nar.mp3': {'n1':(0,4.09),'n2':(4.09,8.85),'n3':(8.85,12.55),'n4':(12.55,16.28),'n5':(16.28,20.37),'n6':(20.37,25.72),'n7':(25.72,29.77),'n8':(29.77,E_)},
 'raw/gen.mp3': {'g1':(0,6.40),'g2':(6.40,8.80),'g3':(8.80,9.80),'g4':(9.80,14.01),'g5':(14.01,17.50),'g6':(17.50,E_)},
 'raw/ej.mp3':  {'e1':(0,5.46),'e2':(5.46,9.28),'e3':(9.28,13.26),'e4':(13.26,E_)},
 'raw/sol.mp3': {'sc':(0,1.05),'s1':(1.05,2.76),'s2':(2.76,6.38),'s3':(6.38,7.39),'s4':(7.39,11.70),'s5':(11.70,13.64),'s6':(13.64,15.47),'s7':(15.47,E_)},
 'raw/foe.mp3': {'fc':(0,1.22),'f1':(1.22,2.09),'f2':(2.09,5.27),'f3':(5.27,9.08),'r1':(9.15,E_)},
}
GAIN = {'r1': 10}  # 지친 속삭임 톤이라 원본이 작음 → 클립 자체에 +10dB
bad = []
for f, d in R.items():
    tot = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
    for k, (a, b) in d.items():
        b = min(b, tot); L = b - a
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',f,
                        '-af',(f'volume={GAIN[k]}dB,' if k in GAIN else '')+f'afade=t=in:d=0.02,afade=t=out:st={L-0.04:.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{k}.wav'],check=True)
        o = subprocess.run(['ffmpeg','-i',f'lines/{k}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv = float(re.search(r'mean_volume: ([-\d.]+)', o).group(1))
        dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'lines/{k}.wav']))
        ok = mv > -35 and abs(dur - L) <= 0.1
        if not ok: bad.append(k)
        print(k, round(L,2), round(dur,2), mv, 'OK' if ok else 'FAIL')
print('FAILED', bad) if bad else print('all clips ok')
