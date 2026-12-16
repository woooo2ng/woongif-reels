# ENFP 전쟁편 2탄 — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC = [  # ENFJ 전쟁편 v5 — v2 템포(2026-12-16 지웅: 장면 사이 텀 줄이기)
    [('n1', 0.2), ('g1', 0.25), ('s1', 0.2), ('g2', 0.2)],
    [('s2', 0.25), ('g3', 0.25)],
    [('g4', 0.2), ('e1', 0.45), ('e2', 0.2)],
    [('c1', 0.25), ('g5', 0.2), ('e3', 0.25), ('n2', 0.6)],
    [('c2', 0.3), ('g6', 0.4), ('g7', 0.35), ('e4', 'with')],
    [('n3', 0.4)],
    [('f1', 1.0), ('w1', 0.5)],
    [('n4', 0.3), ('s3', 0.5), ('g8', 0.15)],
]
KEY = ['room', 'sob', 'radio', 'recon', 'reply', 'jets', 'house', 'after']
POST = {0: 0.2, 1: 0.3, 2: 0.2, 3: 0.3, 4: 0.6, 5: 1.0, 6: 1.8, 7: 2.0}
SPEED = {'n1': 1.05, 'n2': 1.12, 'n3': 1.05, 'n4': 1.12, 'g3': 1.12, 'w1': 1.0, 'f1': 1.05, 's2': 1.15, 'g7': 1.1, 'e4': 1.1, 'e1': 1.0}
PITCH = {'c1': 1.06, 'c2': 1.06}
def loadv(name):
    sp = SPEED.get(name, 1.2)
    pr = PITCH.get(name, 1)
    af = (f'asetrate={int(SR*pr)},aresample={SR},atempo={sp/pr:.4f}') if pr != 1 else (f'atempo={sp}' if sp != 1 else 'anull')
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'lines/{name}.wav', '-af', af, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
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
    t = 0; starts = {}; xs = []; envs = {}; prev = 0
    for name, gap in lines:
        x = loadv(name)
        if gap == 'with': st = prev + 0.06; t = max(t, st + len(x) / SR)
        else: t += gap; st = t; t += len(x) / SR
        prev = st; starts[name] = [round(st, 3), round(len(x) / SR, 3)]; xs.append((x * (0.8 if gap == 'with' else 1), st))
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

def radio(vol=0.12):  # 무전 '치직-삑'
    a = filt(noise(0.18), 'bandpass', [1200, 4000], 2) * env(int(0.18 * SR), 0.002, 0.08)
    b = sine(1400, 1400, 0.08, 0.04)
    x = np.zeros(int(0.32 * SR)); x[:len(a)] += a * 0.6; place(x, b * 0.5, 0.2); return x * vol * 2
def sniff(vol=0.12):
    x = filt(noise(0.25), 'bandpass', [2000, 6000], 2) * env(int(0.25 * SR), 0.05, 0.08); return x * vol
def jet(dur, vol=0.12):
    n = filt(noise(dur + 0.5), 'bandpass', [300, 4000], 2)[:int(dur * SR)]; t = np.arange(len(n)) / SR
    m = np.clip(t / 0.8, 0, 1) * np.clip((dur - t) / 1.2, 0, 1)
    x = n * m + plane(dur, 1.0)[:len(n)] * 0.8
    return x / (np.abs(x).max() + 1e-9) * vol
def rustle(dur, vol=0.05):
    out = np.zeros(int(dur * SR)); t = 0
    while t < dur - 0.1:
        s = filt(noise(0.06), 'bandpass', [1500, 7000], 2) * env(int(0.06 * SR), 0.003, 0.02); place(out, s, t); t += 0.03 + rs.random() * 0.09
    return out / (np.abs(out).max() + 1e-9) * vol
def allcry(vol=0.5):  # 전원 '으아아아아!' — 네 목소리 × 피치 변형
    out = np.zeros(int(2.6 * SR))
    for k, (nm, rate) in enumerate([('gA', 1.0), ('sA', 1.0), ('eA', 1.0), ('fA', 1.0), ('gA', 0.9), ('sA', 1.12), ('eA', 1.1), ('fA', 0.92)]):
        place(out, filt(rd(nm, rate), 'lowpass', 5000) * (1.0 if k < 4 else 0.55), 0.03 * k)
    return out / (np.abs(out).max() + 1e-9) * vol

LEAD = 0.1
def sfx(si, ev):
    T = info[si]['len'] + 0.25 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; end = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR)); k = KEY[si]
    if k == 'room':
        place(b, wind(T, 0.015), 0)
        for tb in [0.3, 1.9]: place(b, filt(boom(0.18), 'lowpass', 500), tb)
        ev['slam'] = round(vt('g1', 0.05), 3); place(b, thud(0.35), ev['slam'])
        ev['chip'] = round(vt('s1', 1.0), 3); place(b, ping(0.11), ev['chip'])
        ev['lean'] = round(vt('g2', 0.9), 3); place(b, whoosh(0.3, 0.08), ev['lean'])
    elif k == 'sob':
        place(b, wind(T, 0.012), 0)
        ev['chip'] = round(vt('s2', 0.3), 3); place(b, ping(0.11), ev['chip'])
        ev['tears'] = round(vt('s2', 2.0), 3)
        ev['sniff'] = round(vt('g3', 2.3), 3); place(b, sniff(0.15), ev['sniff'])
        ev['phones'] = round(end('g3', -1.4), 3)
        for q in range(6): place(b, popk(0.09), ev['phones'] + q * 0.08)
    elif k == 'radio':
        place(b, wind(T, 0.012), 0)
        ev['radio'] = 0.15; place(b, radio(0.14), 0.1)
        ev['split'] = round(vt('e1', -0.35), 3); place(b, whoosh(0.35, 0.1), ev['split']); place(b, radio(0.12), ev['split'] + 0.2)
        ev['reveal'] = round(vt('e2', 0.0), 3)
    elif k == 'recon':
        ev['phone'] = 0.15; place(b, popk(0.12), 0.15)
        ev['walk'] = round(end('g5', 0.0), 3); place(b, steps(end('e3', 0.2) - ev['walk'], 0.3, 0.06), ev['walk'])
        ev['shake'] = round(end('e3', 0.15), 3); place(b, thud(0.12), ev['shake']); place(b, cheer(T - ev['shake'], 0.1), ev['shake'] + 0.1)
        ev['chip'] = round(vt('n2', 0.3), 3); place(b, ping(0.12), ev['chip'])
    elif k == 'reply':
        ev['notif'] = round(vt('c2', -0.25), 3); place(b, notif(0.16), ev['notif'])
        ev['dot'] = round(vt('g6', 0.0), 3); place(b, scratchrec(0.22), ev['dot'] - 0.05)
        ev['alarm'] = round(vt('g7', -0.05), 3); place(b, siren(T - ev['alarm'], 0.06), ev['alarm']); place(b, filt(boom(0.3), 'lowpass', 600), ev['alarm'])
    elif k == 'jets':
        ev['go'] = 0.3; place(b, jet(T - 0.3, 0.16), 0.3)
        ev['chip'] = round(vt('n3', 0.2), 3); place(b, ping(0.12), ev['chip'])
    elif k == 'house':
        place(b, wind(T, 0.012), 0)
        ev['rain'] = 0.2; place(b, rustle(T - 0.2, 0.05), 0.2)
        ev['push'] = round(max(0.05, vt('f1', -1.0)), 3); place(b, steps(0.8, 0.18, 0.06), ev['push'])
        ev['read'] = round(end('f1', 0.05), 3); place(b, rustle(0.4, 0.08), ev['read'])
        ev['hug'] = round(end('w1', 0.35), 3); place(b, thud(0.1), ev['hug'] + 0.25)
        ev['cry'] = round(ev['hug'] + 0.35, 3); place(b, allcry(0.55), ev['cry']); place(b, cheer(T - ev['cry'] - 0.5, 0.08), ev['cry'] + 1.0)
    elif k == 'after':
        place(b, cheer(T, 0.035), 0)
        ev['stat'] = round(vt('n4', 0.1), 3); place(b, ping(0.12), ev['stat'])
        ev['run'] = round(vt('s3', -0.7), 3); place(b, steps(0.8, 0.11, 0.08), ev['run'])
        ev['turn'] = round(vt('g8', -0.1), 3); place(b, whoosh(0.3, 0.12), ev['turn'])
        ev['end'] = round(end('g8', 0.6), 3); place(b, ding(0.15), ev['end'])
    save(b, f'audio/x{si + 1}.wav')
for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], x['ev'])
print('total', round(sum(x['len'] + 0.25 for x in info) + 0.3, 2))
