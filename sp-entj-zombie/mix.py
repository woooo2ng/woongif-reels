# 장면별 음성(v)·효과음(x)을 numpy로 배치 → 2패스 loudnorm(linear) → 영상 합치기
import subprocess, json, numpy as np
SR = 48000
V = json.load(open('voice.json'))
n = [round((v + 0.7 + (0.3 if i == len(V) - 1 else 0)) * 30) for i, v in enumerate(V)]
starts = []; acc = 0
for k in n: starts.append(acc / 30); acc += k
T = acc / 30
def rd(p): return np.frombuffer(subprocess.check_output(['ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']), np.float32)
buf = np.zeros(int(T * SR) + SR)
def place(x, t):
    p = int(round(t * SR)); m = min(len(x), len(buf) - p); buf[p:p + m] += x[:m]
for i in range(len(V)):
    place(rd(f'audio/v{i + 1}.wav'), starts[i] + 0.25)
    place(rd(f'audio/x{i + 1}.wav') * 0.9, starts[i])
buf = buf[:int(T * SR)]
f = int(0.4 * SR); buf[-f:] *= np.linspace(1, 0, f)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ac', '2', 'pre.wav'], input=buf.astype(np.float32).tobytes(), check=True)
o = subprocess.run(['ffmpeg', '-i', 'pre.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(o[o.rindex('{'):o.rindex('}') + 1])
af = f"loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']},alimiter=limit=0.8:level=false"
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'pre.wav', '-af', af, '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', 'voice.m4a'], check=True)
open('list.txt', 'w').write(''.join(f"file 'out/scene_{i}.mp4'\n" for i in range(len(V))))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', 'video.mp4'], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'video.mp4', '-i', 'voice.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', 'woongif_ENTJ_zombie.mp4'], check=True)
print('T', T, m['input_i'])
