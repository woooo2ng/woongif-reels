# 받아쓰기 단어 시각을 대본 단어에 글자 단위로 맞춤
import json,re,sys,difflib
d=json.load(open(sys.argv[1]));W=[w for w in d['transcripts'][0]['words'] if w['type']=='word']
print(d['transcripts'][0]['text'])
txt=open('raw/script.txt').read().strip();T=txt.split()
cl=lambda s:re.sub(r'[^0-9A-Za-z가-힣]','',s)
A=[];own=[]
for i,w in enumerate(T):
    for c in cl(w):A.append(c);own.append(i)
B=[];tm=[]
for w in W:
    s=cl(w['text']);n=max(1,len(s))
    for j,c in enumerate(s):B.append(c);tm.append((w['start']+(w['end']-w['start'])*j/n,w['start']+(w['end']-w['start'])*(j+1)/n))
t=[None]*len(A)
for a,b,n in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
    for k in range(n):t[a+k]=tm[b+k]
print('안 맞은 글자',[ (A[i],T[own[i]]) for i in range(len(A)) if t[i] is None])
i=0
while i<len(A):
    if t[i] is None:
        j=i
        while j<len(A) and t[j] is None:j+=1
        s=t[i-1][1] if i else 0;e=t[j][0] if j<len(A) else tm[-1][1]
        for k in range(i,j):t[k]=(s+(e-s)*(k-i)/(j-i),s+(e-s)*(k-i+1)/(j-i))
        i=j
    i+=1
out=[]
for i,w in enumerate(T):
    q=[t[k] for k in range(len(A)) if own[k]==i];out.append({'text':w,'start':round(q[0][0],3),'end':round(q[-1][1],3)})
json.dump({'text':txt,'words':out},open('raw/scribe.json','w'),ensure_ascii=False)
