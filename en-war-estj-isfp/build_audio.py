# [EN] ESTJ 나라 vs ISFP 나라 전쟁편 영어판 — 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음 · 초반은 전쟁 효과음) + audio/timing.json
from audiolib import *
# (대사, 앞 간격)
SC = [
    [('n1', 0.9), ('g1', 0.25), ('g2', 0.2), ('g3', 2.3), ('s1', 0.2)],
    [('g4', 2.6), ('k1', 0.35), ('n2', 0.9)],
    [('g5', 0.3), ('s2', 1.6), ('f1', 1.8), ('n3', 1.1)],
    [('g6', 1.3), ('f2', 0.2), ('g7', 0.25), ('f3', 0.25), ('f4', 0.3), ('g12', 0.3), ('n4', 0.6)],
    [('p1', 1.2), ('g11', 2.9), ('r1', 0.2), ('n6', 0.4)],
    [('g9', 2.0), ('n5', 2.1), ('g10', 0.8), ('k4', 1.1)],
]
POST = {0: 0.35, 1: 0.4, 2: 0.3, 3: 0.3, 4: 0.5, 5: 2.3}
NAR = {'n1', 'n2', 'n3', 'n4', 'n5', 'n6'}
SPEED = {'g2': 1.0, 'k1': 1.0, 'k4': 1.0, 'f1': 1.04, 'r1': 1.04}
def spd(name): return SPEED.get(name, 1.06 if name in NAR else 1.08)
NOCOMP = {'g2', 'n5'}  # 카운트다운·통계 내레이션은 쉼을 줄이지 않음(화면 타이밍을 단어 위치로 맞춤)
CUTS = json.load(open('lines/cuts.json'))
TRIM = {}
def loadv(name):
    sp = spd(name)
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', f'lines/{name}.wav', '-af', f'atempo={sp}' if sp != 1 else 'anull', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy()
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
    # 대사별 음량 맞춤: 활성 구간 RMS를 -20dBFS로(속삭임은 -23)
    fr = int(0.02 * SR); n = len(x) // fr; r = np.array([np.sqrt(np.mean(x[i*fr:(i+1)*fr] ** 2)) for i in range(n)])
    act = r[r > 0.01]; tgt = 10 ** ((-23 if name == 'k1' else -20) / 20)
    if len(act): x = x * min(4.0, tgt / np.sqrt(np.mean(act ** 2)))
    if np.abs(x).max() > 0.97: x = x / np.abs(x).max() * 0.97
    if name == 'k1': x = filt(x, 'highpass', 160) * 1.1  # 속마음
    return x
def onset(x, t, w=0.25):  # t(초) 근처에서 소리가 시작되는 지점
    fr = int(0.01 * SR); i0 = max(0, int((t - w) * 100))
    for i in range(i0, min(len(x) // fr, int((t + w) * 100))):
        if np.sqrt(np.mean(x[i*fr:(i+1)*fr] ** 2)) > 0.03: return i / 100
    return t
WORDS = {'g2': [4.32, 5.28, 6.24, 6.92], 'n5': [26.56, 29.28]}  # Scribe 단어 시작(원본 초): 셋·둘·하나·CHARGE / And these days · has a brand-new slot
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

# ---------- 이 편 전용 소리 ----------
def snare(vol=0.2):
    n = filt(noise(0.16), 'bandpass', [1200, 6000], 2) * env(int(0.16 * SR), 0.0005, 0.04)
    return (n + sine(220, 180, 0.16, 0.03, 0.001) * 0.4) * vol
def kick(vol=0.3): return sine(110, 45, 0.3, 0.09, 0.001) * vol
def brass(freqs, dur, vol=0.08):
    x = sum(sum(sine(f * h, f * h, dur, None, 0.03) / h for h in (1, 2, 3, 4)) for f in freqs)
    t = np.arange(len(x)) / SR; e = np.minimum(1, t / 0.03) * np.exp(-t / (dur * 0.8))
    return filt(x * e, 'lowpass', 2600) / (np.abs(x).max() + 1e-9) * vol
def march(dur, vol=1.0, bpm=118):  # ESTJ 행진곡: 스네어 + 금관 (직접 만든 짧은 팡파르)
    out = np.zeros(int(dur * SR) + SR); b = 60 / bpm
    pat = [1, 0, 0.5, 0.5, 1, 0, 0.7, 0]
    chords = [(196, 246.9, 293.7), (196, 246.9, 293.7), (220, 277.2, 329.6), (246.9, 293.7, 392)]
    i = 0; t = 0
    while t < dur:
        p = pat[i % 8]
        if p: place(out, snare(0.13 * p), t)
        if i % 4 == 0: place(out, kick(0.25), t)
        if i % 8 == 0: place(out, brass(chords[(i // 8) % 4], b * 1.6, 0.11), t)
        i += 1; t += b / 2
    return out[:int(dur * SR)] * vol
def tick(vol=0.12): return filt(noise(0.015), 'highpass', 3000) * env(int(0.015 * SR), 0.0002, 0.003) * vol + sine(3000, 3000, 0.015, 0.004) * vol * 0.5
def beep(f=880, vol=0.12, d=0.12): return sine(f, f, d, 0.06, 0.002) * vol
def notif(vol=0.14):  # 메시지 도착 2음
    a = sine(1046, 1046, 0.1, 0.06); b = sine(1568, 1568, 0.16, 0.08)
    x = np.zeros(int(0.3 * SR)); x[:len(a)] += a; o = int(0.09 * SR); x[o:o + len(b)] += b; return x * vol
def scratchrec(vol=0.3):
    x = sine(900, 150, 0.35, None, 0.002) * 0.5 + filt(noise(0.35), 'bandpass', [500, 3500], 2) * 0.6
    return x * env(len(x), 0.003, 0.12) * vol
def musicbox(dur, vol=0.07, notes=None, step=0.36):  # ISFP 오르골 (직접 만든 멜로디)
    notes = notes or [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 83, 79, 76, 74]
    out = np.zeros(int(dur * SR) + SR); t = 0; i = 0
    while t < dur:
        f = 440 * 2 ** ((notes[i % len(notes)] - 69) / 12)
        s = sine(f, f, 1.2, 0.35, 0.002); s[:int(1.0*SR)] += sine(f * 2, f * 2, 1.0, 0.18) * 0.35; s[:int(0.6*SR)] += sine(f * 3.01, f * 3.01, 0.6, 0.08) * 0.15
        place(out, s, t); i += 1; t += step
    return filt(out[:int(dur * SR)], 'lowpass', 5000) * vol
def labeler(vol=0.16):  # 라벨기 '탁-지익'
    a = filt(noise(0.03), 'bandpass', [1500, 5000], 2) * env(int(0.03 * SR), 0.0003, 0.006)
    b = filt(noise(0.18), 'bandpass', [3000, 8000], 2) * env(int(0.18 * SR), 0.01, 0.08) * 0.4
    x = np.zeros(int(0.25 * SR)); x[:len(a)] += a; o = int(0.04 * SR); x[o:o + len(b)] += b; return x * vol
def clink(vol=0.14):
    x = sine(2600, 2580, 0.5, 0.14, 0.0005); x[:int(0.35*SR)] += sine(4100, 4080, 0.35, 0.09, 0.0005) * 0.5; return x * vol
def hum(dur, vol=0.025): return filt(sine(120, 120, dur, None, 0.2) + sine(240, 240, dur, None, 0.2) * 0.4, 'lowpass', 600) * vol
def alarm(dur, vol=0.16):  # 휴대폰 알람 '띠리링'
    out = np.zeros(int(dur * SR) + SR); t = 0
    while t < dur:
        for k, f in enumerate([1318, 1568, 1318, 1568]): place(out, sine(f, f, 0.09, 0.05, 0.002), t + k * 0.1)
        t += 0.7
    return out[:int(dur * SR)] * vol
def snore(dur, vol=0.05):
    out = np.zeros(int(dur * SR) + SR); t = 0.2
    while t < dur - 0.5:
        s = filt(noise(1.0), 'bandpass', [150, 700], 2) * np.sin(np.linspace(0, np.pi, SR)) ** 2; place(out, s, t); t += 2.0
    return out[:int(dur * SR)] * vol
def typing(dur, vol=0.06):
    out = np.zeros(int(dur * SR)); t = 0
    while t < dur - 0.05: place(out, tap(1.0), t); t += 0.07 + rs.random() * 0.08
    return out * vol
def zzz_pad(dur, vol=0.04): return pad(dur, (196, 246.9, 293.7, 392), vol)
def pad(dur, chord=(261.6, 329.6, 392.0, 523.3), vol=0.05):
    x = sum(sine(f, f, dur, None, 0.6) + sine(f * 2.0, f * 2.0, dur, None, 0.6) * 0.25 for f in chord)
    t = np.arange(len(x)) / SR; e = np.minimum(1, t / 1.0) * np.minimum(1, (dur - t) / 1.0).clip(0)
    return filt(x * e, 'lowpass', 2500) / (np.abs(x).max() + 1e-9) * vol
def crickets(dur, vol=0.04):
    out = np.zeros(int(dur * SR)); tt = 0.1
    while tt < dur - 0.5:
        for k in range(3): place(out, sine(4300, 4500, 0.05, 0.02) * vol, tt + k * 0.07)
        tt += 0.8 + rs.random() * 0.5
    return out
def rustle(dur=0.6, vol=0.1): return filt(noise(dur), 'bandpass', [1200, 6000], 2) * np.sin(np.linspace(0, np.pi, int(dur * SR))) * vol
def crowd(vol=0.22):  # '돌격!!' 함성: 장군 목소리 끝부분을 피치 바꿔 겹침
    x = rd('g2'); x = x[int(len(x) * 0.68):]; out = np.zeros(len(x) * 2)
    for k, rate in enumerate([0.82, 0.9, 1.0, 1.1, 1.22, 0.95]):
        y = rd('g2', rate); y = y[int(len(y) * 0.68):]; place(out, filt(y, 'lowpass', 3500) * (0.5 + 0.1 * k), 0.03 * k + rs.random() * 0.05)
    return out / (np.abs(out).max() + 1e-9) * vol
def duck(x, a, b, k=0.4):  # a~b 구간 음악을 k배로
    y = x.copy(); A, B = int(a * SR), int(b * SR); n = int(0.15 * SR)
    g = np.ones(len(y)); g[A:B] = k
    if A > n: g[A - n:A] = np.linspace(1, k, n)
    if B + n < len(g): g[B:B + n] = np.linspace(k, 1, n)
    return y * g[:len(y)]

LEAD = 0.25
def sfx(si, ev):
    T = info[si]['len'] + 0.7 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; end = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR))
    if si == 0:
        b += wind(T, 0.02)
        ev['border'] = round(end('g2', 0.9), 3)
        war = np.zeros(int((ev['border'] + 0.2) * SR))
        for tb, v in [(0.05, 0.42), (1.7, 0.3), (3.9, 0.26), (6.3, 0.24), (8.4, 0.22)]: place(war, filt(boom(v), 'lowpass', 700), tb)
        tg = 0.35
        while tg < ev['border'] - 0.3:
            place(war, filt(gunshot(0.16 + 0.08 * rs.random()), 'lowpass', 2500), tg); tg += 0.5 + rs.random() * 1.1
        war = duck(war, vt('n1'), end('g2'), 0.45); place(b, war, 0.0)
        place(b, steps(ev['border'] - 0.2, 0.25, 0.07), 0.1)
        ev['watch'] = round(vt('g1', -0.1), 3)
        for k in range(int((end('g1') - ev['watch']) / 0.5) + 1): place(b, tick(0.12), ev['watch'] + k * 0.5)
        W = OFFS['g2'][:3]; ev['cnt'] = [round(vt('g2', w), 3) for w in W]
        for k, c in enumerate(ev['cnt']): place(b, beep(880 if k < 2 else 880, 0.12), c)
        ev['go'] = round(vt('g2', OFFS['g2'][3]), 3); place(b, beep(1760, 0.14, 0.3), ev['go']); place(b, crowd(0.2), ev['go'] + 0.15)
        place(b, steps(ev['border'] - ev['go'], 0.09, 0.12), ev['go'] + 0.1)
        place(b, scratchrec(0.3), ev['border'] - 0.05)
        place(b, wind(T - ev['border'], 0.05), ev['border'])
        ev['chip'] = round(ev['border'] + 0.5, 3); place(b, ping(0.12), ev['chip'])
        ev['tab'] = round(vt('s1', -0.2), 3); place(b, ding(0.15), vt('s1', 1.4))
    elif si == 1:
        ev['call'] = 0.3; place(b, notif(0.12), 0.35)
        ev['typing'] = 0.5; place(b, typing(0.9, 0.05), 0.5)
        ev['chip'] = 0.6; place(b, ping(0.1), 0.6)
        ev['reply'] = round(vt('g4', -0.35), 3); place(b, notif(0.15), ev['reply'])
        ev['send'] = round(end('g4', 0.0), 3); place(b, notif(0.12), ev['send'])
        ev['flip'] = round(end('k1', 0.15), 3); place(b, thud(0.15), ev['flip']); place(b, rustle(0.6, 0.1), ev['flip'] + 0.25)
        ev['chip2'] = round(vt('n2', -0.4), 3); place(b, ping(0.1), ev['chip2'])
    elif si == 2:
        b += wind(T, 0.015)
        ev['march'] = 0.0
        place(b, steps(vt('s2', -0.6), 0.2, 0.09), 0.1)
        ev['door'] = round(vt('s2', -1.1), 3); place(b, thud(0.35), ev['door']); place(b, whoosh(0.4, 0.1), ev['door'] - 0.1)
        ev['clean'] = round(end('s2', 0.2), 3)
        for k in range(14): place(b, labeler(0.12), ev['clean'] + k * 0.27 + rs.random() * 0.05)
        ev['chip'] = round(ev['clean'] + 0.8, 3); place(b, ping(0.12), ev['chip'])
        ev['walk'] = round(end('f1', 0.15), 3); place(b, steps(0.8, 0.3, 0.06), ev['walk'])
        ev['cup'] = round(end('f1', 1.1), 3); place(b, clink(0.14), ev['cup'])
    elif si == 3:
        place(b, hum(T, 0.03), 0)
        ev['slam'] = 0.4; place(b, stamp(0.5), 0.4)
        ev['think'] = round(vt('f3', 0.1), 3); place(b, sparkle(0.12), ev['think'])
        ev['stamp'] = round(vt('f4', 0.05), 3); place(b, stamp(0.4), ev['stamp'])
        ev['pen'] = round(end('g12', 0.1), 3); place(b, tap(0.35), ev['pen']); place(b, tap(0.2), ev['pen'] + 0.12)
        ev['chip'] = round(ev['pen'] + 0.45, 3); place(b, ping(0.12), ev['chip'])
    elif si == 4:
        place(b, chirp(0.05), 0.4); place(b, chirp(0.04), 2.2); place(b, wind(T, 0.012), 0)
        ev['chip'] = 0.3; place(b, ping(0.1), 0.3)
        ev['card'] = round(vt('p1', -0.4), 3); place(b, ping(0.12, 1320), ev['card'])
        ev['hand'] = round(vt('p1', 0.2), 3)
        for k in range(6): place(b, rustle(0.25, 0.07), ev['hand'] + k * 0.38)
        ev['fold'] = round(end('p1', 0.25), 3)
        for k in range(8): place(b, rustle(0.18, 0.09), ev['fold'] + k * 0.19 + rs.random() * 0.05)
        ev['river'] = round(ev['fold'] + 1.25, 3)
        place(b, filt(noise(T - ev['river']), 'bandpass', [300, 2000], 2) * 0.012, ev['river'])
        for k in range(4): place(b, whoosh(0.5, 0.06), ev['river'] + 0.2 + k * 0.45)
        ev['chip2'] = round(ev['river'] + 0.7, 3); place(b, ping(0.12), ev['chip2'])
        ev['board'] = round(vt('g11', -0.45), 3); place(b, whoosh(0.3, 0.08), ev['board'])
        ev['crane'] = round(vt('r1', -0.2), 3); place(b, sparkle(0.1), ev['crane'])
        ev['wide'] = round(vt('n6', -0.3), 3)
    elif si == 5:
        place(b, chirp(0.05), 0.3); place(b, chirp(0.04), 1.4); place(b, chirp(0.04), 3.2)
        ev['list'] = 0.5; place(b, rustle(0.4, 0.08), 0.5)
        ev['check'] = 1.0; place(b, tap(0.3), 1.05)
        ev['postit'] = round(vt('g9', -1.1), 3); place(b, sparkle(0.12), ev['postit'])
        ev['lie'] = round(end('g9', 0.35), 3); place(b, rustle(0.6, 0.12), ev['lie']); place(b, thud(0.1), ev['lie'] + 0.6)
        ev['sleep'] = round(ev['lie'] + 1.0, 3); place(b, ping(0.1), ev['sleep'])
        ev['year'] = round(vt('n5', -0.35), 3); place(b, whoosh(0.5, 0.12), ev['year'] - 0.15)
        ev['stat'] = round(vt('n5', 0.1), 3); place(b, stamp(0.3), ev['stat'] + 0.1)
        ev['sched'] = round(vt('n5', OFFS['n5'][1]), 3); place(b, whoosh(0.4, 0.1), ev['sched'] - 0.1); place(b, ping(0.12), ev['sched'] + 0.25)
        ev['alarm'] = round(vt('g10', -0.75), 3); place(b, alarm(1.5, 0.15), ev['alarm'])
        # 알람 순간 오르골 뚝
        A = int(ev['alarm'] * SR); b[A:] -= 0  # (오르골은 아래에서 잘라 냄)
        ev['jump'] = round(vt('g10', 1.05), 3); place(b, whoosh(0.3, 0.12), ev['jump']);
        for k in range(5): place(b, thud(0.12), ev['jump'] + 0.08 + k * 0.05)
        ev['fold'] = round(end('g10', 0.1), 3); place(b, rustle(0.5, 0.08), ev['fold'])
        ev['snore'] = round(vt('k4', -0.6), 3); place(b, snore(T - ev['snore'], 0.05), ev['snore'])
        ev['chip'] = round(end('k4', 0.2), 3); place(b, ping(0.1), ev['chip'])
        ev['end'] = round(end('k4', 1.0), 3); place(b, ding(0.15), ev['end'])
    save(b, f'audio/x{si + 1}.wav')
for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
info[0]['offs'] = {'g2': OFFS['g2']}; info[5]['offs'] = {'n5': OFFS['n5']}
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], x['ev'])
print('total', round(sum(x['len'] + 0.7 for x in info) + 0.3, 2))
