# [JP INTP 전쟁편] 역할별 1테이크를 무음 구간 중간점에서 대사별로 자른다. -ss/-t는 반드시 -i 앞에.
import subprocess, os, re, json
os.makedirs('lines', exist_ok=True)
R = {
 'raw/nar.mp3': [('n1',0,4.15),('n2',4.15,9.48),('n3',9.48,17.40),('n4',17.40,23.29),('n5',23.29,28.50),('n6',28.50,35.63),('n7',35.63,42.82),('n8',42.82,51.57)],
 'raw/gen.mp3': [('g1',0,2.39),('g2',2.39,4.15),('g3',4.15,7.21),('g4',7.21,8.24),('g5',8.24,10.20),('g6',10.20,12.65),('g7',12.65,14.86),('g8',14.86,18.09),('g9',18.09,21.47)],
 'raw/foeg.mp3':[('e1',0,3.50),('e2',3.50,7.26),('e3',7.26,10.91)],
 'raw/sol.mp3': [('s1',0,2.69),('s2',2.69,5.35),('s3',5.35,8.34),('s4',8.34,9.24),('s5',9.24,18.95),('s6',18.95,22.15),('s7',22.15,25.75),('c1',25.75,27.08)],
 'raw/foe.mp3': [('x1',0,1.76),('x2',1.76,4.33),('x3',4.33,7.31),('x4',7.31,9.59),('x5',9.59,12.50),('c2',12.50,13.79)],
}
def vd(f):
    o=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.search(r'mean_volume: ([-\d.]+)',o).group(1)),float(re.search(r'max_volume: ([-\d.]+)',o).group(1))
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
bad=[];CUTS={}
for f,L in R.items():
    for nm,a,b in L:
        Lc=round(b-a,3);CUTS[nm]=[a,0]
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{Lc:.3f}','-i',f,'-af',f'afade=t=in:d=0.02,afade=t=out:st={max(0,Lc-0.04):.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
        mv,mx=vd(f'lines/{nm}.wav')
        if mv<=-35 and mx>-25:
            g=-26-mv
            subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{Lc:.3f}','-i',f,'-af',f'volume={g:.1f}dB,afade=t=in:d=0.02,afade=t=out:st={max(0,Lc-0.04):.3f}:d=0.04','-ar','48000','-ac','1',f'lines/{nm}.wav'],check=True)
            mv,mx=vd(f'lines/{nm}.wav');print(nm,'boosted',round(g,1))
        dd=dur(f'lines/{nm}.wav');ok=mv>-35 and abs(dd-Lc)<=0.1
        if not ok: bad.append(nm)
        print(nm,a,b,round(dd,2),mv,mx,'OK' if ok else 'FAIL')
json.dump(CUTS,open('lines/cuts.json','w'))
print('FAILED',bad) if bad else print('all clips ok')
