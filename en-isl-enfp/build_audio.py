# 온 세상이 ENFP인데 무인도에 떨어진다면? — 음성 자르기(단어 타임스탬프) + 장면 배치 + 효과음 → audio/full.wav, timing.json
exec(open('fx_base.py').read())
from scipy.signal import butter, sosfilt
TEMPO = float(os.environ.get('TEMPO', '1.15'))
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def cutp(src, a, b, tempo=None, pitch=1.0, radio=False):
    tempo = TEMPO if tempo is None else tempo
    af = f'atrim={max(0,a-0.03):.3f}:{b+0.08:.3f},asetpts=PTS-STARTPTS'
    if pitch != 1.0: af += f',asetrate={int(SR*pitch)},aresample={SR}'
    t2 = tempo / pitch
    if abs(t2 - 1) > 0.001: af += f',atempo={t2:.4f}'
    if radio: af += ',highpass=f=450,lowpass=f=3000,acrusher=bits=10:mix=0.2,volume=1.7'
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', src, '-af', af, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy()
    n = min(len(x), int(0.02 * SR)); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    return x
def mixl(parts):  # [(배열, 시작오프셋)] 겹치기 → 떼창
    n = max(len(p) + int(o * SR) for p, o in parts); out = np.zeros(n, np.float32)
    for p, o in parts:
        i = int(o * SR); out[i:i + len(p)] += p * 0.5
    return out
# ---------- 효과음 ----------
def waves(d, vol=0.05, per=3.2):
    n = int(d * SR); t = np.arange(n) / SR
    w = bp(rs.standard_normal(n), 250, 2500) * (0.35 + 0.65 * np.sin(np.pi * ((t / per) % 1)) ** 2) * vol * 2
    f = min(n // 3, int(0.4 * SR)); w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f); return w
def storm(d, vol=0.12):
    n = int(d * SR); w = lp(rs.standard_normal(n), 700) * vol * 3
    f = int(0.4 * SR); w[-f:] *= np.linspace(1, 0, f); return w
def thunder(vol=0.4):
    n = int(1.6 * SR); return lp(rs.standard_normal(n), 300) * env(n, 0.01, 0.5) * vol * 4
def heli(d, vol=0.18, rate=11):
    n = int(d * SR); t = np.arange(n) / SR
    chop = (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * rate * t))) * np.exp(-((t * rate) % 1) * 4)
    w = lp(rs.standard_normal(n), 500) * chop * vol * 4
    a = int(0.8 * SR); w[:a] *= np.linspace(0, 1, a) ** 2; f = int(0.5 * SR); w[-f:] *= np.linspace(1, 0, f); return w
def horn(vol=0.14, d=1.4):  # 뱃고동 '뿌우~'
    n = int(d * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 98 * t) + 0.6 * np.sin(2 * np.pi * 147 * t) + 0.3 * np.sin(2 * np.pi * 196 * t)) * np.minimum(1, t / 0.12) * np.minimum(1, (d - t) / 0.35) * vol
def static(d, vol=0.05):
    n = int(d * SR); x = bp(rs.standard_normal(n), 1500, 6000) * vol; f = int(0.05 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
def radio_click(vol=0.2): return np.concatenate([click(vol), static(0.18, 0.06)])
def crickets(d, vol=0.03):
    out = np.zeros(int(d * SR)); t = 0.1
    while t < d - 0.3:
        for k in range(3):
            x = tone(4200, 0.03, 0.01, vol, (0.0, 0.0)); i = int((t + k * 0.045) * SR); out[i:i + len(x)] += x[:len(out) - i]
        t += rs.uniform(0.35, 0.6)
    return out
def fire(d, vol=0.04):
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.05:
        x = click(vol * rs.uniform(0.4, 1.2)); i = int(t * SR); out[i:i + len(x)] += x[:len(out) - i]; t += rs.uniform(0.05, 0.22)
    return out + lp(rs.standard_normal(len(out)), 400) * vol
def sadpiano(d, vol=0.06):  # 슬픈 BGM (단조 아르페지오)
    n = int(d * SR); out = np.zeros(n); notes = [220, 262, 330, 262, 196, 247, 294, 247, 175, 220, 262, 220]
    t = 0.0; k = 0
    while t < d:
        x = tone(notes[k % 12], 1.2, 0.6, vol, (0.25, 0.05)); i = int(t * SR); out[i:i + len(x)] += x[:max(0, n - i)]; t += 0.4; k += 1
    f = int(0.3 * SR); out[:f] *= np.linspace(0, 1, f); return out
def scratchrec(vol=0.18):  # 음악 뚝
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 900 * np.exp(-t * 8) + 100
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.12) * vol + bp(rs.standard_normal(n), 800, 4000) * env(n, 0.002, 0.08) * vol * 0.5
def marimba(d, vol=0.05, bpm=118):  # 신나는 섬 BGM
    n = int(d * SR); out = np.zeros(n); beat = 60 / bpm
    mel = [523, 659, 784, 880, 784, 659, 784, 1047, 880, 784, 659, 587, 659, 784, 880, 1047]
    bass = [131, 131, 175, 175, 196, 196, 165, 165]
    k = 0; t = 0.0
    while t < d:
        i = int(t * SR)
        b = tone(bass[(k // 4) % 8], beat * 0.9, 0.25, vol * 0.8, (0.2, 0.05)); out[i:i + len(b)] += b[:max(0, n - i)]
        m = tone(mel[k % 16], beat * 0.6, 0.12, vol, (0.25, 0.08)); out[i:i + len(m)] += m[:max(0, n - i)]
        t += beat / 2; k += 1
    f = int(0.4 * SR); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out
def warm(d, vol=0.04):  # 따뜻한 밤 기타
    n = int(d * SR); out = np.zeros(n); notes = [262, 330, 392, 523, 392, 330, 294, 349, 440, 587, 440, 349]
    t = 0.0; k = 0
    while t < d:
        x = tone(notes[k % 12], 1.0, 0.5, vol, (0.3, 0.1)); i = int(t * SR); out[i:i + len(x)] += x[:max(0, n - i)]; t += 0.3; k += 1
    f = int(0.3 * SR); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out
def popper(vol=0.3):  # 폭죽 '팡'
    n = int(0.3 * SR); return bp(rs.standard_normal(n), 300, 5000) * env(n, 0.001, 0.05) * vol * 2
def giggle(vol=0.05, d=1.2):  # 킥킥 (짧은 높은 톤 반복)
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.1:
        x = tone(rs.uniform(700, 1000), 0.06, 0.02, vol, (0.5, 0.2)); i = int(t * SR); out[i:i + len(x)] += x[:len(out) - i]; t += rs.uniform(0.08, 0.16)
    return out
def whistle(d=2.6, vol=0.06):  # 어색한 휘파람 (멜로디)
    out = np.zeros(int(d * SR)); notes = [784, 880, 988, 880, 784, 659, 784, 0, 784, 880, 1047, 988]; t = 0.0; k = 0
    while t < d - 0.2:
        f = notes[k % len(notes)]
        if f:
            n = int(0.2 * SR); tt = np.arange(n) / SR; x = np.sin(2 * np.pi * (f + 12 * np.sin(2 * np.pi * 6 * tt)) * tt) * np.sin(np.linspace(0, np.pi, n)) * vol
            x = x + bp(rs.standard_normal(n), f * 0.8, f * 1.3) * 0.15 * vol * np.sin(np.linspace(0, np.pi, n)); i = int(t * SR); out[i:i + n] += x[:len(out) - i]
        t += 0.22; k += 1
    return out
def ding(vol=0.1): return tone(1568, 0.5, 0.2, vol, (0.2, 0.05))

# ---- English voices: narrator Liam / ENFP1 Kate / ENFP2 Brooks / leader Jerry B. / chorus Rose / rescuer Nelson ----
def quiet(src, e, s_):
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',src,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    x = np.frombuffer(raw, np.float32); fr = int(0.005*SR)
    lo, hi = int(e*SR)//fr, max(int(e*SR)//fr+1, int(s_*SR)//fr)
    r = [np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(lo, hi+1)]
    return (lo + int(np.argmin(r)))*fr/SR
def cutq(src, a, b, tempo=1.0, radio=False, target=0.125):
    af = f'atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS'
    if abs(tempo-1) > 0.001: af += f',atempo={tempo:.4f}'
    if radio: af += ',highpass=f=450,lowpass=f=3000,acrusher=bits=10:mix=0.2,volume=1.7'
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',src,'-af',af,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    x = np.frombuffer(raw, np.float32).copy()
    nz = np.where(np.abs(x) > 0.006)[0]
    if len(nz): x = x[max(0, nz[0]-int(0.04*SR)): nz[-1]+int(0.08*SR)].copy()
    act = x[np.abs(x) > 0.02]; rms = np.sqrt(np.mean(act**2)) if len(act) else 0.1
    x *= min(target/rms, 0.97/np.abs(x).max())
    n = min(len(x), int(0.012*SR)); x[:n] *= np.linspace(0,1,n); x[-n:] *= np.linspace(1,0,n)
    return x
SRC = {'n':'raw/nar.mp3','a':'raw/a.mp3','b':'raw/b.mp3','l':'raw/l.mp3','c':'raw/c.mp3','r':'raw/r.mp3'}
ITEMS = {  # (key, first word start, last word end) from TTS word times
 'n': [('n1',0,4.88),('n2',4.96,9.76),('n3b',9.84,15.44),('n4',15.547,20.0),('n6a',20.12,25.84),('n6b',25.92,29.2),('n7',29.32,33.84)],
 'a': [('a_cry',0,1.88),('a_seo',1.92,5.48),('a_first',5.76,7.92),('a_again',8.0,8.88),('ch_yes_a',9.04,10.64),('ch_go_a',10.72,11.6)],
 'b': [('b_movie',0,2.4),('b_nado',2.64,3.28),('b_morning',3.84,5.72),('b_happy',6.0,7.88),('ch_yes_b',8.08,9.36),('ch_go_b',9.44,10.32)],
 'l': [('l1',0,3.68),('l2',3.92,5.12),('l3',5.6,8.2),('ch_yes_l',8.4,10.16),('ch_go_l',10.24,11.28)],
 'c': [('ch_yes_c',0,1.76),('ch_go_c',1.88,3.12)],
 'r': [('r1',0,2.64),('r2',2.72,5.72),('r3',6.0,10.6),('r6',10.88,11.6),('r7',12.08,12.96)],
}
RADIO = {'r2', 'r3'}
L = {}
for w, items in ITEMS.items():
    src = SRC[w]
    cuts = [0.0] + [quiet(src, items[i][2], items[i+1][1]) for i in range(len(items)-1)] + [10**4]
    for i,(k,_,_) in enumerate(items):
        L[k] = cutq(src, cuts[i], cuts[i+1], 1.12, radio=(k in RADIO))
def chorus(yes):
    key = 'ch_yes_' if yes else 'ch_go_'
    parts = []
    for j, w in enumerate('abcl'):
        x = L[key+w]; parts.append((x, [0, 0.05, 0.09, 0.03][j]))
        if j != 2:
            pf = [1.08, 0.94, 1.12, 0.9][j]
            y = subprocess.check_output(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'asetrate={int(SR*pf)},aresample={SR},atempo={1/pf:.4f}','-f','f32le','-ac','1','-ar',str(SR),'-'], input=x.astype(np.float32).tobytes())
            parts.append((np.frombuffer(y, np.float32).copy(), [0.07, 0.12, 0.02, 0.1][j]))
    m = mixl(parts); m *= 0.125/ max(1e-6, np.sqrt(np.mean(m[np.abs(m)>0.02]**2))); m *= min(1, 0.97/np.abs(m).max()); return m
L['g_matja'] = chorus(True); L['g_gaja'] = chorus(False)
TXT = {
 'n1': ['What if everyone was ENFP…', 'and got stranded on a desert island?'],
 'a_cry': ['"What do we do now…?"'],
 'b_movie': ['"…Wait. Doesn\'t this', 'feel like a movie?"'],
 'g_matja': ['"Oh my god, yes!!"'],
 'n2': ['Being stranded took four seconds', "to turn into a story they'd tell for life."],
 'l1': ['"Two of you, scout the island!"', '"The rest, guard the luggage!"'],
 'b_nado': ['"…I\'ll go too."'],
 'a_seo': ['"I\'d be so sad if you guys', 'did something fun without me!"'],
 'l2': ['"…Hey, wait for me!"'],
 'n3b': ['Two people were supposed to scout.', 'All seven went.', 'And the luggage? The ocean took it.'],
 'l3': ['"Big day tomorrow,', 'so let\'s get to sleep early!"'],
 'a_first': ['"…Wait, who was your first crush?"'],
 'b_morning': ['"…Wow, it\'s morning already?"'],
 'n4': ['"Okay, we\'re sleeping for real now"', 'was said twenty-three times.'],
 'r1': ['"I\'m here to rescue you."', '"No questions."'],
 'r2': ['"HQ, seven survivors secured."', '"Over."'],
 'r3': ['"HQ, the survivors are…"', '"asking for my MBTI."'],
 'n6a': ['For eight minutes, the rescuer gave up', 'his name, his MBTI,', 'and his entire love life.'],
 'n6b': ['And when it was time to say goodbye,', 'he cried the most.'],
 'r6': ['"…Don\'t go."'],
 'b_happy': ['"…That place was so much fun."'],
 'a_again': ['"Wanna go back?"'],
 'g_gaja': ['"Let\'s go!!"'],
 'n7': ['Three days after the rescue,', 'they went back to the island.', 'On their own, this time.'],
 'r7': ['"…Again?"'],
}
WHO = {k: ('n' if k[0] == 'n' else 'f' if k[0] == 'r' else 'e') for k in TXT}
dur = {k: len(v) / SR for k, v in L.items()}

P = []; X = []; D = []; M = {}
def place(si, key, t): P.append((si, key, t)); return t + dur[key]

# 0 타이틀: 폭풍 해변 → 오열 → "근데 이거 영화 같지 않아?" → 헐 맞아!! → 바다로
X += [(0, storm(3.0), 0.0), (0, thunder(), 0.2), (0, waves(14, 0.05), 0.5)]
e = place(0, 'n1', 0.25)
X += [(0, sadpiano(4.2, 0.05), 2.2)]
M['cry0'] = e + 0.05
e = place(0, 'a_cry', e + 0.15)
M['real'] = e + 0.1
X += [(0, gasp(0.12), M['real'])]
e = place(0, 'b_movie', e + 0.2)
M['cheer'] = e + 0.1
X += [(0, scratchrec(0.14), M['cheer'] - 0.05), (0, sparkle(0.08), M['cheer'])]
e = place(0, 'g_matja', M['cheer'])
X += [(0, marimba(6.5, 0.045), M['cheer'] + 0.3), (0, steps(16, 0.12, 0.14), e + 0.1)]
M['run'] = e + 0.1
e = place(0, 'n2', e + 0.25)
M['splash'] = e - 1.4
X += [(0, splash(0.18), M['splash']), (0, splash(0.14), M['splash'] + 0.25)]
D.append(e + 0.5)

# 1 정찰대 2명 → 7명 → 몇 시간 뒤 돌아오니 짐이 바다로 떠내려감
X += [(1, waves(14, 0.035), 0.0), (1, marimba(7.5, 0.03), 0.0)]
e = place(1, 'l1', 0.3)
M['go'] = e - 0.5
X += [(1, steps(10, 0.14, 0.12), M['go'])]
M['f1'] = e + 0.15
e = place(1, 'b_nado', e + 0.2)
M['f2'] = e + 0.05
e = place(1, 'a_seo', e + 0.15)
M['f3'] = e - 0.4
M['lead'] = e + 0.75
e = place(1, 'l2', e + 0.25)
X += [(1, steps(8, 0.11, 0.14), e)]
M['later'] = e + 0.6
X += [(1, swoosh(0.1), M['later'] - 0.1), (1, steps(14, 0.13, 0.12), M['later'] + 0.2), (1, giggle(0.04, 1.0), M['later'] + 0.2)]
M['freeze'] = M['later'] + 1.5
X += [(1, scratchrec(0.14), M['freeze']), (1, gasp(0.12), M['freeze'] + 0.1), (1, splash(0.08), M['freeze'] + 0.6)]
e = place(1, 'n3b', M['freeze'] + 0.5)
D.append(e + 0.6)

# 2 첫날 밤 모닥불 → "이제 자자" → 첫사랑? → 몽타주 → 아침
X += [(2, fire(20, 0.035), 0.0), (2, waves(20, 0.02), 0.0)]
e = place(2, 'l3', 0.3)
M['close'] = e + 0.1
X += [(2, crickets(1.6, 0.03), M['close'])]
e = place(2, 'a_first', M['close'] + 1.0)
M['up'] = e + 0.05
X += [(2, swoosh(0.14, 0.3), M['up']), (2, thud(0.22), M['up'] + 0.12)]
X += [(2, warm(3.6, 0.04), M['up'] + 0.3)]
M['dawn'] = M['up'] + 2.6
X += [(2, sparkle(0.06), M['dawn'])]
e = place(2, 'b_morning', M['dawn'] + 0.5)
e = place(2, 'n4', e + 0.2)
D.append(e + 0.5)

# 3 깜짝 생일파티 — 지웅 결정으로 뺌 (길이 0, 렌더·합치기에서 제외)
D.append(0.0)

# 4 구조: 헬기 → 무전(확보. 이상. → MBTI 물어봄) → 질문 폭탄 → 몽타주로 친해짐(내레이션) → 헤어질 때 오열
X += [(4, waves(30, 0.02), 0.0), (4, heli(3.2, 0.2), 0.0), (4, thud(0.3), 1.2)]
M['land'] = 1.2
e = place(4, 'r1', 1.5)
M['in'] = e + 0.2
M['m1'] = M['in'] + 0.1
X += [(4, radio_click(), M['m1'] + 0.15)]
e = place(4, 'r2', M['m1'] + 0.35)
M['m3'] = e + 0.2
X += [(4, swoosh(0.08), M['m3'] - 0.05), (4, radio_click(), M['m3'] + 0.15)]
e = place(4, 'r3', M['m3'] + 0.35)
M['ask'] = e + 0.1
X += [(4, ping(0.09), M['ask'] + k * 0.18) for k in range(4)]
M['m5'] = M['ask'] + 1.6
X += [(4, swoosh(0.1), M['m5'] - 0.05), (4, marimba(5.5, 0.035, 132), M['m5'])]
e = place(4, 'n6a', M['m5'] + 0.15)
M['m8'] = M['m5'] + 2.2
X += [(4, thud(0.18), M['m8']), (4, sparkle(0.06), M['m8'] + 0.1)]
X += [(4, heli(e - M['in'] + 0.3, 0.06, 13), M['in'])]
M['bye'] = e + 0.15
X += [(4, sadpiano(4.0, 0.04), M['bye']), (4, steps(10, 0.15, 0.1), M['bye'])]
e = place(4, 'n6b', M['bye'] + 0.2)
e = place(4, 'r6', e + 0.2)
D.append(e + 0.6)

# 5 카페 재회 → 회상 → 또 갈래? → 자진 재입도 → "…또요?" → 엔딩 카드
X += [(5, warm(2.6, 0.035), 0.0)]
e = place(5, 'b_happy', 0.35)
M['flash'] = e + 0.1
X += [(5, swoosh(0.1), M['flash']), (5, horn(0.06, 0.9), M['flash'] + 0.2), (5, swoosh(0.08), M['flash'] + 0.8), ]
M['back'] = M['flash'] + 1.5
e = place(5, 'a_again', M['back'] + 0.2)
e = place(5, 'g_gaja', e + 0.1)
M['beach'] = e + 0.15
X += [(5, marimba(8, 0.04), M['beach']), (5, waves(10, 0.04), M['beach']), (5, splash(0.12), M['beach'] + 1.2)]
e = place(5, 'n7', M['beach'] + 0.35)
M['heli'] = e - 0.6
X += [(5, heli(3.5, 0.12), M['heli'])]
e = place(5, 'r7', e + 0.25)
M['card'] = e + 0.5
X += [(5, sparkle(0.08), M['card'])]
D.append(e + 2.3)

nf = [round(d * 30) for d in D]
starts = [sum(nf[:i]) / 30 for i in range(len(nf))]; T = sum(nf) / 30
full = np.zeros(int((T + 1) * SR), np.float32)
def put(x, t):
    i = int(t * SR); j = min(len(full), i + len(x)); full[i:j] += x[:j - i]
for si, k, t in P: put(L[k] * (0.85 if k.startswith('g_') else 1.0), starts[si] + t)
for si, x, t in X: put(x, starts[si] + t)
full = full[:int(T * SR)]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'audio/full.wav'], input=np.clip(full, -1, 1).astype(np.float32).tobytes(), check=True)
lines = [{'s': si, 'k': k, 't0': round(t, 3), 't1': round(t + dur[k], 3), 'who': WHO[k], 'parts': TXT[k]} for si, k, t in P]
json.dump({'durs': [n / 30 for n in nf], 'lines': lines, 'm': {k: round(v, 3) for k, v in M.items()}}, open('timing.json', 'w'), ensure_ascii=False, indent=1)
print('scenes', [round(n / 30, 2) for n in nf], 'total', round(T, 2))
