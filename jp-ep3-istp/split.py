import subprocess, json
SEG=[(0,2.90),(3.36,8.49),(9.01,12.79),(13.11,15.46),(15.86,18.03),(18.38,20.43),(20.85,25.90),(26.24,31.20),(31.58,36.87),(37.18,44.27),(44.66,47.49)]
V=[]
for i,(a,b) in enumerate(SEG):
    d=round(b-a,3)
    # -ss/-t BEFORE -i (timestamps reset, so the fade-out time is clip-relative)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(a),'-t',str(d),'-i','raw.mp3','-af','afade=t=in:d=0.02,afade=t=out:st=%.3f:d=0.05'%(d-0.05),f'audio/v{i+1}.mp3'],check=True)
    V.append(d)
CAPT={1:[0,2.21],2:[0,2.26],3:[0,1.36],6:[0,2.86],7:[0,2.65],8:[0,2.89],9:[0,2.46,5.10]}
json.dump({'VOICE':V,'CAPT':CAPT},open('voice.json','w'))
print(V,sum(V))
