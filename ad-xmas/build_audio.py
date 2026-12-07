# 크리스마스 매칭 홍보 릴스: 내레이션 + 동작 효과음 + 징글벨(1857, 저작권 만료) 오르골 BGM → voice.m4a
import numpy as np, subprocess, json
from fx_base import SR, cut, env, tone, bp, click, swoosh, ping, sparkle, steps, rs
T = json.load(open('timing.json'))
D, VS, LEAD, V = T['D'], T['VS'], T['LEAD'], T['V']
st = [sum(D[:i]) for i in range(len(D))]; TOT = sum(D)
out = np.zeros(int((TOT + 0.5) * SR)); voice = np.zeros_like(out)
def put(x, t, g=1.0, buf=None):
    b = out if buf is None else buf; i = int(t * SR); j = min(len(b), i + len(x))
    if 0 <= i < len(b): b[i:j] += x[:j - i] * g
def vcut(a, b):   # 문장 경계(가장 조용한 지점)에서 정확히 자름 — 앞뒤 여유 없음
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', 'raw/narr_v2.wav', '-af', f'atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(raw, np.float32).copy(); n = int(0.008 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
CLIPS = [vcut(a, b) for a, b in VS]
for si, x in enumerate(CLIPS):
    f = lambda w: round(20 * np.log10(np.sqrt(np.mean(w**2)) + 1e-9), 1)
    print('clip', si, 'head', f(x[int(.008*SR):int(.038*SR)]), 'tail', f(x[-int(.038*SR):-int(.008*SR)]))
    put(x, st[si] + LEAD, buf=voice)
def bell(f, d, vol):
    n = int(d * SR); t = np.arange(n) / SR
    x = np.sin(2*np.pi*f*t) + 0.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6) + 0.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*10)
    return x * env(n, 0.002, d * 0.35) * vol
def pop_(vol=0.2): n = int(0.12 * SR); t = np.arange(n) / SR; return np.sin(2*np.pi*(500 + 900*t/0.12)*t) * env(n, 0.002, 0.04) * vol
def tap(vol=0.2): c = click(vol); t = tone(1800, 0.04, 0.012, vol * 0.25, (0, 0)); return c + t[:len(c)]
def sleigh(d, vol=0.012):   # 썰매 방울 (아주 낮게)
    n = int(d * SR); x = np.zeros(n); g = 0.0
    while g < d:
        for k in range(3):
            i = int((g + k * 0.03) * SR); m = bp(rs.standard_normal(int(0.08 * SR)), 5000, 9000) * env(int(0.08 * SR), 0.001, 0.02) * vol
            x[i:i+len(m)] += m[:max(0, n - i)]
        g += 0.25
    return x
# 징글벨 후렴 (8분음 단위 길이)
F = {'C':523.3,'D':587.3,'E':659.3,'F':698.5,'G':784.0,'g':392.0,'c':261.6,'f':349.2}
JB = [('E',1),('E',1),('E',2),('E',1),('E',1),('E',2),('E',1),('G',1),('C',1.5),('D',.5),('E',4),
      ('F',1),('F',1),('F',1.5),('F',.5),('F',1),('E',1),('E',1),('E',.5),('E',.5),('E',1),('D',1),('D',1),('E',1),('D',2),('G',2),
      ('E',1),('E',1),('E',2),('E',1),('E',1),('E',2),('E',1),('G',1),('C',1.5),('D',.5),('E',4),
      ('F',1),('F',1),('F',1.5),('F',.5),('F',1),('E',1),('E',1),('E',.5),('E',.5),('G',1),('G',1),('F',1),('D',1),('C',4)]
def jingle(d, vol=0.03, bpm=120):
    n = int(d * SR); x = np.zeros(n); e8 = 30 / bpm; t = 0.0; k = 0; bar = 0
    while t < d:
        nt, l = JB[k % len(JB)]; i = int(t * SR); m = bell(F[nt], 1.0, vol); x[i:i+len(m)] += m[:max(0, n - i)]
        t += l * e8; k += 1
    t = 0.0; ch = ['c', 'c', 'f', 'g']                     # 반주 베이스 (한 마디마다)
    while t < d:
        i = int(t * SR); m = bell(F[ch[bar % 4]] / 2, 1.6, vol * 0.55); x[i:i+len(m)] += m[:max(0, n - i)]; t += 8 * e8; bar += 1
    f = int(0.3 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x
# ---------- 효과음: 화면 동작에 1:1 ----------
put(sparkle(0.05), 0.0); put(ping(0.1), st[0] + 0.05)          # 태그 팝
put(pop_(0.14), st[0] + 0.15); put(pop_(0.14), st[0] + 0.3)    # MBTI 말풍선
put(steps(8, 0.13, 0.12), st[0] + 0.55)                         # 둘이 걸어옴
put(pop_(0.22), st[0] + 2.5); put(sparkle(0.07), st[0] + 2.5)  # 하트
put(steps(10, 0.14, 0.08), st[1] + 0.1)                         # 커플 행렬
for i in range(5): put(pop_(0.08), st[1] + 0.15 + i * 0.08)
put(pop_(0.16), st[1] + 0.7)                                    # …?
put(swoosh(0.06, 0.35), st[2] + 0.0)                            # 휴대폰 올라옴
for at in [0.5, 1.35, 1.75, 2.1, 2.8, 3.2, 3.9, 4.2, 4.5]: put(tap(), st[2] + at - 0.04)
for i in range(4):                                              # 하트 선 이어짐
    put(swoosh(0.05, 0.3, 900, 3500), st[3] + 0.35 + i * 0.32); put(pop_(0.13), st[3] + 0.7 + i * 0.32)
put(sparkle(0.06), st[3] + 2.6)
put(ping(0.1), st[4] + 0.05); put(pop_(0.22), st[4] + 0.55); put(sparkle(0.08), st[4] + 1.6)   # 카드 + 점수
put(pop_(0.22), st[5] + 0.05); put(ping(0.12), st[5] + 0.1); put(sparkle(0.06), st[5] + LEAD + V[5] * 0.69)
put(pop_(0.15), st[6] + 0.2); put(sparkle(0.07), st[6] + LEAD + V[6] * 0.36)
# ---------- BGM: 징글벨 오르골 + 낮은 썰매 방울, 마지막 장면은 살짝 크게 ----------
bgm = np.zeros_like(out)
put(jingle(st[6] + 0.3, 0.06), 0, buf=bgm); put(jingle(D[6] + 0.2, 0.075, 126), st[6], buf=bgm)
put(sleigh(TOT, 0.018), 0, buf=bgm)
mix = (voice + out + bgm)[:int(TOT * SR)]
mix.astype(np.float32).tofile('audio/full.f32')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', 'audio/full.f32',
    '-af', f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={TOT-0.4:.3f}:d=0.4', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', 'voice.m4a'], check=True)
def rms(x): x = x[np.abs(x) > 1e-6]; return 20 * np.log10(np.sqrt(np.mean(x**2)) + 1e-9)
print('voice', round(rms(voice), 1), 'bgm', round(rms(bgm), 1), 'fx', round(rms(out), 1), 'total', round(TOT, 2))
# 장면 경계 직전 말소리 확인
for si in range(len(D)):
    e = st[si] + D[si]; w = voice[int((e - 0.05) * SR):int(e * SR)]
    print(si, 'tail dB', round(20 * np.log10(np.sqrt(np.mean(w**2)) + 1e-9), 1))
