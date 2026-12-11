import glob,subprocess,re,sys
fs=sorted(glob.glob('shots/*.png'),key=lambda f:tuple(float(x) for x in re.findall(r's(\d+)_([\d.]+)\.png',f)[0]))
cols=6;w,h=360,640
n=len(fs)
fc=''.join(f'[{i}]scale={w}:{h}[s{i}];' for i in range(n))+''.join(f'[s{i}]' for i in range(n))+f'xstack=inputs={n}:layout='+'|'.join(f'{(i%cols)*w}_{(i//cols)*h}' for i in range(n))+':fill=black'
subprocess.run(['ffmpeg','-y','-loglevel','error',*sum([['-i',f] for f in fs],[]),'-filter_complex',fc,sys.argv[1] if len(sys.argv)>1 else 'tile.jpg'],check=True)
print([f.split('/')[-1] for f in fs])
