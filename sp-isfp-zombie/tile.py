import glob,subprocess,sys
fs=sorted(glob.glob('shots/*.png'),key=lambda f:(int(f.split('/s')[1].split('_')[0]),float(f.split('_')[1][:-4])))
n=len(fs);cols=min(6,n)
subprocess.run(['ffmpeg','-y','-loglevel','error',*sum([['-i',f] for f in fs],[]),'-filter_complex',''.join(f'[{i}]scale=360:640[s{i}];' for i in range(n))+''.join(f'[s{i}]' for i in range(n))+f'xstack=inputs={n}:layout='+'|'.join(f'{(i%cols)*360}_{(i//cols)*640}' for i in range(n))+':fill=black','tile.jpg'],check=True)
