# ISFP 좀비편 — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav) + audio/timing.json
from sfxbase import *
import numpy as np, json, os

TEMPO = {'n': 1.2, 'h': 1.08, 'k': 1.05, 'm': 1.05}
def tvf(x):  # TV 스피커 느낌(살짝)
    y = filt(x, 'bandpass', [180, 5500], 2); return y / (np.abs(y).max() + 1e-9) * 0.8
def sighs(kind):
    # 전국 동시 한숨: 세 목소리 + 피치 변형 겹치기. kind 'S' 안도(짧고 부드럽게) / 'D' 실망(낮고 길게)
    base = 48000 if kind == 'S' else 44500
    tempo = 1.0 if kind == 'S' else 0.86
    parts = []
    lay = [('s1', 0, 0.0, 0.9), ('s2', 0, 0.03, 0.8), ('s3', 0, 0.06, 0.75), ('s1', -3500, 0.09, 0.45), ('s2', 2500, 0.05, 0.4),
           ('s3', -2500, 0.12, 0.4), ('s1', 2000, 0.15, 0.3), ('s2', -4000, 0.18, 0.3)]
    for k, dr, off, vol in lay:
        rate = base + dr
        x = trim(rd(f'lines/{k}.wav', f'asetrate={rate},aresample=48000,atempo={max(0.5, tempo * 48000 / rate):.4f}'))
        parts.append((x, off, vol))
    L = max(len(p) + int(o * SR) for p, o, v in parts) + int(0.6 * SR); out = np.zeros(L)
    for p, o, v in parts: out[int(o * SR):int(o * SR) + len(p)] += p * v
    # 넓은 공간감(짧은 잔향)
    d = int(0.07 * SR); z = out.copy()
    for k in (1, 2, 3, 4): z[d * k:] += out[:-d * k] * (0.35 ** k)
    return z / (np.abs(z).max() + 1e-9) * 0.8
def load(name):
    if name in ('S', 'D'): return sighs(name)
    if name[0] == 'z':
        x = rd(f'lines/{name}.wav', 'atempo=1.1,asetrate=39000,aresample=48000,aecho=0.6:0.5:35:0.25')
        x = np.tanh(x * 2.2) * 0.55; return trim(x, 0.01)
    t = 1.1 if name == 'n1' else 1.2 if name == 'n3' else 1.27 if name[0] == 'n' else TEMPO[name[0]]
    x = trim(rd(f'lines/{name}.wav', f'atempo={t}'))
    if name[0] == 'm': return megaphone(x)
    if name[0] == 'k': return tvf(x)
    return x

# ---------- 추가 효과음 ----------
def snore(dur, vol=0.05):  # 쌔근쌔근 숨소리
    n = int(dur * SR); t = np.arange(n) / SR
    x = filt(noise(dur), 'bandpass', [300, 1600], 2) * (np.clip(np.sin(2 * np.pi * t / 3.2), 0, 1) ** 2)
    return x / (np.abs(x).max() + 1e-9) * vol
def sniff(vol=0.18):
    x = np.zeros(int(0.6 * SR))
    for k in (0, 0.18, 0.34): place(x, filt(noise(0.11), 'bandpass', [1500, 6000], 2) * np.sin(np.linspace(0, np.pi, int(0.11 * SR))) * vol, k)
    return x
def poke(vol=0.3):  # 툭
    x = sine(180, 110, 0.12, 0.03, 0.001); c = filt(noise(0.04), 'lowpass', 1200) * env(int(0.04 * SR), 0.0005, 0.01); x[:len(c)] += c * 0.6
    return filt(x, 'lowpass', 900) * vol
def crash(vol=0.6):  # 문 부서짐
    x = bang(0.7); c = filt(noise(0.6), 'bandpass', [600, 4000], 2) * env(int(0.6 * SR), 0.001, 0.12)
    y = np.zeros(max(len(x), len(c))); y[:len(x)] += x; y[:len(c)] += c * 0.7
    for i in range(6): place(y, filt(noise(0.05), 'highpass', 1500) * env(int(0.05 * SR), 0.0003, 0.01) * 0.4, 0.15 + i * 0.07)
    return y / (np.abs(y).max() + 1e-9) * vol
def rustle(vol=0.12):  # 이불 부스럭
    x = filt(noise(0.7), 'bandpass', [800, 5000], 2) * np.sin(np.linspace(0, np.pi, int(0.7 * SR))) * (0.6 + 0.4 * np.sin(np.linspace(0, 50, int(0.7 * SR))))
    return x / (np.abs(x).max() + 1e-9) * vol
def creak2(vol=0.1):  # 마루 삐걱
    n = int(0.45 * SR); t = np.arange(n) / SR; f = 220 + 120 * np.sin(t * 14)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / 0.45); return filt(x, 'bandpass', [300, 1800], 2) * vol
def swing(dur, vol=0.05):  # 그네 끼익
    out = np.zeros(int(dur * SR)); t = 0.3
    while t < dur - 0.5: place(out, creak2(vol), t); t += 1.6
    return out
def engine(dur, vol=0.05):
    n = int(dur * SR); t = np.arange(n) / SR; b = filt(brown(dur + 0.5), 'lowpass', 220)[:n]
    return b / (np.abs(b).max() + 1e-9) * vol * (0.8 + 0.2 * np.sin(2 * np.pi * 7 * t))
def moan(dur, vol=0.05):  # 멀리서 좀비 떼 웅성
    x = murmur(dur, 1); x = filt(x, 'lowpass', 500); return x / (np.abs(x).max() + 1e-9) * vol
def fridge(vol=0.15):
    x = np.zeros(int(0.7 * SR)); place(x, filt(noise(0.08), 'bandpass', [300, 2000], 2) * env(int(0.08 * SR), 0.001, 0.02) * 0.8, 0); place(x, hum(0.6, 0.4), 0.08)
    return filt(x, 'lowpass', 2500) * vol

# ---------- 장면 구성: (이름, 직전 줄 끝에서 띄우는 간격) ----------
SC = [
    [('n1', 0.7), ('h1', 2.2), ('h2', 0.3), ('S', 1.0), ('n2', 0.35)],
    [('z1', 1.35), ('z2', 3.4), ('z3', 1.15), ('n3', 2.1)],
    [('k1', 3.5), ('n4', 0.35)],
    [('h3', 2.3), ('z1', 1.0), ('z4', 1.75), ('h4', 0.9), ('h5', 0.45), ('n5', 1.5)],
    [('m1', 2.6), ('h6', 0.45), ('D', 1.45), ('n6', 1.1)],
]
POST = {0: 0.5, 1: 0.3, 2: 0.3, 3: 0.3, 4: 1.6}
info = []
for si, lines in enumerate(SC):
    t = 0; starts = {}; xs = []
    for name, gap in lines:
        x = load(name)
        t += gap; starts[name] = [round(t, 3), round(len(x) / SR, 3)]; xs.append((x, t, name)); t += len(x) / SR
    T = t + POST.get(si, 0)
    v = np.zeros(int(T * SR) + 1)
    for x, st, name in xs: place(v, x * (0.8 if name[0] == 'z' else 0.9 if name in 'SD' else 1.0), st)
    save(v, f'audio/v{si + 1}.wav')
    info.append({'len': round(T, 3), 'lines': starts})

LEAD = 0.25
def sfx(si, ev):
    T = info[si]['len'] + 0.7 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda name, k=0: LEAD + L[name][0] + k
    ve = lambda name, k=0: LEAD + L[name][0] + L[name][1] + k
    b = np.zeros(int(T * SR)); N = len(b); tt = np.arange(N) / SR
    D = {}
    if si == 0:
        D = {'cut0': 1.55, 'alert': ve('n1', 0.1), 'cut': ve('n1', 0.45), 'push': vt('h1', -0.45), 'sigh': vt('S'), 'chip': ve('S', -0.2), 'wide': ve('S', 0.15)}
        cut = np.clip((D['sigh'] - 0.05 - tt) / 0.05, 0, 1)
        out = np.clip((D['cut'] - tt) / 0.1, 0, 1) * 0.65 + 0.35  # 실내로 들어오면 바깥 소리 작게
        b += (drone(T, 0.1, 49) + scrape(T, 0.035)) * cut
        b += (siren(T, 0.06) + moan(T, 0.05) + swing(T, 0.06)) * cut * out
        h2, times = hb_track(T, 0.2, D['sigh'] - 0.1, 90, 140, 0.38); b += h2; ev['beats'] = times
        b += shuffle(min(T, D['cut']), 0.08, 8)[:N] if False else 0
        g = load('z1')[:int(0.9 * SR)].copy(); g[-int(0.15 * SR):] *= np.linspace(1, 0, int(0.15 * SR)); place(b, g * 0.75, 0.02)
        for i in range(10): place(b, step(0.16), 0.05 + i * 0.13)
        place(b, buzz(0.28), D['alert']); place(b, buzz(0.22), D['alert'] + 0.9)
        place(b, sparkle(0.16), D['sigh'] + 0.25); place(b, sparkle(0.12), D['sigh'] + 0.6)
        place(b, ding(0.2), D['chip'])
        b += birds(T, 0.03) * np.clip((tt - D['wide']) / 0.4, 0, 1)
    elif si == 1:
        z1 = ve('z1'); D = {'b1': 0.3, 'b2': 0.7, 'b3': 1.05, 'break': vt('z1', -0.3), 'walk': ve('z1', 0.1), 'door2': ve('z1', 0.75), 'arrive': ve('z1', 1.45),
             'sniff': ve('z1', 1.65), 'poke1': ve('z1', 2.45), 'poke2': ve('z1', 2.8), 'chip': ve('z1', 3.1),
             'poke3': ve('z2', 0.3), 'poke4': ve('z2', 0.62), 'turn': ve('z3', 0.1), 'leave': ve('z3', 0.35), 'close': ve('z3', 1.55), 'roll': ve('z3', 2.0)}
        cut = np.clip((D['close'] + 0.3 - tt) / 0.4, 0, 1)
        b += (drone(T, 0.11, 46) + scrape(T, 0.04)) * cut
        h2, times = hb_track(T, 0.2, D['turn'], 95, 150, 0.4); b += h2; ev['beats'] = times
        b += snore(T, 0.06)
        for k in ('b1', 'b2', 'b3'): place(b, bang(0.45), D[k])
        place(b, crash(0.6), D['break'])
        t = D['walk']
        while t < D['arrive']: place(b, creak2(0.09), t); place(b, step(0.1), t); t += 0.42
        place(b, creak(0.1), D['door2'])
        place(b, sniff(0.2), D['sniff'])
        for k in ('poke1', 'poke2', 'poke3', 'poke4'): place(b, poke(0.35), D[k])
        place(b, ding(0.18), D['chip'])
        t = D['leave']
        while t < D['close'] - 0.2: place(b, step(0.09), t); t += 0.45
        place(b, click(0.3), D['close'])
        place(b, rustle(0.14), D['roll'])
    elif si == 2:
        D = {'p1': 0.45, 'p2': 0.75, 'p3': 1.05, 'map': 1.5, 'chip': 2.65, 'tv': vt('k1', -0.5)}
        b += moan(T, 0.03) * np.clip((D['tv'] - tt) / 0.2, 0, 1)
        for k in ('p1', 'p2', 'p3'):
            place(b, poke(0.28), D[k]); place(b, poke(0.25), D[k] + 0.18)
        for i in range(14): place(b, tape(0.18), D['map'] + 0.12 + i * 0.075)
        place(b, ding(0.2), D['chip'])
        place(b, newsjingle(0.14), D['tv'])
    elif si == 3:
        D = {'chip1': 0.1, 'fridge': 0.15, 'app': 0.75, 'chip2': 0.8, 'door': 1.55, 'chip3': 1.6, 'out': vt('h3', 0.4), 'street': ve('h3', 0.15),
             'spot': vt('z1', -0.2), 'run': vt('z1', 0.35), 'mart': vt('z1', 1.05), 'dive': vt('z1', 1.7), 'arrive': ve('z1', 0.35),
             'poke1': ve('z1', 0.7), 'poke2': ve('z1', 1.05), 'chip4': ve('z1', 1.3), 'leave': ve('z4', 0.15), 'pull': ve('h5', 0.25), 'chip5': ve('h5', 0.95)}
        place(b, ding(0.16), D['chip1']); place(b, fridge(0.2), D['fridge'])
        for i in range(8): place(b, tap(0.14), D['app'] + i * 0.08)
        place(b, ding(0.16), D['chip2']); place(b, ding(0.16), D['chip3'])
        place(b, click(0.25), D['out'])
        tens = np.clip((tt - D['street']) / 0.3, 0, 1) * np.clip((D['leave'] + 0.3 - tt) / 0.4, 0, 1)
        b += (drone(T, 0.1, 47) + scrape(T, 0.04) + moan(T, 0.05)) * tens
        h2, times = hb_track(T, D['street'], D['leave'], 110, 165, 0.4); b += h2; ev['beats'] = times
        t = D['run']
        while t < D['dive'] - 0.1: place(b, step(0.16), t); t += 0.17
        place(b, whoosh(0.5, 0.2), D['dive'] - 0.25); place(b, thud(0.5), D['dive'])
        t = D['arrive'] - 0.6
        while t < D['arrive']: place(b, step(0.12), t); t += 0.25
        place(b, poke(0.35), D['poke1']); place(b, poke(0.35), D['poke2']); place(b, ding(0.18), D['chip4'])
        t = D['leave']
        while t < D['leave'] + 1.2: place(b, step(0.08), t); t += 0.45
        b += hum(T, 0.01) * np.clip((tt - D['mart']) / 0.1, 0, 1)
        place(b, whoosh(0.8, 0.12), D['pull']); place(b, ding(0.2), D['chip5'])
    elif si == 4:
        D = {'card': 0.0, 'leave': 0.75, 'car': vt('m1', -0.6), 'alert': ve('h6', 0.2), 'sigh': vt('D'), 'pet': ve('D', 0.15), 'chip': ve('D', 1.05), 'end': ve('n6', 0.25)}
        t = D['leave']
        b += (shuffle(T, 0.07, 9) * np.clip((tt - D['leave']) / 0.3, 0, 1) * np.clip((D['car'] + 0.3 - tt) / 0.4, 0, 1))
        b += engine(T, 0.05) * np.clip((tt - D['car']) / 0.3, 0, 1) * np.clip((D['alert'] - tt) / 0.3, 0, 1)
        place(b, buzz(0.24), D['alert'])
        b += typing(T, 0.05) * np.clip((tt - D['pet']) / 0.1, 0, 1) * np.clip((D['chip'] - tt) / 0.1, 0, 1)
        place(b, ding(0.2), D['chip']); place(b, sparkle(0.12), D['chip'] + 0.1)
        b += birds(T, 0.03)
        place(b, ding(0.22), D['end'])
    ev.update({k: round(x, 3) for k, x in D.items()})
    save(b, f'audio/x{si + 1}.wav')

os.makedirs('audio', exist_ok=True)
for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], {k: v for k, v in x['ev'].items() if k != 'beats'})
print('total', round(sum(x['len'] + 0.7 for x in info) + 0.3, 2))
# 대사 클립 앞뒤 잘림 검사
for si, lines in enumerate(SC):
    for name, _ in lines:
        if name in 'SD': continue
        x = load(name); w = int(0.03 * SR)
        for side, seg in (('앞', x[:w]), ('뒤', x[-w:])):
            db = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)
            if db > -38: print('잘림 의심', name, side, round(db, 1))
