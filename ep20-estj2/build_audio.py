# #020 ESTJ 본편 2탄 — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav) + timing.json/timing.js
# split.py로 lines/*.wav를 먼저 만든다. BGM 없음(효과음·환경음만).
import numpy as np, subprocess, json, os
from sfxlib import *
os.makedirs('audio', exist_ok=True)

SQ = 'silenceremove=stop_periods=-1:stop_duration=0.2:stop_threshold=-42dB:stop_silence=0.15,'
def rd(name, af):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'lines/{name}.wav', '-af', af, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy(); a = np.where(np.abs(x) > 0.004)[0]
    return x[max(0, a[0] - int(0.025 * SR)):a[-1] + int(0.15 * SR)] if len(a) else x
def ld(name):
    if name in ('n1a', 'n7'): return rd(name, SQ + 'atempo=1.05')      # MBTI 들어간 줄은 천천히
    if name[0] == 'n': return rd(name, SQ + 'atempo=1.18')
    if name in ('j_left', 'k_line', 'c_press'): return rd(name, SQ + 'atempo=1.1') * 0.6
    return rd(name, SQ + 'atempo=1.08') * 1.05

LINES = {}
def get(name):
    if name not in LINES: LINES[name] = ld(name)
    return LINES[name]

# (이름, 간격) — 간격이 '@x'면 장면 시작 기준 절대 시각
SC = [
    [('n1a', 0.0), ('n1b', 0.15), ('g1', 0.5)],                          # 0 공항 타이틀
    [('j_left', '@0.35'), ('k_line', '@0.8'), ('c_press', '@1.3'), ('n2', 0.15)],  # 1 조기축구
    [('k1', 0.25), ('j1', 0.3), ('n3', 0.35)],                           # 2 명절
    [('n4', 0.25)],                                                      # 3 식당
    [('n5', 0.2), ('y1', 0.35)],                                         # 4 고백
    [('n6', 0.25)],                                                      # 5 이삿날
    [('n7', 0.2)],                                                       # 6 질문
]
POST = {0: 0.35, 1: 0.6, 2: 1.5, 3: 1.2, 4: 2.2, 5: 1.4, 6: 0.8}
info = []
for si, lines in enumerate(SC):
    t = 0; L = {}; xs = []; end = 0
    for name, gap in lines:
        x = get(name)
        if isinstance(gap, str): st = float(gap[1:])
        else: st = end + gap
        L[name] = [round(st, 3), round(len(x) / SR, 3)]; xs.append((x, st)); end = max(end, st + len(x) / SR)
    T = end + POST[si]; v = np.zeros(int(T * SR) + 1)
    for x, st in xs: place(v, x, st)
    save(v, f'audio/v{si + 1}.wav')
    # 입모양용 음량 곡선(대사별, 30fps)
    envs = {}
    for name, (st, ln) in L.items():
        y = get(name); f = SR // 30; envs[name] = [round(float(min(1, np.sqrt(np.mean(y[i:i + f] ** 2)) * 9)), 2) for i in range(0, len(y), f)]
    info.append({'len': round(T, 3), 'lines': L, 'ev': {}, 'env': envs})

# ---------- 효과음 ----------
LEAD = 0.25
def bubpop(vol=0.08): return sine(900, 1500, 0.06, 0.03, 0.001) * vol
def sparkle(vol=0.1):
    x = np.zeros(int(0.9 * SR))
    for k, f in enumerate([1568, 1976, 2349, 3136]): place(x, sine(f, f, 0.3, 0.12) * 0.5, k * 0.07)
    return x * vol
def dingdong(vol=0.2):
    x = np.zeros(int(1.4 * SR)); place(x, sine(784, 784, 0.9, 0.35), 0); place(x, sine(622, 622, 1.0, 0.4), 0.45); return x * vol
def pa_chime(vol=0.12):  # 공항 안내 방송 '딩-동-댕-동'
    x = np.zeros(int(2.0 * SR))
    for k, f in enumerate([523, 659, 784, 1047]): place(x, sine(f, f, 0.7, 0.3) * 0.5, k * 0.28)
    return x * vol
def flagsnap(vol=0.12):  # 깃발 '촥'
    x = filt(noise(0.12), 'bandpass', [600, 4000], 2) * env(int(0.12 * SR), 0.002, 0.035)
    return fadeout(x) * vol
def whistle(dur=0.5, vol=0.14):  # 호루라기
    n = int(dur * SR); t = np.arange(n) / SR
    f = 3000 + 60 * np.sin(2 * np.pi * 38 * t)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.8 + 0.2 * np.sin(2 * np.pi * 38 * t))
    x += filt(noise(dur), 'bandpass', [2500, 4000], 2)[:n] * 0.15
    e = np.minimum(1, t / 0.01) * np.minimum(1, (dur - t) / 0.04)
    return x * e * vol
def pen(dur, vol=0.05):
    t = np.arange(int(dur * SR)) / SR
    return filt(noise(dur), 'bandpass', [1800, 6000], 2) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 5 * t))) * vol
def sizzle(dur, vol=0.03):
    n = noise(dur); t = np.arange(len(n)) / SR
    x = filt(n, 'highpass', 3500) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 3 * t)))
    return x / (np.abs(x).max() + 1e-9) * vol
def clickk(vol=0.1): return filt(noise(0.015), 'bandpass', [2000, 7000], 2) * env(int(0.015 * SR), 0.0002, 0.004) * vol / 0.1 * 0.1
def mailding(vol=0.14):
    x = np.zeros(int(0.7 * SR)); place(x, sine(1318, 1318, 0.35, 0.12) * 0.6, 0); place(x, sine(1760, 1760, 0.45, 0.15) * 0.5, 0.11); return x * vol
def boxthud(vol=0.25): return filt(sine(140, 80, 0.18, 0.05, 0.001), 'lowpass', 600) * vol + 0
def tape(vol=0.08):
    x = filt(noise(0.35), 'bandpass', [1500, 5000], 2) * env(int(0.35 * SR), 0.01, 0.2); return fadeout(x) * vol
def tv(dur, vol=0.025):  # 명절 TV 소리 웅얼
    return filt(murmur(dur, 1), 'bandpass', [300, 2500], 2) * vol

for si, d in enumerate(info):
    T = d['len'] + 0.4 + (0.3 if si == len(SC) - 1 else 0)
    L = d['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; ve = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR) + SR); ev = d['ev']
    if si == 0:  # 공항
        place(b, murmur(T + 1, 0.05)[:len(b)], 0); place(b, pa_chime(0.07), 0.05)
        ev['follow'] = round(LEAD + 0.35, 3); place(b, flagsnap(0.14), ev['follow'])
        ev['flags'] = round(vt('n1b', 1.0), 3)
        ev['flagk'] = [round(ev['flags'] + k * 0.035, 3) for k in range(30)]
        for k in ev['flagk'][::3]: place(b, flagsnap(0.09), k)
        for k in ev['flagk'][::5]: place(b, bubpop(0.05), k + 0.1)
        ev['guide'] = round(vt('g1', -0.4), 3); place(b, whoosh(0.5, 0.08), ev['guide'] - 0.1)
        ev['sweat'] = round(ve('g1', -0.2), 3)
    if si == 1:  # 조기축구
        place(b, birds(T + 1, 0.03)[:len(b)], 0); place(b, wind(T + 1, 0.025)[:len(b)], 0)
        ev['kick'] = round(LEAD + 0.0, 3); place(b, whistle(0.45, 0.12), ev['kick'])
        ev['shout'] = [round(vt('j_left'), 3), round(vt('k_line'), 3), round(vt('c_press'), 3)]
        ev['wide'] = round(vt('n2', 0.4), 3); place(b, whoosh(0.7, 0.08), ev['wide'])
        ev['clock'] = round(vt('n2', 1.2), 3)
        ev['end'] = round(ve('n2', 0.0), 3); place(b, whistle(0.3, 0.11), ev['end']); place(b, whistle(0.3, 0.11), ev['end'] + 0.4); place(b, whistle(0.7, 0.11), ev['end'] + 0.8)
    if si == 2:  # 명절
        place(b, tv(T + 1)[:len(b)], 0)
        ev['ask'] = round(vt('k1'), 3)
        ev['retort'] = round(vt('j1'), 3)
        ev['freeze'] = round(ve('j1', 0.05), 3); place(b, bubpop(0.07), ev['freeze'])
        ev['burst'] = round(vt('n3', 0.35), 3)
        ev['bk'] = [round(ev['burst'] + k * 0.22, 3) for k in range(10)]
        for k in ev['bk']: place(b, bubpop(0.06), k)
        ev['chip'] = round(ve('n3', 0.2), 3); place(b, ding(0.08), ev['chip'])
    if si == 3:  # 식당
        place(b, murmur(T + 1, 0.04)[:len(b)], 0); place(b, sizzle(T + 1, 0.02)[:len(b)], 0)
        ev['sit'] = round(LEAD + 0.05, 3)
        ev['decide'] = round(vt('n4', 0.7), 3)
        ev['dk'] = [round(ev['decide'] + k * 0.08, 3) for k in range(10)]
        for k in ev['dk']: place(b, bubpop(0.06), k)
        ev['waiter'] = round(vt('n4', 1.6), 3)
        for k in range(5): place(b, step(0.06), ev['waiter'] + k * 0.28)
        ev['memo'] = round(vt('n4', 3.0), 3); place(b, page(0.14), ev['memo'])
        ev['chip'] = round(ve('n4', 0.15), 3); place(b, ding(0.08), ev['chip'])
    if si == 4:  # 고백
        place(b, murmur(T + 1, 0.02)[:len(b)], 0)
        ev['open'] = round(LEAD + 0.1, 3)
        ev['slides'] = [round(vt('n5', k * 0.85 + 0.3), 3) for k in range(4)]
        for k in ev['slides']: place(b, clickk(0.1), k)
        ev['reply'] = round(vt('y1'), 3)
        ev['night'] = round(ve('y1', 0.25), 3); place(b, whoosh(0.7, 0.1), ev['night'])
        ev['mail'] = round(ev['night'] + 0.65, 3); place(b, mailding(0.14), ev['mail'])
        ev['ok'] = round(ev['mail'] + 0.45, 3); place(b, stamp(0.08), ev['ok'])
        ev['heart'] = round(ev['ok'] + 0.4, 3); place(b, sparkle(0.1), ev['heart'])
    if si == 5:  # 이삿날
        place(b, birds(T + 1, 0.025)[:len(b)], 0)
        ev['bell'] = round(vt('n6', 1.4), 3); place(b, dingdong(0.14), ev['bell'])
        ev['door'] = round(ev['bell'] + 0.7, 3); place(b, tap(0.12), ev['door'])
        ev['work'] = round(vt('n6', 3.2), 3)
        for k in range(10): place(b, boxthud(0.16), ev['work'] + 0.15 + k * 0.17)
        place(b, tape(0.06), ev['work'] + 0.3); place(b, tape(0.06), ev['work'] + 1.0)
        ev['done'] = round(ve('n6', -0.6), 3)
        ev['heart'] = round(ve('n6', 0.3), 3); place(b, sparkle(0.1), ev['heart'])
    if si == 6:
        place(b, crickets(T + 1, 0.025)[:len(b)], 0)
    save(b[:int(T * SR)], f'audio/x{si + 1}.wav')

json.dump([d['len'] for d in info], open('voice.json', 'w'))
json.dump(info, open('timing.json', 'w'), ensure_ascii=False, indent=1)
open('timing.js', 'w').write('const TM=' + json.dumps(info) + ';\n')
for i, d in enumerate(info): print(i, d['len'], d['lines'], d['ev'])
print('total', round(sum(d['len'] + 0.4 for d in info) + 0.3, 2))
