# 장면별 대사(v*.wav, 장면 시작+LEAD) + 효과음(x*.wav) + 잔잔한 패드 BGM(목소리보다 약 15dB 낮게) → 영상과 합치기
import subprocess, json, numpy as np
V0 = json.load(open('voice.json'))
SKIP = {1}  # v2: NG(역광) 장면 뺌 — 지웅 피드백
IDX = [i for i in range(len(V0)) if i not in SKIP]
V = [V0[i] for i in IDX]
n = [round((v + 0.7 + (0.3 if i == len(V) - 1 else 0)) * 30) for i, v in enumerate(V)]
starts = []; acc = 0
for k in n: starts.append(acc / 30); acc += k
T = acc / 30; N = len(V); SR = 48000
# --- 패드 BGM (jp-en-war-infp와 같은 코드 진행) ---
L = int(T * SR); t = np.arange(L) / SR; f = lambda m: 440 * 2 ** ((m - 69) / 12)
bgm = np.zeros(L); CH = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]; bar = 2.4
for bi in range(int(T / bar) + 1):
    s0 = int(bi * bar * SR); s1 = min(L, int((bi + 1) * bar * SR) + SR // 4)
    if s0 >= L: break
    tt = np.arange(s1 - s0) / SR; ch = CH[bi % 4]
    pad = sum(np.sin(2 * np.pi * f(m) * tt) + 0.3 * np.sin(2 * np.pi * f(m) * 2 * tt) for m in ch) / len(ch)
    pad *= np.minimum(1, tt / 0.4) * np.minimum(1, (s1 - s0) / SR - tt + 0.05)
    bgm[s0:s1] += pad
    for k, m in enumerate([ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[3] + 12]):
        p0 = s0 + int(k * bar / 4 * SR); Lp = int(0.6 * SR)
        if p0 + Lp > L: continue
        pt = np.arange(Lp) / SR; bgm[p0:p0 + Lp] += 0.6 * np.sin(2 * np.pi * f(m + 0) * pt) * np.exp(-pt / 0.18)
bgm *= np.minimum(1, t / 1.0) * np.minimum(1, (T - t) / 1.2)
bgm *= 10 ** (-35 / 20) / np.sqrt(np.mean(bgm ** 2))   # BGM RMS -35dB (대사 클립 평균 -20dB 대비 약 15dB 낮게)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'bed.wav'], input=bgm.astype(np.float32).tobytes(), check=True)
inputs = []; filt = []
for i in range(N):
    inputs += ['-i', f'audio/v{IDX[i]+1}.wav']; d = int((starts[i] + 0.25) * 1000)
    filt.append(f'[{i}:a]adelay={d}|{d},aresample=48000[a{i}]')
for i in range(N):  # 효과음은 장면 시작 기준
    inputs += ['-i', f'audio/x{IDX[i]+1}.wav']; d = int(starts[i] * 1000)
    filt.append(f'[{N+i}:a]adelay={d}|{d},aresample=48000,volume=0.9[x{i}]')
inputs += ['-i', 'bed.wav']
filt.append(''.join(f'[a{i}]' for i in range(N)) + f'amix=inputs={N}:normalize=0[vo]')
filt.append(''.join(f'[x{i}]' for i in range(N)) + f'amix=inputs={N}:normalize=0[fx]')
filt.append(f'[vo][fx][{2*N}:a]amix=inputs=3:normalize=0,apad,atrim=0:{T:.3f},loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st={T-0.4:.3f}:d=0.4[out]')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', ';'.join(filt), '-map', '[out]', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', 'voice.m4a'], check=True)
open('list.txt', 'w').write(''.join(f"file 'out/scene_{i}.mp4'\n" for i in IDX))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', 'video.mp4'], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'video.mp4', '-i', 'voice.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'woongif_JP_007_ESFP_war_v2.mp4'], check=True)
print('T', T, 'starts', starts)
