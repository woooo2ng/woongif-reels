import glob,subprocess,re,sys
fs=sorted(glob.glob('shots/*.png'),key=lambda f:tuple(float(x) for x in re.findall(r's(\d+)_([\d.]+)\.png',f)[0]))
n=int(sys.argv[1]) if len(sys.argv)>1 else 8
for k in range(0,len(fs),16):
    part=fs[k:k+16]
    subprocess.run(['ffmpeg','-y','-loglevel','error',*sum([['-i',f] for f in part],[]),'-filter_complex',''.join(f'[{i}]scale=270:480[s{i}];' for i in range(len(part)))+''.join(f'[s{i}]' for i in range(len(part)))+f'xstack=inputs={len(part)}:layout='+'|'.join(f'{(i%n)*270}_{(i//n)*480}' for i in range(len(part)))+':fill=black',f'tile{k//16}.jpg'],check=True)
