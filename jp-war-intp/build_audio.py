# [EN] 온 세상이 INTP인데 전쟁이 난다면? (영어 계정 오리지널, 한국판 초안 '새 버전·마감편' 기반)
# 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음) + audio/timing.json
from audiolib import *
SC = [
    [('n1', 0.5), ('e1', 0.5), ('g1', 0.35), ('n2', 0.5)],
    [('g2', 3.4), ('s1', 0.3), ('n3', 1.3), ('x1', 1.0), ('s2', 0.25), ('x2', 0.3)],
    [('g3', 0.8), ('g4', 1.9), ('s3', 0.5), ('x3', 0.4), ('s4', 0.25), ('n4', 0.5)],
    [('cv', 2.4), ('g5', 0.4), ('x4', 2.0), ('s5', 0.4), ('x5', 0.35), ('n5', 0.4)],
    [('g6', 1.3), ('s6', 0.3), ('g7', 0.3), ('s7', 0.25), ('n6', 0.8)],
    [('e2', 0.8), ('g8', 0.3), ('n7', 0.4), ('g9', 1.7), ('e3', 0.9)],
    [('n8', 1.0)],
]
POST = {0: 0.4, 1: 0.5, 2: 0.3, 3: 0.3, 4: 0.4, 5: 0.6, 6: 2.4}
NAR = {'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8'}
SPEED = {'s5': 1.1, 'x4': 1.05, 'cv': 1.0, 'x1': 1.05}
def spd(name): return SPEED.get(name, 1.1 if name[0] == 'n' else 1.12)
NOCOMP = {'s5', 'n8', 'cv'}
MEGA = {'e1', 'g1'}  # 확성기
CUTS = json.load(open('lines/cuts.json'))
TRIM = {}
def raw_line(name, sp):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'lines/{name}.wav', '-af', f'atempo={sp}' if sp != 1 else 'anull', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).copy()
def tempo(x, r):
    out = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'asetrate={int(SR*r)},aresample={SR}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes())
    return np.frombuffer(out, np.float32).copy()
def loadv(name):
    sp = spd(name)
    if name == 'cv':  # '…Convinced.' 병사들 동시에: 두 목소리 + 피치 변형 겹침
        a = raw_line('c1', 1.0); b = raw_line('c2', 1.0); n = max(len(a), len(b)) + SR
        x = np.zeros(n); x[:len(a)] += a; x[:len(b)] += b
        for k, r in enumerate([0.9, 1.08, 0.95, 1.12]):
            y = tempo(a if k % 2 else b, r); o = int((0.02 + 0.015 * k) * SR); x[o:o + len(y)] += y[:n - o] * 0.45
    else:
        x = raw_line(name, sp)
    a = np.where(np.abs(x) > 0.01)[0]
    s0 = max(0, a[0] - 600) if len(a) else 0; TRIM[name] = s0 / SR
    x = x[s0:a[-1] + 2400] if len(a) else x
    if name not in NOCOMP:
        fr = int(0.02 * SR); n = len(x) // fr; lv = np.array([np.abs(x[i*fr:(i+1)*fr]).max() for i in range(n)]); keep = []; i = 0
        while i < n:
            j = i
            while j < n and lv[j] < 0.012: j += 1
            if j - i > 18 and i > 0 and j < n: keep.append((i, i + 8)); keep.append((j - 8, j)); i = j
            elif j > i: keep.append((i, j)); i = j
            else: keep.append((i, i + 1)); i += 1
        x = np.concatenate([x[a*fr:b*fr] for a, b in keep] + [x[n*fr:]])
    fr = int(0.02 * SR); n = len(x) // fr; r = np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr] ** 2)) for i in range(n)])
    act = r[r > 0.01]; tgt = 10 ** (-20 / 20)
    if len(act): x = x * min(6.0, tgt / np.sqrt(np.mean(act ** 2)))
    if name in MEGA: x = filt(x, 'bandpass', [350, 3800], 2) * 1.6; x = np.tanh(x * 1.4) * 0.8
    if np.abs(x).max() > 0.97: x = x / np.abs(x).max() * 0.97
    return x
def onset(x, t, w=0.25):
    fr = int(0.01 * SR); i0 = max(0, int((t - w) * 100))
    for i in range(i0, min(len(x) // fr, int((t + w) * 100))):
        if np.sqrt(np.mean(x[i*fr:(i+1)*fr] ** 2)) > 0.03: return i / 100
    return t
# Scribe 단어 시작(원본 초): s5 Visibility·Speed·Human / n8 Zero·The peace
WORDS = {'s5': [11.68, 12.48, 13.28, 15.28], 'n8': [45.92, 46.75]}
OFFS = {}
info = []
for si, lines in enumerate(SC):
    t = 0; starts = {}; xs = []; envs = {}
    for name, gap in lines:
        x = loadv(name)
        if name in WORDS: OFFS[name] = [round(onset(x, (w - CUTS[name][0]) / spd(name) - TRIM[name]), 3) for w in WORDS[name]]
        t += gap; starts[name] = [round(t, 3), round(len(x) / SR, 3)]; xs.append((x, t)); t += len(x) / SR
        fr = SR // 30; n = len(x) // fr; r = np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr] ** 2)) for i in range(n)])
        ref = np.percentile(r, 90) + 1e-6; e = np.clip((r / ref - 0.12) / 0.88, 0, 1); e = np.convolve(e, [0.25, 0.5, 0.25], 'same')
        envs[name] = [round(float(v), 2) for v in e]
    T = t + POST.get(si, 0)
    v = np.zeros(int(T * SR) + 1)
    for x, st in xs: place(v, x, st)
    save(v, f'audio/v{si + 1}.wav'); info.append({'len': round(T, 3), 'lines': starts, 'env': envs})

# ---------- 효과음 ----------
def roar(dur, vol=0.12):  # 군중 함성
    n = filt(brown(dur + 1), 'bandpass', [250, 1800], 2)[:int(dur * SR)]; t = np.arange(len(n)) / SR
    return n / (np.abs(n).max() + 1e-9) * vol * np.minimum(1, t / 0.3) * np.clip((dur - t) / 0.6, 0, 1)
def shovel(vol=0.12): return filt(noise(0.12), 'bandpass', [400, 3000], 2) * env(int(0.12 * SR), 0.002, 0.04) * vol
def tick(vol=0.1): return filt(noise(0.015), 'highpass', 3000) * env(int(0.015 * SR), 0.0002, 0.003) * vol
def typing(dur, vol=0.06):
    out = np.zeros(int(dur * SR) + 1); t = 0
    while t < dur - 0.05: place(out, tap(1.0), t); t += 0.06 + rs.random() * 0.07
    return out * vol
def applause(dur, vol=0.1):
    out = np.zeros(int(dur * SR) + 1)
    for k in range(int(dur * 40)): place(out, clap(0.3 + rs.random() * 0.3), rs.random() * (dur - 0.1))
    out = out[:int(dur * SR)]
    t = np.arange(len(out)) / SR; return out * vol * np.clip((dur - t) / 0.5, 0, 1)
def crickets(dur, vol=0.04):
    out = np.zeros(int(dur * SR) + 1); tt = 0.1
    while tt < dur - 0.5:
        for k in range(3): place(out, sine(4300, 4500, 0.05, 0.02) * vol, tt + k * 0.07)
        tt += 0.8 + rs.random() * 0.5
    return out
LEAD = 0.25
def sfx(si, ev):
    T = info[si]['len'] + 0.7 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; ve = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR)); N = len(b); tt = np.arange(N) / SR
    if si == 0:
        b += wind(T, 0.03)
        place(b, boom(0.35), 0.05)
        for k in range(int(ve('g1') / 0.75)): place(b, drum(0.22 if k % 4 == 0 else 0.13), 0.1 + k * 0.75)
        ev['cheer'] = round(vt('n2', -0.2), 3); place(b, roar(3.0, 0.1), ev['cheer'])
        for k in range(3): place(b, filt(gunshot(0.12), 'lowpass', 2500), ev['cheer'] + 0.3 + k * 0.7)
        ev['chip'] = round(vt('n2', 0.6), 3); place(b, ping(0.1), ev['chip'])
    elif si == 1:
        for k, nm in enumerate(['f1', 'f2', 'f3']): ev[nm] = round(0.25 + k * 1.1, 3); place(b, whoosh(0.35, 0.08), ev[nm] - 0.1); place(b, ping(0.08, 1320), ev[nm])
        ev['door'] = round(vt('g2', -0.6), 3); place(b, thud(0.2), ev['door'])
        ev['clock'] = round(ve('s1', 0.6), 3); place(b, dingdong(0.25), ev['clock'])
        ev['rush'] = round(ev['clock'] + 0.9, 3); ev['dawn'] = round(ve('n3', 0.5), 3)
        t = ev['rush']
        while t < ev['dawn'] - 0.2: place(b, shovel(0.11), t); place(b, tick(0.08), t + 0.12); t += 0.24
        ev['chip'] = round(vt('n3', 0.3), 3); place(b, ping(0.1), ev['chip'])
        place(b, chirp(0.05), ev['dawn'] + 0.3); place(b, chirp(0.04), ev['dawn'] + 1.6)
        b += wind(T, 0.015) * (tt > ev['dawn'])
        ev['nod'] = round(vt('x2', 0.1), 3)
    elif si == 2:
        ev['sword'] = round(vt('g3', -0.5), 3); place(b, ting(0.22), ev['sword'])
        ev['silence'] = round(ve('g3', 0.05), 3)
        b += wind(T, 0.035) * np.clip((ev['silence'] - tt) / 0.05, 0, 1)
        ev['cross'] = round(vt('s3', -0.4), 3); place(b, tap(0.15), ev['cross'])
        ev['chip'] = round(vt('n4', -0.1), 3); place(b, ping(0.1), ev['chip'])
        b += wind(T, 0.02) * (tt > ev['chip'])
    elif si == 3:
        ev['type'] = 0.2; place(b, typing(2.3, 0.07), 0.2)
        ev['chip0'] = 0.4; place(b, ping(0.08), 0.4)
        ev['slide'] = round(vt('cv', -1.0), 3); place(b, click(0.2), ev['slide'])
        ev['run'] = round(ve('g5', 0.1), 3); place(b, steps(1.3, 0.09, 0.16), ev['run']); place(b, roar(1.4, 0.1), ev['run'])
        ev['crash'] = round(ve('g5', 1.4), 3); place(b, thud(0.6), ev['crash']); place(b, stamp(0.35), ev['crash']); place(b, whoosh(0.6, 0.12), ev['crash'] + 0.05)
        ev['chip'] = round(ev['crash'] + 0.5, 3); place(b, ping(0.1), ev['chip'])
        ev['rc'] = [round(vt('s5', OFFS['s5'][i]), 3) for i in (0, 1, 3)]
        for k, x in enumerate(ev['rc']): place(b, blip(990 + k * 220, 0.12), x)
        ev['wow'] = round(vt('x5', 0.1), 3); place(b, sparkle(0.12), ev['wow'])
        b += wind(T, 0.02) * (tt > ev['run'])
    elif si == 4:
        place(b, applause(vt('g6', 0.5), 0.12), 0.0)
        ev['medal'] = round(vt('g6', 0.3), 3); place(b, stick(0.3), ev['medal'])
        ev['pat'] = round(vt('g7', 0.3), 3); place(b, tap(0.2), ev['pat']); place(b, tap(0.2), ev['pat'] + 0.3)
        ev['freeze'] = round(ve('s7', -0.1), 3); place(b, scratch(0.2), ev['freeze'])
        ev['chip'] = round(vt('n6', 0.2), 3); place(b, ping(0.1), ev['chip'])
        ev['enemy'] = round(vt('n6', L['n6'][1] * 0.55), 3); place(b, whoosh(0.4, 0.1), ev['enemy'] - 0.1)
    elif si == 5:
        ev['shake'] = round(ve('g8', -0.6), 3); place(b, tap(0.15), ev['shake'])
        ev['files'] = [round(vt('n7', 0.3 + k * 0.62), 3) for k in range(6)]
        for x in ev['files']: place(b, ting(0.16), x)
        ev['clock'] = round(ve('n7', 0.6), 3); place(b, tick(0.15), ev['clock']); place(b, tick(0.15), ev['clock'] + 0.5)
        ev['type'] = round(vt('g9', -0.2), 3); place(b, typing(L['g9'][1] + 0.2, 0.07), ev['type'])
        ev['send'] = round(ve('g9', 0.15), 3); place(b, whoosh(0.4, 0.12), ev['send'])
        ev['mail'] = round(vt('e3', -0.35), 3); place(b, ding(0.2), ev['mail'])
        ev['esend'] = round(ve('e3', 0.15), 3); place(b, whoosh(0.4, 0.1), ev['esend'])
    elif si == 6:
        b += crickets(T, 0.04)[:N]
        ev['mon'] = round(vt('n8', OFFS['n8'][1] - 0.4), 3); place(b, whoosh(0.4, 0.1), ev['mon'])
        ev['end'] = round(ve('n8', 0.5), 3); place(b, ding(0.18), ev['end'])
    save(b, f'audio/x{si + 1}.wav')
for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
info[3]['offs'] = {'s5': OFFS['s5']}; info[6]['offs'] = {'n8': OFFS['n8']}
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], x['ev'])
print('total', round(sum(x['len'] + 0.7 for x in info) + 0.3, 2))
