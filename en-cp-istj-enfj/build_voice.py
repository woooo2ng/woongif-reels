# [EN ISTJ x ENFJ] Liam narration 1 take (raw/nar_en.mp3) + Adam ISTJ line (raw/istj_en.mp3).
# Cut points = quietest 10 ms between Scribe word times (words.json). -ss/-t BEFORE -i. No speed-up.
import json, subprocess, numpy as np, os
SR = 48000
W = json.load(open('words.json'))
# paragraph = [first word idx, last word idx+1]
SC = [[(0,14),(14,28),(28,33)], [(33,36),(36,44),(44,55),(55,63)], None,
      [(63,73),(73,80),(80,86),(86,96)], [(96,103),(103,114),(114,125)],
      [(125,130),(130,141),(141,145)], [(145,153),(153,158)]]
def load(f):
    r = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(r, np.float32).copy()
def en(x): h=480; return np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)])
x = load('raw/nar_en.mp3'); e10 = en(x); TOT = len(x)/SR
def quiet(a,b):
    i0,i1 = max(0,int(a*100)), min(len(e10)-1,int(b*100))
    return (i0+int(np.argmin(e10[i0:i1])))/100+0.005
def mean(f):
    v = subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(v.split('mean_volume:')[1].split('dB')[0])
def cut(src,a,b,p):
    L = round(b-a,3)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{L:.3f}','-i',src,'-af',f'afade=t=in:d=0.02,afade=t=out:st={L-0.05:.3f}:d=0.05','-ar',str(SR),'-ac','1',p],check=True)
    return load(p)
def trim_bounds(ee,c0,c1):
    i0,i1 = int(c0*100), min(len(ee)-1,int(c1*100))
    idx = np.where(ee[i0:i1]>0.004)[0]
    return max(c0,(i0+idx[0])/100-0.025), min(c1,(i0+idx[-1])/100+0.01+0.15)
paras = [p for s in SC if s for p in s]
CUT = [0.0]
for k in range(len(paras)-1):
    CUT.append(quiet(W[paras[k][1]-1][2], W[paras[k+1][0]][1]))
CUT.append(TOT-0.01)
os.makedirs('audio',exist_ok=True); os.makedirs('parts',exist_ok=True)
xi = load('raw/istj_en.mp3'); ei = en(xi)
a,b = trim_bounds(ei,0.0,len(xi)/SR-0.01); yi = cut('raw/istj_en.mp3',a,b,'parts/istj.wav'); yi = yi*10**((-19-mean('parts/istj.wav'))/20)
GAP = 0.2; k = 0; V = []; CAPT = []; sus = []; mm = []
for si,pp in enumerate(SC):
    if pp is None:
        V.append(9.912); CAPT.append([0.0,2.73,5.22,8.47]); continue   # deleted scene (unused)
    segs = []
    for j in range(len(pp)):
        a,b = trim_bounds(e10,CUT[k],CUT[k+1]); p = f'parts/p{k}.wav'; y = cut('raw/nar_en.mp3',a,b,p)
        m = mean(p); mm.append(round(m,1))
        for nm,s in (('head',y[:int(0.03*SR)]),('tail',y[-int(0.08*SR):-int(0.05*SR)])):
            db = 20*np.log10(np.sqrt((s**2).mean())+1e-9)
            if db > -38: sus.append((k,nm,round(db,1)))
        segs.append(y*10**((-20-m)/20)); k += 1
    out=[]; st=[]; t=0
    for j,y in enumerate(segs):
        if j: out.append(np.zeros(int(GAP*SR))); t+=GAP
        st.append(round(t,2)); out.append(y); t+=len(y)/SR
    ys = np.clip(np.concatenate(out).astype(np.float32),-0.95,0.95)
    if si == 5:
        st.append(round(len(ys)/SR+0.55,2))
        ys = np.concatenate([ys,np.zeros(int(0.55*SR),np.float32),np.clip(yi,-0.95,0.95).astype(np.float32)])
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',f'audio/v{si+1}.mp3'],input=ys.astype(np.float32).tobytes(),check=True)
    d = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'audio/v{si+1}.mp3'],capture_output=True,text=True).stdout)
    V.append(round(d,3)); CAPT.append(st); print(si,round(d,2),st)
print('clip mean dB',mm,'(all > -35 required)'); print('suspect edges',sus)
json.dump(V,open('voice.json','w')); json.dump(CAPT,open('capt.json','w'))
print('total approx', round(sum(v+0.25 for i,v in enumerate(V) if i!=2),1))
