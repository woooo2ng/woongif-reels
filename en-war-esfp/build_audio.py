# [EN] ESFP 전쟁편 — 장면별 음성(v{i}.wav). 대사는 lines/*.wav(split.py), 앞뒤 무음 정리 + 내레이션 1.08·대사 1.05배
import subprocess, json, os
os.makedirs('trim',exist_ok=True);os.makedirs('audio',exist_ok=True)
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
SR=48000
TTSFX='highpass=f=350,lowpass=f=3800,acrusher=bits=10:mix=0.35,volume=1.1'
def trim(name, extra=''):
    out=f'trim/{name}.wav'
    af='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse'
    af+=',atempo='+('1.08' if name[0]=='n' else '1.05')
    if extra: af+=','+extra
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'lines/{name}.wav','-af',af,'-ar',str(SR),'-ac','1',out],check=True)
    return out
# 효과음: 띵(후원 알림), 찰칵(셔터)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i','sine=f=1318:d=0.18','-f','lavfi','-i','sine=f=1760:d=0.35','-filter_complex','[0]volume=0.5,afade=t=out:st=0.1:d=0.08[a];[1]volume=0.5,afade=t=out:st=0.05:d=0.3[b];[a][b]concat=n=2:v=0:a=1,aresample=48000','-ac','1','trim/ding.wav'],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i','anoisesrc=d=0.03:c=white:a=0.8','-f','lavfi','-i','anullsrc=r=48000:cl=mono:d=0.04','-f','lavfi','-i','anoisesrc=d=0.05:c=pink:a=0.6','-filter_complex','[0]highpass=f=1500,aresample=48000[a];[2]bandpass=f=2500,afade=t=out:st=0.01:d=0.04,aresample=48000[c];[a][1][c]concat=n=3:v=0:a=1','-ac','1','trim/shutter.wav'],check=True)
PRE={2:2.75};POST={4:1.6,6:0.8}
SC=[[('g1',0),('n1',0.5)],
    [('s2a',0),('s2b',0.2),('g2',0.35)],
    [('shutter',0),('e3a',0.73),('e3b',0.2),('s3',0.35),('n3',0.45)],
    [('n4',0),('g4',0.35)],
    [('c5a',0),('c5b',0.15),('g5a',0.3),('n5',0.4),('ding',0.35),('t5a',0.05),('t5b',0.25),('g5b',0.35)],
    [('j6a',0),('j6b',0.25),('g6a',0.35),('g6b',0.25),('n6a',0.4),('n6b',0.3)],
    [('n7a',0),('n7b',0.15),('n7c',0.15),('g7a',0.4),('g7b',0.2)]]
info=[]
for si,lines in enumerate(SC):
    files=[];t=PRE.get(si,0);starts=[]
    for name,gap in lines:
        f=f'trim/{name}.wav' if name in('ding','shutter') else trim(name, TTSFX if name.startswith('t5') else '')
        t+=gap; starts.append([name,round(t,3),round(dur(f),3)]); files.append((f,t)); t+=dur(f)
    t+=POST.get(si,0)
    inputs=[];flt=[]
    for i,(f,st) in enumerate(files):
        inputs+=['-i',f];d=int(st*1000);flt.append(f'[{i}]adelay={d}|{d}[a{i}]')
    flt.append(''.join(f'[a{i}]' for i in range(len(files)))+f'amix=inputs={len(files)}:normalize=0,apad,atrim=0:{t:.3f}[o]')
    subprocess.run(['ffmpeg','-y','-loglevel','error',*inputs,'-filter_complex',';'.join(flt),'-map','[o]','-ar','48000','-ac','1',f'audio/v{si+1}.wav'],check=True)
    info.append({'len':round(dur(f'audio/v{si+1}.wav'),3),'lines':starts})
json.dump(info,open('audio/timing.json','w'),ensure_ascii=False,indent=1)
json.dump([x['len'] for x in info],open('voice.json','w'))
for i,x in enumerate(info): print(i,x)
print('total',sum(x['len']+0.7 for x in info)+0.3)
