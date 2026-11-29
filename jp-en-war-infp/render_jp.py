# INFP 전쟁편 일본어판: 영어판 최종 mp4(en-war-infp) 위의 영어 글씨를 지우고 일본어로 다시 그린다.
# python3 render_jp.py [src.mp4] [미리보기 시각들(쉼표)]
import cv2, numpy as np, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from bub import detect

W, H, FPS = 1080, 1920, 30
JP = '/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc'  # ttc index 0 = JP
_fc = {}
def F(s, k='bold'):
    s = int(s)
    if (s, k) not in _fc: _fc[(s, k)] = ImageFont.truetype(JP % ('Black' if k == 'black' else 'Bold'), s, index=0)
    return _fc[(s, k)]
def tw(t, s, k='bold'):
    b = F(s, k).getbbox(t); return b[2] - b[0]
DARK_OUT = (36, 34, 48)

SUBS = [
    (0.20, 2.30, None, 'もし世界中がINFPで、'),
    (2.30, 4.25, None, '戦争が起きたら？'),
    (4.35, 5.80, 'sol', '隊長…あの…'),
    (5.80, 8.40, 'sol', '…撃っても、いいですか？'),
    (8.40, 12.30, 'cap', 'うーん…撃っても…\nいい…のかな…？'),
    (12.30, 13.57, 'think', '（もし撃ったら…）'),
    (13.57, 15.83, 'think', '（あの人の家族が\n悲しむし…）'),
    (15.83, 17.33, 'think', '（子どもが大きくなって…）'),
    (17.33, 19.50, 'think', '（復讐しに来るかも…）'),
    (19.50, 22.30, 'sol', '…やっぱり無理です、\n隊長ぉ…'),
    (22.30, 25.10, 'cap', '…じゃあ、\nお手紙でも書こうか？'),
    (27.70, 31.50, 'esol', '隊長…撃ちますか…？'),
    (32.30, 33.85, 'esol', '隊長…向こうから…'),
    (33.85, 36.10, 'esol', '…お手紙が届きました'),
    (36.10, 39.40, 'esol', 'お返事…\nどうしましょう…？'),
    (39.40, 41.72, 'ecap', 'うーん…短すぎると…'),
    (41.72, 44.85, 'ecap', '傷つけちゃうかも…'),
    (44.85, 46.40, None, '戦争、3年目。'),
    (46.40, 49.10, None, '発砲、いまだにゼロ。'),
]
SPK = {
    'sol': ('兵士', (194, 238, 210), (38, 78, 56)),
    'cap': ('隊長', (255, 228, 138), (70, 50, 10)),
    'think': ('兵士（心の声）', (254, 209, 235), (90, 40, 70)),
    'esol': ('敵の兵士', (221, 208, 251), (60, 45, 100)),
    'ecap': ('敵の隊長', (254, 229, 135), (70, 50, 10)),
}
T13 = 39.4
def chip_text(t):
    if t < 4.3: return None
    if t < 12.25: return '1日目・こちらの塹壕'
    if t < 15.7: return '想像中…'
    if t < 17.37: return '20年後…'
    if t < 19.2: return '復讐の日…'
    if t < 27.63: return '1日目・こちらの塹壕'
    if t < 36.87: return '1日目・敵の塹壕'
    if t < T13: return '返事を考え中・1時間目'
    if t < 44.8: return '返事を考え中・3時間目'
    if t < 47.2:
        k = (t - 44.8) / (47.2 - 44.8); return f'{int(1 + 1094 * k * k * (3 - 2 * k))}日目'
    return '1095日目・3年目'

BUBBLES = [  # t0, t1, 색, 탐색 박스, 일본어, 글자색, tol
    (12.3, 15.7, (236, 219, 167), (650, 850, 1000, 1100), 'パパ！', (80, 55, 20), 22),
    (12.3, 17.4, (220, 239, 254), (100, 550, 520, 850), 'うぅ…', (40, 70, 120), 16),
    (17.3, 19.5, (254, 138, 139), (250, 450, 900, 750), '復讐だ！！', (255, 255, 255), 18),
    (19.4, 22.4, (220, 239, 254), (500, 420, 1050, 780), 'うぅ…', (40, 70, 120), 16),
    (22.3, 24.8, (255, 243, 193), (80, 380, 750, 700), '手紙…？！', (70, 50, 10), 16),
    (31.7, 32.5, (233, 222, 252), (400, 470, 1040, 790), '手紙だ…！', (70, 55, 120), 16),
    (36.8, 44.85, (255, 243, 193), (40, 330, 600, 640), 'うーん…', (70, 50, 10), 16),
    (36.8, 44.85, (233, 222, 252), (350, 520, 1075, 740), 'なんて書こう…', (70, 55, 120), 16),
]

def pill(d, cx, cy, text, fs, bg, fg, padx, h, r=None, shadow=True, minw=0, k='bold'):
    w = max(tw(text, fs, k) + 2 * padx, minw)
    x0, y0 = cx - w / 2, cy - h / 2
    r = h / 2 if r is None else r
    if shadow: d.rounded_rectangle([x0, y0 + 6, x0 + w, y0 + h + 6], r, fill=(0, 0, 0, 28))
    d.rounded_rectangle([x0, y0, x0 + w, y0 + h], r, fill=bg)
    d.text((cx, cy), text, font=F(fs, k), fill=fg, anchor='mm')

def outlined(d, cx, cy, text, fs, fill, stroke, sw, k='black'):
    d.text((cx, cy), text, font=F(fs, k), fill=fill, anchor='mm', stroke_width=sw, stroke_fill=stroke)

# ---------- 편지 ----------
def make_card(header, lines, rot):
    cw, chh, m = 800, 575, 60
    im = Image.new('RGBA', (cw + 2 * m, chh + 2 * m), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([m + 4, m + 12, m + cw + 4, m + chh + 12], 26, fill=(0, 0, 0, 35))
    d.rounded_rectangle([m, m, m + cw, m + chh], 26, fill=(253, 252, 244))
    for k in range(6):
        y = m + 105 + k * 80
        if y < m + chh - 20: d.line([(m + 6, y), (m + cw - 6, y)], fill=(208, 222, 246), width=3)
    d.text((m + 695, m + 480), '♥', font=F(80), fill=(255, 125, 170), anchor='mm')
    pill(d, m + cw / 2, m - 4, header, 40, (255, 216, 77), (58, 37, 0), 26, 68, r=16, shadow=False, minw=400)
    for i, ln in enumerate(lines):
        if ln: d.text((m + 62, m + 92 + i * 80), ln, font=F(48), fill=(46, 46, 74), anchor='ls')
    return im.rotate(rot, resample=Image.BICUBIC, expand=False)
CARD_LINES = ['ほんとうは、', '戦いたくないんです…', 'そちらも同じですか…？']
def typed(t, t0, t1):
    full = '\n'.join(CARD_LINES); n = int(len(full) * min(1, max(0, (t - t0) / (t1 - t0))))
    return full[:n].split('\n') + [''] * 3
_cc = {}
def card_img(kind, t):
    if kind == 'to':
        lines = tuple(typed(t, 24.75, 26.3)[:3]); key = ('to', lines)
        if key not in _cc: _cc[key] = make_card('敵のみなさまへ', lines, 2.0)
    else:
        key = ('from',)
        if key not in _cc: _cc[key] = make_card('みんなより', CARD_LINES, -2.0)
    return _cc[key]

# ---------- 지우기 ----------
def textmask(roi, white_th=215, near=9):
    Wm = (roi.min(2) > white_th); Dm = (roi.max(2) < 100)
    nearW = cv2.dilate(Wm.astype(np.uint8), np.ones((near * 2 + 1,) * 2, np.uint8)) > 0
    nearD = cv2.dilate(Dm.astype(np.uint8), np.ones((near * 2 + 1,) * 2, np.uint8)) > 0
    m = (Wm & nearD) | (Dm & nearW)
    return cv2.dilate(m.astype(np.uint8), np.ones((7, 7), np.uint8))
def sens_mask(roi):
    g = cv2.cvtColor(roi, cv2.COLOR_RGB2GRAY)
    med = cv2.medianBlur(g, 41).astype(int); g = g.astype(int)
    sat = roi.max(2).astype(int) - roi.min(2)
    br = ((g - med) > 16) & (sat < 50)
    dk = ((med - g) > 28) & (cv2.dilate(br.astype(np.uint8), np.ones((15, 15), np.uint8)) > 0)
    return cv2.dilate((br | dk).astype(np.uint8), np.ones((7, 7), np.uint8))
def sub_at(t):
    for s in SUBS:
        if s[0] <= t < s[1]: return s
    return None
def run_bbox(mask_row, cx=540):
    # 중심을 포함하는 가장 긴 True 구간
    if not mask_row[cx]: return None
    a = cx
    while a > 0 and mask_row[a - 1]: a -= 1
    b = cx
    while b < len(mask_row) - 1 and mask_row[b + 1]: b += 1
    return a, b

src = sys.argv[1] if len(sys.argv) > 1 else '../en-war-infp/woongif_INFP_war_EN.mp4'
PREV = [float(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else None
dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
if PREV is None:
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                            '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', 'video_jp.mp4'], stdin=subprocess.PIPE)
fi = 0; PLATE = None
while True:
    b = dec.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    t = fi / FPS
    if PLATE is None: PLATE = np.frombuffer(b, np.uint8).reshape(H, W, 3).copy()
    if PREV is not None and not any(abs(t - x) < 0.017 for x in PREV):
        fi += 1; continue
    f = np.frombuffer(b, np.uint8).reshape(H, W, 3).copy()
    fint = f.astype(int)
    title = 0.15 <= t < 4.25

    # --- 감지 (지우기 전) ---
    s = sub_at(t)
    if s is None:  # 영어판은 대사 창 앞뒤 0.6초까지 자막을 그렸음 → 영어 자막이 보이면 가장 가까운 창을 씀
        band = f[1236:1388, 20:1060].astype(int)
        if textmask(band).sum() > 3000:
            cands = [x for x in SUBS if min(abs(t - x[0]), abs(t - x[1])) < 0.65]
            s = min(cands, key=lambda x: min(abs(t - x[0]), abs(t - x[1]))) if cands else None
    spk_w = 0
    if s and s[2]:
        ref = np.array(SPK[s[2]][1])
        top = (np.abs(fint[1171:1177] - ref).max(2) < 16).mean(0) > 0.8
        bot = (np.abs(fint[1223:1229] - ref).max(2) < 16).mean(0) > 0.8
        rb = run_bbox(top & bot)
        if rb and rb[1] - rb[0] > 50: spk_w = rb[1] - rb[0] + 1 + 12
    chip_w = 0
    if not title and t >= 4.3:
        def wh(r): return (r.min(2) >= 234) & ((r.max(2) - r.min(2)) < 12)
        row = (wh(fint[238:247]).mean(0) > 0.8) & (wh(fint[316:325]).mean(0) > 0.8)
        rb = run_bbox(row)
        if rb and rb[1] - rb[0] > 120: chip_w = rb[1] - rb[0] + 1
    bubs = []
    for (t0, t1, ref, box, txt, fg, tol) in BUBBLES:
        if t0 <= t < t1:
            bb = detect(f, np.array(ref), box, tol)
            if bb: bubs.append((bb, ref, txt, fg))
    card = None
    if 24.6 <= t < 27.7 or 32.3 <= t < 37.0:
        frac = (fint[820:900, 300:780].min(2) > 232).mean()
        a = min(1, max(0, (frac - 0.25) / 0.45))
        if t >= 36.3: a = min(1, max(0, 1 - (t - 36.37) / 0.5))
        a = min(1, a * 2)
        if a > 0.02: card = ('to' if t < 30 else 'from', a)

    # --- 지우기 ---
    bm = None
    if title:
        Y0, Y1 = 230, 885
        roi = fint[Y0:Y1]
        tm = (roi.min(2) > 215) | (np.abs(roi - np.array([201, 178, 252])).max(2) < 45) | (roi.max(2) < 110) | \
             (np.abs(roi - np.array([255, 216, 77])).max(2) < 60)
        tm = cv2.dilate(tm.astype(np.uint8), np.ones((25, 25), np.uint8))
        g0 = cv2.cvtColor(PLATE, cv2.COLOR_RGB2GRAY).astype(np.float32)
        g1 = cv2.cvtColor(f, cv2.COLOR_RGB2GRAY).astype(np.float32)
        em = np.zeros((H, W), np.uint8); em[Y0:Y1] = 1 - tm; em[:Y0] = 1
        warp = np.eye(2, 3, dtype=np.float32)
        try:
            _, warp = cv2.findTransformECC(g0, g1, warp, cv2.MOTION_AFFINE,
                                           (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 60, 1e-5), em, 5)
        except cv2.error:
            pass
        wp = cv2.warpAffine(PLATE, warp, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        a = np.ones((Y1 - Y0, W), np.float32); r = 24
        a[:r] = np.linspace(0, 1, r)[:, None]; a[-r:] = np.linspace(1, 0, r)[:, None]
        a = np.maximum(a, cv2.GaussianBlur(tm.astype(np.float32), (9, 9), 0))[..., None]
        f[Y0:Y1] = (f[Y0:Y1] * (1 - a) + wp[Y0:Y1] * a).astype(np.uint8)
        # brrr (작은 흰 글씨) → 지우고 위치 기억
        roi = f[1095:1240]
        bm = textmask(roi.astype(int))
        if bm.sum() > 0: f[1095:1240] = cv2.inpaint(roi, bm, 7, cv2.INPAINT_TELEA)
    # 자막 줄: 항상 검사해서 흰 글씨+어두운 테두리가 있으면 지움
    roi = f[1236:1388, 20:1060]
    m = textmask(roi.astype(int)) | sens_mask(roi)
    if s is not None or any(x[0]-0.7 <= t < x[1]+0.7 for x in SUBS):
        if m.sum() > 0: f[1236:1388, 20:1060] = cv2.inpaint(roi, m, 7, cv2.INPAINT_TELEA)

    im = Image.fromarray(f).convert('RGBA'); d = ImageDraw.Draw(im, 'RGBA')

    if title:
        pill(d, 540, 291, 'INFP × 戦争', 50, (255, 216, 77), (58, 37, 0), 28, 80, r=16, shadow=False)
        outlined(d, 540, 440, 'もし世界中が', 118, (255, 255, 255), DARK_OUT, 9)
        outlined(d, 540, 630, 'INFPで、', 176, (201, 178, 252), DARK_OUT, 11)
        if t >= 0.83: outlined(d, 540, 822, '戦争が起きたら？', 100, (255, 255, 255), DARK_OUT, 8)
        if bm is not None and bm.sum() > 0:
            n, l, st, c = cv2.connectedComponentsWithStats(cv2.dilate(bm, np.ones((31, 31), np.uint8)))
            for i in range(1, n):
                if st[i, 4] > 1500:
                    outlined(d, c[i][0], 1095 + c[i][1], 'ブルブル', 40, (255, 255, 255), DARK_OUT, 6, 'bold')

    ct = chip_text(t)
    if ct and chip_w and not title:
        fs = 54 if tw(ct, 54) < 860 else 46
        pill(d, 540, 281, ct, fs, (255, 255, 255, 255), (51, 51, 51), 36, 104, minw=chip_w + 6, shadow=False)

    for (bb, ref, txt, fg) in bubs:
        x0, y0, x1, y1 = bb; h = y1 - y0 + 12; cx = (x0 + x1) / 2; cy = (y0 + y1) / 2
        fs = max(18, int(h * 0.46))
        w = max(x1 - x0 + 14, tw(txt, fs) + h * 0.7)
        d.rounded_rectangle([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2], h / 2, fill=tuple(ref))
        d.text((cx, cy), txt, font=F(fs), fill=fg, anchor='mm')

    if card:
        kind, a = card
        ci = card_img(kind, t)
        if a < 1:
            ci = ci.copy(); ci.putalpha(Image.eval(ci.getchannel('A'), lambda v: int(v * a)))
        cx, cy = (533, 755) if kind == 'to' else (545, 772)
        im.alpha_composite(ci, (int(cx - ci.width / 2), int(cy - ci.height / 2)))
        d = ImageDraw.Draw(im, 'RGBA')

    if s:
        lines = s[3].split('\n')
        if len(lines) == 1:
            fs = 62 if tw(lines[0], 62, 'black') <= 980 else 54
            outlined(d, 540, 1293, lines[0], fs, (255, 255, 255), DARK_OUT, 7)
        else:
            outlined(d, 540, 1266, lines[0], 58, (255, 255, 255), DARK_OUT, 7)
            outlined(d, 540, 1342, lines[1], 58, (255, 255, 255), DARK_OUT, 7)
    if s and s[2] and spk_w:
        lab, bg, fg = SPK[s[2]]
        pill(d, 540, 1200, lab, 34, bg, fg, 26, 68, shadow=False, minw=spk_w + 6)

    out = np.asarray(im.convert('RGB'))
    if PREV is None: enc.stdin.write(out.tobytes())
    else: Image.fromarray(out).save(f'prev_{t:05.2f}.jpg', quality=88)
    fi += 1
if PREV is None:
    enc.stdin.close(); enc.wait()
print('frames', fi)
