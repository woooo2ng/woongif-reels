# 온 세상이 ENTP인데 산타가 온다면? — 음성 자르기 + 장면 배치 + 효과음·BGM → audio/full.wav, timing.json
exec(open('fx_base.py').read())
from scipy.signal import butter, sosfilt
def lp(x, f): return sosfilt(butter(2, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'highpass', fs=SR, output='sos'), x)
def cutp(src, a, b, tempo=1.0):
    af = f'atrim={max(0,a-0.03):.3f}:{b+0.06:.3f},asetpts=PTS-STARTPTS'
    if abs(tempo - 1) > 0.001: af += f',atempo={tempo:.4f}'
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', src, '-af', af, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy()
    n = min(len(x), int(0.02 * SR)); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    return x

# ---------- 크리스마스 효과음·BGM ----------
def scratchrec(vol=0.18):  # 음악 뚝
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 900 * np.exp(-t * 8) + 100
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.12) * vol + bp(rs.standard_normal(n), 800, 4000) * env(n, 0.002, 0.08) * vol * 0.5
def bell(f, d, vol):  # 맑은 종소리(비정수 배음)
    n = int(d * SR); t = np.arange(n) / SR
    x = np.sin(2*np.pi*f*t) + 0.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6) + 0.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*10)
    return x * env(n, 0.002, d * 0.35) * vol
def sleighbells(d, vol=0.04, rate=7.5):  # 썰매 방울 '찰랑찰랑'
    out = np.zeros(int(d * SR)); t = 0.0; k = 0
    while t < d - 0.1:
        n = int(0.12 * SR); s = bp(rs.standard_normal(n), 5000, 11000) * env(n, 0.001, 0.03) * vol * rs.uniform(0.6, 1.2) * (1.3 if k % 2 == 0 else 0.8)
        for f in (6200, 7900):
            s = s + np.sin(2*np.pi*f*np.arange(n)/SR) * env(n, 0.001, 0.025) * vol * 0.25
        i = int(t * SR); out[i:i+n] += s[:len(out)-i]; t += 1 / rate; k += 1
    f = min(len(out)//3, int(0.3 * SR)); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out
N = {'C4':262,'D4':294,'E4':330,'F4':349,'G4':392,'A4':440,'B4':494,'C5':523,'D5':587,'E5':659,'F5':698,'G5':784,'A5':880,'B3':247,'A3':220,'G3':196,'F3':175,'C3':131,'D3':147,'E3':165}
JINGLE = 'E5 E5 E5 - E5 E5 E5 - E5 G5 C5 D5 E5 - - - F5 F5 F5 F5 F5 E5 E5 E5 E5 D5 D5 E5 D5 - G5 -'.split()  # 징글벨(1857, 퍼블릭 도메인)
def jingle(d, vol=0.05, bpm=150):
    n = int(d * SR); out = np.zeros(n); beat = 60 / bpm; t = 0.0; k = 0
    bass = ['C3', 'C3', 'F3', 'C3', 'G3', 'G3', 'C3', 'G3']
    while t < d:
        i = int(t * SR); nt = JINGLE[k % len(JINGLE)]
        if nt != '-':
            m = bell(N[nt], 0.6, vol); tn = tone(N[nt], 0.35, 0.12, vol * 0.5, (0.3, 0.1)); m[:len(tn)] += tn; out[i:i+len(m)] += m[:max(0, n-i)]
        if k % 2 == 0:
            b = tone(N[bass[(k // 8) % 8]], beat * 1.8, 0.35, vol * 0.7, (0.4, 0.2)); out[i:i+len(b)] += b[:max(0, n-i)]
        t += beat; k += 1
    out += sleighbells(d, vol * 0.5, 1 / beat)[:n]
    f = int(0.3 * SR); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out
def epic(d, vol=0.06):  # 웅장한 출정 화음(현악 패드 + 팀파니)
    n = int(d * SR); out = np.zeros(n); t = np.arange(n) / SR
    chords = [[131, 262, 330, 392], [175, 349, 440, 523], [196, 392, 494, 587], [131, 262, 330, 523]]
    seg = d / len(chords)
    for j, ch in enumerate(chords):
        a, b = int(j * seg * SR), int((j + 1) * seg * SR); tt = t[a:b] - t[a]
        x = sum(np.sin(2*np.pi*f*tt) + 0.3*np.sin(2*np.pi*f*2*tt) for f in ch) / len(ch)
        x *= np.minimum(1, tt / 0.25) * np.minimum(1, (seg - tt) / 0.2); out[a:b] += x * vol
        k = np.sin(2*np.pi*65*tt[:int(0.5*SR)]) * env(min(int(0.5*SR), b-a), 0.002, 0.15) * vol * 2.2; out[a:a+len(k)] += k
    out += sleighbells(d, vol * 0.45)[:n]
    f = int(0.4 * SR); out[-f:] *= np.linspace(1, 0, f); return out
SILENT = 'G4 - A4 G4 E4 - - - G4 - A4 G4 E4 - - - D5 - - D5 B4 - - - C5 - - C5 G4 - - -'.split()  # 고요한 밤(1818, 퍼블릭 도메인)
def musicbox(d, vol=0.045, bpm=150):
    n = int(d * SR); out = np.zeros(n); beat = 60 / bpm; t = 0.0; k = 0
    while t < d:
        nt = SILENT[k % len(SILENT)]; i = int(t * SR)
        if nt != '-':
            m = bell(N[nt] * 2, 1.2, vol); out[i:i+len(m)] += m[:max(0, n-i)]
        t += beat; k += 1
    f = int(0.4 * SR); out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f); return out
def wind(d, vol=0.035):
    n = int(d * SR); t = np.arange(n) / SR; w = bp(rs.standard_normal(n), 250, 1200) * (0.6 + 0.4 * np.sin(2*np.pi*0.3*t)) * vol * 3
    f = int(0.4 * SR); w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f); return w
def heartbeat(d, vol=0.3, bpm=70):
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.3:
        for o, v in ((0, 1), (0.16, 0.7)):
            x = thud(vol * v); i = int((t + o) * SR); out[i:i+len(x)] += x[:len(out)-i]
        t += 60 / bpm
    return out
def tension(d, vol=0.05):
    n = int(d * SR); t = np.arange(n) / SR
    x = (np.sin(2*np.pi*55*t) + 0.5*np.sin(2*np.pi*58.3*t) + 0.3*np.sin(2*np.pi*110*t)) * vol
    f = int(0.3 * SR); x[:f] *= np.linspace(0, 1, f); x[-int(0.05*SR):] *= np.linspace(1, 0, int(0.05*SR)); return x + heartbeat(d, vol * 4)
def msg(vol=0.12): return tone(1046, 0.18, 0.06, vol) + np.pad(tone(1568, 0.14, 0.05, vol*0.8), (int(0.06*SR), 0))[:int(0.18*SR)]
def typing(nk=4, vol=0.12):
    out = np.zeros(int((nk * 0.13 + 0.1) * SR))
    for k in range(nk):
        x = click(vol); i = int(k * 0.13 * SR); out[i:i+len(x)] += x
    return out
def printer(d=1.2, vol=0.1):
    n = int(d * SR); t = np.arange(n) / SR
    x = bp(rs.standard_normal(n), 400, 2500) * (0.6 + 0.4*np.sign(np.sin(2*np.pi*14*t))) * vol
    f = int(0.05 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
def rustle(d=0.6, vol=0.1):
    n = int(d * SR); return bp(rs.standard_normal(n), 1500, 7000) * np.sin(np.linspace(0, np.pi, n)) ** 2 * vol * 2
def plunk(vol=0.3):  # 굴뚝 '쏙'
    n = int(0.25 * SR); t = np.arange(n) / SR; f = 700 * np.exp(-t * 12) + 180
    x = np.sin(2*np.pi*np.cumsum(f)/SR) * env(n, 0.002, 0.06) * vol; th = thud(vol * 0.6); x[:len(th)] += th[:n]; return x
def slide(vol=0.12, d=0.5):  # 지붕 미끄러짐 '스르륵'
    n = int(d * SR); return bp(rs.standard_normal(n), 1200, 5000) * np.linspace(1, 0.2, n) * vol * 2
def scrape(d=1.2, vol=0.06):  # 굴뚝 타고 내려감
    n = int(d * SR); t = np.arange(n) / SR; return bp(rs.standard_normal(n), 300, 1800) * (0.5 + 0.5*np.abs(np.sin(2*np.pi*3*t))) * vol * 2
def beep(vol=0.12): return tone(2093, 0.12, 0.05, vol, (0.0, 0.0))
def plugin(vol=0.2): return np.concatenate([click(vol), np.zeros(int(0.03*SR)), tone(880, 0.12, 0.05, vol * 0.4)])
def drumroll(d, vol=0.06):
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.03:
        x = bp(rs.standard_normal(int(0.03*SR)), 200, 2500) * env(int(0.03*SR), 0.001, 0.01) * vol * (0.5 + t / d)
        i = int(t * SR); out[i:i+len(x)] += x[:len(out)-i]; t += 0.035
    return out
def tada(vol=0.08):
    out = np.zeros(int(1.2 * SR))
    for k, f in enumerate([523, 659, 784, 1047]):
        x = bell(f, 1.0, vol); out[:len(x)] += x
    sp = sparkle(vol); out[:len(sp)] += sp; return out
def crackle(d, vol=0.03):
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.05:
        x = click(vol * rs.uniform(0.4, 1.2)); i = int(t * SR); out[i:i+len(x)] += x[:len(out)-i]; t += rs.uniform(0.05, 0.25)
    return out + lp(rs.standard_normal(len(out)), 400) * vol * 0.8
def bird(vol=0.04):
    out = np.zeros(int(0.5 * SR))
    for k in range(3):
        n = int(0.08 * SR); t = np.arange(n) / SR; x = np.sin(2*np.pi*(2800 + 1200*np.sin(2*np.pi*12*t))*t) * np.sin(np.linspace(0, np.pi, n)) * vol
        i = int(k * 0.12 * SR); out[i:i+n] += x
    return out

# 타이틀용 징글벨 풀 편곡(1857, 퍼블릭 도메인): 종 멜로디 + 피아노 화음 + 베이스 + 썰매 방울 + 팀파니
JB = [('E5',1),('E5',1),('E5',2),('E5',1),('E5',1),('E5',2),('E5',1),('G5',1),('C5',1.5),('D5',0.5),('E5',4),
      ('F5',1),('F5',1),('F5',1.5),('F5',0.5),('F5',1),('E5',1),('E5',1),('E5',0.5),('E5',0.5),('E5',1),('D5',1),('D5',1),('E5',1),('D5',2),('G5',2),
      ('E5',1),('E5',1),('E5',2),('E5',1),('E5',1),('E5',2),('E5',1),('G5',1),('C5',1.5),('D5',0.5),('E5',4),
      ('F5',1),('F5',1),('F5',1.5),('F5',0.5),('F5',1),('E5',1),('E5',1),('E5',0.5),('E5',0.5),('G5',1),('G5',1),('F5',1),('D5',1),('C5',4)]
JCH = ['C','C','C','C','F','C','D','G','C','C','C','C','F','C','G','C']
CHN = {'C':[131,262,330,392],'F':[175,349,440,523],'G':[98,247,294,392],'D':[147,294,370,440]}
def piano(f, d, vol):
    n = int(d * SR); t = np.arange(n) / SR
    return (np.sin(2*np.pi*f*t) + 0.4*np.sin(2*np.pi*f*2*t) + 0.15*np.sin(2*np.pi*f*3*t)) * env(n, 0.003, 0.35) * vol
def jingle_full(d, vol=0.07, bpm=152):
    n = int(d * SR); out = np.zeros(n); beat = 60 / bpm
    t = 0.0
    for nt, b in JB:
        i = int(t * SR)
        if i >= n: break
        m = bell(N[nt], 0.9, vol); m2 = piano(N[nt], beat * b * 0.95, vol * 0.55); m[:len(m2)] += m2[:len(m)] if len(m2) <= len(m) else m2[:len(m)]
        out[i:i+len(m)] += m[:max(0, n-i)]; t += beat * b
    for bar, ch in enumerate(JCH):
        for k in range(4):
            tt = (bar * 4 + k) * beat; i = int(tt * SR)
            if i >= n: break
            f = CHN[ch]
            if k % 2 == 0:
                x = tone(f[0] if k == 0 else f[0] * 1.5, beat * 0.9, 0.25, vol * 0.75, (0.5, 0.2))
            else:
                x = sum(piano(ff, beat * 0.6, vol * 0.22) for ff in f[1:])
            out[i:i+len(x)] += x[:max(0, n-i)]
        i = int(bar * 4 * beat * SR)
        if bar % 2 == 0 and i < n:
            k_ = np.sin(2*np.pi*70*np.arange(int(0.4*SR))/SR) * env(int(0.4*SR), 0.002, 0.12) * vol * 1.6; out[i:i+len(k_)] += k_[:max(0, n-i)]
    sb = sleighbells(d, vol * 0.55, 2 / beat); out += sb[:n]
    return out

# ---------- ESFJ편 추가 효과음 ----------
def popper(vol=0.3):  # 폭죽 '팡'
    n = int(0.5 * SR); x = bp(rs.standard_normal(n), 300, 6000) * env(n, 0.0005, 0.03) * vol * 3
    th = thud(vol * 0.5); x[:min(n,len(th))] += th[:n]; sp = sparkle(vol * 0.3)[:n]; x[:len(sp)] += sp; return x
def clap(d=1.5, vol=0.05, rate=14):  # 박수 소리(여럿)
    out = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.05:
        n = int(0.04 * SR); x = bp(rs.standard_normal(n), 800, 5000) * env(n, 0.0005, 0.008) * vol * rs.uniform(0.5, 1.3) * 3
        i = int(t * SR); out[i:i+n] += x[:len(out)-i]; t += rs.uniform(0.3, 1.3) / rate
    f = int(0.2 * SR); out[-f:] *= np.linspace(1, 0, f); return out
def munch(n_=4, vol=0.12):  # 우적우적
    out = np.zeros(int((n_ * 0.16 + 0.1) * SR))
    for k in range(n_):
        m = int(0.07 * SR); x = bp(rs.standard_normal(m), 600, 3500) * env(m, 0.001, 0.02) * vol * 2.5
        i = int(k * 0.16 * SR); out[i:i+m] += x
    return out
def gulp(vol=0.15):
    n = int(0.18 * SR); t = np.arange(n) / SR; f = 300 + 500 * t / 0.18
    return np.sin(2*np.pi*np.cumsum(f)/SR) * env(n, 0.005, 0.06) * vol
def tok(vol=0.15):  # 반찬통 '톡'
    x = tone(1500, 0.08, 0.02, vol, (0.2, 0.05)); c = click(vol * 0.5); x[:len(c)] += c; return x
def buzz(d=0.5, vol=0.08):  # 휴대폰 진동
    n = int(d * SR); t = np.arange(n) / SR
    return np.sign(np.sin(2*np.pi*170*t)) * 0.4 * (np.sin(2*np.pi*6*t) > 0) * vol * env(n, 0.005)
def creakw(vol=0.06):  # 창문 열림
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 500 + 200 * np.sin(2*np.pi*4*t)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * env(n, 0.01, 0.15) * vol
def lightsw(vol=0.25): return click(vol) + np.pad(click(vol*0.6), (int(0.01*SR), 0))[:int(0.04*SR)]
def strain(d=1.0, vol=0.05):  # 썰매 끙끙(삐걱+눈 밟힘)
    n = int(d * SR); t = np.arange(n) / SR
    return bp(rs.standard_normal(n), 150, 900) * (0.5 + 0.5*np.abs(np.sin(2*np.pi*2.5*t))) * vol * 3
def alarmbell(vol=0.08):  # 출동 알람(종 3번)
    out = np.zeros(int(1.4 * SR))
    for k in range(3):
        x = bell(1320, 0.4, vol); i = int(k * 0.22 * SR); out[i:i+len(x)] += x[:len(out)-i]
    return out
def pitch(x, semis):
    r = 2 ** (semis / 12); idx = np.arange(0, len(x) - 1, r); return np.interp(idx, np.arange(len(x)), x).astype(np.float32)

