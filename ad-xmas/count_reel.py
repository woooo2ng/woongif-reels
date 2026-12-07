# 신청자 수 홍보편: '하루 만에 50명 넘게 신청' 카운터 장면 + 본편 장면 재구성 (python3 count_reel.py)
import json, subprocess, os, time
import numpy as np
from fx_base import SR, env, tone, bp, click, swoosh, ping, sparkle, steps, rs
from playwright.sync_api import sync_playwright
T = json.load(open('timing.json')); D, VS, LEAD, V = T['D'], T['VS'], T['LEAD'], T['V']
FINAL = '크리스마스 매칭 홍보 릴스.mp4'
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
os.makedirs('out', exist_ok=True)

def load(path, filt=''):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', path, '-af', filt or 'anull', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).copy()
def vclip(a, b):
    x = load('raw/narr_v2.wav', f'atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS'); n = int(0.008 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
def hookclip(path, gain_db):
    x = load(path, 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.1')
    return x * 10 ** (gain_db / 20)

# 본편 장면 효과음 (build_audio.py와 같은 타이밍, 장면 시작 s 기준)
def pop_(vol=0.2): n = int(0.12 * SR); t = np.arange(n) / SR; return np.sin(2*np.pi*(500 + 900*t/0.12)*t) * env(n, 0.002, 0.04) * vol
def tap(vol=0.2): c = click(vol); t = tone(1800, 0.04, 0.012, vol * 0.25, (0, 0)); return c + t[:len(c)]
def fx(put, si, s, v, first):
    if si == 0:
        if first: put(sparkle(0.05), s)
        put(ping(0.1), s + 0.05); put(pop_(0.14), s + 0.15); put(pop_(0.14), s + 0.3); put(steps(8, 0.13, 0.12), s + 0.55); put(pop_(0.22), s + 2.5); put(sparkle(0.07), s + 2.5)
    if si == 1:
        put(steps(10, 0.14, 0.08), s + 0.1); [put(pop_(0.08), s + 0.15 + i * 0.08) for i in range(5)]; put(pop_(0.16), s + 0.7)
    if si == 2:
        put(swoosh(0.06, 0.35), s); [put(tap(), s + at - 0.04) for at in [0.5, 1.35, 1.75, 2.1, 2.8, 3.2, 3.9, 4.2, 4.5]]
    if si == 3:
        for i in range(4): put(swoosh(0.05, 0.3, 900, 3500), s + 0.35 + i * 0.32); put(pop_(0.13), s + 0.7 + i * 0.32)
        put(sparkle(0.06), s + 2.6)
    if si == 'H4':
        put(sparkle(0.06), s); put(pop_(0.22), s + 0.15); put(sparkle(0.08), s + 1.2)
    if si == 4:
        put(ping(0.1), s + 0.05); put(pop_(0.22), s + 0.55); put(sparkle(0.08), s + 1.6)
    if si == 'H5':
        put(sparkle(0.06), s); put(pop_(0.22), s + 0.05); put(ping(0.12), s + 0.1)
    if si == 5:
        put(pop_(0.22), s + 0.05); put(ping(0.12), s + 0.1); put(sparkle(0.06), s + LEAD + v * 0.69)
    if si == 6:
        put(pop_(0.15), s + 0.2); put(sparkle(0.07), s + LEAD + v * 0.36)

def bell(f, d, vol):
    n = int(d * SR); t = np.arange(n) / SR
    x = np.sin(2*np.pi*f*t) + 0.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6) + 0.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*10)
    return x * env(n, 0.002, d * 0.35) * vol
def sleigh(d, vol):
    n = int(d * SR); x = np.zeros(n); g = 0.0
    while g < d:
        for k in range(3):
            i = int((g + k * 0.03) * SR); m = bp(rs.standard_normal(int(0.08 * SR)), 5000, 9000) * env(int(0.08 * SR), 0.001, 0.02) * vol
            x[i:i+len(m)] += m[:max(0, n - i)]
        g += 0.25
    return x
F = {'C':523.3,'D':587.3,'E':659.3,'F':698.5,'G':784.0,'c':261.6,'f':349.2,'g':392.0}
JB = [('E',1),('E',1),('E',2),('E',1),('E',1),('E',2),('E',1),('G',1),('C',1.5),('D',.5),('E',4),
      ('F',1),('F',1),('F',1.5),('F',.5),('F',1),('E',1),('E',1),('E',.5),('E',.5),('E',1),('D',1),('D',1),('E',1),('D',2),('G',2),
      ('E',1),('E',1),('E',2),('E',1),('E',1),('E',2),('E',1),('G',1),('C',1.5),('D',.5),('E',4),
      ('F',1),('F',1),('F',1.5),('F',.5),('F',1),('E',1),('E',1),('E',.5),('E',.5),('G',1),('G',1),('F',1),('D',1),('C',4)]
def jingle(d, vol, bpm=120):
    n = int(d * SR); x = np.zeros(n); e8 = 30 / bpm; t = 0.0; k = 0; bar = 0
    while t < d:
        nt, l = JB[k % len(JB)]; i = int(t * SR); m = bell(F[nt], 1.0, vol); x[i:i+len(m)] += m[:max(0, n - i)]; t += l * e8; k += 1
    t = 0.0; ch = ['c', 'c', 'f', 'g']
    while t < d:
        i = int(t * SR); m = bell(F[ch[bar % 4]] / 2, 1.6, vol * 0.55); x[i:i+len(m)] += m[:max(0, n - i)]; t += 8 * e8; bar += 1
    f = int(0.3 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x

def render_hook(name, si, parts, v, d):
    out = f'out/hook_{name}.mp4'
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8125'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.goto('http://localhost:8125/index.html'); pg.wait_for_function('window.ready===true', timeout=60000)
        pg.evaluate(f"setTiming({LEAD},{json.dumps(V)})"); pg.evaluate(f"window.HOOK={{parts:{json.dumps(parts, ensure_ascii=False)},v:{v}}}")
        n = round(d * 30)
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', out], stdin=subprocess.PIPE)
        for f in range(n):
            pg.evaluate(f'renderFrame({si},{f/30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close(); ff.wait(); b.close()
    srv.kill(); return out

def build(name, items):
    # items: (key, video, voice_clip, v, d)
    tot = sum(it[4] for it in items); out = np.zeros(int((tot + 0.5) * SR)); voice = np.zeros_like(out)
    def put(x, t, buf=None):
        bb = out if buf is None else buf; i = int(t * SR); j = min(len(bb), i + len(x))
        if 0 <= i < len(bb): bb[i:j] += x[:j - i]
    s = 0.0
    for k, (key, vid, clip, v, d) in enumerate(items):
        put(clip, s + LEAD, voice); fx(put, key, s, v, k == 0); s += d
    last = tot - items[-1][4]; bgm = np.zeros_like(out)
    put(jingle(last + 0.3, 0.06), 0, bgm); put(jingle(items[-1][4] + 0.2, 0.075, 126), last, bgm); put(sleigh(tot, 0.018), 0, bgm)
    mix = (voice + out + bgm)[:int(tot * SR)]; mix.astype(np.float32).tofile('/tmp/mix.f32')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/mix.f32', '-af', f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={tot-0.4:.3f}:d=0.4', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', f'out/{name}.m4a'], check=True)
    with open('out/list.txt', 'w') as f: f.write(''.join(f"file '{os.path.basename(it[1])}'\n" for it in items))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'out/list.txt', '-i', f'out/{name}.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', f'out/{name}.mp4'], check=True)
    print(name, round(tot, 2))


COUNT, LABEL = 50, '50명+'
# 문장 경계 (원본 녹음 기준 초) → 1.1배속으로 자름
CUTS = [(0, 4.52), (4.52, 8.36), (8.36, 13.48), (13.48, 18.08), (18.08, 22.4)]
def sent(a, b):
    x = load('raw/count_narr.mp3', f'atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.1')
    n = int(0.008 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x * 10 ** (-1.0 / 20)
CLIPS = [sent(a, b) for a, b in CUTS]
CAPS = [["웅이프 크리스마스 매칭,", "하루 만에 50명 넘게 신청했어요!"], ["다들 올해 크리스마스는,", "혼자 안 보낼 생각인가 봐요."],
        ["원하는 MBTI랑 나이, 지역만 고르면", "궁합 맞는 상대를 찾아 드려요."], ["참가비는 2,900원,", "원하는 상대가 없으면 전액 돌려드려요."],
        ["신청은 12월 17일까지.", "프로필 링크에서 신청하세요!"]]
SCN = [7, 1, 2, 5, 6]
GUARD = (15.36 - 13.48) / 1.1          # '원하는' 시작 (참가비 장면 방패 등장)

def render_scene(name, si, parts, v, d, vguard=None):
    out = f'out/{name}.mp4'
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8126'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.goto('http://localhost:8126/index.html'); pg.wait_for_function('window.ready===true', timeout=60000)
        VV = list(V); VV[si if si < 7 else 0] = v
        if vguard: VV[5] = vguard
        pg.evaluate(f"setTiming({LEAD},{json.dumps(VV)})")
        pg.evaluate(f"window.HOOK={{parts:{json.dumps(parts, ensure_ascii=False)},v:{v}}};window.COUNT={COUNT};window.COUNT_LABEL={json.dumps(LABEL, ensure_ascii=False)}")
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', out], stdin=subprocess.PIPE)
        for f in range(round(d * 30)):
            pg.evaluate(f'renderFrame({si},{f/30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close(); ff.wait(); b.close()
    srv.kill(); return out

_fx = fx
def fx(put, si, s, v, first):
    if si == 7:
        put(sparkle(0.05), s); put(ping(0.1), s + 0.05)
        for i in range(14): put(pop_(0.07), s + 0.15 + i * 0.16 + 0.85)
        put(sparkle(0.1), s + 0.15 + 14 * 0.16 + 0.5); put(ping(0.14), s + 0.15 + 14 * 0.16 + 0.5)
    elif si == 5:
        put(pop_(0.22), s + 0.05); put(ping(0.12), s + 0.1); put(sparkle(0.06), s + LEAD + GUARD)
    else: _fx(put, si, s, v, first)

items = []
for k, (si, clip, parts) in enumerate(zip(SCN, CLIPS, CAPS)):
    v = len(clip) / SR; d = round(v + (1.0 if k == len(SCN) - 1 else 0.7), 2)
    if si == 7: d = max(d, round(0.15 + 14 * 0.16 + 1.3, 2))
    vid = render_scene(f'count_{k}', si, parts, v, d, vguard=(GUARD / 0.69 if si == 5 else None))
    items.append((si, vid, clip, v, d)); print('scene', k, si, round(v, 2), d, flush=True)
build('count_reel', items)
