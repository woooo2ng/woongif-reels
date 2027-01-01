# 일본어 TTS(역할별 1테이크)를 대사 단위로 자름. 단어 시각으로 경계를 잡고 가장 조용한 지점에서 자른다. -ss/-t는 -i 앞.
import subprocess, numpy as np, json, re, sys
SR=48000
def load(f):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-']);return np.frombuffer(raw,np.float32)
def quiet(x,a,b):
    a=max(0,int(a*SR));b=min(len(x),int(b*SR));best,bi=9,a
    for i in range(a,max(a+1,b-480),240):
        r=np.sqrt(np.mean(x[i:i+480]**2))
        if r<best:best,bi=r,i
    return (bi+240)/SR
R={
 'nar':[('n1','もし、アイエスエフピーが、プロゲーマーになったら？'),('n2','アイエスエフピーは、おこりません。ただ静かに、レーンを離れていくだけです。'),('n3','敵のスキルは、ぜんぶよけたのに。ほめられるのだけは、よけきれませんでした。'),('n4','この日、一度も噛まずに言えたのは、このひと言だけでした。')],
 'isfp':[('y1','はい！'),('y2','……でも、あのキャラ、スキンがかわいくないんだよなぁ。'),('y3','……手が、すべりました。'),('y4','だいじょうぶですよ〜。'),('y5','だいじょうぶです。'),('y6','……だいじょうぶです。'),('y7','……ぼくの、キャノン。'),('y8','……ちょっと、散歩してきます。'),('y9','……げ、芸術……？ぼくが……？'),('y10','あの……ちょっと、いいですか……バロン……'),('y11','……バロン……'),('y12','……いえ、なんでもないです。')],
 'isfp2':[('z1','この優勝は、ぼくひとりの力ではありません。みんなで勝ち取った優勝です。最後まで応援してくれたファンのみなさん、愛してます！そして、キャノンの件は……許します。'),('z2','よし、完ぺき。'),('z3','あ……その……ぼ、ぼく……ありが……とう……ございます……'),('z4','……終わった。'),('z5','家に帰って、横になりたいです。')],
 'coach':[('c1','あと十秒だぞ！カウンターだ、カウンター！あれだ、あれ選べ！'),('c2','おい、違うだろ！！')],
 'sup':[('u1','あっ、キャノン取っちゃった！ごめん！'),('u2','あっ、また取っちゃった？ごめん！'),('u3','え？'),('u4','あれ？うちのキャリー、どこ行くの？')],
 'cast':[('d1','いまのは芸術だ！！三人まとめて、かわしきった！')],
 'joon':[('t1','ドラゴン行くぞ！！'),('t2','え？なに？')],
 'kang':[('k1','ミッド押して、ミッド！！'),('k2','一回引いて、引いて！！')],
 'rep':[('p1','優勝、おめでとうございます！ひと言お願いします！'),('p2','では、いま一番したいことは何ですか？')],
}
rep={}
for role,L in R.items():
    W=[w for w in json.load(open(f'raw_ja/{role}.words.json')) if w.get('type')=='word' and w['text'].strip()]
    chars=[];
    for w in W:
        n=len(w['text']);
        for k in range(n): chars.append((w['text'][k],w['start']+(w['end']-w['start'])*k/n,w['start']+(w['end']-w['start'])*(k+1)/n))
    full=''.join(c[0] for c in chars); x=load(f'raw_ja/{role}.mp3'); dur=len(x)/SR
    norm=lambda s:re.sub(r'\s','',s)
    pos=0;spans=[]
    for n,t in L:
        t=norm(t);seg=full[pos:pos+len(t)]
        if seg!=t: print('MISMATCH',role,n,repr(seg),repr(t))
        spans.append((n,chars[pos][1],chars[min(pos+len(t),len(chars))-1][2]));pos+=len(t)
    cuts=[0.0]
    def gap(x,lo,hi):  # 실제 무음 구간(20ms RMS < -50dB) 중 가장 긴 것의 한가운데. 단어 시각은 실제 발화보다 늦게 찍히는 일이 있어 넉넉히 찾는다.
        lo=max(0,int(lo*SR));hi=min(len(x),int(hi*SR));fr=int(0.02*SR);best=(0,None);run=None
        for i in range(lo,hi-fr,fr):
            q=20*np.log10(np.sqrt(np.mean(x[i:i+fr]**2))+1e-9)
            if q<-50:
                run=(run[0] if run else i,i+fr)
                if run[1]-run[0]>best[0]: best=(run[1]-run[0],run)
            else: run=None
        return ((best[1][0]+best[1][1])/2/SR) if best[1] else None
    for (n,s,e),(n2,s2,e2) in zip(spans,spans[1:]):
        g=gap(x,e-0.6,s2+0.15); cuts.append(g if g is not None else quiet(x,e-0.05,s2+0.02))
    cuts.append(quiet(x,spans[-1][2],min(dur,spans[-1][2]+0.5)) if spans[-1][2]<dur-0.05 else dur)
    for i,(n,s,e) in enumerate(spans):
        a,b=cuts[i],cuts[i+1];d=b-a
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a:.3f}','-t',f'{d:.3f}','-i',f'raw_ja/{role}.mp3','-af',f'afade=t=in:d=0.01,afade=t=out:st={max(0,d-0.03):.3f}:d=0.03','-ar','48000','-ac','1',f'lines/{n}.wav'],check=True)
        out=subprocess.run(['ffmpeg','-i',f'lines/{n}.wav','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
        mv=[l for l in out.split('\n') if 'mean_volume' in l][0].split(':')[1].strip()
        y=load(f'lines/{n}.wav');ed=lambda z:20*np.log10(np.sqrt(np.mean(z**2))+1e-9)
        rep[n]=(round(a,2),round(b,2),round(d,2),round(s,2),round(e,2),mv,round(ed(y[:1440])),round(ed(y[-1440:])))
        print(n,rep[n])
json.dump(rep,open('lines/report.json','w'))
