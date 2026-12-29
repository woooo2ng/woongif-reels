import json,re,sys
d=json.load(open(sys.argv[1]))['transcripts'][0];print(d['text'],d['word_count'],len(d['words']))
W=[w for w in d['words'] if w['text'].strip() and w.get('type')!='spacing']
norm=lambda s:re.sub(r'[^가-힣0-9A-Za-z]','',s)
a=[];
for w in W:
    s=norm(w['text']);
    for i,c in enumerate(s): a.append((c,w['start']+(w['end']-w['start'])*i/len(s),w['start']+(w['end']-w['start'])*(i+1)/len(s)))
L=open('script.txt').read().strip().split('\n');tok=[t for l in L for t in l.split()]
b=[(c,i) for i,t in enumerate(tok) for c in norm(t)]
import difflib
sa=''.join(x[0] for x in a);sb=''.join(x[0] for x in b);print('same' if sa==sb else 'DIFF')
m={}
for o in difflib.SequenceMatcher(None,sa,sb,autojunk=False).get_opcodes():
    if o[0]!='equal':print(o,sa[o[1]:o[2]],sb[o[3]:o[4]])
    n=o[4]-o[3]
    for k in range(n):
        j=o[1]+(k if o[0]=='equal' else int(k*(o[2]-o[1])/n));m[o[3]+k]=min(j,len(a)-1)
out=[]
p=0
for i,t in enumerate(tok):
    n=len(norm(t));out.append(dict(text=t,start=round(a[m[p]][1],3),end=round(a[m[p+n-1]][2],3)));p+=n
json.dump(dict(text='\n\n'.join(L),words=out),open('raw/scribe.json','w'),ensure_ascii=False)
