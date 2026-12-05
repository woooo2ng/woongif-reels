# 라곰 협업 2차: 온 세상이 ISFP인데 무인도에 떨어진다면? — 음성 자르기 + 장면 배치 + 효과음 → audio/full.wav, timing.json
exec(open('fx_base.py').read())

def cutp(src, a, b, tempo=1.0, pitch=1.0, radio=False, squeeze=False):
    af = f'atrim={max(0,a-0.03):.3f}:{b+0.06:.3f},asetpts=PTS-STARTPTS'
    if squeeze: af += ',silenceremove=stop_periods=-1:stop_duration=0.28:stop_threshold=-40dB:stop_silence=0.2'
    if pitch != 1.0: af += f',asetrate={int(SR*pitch)},aresample={SR}'
    t2 = tempo / pitch
    if abs(t2 - 1) > 0.001: af += f',atempo={t2:.4f}'
    if radio: af += ',highpass=f=500,lowpass=f=3200,acrusher=bits=10:mix=0.25,volume=1.6'
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', src, '-af', af, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy()
    n = min(len(x), int(0.02 * SR)); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    return x
def mixl(parts):
    n = max(len(p) for p, _ in parts); out = np.zeros(n + int(0.1 * SR), np.float32)
    for p, off in parts:
        i = int(off * SR); out[i:i + len(p)] += p[:len(out) - i] * 0.55
    return out

# 목소리(일본판): 내레이터 Sun-taro / 리더·주인공 Takeru / 구조대원 Sato / 전화 Nao / 본부장 Akio shima — 역할별 1테이크(raw/*.mp3)
L = {
 'n1': cutp('raw/nar.mp3', 0.00, 4.86, 1.12),
 'n2': cutp('raw/nar.mp3', 4.86, 8.68, 1.12),
 'n4': cutp('raw/nar.mp3', 8.68, 11.73, 1.12),
 'n5': cutp('raw/nar.mp3', 11.73, 15.05, 1.12),
 'l1': cutp('raw/tk.mp3', 0.00, 4.53, 1.08, squeeze=True),
 'l2': cutp('raw/tk.mp3', 4.53, 10.76, 1.08, squeeze=True),
 'l3': cutp('raw/tk.mp3', 10.76, 15.16, 1.08, squeeze=True),
 'l4': cutp('raw/tk.mp3', 15.16, 19.14, 1.08, squeeze=True),
 'j1': cutp('raw/tk.mp3', 19.14, 22.65, 1.0, squeeze=True),
 'k1': cutp('raw/sato.mp3', 0.00, 1.71, 1.1),
 'r1': cutp('raw/sato.mp3', 1.71, 5.74, 1.1, squeeze=True),
 'r2': cutp('raw/sato.mp3', 5.74, 9.30, 1.05, squeeze=True),
 'y1': cutp('raw/nao.mp3', 0.00, 3.02, 1.05, radio=True),
 'b1': cutp('raw/akio.mp3', 0.00, 1.50, 1.0),
}
# 군중 'はーい……' — 5개 목소리 × 피치 변형 겹치기
NE = [('raw/tk.mp3', 22.65, 23.78), ('raw/sato.mp3', 9.30, 10.50), ('raw/nao.mp3', 3.02, 3.96), ('raw/akio.mp3', 1.50, 2.42)]
L['c1'] = mixl([(cutp(s, a, b, 1.15, p), o) for (s, a, b), p, o in zip(NE * 2, [1, 1, 1, 1, 1.08, 0.93, 1.12, 0.9], [0, .03, .05, .02, .07, .04, .09, .06])])
TXT = {
 'n1': [''],
 'l1': ['「あの……とりあえず……', '生きないと、ですよね……？」'],
 'l2': ['「家づくりチーム……', '火おこしチーム……SOSチーム……', 'やりたい人だけで', 'いいので……」'],
 'c1': ['「はーい……」'],
 'n2': ['みんな、散らばりました。', '寝床を探しに。'],
 'j1': ['「……あ、まくら入ってる。', '……最高。」'],
 'k1': ['「みなさん、ご無事ですか！」'],
 'y1': ['「第二陣の救助隊、', '送りますか？」'],
 'b1': ['「……あしたにしよう。」'],
 'l3': ['「いかだ……できたんですけど……', '脱出……してみます……？」'],
 'c1b': ['「はーい……」'],
 'n4': ['いかだは、最高のベッドになりました。'],
 'r1': ['「あの……みなさん、', 'ヘリに……乗りますか……？」'],
 'l4': ['「あの……ハンモック……', '一回だけ、寝てみませんか……？」'],
 'r2': ['「……これ、なんで', 'こんなに楽なんですか？」'],
 'n5': ['こうして、無人島の人口は増えました。'],
}
WHO = {'n1': 'n', 'n2': 'n', 'n4': 'n', 'n5': 'n', 'y1': 'f', 'r1': 'f', 'r2': 'f', 'k1': 'f'}
L['c1b'] = L['c1']
dur = {k: len(v) / SR for k, v in L.items()}

# ---------- 추가 효과음 ----------
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def waves(d, vol=0.05, per=3.2):
    n = int(d * SR); t = np.arange(n) / SR
    w = bp(rs.standard_normal(n), 250, 2500) * (0.35 + 0.65 * np.sin(np.pi * ((t / per) % 1)) ** 2) * vol * 2
    f = min(n // 3, int(0.4 * SR)); w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f); return w
def storm(d, vol=0.12):
    n = int(d * SR); w = lp(rs.standard_normal(n), 700) * vol * 3
    f = int(0.3 * SR); w[-f:] *= np.linspace(1, 0, f); return w
def thunder(vol=0.4):
    n = int(1.6 * SR); return lp(rs.standard_normal(n), 300) * env(n, 0.01, 0.5) * vol * 4
def lowbat(vol=0.12):
    return np.concatenate([tone(880, 0.12, 0.05, vol), np.zeros(int(0.06 * SR)), tone(660, 0.18, 0.08, vol)])
def poweroff(vol=0.15):
    n = int(0.5 * SR); t = np.arange(n) / SR; f = 700 - 600 * t / 0.5
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, 0.25) * vol
def plane(d, vol=0.06):
    n = int(d * SR); t = np.arange(n) / SR; w = lp(rs.standard_normal(n), 900) * vol * 3
    return w * np.sin(np.pi * t / d)
def heli(d, vol=0.18, rate=11):
    n = int(d * SR); t = np.arange(n) / SR
    chop = (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * rate * t))) * np.exp(-((t * rate) % 1) * 4)
    w = lp(rs.standard_normal(n), 500) * chop * vol * 4
    a = int(0.8 * SR); w[:a] *= np.linspace(0, 1, a) ** 2; return w
def fire(d, vol=0.05):
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.05:
        x = click(vol * rs.uniform(0.4, 1.2)); i = int(t * SR); out[i:i + len(x)] += x[:len(out) - i]; t += rs.uniform(0.04, 0.2)
    return out + lp(rs.standard_normal(len(out)), 400) * vol
def static(d, vol=0.04):
    n = int(d * SR); return bp(rs.standard_normal(n), 1500, 6000) * vol
def marimba(d, vol=0.05, bpm=96):  # BGM 없음(일반편 규칙): 무음 반환
    return np.zeros(int(d * SR))
def marimba_unused(d, vol=0.05, bpm=96):
    n = int(d * SR); out = np.zeros(n); beat = 60 / bpm
    mel = [523, 587, 659, 784, 880, 784, 659, 587, 659, 784, 1047, 880, 784, 659, 587, 523]
    bass = [131, 131, 196, 196, 175, 175, 196, 196]
    k = 0; t = 0.0
    while t < d:
        i = int(t * SR)
        b = tone(bass[(k // 4) % 8], beat * 0.9, 0.25, vol * 0.8, (0.2, 0.05)); out[i:i + len(b)] += b[:max(0, n - i)]
        if k % 2 == 0 or mel[k % 16] > 700:
            m = tone(mel[k % 16], beat * 0.8, 0.13, vol, (0.25, 0.08)); out[i:i + len(m)] += m[:max(0, n - i)]
        t += beat / 2; k += 1
    f = int(0.4 * SR); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out

# ---------- 장면 배치 (장면 시작 기준 초) ----------
P = []; X = []; D = []
def place(si, key, t): P.append((si, key, t)); return t + dur[key]

# 0 타이틀: 폭풍우 난파 → 해변에 떠밀려옴 → 리더 "일단 살아남아야 합니다!"
X += [(0, storm(2.6), 0.0), (0, thunder(), 0.3), (0, waves(5.5, 0.06), 2.0), (0, thud(0.25), 2.3), (0, thud(0.2), 2.6)]
e = place(0, 'n1', 0.25)
e = place(0, 'l1', e + 0.3)
D.append(e + 0.9)
# 1 팀 나누기 → "네!" → 컷: 전원 누움
X += [(1, waves(8.0, 0.04), 0.0)]
e = place(1, 'l2', 0.3)
e = place(1, 'c1', e + 0.15)
CUT1 = e + 0.35
X += [(1, swoosh(0.1), CUT1 - 0.1), (1, thud(0.2), CUT1 + 0.2)]
e = place(1, 'n2', CUT1 + 0.35)
D.append(e + 0.9)
# 2 SOS 꾸미기 + 감성 해먹 (BGM)
X += [(2, waves(5.6, 0.035), 0.0), (2, marimba(5.6, 0.05), 0.0)] + [(2, swoosh(0.05, 0.18, 1500, 5000), x) for x in (0.3, 0.55, 0.85, 1.1, 1.4, 1.65)] + [(2, thud(0.22), 2.2), (2, sparkle(0.07), 3.2), (2, sparkle(0.06), 5.0)]
D.append(5.6)
# 3 뗏목 완성! 탈출한다! → "네!" → 바다로 밀기 → 위에서 다 누워 잠 → 파도에 밀려 해변으로 복귀
X += [(3, waves(8.8, 0.04), 0.0)]
e = place(3, 'l3', 0.3)
e = place(3, 'c1b', e + 0.1)
T_PUSH = e + 0.35
X += [(3, steps(6, 0.1), T_PUSH), (3, swoosh(0.12), T_PUSH + 0.5), (3, splash(0.22), T_PUSH + 0.75), (3, marimba(4.8, 0.045), T_PUSH + 1.2)]
e = place(3, 'n4', T_PUSH + 1.7)
T_LAND = e + 0.4
X += [(3, thud(0.3), T_LAND), (3, splash(0.1), T_LAND)]
D.append(T_LAND + 1.1)
T_SHOT = T_PUSH
# 4 무인도 3일째 — 비행기 지나감, 손가락만 까딱
X += [(4, waves(5.3, 0.03), 0.0), (4, marimba(5.3, 0.04), 0.0), (4, plane(3.8), 0.9)]
D.append(5.3)
# 5 (제품) 떠밀려온 가방 → 잡동사니(모자·오리·우쿨렐레)를 하나씩 집어 감 → 주인공은 클렌저를 고름 → 빗물 세수 → "…살 것 같다."
def squeak(vol=0.12):
    n = int(0.18 * SR); t = np.arange(n) / SR; f = 1400 + 500 * np.sin(np.pi * t / 0.18)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.005, 0.08) * vol
def strum(vol=0.09):
    out = np.zeros(int(0.9 * SR))
    for k, f in enumerate([392, 523, 659, 880]):
        x = tone(f, 0.8, 0.35, vol, (0.4, 0.15)); i = int(k * 0.025 * SR); out[i:i + len(x)] += x[:len(out) - i]
    return out
F = 1.5  # 가방이 떠내려오는 시간만큼 뒤로
X += [(5, waves(9.5, 0.04), 0.0), (5, splash(0.08), 0.4), (5, splash(0.06), 1.2), (5, thud(0.25), 2.1), (5, gasp(0.12), 2.3), (5, thud(0.2), 2.45), (5, click(0.35), 2.55),
      (5, swoosh(0.08, 0.3), 2.0 + F), (5, poof(0.08), 2.35 + F), (5, swoosh(0.08, 0.3), 2.35 + F), (5, squeak(), 2.7 + F), (5, swoosh(0.08, 0.3), 2.7 + F), (5, strum(), 3.05 + F), (5, strum(0.07), 3.45 + F), (5, click(0.2), 3.55 + F)]
e = place(5, 'j1', 5.15)
X += [(5, swoosh(0.08, 0.3), 5.0), (5, thud(0.18), e - 0.9), (5, sparkle(0.06), e + 0.1)]
D.append(e + 1.0)
# 6 의욕 충전 → SOS 완성·불 → 헬기 → "모두 무사하십니까!"
X += [(6, waves(7.5, 0.03), 0.0), (6, gasp(0.18), 0.2), (6, steps(8, 0.09), 0.7), (6, swoosh(0.12), 1.6), (6, fire(5.2), 2.2), (6, heli(4.8), 2.6), (6, thud(0.3), 4.6), (6, thud(0.3), 4.8)]
e = place(6, 'k1', 5.1)
D.append(e + 0.9)
# 7 구조대: "헬기에 타실래요…?" → 아무도 안 움직임 → ISFP "해먹 한 번만 누워 보실래요…?" → 구조대장 해먹에 누움 "…이거 왜 이렇게 편해요?" → 대원들 해먹 줄 서다 하나씩 눕기 → "구조대도 ISFP였거든요." → 인구 47→52
def creak(vol=0.06):
    n = int(0.5 * SR); t = np.arange(n) / SR; f = 300 + 80 * np.sin(2 * np.pi * 3 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.5) * vol
X += [(7, waves(14.0, 0.035), 0.0), (7, marimba(14.0, 0.04), 0.0)]
e = place(7, 'r1', 0.3)
T_SILENT = e
e = place(7, 'l4', e + 0.3)
T_GO = e + 0.15
X += [(7, steps(5, 0.12), T_GO), (7, thud(0.2), T_GO + 0.75), (7, creak(), T_GO + 0.85), (7, creak(), T_GO + 1.6)]
e = place(7, 'r2', T_GO + 0.95)
T_DOWN = e + 0.1
S0 = T_DOWN + 0.15; SL = 0.9  # 해먹 차례대로: 한 사람당 0.9초
X += [(7, steps(6, 0.1, 0.18), T_GO + 1.0)] + [(7, creak(0.05), S0 + k * SL + 0.3) for k in range(5)] + [(7, steps(3, 0.1, 0.12), S0 + k * SL) for k in range(5)]
e = place(7, 'n5', T_DOWN + 0.6)
X += [(7, ping(0.12), e + 0.05)]
D.append(max(e + 0.9, S0 + 4.7))
TM7 = dict(silent=T_SILENT, go=T_GO, down=T_DOWN, s0=S0, sl=SL)
# 8 쿠키: 구조본부 — 소파에 누운 본부장 폰이 울림 → 누운 채 받음 → "2차 구조대 보낼까요?" → "…내일 보내자." → 뚝
def ring(vol=0.1):
    out = np.zeros(int(1.0 * SR))
    for k in range(8):
        x = tone([1320, 1660][k % 2], 0.05, 0.02, vol, (0.2, 0.0)); i = int(k * 0.055 * SR); out[i:i + len(x)] += x
    return out
X += [(8, ring(), 0.2), (8, ring(), 0.95), (8, click(0.3), 1.5)]
e = place(8, 'y1', 1.7)
e = place(8, 'b1', e + 0.45)
X += [(8, click(0.25), e + 0.35), (8, tone(440, 0.25, 0.1, 0.06), e + 0.4), (8, sparkle(0.07), e + 1.3)]
D.append(e + 3.2)  # 끝: 팔로우 엔딩 카드
nf = [round(d * 30) for d in D]
starts = [sum(nf[:i]) / 30 for i in range(len(nf))]; T = sum(nf) / 30
full = np.zeros(int((T + 1) * SR), np.float32)
def put(x, t):
    i = int(t * SR); j = min(len(full), i + len(x)); full[i:j] += x[:j - i]
for si, k, t in P: put(L[k], starts[si] + t)
for si, x, t in X: put(x, starts[si] + t)
full = full[:int(T * SR)]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'audio/full.wav'], input=np.clip(full, -1, 1).astype(np.float32).tobytes(), check=True)
lines = [{'s': si, 'k': k, 't0': round(t, 3), 't1': round(t + dur[k], 3), 'who': WHO.get(k, 'i'), 'parts': TXT[k]} for si, k, t in P]
json.dump({'durs': [n / 30 for n in nf], 'lines': lines, 'cut1': CUT1, 'shot': T_SHOT, 'tm7': TM7}, open('timing.json', 'w'), ensure_ascii=False, indent=1)
print('scenes', [round(n / 30, 2) for n in nf], 'total', round(T, 2))
print({k: round(v, 2) for k, v in dur.items()})
