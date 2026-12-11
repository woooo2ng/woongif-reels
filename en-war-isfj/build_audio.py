# [EN] What if everyone was INTJ… and a war broke out? (한국판 war-intj 영상 기반, 영어판 새로 제작)
# 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC = [
    [('e1', 0.5), ('g1', 0.4), ('s1', 0.4)],
    [('n2', 0.3), ('s2', 0.4), ('s3', 0.4)],
    [('f1', 1.0), ('s4', 0.2), ('n3', 0.4)],
    [('g2', 0.4), ('s5', 0.5), ('g3', 0.4), ('n4', 0.6)],
    [('g4', 0.4), ('s6', 1.9), ('g5', 0.3), ('f2', 2.0), ('f3', 1.8), ('n5', 0.5)],
    [('e2', 0.4), ('g6', 0.2), ('g7', 1.1), ('g8', 1.6), ('e3', 0.7)],
    [('e4', 0.4), ('g9', 0.4), ('e5', 0.6), ('g10', 0.4), ('n7', 1.0)],
]

POST = {0: 0.4, 1: 0.7, 2: 0.4, 3: 0.4, 4: 0.6, 5: 0.5, 6: 1.8}
SPEED = {'n1': 1.0, 'n7': 1.0, 'e1': 1.0}
def spd(name): return SPEED.get(name, 1.07 if name[0] == 'n' else 1.1)
NOCOMP = {'g8', 'e3', 'n7'}
CUTS = json.load(open('lines/cuts.json'))
TRIM = {}
def raw_line(name, sp):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'lines/{name}.wav', '-af', f'atempo={sp}' if sp != 1 else 'anull', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).copy()
def trim0(x):
    a = np.where(np.abs(x) > 0.01)[0]
    return x[max(0, a[0] - 600):a[-1] + 2400] if len(a) else x
def norm(x, db=-18):
    fr = int(0.02 * SR); n = len(x) // fr; r = np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr] ** 2)) for i in range(n)])
    act = r[r > 0.01]
    if len(act): x = x * min(8.0, 10 ** (db / 20) / np.sqrt(np.mean(act ** 2)))
    return x
def radio(x):  # 무전기 속삭임
    y = filt(x, 'bandpass', [400, 3200], 4); y = np.tanh(y * 2.0) * 0.6
    return y + filt(noise(len(y) / SR), 'highpass', 3000) * 0.004
def loadv(name):
    sp = spd(name)
    if name in ('h1', 'h2'):  # 장군·적장 동시에 (적장 0.06초 뒤)
        a = norm(trim0(raw_line('g' + name[1], sp))); b = norm(trim0(raw_line('e' + name[1], sp)))
        o = int(0.06 * SR); n = max(len(a), len(b) + o); x = np.zeros(n); x[:len(a)] += a * 0.8; x[o:o + len(b)] += b * 0.75
    else:
        x = trim0(raw_line(name, sp))
    TRIM[name] = 0
    if name not in NOCOMP:
        fr = int(0.02 * SR); n = len(x) // fr; lv = np.array([np.abs(x[i*fr:(i+1)*fr]).max() for i in range(n)]); keep = []; i = 0
        while i < n:
            j = i
            while j < n and lv[j] < 0.012: j += 1
            if j - i > 18 and i > 0 and j < n: keep.append((i, i + 9)); keep.append((j - 9, j)); i = j
            elif j > i: keep.append((i, j)); i = j
            else: keep.append((i, i + 1)); i += 1
        x = np.concatenate([x[a*fr:b*fr] for a, b in keep] + [x[n*fr:]])
    x = norm(x, -18)
    if np.abs(x).max() > 0.97: x = x / np.abs(x).max() * 0.97
    return x

info = []
for si, lines in enumerate(SC):
    t = 0; starts = {}; xs = []; envs = {}
    for name, gap in lines:
        x = loadv(name)
        t += gap; starts[name] = [round(t, 3), round(len(x) / SR, 3)]; xs.append((x, t)); t += len(x) / SR
        fr = SR // 30; n = len(x) // fr; r = np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr] ** 2)) for i in range(n)])
        ref = np.percentile(r, 90) + 1e-6; e = np.clip((r / ref - 0.12) / 0.88, 0, 1); e = np.convolve(e, [0.25, 0.5, 0.25], 'same')
        envs[name] = [round(float(v), 2) for v in e]
    T = t + POST.get(si, 0)
    v = np.zeros(int(T * SR) + 1)
    for x, st in xs: place(v, x, st)
    save(v, f'audio/v{si + 1}.wav'); info.append({'len': round(T, 3), 'lines': starts, 'env': envs})

# ---------- 효과음 ----------
def rustle(dur=0.6, vol=0.1):
    n = filt(noise(dur), 'bandpass', [1500, 7000], 2); t = np.arange(len(n)) / SR
    return n * (0.4 + 0.6 * np.abs(np.sin(t * 23))) * np.sin(np.pi * t / dur) * vol
def rip(vol=0.2):
    x = np.zeros(int(0.5 * SR))
    for k in range(14): place(x, filt(noise(0.03), 'bandpass', [1500, 6000], 2) * env(int(0.03 * SR), 0.001, 0.01) * (0.5 + rs.random() * 0.5), k * 0.025)
    return x * vol * 2
def clink(vol=0.1):
    x = sine(3100, 3100, 0.35, 0.08); x[:int(0.25 * SR)] += 0.6 * sine(4700, 4700, 0.25, 0.05); return x * vol
def engine(dur, vol=0.1):
    n = int(dur * SR); t = np.arange(n) / SR
    x = np.sign(np.sin(2 * np.pi * 34 * t)) * 0.5 + filt(brown(dur + 0.5), 'lowpass', 250)[:n]
    return filt(x, 'lowpass', 500) * vol * np.minimum(1, t / 0.3)
def splash(vol=0.3):
    x = filt(noise(0.8), 'bandpass', [400, 5000], 2) * env(int(0.8 * SR), 0.005, 0.2)
    return x * vol
def page(vol=0.1): return fadeout(filt(whoosh(0.2, 1), 'highpass', 1800)) * vol
def meow(vol=0.32):  # 아기 고양이 '야옹' 합성: 성대(톱니) + 움직이는 포먼트
    d = 0.62; n = int(d * SR); t = np.arange(n) / SR; k = t / d
    f0 = 620 + 330 * np.sin(np.pi * np.clip(k * 1.15, 0, 1)) - 120 * k
    ph = 2 * np.pi * np.cumsum(f0) / SR
    src = sum(np.sin(ph * h) / h for h in range(1, 12))
    F1 = 900 + 500 * np.sin(np.pi * np.clip(k * 1.4, 0, 1)); F2 = 2600 - 1200 * k
    out = np.zeros(n); blk = 1200
    for i in range(0, n, blk):
        s = src[i:i + blk]; f1 = float(F1[i]); f2 = float(F2[i])
        y = filt(s, 'bandpass', [f1 * 0.7, f1 * 1.3], 2) + 0.6 * filt(s, 'bandpass', [f2 * 0.8, f2 * 1.2], 2)
        out[i:i + len(y)] = y
    e = np.minimum(1, t / 0.06) * np.clip((d - t) / 0.18, 0, 1) * (0.7 + 0.3 * np.sin(np.pi * k))
    out = out * e; return out / (np.abs(out).max() + 1e-9) * vol
def purr(dur, vol=0.03):
    n = int(dur * SR); t = np.arange(n) / SR
    x = filt(brown(dur + 0.5), 'lowpass', 180)[:n] * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 24 * t))) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.45 * t))
    return x / (np.abs(x).max() + 1e-9) * vol
def snore(vol=0.04):
    x = filt(noise(0.9), 'bandpass', [300, 1200], 2) * np.sin(np.linspace(0, np.pi, int(0.9 * SR))) ** 2
    return x * vol
def crickets(dur, vol=0.04):
    out = np.zeros(int(dur * SR) + 1); tt = 0.1
    while tt < dur - 0.5:
        for k in range(3): place(out, sine(4300, 4500, 0.05, 0.02) * vol, tt + k * 0.07)
        tt += 0.8 + rs.random() * 0.5
    return out
LEAD = 0.25
def cheer(dur=1.0, vol=0.12):
    n = filt(noise(dur), 'bandpass', [500, 3000], 2); t = np.arange(len(n)) / SR
    return n * (0.6 + 0.4 * np.abs(np.sin(t * 9))) * np.sin(np.pi * t / dur) * vol
def zip_(vol=0.15):
    x = np.zeros(int(0.45 * SR))
    for k in range(18): place(x, filt(noise(0.012), 'bandpass', [2500, 7000], 2) * env(int(0.012 * SR), 0.001, 0.006), k * 0.022)
    return x * vol * 3
def lid(vol=0.25): return pop(vol)
def brush(dur, vol=0.06):
    n = filt(noise(dur), 'bandpass', [600, 3500], 2); t = np.arange(len(n)) / SR
    return n * (0.5 + 0.5 * np.sin(t * 2 * np.pi * 2.5)) ** 2 * vol
def bday(vol=0.12):  # happy birthday, soft bell tune
    notes = [(392, .4), (392, .2), (440, .6), (392, .6), (523, .6), (494, 1.0), (392, .4), (392, .2), (440, .6), (392, .6), (587, .6), (523, 1.0)]
    x = np.zeros(int(8.6 * SR)); t0 = 0
    for f, d in notes:
        place(x, sine(f, f, d + 0.2, d + 0.2) * 0.8 + np.pad(sine(f * 2, f * 2, d, d), (0, int(0.2 * SR))) * 0.15, t0); t0 += d
    return x * vol
def sfx(si, ev):
    T = info[si]['len'] + 0.7 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; ve = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR)); N = len(b); tt = np.arange(N) / SR
    if si == 0:
        b += wind(T, 0.02)
        for k in range(int(0.9 / 0.55) + 1): place(b, drum(0.12), 0.1 + k * 0.55)
        ev['shout'] = round(vt('e1'), 3)
        place(b, cheer(1.1, 0.14), vt('s1', -0.35)); place(b, cheer(0.9, 0.1), vt('g1', 0.2))
        ev['chip'] = round(vt('s1', 0.2), 3); place(b, ping(0.1), ev['chip'])
    elif si == 1:
        b += wind(T, 0.012)
        ev['pack'] = round(vt('s2', 0.3), 3)
        for k in range(8): place(b, rustle(0.25, 0.12), ev['pack'] + k * 0.85)
        ev['zip'] = round(ve('s2', 0.25), 3)
        place(b, zip_(0.2), ev['zip'] - 0.4)
        ev['chip'] = round(ve('s3', -0.8), 3); place(b, ping(0.1), ev['chip'])
        place(b, thud(0.2), vt('s3', 0.2))
    elif si == 2:
        b += wind(T, 0.012); place(b, steps(vt('f1', -0.3), 0.3, 0.06), 0.0)
        ev['trip'] = round(vt('f1', -0.05), 3); place(b, thud(0.35), ev['trip'] + 0.25)
        ev['hop'] = round(ve('f1', 0.05), 3); place(b, whoosh(0.3, 0.1), ev['hop'] + 0.1); place(b, thud(0.2), ev['hop'] + 0.45)
        ev['chip'] = round(ve('s4', 0.2), 3); place(b, ping(0.1), ev['chip'])
        for k in range(3): place(b, tap(0.1), vt('s4', 0.6 + k * 1.1))
    elif si == 3:
        b += wind(T, 0.012)
        ev['plan'] = round(vt('g2', 0.4), 3); place(b, ping(0.08, 1320), ve('g2', 0.05))
        ev['bd'] = round(ve('s5', 0.3), 3); place(b, ping(0.1, 1760), ev['bd'])
        ev['cake'] = round(vt('g3', 0.0), 3); place(b, sparkle(0.1), ve('g3', 0.0))
        ev['song'] = round(vt('n4', 0.2), 3); place(b, bday(0.1), ev['song'])
        ev['chip'] = round(ve('n4', -2.0), 3); place(b, ping(0.1), ev['chip'])
    elif si == 4:
        b += wind(T, 0.015)
        ev['fire'] = round(vt('g4', 0.55), 3)
        for k, x in enumerate([0.0, 0.5, 1.0, 1.5]): place(b, boom(0.4), ev['fire'] + x)
        for k in range(10): place(b, drum(0.08), ev['fire'] + 0.1 + k * 0.17)
        ev['pack'] = round(vt('g5', -0.1), 3); place(b, rustle(0.5, 0.12), ev['pack'] + 0.3)
        ev['launch'] = round(ve('g5', 0.2), 3)
        for k in range(6): place(b, thump(0.15), ev['launch'] + k * 0.28); place(b, whoosh(0.4, 0.06), ev['launch'] + k * 0.28 + 0.1)
        ev['land'] = round(ev['launch'] + 1.9, 3)
        for k in range(5): place(b, lid(0.18), ev['land'] + k * 0.2); place(b, clink(0.07), ev['land'] + 0.05 + k * 0.2)
        ev['back'] = round(ve('f2', 0.0), 3)
        for k in range(6): place(b, whoosh(0.4, 0.06), ev['back'] + k * 0.25)
        ev['land2'] = round(ev['back'] + 1.4, 3)
        for k in range(5): place(b, lid(0.18), ev['land2'] + k * 0.2)
        ev['chip'] = round(vt('n5', -0.2), 3); place(b, ping(0.1), ev['chip'])
    elif si == 5:
        b += wind(T, 0.012)
        ev['wall'] = round(ve('e2', -1.8), 3)
        ev['paint'] = round(vt('g7', 0.1), 3); b[int(ev['paint'] * SR):] += 0  # placeholder
        place(b, brush(1.6, 0.08), ev['paint'] + 0.3)
        ev['chip'] = round(ve('g7', -0.35), 3); place(b, ping(0.1), ev['chip'])
        ev['night'] = round(vt('g8', -0.5), 3)
        b += crickets(T, 0.04)[:N] * (tt >= ev['night'])
        ev['split'] = round(vt('g8', -0.4), 3); place(b, whoosh(0.4, 0.1), ev['split'] - 0.2)
        ev['chipA'] = round(vt('g8', 2.6), 3); place(b, ping(0.1), ev['chipA'])
        ev['chipB'] = round(vt('e3', 1.4), 3); place(b, ping(0.1), ev['chipB'])
    elif si == 6:
        b += wind(T, 0.012)
        ev['chipS'] = round(vt('e4', 0.0), 3)
        ev['tear'] = round(vt('e5', 0.3), 3); place(b, sparkle(0.1), ev['tear'])
        ev['chip'] = round(ve('e5', 0.6), 3); place(b, ping(0.1, 1980), ev['chip'])
        ev['offer'] = round(vt('g10', 0.1), 3); place(b, lid(0.2), ev['offer'] + 0.2)
        ev['end'] = round(vt('n7', -0.1), 3)
        ev['sub'] = round(ve('n7', 0.3), 3); place(b, sparkle(0.07), ev['sub'])
    save(b, f'audio/x{si + 1}.wav')
for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], {k: v for k, v in x['ev'].items() if k != 'booms'})
print('total', round(sum(x['len'] + 0.7 for x in info) + 0.3, 2))
