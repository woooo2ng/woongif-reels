# INFP 좀비편 — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav) + timing.json
exec(open('sfxlib.py').read())

def rd(path, af):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', path, '-af', af, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).copy()
def trim(x, thr=0.004):  # 앞 0.025초 · 뒤 0.15초 여유 (말꼬리 보존)
    a = np.where(np.abs(x) > thr)[0]
    return x[max(0, a[0] - int(0.025 * SR)):a[-1] + int(0.15 * SR)] if len(a) else x
TEMPO = {'n': 1.05, 'h': 1.05, 'y': 1.05, 'k': 1.0}
def load(name):
    if name[0] == 'z':
        x = rd(f'lines/{name}.wav', 'atempo=1.1,asetrate=39000,aresample=48000,aecho=0.6:0.5:35:0.25')
        x = np.tanh(x * 2.2) * 0.55; x = trim(x, 0.01)
        cap = int({'z1': 1.25, 'z2': 1.05, 'z3': 0.8}[name] * SR)
        if len(x) > cap: x = x[:cap].copy(); x[-int(0.15 * SR):] *= np.linspace(1, 0, int(0.15 * SR))
        return x
    t = 1.0 if name == 'n1' or name[0] == 's' else TEMPO[name[0]]
    x = trim(rd(f'lines/{name}.wav', f'atempo={t}'))
    if name[0] != 's':  # 대사별 활성 RMS -18dBFS
        a = x[np.abs(x) > 0.01]; g = 0.126 / (np.sqrt(np.mean(a ** 2)) + 1e-9)
        x = np.tanh(x * g * 0.9) / 0.9 * 1.0
    if name[0] == 'k': return megaphone(trim(x))
    return x

# ---------- 추가 효과음 ----------
def clack(vol=0.3):  # 이 딱딱
    x = np.zeros(int(0.35 * SR))
    for k in (0, 0.12, 0.22): place(x, filt(noise(0.02), 'bandpass', [1800, 6000], 2) * env(int(0.02 * SR), 0.0002, 0.004), k)
    return x * vol * 3
def rattle(vol=0.25):  # 의자 덜컹
    x = np.zeros(int(0.4 * SR))
    for k in (0, 0.09, 0.2): place(x, thud(0.5) * 0.6 + np.pad(filt(noise(0.05), 'bandpass', [300, 2000], 2) * env(int(0.05 * SR), 0.0005, 0.01), (0, int(0.35 * SR))), k)
    return x * vol
def hop(vol=0.35):  # 의자째 콩
    return (thud(0.6) + np.pad(filt(noise(0.04), 'bandpass', [400, 2500], 2) * env(int(0.04 * SR), 0.0005, 0.01), (0, int(0.36 * SR)))[:int(0.4 * SR)]) * vol
def drag(dur=0.7, vol=0.15):  # 질질 끄는 소리
    n = int(dur * SR); t = np.arange(n) / SR
    x = filt(noise(dur), 'bandpass', [250, 1800], 2) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t)) * np.sin(np.pi * t / dur)
    return x / (np.abs(x).max() + 1e-9) * vol
def bubpop(vol=0.12): return sine(900, 1500, 0.07, 0.03, 0.001) * vol
def sniffs(vol=0.12):
    x = np.zeros(int(0.6 * SR))
    for k in (0, 0.18, 0.34): place(x, filt(noise(0.1), 'bandpass', [600, 3000], 2) * env(int(0.1 * SR), 0.02, 0.05), k)
    return x * vol * 4
def crunch(vol=0.4):
    return (np.pad(thud(0.8), (0, 0)) [:int(0.3 * SR)] + np.pad(filt(noise(0.12), 'bandpass', [800, 5000], 2) * env(int(0.12 * SR), 0.001, 0.03), (0, int(0.18 * SR)))[:int(0.3 * SR)]) * vol
def ring(dur, vol=0.05):
    t = np.arange(int(dur * SR)) / SR
    return np.sin(2 * np.pi * 2400 * t) * vol * np.minimum(1, t / 0.05) * np.minimum(1, (dur - t) / 0.2)
def slowswoosh(dur=1.0, vol=0.25):
    n = int(dur * SR); t = np.arange(n) / SR
    x = filt(noise(dur), 'bandpass', [150, 1200], 2) * np.sin(np.pi * t / dur) ** 2
    return x / (np.abs(x).max() + 1e-9) * vol
def scream(name, vol=0.55):
    return trim(rd(f'lines/{name}.wav', 'anull')) * vol

SC = [
    [('n1', 0.1), ('h1', 0.2), ('h2', 1.35), ('h3', 2.3), ('n2', 0.15), ('z1', 0.1)],
    [('y1', 3.4), ('y2', 0.6), ('n3', 0.15)],
    [('y3', 0.6), ('z1', 0.1), ('z2', 0.3), ('y4', 0.25), ('y5', 2.0), ('n4', 0.2)],
    [('h4', 0.7), ('z3', 0.15), ('n5', 0.25)],
    [('k1', 0.6), ('h5', 1.5), ('z3', 0.2), ('n6', 0.3)],
]
POST = {0: 0.6, 1: 0.3, 2: 0.3, 3: 0.4, 4: 1.5}
info = []
for si, lines in enumerate(SC):
    t = 0; starts = {}; xs = []
    for name, gap in lines:
        x = load(name)
        t += gap; starts[name] = [round(t, 3), round(len(x) / SR, 3)]; xs.append((x, t, name)); t += len(x) / SR
    T = t + POST.get(si, 0)
    v = np.zeros(int(T * SR) + 1)
    for x, st, name in xs: place(v, x * (0.8 if name[0] == 'z' else 1.0), st)
    save(v, f'audio/v{si + 1}.wav')
    info.append({'len': round(T, 3), 'lines': starts})

LEAD = 0.25
def sfx(si, ev):
    T = info[si]['len'] + 0.7 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda name, k=0: LEAD + L[name][0] + k
    ve = lambda name, k=0: LEAD + L[name][0] + L[name][1] + k
    b = np.zeros(int(T * SR)); N = len(b); tt = np.arange(N) / SR
    if si == 0:
        D = {'grab': 0.15, 'grab2': 1.55, 'lunge': 2.3, 'swing': ve('h1', -0.05), 'freeze': vt('h2', -0.2), 'f1': ve('h2', 0.1), 'back': vt('h3', -0.15),
             'drop': ve('h3', 0.05), 'chip': vt('n2', 1.6), 'charge': vt('z1', -0.05), 'flee': ve('z1', 0.05)}
        D['f2'] = D['f1'] + (D['back'] - D['f1']) / 3; D['f3'] = D['f1'] + 2 * (D['back'] - D['f1']) / 3
        ev.update({k: round(x, 3) for k, x in D.items()})
        cut = np.clip((D['freeze'] - tt) / 0.04, 0, 1); res = np.clip((tt - D['back']) / 0.05, 0, 1)
        live = np.maximum(cut, res)
        b += (drone(T, 0.12, 49) + siren(T, 0.07) + scrape(T, 0.035) + shuffle(T, 0.14, 16)) * live
        b += murmur(T, 0.1) * cut
        h2, times = hb_track(T, 0.25, D['freeze'], 130, 175, 0.42); b += h2; ev['beats'] = times
        place(b, crunch(0.45), D['grab']); place(b, scream('s2', 0.5), D['grab'] + 0.05)
        place(b, crunch(0.4), D['grab2']); place(b, scream('s1', 0.4), D['grab2'] + 0.05)
        place(b, scream('s3', 0.3), 0.9)
        for i in range(6): place(b, step(0.2), D['lunge'] + i * 0.18)
        place(b, slowswoosh(D['freeze'] - D['swing'], 0.3), D['swing'])
        place(b, thud(0.3), D['freeze'])
        for k in ('f1', 'f2', 'f3'): place(b, page(0.14), D[k])
        place(b, whoosh(0.3, 0.15), D['back'])
        for i in range(6): place(b, thud(0.32) * (1 - i * 0.08), D['drop'] + i * 0.13)
        place(b, ding(0.2), D['chip'])
        for i in range(10): place(b, step(0.14), D['flee'] + i * 0.13)
        place(b, whoosh(0.5, 0.2), D['flee']); place(b, scream('s2', 0.3), D['flee'] + 0.1)
    elif si == 1:
        D = {'burst': 0.15, 'b1': 0.6, 'b2': 1.0, 's1': 1.3, 'c1': 2.05, 's2': 2.3, 'c2': 2.55, 's3': 2.75, 'c3': 2.95, 'alone': vt('y1', -0.15), 'chip': vt('y1', -0.05),
             'night': ve('y1', 0.25), 'type': vt('y2', 0.1)}
        ev.update({k: round(x, 3) for k, x in D.items()})
        cut = np.clip((D['alone'] - tt) / 0.05, 0, 1)
        b += (drone(T, 0.12, 47) + murmur(T, 0.1)) * cut
        h2, times = hb_track(T, 0.35, D['alone'], 120, 185, 0.45); b += h2; ev['beats'] = times
        place(b, bang(0.7), D['burst'])
        place(b, scream('s3', 0.45), 0.35); place(b, crunch(0.5), D['b1'])
        place(b, scream('s2', 0.45), D['b2'] - 0.1); place(b, crunch(0.5), D['b2'])
        place(b, sniffs(0.14), D['s1'] + 0.1); place(b, sniffs(0.1), D['s1'] + 0.5)
        for k, sc_ in (('c1', 's1'), ('c2', 's2'), ('c3', 's1')): place(b, crunch(0.45), D[k]); place(b, scream(sc_, 0.35), D[k] + 0.02)
        place(b, sniffs(0.1), D['s2']); place(b, sniffs(0.1), D['s3'])
        b += crickets(T, 0.03) * np.clip((tt - D['alone']) / 0.1, 0, 1) * np.clip((D['night'] - tt) / 0.1, 0, 1)
        place(b, ding(0.18), D['chip'])
        b += typing(T, 0.045, 7) * np.clip((tt - D['type']) / 0.05, 0, 1) * np.clip((D['type'] + 1.6 - tt) / 0.05, 0, 1)
        b += crickets(T, 0.02) * np.clip((tt - D['night']) / 0.2, 0, 1)
    elif si == 2:
        D = {'chip': 0.25, 'snap': vt('z1', -0.05), 'tired': vt('z2', -0.05), 'eyes': ve('y4', 0.05), 'mont': ve('y4', 0.3), 'dawn': vt('n4', -0.2)}
        mont = D['mont']; mend = vt('y5', -0.1)
        hops = []; t = mont + 0.1
        while t < mend - 0.5: hops.append(round(t, 3)); t += 0.28
        D['chip2'] = mont + 0.9
        ev.update({k: round(x, 3) for k, x in D.items()}); ev['hops'] = hops
        for k in np.arange(0.1, D['snap'] - 0.1, 0.45): place(b, rattle(0.3), k)
        place(b, ding(0.18), D['chip'])
        place(b, rattle(0.4), D['snap'] - 0.1); place(b, clack(0.35), D['snap'] + 0.05)
        place(b, creak(0.08), D['tired'])
        place(b, sparkle(0.12), D['eyes'])
        b += murmur(T, 0.0)
        for i, h in enumerate(hops):
            if i % 4 == 3: place(b, drag(0.5, 0.14), h)
            else: place(b, hop(0.3), h)
        for i in range(10): place(b, bubpop(0.1), mont + 0.05 + i * (mend - mont - 0.2) / 10)
        place(b, ding(0.18), D['chip2'])
        b += birds(T, 0.04) * np.clip((tt - D['dawn']) / 0.4, 0, 1)
    elif si == 3:
        D = {'w1': 0.15, 'w2': 0.45, 'w3': 0.75, 'queue': vt('n5', 1.45), 'chip': vt('n5', 2.0)}
        ev.update({k: round(x, 3) for k, x in D.items()})
        for k in ('w1', 'w2', 'w3'): place(b, bubpop(0.14), D[k])
        for i in range(8): place(b, bubpop(0.1), 0.3 + i * 0.3)
        b += murmur(T, 0.05) * np.clip((tt - D['queue']) / 0.2, 0, 1)
        t = D['queue']
        while t < T - 0.3: place(b, rattle(0.12), t); t += 0.7
        place(b, ding(0.2), D['chip'])
    elif si == 4:
        D = {'card': 0.0, 'park': 0.6, 'bench': ve('k1', 0.5), 'offer': vt('h5', -0.95), 'stick': vt('h5', -0.3), 'chip': vt('n6', 2.2), 'end': ve('n6', 0.4)}
        ev.update({k: round(x, 3) for k, x in D.items()})
        b += birds(T, 0.05) * np.clip((tt - D['park']) / 0.3, 0, 1)
        b += wind(T, 0.02)
        place(b, page(0.12), D['offer']); place(b, creak(0.05), D['offer'] + 0.2); place(b, bubpop(0.15), D['stick'])
        place(b, ding(0.2), D['chip']); place(b, ding(0.24), D['end'])
    save(b, f'audio/x{si + 1}.wav')

for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], {k: v for k, v in x['ev'].items() if k not in ('beats', 'hops')})
print('total', round(sum(x['len'] + 0.7 for x in info) + 0.3, 2))
for si, lines in enumerate(SC):
    for name, _ in lines:
        x = load(name); w = int(0.03 * SR)
        for side, seg in (('앞', x[:w]), ('뒤', x[-w:])):
            db = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)
            if db > -38: print('잘림 의심', name, side, round(db, 1))
