# 궁합편 ENTP×ENFJ — 내레이션 자르기 + 장면 배치 + 효과음·BGM → audio/full.wav, timing.json, voice.json
exec(open('fx_base.py').read())
from scipy.signal import butter, sosfilt
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)

TN = 1.15                       # 내레이션 배속 (기존 궁합편과 같음)
W = [x for x in json.load(open('raw/words.json'))['words'] if x.get('type') == 'word']
# 장면별 자막 조각의 '띄어쓰기 단어 수' (top.js CAPS 와 같은 순서)
PARTS = [[5, 6, 4, 7, 4], [4, 3, 3, 4, 2, 3], [3, 3, 3, 4, 5], [4, 6, 4, 4, 2, 3], [2, 5, 4, 2, 5], [3, 3, 2, 3, 2, 2, 2], [9]]
LEADS = [1.45, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3]           # 0번은 테마곡을 먼저 들려줌
EXTRA = [0.5, 1.6, 0.9, 1.0, 1.6, 4.2, 1.8]            # 내레이션 끝난 뒤 장면을 더 끄는 시간
assert sum(map(sum, PARTS)) == len(W), (sum(map(sum, PARTS)), len(W))

def cutw(a, b):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', 'raw/nar.mp3', '-af',
        f'atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,atempo={TN}', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy()
    n = int(0.02 * SR); x[:n] *= np.linspace(0, 1, n)
    n = int(0.12 * SR); x[-n:] *= np.linspace(1, 0, n) ** 2   # 끝은 길게 페이드 (씹힘 방지)
    return x
_sd = subprocess.run(['ffmpeg', '-i', 'raw/nar.mp3', '-af', 'silencedetect=n=-40dB:d=0.15', '-f', 'null', '-'], capture_output=True, text=True).stderr
import re as _re
SIL = [(float(a_), float(b_)) for a_, b_ in zip(_re.findall(r'silence_start: ([\d.]+)', _sd), _re.findall(r'silence_end: ([\d.]+)', _sd))]
_dur_all = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'raw/nar.mp3']))

# 장면 경계: 장면 마지막 단어와 다음 장면 첫 단어 사이(앞뒤 0.4초 여유)의 가장 긴 무음 → 무음 시작 +0.15초에서 자름
BND = [0.0]; kk = 0
for si_, p_ in enumerate(PARTS[:-1]):
    kk += sum(p_); le, ns = W[kk - 1]['end'], W[kk]['start']
    cand = [(b_ - a_, a_, b_) for a_, b_ in SIL if a_ < ns + 0.4 and b_ > le - 0.4]
    if cand: _, sa, sb = max(cand); BND.append(round(min(sa + 0.15, (sa + sb) / 2), 3))
    else: BND.append(round((le + ns) / 2, 3)); print('경계 무음 없음', si_)
print('BND', BND)
clips, capt, vend, dur, wordt = [], {}, [], [], []
k = 0
for si, parts in enumerate(PARTS):
    n = sum(parts); ws = W[k:k + n]
    a = BND[si]; b = BND[si + 1] if si + 1 < len(PARTS) else _dur_all   # 실제 무음 구간 기준 경계
    c = cutw(a, b); clips.append(c)
    L = LEADS[si]; st = []; j = 0
    for p in parts: st.append(round(L + (ws[j]['start'] - a) / TN, 3)); j += p
    capt[si] = st
    wordt.append([round(L + (x['start'] - a) / TN, 3) for x in ws])
    vend.append(round(L + len(c) / SR, 3)); dur.append(round(vend[-1] + 0.45 + EXTRA[si], 3))
    k += n
VOICE = [round(len(c) / SR, 3) for c in clips]

# ---------- 효과음·BGM 마크 (장면 기준 초) ----------
C = capt; WT = wordt
M = {i: {} for i in range(7)}
M[0].update(idea=C[0][1] + 0.35, genius=C[0][2] + 0.35, burst0=C[0][3] + 0.05, burst1=C[0][4] - 0.25, zero=C[0][4] + 1.05)
M[1].update(sk=C[1][2] + 0.35, p1=C[1][3] + 0.05, p2=C[1][3] + 0.85, p3=C[1][4] + 0.2, hold=C[1][4] + 0.25, burst=WT[1][18] - 0.05,
            q=vend[1] + 0.05, no=vend[1] + 0.85)
M[2].update(stick=C[2][0] + 0.55, ae=C[2][3] + 0.05, fill0=C[2][3] + 1.15, fill1=vend[2] - 0.25, page2=WT[2][15] - 0.15, fist=vend[2] + 0.05)
M[3].update(cards=C[3][1] + 0.35, cut=C[3][2] - 0.05, j1=C[3][2] + 0.45, a1=C[3][3] - 0.15, laugh=C[3][3] + 0.75, j2=C[3][3] + 1.6,
            fish=C[3][4] - 0.05)
M[4].update(note=C[4][0] + 0.3, focus0=C[4][2], focus1=C[4][3] - 0.1, cloud=C[4][3] + 0.05, angry=C[4][4] - 0.05, look=C[4][4] + 0.75,
            laugh=vend[4] + 0.35)
M[5].update(nt0=0.35, door=C[5][2] + 0.0, box=C[5][3] + 0.15, open=C[5][4] + 0.05, press1=C[5][6] + 0.05, slip1=C[5][6] + 0.35,
            press2=vend[5] + 0.75, slip2=vend[5] + 1.05, book=vend[5] + 2.2)
M[6].update(cta=2.6)
starts = np.cumsum([0] + dur)[:-1]
T = float(sum(dur))
print('scene durs', dur, 'total', round(T, 2))

# ---------- 소리 재료 ----------
NOTE = {'C3': 131, 'D3': 147, 'E3': 165, 'F3': 175, 'G3': 196, 'A3': 220, 'B3': 247, 'C4': 262, 'D4': 294, 'E4': 330, 'F4': 349, 'G4': 392,
        'A4': 440, 'B4': 494, 'C5': 523, 'D5': 587, 'E5': 659, 'F5': 698, 'G5': 784, 'A5': 880}
def pluck(f, d, vol):  # 우쿨렐레 느낌 뜯는 소리
    n = int(d * SR); t = np.arange(n) / SR
    x = np.sin(2*np.pi*f*t) + 0.5*np.sin(2*np.pi*f*2*t)*np.exp(-t*9) + 0.25*np.sin(2*np.pi*f*3*t)*np.exp(-t*14)
    return x * env(n, 0.002, 0.22) * vol
def bell(f, d, vol):
    n = int(d * SR); t = np.arange(n) / SR
    x = np.sin(2*np.pi*f*t) + 0.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6) + 0.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*10)
    return x * env(n, 0.002, d * 0.35) * vol
def add(out, x, t):
    i = int(t * SR)
    if i >= len(out) or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    m = min(len(x), len(out) - i); out[i:i+m] += x[:m]
# 오리지널 멜로디 (직접 작곡, 기존 곡 아님): 통통 튀는 테마
THEME = 'E4 G4 A4 G4 C5 - A4 G4 E4 G4 A4 C5 D5 - C5 - A4 C5 D5 C5 E5 - D5 C5 A4 G4 A4 C5 G4 - - -'.split()
TCH = [['C3', 'G3'], ['A3', 'E4'], ['F3', 'C4'], ['G3', 'D4']]
def theme(d, vol=0.06, bpm=124):
    n = int(d * SR); out = np.zeros(n); beat = 60 / bpm / 2; t = 0.0; k = 0
    while t < d:
        nt = THEME[k % len(THEME)]
        if nt != '-': add(out, pluck(NOTE[nt], 0.5, vol), t)
        if k % 2 == 0:
            ch = TCH[(k // 8) % 4]; add(out, tone(NOTE[ch[0]], beat * 1.8, 0.25, vol * 0.8, (0.4, 0.15)), t)
            if k % 4 == 2: add(out, pluck(NOTE[ch[1]], 0.3, vol * 0.45) + pluck(NOTE[ch[1]] * 1.26, 0.3, vol * 0.3), t)
        if k % 4 == 0: add(out, thud(vol * 1.4), t)
        if k % 4 == 2: add(out, click(vol * 0.5), t)
        t += beat; k += 1
    f = int(0.3 * SR); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out
SOFT = 'E5 - G4 - C5 - B4 - A4 - - - G4 - - - F4 - A4 - D5 - C5 - B4 - - - G4 - - -'.split()
def musicbox(d, vol=0.04, bpm=96):
    n = int(d * SR); out = np.zeros(n); beat = 60 / bpm / 2; t = 0.0; k = 0
    while t < d:
        nt = SOFT[k % len(SOFT)]
        if nt != '-': add(out, bell(NOTE[nt] * 2, 1.4, vol), t)
        t += beat; k += 1
    f = int(0.4 * SR); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out
def pad(d, chords, vol=0.03):
    n = int(d * SR); out = np.zeros(n); seg = d / len(chords); tt = np.arange(n) / SR
    for j, ch in enumerate(chords):
        a, b = int(j * seg * SR), int((j + 1) * seg * SR); t = tt[a:b] - tt[a]
        x = sum(np.sin(2*np.pi*NOTE[c]*t) + 0.2*np.sin(2*np.pi*NOTE[c]*2.003*t) for c in ch) / len(ch)
        x *= np.minimum(1, t / 0.4) * np.minimum(1, (seg - t) / 0.4); out[a:b] += x * vol
    return out
def lofi(d, vol=0.035, bpm=80):  # 밤 방 — 잔잔한 로파이
    n = int(d * SR); out = pad(d, [['A3', 'C4', 'E4'], ['F3', 'A3', 'C4'], ['C4', 'E4', 'G4'], ['G3', 'B3', 'D4']] * 2, vol * 0.8); beat = 60 / bpm; t = 0.0; k = 0
    while t < d:
        if k % 4 in (0, 2.5): add(out, thud(vol * 1.6), t)
        if k % 2 == 1: add(out, lp(rs.standard_normal(int(0.05*SR)), 3000) * env(int(0.05*SR), 0.001, 0.02) * vol * 1.2, t)
        t += beat / 1; k += 1
    return out
def scratchrec(vol=0.16):
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 900 * np.exp(-t * 8) + 100
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.12) * vol + bp(rs.standard_normal(n), 800, 4000) * env(n, 0.002, 0.08) * vol * 0.5
def boop(f=880, vol=0.1):  # 말풍선 뿅
    n = int(0.12 * SR); t = np.arange(n) / SR; ff = f * (1 + 0.6 * t / 0.12)
    return np.sin(2*np.pi*np.cumsum(ff)/SR) * env(n, 0.002, 0.05) * vol
def clap(vol=0.18):
    out = np.zeros(int(0.5 * SR))
    for k in range(3): add(out, bp(rs.standard_normal(int(0.06*SR)), 900, 5000) * env(int(0.06*SR), 0.001, 0.012) * vol * 3, k * 0.13)
    return out
def flip(vol=0.1):
    n = int(0.18 * SR); return bp(rs.standard_normal(n), 2000, 8000) * np.sin(np.linspace(0, np.pi, n)) ** 2 * vol * 2
def stamp(vol=0.3): x = thud(vol); y = slap(vol * 0.6); x[:len(y)] += y[:len(x)]; return x
def giggle(vol=0.06):  # 웃음 터짐 '푸핫' 대신 경쾌한 상행음
    out = np.zeros(int(0.6 * SR))
    for k, f in enumerate([660, 880, 990, 1320]): add(out, tone(f, 0.12, 0.04, vol), k * 0.06)
    return out
def phone_voice(vol=0.05):  # 전화기 너머 웅얼
    n = int(0.9 * SR); t = np.arange(n) / SR
    x = np.sin(2*np.pi*(220 + 40*np.sin(2*np.pi*5*t))*t) * (0.5 + 0.5*np.sign(np.sin(2*np.pi*4*t)))
    return bp(x + 0.3 * rs.standard_normal(n), 400, 2500) * env(n, 0.01) * np.linspace(1, 0.6, n) * vol
def door(vol=0.2):
    out = np.zeros(int(0.7 * SR)); add(out, click(vol), 0); add(out, tone(1200, 0.1, 0.03, vol * 0.4, (0, 0)), 0.02); add(out, swoosh(vol * 0.5, 0.4, 200, 900), 0.15); return out
def vend_btn(vol=0.16):
    out = np.zeros(int(0.8 * SR)); add(out, click(vol), 0); add(out, tone(1568, 0.15, 0.06, vol * 0.5, (0, 0)), 0.03)
    add(out, bp(rs.standard_normal(int(0.25*SR)), 300, 1200) * vol * 0.8, 0.18); add(out, thud(vol * 1.2), 0.45); return out
def laughs(vol=0.07, n=6):  # 하하 웃음 (짧은 모음 펄스)
    out = np.zeros(int(n * 0.16 * SR + 0.2 * SR))
    for k in range(n):
        m = int(0.11 * SR); t = np.arange(m) / SR; f0 = 190 - k * 6
        x = sum(np.sin(2*np.pi*f0*h*t) / h for h in range(1, 7)); x = bp(x, 300, 2600) * np.sin(np.linspace(0, np.pi, m)) * vol
        add(out, x, k * 0.16)
    return out
def ambience_cafe(d, vol=0.012):
    n = int(d * SR); x = lp(rs.standard_normal(n), 900) * vol * 2
    out = x.copy(); t = 0.3
    while t < d - 0.2:
        add(out, tone(rs.uniform(2500, 3500), 0.15, 0.03, vol * 0.8, (0, 0)), t); t += rs.uniform(1.2, 2.6)  # 컵 짤그랑
    return out

def msg(vol=0.12): return tone(1046, 0.18, 0.06, vol) + np.pad(tone(1568, 0.14, 0.05, vol*0.8), (int(0.06*SR), 0))[:int(0.18*SR)]
def rustle(d=0.6, vol=0.1):
    n = int(d * SR); return bp(rs.standard_normal(n), 1500, 7000) * np.sin(np.linspace(0, np.pi, n)) ** 2 * vol * 2
def tada(vol=0.08):
    out = np.zeros(int(1.2 * SR))
    for f in [523, 659, 784, 1047]: add(out, bell(f, 1.0, vol), 0)
    add(out, sparkle(vol), 0); return out

# ---------- 배치 ----------
V = np.zeros(int((T + 0.5) * SR)); FX = np.zeros_like(V); BG = np.zeros_like(V)
for si in range(7): add(V, clips[si], starts[si] + LEADS[si])
def fx(si, x, t): add(FX, x, starts[si] + t)
def bg(si, x, t=0.0, duck=True): add(BG, x, starts[si] + t)

# 0 카페
bg(0, theme(dur[0] + 0.05, 0.075)); bg(0, ambience_cafe(dur[0]))
fx(0, ping(0.1), M[0]['idea']); fx(0, clap(0.16), M[0]['genius']); fx(0, sparkle(0.06), M[0]['genius'] + 0.1)
for i in range(14): fx(0, boop(700 + 60 * (i % 7), 0.07), M[0]['burst0'] + i * (M[0]['burst1'] - M[0]['burst0']) / 14)
fx(0, stamp(0.35), M[0]['zero'])
# 1 밤 방 상담
bg(1, lofi(dur[1], 0.04))
fx(1, phone_voice(0.04), 0.5); fx(1, phone_voice(0.035), 2.6)
fx(1, swoosh(0.06, 0.3), M[1]['sk'])
for k in ('p1', 'p2', 'p3'): fx(1, flip(0.12), M[1][k])
fx(1, giggle(0.08), M[1]['burst']); fx(1, laughs(0.06, 5), M[1]['burst'] + 0.15)
fx(1, phone_voice(0.06), M[1]['q']); fx(1, boop(500, 0.08), M[1]['q']); fx(1, swoosh(0.08, 0.25, 900, 4000), M[1]['no'])
# 2 부엌 스티커
bg(2, theme(dur[2], 0.06, 132))
fx(2, slap(0.35), M[2]['stick']); fx(2, boop(420, 0.1), M[2]['ae'])
nfill = 16
for i in range(nfill): fx(2, ping(0.05) if i % 3 == 0 else boop(1000 + 40 * i, 0.05), M[2]['fill0'] + i * (M[2]['fill1'] - M[2]['fill0']) / nfill)
fx(2, swoosh(0.08), M[2]['page2']); fx(2, tada(0.05), M[2]['fist'])
# 3 부모님 댁
bg(3, pad(M[3]['cut'], [['C4', 'E4', 'G4'], ['F3', 'A3', 'C4']], 0.03))
fx(3, flip(0.1), M[3]['cards']); fx(3, flip(0.08), M[3]['cards'] + 0.12)
bg(3, theme(M[3]['fish'] - M[3]['cut'], 0.05, 116), M[3]['cut'])
fx(3, boop(300, 0.1), M[3]['j1']); fx(3, boop(700, 0.1), M[3]['a1']); fx(3, laughs(0.08, 7), M[3]['laugh']); fx(3, boop(500, 0.08), M[3]['j2'])
from_f = M[3]['fish']
bg(3, theme(dur[3] - from_f, 0.07, 128), from_f); fx(3, door(0.18), from_f + 0.3); fx(3, steps(6, 0.18, 0.18), from_f + 0.6)
# 4 진지한 대화 → 구름
bg(4, pad(M[4]['cloud'], [['A3', 'C4', 'E4'], ['D4', 'F4', 'A4']], 0.035))
fx(4, flip(0.1), M[4]['note']); fx(4, scratchrec(0.15), M[4]['cloud'] - 0.12)
fx(4, boop(380, 0.1), M[4]['angry']); fx(4, swoosh(0.07, 0.6, 300, 1500), M[4]['look'] - 0.2)
bg(4, theme(dur[4] - M[4]['look'] + 0.2, 0.06, 124), M[4]['look']); fx(4, giggle(0.07), M[4]['laugh']); fx(4, sparkle(0.06), M[4]['laugh'] + 0.2)
# 5 지친 밤 → 칭찬 자판기
bg(5, pad(M[5]['door'] + 0.3, [['A3', 'C4', 'E4'], ['F3', 'A3', 'C4']], 0.03))
for i in range(9): fx(5, msg(0.06), M[5]['nt0'] + i * 0.42)
fx(5, door(0.2), M[5]['door']); fx(5, steps(4, 0.2, 0.15), M[5]['door'] + 0.4)
bg(5, musicbox(dur[5] - M[5]['door'], 0.05), M[5]['door'] + 0.2)
fx(5, rustle(0.6, 0.1), M[5]['box']); fx(5, sparkle(0.07), M[5]['open'])
fx(5, vend_btn(0.18), M[5]['press1']); fx(5, vend_btn(0.18), M[5]['press2']); fx(5, sparkle(0.05), M[5]['slip2'] + 0.2)
fx(5, flip(0.12), M[5]['book']); fx(5, ping(0.08), M[5]['book'] + 0.6)
# 6 엔딩
bg(6, theme(dur[6] + 0.3, 0.07))
fx(6, ping(0.07), M[6]['cta'])

# BGM 더킹: 내레이션 나오는 동안 40%
vt = np.abs(V); win = int(0.12 * SR); envv = np.convolve(vt, np.ones(win) / win, 'same')
duck = np.where(envv > 0.004, 0.42, 1.0); duck = np.convolve(duck, np.ones(int(0.2 * SR)) / int(0.2 * SR), 'same')
mix = V + FX + BG * duck
mix = mix[:int(T * SR)]
f = int(0.4 * SR); mix[-f:] *= np.linspace(1, 0, f)
import wave
def rms(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
print('rms voice', round(rms(V[np.abs(V) > 0.01]), 1), 'bg', round(rms((BG * duck)[:int(T*SR)]), 1))
y = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
with wave.open('audio/full_raw.wav', 'wb') as w_: w_.setnchannels(1); w_.setsampwidth(2); w_.setframerate(SR); w_.writeframes(y.tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'audio/full_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', 'audio/full.wav'], check=True)
json.dump({'voice': VOICE, 'dur': dur, 'capt': capt, 'vend': vend, 'M': M, 'leads': LEADS, 'wt': wordt}, open('timing.json', 'w'), ensure_ascii=False)
json.dump(VOICE, open('voice.json', 'w'))
print('ok', T)
