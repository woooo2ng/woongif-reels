# #019 ENTJ 본편 — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav) + timing.json/timing.js
# split.py로 lines/*.wav를 먼저 만든다.
import numpy as np, subprocess, json, os
from sfxlib import *
os.makedirs('audio', exist_ok=True)

SQ = 'silenceremove=stop_periods=-1:stop_duration=0.2:stop_threshold=-42dB:stop_silence=0.15,'
def rd(name, af):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'lines/{name}.wav', '-af', af, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy(); a = np.where(np.abs(x) > 0.004)[0]
    return x[max(0, a[0] - int(0.025 * SR)):a[-1] + int(0.15 * SR)] if len(a) else x
def ld(name):
    if name in ('n1', 'n10'): return rd(name, SQ + 'atempo=1.05')      # MBTI 들어간 줄은 1.0배속
    if name[0] == 'n': return rd(name, SQ + 'atempo=1.2')
    return rd(name, SQ + 'atempo=1.08') * 1.05
def pitch(x, k):  # 피치만 살짝 바꿈(길이도 같이 변함)
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'asetrate={int(SR * k)},aresample={SR}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes())
    return np.frombuffer(raw, np.float32).copy()

# 합창 '그래서 결론이 뭐야?' — 4목소리 + 피치 변형 겹치기
def chorus():
    vs = [ld('e1'), ld('j1'), ld('k1'), ld('c1')]
    vs += [pitch(vs[1], 1.07) * 0.6, pitch(vs[3], 0.93) * 0.6, pitch(vs[0], 1.04) * 0.5]
    L = max(len(v) for v in vs) + int(0.1 * SR); out = np.zeros(L)
    for i, v in enumerate(vs): place(out, v * 0.42, [0, 0.03, 0.015, 0.045, 0.02, 0.05, 0.01][i])
    return out / (np.abs(out).max() + 1e-9) * 0.85
# '왜요?' 두 사람 동시
def waeyo():
    a, b = ld('e2'), ld('j2'); out = np.zeros(max(len(a), len(b)) + 2400)
    place(out, a * 0.75, 0); place(out, b * 0.75, 0.02); return out

LINES = {}
def get(name):
    if name not in LINES:
        LINES[name] = chorus() if name == 'CH' else waeyo() if name == 'W' else ld(name)
    return LINES[name]

SC = [
    [('n1', 0.0), ('f1', 0.25), ('CH', -0.15), ('n2', 0.35)],          # 0 카페
    [('n3a', 0.2), ('j3', 0.3), ('n3b', 0.35)],                         # 1 붕어빵
    [('n4a', 0.2), ('W', 0.3), ('n4b', 0.75)],                          # 2 지하철
    [('n5a', 0.2), ('k2', 0.25), ('n5b', 0.3)],                        # 3 김치찌개
    [('n6', 0.25), ('e3', 0.35)],                                       # 4 썸
    [('n7', 0.25)],                                                      # 5 윷놀이
    [('n8', 0.2)],                                                      # 6 해변
    [('f2', 0.3), ('e4', 0.35), ('n9', 0.6), ('e5', 0.35)],             # 7 반전
    [('n10', 0.2)],                                                     # 8 질문
]
POST = {0: 0.15, 1: 0.1, 2: 0.25, 3: 0.3, 4: 1.2, 5: 0.15, 6: 0.3, 7: 0.4, 8: 0.8}
info = []
for si, lines in enumerate(SC):
    t = 0; L = {}; xs = []
    for name, gap in lines:
        x = get(name); t += gap; L[name] = [round(t, 3), round(len(x) / SR, 3)]; xs.append((x, t)); t += len(x) / SR
    T = t + POST[si]; v = np.zeros(int(T * SR) + 1)
    for x, st in xs: place(v, x, st)
    save(v, f'audio/v{si + 1}.wav'); info.append({'len': round(T, 3), 'lines': L, 'ev': {}})

# ---------- 효과음 ----------
LEAD = 0.25
def doorbell(vol=0.18):  # 카페 문 딸랑
    x = np.zeros(int(0.8 * SR))
    for k, f in enumerate([2637, 3136, 2637]): place(x, sine(f, f, 0.5, 0.18) * 0.5, k * 0.06)
    return x * vol
def sizzle(dur, vol=0.05):  # 붕어빵 틀 지글지글
    n = noise(dur); t = np.arange(len(n)) / SR
    x = filt(n, 'highpass', 3500) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7 * t)))
    return x / (np.abs(x).max() + 1e-9) * vol
def clank(vol=0.2):  # 붕어빵 틀 뒤집기 철컥
    x = sine(1800, 1700, 0.18, 0.05) * 0.5; place(x, sine(2900, 2800, 0.12, 0.03) * 0.3, 0)
    c = filt(noise(0.04), 'bandpass', [1500, 6000], 2) * env(int(0.04 * SR), 0.0003, 0.008); x[:len(c)] += c
    return x * vol
def card(vol=0.12):  # 명함 '착'
    return filt(noise(0.05), 'bandpass', [2000, 7000], 2) * env(int(0.05 * SR), 0.0005, 0.01) * vol
def neon(vol=0.12):  # 간판 켜짐 '팅-'
    y = np.zeros(int(0.3 * SR)); place(y, filt(noise(0.06), 'bandpass', [1500, 6000], 2) * env(int(0.06 * SR), 0.0005, 0.015), 0)
    place(y, sine(880, 880, 0.2, 0.08) * 0.4, 0.01); return y * vol
def bubble_boil(dur, vol=0.05):  # 찌개 보글보글
    out = np.zeros(int(dur * SR)); t = 0.05
    while t < dur - 0.1:
        f = rs.uniform(250, 600); place(out, sine(f, f * 1.8, 0.05, 0.02) * rs.uniform(0.4, 1), t); t += rs.uniform(0.04, 0.12)
    return filt(out, 'lowpass', 1800) * vol
def pen(dur, vol=0.05):
    t = np.arange(int(dur * SR)) / SR
    return filt(noise(dur), 'bandpass', [1800, 6000], 2) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 5 * t))) * vol
def sparkle(vol=0.1):
    x = np.zeros(int(0.9 * SR))
    for k, f in enumerate([1568, 1976, 2349, 3136]): place(x, sine(f, f, 0.3, 0.12) * 0.5, k * 0.07)
    return x * vol
def clack(vol=0.25):  # 윷가락 떨어지는 소리 (나무 4개)
    x = np.zeros(int(0.5 * SR))
    for k in range(4):
        f = rs.uniform(700, 1100)
        s = sine(f, f * 0.9, 0.05, 0.015) * 0.4; place(s, filt(noise(0.04), 'bandpass', [f, f * 2.2], 2) * env(int(0.04 * SR), 0.0003, 0.008), 0)
        place(x, s, k * 0.045 + rs.uniform(0, 0.02))
    return x * vol
def cheer_kid(vol=0.12):
    x = np.zeros(int(0.6 * SR))
    for f in (880, 1175): place(x, sine(f, f * 1.1, 0.35, 0.2) * 0.4, 0)
    return x * vol
def waves(dur, vol=0.06):
    n = int(dur * SR); t = np.arange(n) / SR
    b = filt(noise(dur), 'lowpass', 1200)[:n]; b = b / (np.abs(b).max() + 1e-9)
    return b * (0.35 + 0.65 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.16 * t))) * vol
def typing(dur, vol=0.07, rate=11):
    out = np.zeros(int(dur * SR)); t = 0
    while t < dur - 0.05:
        place(out, filt(noise(0.015), 'bandpass', [1800, 6500], 2) * env(int(0.015 * SR), 0.0002, 0.004) * rs.uniform(0.6, 1), t); t += rs.uniform(0.5, 1.5) / rate
    return out * vol / 0.1
def gull(vol=0.05):
    x = sine(1500, 1100, 0.25, 0.1); place(x, sine(1400, 1000, 0.22, 0.08) * 0.5, 0); return x * vol
def ringtone(vol=0.1):
    x = np.zeros(int(1.0 * SR))
    for k in range(4): place(x, sine(1320, 1320, 0.08, 0.04) * 0.5, k * 0.1); place(x, sine(1660, 1660, 0.08, 0.04) * 0.3, k * 0.1)
    return x * vol
def dingdong(vol=0.2):
    x = np.zeros(int(1.4 * SR)); place(x, sine(784, 784, 0.9, 0.35), 0); place(x, sine(622, 622, 1.0, 0.4), 0.45); return x * vol
def bubpop(vol=0.08): return sine(900, 1500, 0.06, 0.03, 0.001) * vol

for si, d in enumerate(info):
    T = d['len'] + 0.4 + (0.3 if si == len(SC) - 1 else 0)
    L = d['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; ve = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR) + SR); ev = d['ev']
    if si == 0:  # 카페
        place(b, murmur(T, 0.05)[:len(b)], 0)
        ev['talk'] = round(vt('f1'), 3)
        ev['ch'] = round(vt('CH'), 3)
        for k in range(8): place(b, bubpop(0.06), ev['ch'] + k * 0.03)
        ev['end'] = round(ve('CH', 0.15), 3)                       # 한 줄 요약 말풍선
        ev['leave'] = round(vt('n2', 0.6), 3); place(b, whoosh(0.8, 0.1), ev['leave'])
        ev['door'] = [round(ev['leave'] + 0.7 + k * 0.45, 3) for k in range(4)]
        for k in ev['door']: place(b, doorbell(0.12), k)
    if si == 1:  # 붕어빵
        place(b, sizzle(T, 0.035)[:len(b)], 0); place(b, wind(T + 1, 0.03)[:len(b)], 0)
        ev['flip'] = round(LEAD + 0.15, 3); place(b, clank(0.18), ev['flip'])
        ev['bite'] = round(vt('n3a', 0.9), 3)
        ev['card'] = round(vt('j3', -0.1), 3); place(b, card(0.16), ev['card'])
        ev['cards'] = [round(ve('j3', 0.05 + k * 0.09), 3) for k in range(8)]
        for k in ev['cards']: place(b, card(0.1), k)
        ev['month'] = round(ve('j3', 0.5), 3); place(b, whoosh(0.7, 0.14), ev['month'])
        ev['signs'] = [round(vt('n3b', 0.9 + k * 0.17), 3) for k in range(9)]
        for k in ev['signs']: place(b, neon(0.1), k)
    if si == 2:  # 지하철
        r = rumble(T + 1, 0.1)[:len(b)]
        ev['look'] = round(ve('n4a', 0.0), 3); ev['w'] = round(vt('W'), 3)
        cut = int((ev['w'] + 0.05) * SR); back = int((vt('n4b', -0.6)) * SR)
        g = np.ones(len(b)); g[cut:back] = 0.15; g[back:] = np.linspace(0.15, 1, len(g) - back) ** 0.3 if False else 1
        place(b, r * g[:len(r)], 0)
        ev['relay'] = [round(ve('W', 0.25 + k * 0.13), 3) for k in range(9)]
        for k in ev['relay'][::2]: place(b, bubpop(0.05), k)
        ev['calm'] = round(vt('n4b', 1.6), 3)
    if si == 3:  # 김치찌개
        place(b, bubble_boil(T, 0.04)[:len(b)], 0); place(b, murmur(T, 0.025)[:len(b)], 0)
        ev['serve'] = round(LEAD + 0.2, 3); place(b, thudk(0.3), ev['serve'])
        ev['taste'] = round(vt('k2', -0.25), 3)
        ev['memo'] = round(ve('k2', 0.05), 3); place(b, pen(0.6, 0.05), ev['memo'])
        ev['ver'] = [round(vt('n5b', 1.3 + 3.4 * (k / 9) ** 0.7), 3) for k in range(10)]
        for k in ev['ver']: place(b, swipe(0.08), k)
    if si == 4:  # 썸
        place(b, birds(T + 1, 0.035)[:len(b)], 0)
        ev['days'] = [round(LEAD + 0.3 + k * 0.85, 3) for k in range(3)]
        for k in ev['days']: place(b, tick(0.1), k)
        ev['turn'] = round(vt('e3', -0.3), 3)
        ev['yes'] = round(ve('e3', 0.35), 3); place(b, ding(0.15), ev['yes'])
        ev['heart'] = round(ev['yes'] + 0.5, 3); place(b, sparkle(0.12), ev['heart'])
    if si == 5:  # 윷놀이
        ev['throw'] = round(LEAD + 0.25, 3); place(b, clack(0.28), ev['throw'] + 0.45)
        ev['win'] = round(ev['throw'] + 0.65, 3); place(b, cheer_kid(0.1), ev['win'])
        ev['again'] = round(vt('n7', 3.0), 3); place(b, stamp(0.12), ev['again'])
        ev['throws'] = [round(vt('n7', 4.0 + k * 0.5), 3) for k in range(6)]
        for k in ev['throws']: place(b, clack(0.13), k)
    if si == 6:  # 해변
        place(b, waves(T + 1, 0.06)[:len(b)], 0); place(b, gull(0.04), LEAD + 0.6)
        ev['lie'] = round(LEAD + 0.1, 3)
        ev['open'] = round(vt('n8', 2.6), 3); place(b, tap(0.2), ev['open'])
        ev['spread'] = round(ev['open'] + 0.5, 3)
        tp = typing(T - ev['open'], 0.06); place(b, tp * np.linspace(0.3, 1.0, len(tp)), ev['open'])
        ev['wide'] = round(vt('n8', 3.9), 3); place(b, whoosh(0.8, 0.1), ev['wide'])
        ev['sign'] = round(ve('n8', -0.7), 3); place(b, neon(0.12), ev['sign'])
    if si == 7:  # 반전
        place(b, crickets(T + 1, 0.02)[:len(b)], 0)
        ev['ring'] = round(LEAD + 0.0, 3)
        ev['stop'] = round(ve('e4', 0.05), 3)
        ev['night'] = round(vt('n9', 0.6), 3)
        ev['bell'] = round(vt('n9', 4.6), 3); place(b, dingdong(0.16), ev['bell'])
        ev['kit'] = round(vt('e5', -0.3), 3); place(b, page(0.15), ev['kit'])
        ev['warm'] = round(ve('e5', 0.2), 3); place(b, sparkle(0.08), ev['warm'])
    if si == 8:
        place(b, crickets(T + 1, 0.025)[:len(b)], 0)
    save(b[:int(T * SR)], f'audio/x{si + 1}.wav')

json.dump([d['len'] for d in info], open('voice.json', 'w'))
json.dump(info, open('timing.json', 'w'), ensure_ascii=False, indent=1)
open('timing.js', 'w').write('const TM=' + json.dumps(info) + ';\n')
for i, d in enumerate(info): print(i, d['len'], d['lines'], d['ev'])
print('total', round(sum(d['len'] + 0.4 for d in info) + 0.3, 2))
