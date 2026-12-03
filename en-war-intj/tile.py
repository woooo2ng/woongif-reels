import sys,subprocess,glob
fs=sys.argv[2:];out=sys.argv[1]
subprocess.run(['ffmpeg','-y','-loglevel','error',*sum([['-i',f] for f in fs],[]),'-filter_complex',''.join(f'[{i}]scale=360:640[s{i}];' for i in range(len(fs)))+''.join(f'[s{i}]' for i in range(len(fs)))+f'xstack=inputs={len(fs)}:layout='+'|'.join(f'{(i%4)*360}_{(i//4)*640}' for i in range(len(fs)))+':fill=black',out],check=True)
