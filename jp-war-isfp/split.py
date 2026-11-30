# [JP ISFP 전쟁편] 일본어 음성: 역할별 1테이크를 무음 구간(seg.py)·Scribe 문장 타임스탬프 기준으로 대사별로 자른다.
# -ss/-t는 반드시 -i 앞에 (클립 기준 페이드). 대사별 평균 음량을 -20dB(속삭임 -23dB)로 맞춘다.
import subprocess, os
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': {'n1':(0.0,3.95),'n2':(4.65,7.2),'n3':(7.7,15.8),'n4':(16.4,22.95),'n5':(23.65,31.95),'n6':(32.5,37.75),'n7':(38.2,41.9),'n11':(42.5,46.8),'n10':(47.3,53.65)},
 'raw/gen.mp3': {'g1':(0.0,3.15),'g4':(3.75,6.35),'g5':(6.75,8.2),'g2':(8.45,11.5),'g3':(11.55,12.3),'g6a':(12.42,13.6),'g6b':(14.1,15.9),'g8':(16.25,17.7),'gw':(17.85,19.45)},
 'raw/ej.mp3':  {'e1':(0.0,2.95),'e2':(3.5,6.3),'e3':(6.5,8.0),'e4':(8.2,9.75),'ew':(9.85,11.55)},
 'raw/sol.mp3': {'s2':(0.0,4.75),'s3':(5.25,7.75),'s4':(8.1,9.95),'s6':(10.05,12.38),'sw':(12.45,14.25),'s1':(14.55,16.78)},
 'raw/foe.mp3': {'f1':(0.0,1.75),'f3':(2.1,4.5),'fw':(4.6,6.0)},
}
WHISPER = {'s1'}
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

# 합창 'うおおお' = 4명 × 피치 변형, 'また今度にしません！？' = 장군+적장 동시 (영어판 split.py와 같은 합성)
import numpy as np
SR = 48000
def rd(p, rate=1.0):
    af = f'asetrate={int(48000*rate)},aresample=48000' if rate != 1 else 'anull'
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',p,'-af',af,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw, np.float32).copy()
def sv(x, p, peak=0.9):
    x = x / np.abs(x).max() * peak
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',p], input=x.astype(np.float32).tobytes(), check=True)
rs = np.random.default_rng(3)
parts = []
for n in ['gw','ew','sw','fw']:
    for rate, g in [(1.0,1.0),(0.93,0.55),(1.07,0.5),(0.88,0.35),(1.12,0.3)]:
        parts.append((rd(f'lines/{n}.wav', rate)*g, rs.uniform(0,0.09)))
L = max(len(x)+int(dl*SR) for x, dl in parts); o = np.zeros(L)
for x, dl in parts: k = int(dl*SR); o[k:k+len(x)] += x
sv(o, 'lines/cheer.wav', 0.8)
a = rd('lines/g5.wav'); b = rd('lines/e3.wav'); L = max(len(a),len(b)); o = np.zeros(L); o[:len(a)] += a; o[:len(b)] += b*0.9
sv(o, 'lines/both.wav', 0.6)
# 7번 장면(작전회의)은 영어판처럼 최종본에서 뺌 → 자리만 채우는 짧은 무음
for k in ['g7','yes','n9']: sv(np.r_[np.zeros(SR//4), 1e-3, np.zeros(SR//4)], f'lines/{k}.wav', 1e-3)
for k in ['cheer','both']: print(k, 'mean', mean(f'lines/{k}.wav'))
