import subprocess, json
SEG=[(0,2.98),(3.70,10.34),(11.0,17.83),(18.37,24.25),(24.83,30.85),(31.40,36.06),(36.58,41.86),(42.38,47.11),(47.68,50.91)]
V=[]
for i,(a,b) in enumerate(SEG):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(a),'-t',str(round(b-a,3)),'-i','raw.mp3','-af','afade=t=in:d=0.02,afade=t=out:st=%.3f:d=0.05'%(b-a-0.05),f'audio/v{i+1}.mp3'],check=True)
    V.append(round(b-a,3))
CAPT={1:[0,3.26],2:[0,2.54,4.4],3:[0,3.12],4:[0,2.95],5:[0,2.82],6:[0,2.34],7:[0,2.18]}
json.dump({'VOICE':V,'CAPT':CAPT},open('voice.json','w'))
print(V,sum(V))
