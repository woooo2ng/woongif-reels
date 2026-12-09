# 1테이크 내레이션(raw/nar.mp3, 1.1배속)을 장면별로 자른다. -ss/-t는 반드시 -i 앞. 문장 사이 무음 중간에서 자르고
# 클립 앞뒤는 소리 시작-0.05 / 소리 끝+0.12. 클립마다 volumedetect(-35dB 초과)·길이 검사. 자막 시작 시각(CAPT)도 무음 기준으로 구한다.
import subprocess, re, json, numpy as np, os
os.makedirs('lines', exist_ok=True)
SP = 1.1
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw/nar.mp3','-af',f'atempo={SP}','-ar','48000','-ac','1','raw/nar110.wav'],check=True)
F = 'raw/nar110.wav'
tot = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',F]))
o = subprocess.run(['ffmpeg','-i',F,'-af','silencedetect=noise=-35dB:d=0.08','-f','null','-'],capture_output=True,text=True).stderr
S = [float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)]; E = [float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
sil = list(zip(S, E[:len(S)]))
if len(E) < len(S): sil[-1] = (S[-1], tot)
# 장면 경계(원본 시각 기준 근처) → 해당 무음
BR = [3.26, 8.78, 14.82, 19.64, 26.74, 35.09, 40.11, 46.19]
def near(t, lo=0.5, hi=0.5):
    c = [(max(0, min(e, t) - max(s, t)) if False else (abs((s+e)/2 - t)), s, e) for s, e in sil if s - hi <= t <= e + hi]
    return min(c)[1:] if c else None
cuts = [0.0]; sp_s = [None]*9; sp_e = [None]*9
for i, b in enumerate(BR):
    s, e = near(b/SP)
    cuts.append((s+e)/2); sp_e[i] = s; sp_s[i+1] = e
cuts.append(tot)
sp_s[0] = next((e for s, e in sil if s < 0.05), 0.0); sp_e[8] = tot - 0.05
for s, e in sil:
    if e >= tot - 0.02 and s > cuts[8]: sp_e[8] = s
dur = lambda f: float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
VOICE = []; bad = []; clips = []
for i in range(9):
    a = max(cuts[i], sp_s[i] - 0.05); b = min(cuts[i+1], sp_e[i] + 0.12); L = b - a
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',F,'-af',f'afade=t=in:d=0.01,afade=t=out:st={L-0.03:.3f}:d=0.03','-ar','48000','-ac','1',f'lines/v{i+1}.wav'],check=True)
    mo = subprocess.run(['ffmpeg','-i',f'lines/v{i+1}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    mv = float(re.search(r'mean_volume: ([-\d.]+)',mo).group(1)); d = dur(f'lines/v{i+1}.wav')
    ok = mv > -35 and abs(d-L) <= 0.1
    if not ok: bad.append(i)
    VOICE.append(round(d,3)); clips.append(a)
    print(f'v{i+1} {a:.2f}-{b:.2f} len {d:.2f} mean {mv} {"OK" if ok else "FAIL"}')
print('FAILED', bad) if bad else print('all clips ok')
# 자막 시작: 원본 Scribe 시각(문장 머리) 근처의 무음 끝(없으면 가장 조용한 지점)
x = np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',F,'-f','f32le','-ac','1','-ar','48000','-']),np.float32)
hop = 480; rms = np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0, len(x)-hop, hop)])
TG = {1:[4.00,6.88], 2:[9.2,12.64], 3:[15.44,17.12], 4:[20.08,22.32,24.88], 5:[27.12,28.88,31.84,33.44], 6:[35.64,38.32], 7:[40.52,41.50,43.6], 8:[46.72,49.72]}
CAPT = {}
for si, ts in TG.items():
    r = []
    for k, t in enumerate(ts):
        t0 = t/SP
        if k == 0:   # 장면 첫 자막 = 클립 시작
            r.append(0.0); continue
        c = [(abs(e-t0), e) for s, e in sil if t0-0.55 <= e <= t0+0.15 and e-s >= 0.08]
        if c: te = min(c)[1]
        else:
            lo = int(max(0, t0-0.4)/0.01); hi = int((t0+0.1)/0.01); w = rms[lo:hi]; te = (lo + int(np.argmin(w)) + 3)*0.01
        r.append(round(te - clips[si], 3))
    CAPT[si] = r
    print(si, r)
json.dump({'voice': VOICE, 'capt': {str(k): v for k, v in CAPT.items()}}, open('audio/timing.json','w'), indent=1)
