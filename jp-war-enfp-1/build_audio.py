# ENFP 전쟁편 2탄 — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC = [
    [('n1', 0.6), ('g1', 0.4), ('a1', 2.0), ('b1', 0.2), ('n2', 0.5)],
    [('a2', 0.5), ('b2', 0.2), ('a3', 0.2), ('b3', 0.2), ('a4', 0.2), ('n3', 0.5)],
    [('g3', 0.5), ('a5', 0.25), ('g4', 0.2), ('n4', 0.6)],
    [('g5', 0.5), ('f1', 0.2), ('g6', 0.2), ('n5', 0.6)],
    [('g7', 0.6), ('n6', 3.4)],
    [('a6', 0.5), ('b4', 0.2), ('a7', 0.2), ('n7', 2.2)],
    [('f2', 0.6), ('g8', 0.2), ('n8', 0.8)],
]
KEY = ['open', 'fate', 'tent', 'tee', 'chat', 'bye', 'end']
POST = {0: 0.4, 1: 0.3, 2: 1.2, 3: 1.4, 4: 0.4, 5: 0.6, 6: 2.6}
SPEED = {'g1': 1.05}
for k in ['n1','n2','n3','n4','n5','n6','n7','n8','a1','a2','a3','a4','a5','a6','a7','b1','b2','b3','b4']: SPEED[k] = 1.1
for k in ['g3','g4','g5','g6','g7','g8','f1','f2']: SPEED[k] = 1.08
def loadv(name):
    sp = SPEED.get(name, 1.15)
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'lines/{name}.wav', '-af', f'atempo={sp}' if sp != 1 else 'anull', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy()
    a = np.where(np.abs(x) > 0.004)[0]
    x = x[max(0, a[0] - 1200):a[-1] + 7200] if len(a) else x
    fr = int(0.02 * SR); n = len(x) // fr; lv = np.array([np.abs(x[i*fr:(i+1)*fr]).max() for i in range(n)]); keep = []; i = 0
    while i < n:
        j = i
        while j < n and lv[j] < 0.012: j += 1
        if j - i > 20 and i > 0 and j < n: keep.append((i, i + 9)); keep.append((j - 9, j)); i = j
        elif j > i: keep.append((i, j)); i = j
        else: keep.append((i, i + 1)); i += 1
    x = np.concatenate([x[a*fr:b*fr] for a, b in keep] + [x[n*fr:]])
    return x
info = []
for si, lines in enumerate(SC):
    t = 0; starts = {}; xs = []; envs = {}
    for name, gap in lines:
        x = loadv(name); t += gap; starts[name] = [round(t, 3), round(len(x) / SR, 3)]; xs.append((x, t)); t += len(x) / SR
        fr = SR // 30; n = len(x) // fr; r = np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr] ** 2)) for i in range(n)])
        ref = np.percentile(r, 90) + 1e-6; e = np.clip((r / ref - 0.12) / 0.88, 0, 1); e = np.convolve(e, [0.25, 0.5, 0.25], 'same')
        envs[name] = [round(float(v), 2) for v in e]
    T = t + POST.get(si, 0)
    v = np.zeros(int(T * SR) + 1)
    for x, st in xs: place(v, x, st)
    save(v, f'audio/v{si + 1}.wav'); info.append({'len': round(T, 3), 'lines': starts, 'env': envs})

# ---------- 이 편 전용 소리 ----------
def notif(vol=0.14):
    a = sine(1046, 1046, 0.1, 0.06); b = sine(1568, 1568, 0.16, 0.08)
    x = np.zeros(int(0.3 * SR)); x[:len(a)] += a; o = int(0.09 * SR); x[o:o + len(b)] += b; return x * vol
def scratchrec(vol=0.3):
    x = sine(900, 150, 0.35, None, 0.002) * 0.5 + filt(noise(0.35), 'bandpass', [500, 3500], 2) * 0.6
    return x * env(len(x), 0.003, 0.12) * vol
def siren(dur, vol=0.07):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 750 + 300 * np.sin(2 * np.pi * 0.45 * t); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sign(np.sin(ph)) * 0.3 + np.sin(ph); x = filt(x, 'lowpass', 1800)
    return x / (np.abs(x).max() + 1e-9) * vol
def engine(dur, vol=0.1):
    b = filt(brown(dur + 1), 'lowpass', 160)[:int(dur * SR)]; t = np.arange(len(b)) / SR
    x = b / (np.abs(b).max() + 1e-9) + sine(48, 52, dur, None, 0.2)[:len(b)] * 0.4 * (1 + 0.3 * np.sin(t * 31))
    return x / (np.abs(x).max() + 1e-9) * vol
def murmur(dur, vol=0.05):  # 축제 웅성웅성
    x = filt(noise(dur), 'bandpass', [300, 1600], 2); t = np.arange(len(x)) / SR
    m = 0.6 + 0.4 * np.abs(np.sin(t * 3.1)) * np.abs(np.sin(t * 1.7 + 1))
    return x * m / (np.abs(x).max() + 1e-9) * vol
def waves(d, vol=0.05, per=3.2):
    n = int(d * SR); t = np.arange(n) / SR
    w = filt(noise(d), 'bandpass', [250, 2500], 2)[:n] * (0.35 + 0.65 * np.sin(np.pi * ((t / per) % 1)) ** 2)
    w = w / (np.abs(w).max() + 1e-9) * vol
    f = min(n // 3, int(0.4 * SR)); w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f); return w
def gull(vol=0.05):
    out = np.zeros(int(0.9 * SR))
    for k in range(3): s = sine(1900, 1300, 0.16, 0.08, 0.01) + sine(3800, 2600, 0.16, 0.06) * 0.3; place(out, s, k * 0.22)
    return out * vol
def splash(vol=0.25):
    n = int(0.5 * SR); return filt(noise(0.5), 'bandpass', [800, 6000], 2) * env(n, 0.003, 0.15) * vol * 2
def shutter(vol=0.3):
    a = filt(noise(0.02), 'bandpass', [1500, 7000], 2) * env(int(0.02 * SR), 0.0003, 0.004)
    x = np.zeros(int(0.12 * SR)); x[:len(a)] += a; o = int(0.06 * SR); x[o:o + len(a)] += a * 0.8; return x * vol * 3
def crackle(dur, vol=0.04):
    x = filt(noise(dur), 'lowpass', 900) * 0.25; c = (rs.random(len(x)) > 0.9994) * rs.standard_normal(len(x)) * 4
    x = x + filt(c, 'highpass', 1500); return x / (np.abs(x).max() + 1e-9) * vol
def crowd(src='g2', vol=0.22, cut=0.55):  # 함성: 대사 끝부분을 피치 바꿔 겹침
    x = rd(src); x = x[int(len(x) * cut):]; out = np.zeros(len(x) * 2)
    for k, rate in enumerate([0.82, 0.9, 1.0, 1.1, 1.22, 0.95]):
        y = rd(src, rate); y = y[int(len(y) * cut):]; place(out, filt(y, 'lowpass', 3500) * (0.5 + 0.1 * k), 0.03 * k + rs.random() * 0.05)
    return out / (np.abs(out).max() + 1e-9) * vol
def cheer(dur, vol=0.1):  # 웃음·환호 웅성
    x = filt(noise(dur), 'bandpass', [500, 3000], 2); t = np.arange(len(x)) / SR
    m = 0.5 + 0.5 * np.abs(np.sin(t * 9.3)) * np.abs(np.sin(t * 2.3 + 0.5))
    e = np.minimum(1, t / 0.2) * np.minimum(1, (dur - t) / 0.4).clip(0)
    return x * m * e / (np.abs(x).max() + 1e-9) * vol
def popk(vol=0.12): return sine(900, 1800, 0.08, 0.03, 0.001) * vol
def typing(dur, vol=0.06):
    out = np.zeros(int(dur * SR)); t = 0
    while t < dur - 0.05: place(out, tap(1.0), t); t += 0.07 + rs.random() * 0.08
    return out * vol

LEAD = 0.25
def sfx(si, ev):
    T = info[si]['len'] + 0.7 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; end = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR)); k = KEY[si]
    if k == 'open':
        place(b, wind(T, 0.02), 0)
        for q in range(4): place(b, drum(0.12), 0.3 + q * 0.5)
        ev['charge'] = round(end('g1', 0.1), 3); ev['meet'] = round(vt('a1', -0.12), 3)
        place(b, crowd('g1', 0.2), end('g1', 0.0)); place(b, steps(ev['meet'] - ev['charge'], 0.09, 0.14), ev['charge'])
        place(b, scratch(0.25), ev['meet'] - 0.08); place(b, pop(0.2), ev['meet'] + 0.05)
        ev['chip'] = round(vt('n2', 0.15), 3); place(b, ping(0.12), ev['chip'])
    elif k == 'fate':
        place(b, wind(T, 0.012), 0)
        ev['fate'] = round(vt('a4', 0.1), 3); place(b, sparkle(0.14), ev['fate'] + 0.2); place(b, pop(0.2), ev['fate'] + 0.45)
        ev['chip'] = round(vt('a3', 0.3), 3); place(b, ping(0.12), ev['chip'])
        place(b, cheer(T - ev['fate'], 0.06), ev['fate'])
    elif k == 'tent':
        place(b, wind(T, 0.01), 0)
        ev['turn'] = round(vt('a5', 0.0), 3); place(b, whoosh(0.3, 0.08), ev['turn'])
        ev['hype'] = round(vt('g4', 0.0), 3); place(b, cheer(T - ev['hype'], 0.09), ev['hype']); place(b, popk(0.1), ev['hype'])
        ev['clock'] = round(vt('n4', -0.1), 3); place(b, ping(0.12), ev['clock'])
    elif k == 'tee':
        place(b, wind(T, 0.012), 0)
        ev['papers'] = round(vt('n5', 0.1), 3)
        for q in range(14): place(b, whoosh(0.15, 0.05), ev['papers'] + q * 0.28)
        ev['reveal'] = round(end('n5', -0.2), 3); place(b, stamp(0.35), ev['reveal']); place(b, sparkle(0.14), ev['reveal'] + 0.1)
        place(b, crowd('g6', 0.2), ev['reveal'] + 0.05); place(b, cheer(T - ev['reveal'], 0.08), ev['reveal'])
        ev['jump'] = round(vt('g6', 0.0), 3); place(b, popk(0.12), ev['jump'])
    elif k == 'chat':
        place(b, wind(T, 0.008), 0)
        ev['type'] = round(vt('g7', -0.2), 3); place(b, typing(1.8, 0.07), ev['type'])
        ev['send'] = round(end('g7', 0.2), 3); place(b, ping(0.12, 1320), ev['send'])
        ev['rep'] = round(end('g7', 0.7), 3)
        for q in range(9): place(b, notif(0.12), ev['rep'] + q * 0.3)
        ev['stall'] = round(vt('n6', -0.1), 3); place(b, whoosh(0.4, 0.1), ev['stall']); place(b, sizzle(T - ev['stall'], 0.05), ev['stall']); place(b, cheer(T - ev['stall'], 0.06), ev['stall'])
        ev['chip'] = round(vt('n6', 0.2), 3); place(b, ping(0.12), ev['chip'])
    elif k == 'bye':
        place(b, wind(T, 0.015), 0); place(b, gull(0.03), 0.8)
        ev['go'] = round(end('a7', 0.2), 3)
        for q in range(7): place(b, crowd('b4' if q % 2 else 'a7', max(0.05, 0.16 - q * 0.015)), ev['go'] + q * 0.42)
        ev['chip'] = round(vt('a6', 0.4), 3); place(b, ping(0.12), ev['chip'])
    elif k == 'end':
        place(b, wind(T, 0.012), 0)
        ev['fw'] = [round(vt('f2', 0.3), 3), round(end('f2', 0.6), 3), round(end('g8', 0.4), 3), round(vt('n8', 0.6), 3), round(vt('n8', 2.4), 3), round(vt('n8', 4.4), 3)]
        for x in ev['fw']: place(b, filt(boom(0.3), 'lowpass', 500), x); place(b, crackle(0.8, 0.09), x + 0.1)
        ev['stat'] = round(vt('n8', 0.0), 3)
        ev['end'] = round(end('n8', 0.5), 3); place(b, ding(0.15), ev['end'])
    save(b, f'audio/x{si + 1}.wav')
for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], x['ev'])
print('total', round(sum(x['len'] + 0.7 for x in info) + 0.3, 2))
