# 온 세상이 ESTP인데 외출 금지령이 떨어진다면? — 음성 자르기 + 장면 배치 + 효과음 → audio/full.wav, timing.json
exec(open('fx_base.py').read())
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x)

_cache = {}
def load(src):
    if src not in _cache:
        raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
        _cache[src] = np.frombuffer(raw, np.float32).copy()
    return _cache[src]
def quiet(x, t, w=0.25):  # t 근처(±w)에서 10ms 음량이 가장 작은 지점
    a = max(0, int((t - w) * SR)); b = min(len(x), int((t + w) * SR)); hop = int(0.01 * SR)
    best, bi = 1e9, int(t * SR)
    for i in range(a, max(a + 1, b - hop), hop):
        e = float(np.sqrt(np.mean(x[i:i + hop] ** 2)) + 1e-9)
        if e < best: best, bi = e, i + hop // 2
    return bi / SR
def qc(src, a, b, tempo=1.0, pitch=1.0, gain=1.0, radio=False, wa=0.12, wb=0.25):
    x = load(src)
    a2 = quiet(x, a, wa) if a > 0.05 else 0.0
    b2 = quiet(x, b, wb) if b < len(x) / SR - 0.05 else len(x) / SR
    seg = x[int(a2 * SR):int(b2 * SR)]
    # 앞뒤 무음 트림(말꼬리 보존)
    e = np.abs(seg); thr = 0.004
    nz = np.where(e > thr)[0]
    if len(nz):
        s = max(0, nz[0] - int(0.025 * SR)); en = min(len(seg), nz[-1] + int(0.15 * SR)); seg = seg[s:en]
    af = []
    if pitch != 1.0: af.append(f'asetrate={int(SR*pitch)},aresample={SR}')
    t2 = tempo / pitch
    if abs(t2 - 1) > 0.001: af.append(f'atempo={t2:.4f}')
    if radio: af.append('highpass=f=400,lowpass=f=3500,volume=1.5')
    if af:
        seg = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', ','.join(af), '-f', 'f32le', '-'],
                                           input=seg.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).copy()
    n = min(len(seg), int(0.012 * SR)); seg[:n] *= np.linspace(0, 1, n); seg[-n:] *= np.linspace(1, 0, n)
    return seg * gain

N, H, NB, DL, GD, MN = 'raw/nar.mp3', 'raw/hero.mp3', 'raw/nb.mp3', 'raw/deli.mp3', 'raw/guard.mp3', 'raw/mini.mp3'
T_N, T_D = 1.08, 1.05
L = {
 'n1': qc(N, 0.0, 4.54, 1.0),
 'n2': qc(N, 4.54, 8.12, T_N),
 'n3': qc(N, 8.12, 12.36, T_N),
 'n4': qc(N, 12.36, 17.0, T_N),
 'n5': qc(N, 17.0, 20.76, T_N),
 'n6': qc(N, 20.76, 25.39, 1.03),
 'm1': qc(MN, 0.0, 4.04, T_D),
 'm2': qc(MN, 4.6, 6.6, 1.0, gain=1.3),
 'h1': qc(H, 0.0, 1.55, T_D),
 'h2': qc(H, 1.62, 2.3, 1.0),
 'h3': qc(H, 2.45, 4.42, 1.0),
 'h4': qc(H, 4.45, 10.64, 1.1),
 'h5': qc(H, 10.64, 12.52, T_D),
 'h6': qc(H, 12.52, 14.6, 1.0),
 'h7': qc(H, 14.6, 15.3, 1.0),
 'b1': qc(NB, 0.12, 0.6, 1.0, gain=0.8),
 'b2': qc(NB, 1.07, 1.92, 1.0, gain=0.8),
 'b3': qc(NB, 1.92, 5.95, T_D),
 'b4': qc(NB, 5.98, 6.84, 1.0),
 'd1': qc(DL, 0.0, 2.55, T_D),
 'd2': qc(DL, 2.55, 3.85, 1.0),
 'd3': qc(DL, 4.98, 6.11, 1.0),
 'g1': qc(GD, 0.0, 6.43, 1.05, radio=True),
}
TXT = {
 'n1': ['온 세상이 ESTP인데,', '외출 금지령이 떨어진다면?'],
 'm1': ['"오늘부터 7일간,"', '"집 밖으로 한 발짝도 나가시면 안 됩니다."'],
 'h1': ['"…아 못 참겠다."'],
 'h2': ['"야!!!"'],
 'b1': ['"뭐!!!"'],
 'h3': ['"누가 더 크게 지르나 내기!!!"'],
 'b2': ['"콜!!!"'],
 'n2': ['외출은 금지됐지만,', '베란다는 집 안이었습니다.'],
 'd1': ['"택배 왔습니다~"', '"그럼 이만."'],
 'h4': ['"잠깐만요."', '"1층까지 누가 먼저 가나, 내기 하실래요?"', '"전 계단, 기사님은 엘리베이터."'],
 'd2': ['"…콜."'],
 'd3': ['"…한 판 더."'],
 'n3': ['그날 택배는 안 왔지만,', '기사님은 정말 즐거워 보였습니다.'],
 'g1': ['"103동! 화분 세 개 들었습니다!"', '"아~ 104동, 건조대 철봉 40개!"'],
 'n4': ['밖에 못 나가게 했더니,', '다들 밖에 있을 때보다 더 많이 움직였습니다.'],
 'b3': ['"경비실 순찰이 12분 간격이니까,"', '"3동 뒤편으로 돌아서—"'],
 'h5': ['"…그냥 나가면 되잖아."'],
 'b4': ['"…콜."'],
 'h6': ['"…근데 좀 짜릿하지 않냐?"'],
 'n5': ['추워서 못 나가게 한 건데,', '추운 게 재밌어졌습니다.'],
 'h7': ['"…장관님?"'],
 'm2': ['"…쉿. 나 3일째야."'],
 'n6': ['금지령 기간 7일, 지킨 사람 0명.', '발표한 사람 포함.'],
}
WHO = {'n': 'n', 'h': 'h', 'b': 'o', 'd': 'o', 'g': 'o', 'm': 'm'}
dur = {k: len(v) / SR for k, v in L.items()}

# ---------- 효과음 ----------
def wind(d, vol=0.05):
    n = int(d * SR); t = np.arange(n) / SR
    w = bp(rs.standard_normal(n), 300, 1800) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.31 * t) ** 2) * vol * 3
    f = min(n // 3, int(0.3 * SR)); w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f); return w
def blast(vol=0.3, d=1.2):  # 문 열자 한파 돌풍
    n = int(d * SR); w = bp(rs.standard_normal(n), 200, 3000) * env(n, 0.02, 0.5) * vol * 3; return w
def news(vol=0.07):  # 뉴스 속보 징글
    out = np.zeros(int(1.4 * SR))
    for k, f in enumerate([784, 988, 1175, 1568]):
        x = tone(f, 0.6, 0.25, vol, (0.4, 0.2)); i = int(k * 0.1 * SR); out[i:i + len(x)] += x[:len(out) - i]
    return out
def dingdong(vol=0.12):
    a = tone(988, 0.7, 0.35, vol, (0.2, 0.05)); b = tone(784, 0.9, 0.45, vol, (0.2, 0.05))
    out = np.zeros(int(1.4 * SR)); out[:len(a)] += a; i = int(0.45 * SR); out[i:i + len(b)] += b[:len(out) - i]; return out
def eldin(vol=0.1): return tone(1319, 0.8, 0.4, vol, (0.2, 0.05))
def hum(d, vol=0.03):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 70 * t) * 0.6 + lp(rs.standard_normal(n), 200) * 2) * vol
def creak(vol=0.08):
    n = int(0.5 * SR); t = np.arange(n) / SR; f = 300 + 120 * np.sin(2 * np.pi * 3 * t)
    return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(n, 0.01, 0.25) * vol * 0.4
def slam(vol=0.45):
    n = int(0.35 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (70 - 30 * t) * t) * 1.2 + lp(rs.standard_normal(n), 900)) * env(n, 0.002, 0.08) * vol
def whistle(vol=0.08, d=0.5):
    n = int(d * SR); t = np.arange(n) / SR; f = 2600 + 120 * np.sin(2 * np.pi * 28 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.02) * np.minimum(1, (d - t) / 0.05) * vol
def tick(vol=0.12): return click(vol)
def skid(vol=0.12, d=0.9):
    n = int(d * SR); return bp(rs.standard_normal(n), 2000, 8000) * env(n, 0.01, 0.35) * vol * 2
def glide(d, vol=0.03):
    n = int(d * SR); t = np.arange(n) / SR; return bp(rs.standard_normal(n), 1500, 6000) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.5 * t)) * vol
def freeze(vol=0.1):  # 얼어붙는 '쩡'
    n = int(0.9 * SR); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * t) for f in [1800, 2400, 3150]) / 3 * env(n, 0.002, 0.3) * vol + bp(rs.standard_normal(n), 4000, 9000) * env(n, 0.001, 0.05) * vol
def crowd(base, d, n=14, vol=0.35, spread=0.6):  # 대사를 피치·시간 흩어 겹쳐 함성으로
    out = np.zeros(int((d + 1.5) * SR))
    for k in range(n):
        p = rs.uniform(0.85, 1.25); x = base[k % len(base)]
        y = np.interp(np.arange(0, len(x), p), np.arange(len(x)), x)
        i = int(rs.uniform(0, spread) * SR); g = vol * rs.uniform(0.3, 0.8)
        out[i:i + len(y)] += y[:len(out) - i] * g
    out += lp(rs.standard_normal(len(out)), 1200) * 0.03 * env(len(out), 0.05, d * 0.6)
    return out
def puffs(k, vol=0.08): return swoosh(vol, 0.25, 300, 1500)

P = []; X = []; D = []; M = {}
def place(si, key, t): P.append((si, key, t)); return t + dur[key]

# 0 타이틀: 정부 브리핑 → 현관에서 얼어붙은 사람들
X += [(0, news(0.08), 0.0), (0, hum(4.5, 0.012), 0.0)]
# 제목 내레이션 없이 장관 대사로 바로 시작(지웅 결정 2026-12-04) — 제목은 화면에만
X += [(0, shutter(0.18), 0.9), (0, shutter(0.15), 2.0), (0, shutter(0.18), 3.2)]  # 기자 카메라 플래시
e = place(0, 'm1', 0.2)
M['frz'] = e + 0.15
X += [(0, freeze(0.12), M['frz'] + 0.05), (0, gasp(0.16), M['frz'] + 0.1), (0, ping(0.08), M['frz'] + 0.55)]
D.append(M['frz'] + 1.7)

# 1 3분 → 베란다 → 소리 지르기 내기 → 단지 전체 함성
X += [(1, steps(12, 0.2, 0.12), 0.1)] + [(1, tick(0.1), 0.15 + k * 0.12) for k in range(13)]
M['stop'] = 1.75
e = place(1, 'h1', M['stop'] + 0.05)
M['door'] = e + 0.15
X += [(1, swoosh(0.1, 0.35, 300, 1500), M['door']), (1, wind(20, 0.035), M['door'])]
e = place(1, 'h2', M['door'] + 0.55)
M['nb'] = e + 0.05
X += [(1, swoosh(0.08, 0.3, 300, 1500), M['nb'] - 0.25)]
e = place(1, 'b1', M['nb'] + 0.1)
e = place(1, 'h3', e + 0.2)
e = place(1, 'b2', e + 0.15)
M['roar'] = e + 0.15
X += [(1, crowd([L['h2'], L['b1'], L['b2']], 2.5, 18, 0.32, 1.2), M['roar'])]
X += [(1, swoosh(0.05, 0.3, 300, 1500), M['roar'] + k * 0.12) for k in range(6)]
M['db'] = M['roar'] + 0.9
X += [(1, ping(0.08), M['db'])]
e = place(1, 'n2', M['roar'] + 1.4)
D.append(e + 0.9)

# 2 택배: 초인종 → 내기 → 계단 vs 엘리베이터 → 1층 동시 → 한 판 더 → 단지 계단 레이스
X += [(2, dingdong(0.12), 0.05)]
M['open'] = 0.7
X += [(2, creak(0.08), M['open']), (2, click(0.2), M['open'] - 0.05)]
e = place(2, 'd1', 1.05)
e = place(2, 'h4', e + 0.2)
e = place(2, 'd2', e + 0.25)
M['race'] = e + 0.3
X += [(2, swoosh(0.1), M['race'] - 0.05), (2, steps(34, 0.085, 0.2), M['race']), (2, hum(2.9, 0.03), M['race'])]
M['arrive'] = M['race'] + 2.9
X += [(2, eldin(0.1), M['arrive']), (2, slam(0.25), M['arrive'] + 0.02)]
X += [(2, gasp(0.0), 0)]
e = place(2, 'd3', M['arrive'] + 0.75)
M['crowd'] = e + 0.25
X += [(2, steps(40, 0.06, 0.12), M['crowd']), (2, steps(40, 0.07, 0.1), M['crowd'] + 0.03), (2, crowd([L['h2'], L['b2']], 2.0, 10, 0.12, 2.0), M['crowd'] + 0.2)]
M['chip'] = M['crowd'] + 0.7
X += [(2, ping(0.08), M['chip'])]
e = place(2, 'n3', M['crowd'] + 0.35)
D.append(e + 0.85)

# 3 베란다 올림픽: 경비원 중계
X += [(3, wind(13, 0.025), 0.0), (3, whistle(0.07, 0.45), 0.1)]
e0 = 0.55
e = place(3, 'g1', e0)
gt = 1 / 1.05
M['pot'] = e0 + 1.05 * gt; M['bar'] = e0 + 3.8 * gt
X += [(3, thud(0.15), M['pot'] + 0.6)]
X += [(3, crowd([L['b2'], L['h2']], 1.2, 8, 0.1, 0.8), M['pot'] + 1.4)]
for k in range(5): X += [(3, swoosh(0.05, 0.2, 400, 1800), M['bar'] + k * 0.38)]
X += [(3, crowd([L['b2'], L['h2']], 1.2, 10, 0.12, 0.8), e - 0.4)]
M['wide'] = e + 0.15
X += [(3, ping(0.08), M['wide'] + 0.3)]
e = place(3, 'n4', M['wide'] + 0.35)
D.append(e + 0.85)

# 4 밤 탈출 작전 → 문 열자 1초 만에 꽁꽁 → 짜릿 → 풀장착 출격
X += [(4, hum(30, 0.006), 0.0)]
e = place(4, 'b3', 0.35)
e = place(4, 'h5', e + 0.2)
e = place(4, 'b4', e + 0.15)
M['toss'] = e + 0.15
X += [(4, swoosh(0.12, 0.4), M['toss'])]
M['open4'] = M['toss'] + 0.75
X += [(4, steps(5, 0.12, 0.15), M['toss'] + 0.1), (4, click(0.2), M['open4'] - 0.05), (4, blast(0.35, 1.1), M['open4']), (4, freeze(0.14), M['open4'] + 0.45)]
M['slam'] = M['open4'] + 1.05
X += [(4, slam(0.5), M['slam'])]
M['chip4'] = M['slam'] + 0.2
X += [(4, ping(0.07), M['chip4'])]
e = place(4, 'h6', M['slam'] + 1.3)
M['gear'] = e + 0.2
X += [(4, sparkle(0.08), M['gear'] - 0.15), (4, swoosh(0.1, 0.3), M['gear']), (4, swoosh(0.1, 0.3), M['gear'] + 0.2)]
M['run'] = M['gear'] + 0.7
X += [(4, click(0.2), M['run'] - 0.05), (4, blast(0.22, 1.0), M['run']), (4, steps(14, 0.07, 0.2), M['run']), (4, crowd([L['h2'], L['b2']], 1.0, 8, 0.15, 0.6), M['run'] + 0.1)]
e = place(4, 'n5', M['run'] + 0.4)
D.append(e + 0.8)

# 5 얼어붙은 분수 광장 → 썰매 정지 → 고글 → 장관 → 엔딩
X += [(5, wind(16, 0.02), 0.0), (5, glide(2.0, 0.04), 0.0)]
M['stop5'] = 1.5
X += [(5, skid(0.14, 0.9), M['stop5'] - 0.3)]
M['gog'] = M['stop5'] + 0.75
X += [(5, swoosh(0.07, 0.25), M['gog'])]
e = place(5, 'h7', M['gog'] + 0.55)
e = place(5, 'm2', e + 0.35)
M['pull'] = e + 0.2
X += [(5, glide(4.0, 0.025), M['pull'])]
e = place(5, 'n6', M['pull'] + 0.3)
M['end'] = e + 0.35
X += [(5, sparkle(0.08), M['end'])]
D.append(M['end'] + 2.6)

nf = [round(d * 30) for d in D]
starts = [sum(nf[:i]) / 30 for i in range(len(nf))]; T = sum(nf) / 30
full = np.zeros(int((T + 2) * SR), np.float32)
def put(x, t):
    i = int(t * SR); j = min(len(full), i + len(x));
    if j > i: full[i:j] += x[:j - i]
for si, k, t in P: put(L[k], starts[si] + t)
for si, x, t in X:
    end = starts[si] + nf[si] / 30; L_ = int((end - starts[si] - t) * SR)
    if L_ <= 0: continue
    y = x[:L_].copy(); f = min(len(y), int(0.15 * SR))
    if len(x) > L_: y[-f:] *= np.linspace(1, 0, f)
    put(y, starts[si] + t)
full = full[:int(T * SR)]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'audio/full.wav'], input=np.clip(full, -1, 1).astype(np.float32).tobytes(), check=True)
# 말풍선 입모양용 음량 곡선(50ms)
def envl(x):
    h = int(0.05 * SR); return [round(float(np.sqrt(np.mean(x[i:i + h] ** 2))), 4) for i in range(0, len(x), h)]
lines = [{'s': si, 'k': k, 't0': round(t, 3), 't1': round(t + dur[k], 3), 'who': WHO[k[0]], 'parts': TXT[k], 'env': envl(L[k])} for si, k, t in P]
json.dump({'durs': [n / 30 for n in nf], 'lines': lines, 'm': {k: round(v, 3) for k, v in M.items()}}, open('timing.json', 'w'), ensure_ascii=False)
print('scenes', [round(n / 30, 2) for n in nf], 'total', round(T, 2))
# 잘림 의심 검사
for k, x in L.items():
    h = int(0.03 * SR); a = 20 * np.log10(np.sqrt(np.mean(x[:h] ** 2)) + 1e-9); b = 20 * np.log10(np.sqrt(np.mean(x[-h:] ** 2)) + 1e-9)
    if b > -38 or (a > -38 and k not in ('n1', 'm1', 'h1', 'd1', 'g1')): print('잘림 의심', k, round(a, 1), round(b, 1), round(dur[k], 2))
