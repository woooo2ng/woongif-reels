# 온 세상이 ENTJ인데 무인도에 떨어진다면? — 음성 자르기 + 장면 배치 + 효과음 → audio/full.wav, timing.json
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
def marimba(d, vol=0.05, bpm=96):  # 느긋한 섬 BGM (펜타토닉)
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


# English voices: narrator Liam / leader Jerry B. / rescuer Nelson. Cut points = quietest spot between sentences (word times from TTS response)
def quiet(src, e, s):
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',src,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    x = np.frombuffer(raw, np.float32); fr = int(0.005*SR)
    lo, hi = int(e*SR)//fr, max(int(e*SR)//fr+1, int(s*SR)//fr)
    r = [np.sqrt(np.mean(x[i*fr:(i+1)*fr]**2)) for i in range(lo, hi+1)]
    return (lo + int(np.argmin(r)))*fr/SR
def cutq(src, a, b, tempo=1.0, squeeze=False, target=0.125):
    af = f'atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS'
    if squeeze: af += ',silenceremove=stop_periods=-1:stop_duration=0.5:stop_threshold=-40dB:stop_silence=0.3'
    if abs(tempo-1) > 0.001: af += f',atempo={tempo:.4f}'
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',src,'-af',af,'-f','f32le','-ac','1','-ar',str(SR),'-'])
    x = np.frombuffer(raw, np.float32).copy()
    nz = np.where(np.abs(x) > 0.006)[0]
    if len(nz): x = x[max(0, nz[0]-int(0.04*SR)): nz[-1]+int(0.08*SR)].copy()
    act = x[np.abs(x) > 0.02]; rms = np.sqrt(np.mean(act**2)) if len(act) else 0.1
    x *= min(target/rms, 0.97/np.abs(x).max())
    n = min(len(x), int(0.012*SR)); x[:n] *= np.linspace(0,1,n); x[-n:] *= np.linspace(1,0,n)
    return x
N_=[('n1',0,5.04),('n2',5.16,9.92),('n3',10.0,13.52),('n10',13.68,17.92),('n5',18.0,22.64),('n6',22.76,30.48),('n7',30.6,32.96),('n8',33.08,37.44)]
Ld=[('l1',0,4.48),('l2',4.96,9.12),('l6',9.52,13.96),('l4',14.16,16.16),('l5',16.72,20.24)]
Rs=[('r1',0,1.52),('r2',2.08,3.36)]
L = {}
for src, items, tempo in (('raw/nar.mp3',N_,1.05),('raw/lead.mp3',Ld,1.0),('raw/res.mp3',Rs,1.0)):
    cuts = [0.0] + [quiet(src, items[i][2], items[i+1][1]) for i in range(len(items)-1)] + [10**4]
    for i,(k,_,_) in enumerate(items):
        L[k] = cutq(src, cuts[i], cuts[i+1], tempo, squeeze=(k in ('n6','n5','n3')))
TXT = {
 'n1': ['What if everyone was ENTJ…', 'and got stranded on a desert island?'],
 'l1': ['"Alright everyone, pull yourselves together."', '"First meeting in ten minutes."'],
 'n2': ['Three minutes after washing ashore,', 'there was already a four-week plan in the sand.'],
 'l2': ['"No prior experience…"', '"but top 1% at climbing trees."'],
 'n3': ['Three days in,', 'the island monkeys were full-time employees.'],
 'l6': ['"Wake-up is at five."', '"And you\'re up at 4:59? Great."'],
 'n10': ['Before the sun was even up,', 'everyone was already on their 5\u00a0a.m. grind.'],
 'l4': ['"Is this really the best we can do?"'],
 'n5': ['They fixed the distress signal too.', 'Hiring was just more urgent than being rescued.'],
 'n6': ['Week three, the escape boat was finally finished.', 'But they only loaded it with coconuts.', 'They hadn\'t hit their quarterly target yet.'],
 'r1': ['"We\'re here to rescue you!"'],
 'l5': ['"Oh, you saw the job posting?"', '"One-minute self-intro."'],
 'r2': ['"…Sorry, what?"'],
 'n7': ['That day, the rescuer got hired.'],
 'n8': ['Thirty days in, they finally left the island.', 'After selling it as a resort.'],
}
WHO = {k: ('n' if k[0] == 'n' else 'l' if k[0] == 'l' else 'f') for k in TXT}
dur = {k: len(v) / SR for k, v in L.items()}
def kiki(vol=0.13):  # 원숭이 끼끼
    out = np.zeros(int(0.5 * SR))
    for k in range(2):
        n = int(0.13 * SR); t = np.arange(n) / SR; f = 1500 + 900 * np.sin(np.pi * t / 0.13)
        x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.004, 0.06) * vol
        i = int(k * 0.17 * SR); out[i:i + n] += x
    return out
def scratch(vol=0.06, d=1.6):  # 모래에 막대기 긁기
    n = int(d * SR); t = np.arange(n) / SR
    return bp(rs.standard_normal(n), 1500, 6000) * (0.4 + 0.6 * (np.sin(2 * np.pi * 3 * t) > 0)) * vol
def stamp(vol=0.25): return thud(vol) + np.pad(click(vol * 0.6), (0, max(0, len(thud(vol)) - len(click(vol * 0.6)))))[:len(thud(vol))]
def guitar(d, vol=0.04):  # 감성 BGM: 느린 아르페지오
    n = int(d * SR); out = np.zeros(n); notes = [262, 330, 392, 523, 392, 330, 294, 349, 440, 587, 440, 349]
    t = 0.0; k = 0
    while t < d:
        x = tone(notes[k % 12], 1.0, 0.5, vol, (0.3, 0.1)); i = int(t * SR); out[i:i + len(x)] += x[:max(0, n - i)]; t += 0.32; k += 1
    f = int(0.3 * SR); out[:f] *= np.linspace(0, 1, f); return out
def scratchrec(vol=0.18):  # 음악 뚝 (레코드 긁힘)
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 900 * np.exp(-t * 8) + 100
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.12) * vol + bp(rs.standard_normal(n), 800, 4000) * env(n, 0.002, 0.08) * vol * 0.5
def horn(vol=0.12):  # 뱃고동
    n = int(1.2 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 110 * t) + 0.5 * np.sin(2 * np.pi * 165 * t)) * np.minimum(1, t / 0.1) * np.minimum(1, (1.2 - t) / 0.3) * vol
def jingle(vol=0.07):
    out = np.zeros(int(1.2 * SR))
    for k, f in enumerate([523, 659, 784, 1047]):
        x = tone(f, 0.5, 0.25, vol); i = int(k * 0.12 * SR); out[i:i + len(x)] += x[:len(out) - i]
    return out

P = []; X = []; D = []; M = {}
def place(si, key, t): P.append((si, key, t)); return t + dur[key]

# 0 타이틀: 폭풍 → 떠밀려옴 → 일어나 손목시계 → 명함 교환 → 모래 로드맵
X += [(0, storm(2.6), 0.0), (0, thunder(), 0.3), (0, waves(13.0, 0.06), 2.0), (0, thud(0.25), 2.3), (0, thud(0.2), 2.6)]
e = place(0, 'n1', 0.25)
M['rise'] = e - 0.4; M['watch'] = e + 0.05
X += [(0, ping(0.08), M['watch'] + 0.15)]
e = place(0, 'l1', e + 0.45)
M['card'] = e - 1.6
X += [(0, swoosh(0.05, 0.2), M['card']), (0, swoosh(0.05, 0.2), M['card'] + 0.35)]
M['draw'] = e + 0.1
X += [(0, scratch(0.07, 2.6), M['draw'])]
e = place(0, 'n2', e + 0.35)
D.append(e + 0.8)
# 1 원숭이 면접 → 사원증 → 코코넛
X += [(1, waves(10.5, 0.035), 0.0)]
e = place(1, 'l2', 0.3)
X += [(1, kiki(), e + 0.15)]
M['badge'] = e + 0.55
X += [(1, sparkle(0.07), M['badge'])]
e = place(1, 'n3', e + 0.8)
M['coco'] = e - 2.6
X += [(1, thud(0.18), M['coco'] + k * 0.3) for k in range(7)] + [(1, ping(0.1), e - 0.5)]
D.append(e + 0.9)
# 2 무인도 2일째 새벽 미라클 모닝: 4:59 전원 기상 → 리더 → 해변 러닝 → 일출 스트레칭
def snore(vol=0.05, d=1.0):
    n = int(d * SR); t = np.arange(n) / SR
    return lp(rs.standard_normal(n), 400) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.9 * t)) ** 2 * vol * 3
X += [(2, waves(10.5, 0.03), 0.0), (2, snore(0.05, 0.9), 0.0)]
M['wake'] = 0.9
X += [(2, swoosh(0.14, 0.3), M['wake']), (2, thud(0.25), M['wake'] + 0.15), (2, gasp(0.12), M['wake'] + 0.1)]
e = place(2, 'l6', M['wake'] + 0.55)
M['jog'] = e + 0.3
X += [(2, ping(0.1), M['jog'] - 0.1), (2, music(5.0, 0.05, 140), M['jog']), (2, steps(26, 0.16, 0.12), M['jog'])]
e = place(2, 'n10', M['jog'] + 0.5)
M['sun'] = e - 0.9
X += [(2, sparkle(0.07), M['sun'] + 0.2), (2, shimmer(0.06), M['sun'] + 0.4)]
D.append(e + 1.1)
# 3 SOS → "근데 이게 최선이에요?" → 통나무 다시 옮겨 '채용 중' → 비행기
X += [(3, waves(9, 0.035), 0.0), (3, thud(0.2), 0.5)]
e = place(3, 'l4', 1.0)
M['move'] = e + 0.3
X += [(3, steps(8, 0.12), M['move']), (3, thud(0.2), M['move'] + 1.0), (3, thud(0.2), M['move'] + 1.4)]
M['aerial'] = M['move'] + 1.7
X += [(3, swoosh(0.1), M['aerial'] - 0.1), (3, plane(3.5, 0.07), M['aerial'] + 0.5)]
e = place(3, 'n5', M['aerial'] + 0.3)
D.append(e + 0.8)
# 4 3주째 — 코코넛 수출 배
X += [(4, waves(9.5, 0.04), 0.0), (4, swoosh(0.1, 0.3), 0.1)]
e = place(4, 'n6', 0.6)
X += [(4, horn(), 2.4), (4, splash(0.12), 2.9), (4, ping(0.1), e - 1.5)]
D.append(e + 0.9)
# 5 구조 헬기 → 면접
X += [(5, waves(11, 0.03), 0.0), (5, heli(2.6, 0.2), 0.0), (5, thud(0.3), 1.6)]
e = place(5, 'r1', 1.9)
M['sit'] = e + 0.2
e = place(5, 'l5', e + 0.35)
e = place(5, 'r2', e + 0.4)
M['pass'] = e + 0.5
X += [(5, stamp(0.3), M['pass']), (5, jingle(), M['pass'] + 0.1)]
e = place(5, 'n7', e + 0.6)
D.append(e + 1.0)
# 6 30일째 — 리조트 매각 → 헬기 출발 → 엔딩 카드
X += [(6, waves(9, 0.03), 0.0), (6, stamp(0.25), 0.6), (6, sparkle(0.07), 0.8), (6, heli(6.0, 0.14), 1.6)]
e = place(6, 'n8', 0.6)
M['end'] = e + 0.5
X += [(6, sparkle(0.08), M['end'])]
D.append(e + 2.8)

nf = [round(d * 30) for d in D]
starts = [sum(nf[:i]) / 30 for i in range(len(nf))]; T = sum(nf) / 30
full = np.zeros(int((T + 1) * SR), np.float32)
def put(x, t):
    i = int(t * SR); j = min(len(full), i + len(x)); full[i:j] += x[:j - i]
for si, k, t in P: put(L[k], starts[si] + t)
for si, x, t in X: put(x, starts[si] + t)
full = full[:int(T * SR)]
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'audio/full.wav'], input=np.clip(full, -1, 1).astype(np.float32).tobytes(), check=True)
lines = [{'s': si, 'k': k, 't0': round(t, 3), 't1': round(t + dur[k], 3), 'who': WHO[k], 'parts': TXT[k]} for si, k, t in P]
json.dump({'durs': [n / 30 for n in nf], 'lines': lines, 'm': {k: round(v, 3) for k, v in M.items()}}, open('timing.json', 'w'), ensure_ascii=False, indent=1)
print('scenes', [round(n / 30, 2) for n in nf], 'total', round(T, 2))
print({k: round(v, 2) for k, v in dur.items()})
