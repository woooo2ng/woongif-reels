# 60계치킨 크크크 골드 × INTJ 나라와 ESFP 나라가 전쟁이 난다면? (광고 대본 v8)
# 장면별 음성(v{i}.wav) + 효과음(x{i}.wav, BGM 없음 · 초반은 전쟁 효과음) + audio/timing.json
from audiolib import *
SC = [
    [('n1', 0.2), ('g1', 0.9), ('g2', 2.1), ('s1', 0.35), ('n2', 1.3)],          # 함정 312개
    [('s2', 1.2), ('g4', 2.2), ('n3', 0.3)],                                       # 위장 침투 셀카
    [('e1', 2.9), ('e2', 0.25), ('e3', 0.9), ('e4', 2.9), ('g6', 0.3), ('e4b', 0.3), ('g5', 0.35), ('n4', 0.45)],  # 야간 기습 + 먹방
    [('n5', 0.9), ('n6', 1.1)],                                                    # 새벽 3시 다시보기
    [('e5', 1.1), ('n7a', 0.9), ('n7b', 0.2)],                       # 1년 뒤
]
POST = {0: 0.3, 1: 0.3, 2: 0.4, 3: 0.6, 4: 2.0}
NAR = {'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7a', 'n7b', 'n7c'}
SPEED = {'e1': 1.0, 'g2': 1.0, 'g5': 1.05, 'g6': 1.05, 'n1': 1.05, 'n6': 1.0, 'n7c': 1.0, 'e3': 1.1, 'e2': 1.1}
def loadv(name):
    sp = SPEED.get(name, 1.08 if name in NAR else 1.15)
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
    return np.concatenate([x[a*fr:b*fr] for a, b in keep] + [x[n*fr:]])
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
def shutter(vol=0.3):
    a = filt(noise(0.02), 'bandpass', [1500, 7000], 2) * env(int(0.02 * SR), 0.0003, 0.004)
    x = np.zeros(int(0.12 * SR)); x[:len(a)] += a; o = int(0.06 * SR); x[o:o + len(a)] += a * 0.8; return x * vol * 3
def crunch(vol=0.5):  # '빠삭' — 짧은 바삭 소리 여러 겹 + 저음 깨무는 소리
    out = np.zeros(int(0.45 * SR)); t = 0
    for k in range(9):
        d = 0.015 + rs.random() * 0.02
        s = filt(noise(d), 'bandpass', [1800 + rs.random() * 2000, 9000], 2) * env(int(d * SR), 0.0004, d * 0.4)
        place(out, s * (1.0 - k * 0.07), t); t += 0.012 + rs.random() * 0.03
    out += np.pad(sine(160, 90, 0.12, 0.05, 0.001) * 0.35, (0, len(out) - int(0.12 * SR)))[:len(out)]
    return out / (np.abs(out).max() + 1e-9) * vol
def chew(dur, vol=0.12):
    out = np.zeros(int(dur * SR)); t = 0.05
    while t < dur - 0.15:
        s = filt(noise(0.09), 'bandpass', [600, 4000], 2) * env(int(0.09 * SR), 0.01, 0.04); place(out, s, t); t += 0.22 + rs.random() * 0.06
    return out / (np.abs(out).max() + 1e-9) * vol
def dip(vol=0.12):  # 소스에 '콕'
    return (filt(noise(0.08), 'lowpass', 900) * env(int(0.08 * SR), 0.002, 0.03) + sine(420, 300, 0.08, 0.03) * 0.5) * vol
def boxopen(vol=0.12):
    x = filt(noise(0.35), 'bandpass', [700, 4000], 2) * np.sin(np.linspace(0, np.pi, int(0.35 * SR))); return x * vol
def murmur(dur, vol=0.05):  # 축제 웅성
    x = filt(noise(dur), 'bandpass', [300, 1600], 2); t = np.arange(len(x)) / SR
    m = 0.6 + 0.4 * np.abs(np.sin(t * 3.1)) * np.abs(np.sin(t * 1.7 + 1))
    return x * m / (np.abs(x).max() + 1e-9) * vol
def crowd(src='s1', vol=0.22, cut=0.0):  # 함성: 대사를 피치 바꿔 겹침
    x = rd(src); out = np.zeros(len(x) * 2)
    for k, rate in enumerate([0.82, 0.9, 1.0, 1.1, 1.22, 0.95]):
        y = rd(src, rate); place(out, filt(y, 'lowpass', 3500) * (0.5 + 0.1 * k), 0.03 * k + rs.random() * 0.05)
    return out / (np.abs(out).max() + 1e-9) * vol
def chatpop(vol=0.06): return sine(1500, 1700, 0.05, 0.03, 0.001) * vol
def typing(dur, vol=0.06):
    out = np.zeros(int(dur * SR)); t = 0
    while t < dur - 0.05: place(out, tap(1.0), t); t += 0.09 + rs.random() * 0.08
    return out * vol
def crickets(dur, vol=0.035):
    out = np.zeros(int(dur * SR)); tt = 0.1
    while tt < dur - 0.5:
        for k in range(3): place(out, sine(4300, 4500, 0.05, 0.02) * vol, tt + k * 0.07)
        tt += 0.8 + rs.random() * 0.5
    return out
def gulp(vol=0.2): return (sine(260, 140, 0.16, 0.06, 0.004) + filt(noise(0.16), 'lowpass', 500) * 0.3) * vol
def fan(dur, vol=0.012): return filt(noise(dur), 'lowpass', 400) * vol

LEAD = 0.1
def sfx(si, ev):
    T = info[si]['len'] + 0.25 + (0.3 if si == len(SC) - 1 else 0)
    L = info[si]['lines']; vt = lambda n, k=0: LEAD + L[n][0] + k; end = lambda n, k=0: LEAD + L[n][0] + L[n][1] + k
    b = np.zeros(int(T * SR))
    if si == 0:
        b += wind(T, 0.02)
        ev['pins'] = [round(0.35 + k * 0.28, 3) for k in range(5)]
        for p in ev['pins']: place(b, tap(0.25), p)
        ev['chip'] = round(vt('g1', 0.4), 3); place(b, ping(0.12), ev['chip'])
        ev['traps'] = round(end('g1', 0.15), 3)
        for k in range(6): place(b, thud(0.12), ev['traps'] + k * 0.11)
        ev['charge'] = round(ev['traps'] + 0.75, 3)
        war = np.zeros(int(T * SR))
        for tb, vv in [(0.05, 0.3), (2.2, 0.22), (ev['charge'], 0.35), (ev['charge'] + 1.2, 0.25)]: place(war, filt(boom(vv), 'lowpass', 700), tb)
        tg = 0.4
        while tg < vt('s1'):
            place(war, filt(gunshot(0.12 + 0.06 * rs.random()), 'lowpass', 2500), tg); tg += 0.6 + rs.random() * 1.0
        place(b, war[:len(b)] * 0.8, 0)
        place(b, crowd('s1', 0.16), ev['charge'] + 0.1)
        place(b, steps(vt('s1') - ev['charge'], 0.08, 0.12), ev['charge'])
        ev['raise'] = round(vt('g2', -0.1), 3)
        ev['turn'] = round(end('g2', 0.15), 3); place(b, scratchrec(0.28), ev['turn'])
        place(b, murmur(T - ev['turn'], 0.03), ev['turn'] + 0.3)
        ev['freeze'] = round(end('s1', 0.15), 3); ev['chip2'] = round(end('s1', 1.65), 3); place(b, ping(0.12), ev['chip2'])
    elif si == 1:
        place(b, murmur(T, 0.035), 0); place(b, chirp(0.04), 0.3)
        ev['sneak'] = 0.2; place(b, steps(1.0, 0.28, 0.05), 0.2)
        ev['spot'] = round(vt('s2', -0.3), 3)
        ev['snap'] = round(end('s2', 0.05), 3); place(b, shutter(0.3), ev['snap'])
        ev['upload'] = round(ev['snap'] + 0.55, 3); place(b, notif(0.12), ev['upload'])
        ev['likes'] = round(ev['upload'] + 0.3, 3)
        for k in range(6): place(b, chatpop(0.05), ev['likes'] + k * 0.08)
        ev['tablet'] = round(vt('g4', -0.45), 3); place(b, ping(0.1, 1320), ev['tablet'])
    elif si == 2:
        place(b, crickets(T, 0.03), 0)
        ev['crawl'] = 0.0; place(b, filt(noise(1.3), 'bandpass', [300, 1500], 2) * 0.012, 0.1)
        ev['chip'] = 0.35; place(b, ping(0.1), 0.35)
        ev['live'] = 1.0; place(b, whoosh(0.3, 0.1), 0.95)
        ev['open'] = round(vt('e1', -1.5), 3); place(b, boxopen(0.12), ev['open'])
        ev['bite'] = round(vt('e1', -0.45), 3); place(b, crunch(0.55), ev['bite']); place(b, chew(0.9, 0.08), ev['bite'] + 0.35)
        ev['dip'] = round(vt('e3', -0.75), 3); place(b, dip(0.15), ev['dip'])
        ev['bite2'] = round(vt('e3', -0.35), 3); place(b, crunch(0.5), ev['bite2'])
        ev['thumb'] = round(end('e3', 0.05), 3); place(b, sparkle(0.08), ev['thumb'])
        for k in range(5): place(b, chatpop(0.04), vt('e2', 1.0) + k * 0.45)
        ev['peek'] = round(end('e3', 0.35), 3)
        ev['flood'] = round(end('e3', 0.7), 3)
        for k in range(5): place(b, chatpop(0.09), ev['flood'] + k * 0.4)
        ev['turn'] = round(vt('e4', -0.15), 3); place(b, whoosh(0.25, 0.08), ev['turn'])
        ev['offer'] = round(vt('e4b', -0.25), 3); place(b, whoosh(0.2, 0.06), ev['offer'])
        ev['chip2'] = round(end('g5', 0.1), 3); place(b, ping(0.12), ev['chip2'])
    elif si == 3:
        place(b, fan(T, 0.015), 0); place(b, crickets(T, 0.02), 0)
        ev['clock'] = 0.2; place(b, ping(0.08), 0.2)
        ev['scroll'] = round(vt('n5', 0.3), 3); place(b, typing(1.2, 0.03), ev['scroll'])
        ev['memo'] = round(end('n5', 0.1), 3); place(b, typing(0.8, 0.05), ev['memo'])
        ev['erase'] = round(ev['memo'] + 1.0, 3); place(b, tap(0.12), ev['erase'])
        ev['chip'] = round(end('n6', -0.3), 3); place(b, ping(0.1), ev['chip'])
    elif si == 4:
        place(b, murmur(1.6, 0.03), 0); place(b, crickets(T, 0.02), 1.5)
        ev['wave'] = round(vt('e5', 0.2), 3)
        ev['room'] = round(end('e5', 0.35), 3); place(b, whoosh(0.3, 0.07), ev['room'] - 0.1)
        ev['type'] = round(vt('n7b', 0.9), 3); place(b, typing(2.0, 0.05), ev['type'])
        ev['del'] = round(ev['type'] + 2.2, 3); place(b, tap(0.16), ev['del']); place(b, ping(0.1), ev['del'] + 0.12)
        ev['zoom'] = round(end('n7b', 0.3), 3)
    save(b, f'audio/x{si + 1}.wav')
for si in range(len(SC)):
    ev = {}; sfx(si, ev); info[si]['ev'] = ev
json.dump(info, open('audio/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump([x['len'] for x in info], open('voice.json', 'w'))
for i, x in enumerate(info): print(i, x['len'], x['lines'], x['ev'])
print('total', round(sum(x['len'] + 0.25 for x in info) + 0.3, 2))
