# 온 세상이 ENTP인데 산타가 온다면? — 음성 자르기 + 장면 배치 + 효과음·BGM → audio/full.wav, timing.json
exec(open('fxlib.py').read())

# ---------- ENTP편 추가 효과음 ----------
def zap(d=0.6, vol=0.05):  # 레이저 웅~
    n = int(d * SR); t = np.arange(n) / SR
    x = (np.sin(2*np.pi*220*t) + 0.5*np.sin(2*np.pi*440*t + np.sin(2*np.pi*7*t))) * vol
    f = int(0.05 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
def laser_hum(d, vol=0.012):
    n = int(d * SR); t = np.arange(n) / SR
    x = (np.sin(2*np.pi*110*t) + 0.4*np.sin(2*np.pi*331*t)) * (0.8 + 0.2*np.sin(2*np.pi*0.7*t)) * vol
    f = int(0.4 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
def squeak(vol=0.22):  # 고무 오리 '삑!!'
    n = int(0.42 * SR); t = np.arange(n) / SR; f = 1500 + 700 * np.sin(np.pi * t / 0.42) - 300 * t
    x = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * 0.35 + np.sin(2*np.pi*np.cumsum(f)/SR) * 0.65
    return bp(x, 700, 6000) * env(n, 0.005, 0.25) * vol * 1.6
def crack(vol=0.12):  # 관절 '뚝'
    x = click(vol); y = np.pad(click(vol * 0.7), (int(0.07 * SR), 0)); out = np.zeros(len(y)); out[:len(x)] += x; out += y; return out
def ting(vol=0.08): return bell(1760, 0.8, vol)
def scribble(d=0.8, vol=0.06):  # 마커 슥슥
    n = int(d * SR); t = np.arange(n) / SR
    return bp(rs.standard_normal(n), 2000, 7000) * (0.4 + 0.6 * np.abs(np.sin(2*np.pi*5*t))) * vol * 2
def underline(vol=0.08): return bp(rs.standard_normal(int(0.35 * SR)), 1500, 6000) * np.linspace(0.3, 1, int(0.35 * SR)) * vol * 2.5
def tiptoe(nk=5, vol=0.06):
    out = np.zeros(int((nk * 0.22 + 0.2) * SR))
    for k in range(nk):
        x = thud(vol); i = int(k * 0.22 * SR); out[i:i+len(x)] += x[:len(out)-i]
    return out
def conveyor(d, vol=0.04):
    n = int(d * SR); t = np.arange(n) / SR
    x = bp(rs.standard_normal(n), 100, 700) * vol * 2 + np.sin(2*np.pi*55*t) * vol * 0.6
    out = x.copy(); k = 0.0
    while k < d - 0.2:
        c = click(vol * 2.5); i = int(k * SR); out[i:i+len(c)] += c[:n-i]; k += 0.45
    f = int(0.3 * SR); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out
def stamp(vol=0.2): return thud(vol)
def creak(vol=0.07):
    n = int(0.6 * SR); t = np.arange(n) / SR; f = 300 + 120 * np.sin(2*np.pi*3*t)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * env(n, 0.02, 0.3) * vol
def crunch(vol=0.12):
    out = np.zeros(int(0.35 * SR))
    for k in range(5):
        x = bp(rs.standard_normal(int(0.04 * SR)), 1500, 8000) * env(int(0.04 * SR), 0.002, 0.02) * vol * (1 - k * 0.12); i = int(k * 0.06 * SR); out[i:i+len(x)] += x
    return out
def marble_roll(d, vol=0.05):
    n = int(d * SR); out = bp(rs.standard_normal(n), 800, 5000) * vol * 0.6
    for k in range(int(d * 25)):
        c = click(vol * (0.6 + rs.random())); i = int(rs.random() * (n - len(c))); out[i:i+len(c)] += c
    f = int(0.1 * SR); out[-f:] *= np.linspace(1, 0, f); return out
def servo(d, vol=0.05):
    n = int(d * SR); t = np.arange(n) / SR
    return (np.sign(np.sin(2*np.pi*180*t)) * 0.3 + np.sin(2*np.pi*360*t)) * env(n, 0.03, 0.08) * vol
def beep2(vol=0.06):
    n = int(0.12 * SR); t = np.arange(n) / SR; return np.sin(2*np.pi*1900*t) * env(n, 0.005, 0.03) * vol
def page(vol=0.06): return rustle(0.18, vol)
def rise(d=0.7, vol=0.06):  # 게이지 차오르는 소리
    n = int(d * SR); t = np.arange(n) / SR; f = 300 + 1100 * (t / d) ** 1.4
    x = np.sin(2*np.pi*np.cumsum(f)/SR) * 0.7 + np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * 0.08
    return x * env(n, 0.02, 0.08) * vol

# ---------- 음성 ----------
def load(src):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).copy()
def quiet(x, t, w=0.05):  # t±w 안에서 10ms 음량이 가장 작은 지점
    a, b = max(0, int((t - w) * SR)), min(len(x), int((t + w) * SR)); hop = int(0.01 * SR)
    best, bi = 1e9, a
    for i in range(a, b - hop, hop // 2):
        e = float(np.sqrt(np.mean(x[i:i+hop] ** 2)))
        if e < best: best, bi = e, i
    return (bi + hop // 2) / SR
def trim(x, th=0.004):
    hop = int(0.01 * SR); e = np.array([np.sqrt(np.mean(x[i:i+hop] ** 2)) for i in range(0, len(x) - hop, hop)])
    on = np.where(e > th)[0]
    if len(on) == 0: return x
    a = max(0, on[0] * hop - int(0.025 * SR)); b = min(len(x), on[-1] * hop + hop + int(0.15 * SR)); return x[a:b]
def tempo(x, tp):
    if abs(tp - 1) < 0.001: return x
    out = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'atempo={tp:.4f}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes())
    return np.frombuffer(out, np.float32).copy()
def split(src, keys, approx, tps):
    x = load(src); cuts = [0.0] + [quiet(x, a) for a in approx] + [len(x) / SR]
    out = {}
    for i, k in enumerate(keys):
        seg = x[int(cuts[i] * SR):int(cuts[i+1] * SR)]; seg = trim(seg); seg = tempo(seg, tps[i])
        n = min(len(seg), int(0.015 * SR)); seg[:n] *= np.linspace(0, 1, n); seg[-n:] *= np.linspace(1, 0, n); out[k] = seg
    print(src, [round(c, 2) for c in cuts]); return out
L = {}
L.update(split('raw/nar.mp3', ['n1', 'n2', 'n3', 'n4', 'n5'], [4.36, 9.08, 15.5, 23.08], [1.1] * 5))
L.update(split('raw/santa.mp3', ['s1', 's2', 's3', 's4'], [2.24, 3.72, 6.34], [1.0] * 4))
L.update(split('raw/kid.mp3', ['k1', 'k2', 'k3', 'k4', 'k5'], [6.04, 6.86, 11.04, 13.14], [1.0] * 5))
for k, v in L.items():  # 잘림 의심 검사
    a = 20 * np.log10(np.sqrt(np.mean(v[:int(0.03*SR)] ** 2)) + 1e-9); b = 20 * np.log10(np.sqrt(np.mean(v[-int(0.03*SR):] ** 2)) + 1e-9)
    if a > -38 or b > -38: print('잘림 의심', k, round(a, 1), round(b, 1))
dur = {k: len(v) / SR for k, v in L.items()}
TXT = {
 'n1': ['What if everyone was ENTP…', 'and Santa came?'],
 'n2': ["The kids in this world", "weren't waiting for presents.", 'They were waiting to catch Santa.'],
 'n3': ['Santa was an ENTP too.', 'Beating a trap built just for him', 'mattered more than delivering gifts.'],
 'n4': ['That night, Santa never finished', 'delivering the gifts.', 'Instead, for one whole year,', 'he prepared something else.'],
 'n5': ['The gift those kids got that year…', "wasn't inside a box."],
 's1': ['"Oh? You want me to dodge this?"'], 's2': ['"Heh… easy."'], 's3': ['"…I have no way to prove', "I'm really me.\""], 's4': ['"…See you next year."'],
 'k1': ['"Delivering to eight billion homes', 'in one night? That makes no sense.', 'I\'ll prove it today."'], 'k2': ['"Gotcha."'],
 'k3': ['"Proof complete.', 'Santa is scientifically impossible."'], 'k4': ['"…So you\'re fake, mister."'], 'k5': ['"Oh? You want me to dodge this?"'],
}
WHO = {k: k[0] for k in TXT}

P = []; X = []; D = []; M = {}
def place(si, key, t): P.append((si, key, t)); return t + dur[key]

# 0 타이틀: 레이저 거실 + 징글벨 → 소파 뒤 아이 속삭임(음악 뚝) → 내레이션
X += [(0, laser_hum(12, 0.01), 0.0)]
e = place(0, 'n1', 0.6)
M['scr'] = e + 0.1; X += [(0, scratchrec(0.15), M['scr'] - 0.08)]
jd = M['scr']; jb = jingle_full(jd + 0.1, 0.11)
tt = np.arange(len(jb)) / SR; g = np.clip(1 - 0.6 * np.clip((tt - 0.45) / 0.25, 0, 1), 0.4, 1)
cut_ = int(jd * SR); jb = jb[:cut_] * g[:cut_]; f_ = int(0.06 * SR); jb[-f_:] *= np.linspace(1, 0, f_); X += [(0, jb, 0.0)]
e = place(0, 'k1', M['scr'] + 0.25)
M['n2'] = e + 0.25; X += [(0, musicbox(7, 0.022), M['n2'] - 0.1)]
M['t_chip'] = M['n2'] + 0.4; X += [(0, ping(0.07), M['t_chip'])]
e = place(0, 'n2', M['n2'])
D.append(e + 0.6)

# 1 함정 깨기: 굴뚝 착지 → '오? 이걸 피해 보라고?' → 자루 내려놓고 스트레칭 → 몽타주(오너먼트 반사·림보·밀가루 판·당근 바꿔치기)
X += [(1, laser_hum(16, 0.01), 0.0), (1, scrape(0.6, 0.06), 0.0)]
M['land'] = 0.55; X += [(1, thud(0.35), M['land'])]
M['see'] = 0.95; X += [(1, zap(0.4, 0.03), M['see'])]
e = place(1, 's1', 1.2)
X += [(1, rise(0.45, 0.04), M['see'] + 0.05), (1, rise(e - 1.2, 0.04), 1.2)]
M['g1full'] = e + 0.02; X += [(1, tada(0.07), M['g1full']), (1, sparkle(0.05), M['g1full'])]
M['drop'] = e + 0.1; X += [(1, thud(0.2), M['drop'] + 0.25)]
M['str'] = M['drop'] + 0.45; X += [(1, crack(0.12), M['str'] + 0.2), (1, crack(0.1), M['str'] + 0.7)]
M['n3'] = M['str'] + 1.1
X += [(1, jingle(14, 0.032), M['n3'] - 0.3)]
cuts = [M['n3'] + i * 1.65 for i in range(4)]; M['cuts'] = cuts
X += [(1, ting(0.08), cuts[0] + 0.35), (1, zap(0.5, 0.04), cuts[0] + 0.45)]
X += [(1, swoosh(0.08, 0.6), cuts[1] + 0.2)]
X += [(1, marble_roll(1.4, 0.05), cuts[2] + 0.05), (1, swoosh(0.07, 0.8), cuts[2] + 0.4), (1, thud(0.18), cuts[2] + 1.37)]
X += [(1, servo(0.45, 0.05), cuts[3]), (1, beep2(0.06), cuts[3] + 0.6), (1, beep2(0.06), cuts[3] + 1.0), (1, ting(0.06), cuts[3] + 0.42), (1, servo(0.45, 0.05), cuts[3] + 1.45), (1, tiptoe(3, 0.04), cuts[3] + 1.6)]
X += [(1, swoosh(0.05, 0.2), c - 0.05) for c in cuts]
M['c_chip'] = M['n3'] + 0.2; X += [(1, ping(0.06), M['c_chip'])]
e = place(1, 'n3', M['n3'])
D.append(max(e, cuts[3] + 2.2) + 0.3)

# 2 마지막 함정 통과 → '후… 쉽네.' → 고무 오리 '삑!!' → 정적 → 불 탁 → '잡았다.'
X += [(2, jingle(3.0, 0.03), 0.0), (2, laser_hum(3.0, 0.01), 0.0)]
M['win'] = 0.25; X += [(2, thud(0.2), M['win']), (2, sparkle(0.05), M['win'] + 0.05)]
e = place(2, 's2', 0.55)
M['back'] = e + 0.15; X += [(2, steps(2, 0.25, 0.06), M['back'])]
M['sq'] = M['back'] + 0.55; X += [(2, squeak(0.25), M['sq'])]
M['lit'] = M['sq'] + 1.0; X += [(2, lightsw(0.25), M['lit'])]
M['kids'] = M['lit'] + 0.12; X += [(2, swoosh(0.08, 0.3), M['kids'])]
e = place(2, 'k2', M['lit'] + 0.4)
M['d_chip'] = e + 0.25; X += [(2, ping(0.07), M['d_chip'])]
D.append(M['d_chip'] + 2.3)
# 2번 장면 징글벨은 '삑'에서 끊김
jj = [x for x in X if x[0] == 2 and len(x[1]) == int(3.0 * SR)]

# 3 밤샘 증명: 화이트보드 타임랩스 → '증명 끝' → 아이가 천천히 산타를 봄 → '가짜예요' → 정적 → 산타
TL1 = 2.0; M['tl1'] = TL1
X += [(3, musicbox(TL1 + 0.3, 0.03), 0.0)] + [(3, scribble(0.5, 0.05), 0.15 + i * 0.55) for i in range(3)]
M['b2'] = 0.7; M['b3'] = 1.3; X += [(3, rustle(0.4, 0.08), M['b2']), (3, rustle(0.4, 0.08), M['b3'])]
X += [(3, bird(0.03), TL1 - 0.5)]
e = place(3, 'k3', TL1 + 0.2)
M['under'] = ln_t = TL1 + 0.95; X += [(3, underline(0.09), M['under'])]
M['tap'] = e + 0.1; X += [(3, click(0.3), M['tap'])]
M['look'] = e + 0.35
e = place(3, 'k4', M['look'] + 0.75)
M['dots'] = e + 0.25
e = place(3, 's3', e + 1.15)
M['e_chip'] = e + 0.25; X += [(3, ping(0.07), M['e_chip'])]
D.append(M['e_chip'] + 2.2)

# 4 새벽 지붕 '…내년에 보자.' → 북극 작업장 함정 생산 + 달력 1년
X += [(4, wind(4, 0.02), 0.0), (4, bird(0.03), 0.4), (4, sleighbells(3.2, 0.02), 0.0)]
e = place(4, 's4', 0.8)
M['ws'] = e + 0.45; X += [(4, swoosh(0.07, 0.35), M['ws'] - 0.15)]
X += [(4, conveyor(9, 0.035), M['ws']), (4, jingle(9, 0.028), M['ws'])]
M['stamps'] = [M['ws'] + 0.6 + i * 0.9 for i in range(8)]; X += [(4, stamp(0.12), s) for s in M['stamps']]
e = place(4, 'n4', M['ws'] + 0.3)
M['cal'] = M['ws'] + 2.6; M['cale'] = e - 0.2; X += [(4, page(0.05), M['cal'] + i * 0.25) for i in range(int((M['cale'] - M['cal']) / 0.25))]
M['f_chip'] = e - 0.9; X += [(4, ping(0.07), M['f_chip'])]
D.append(e + 1.0)

# 5 다음 해 아침: 함정 47개 → 도파민 게이지 → '오? 이걸 피해 보라고?' 100% → 망원경 시점 → 북극 산타도 100% → 내레이션 → 엔딩
X += [(5, bird(0.035), 0.2), (5, musicbox(3.4, 0.025), 0.0), (5, laser_hum(6, 0.01), 0.5)]
M['door'] = 0.35; X += [(5, creak(0.07), M['door'])]
M['gasp'] = 1.35; X += [(5, zap(0.5, 0.03), M['gasp'] - 0.1), (5, rise(0.55, 0.05), M['gasp'] + 0.05)]
M['note'] = 1.9; X += [(5, rustle(0.4, 0.08), M['note'])]
e = place(5, 'k5', 3.0)
M['k5'] = 3.0; X += [(5, rise(e - 3.0, 0.05), 3.0)]
M['g_chip'] = e + 0.05; X += [(5, tada(0.09), M['g_chip']), (5, sparkle(0.06), M['g_chip'])]
M['pov'] = M['g_chip'] + 1.1; X += [(5, swoosh(0.07, 0.35), M['pov'] - 0.12), (5, click(0.25), M['pov'] + 0.05)]
M['no'] = M['pov'] + 1.4; X += [(5, swoosh(0.07, 0.35), M['no'] - 0.12), (5, wind(8, 0.015), M['no'])]
M['low'] = M['no'] + 0.55
M['sfill'] = M['no'] + 0.75; X += [(5, rise(0.8, 0.05), M['sfill'])]
M['sfull'] = M['sfill'] + 0.8; X += [(5, tada(0.08), M['sfull']), (5, sparkle(0.06), M['sfull'])]
e = place(5, 'n5', M['sfull'] + 0.35)
M['card'] = e + 0.45
X += [(5, jingle_full(M['card'] - 3.0 + 3.0, 0.06), 3.0)]
D.append(M['card'] + 2.8)

nf = [round(d * 30) for d in D]
starts = [sum(nf[:i]) / 30 for i in range(len(nf))]; T = sum(nf) / 30
full = np.zeros(int((T + 1) * SR), np.float32)
def put(x, t, end=None):
    i = int(t * SR); j = min(len(full), i + len(x))
    if end is not None: j = min(j, int(end * SR))
    y = np.asarray(x[:j - i], np.float32)
    if end is not None and len(y) > 200: y[-200:] *= np.linspace(1, 0, 200)
    full[i:j] += y
for si, k, t in P: put(L[k], starts[si] + t)
for si, x, t in X:
    end = None
    if si == 2 and len(x) == int(3.0 * SR): end = starts[2] + M['sq']  # 징글벨·레이저음 '삑'에서 뚝
    if si == 3 and t == 0.0: end = starts[3] + TL1 + 0.3
    put(x, starts[si] + t, end)
full = full[:int(T * SR)]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'audio/full.wav'], input=np.clip(full, -1, 1).astype(np.float32).tobytes(), check=True)
lines = [{'s': si, 'k': k, 't0': round(t, 3), 't1': round(t + dur[k], 3), 'who': WHO[k], 'parts': TXT[k]} for si, k, t in P]
Mo = {k: (round(v, 3) if not isinstance(v, list) else [round(x, 3) for x in v]) for k, v in M.items()}
json.dump({'durs': [n / 30 for n in nf], 'lines': lines, 'm': Mo}, open('timing.json', 'w'), ensure_ascii=False, indent=1)
print('scenes', [round(n / 30, 2) for n in nf], 'total', round(T, 2))
