# [JP] ESFP 전쟁편 — 장면별 음성(audio/v{i}.wav) + 효과음(audio/x{i}.wav) + audio/timing.json · voice.json · timing.js
# 대사는 lines/*.wav(split.py). 앞뒤 무음 정리 + 내레이션 1.1·대사 1.05배. 장면 안 연출은 timing.js(영어판 대사 시점 → 일본어 대사 시점 대응)로 맞춘다.
import numpy as np, subprocess, json, os
SR = 48000
os.makedirs('audio', exist_ok=True)
rs = np.random.default_rng(11)
TTSFX = 'highpass=f=350,lowpass=f=3800,acrusher=bits=10:mix=0.35,volume=1.1'
def load(name, extra=''):
    af = 'atempo=' + ('1.1' if name[0] == 'n' else '1.05') + (',' + extra if extra else '')
    x = np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{name}.wav','-af',af,'-f','f32le','-ac','1','-ar',str(SR),'-']), np.float32).copy()
    a = np.where(np.abs(x) > 0.01)[0]
    return x[max(0, a[0]-600):a[-1]+2400] if len(a) else x
def save(x, p):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-',p], input=np.clip(x,-1,1).astype(np.float32).tobytes(), check=True)
def env(n, a=0.003, d=None):
    t = np.arange(n)/SR; e = np.minimum(1, t/a)
    return e*np.exp(-t/d) if d else e
def sine(f0, f1, dur, d=None):
    n = int(dur*SR); f = np.linspace(f0, f1, n); return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n, 0.003, d)
def hp(x, k=0.9):  # 간단 1차 하이패스
    y = np.zeros_like(x); p = 0
    for i in range(1, len(x)): p = k*(p + x[i] - x[i-1]); y[i] = p
    return y
# 효과음
def shutter():
    n1 = hp(rs.standard_normal(int(0.03*SR)))*env(int(0.03*SR), 0.0005, 0.01)
    n2 = hp(rs.standard_normal(int(0.05*SR)))*env(int(0.05*SR), 0.0005, 0.015)*0.7
    return np.r_[n1, np.zeros(int(0.04*SR)), n2]*0.5
def ding(): return np.r_[sine(1318,1318,0.18,0.08), sine(1760,1760,0.35,0.12)]*0.4
def coin(): return np.r_[sine(1975,1975,0.07,0.04), sine(2637,2637,0.25,0.08)]*0.22
def blip(): return sine(880, 1320, 0.08, 0.03)*0.18
def thud():
    n = rs.standard_normal(int(0.25*SR)); b = np.convolve(n, np.ones(60)/60, 'same')*env(len(n), 0.001, 0.05)
    return (b/np.abs(b).max()*0.6 + sine(90, 50, 0.25, 0.08)*0.5)*0.7
def murmur(dur, vol=0.025):
    n = rs.standard_normal(int(dur*SR)); b = np.convolve(n, np.ones(40)/40, 'same')
    t = np.arange(len(b))/SR; return b/np.abs(b).max()*vol*(0.7+0.3*np.sin(t*1.3))
SFX = {'shutter': shutter(), 'ding': ding()}
PRE = {2: 2.75}; POST = {4: 1.6, 6: 0.8}
SC = [[('n1',0),('g1',0.45)],
      [('s2a',0),('s2b',0.2),('g2',0.35)],
      [('shutter',0),('e3a',0.73),('e3b',0.2),('s3',0.35),('n3',0.45)],
      [('n4',0),('g4',0.35)],
      [('c5a',0),('c5b',0.15),('g5a',0.3),('n5',0.4),('ding',0.35),('t5a',0.05),('t5b',0.25),('g5b',0.35)],
      [('j6a',0),('j6b',0.25),('g6a',0.35),('g6b',0.25),('n6a',0.4),('n6b',0.3)],
      [('n7a',0),('n7b',0.15),('n7c',0.15),('g7a',0.4),('g7b',0.2)]]
info = []
for si, lines in enumerate(SC):
    t = PRE.get(si, 0); clips = []; st = []
    for nm, gap in lines:
        x = SFX[nm] if nm in SFX else load(nm, TTSFX if nm.startswith('t5') else '')
        t += gap; st.append([nm, round(t, 3), round(len(x)/SR, 3)]); clips.append((x, t)); t += len(x)/SR
    t += POST.get(si, 0)
    o = np.zeros(int(t*SR) + 10)
    for x, s in clips: k = int(s*SR); o[k:k+len(x)] += x
    save(o, f'audio/v{si+1}.wav')
    info.append({'len': round(len(o)/SR, 3), 'lines': st})
json.dump(info, open('audio/timing.json','w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json','w'))
# 장면별 효과음 (장면 시작 기준, LEAD 0.25 포함)
LEAD = 0.25
def at(si, nm, off=0): return LEAD + [l for l in info[si]['lines'] if l[0] == nm][0][1] + off
for si, x in enumerate(info):
    L = x['len'] + 0.7 + (0.3 if si == len(info)-1 else 0); o = np.zeros(int(L*SR)+10)
    def put(s, snd):
        k = int(s*SR); n = min(len(snd), len(o)-k)
        if n > 0: o[k:k+n] += snd[:n]
    if si == 0:  # 출정식: 웅성웅성 + 촬영음
        put(0, murmur(L, 0.02))
        for j in range(6): put(0.3 + j*0.47 + rs.uniform(0, 0.2), shutter()*0.35)
    if si == 1:
        for j in range(4): put(at(1,'g2') + 0.1 + j*0.12, shutter()*0.3)
    if si == 3:  # 좋아요 올라가는 소리
        for j in range(10): put(at(3,'n4',0.3) + j*0.22, blip())
    if si == 4:  # 투げ銭 코인
        for j in range(8): put(at(4,'ding',0.6) + j*0.16, coin())
    if si == 5: put(at(5,'g6b',0.1), thud())
    if si == 6:
        put(0, murmur(L, 0.025))
        for j in range(8): put(0.5 + j*1.1 + rs.uniform(0, 0.3), shutter()*0.3)
    save(o, f'audio/x{si+1}.wav')
# 영어판 타이밍 → 일본어 타이밍 (scenes.js의 vt()가 사용)
EN = json.load(open('../en-war-esfp/audio/timing.json'))
open('timing.js','w').write('const TIM_EN=' + json.dumps(EN) + ';\nconst TIM_JP=' + json.dumps(info, ensure_ascii=False) + ';\n')
for i, x in enumerate(info): print(i, x)
print('total', round(sum(x['len']+0.7 for x in info)+0.3, 2))
