# v1 음성에서 첫 줄·마지막 질문만 새 음성으로 바꿔 raw/nar.mp3(wav 내용) + scribe.json 을 만든다
import json,subprocess,numpy as np
SR=48000
def load(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32)
o=json.load(open('raw/scribe_v1.json'));P=o['text'].split('\n\n');W=o['words'];x=load('raw/nar_v1.mp3')
w2=[{'text':w['text'].strip(),'start':w['start'],'end':w['end']} for w in json.load(open('raw/words2.json')) if w['text'].strip()];y=load('raw/nar_title2.mp3')
N=['이엔에프피가, 나한테만 조용하다면?','여러분한테만 조용한 이엔에프피, 있나요?'];assert [w['text'] for w in w2]==' '.join(N).split(),w2
def q(z,a,b):
    h=480;i0,i1=int(a*SR),int(b*SR);e=[np.sqrt((z[i:i+h]**2).mean()) for i in range(i0,i1-h,h)];return (i0+int(np.argmin(e))*h+h//2)/SR
G=[];i=0
for p in P: n=len(p.split());G.append(W[i:i+n]);i+=n
cut=lambda k:q(x,G[k][-1]['end']-0.1,G[k+1][0]['start']+0.1)
a,b=cut(0),cut(17);b0=cut(16);m=q(y,w2[2]['end']-0.1,w2[3]['start']+0.1)
out=[];ws=[];t=0;gap=np.zeros(int(.4*SR),np.float32)
for z,s,e,l in [(y,0,m,w2[:3]),(x,a,b0,sum(G[1:17],[])),(y,m,len(y)/SR,w2[3:]),(x,b,len(x)/SR,G[18])]:
    c=z[int(s*SR):int(e*SR)];ws+=[{'text':w['text'],'start':max(0,w['start']-s+t),'end':w['end']-s+t} for w in l];out+=[c,gap];t+=(len(c)+len(gap))/SR
z=np.concatenate(out);subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k','raw/nar.mp3'],input=z.tobytes(),check=True)
json.dump({'text':'\n\n'.join([N[0]]+P[1:17]+[N[1],P[18]]),'words':ws},open('raw/scribe.json','w'),ensure_ascii=False)
open('raw/script.txt','w').write('\n\n'.join([N[0]]+P[1:17]+[N[1],P[18]])+'\n')
