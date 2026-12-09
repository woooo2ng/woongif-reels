# 2차 홍보편(2026-12-09): '벌써 380명 넘게 신청' 카운터 → 달력 12/25 → 1:1 매칭 → 정보 카드 한 장
# python3 promo2.py [preview]   (preview: 대표 프레임만 prev2/에 저장)
import json, subprocess, os, sys, time
import numpy as np
from fx_base import SR, env, tone, bp, click, swoosh, ping, sparkle, steps, rs
from playwright.sync_api import sync_playwright
T = json.load(open('timing.json')); LEAD, V = T['LEAD'], T['V']
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
os.makedirs('out', exist_ok=True)
TEMPO = 1.15
SRC = 'raw/promo2_narr.mp3'
COUNT, LABEL, STEP = 380, '380+', 0.055

def load(path, filt=''):
    raw = subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', path, '-af', filt or 'anull', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).copy()
def sent(a, b):   # 문장 사이 가장 조용한 지점에서 자름 (말끝 보존)
    x = load(SRC, f'atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,atempo={TEMPO}')
    n = int(0.008 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
CUTS = [(0, 4.255), (4.255, 6.73), (6.73, 9.685), (9.685, 17.84)]
CLIPS = [sent(a, b) for a, b in CUTS]
# 마지막 장면 안 문장 경계(원본 초) → 장면 기준 시각
SUB = [9.685, 11.9, 13.655, 15.985, 17.84]
CAPS = [["크리스마스 소개팅,", "벌써 380명 넘게 신청했어요!"], ["올해 크리스마스,", "아직 약속 없죠?"],
        ["원하는 MBTI랑", "1:1로 이어 드려요."],
        ["신청은 12월 17일까지.", "참가비는 2,900원,", "상대가 없으면 전액 돌려드려요.", "프로필 링크에서 신청하세요!"]]
L3 = [round((SUB[i+1] - SUB[i]) * 100) for i in range(4)]
rel = [LEAD + (s - SUB[0]) / TEMPO for s in SUB]
# 정보 카드 줄 등장: 신청·결과(첫 문장), 참가비(둘째), 환불(셋째), 링크 배너(넷째)
INFO_T = [rel[0] + 0.05, rel[0] + 0.55, rel[1], rel[2], rel[3]]
SCN = [7, 8, 3, 9]

def pop_(vol=0.2): n = int(0.12 * SR); t = np.arange(n) / SR; return np.sin(2*np.pi*(500 + 900*t/0.12)*t) * env(n, 0.002, 0.04) * vol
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
      ('F',1),('F',1),('F',1.5),('F',.5),('F',1),('E',1),('E',1),('E',.5),('E',.5),('E',1),('D',1),('D',1),('E',1),('D',2),('G',2)]
def jingle(d, vol, bpm=126):
    n = int(d * SR); x = np.zeros(n); e8 = 30 / bpm; t = 0.0; k = 0; bar = 0
    while t < d:
        nt, l = JB[k % len(JB)]; i = int(t * SR); m = bell(F[nt], 1.0, vol); x[i:i+len(m)] += m[:max(0, n - i)]; t += l * e8; k += 1
    t = 0.0; ch = ['c', 'c', 'f', 'g']
    while t < d:
        i = int(t * SR); m = bell(F[ch[bar % 4]] / 2, 1.6, vol * 0.55); x[i:i+len(m)] += m[:max(0, n - i)]; t += 8 * e8; bar += 1
    f = int(0.3 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return x

def fx(put, si, s, v):
    if si == 7:   # 카운터: 사람 모일 때마다 톡, 숫자 완성에 반짝+핑
        put(sparkle(0.05), s); put(ping(0.1), s + 0.05)
        for i in range(14): put(pop_(0.06), s + 0.15 + i * STEP + 0.85)
        end = 0.15 + 14 * STEP + 0.25; put(sparkle(0.1), s + end); put(ping(0.14), s + end)
    if si == 8:   # 달력 팝, 빨간 동그라미 슥
        put(pop_(0.2), s + 0.02); put(swoosh(0.07, 0.45, 1500, 5000), s + 0.45); put(pop_(0.12), s + 0.9)
    if si == 3:   # 하트 선 4번 + 짝지어 모임
        for i in range(4): put(swoosh(0.05, 0.3, 900, 3500), s + 0.35 + i * 0.32); put(pop_(0.13), s + 0.7 + i * 0.32)
        put(sparkle(0.06), s + 2.6)
    if si == 9:   # 카드 팝, 줄마다 톡, 환불 반짝, 배너 핑
        put(pop_(0.2), s + 0.02)
        for k, at in enumerate(INFO_T):
            if k == 1: continue
            put(pop_(0.16), s + at);
        put(sparkle(0.07), s + INFO_T[3]); put(ping(0.12), s + INFO_T[4])

def render_scene(name, si, parts, v, d, port, L=None, frames=None):
    srv = subprocess.Popen(['python3', '-m', 'http.server', str(port)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    out = f'out/{name}.mp4'
    with sync_playwright() as p:
        b = p.chromium.launch(args=ARGS); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.goto(f'http://localhost:{port}/index.html'); pg.wait_for_function('window.ready===true', timeout=60000)
        VV = list(V) + [0, 0, 0]; VV[si] = v
        pg.evaluate(f"setTiming({LEAD},{json.dumps(VV)})")
        hook = {'parts': parts, 'v': v}
        if L: hook['L'] = L
        pg.evaluate(f"window.HOOK={json.dumps(hook, ensure_ascii=False)};window.COUNT={COUNT};window.COUNT_LABEL={json.dumps(LABEL, ensure_ascii=False)};window.COUNT_STEP={STEP};window.INFO_T={json.dumps(INFO_T)}")
        if frames is not None:
            os.makedirs('prev2', exist_ok=True)
            for f in range(0, round(max(frames) * 30) + 1):
                pg.evaluate(f'renderFrame({si},{f/30})')
                if any(abs(f / 30 - x) < 1 / 60 for x in frames): pg.screenshot(path=f'prev2/{name}_{f/30:.1f}.jpg', type='jpeg', quality=75)
            b.close(); srv.kill(); return
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', out], stdin=subprocess.PIPE)
        for f in range(round(d * 30)):
            pg.evaluate(f'renderFrame({si},{f/30})'); ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close(); ff.wait(); b.close()
    srv.kill(); return out

PLAN = []
for k, (si, clip, parts) in enumerate(zip(SCN, CLIPS, CAPS)):
    v = len(clip) / SR; d = round(v + (0.9 if k == len(SCN) - 1 else 0.45), 2)
    PLAN.append((k, si, clip, parts, v, d, L3 if si == 9 else None))

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == 'preview':
        PF = {0: [0.4, 1.0, 1.6, 2.6], 1: [0.3, 1.0, 1.8], 2: [0.8, 2.6], 3: [0.3, 2.2, 4.2, 6.5]}
        for k, si, clip, parts, v, d, L in PLAN:
            render_scene(f'p{k}', si, parts, v, d, 8130 + k, L, frames=[x for x in PF[k] if x < d])
        sys.exit()
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(2) as ex:
        vids = list(ex.map(lambda it: render_scene(f'promo2_{it[0]}', it[1], it[3], it[4], it[5], 8140 + it[0], it[6]), PLAN))
    tot = sum(it[5] for it in PLAN); out = np.zeros(int((tot + 0.5) * SR)); voice = np.zeros_like(out); bgm = np.zeros_like(out)
    def put(x, t, buf=None):
        bb = out if buf is None else buf; i = int(t * SR); j = min(len(bb), i + len(x))
        if 0 <= i < len(bb): bb[i:j] += x[:j - i]
    s = 0.0
    for (k, si, clip, parts, v, d, L) in PLAN:
        put(clip, s + LEAD, voice); fx(put, si, s, v); s += d
    put(jingle(tot + 0.2, 0.06), 0, bgm); put(sleigh(tot, 0.016), 0, bgm)
    mix = (voice + out + bgm)[:int(tot * SR)]
    def db(a): return round(20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-9), 1)
    print('voice rms', db(voice[voice != 0]), 'bgm rms', db(bgm))
    mix.astype(np.float32).tofile('/tmp/mix2.f32')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/mix2.f32', '-af', f'loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={tot-0.4:.3f}:d=0.4', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', 'out/promo2.m4a'], check=True)
    with open('out/list2.txt', 'w') as f: f.write(''.join(f"file '{os.path.basename(v)}'\n" for v in vids))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'out/list2.txt', '-i', 'out/promo2.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'out/promo2.mp4'], check=True)
    print('total', round(tot, 2), [it[5] for it in PLAN])
