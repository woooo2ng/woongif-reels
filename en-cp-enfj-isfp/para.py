import subprocess,re,itertools,json
P=["What if an ENFJ boyfriend and an ISFP girlfriend were a couple?","On day one hundred, the ENFJ planned a surprise with every customer in the café.","The ISFP was happy.","And also wanted to sink into the ground.","ENFJs hand out compliments like breathing.","Every time, the ISFP goes \"Oh, noooo~\" and then replays it at home for three hours.","The ISFP had been going to the same little shop for three years. She finally brought the ENFJ.","She had never said a word to the owner. In five minutes, the ENFJ was following the owner back and got a free gift.","The ISFP always replies \"yup.\"","But the ENFJ can read her whole mood from those three letters.","One day, a \"k.\" came.","Twelve minutes later, the ENFJ was at her door with hot taiyaki.","The ENFJ remembers everyone's birthday, but on his own birthday, nobody reached out.","…Everyone must be busy?","That day, the ISFP, who is terrified of crowds, threw a party for the first time.","She made twenty-one phone calls to invite everyone.","Do you know any ENFJ and ISFP couples?","Tag them in the comments!"]
r=subprocess.run(['ffmpeg','-i','raw/nar.mp3','-af','silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
tot=71.47
# gap candidates (all except none); boundaries are subset of 17 gaps among those before the final trailing silence
cand=[(s,e) for s,e in zip(st,en) if e<tot-0.5]
print(len(cand))
L=[len(p) for p in P];k=sum(L)/ (70.0)
best=None
for comb in itertools.combinations(range(len(cand)),17):
    b=[0]+[ (cand[i][0]+cand[i][1])/2 for i in comb]+[70.15]
    d=[b[i+1]-b[i] for i in range(18)]
    c=sum((d[i]-L[i]/k)**2 for i in range(18))
    if best is None or c<best[0]: best=(c,comb,b)
print(best[0]);b=best[2]
for i,p in enumerate(P): print(i,round(b[i],2),round(b[i+1],2),round(b[i+1]-b[i],2),p[:40])
json.dump(b,open('bounds.json','w'))
