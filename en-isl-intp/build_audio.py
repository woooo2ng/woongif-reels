# 온 세상이 INTP인데 무인도에 떨어진다면? — 음성 자르기(단어 시각 + 가장 조용한 지점) + 장면 배치 + 효과음 → audio/full.wav, timing.json
# BGM 없음(지웅 결정: BGM은 산타편만). 화면 동작에 붙는 효과음 + 아주 낮은 환경음만.
exec(open('fx_base.py').read())
from scipy.signal import butter, sosfilt
TEMPO = 1.06
TNAR = 1.08
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x)
def load(src):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).copy()
SRC = {k: load(f'raw/{k}.mp3') for k in ['nar', 'i1', 'i2', 'i3', 'i4', 'math', 'res']}
def rms10(x, a, b):  # [a,b] 안에서 10ms 음량이 가장 작은 지점(초)
    a = max(0, a); b = min(len(x) / SR, b); w = int(0.01 * SR); best = (1e9, a)
    t = a
    while t + 0.01 <= b:
        i = int(t * SR); v = float(np.sqrt(np.mean(x[i:i + w] ** 2)) if i + w <= len(x) else 1e9)
        if v < best[0]: best = (v, t)
        t += 0.005
    return best[1] + 0.005
# 대사 목록(소스별): 키, 단어 시작, 단어 끝 (ElevenLabs words 타임스탬프). 앞뒤 대사가 같은 '가장 조용한 경계'를 공유하게 자름
LINES = {
 'nar': [('n1', 0.0, 4.76), ('n2', 5.2, 11.92), ('n3', 12.0, 18.08), ('n4', 18.4, 22.16), ('n5', 22.2, 25.84), ('n6', 25.92, 29.92)],
 'i1': [('a_cry', 0.0, 2.4), ('a_why', 2.88, 6.24), ('a_fire', 6.72, 8.16)],
 'i2': [('b_4min', 0.0, 3.68), ('b_fire', 3.92, 5.64), ('b_why', 5.92, 7.16), ('b_5min', 7.44, 8.64)],
 'i3': [('c_old', 0.0, 2.56), ('c_why', 3.12, 4.8), ('c_5min', 5.36, 6.48), ('c_3days', 6.72, 9.36)],
 'i4': [('d_why', 0.0, 1.2), ('d_5min', 1.92, 2.88), ('d_end', 3.52, 6.16)],
 'math': [('m1', 0.0, 4.0)],
 'res': [('r1', 0.0, 3.12), ('r2', 3.24, 7.36)],
}
def rms10(x, a, b):
    a = max(0, a); b = min(len(x) / SR, b); w = int(0.01 * SR); best = (1e9, a)
    t = a
    while t + 0.01 <= b:
        i = int(t * SR); v = float(np.sqrt(np.mean(x[i:i + w] ** 2)) if i + w <= len(x) else 1e9)
        if v < best[0]: best = (v, t)
        t += 0.005
    return best[1] + 0.005
def trim(x, th=0.004):
    w = int(0.01 * SR); e = np.array([np.sqrt(np.mean(x[i:i + w] ** 2)) for i in range(0, max(1, len(x) - w), w)])
    on = np.where(e > th)[0]
    if len(on) == 0: return x
    a = max(0, on[0] * w - int(0.025 * SR)); b = min(len(x), (on[-1] + 1) * w + int(0.15 * SR)); return x[a:b]
def ff(x, af):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', af, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32).copy()
RAWCUT = {}; CUTS = {}
for src, ls in LINES.items():
    x = SRC[src]; T = len(x) / SR
    bnd = [0.0]
    for j in range(len(ls) - 1): bnd.append(rms10(x, ls[j][2] - 0.1, ls[j + 1][1] + 0.1))
    bnd.append(T)
    for j, (k, st, en) in enumerate(ls):
        a_, b_ = bnd[j], bnd[j + 1]
        CUTS[k] = (round(a_, 3), round(b_, 3))
        RAWCUT[k] = trim(x[int(a_ * SR):int(b_ * SR)])
L = {}
for k, x in RAWCUT.items():
    y = ff(x, 'silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-40dB:stop_silence=0.2' if k != 'n1' else 'anull')
    y = ff(y, f'atempo={TNAR if k[0] == "n" else TEMPO}')
    if k == 'r1': y = ff(y, 'highpass=f=500,lowpass=f=3200,acrusher=bits=9:mix=0.25,volume=1.6')   # 拡声器
    if k == 'd_5min': y = ff(y, 'lowpass=f=900,aecho=0.6:0.5:60:0.35,volume=1.4')                  # 水の中
    n = min(len(y), int(0.015 * SR)); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n)
    L[k] = y
# 떼창 '…왜 됐지?' — 네 명 겹치기
def mixl(parts):
    n = max(len(p) + int(o * SR) for p, o in parts); out = np.zeros(n, np.float32)
    for p, o in parts: i = int(o * SR); out[i:i + len(p)] += p * 0.55
    return out
L['g_why'] = mixl([(L['b_why'], 0.0), (L['c_why'], 0.04), (L['a_fire'], 0.08), (L['d_why'], 0.02)])

# 대사 끝 잘림 검사
for k, y in L.items():
    w = int(0.03 * SR)
    for side, seg in (('앞', y[:w]), ('뒤', y[-w:])):
        db = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9)
        if db > -38 and not (side == '앞' and k in ('n1', 'b_4min')): print('CUT?', k, side, round(db, 1))

TXT = {
 'n1': ['What if everyone was INTP…', 'and got stranded on a desert island?'],
 'a_cry': ['"What do we do?!', 'What do we DO?!"'],
 'b_4min': ['"…Based on how fast the water\'s rising,', 'we\'ve got four minutes."'],
 'c_old': ['"Also, this boat', 'was old to begin with."'],
 'a_why': ['"…But why do old boats', 'always sink from the', 'middle first?"'],
 'b_fire': ['"Okay.', 'Let\'s start a fire."'],
 'g_why': ['"…Why did that work?"'],
 'n2': ['The fire was lit.', 'But the cold wasn\'t what bothered them.', 'They just couldn\'t stop wondering', 'why it had worked.'],
 'n3': ['No distress signal.', 'Instead, a satellite photo showed', 'the whole beach covered in equations.'],
 'm1': ['"Who solved this?!', 'It\'s genius! Genius!"'],
 'n4': ['Being praised was scarier', 'than being stranded', 'on a desert island.'],
 'r1': ['"Survivors!!', 'We\'re here to rescue you!!"'],
 'b_5min': ['"…Five more minutes."'], 'c_5min': ['"…Five more minutes."'], 'd_5min': ['"(glub) …Five more minutes."'],
 'n5': ['The rescue was easy.', 'Finding them took six hours.'],
 'r2': ['"A whole month out here.', 'You\'ve all been through so much!"'],
 'c_3days': ['"…Huh?', 'We were only here', 'for three days."'],
 'n6': ['In this world, when they got absorbed,', 'a month felt like three days.'],
 'd_end': ['"…By the way,', 'why did that fire start?"'],
}
WHO = {k: ('n' if k[0] == 'n' else 'o' if k[0] in 'mr' else 'i') for k in TXT}
dur = {k: len(v) / SR for k, v in L.items()}

# ---------- 효과음 (numpy 합성) ----------
def waves(d, vol=0.05, per=3.2):
    n = int(d * SR); t = np.arange(n) / SR
    w = bp(rs.standard_normal(n), 250, 2500) * (0.35 + 0.65 * np.sin(np.pi * ((t / per) % 1)) ** 2) * vol * 2
    f = min(n // 3, int(0.4 * SR)); w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f); return w
def storm(d, vol=0.12):
    n = int(d * SR); t = np.arange(n) / SR; w = lp(rs.standard_normal(n), 700) * vol * 3 * (0.7 + 0.3 * np.sin(t * 1.7))
    f = int(0.3 * SR); w[-f:] *= np.linspace(1, 0, f); return w
def thunder(vol=0.4):
    n = int(1.6 * SR); return lp(rs.standard_normal(n), 300) * env(n, 0.01, 0.5) * vol * 4
def creak(vol=0.12, d=0.9):  # 나무 배 삐걱
    n = int(d * SR); t = np.arange(n) / SR; f = 140 + 60 * np.sin(t * 7) + 40 * t
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4 + np.sin(2 * np.pi * np.cumsum(f * 2.02) / SR) * 0.3
    return bp(x, 150, 1800) * np.sin(np.linspace(0, np.pi, n)) * vol
def gush(d, vol=0.1):  # 물 들이차는 소리
    n = int(d * SR); x = bp(rs.standard_normal(n), 200, 3000) * np.linspace(0.4, 1, n) * vol * 2
    f = int(0.3 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
def knock(vol=0.35):  # 똑똑 (썩은 나무)
    out = np.zeros(int(0.35 * SR))
    for k in range(2):
        n = int(0.09 * SR); t = np.arange(n) / SR; x = (np.sin(2 * np.pi * 380 * t) + bp(rs.standard_normal(n), 300, 2000) * 0.5) * env(n, 0.001, 0.02) * vol
        i = int(k * 0.17 * SR); out[i:i + n] += x
    return out
def tick(vol=0.08): return tone(2400, 0.04, 0.01, vol, (0.0, 0.0)) + click(vol * 0.6)[:int(0.04 * SR)]
def boom(vol=0.45):  # 쿠궁
    n = int(1.4 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (60 - 25 * t) * t) * 1.2 + lp(rs.standard_normal(n), 250) * 1.5) * env(n, 0.004, 0.45) * vol
def gulls(vol=0.03):
    out = np.zeros(int(1.6 * SR))
    for k, t0 in enumerate([0.0, 0.5, 0.75]):
        n = int(0.28 * SR); t = np.arange(n) / SR; f = 1500 - 900 * t / 0.28
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.linspace(0, np.pi, n)) * vol; i = int(t0 * SR); out[i:i + n] += x
    return out
def scribble(d, vol=0.05):  # 막대기로 모래에 쓰는 소리
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.2:
        n = int(rs.uniform(0.08, 0.2) * SR); x = bp(rs.standard_normal(n), 1500, 6000) * np.sin(np.linspace(0, np.pi, n)) * vol * rs.uniform(0.5, 1.2)
        i = int(t * SR); out[i:i + n] += x[:len(out) - i]; t += rs.uniform(0.06, 0.18)
    return out
def rub(d, vol=0.08):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rs.standard_normal(n), 600, 3000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 4.5 * t))) * vol * 2
def ignite(vol=0.22):  # 화르륵
    n = int(0.9 * SR); t = np.arange(n) / SR
    x = bp(rs.standard_normal(n), 300, 4000) * np.minimum(1, t / 0.08) * np.exp(-t * 2.2) * vol * 3
    for k in range(14):
        c = click(vol * rs.uniform(0.3, 0.8)); i = int(rs.uniform(0.05, 0.8) * SR); x[i:i + len(c)] += c[:n - i]
    return x
def crackle(d, vol=0.03):
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.05:
        x = click(vol * rs.uniform(0.4, 1.2)); i = int(t * SR); out[i:i + len(x)] += x[:len(out) - i]; t += rs.uniform(0.05, 0.2)
    return out + lp(rs.standard_normal(len(out)), 400) * vol
def pour(vol=0.12, d=0.8):  # 모래 붓기 + 치익
    n = int(d * SR); t = np.arange(n) / SR
    return lp(rs.standard_normal(n), 2500) * np.sin(np.linspace(0, np.pi, n)) * vol * 2 + bp(rs.standard_normal(n), 3000, 9000) * np.exp(-t * 4) * vol
def space(d, vol=0.025):
    n = int(d * SR); t = np.arange(n) / SR; x = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.5 * t)) * vol + lp(rs.standard_normal(n), 200) * vol
    f = int(0.4 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
def sat_beep(vol=0.06): return np.concatenate([tone(1800, 0.08, 0.03, vol, (0, 0)), np.zeros(int(0.06 * SR)), tone(2400, 0.1, 0.04, vol, (0, 0))])
def zoom(vol=0.1, d=1.4):
    n = int(d * SR); t = np.arange(n) / SR; f = 300 + 1500 * (t / d) ** 2
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 + bp(rs.standard_normal(n), 800, 5000) * 0.6) * np.sin(np.linspace(0, np.pi, n)) * vol
def news(vol=0.12):  # 속보 띵띵
    return np.concatenate([tone(880, 0.18, 0.08, vol), tone(1175, 0.18, 0.08, vol), tone(1568, 0.5, 0.2, vol)])
def heli(d, vol=0.18, rate=11):
    n = int(d * SR); t = np.arange(n) / SR
    chop = (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * rate * t))) * np.exp(-((t * rate) % 1) * 4)
    w = lp(rs.standard_normal(n), 500) * chop * vol * 4
    a = int(0.6 * SR); w[:a] *= np.linspace(0, 1, a) ** 2; f = int(0.5 * SR); w[-f:] *= np.linspace(1, 0, f); return w
def slide(vol=0.15):
    n = int(0.4 * SR); return bp(rs.standard_normal(n), 400, 2500) * np.sin(np.linspace(0, np.pi, n)) * vol * 2 + np.pad(thud(vol), (int(0.35 * SR), 0))[:n] * 0
def scratchrec(vol=0.16):
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 900 * np.exp(-t * 8) + 100
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.12) * vol + bp(rs.standard_normal(n), 800, 4000) * env(n, 0.002, 0.08) * vol * 0.5
def sweat(vol=0.1):  # 식은땀 '삐질'
    n = int(0.3 * SR); t = np.arange(n) / SR; f = 1800 - 1200 * t / 0.3
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, 0.1) * vol
def tiptoe(nst=10, gap=0.16, vol=0.1):
    out = np.zeros(int((nst * gap + 0.1) * SR))
    for k in range(nst):
        n = int(0.03 * SR); s = bp(rs.standard_normal(n), 1200, 5000) * env(n, 0.0005, 0.006) * vol * 3; i = int(k * gap * SR); out[i:i + n] += s
    return out
def bubbles(d=1.2, vol=0.06): return foam(d, vol)
def crab(vol=0.06):
    out = np.zeros(int(0.8 * SR))
    for k in range(6):
        c = click(vol); i = int((k * 0.11 + rs.uniform(0, 0.03)) * SR); out[i:i + len(c)] += c
    return out
def owl(vol=0.03):
    n = int(0.5 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * 420 * t) * np.sin(np.linspace(0, np.pi, n)) ** 2 * vol
def scratch_stone(vol=0.12):  # 돌에 줄 긋기
    n = int(0.22 * SR); return bp(rs.standard_normal(n), 2500, 8000) * np.sin(np.linspace(0, np.pi, n)) * vol * 2
def flashback(vol=0.1):
    n = int(0.8 * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * t) for f in [880, 1108, 1319, 1760]) / 4
    return x * np.sin(np.linspace(0, np.pi, n)) * vol + swoosh(vol * 0.6, 0.8)
def turnhead(vol=0.05): return swoosh(vol, 0.35, 300, 1500)

P = []; X = []; D = []; M = {}
def place(si, key, t): P.append((si, key, t)); return t + dur[key]

# 0 침몰 중 4분 카운트다운 → 낡은 배는 왜 꼭 가운데부터? → 쿠궁 → 해변(1초)
M['wave'] = 0.05
X += [(0, storm(12, 0.11), 0.0), (0, boom(0.3), M['wave']), (0, splash(0.3), M['wave'] + 0.05), (0, splash(0.22), M['wave'] + 0.3), (0, thunder(0.4), 0.5), (0, creak(0.12, 1.1), 0.4), (0, gush(10, 0.05), 0.0)]
e = place(0, 'n1', 0.25)
M['cry'] = e - 0.05
e = place(0, 'a_cry', e + 0.02)
M['tick'] = e + 0.05
e = place(0, 'b_4min', e + 0.05)
M['knock'] = e + 0.03
X += [(0, knock(0.35), M['knock'] + 0.05)]
e = place(0, 'c_old', e + 0.05)
X += [(0, creak(0.13, 0.8), e - 0.3)]
M['stop'] = e + 0.02
e = place(0, 'a_why', e + 0.08)
M['look'] = e - dur['a_why'] + 0.8
X += [(0, turnhead(0.05), M['look'])]
M['sink'] = e + 0.15
X += [(0, boom(0.5), M['sink']), (0, splash(0.3), M['sink'] + 0.1), (0, splash(0.2), M['sink'] + 0.35)]
for k in range(int((M['sink'] - M['tick']) / 0.5)): X += [(0, tick(0.06), M['tick'] + k * 0.5)]
M['beach'] = M['sink'] + 0.75
X += [(0, waves(2.0, 0.06), M['beach']), (0, gulls(0.03), M['beach'] + 0.2)]
D.append(M['beach'] + 1.0)

# 1 불 피우기 이론 6가지 → 대충 비볐더니 화르륵 → …왜 됐지? → 모래로 끄고 재현 실험
X += [(1, waves(17, 0.03), 0.0)]
e = place(1, 'b_fire', 0.3)
M['write'] = e + 0.05
X += [(1, scribble(2.4, 0.05), M['write'])]
M['night'] = M['write'] + 0.4
M['rub'] = M['write'] + 1.6
X += [(1, rub(0.9, 0.07), M['rub'])]
M['fire'] = M['rub'] + 0.85
X += [(1, ignite(0.24), M['fire']), (1, crackle(2.6, 0.03), M['fire'] + 0.4)]
M['turn'] = M['fire'] + 1.2
X += [(1, turnhead(0.06), M['turn'])]
e = place(1, 'g_why', M['turn'] + 0.45)
M['pour'] = e + 0.25
X += [(1, pour(0.13), M['pour']), (1, poof(0.08), M['pour'] + 0.5)]
M['exp'] = M['pour'] + 0.9
X += [(1, ping(0.1), M['exp'])]
e = place(1, 'n2', M['pour'] + 0.5)
D.append(e + 0.5)

# 2 위성 찰칵 → 수식 해변 줌 → 속보 → 헬기 → 수학자 20명 → 굳음
X += [(2, space(6.5, 0.025), 0.0)]
M['snap'] = 0.55
X += [(2, sat_beep(0.06), 0.2), (2, shutter(0.35), M['snap']), (2, zoom(0.1, 1.6), M['snap'] + 0.6)]
e = place(2, 'n3', 0.4)
M['news'] = e + 0.05
X += [(2, news(0.11), M['news'])]
M['heli'] = M['news'] + 1.7
X += [(2, heli(5.5, 0.17), M['heli'] - 0.4), (2, waves(9, 0.025), M['heli'])]
M['land'] = M['heli'] + 1.0
X += [(2, thud(0.25), M['land']), (2, slide(0.15), M['land'] + 0.3)]
M['run'] = M['land'] + 0.5
X += [(2, steps(14, 0.09, 0.16), M['run'])]
e = place(2, 'm1', M['run'] + 0.5)
M['freeze'] = e + 0.15
X += [(2, sweat(0.1), M['freeze'] + 0.3), (2, ping(0.09), M['freeze'] + 0.5)]
e = place(2, 'n4', M['freeze'] + 0.9)
D.append(e + 0.5)

# 3 슬금슬금 사라짐 → 확성기 → 수색 몽타주(동굴·나무·바다·게 굴) → 줄줄이 헬기로
X += [(3, waves(16, 0.025), 0.0), (3, tiptoe(9, 0.15, 0.1), 0.2)]
M['empty'] = 1.7
e = place(3, 'r1', M['empty'] + 0.2)
M['cave'] = e + 0.25
X += [(3, swoosh(0.1), M['cave'] - 0.05), (3, ping(0.07), M['cave'] + 0.1)]
e = place(3, 'b_5min', M['cave'] + 0.45)
M['tree'] = e + 0.35
X += [(3, swoosh(0.1), M['tree'] - 0.05), (3, ping(0.07), M['tree'] + 0.1), (3, owl(0.03), M['tree'] + 0.2)]
e = place(3, 'c_5min', M['tree'] + 0.45)
M['sea'] = e + 0.35
X += [(3, swoosh(0.1), M['sea'] - 0.05), (3, ping(0.07), M['sea'] + 0.1), (3, bubbles(1.6, 0.05), M['sea'] + 0.1)]
e = place(3, 'd_5min', M['sea'] + 0.45)
M['crab'] = e + 0.35
X += [(3, swoosh(0.1), M['crab'] - 0.05), (3, ping(0.07), M['crab'] + 0.1), (3, crab(0.07), M['crab'] + 0.3)]
M['line'] = M['crab'] + 1.3
X += [(3, swoosh(0.1), M['line'] - 0.05), (3, steps(12, 0.13, 0.12), M['line'] + 0.1), (3, heli(4.5, 0.06), M['line'])]
e = place(3, 'n5', M['line'] + 0.35)
D.append(e + 0.5)

# 4 헬기 안 → 사흘? → 회상(돌 줄 3개 + 수식) → 체감 3일 → 불 왜 붙었지? → 고개 돌림 → 엔딩
e = place(4, 'r2', 0.4)
M['huh'] = e + 0.1
e = place(4, 'c_3days', e + 0.3)
M['flash'] = e + 0.2
X += [(4, flashback(0.09), M['flash'])]
for k in range(3): X += [(4, scratch_stone(0.12), M['flash'] + 0.45 + k * 0.28)]
X += [(4, scribble(0.8, 0.05), M['flash'] + 1.35), (4, ping(0.09), M['flash'] + 1.35)]
M['back'] = M['flash'] + 2.3
X += [(4, swoosh(0.08), M['back'] - 0.1)]
e = place(4, 'n6', M['back'] + 0.15)
e = place(4, 'd_end', e + 0.35)
M['h_turn'] = e + 0.15
X += [(4, turnhead(0.07), M['h_turn']), (4, turnhead(0.05), M['h_turn'] + 0.25)]
M['h_chip'] = M['h_turn'] + 0.8
X += [(4, ping(0.09), M['h_chip'])]
M['card'] = M['h_turn'] + 1.7
X += [(4, sparkle(0.08), M['card'])]
D.append(M['card'] + 2.3)
X += [(4, heli(D[-1], 0.05, 13), 0.0)]

nf = [round(d * 30) for d in D]
starts = [sum(nf[:i]) / 30 for i in range(len(nf))]; T = sum(nf) / 30
full = np.zeros(int((T + 2) * SR), np.float32)
def put(x, t):
    i = int(t * SR); j = min(len(full), i + len(x)); full[i:j] += x[:j - i]
for si, k, t in P: put(L[k] * (0.9 if k == 'g_why' else 1.0), starts[si] + t)
for si, x, t in X: put(x, starts[si] + t)
full = full[:int(T * SR)]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'audio/full.wav'], input=np.clip(full, -1, 1).astype(np.float32).tobytes(), check=True)
lines = [{'s': si, 'k': k, 't0': round(t, 3), 't1': round(t + dur[k], 3), 'who': WHO[k], 'parts': TXT[k]} for si, k, t in P]
json.dump({'durs': [n / 30 for n in nf], 'lines': lines, 'm': {k: round(v, 3) for k, v in M.items()}}, open('timing.json', 'w'), ensure_ascii=False, indent=1)
print('cuts',CUTS)
print('scenes', [round(n / 30, 2) for n in nf], 'total', round(T, 2))
for k in L: print(k, round(dur[k], 2))
