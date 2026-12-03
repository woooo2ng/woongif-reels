# [EN] What if INTJ Nation and INTP Nation went to war? (영어 계정 오리지널, woong.if.en #15)
# 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC = [
    [('n1', 0.3), ('g1', 0.5), ('p1', 0.45), ('g2', 0.35), ('p2', 0.35), ('n2', 0.6)],
    [('g3', 0.4), ('s1', 0.6), ('g4', 0.3), ('s2', 0.35), ('n3', 0.8)],
    [('n4', 0.4), ('f1', 0.6), ('n5', 2.2), ('g5', 0.8), ('g6', 0.45), ('g7', 0.7), ('n6', 0.6)],
    [('p3', 0.9), ('g8', 0.4), ('n7', 0.7), ('s3', 0.9), ('f2', 0.3)],
    [('g9', 0.9), ('p4', 0.45), ('n8', 0.9)],
]
POST = {0: 0.6, 1: 0.9, 2: 1.0, 3: 1.0, 4: 2.8}
SPEED = {'n1': 1.0, 'n8': 1.0, 'g7': 1.0, 'g8': 1.0, 's3': 1.0, 'f2': 1.0, 'f1': 1.0, 'p2': 1.0, 'p4': 1.0}
def spd(name): return SPEED.get(name, 1.07 if name[0] == 'n' else 1.08)
NOCOMP = {'n8', 'p2'}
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
    if name in ('s1', 's2'): x = radio(x); x = norm(x, -19)
    if name == 'g1': x = megaphone_fx(x); x = norm(x, -18)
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

LEAD = 0.25
def ticks(dur, rate, vol=0.05):
    out = np.zeros(int(dur * SR) + 1); t = 0
    while t < dur - 0.05: place(out, sine(3000, 3000, 0.02, 0.01) * vol, t); t += rate
    return out
def crackle(dur, vol=0.05):
    out = np.zeros(int(dur * SR) + 1); t = 0
    while t < dur - 0.1:
        c = filt(noise(0.02), 'highpass', 1500) * env(int(0.02 * SR), 0.0005, 0.006); place(out, c * vol * (0.4 + rs.random()), t); t += 0.05 + rs.random() * 0.25
    return out + filt(brown(dur + 1), 'lowpass', 300)[:len(out)] * vol * 0.15
def clank(vol=0.12):
    a = sine(1900, 1850, 0.25, 0.08, 0.0005) + sine(2870, 2800, 0.25, 0.06, 0.0005) * 0.6
    return a * vol
def sfx(si, ev):
    T = info[si]['len'] + 0.7 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; ve = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR)); N = len(b); tt = np.arange(N) / SR
    if si == 0:
        b += wind(T, 0.025)
        ev['ta'] = round(ve('n1', 0.15), 3)
        mar = np.zeros(N); place(mar, steps(ev['ta'], 0.5, 0.1), 0.05)
        for k in range(int(ev['ta'] / 1.0)): place(mar, drum(0.14), 0.05 + k * 1.0)
        b += mar
        place(b, screech(0.05), vt('g1', -0.45))
        ev['qhand'] = round(vt('p1', -0.3), 3); place(b, ping(0.08, 1320), ev['qhand'])
        ev['huh'] = round(vt('g2', 0.0), 3)
        ev['sit'] = round(vt('n2', -0.25), 3); place(b, whoosh(0.4, 0.08), ev['sit'] - 0.1)
        ev['shots'] = round(vt('n2', L['n2'][1] * 0.25), 3); place(b, ping(0.1), ev['shots'])
        ev['timer'] = round(vt('n2', L['n2'][1] * 0.5), 3); place(b, ping(0.1, 1320), ev['timer'])
        b += ticks(T, 0.07, 0.035)[:N] * ((tt >= ev['timer']) & (tt < ev['timer'] + 1.6))
    elif si == 1:
        b += filt(brown(T + 1), 'lowpass', 300)[:N] * 0.012
        ev['c312'] = round(vt('g3', L['g3'][1] * 0.6), 3); place(b, ping(0.1), ev['c312'])
        ev['scout'] = round(vt('s1', -0.45), 3)
        for x in (vt('s1', -0.1), vt('s2', -0.1)): place(b, filt(noise(0.06), 'bandpass', [1500, 4000], 2) * env(int(0.06 * SR), 0.002, 0.02) * 0.05, x)
        ev['tankp'] = round(vt('s1', L['s1'][1] * 0.45), 3)
        for k in range(3): place(b, clank(0.08), ev['tankp'] + 0.1 + k * 0.45)
        ev['gen2'] = round(vt('g4', -0.15), 3)
        ev['works'] = round(vt('s2', -0.15), 3); place(b, sparkle(0.07), vt('s2', L['s2'][1] * 0.6))
        ev['others'] = round(vt('n3', -0.2), 3)
        ev['board'] = round(vt('n3', L['n3'][1] * 0.55), 3); place(b, ping(0.1, 1320), ev['board'] + 0.3)
    elif si == 2:
        b += wind(T, 0.015)
        ev['env'] = 0.2; place(b, whoosh(0.3, 0.08), 0.15); place(b, ping(0.1), 0.5)
        ev['hammock'] = round(vt('f1', -0.4), 3)
        ev['ff'] = round(ve('f1', 0.35), 3); ev['desk'] = round(vt('n5', -0.6), 3)
        b += ticks(T, 0.06, 0.04)[:N] * ((tt >= ev['ff']) & (tt < ev['desk']))
        b += scribble(T, 0.07)[:N] * ((tt >= ev['desk']) & (tt < vt('n5', L['n5'][1] * 0.72)))
        b += np.pad(heartbeat(T, 120, 0.25),(0,N))[:N] * ((tt >= ev['desk']) & (tt < vt('n5', L['n5'][1] * 0.72)))
        ev['slam'] = round(vt('n5', L['n5'][1] * 0.72), 3); place(b, thud(0.4), ev['slam']); place(b, ding(0.15), ev['slam'] + 0.05)
        ev['stack'] = round(vt('g5', -0.5), 3); place(b, thud(0.35), ev['stack'])
        ev['p3'] = round(vt('g6', -0.1), 3); place(b, filt(whoosh(0.2, 1), 'highpass', 1800) * 0.1, ev['p3'])
        ev['flaw'] = round(vt('g6', L['g6'][1] * 0.55), 3); place(b, ping(0.1, 1320), ev['flaw'])
        ev['right'] = round(vt('g7', -0.2), 3)
        ev['annoy'] = round(vt('n6', L['n6'][1] * 0.6), 3); place(b, ping(0.1), ev['annoy'])
    elif si == 3:
        b += np.pad(crickets(T, 0.03),(0,N))[:N] + np.pad(crackle(T, 0.06),(0,N))[:N]
        ev['hour'] = 0.4; place(b, ping(0.08), 0.4)
        b += scribble(T, 0.05)[:N] * ((tt >= vt('p3', 0)) & (tt < ve('p3', 0.2)))
        ev['two'] = round(vt('n7', -0.2), 3)
        ev['sol'] = round(vt('s3', -0.5), 3)
        for k in range(4): place(b, snore(0.03) if 'snore' in globals() else np.zeros(10), ev['sol'] + k * 1.6)
    elif si == 4:
        b += wind(T, 0.02)
        for k in range(5): place(b, chirp(0.05), 0.4 + k * 2.3)
        ev['yr'] = 0.25; place(b, ping(0.1), 0.25)
        ev['zero'] = round(ve('p4', 0.05), 3); place(b, ping(0.1, 1320), ev['zero'])
        ev['wide'] = round(vt('n8', -0.3), 3)
        ev['end'] = round(vt('n8', L['n8'][1] * 0.55), 3); place(b, sparkle(0.07), ev['end'])
        ev['sub'] = round(ve('n8', 0.3), 3)
    save(b, f'audio/x{si + 1}.wav')
def snore(vol=0.04):
    x = filt(noise(0.9), 'bandpass', [300, 1200], 2) * np.sin(np.linspace(0, np.pi, int(0.9 * SR))) ** 2
    return x * vol
def crickets(dur, vol=0.04):
    out = np.zeros(int(dur * SR) + 1); tt = 0.1
    while tt < dur - 0.5:
        for k in range(3): place(out, sine(4300, 4500, 0.05, 0.02) * vol, tt + k * 0.07)
        tt += 0.8 + rs.random() * 0.5
    return out
for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], {k: v for k, v in x['ev'].items() if k != 'booms'})
print('total', round(sum(x['len'] + 0.7 for x in info) + 0.3, 2))
