import glob,subprocess,sys
fs=sorted(glob.glob('shots/*.png'),key=lambda f:(int(f.split('/')[1].split('_')[0][1:]),float(f.split('_')[1][:-4])))
groups={}
for f in fs: groups.setdefault(f.split('/')[1].split('_')[0],[]).append(f)
for g,L in groups.items():
    if len(L)==1: L=L*2
    subprocess.run(['ffmpeg','-y','-loglevel','error',*sum([['-i',f] for f in L],[]),'-filter_complex',''.join(f'[{i}]scale=270:480[s{i}];' for i in range(len(L)))+''.join(f'[s{i}]' for i in range(len(L)))+f'xstack=inputs={len(L)}:layout='+'|'.join(f'{(i%5)*270}_{(i//5)*480}' for i in range(len(L)))+':fill=black',f'tile_{g}.jpg'],check=True)
print(list(groups))
