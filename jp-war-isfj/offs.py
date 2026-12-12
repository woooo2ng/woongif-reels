import subprocess, numpy as np, json
SR=48000
def raw_line(name, sp):
    raw = subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'lines/{name}.wav','-af',f'atempo={sp}','-f','f32le','-ac','1','-ar',str(SR),'-'])
    return np.frombuffer(raw,np.float32).copy()
def trim0(x):
    a=np.where(np.abs(x)>0.01)[0]; return x[max(0,a[0]-600):a[-1]+2400] if len(a) else x
NOCOMP={'g8','e3','n7'}
def loadv(name):
    sp=1.12 if name[0]=='n' else 1.1
    x=trim0(raw_line(name,sp))
    if name not in NOCOMP:
        fr=int(0.02*SR); n=len(x)//fr; lv=np.array([np.abs(x[i*fr:(i+1)*fr]).max() for i in range(n)]); keep=[]; i=0
        while i<n:
            j=i
            while j<n and lv[j]<0.012: j+=1
            if j-i>18 and i>0 and j<n: keep.append((i,i+9)); keep.append((j-9,j)); i=j
            elif j>i: keep.append((i,j)); i=j
            else: keep.append((i,i+1)); i+=1
        x=np.concatenate([x[a*fr:b*fr] for a,b in keep]+[x[n*fr:]])
    return x
def onsets(x, minq=0.2):
    fr=int(0.02*SR); n=len(x)//fr; lv=np.array([np.abs(x[i*fr:(i+1)*fr]).max() for i in range(n)])
    on=[]; q=99; 
    for i in range(n):
        if lv[i]>0.02:
            if q>=minq/0.02 or not on: on.append(round(i*0.02,2))
            q=0
        else: q+=1
    return on
import sys
for nm in sys.argv[1:]:
    x=loadv(nm); print(nm, round(len(x)/SR,2), onsets(x))
