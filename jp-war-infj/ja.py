import re,sys
def sub(path, pairs):
    s=open(path,encoding='utf-8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',path,repr(a[:80])); sys.exit(1)
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)

sub('head.html',[("""const FONT='"Inter","Noto Sans CJK KR"';""","""const FONT='"Noto Sans CJK JP","Noto Sans JP"';"""),
 ("font-family:'Inter','Noto Sans CJK KR',sans-serif","font-family:'Noto Sans CJK JP',sans-serif")])
s=open('top.js',encoding='utf-8').read()
s=s.replace("Noto Sans CJK KR","Noto Sans CJK JP")
a=s.index('const TXT={');b=s.index('};',a)+2
TXT='''const TXT={
 n1:['もし世界中がINFJで、\\n戦争が起きたら？'],e1:['あっ、どうも〜！\\n遠いところ、わざわざ\\nありがとうございます！'],g1:['いえいえ、とんでもないです！','今日、いい天気ですね〜！'],n2:['この国では、戦争の始まりさえ、\\n仮面をつけていた。'],
 e2:['気にしてませんよ〜！\\nちょっと傷ついただけで！'],e3:['（心の声）国境会議。三年前。','あなたの言葉、\\n一言一句、覚えています。'],
 g2:['えっ、気づきませんでした！','ほんとにごめんなさい！'],g3:['（心の声）あの日、\\nあなたがした顔。','私も、見てました。'],n3:['両国は、会議のあいだ\\nずっと笑顔だった。','そして笑顔のまま、\\n宣戦布告した。'],
 s1:['かかってこいやぁ！！'],s2:['はっ！了解しました！'],s3:['なあ、昼メシ何？'],s4:['あっ、ありがとうございます〜！'],f1:['……あ。','自分も、それやってます。'],n4:['この国の兵士は、弾丸より\\n仮面を多く持ち歩いていた。'],
 a1:['閣下、今夜の\\n作戦会議ですが……'],g4:['……明日にしよう。'],n5:['毎日、夕方6時。\\n戦争は止まった。','みんな、社交バッテリーが\\n切れていたのだ。'],
 e4:['……仮面、\\nつけてないんですね。'],g5:['……ええ。'],e5:['……私もです。'],g6:['……人は、なぜ\\n仮面をつけるんでしょうね。'],e6:['それ、毎日\\n考えてます。'],
 n6:['人は一生をかけて、','素顔を見抜いてくれる\\nたった一人を探すという。','二人の将軍は、\\nその人を……','……敵軍の中に見つけた。'],
 e7:['今日は容赦しませんからね〜！'],g7:['こちらこそ〜！'],n7:['戦争3年目、死者ゼロ。','昼は、仮面をつけて戦い、','夜は、仮面を外して会っている。'],
};'''
s=s[:a]+TXT+s[b:]
s=s.replace("if(nx&&t>=LEAD+nx[0]-0.6){idx--;}","if(nx&&nx[0]-L[idx][0]<0.6){idx--;}")
s=s.replace("// ===== [EN] If everyone was INFJ… and a war broke out? (가면 버전) =====","// ===== [JP] もし世界中がINFJで、戦争が起きたら？ (仮面版) =====")
s=s.replace(".end1{position:absolute;left:0;right:0;top:300px;text-align:center;font-size:92px;letter-spacing:-3px}",".end1{position:absolute;left:0;right:0;top:300px;text-align:center;font-size:96px;letter-spacing:-3px;white-space:nowrap}")
s=s.replace(".end2{position:absolute;left:0;right:0;top:440px;text-align:center;font-size:58px}",".end2{position:absolute;left:0;right:0;top:440px;text-align:center;font-size:54px;white-space:nowrap}")
s=s.replace(".tag{top:250px}",".tag{top:150px;white-space:nowrap}")
open('top.js','w',encoding='utf-8').write(s)

sub('scenes.js',[
 ("'Thanks for coming~!'","'わざわざありがとう〜！'"),("'Lovely weather today~!'","'いい天気ですね〜！'"),
 ("chip('Small talk before war: 4 min')","chip('開戦前の世間話：4分')"),
 ('<div class="tag">INFJ × WAR</div><div class="title1 out" style="font-size:120px">If everyone</div><div class="title2 out" style="color:${C_T};font-size:170px;letter-spacing:-5px">was INFJ</div><div class="title3 out" style="font-size:86px;letter-spacing:-2px">and a war broke out?</div>',
  '<div class="tag" style="top:150px">INFJ × 戦争編</div><div class="title1 out" style="top:215px;font-size:128px;letter-spacing:-2px;white-space:nowrap">もし世界中が</div><div class="title2 out" style="color:${C_T};top:345px;font-size:200px;letter-spacing:-6px;white-space:nowrap">INFJで、</div><div class="title3 out" style="top:570px;font-size:126px;letter-spacing:-2px;white-space:nowrap">戦争が起きたら？</div>'),
 ("x.fillText('DECLARATION OF WAR',w/2,70)","x.fillText('宣戦布告書',w/2,70)"),("x.measureText('DECLARATION OF WAR')","x.measureText('宣戦布告書')"),
 ("'Just a little hurt~ hehe'","'ちょっと傷ついただけ〜'"),("sb(scene,'hehe',0.8","sb(scene,'ふふっ',0.8"),("'I had no idea~ hehe'","'気づかなくて〜'"),("sb(scene,'hehe',-0.8","sb(scene,'ふふっ',-0.8"),
 ("'I remember every word.'","'一言一句、覚えてる。'"),("'I saw that face.'","'あの顔、見てたよ。'"),
 ("'OUTSIDE · MASK ON'","'建前｜仮面をつけた顔'"),("'INSIDE · BEHIND THE MASK'","'本音｜仮面の下'"),
 ("'Border summit, 3 yrs ago · Never forgot'","'3年前の国境会議・今も覚えてる'"),
 ("'Smile <b>100%</b> · Silent grudge <b>100%</b>'","'笑顔 <b>100%</b> · 根に持つ <b>100%</b>'"),
 ("'WAR DECLARED'","'宣戦布告'"),
 ("tough:['Tough'","tough:['強気'"),("polite:['Polite'","polite:['敬語'"),("casual:['Chill'","casual:['タメ口'"),("makeBubble('Tough'","makeBubble('強気'"),
 ("'Come at me!!'","'かかってこい！！'"),("'Sir, yes sir!'","'はっ！了解！'"),('"Yo, what\'s for lunch?"',"'昼メシ何〜？'"),("'Oh! Thank you so much~'","'ありがとうございます〜'"),
 ("'…Oh. I do that too.'","'……あ、自分もやってます'"),
 ("chip('Mask swaps: 4 per second')","chip('仮面の付け替え：1秒に4回')"),("chip('First real bond with the enemy')","chip('敵と初めて心が通った瞬間')"),
 ("'*sigh*'","'はぁ……'"),('"General, tonight\'s meeting…"',"'閣下、今夜の会議ですが……'"),("'…Tomorrow.'","'……明日にしよう'"),
 ("<small>Recharging alone</small>","<small>ひとり充電中</small>"),("chip('6:00 PM · Social hours: OVER')","chip('18:00 · 社交タイム終了')"),
 ("'…Forgot your mask?'","'……仮面は？'"),("'…No.'","'……ええ。'"),("'…Me neither.'","'……私も。'"),("'Why the masks?'","'なぜ仮面？'"),("'Every. Single. Day.'","'毎日考えてる'"),
 ("chip('Mask: still hanging in the tent')","chip('仮面：テントに掛けっぱなし')"),("chip('Small talk: 0 min · Deep talk: 7 hrs')","chip('世間話 0分・深い話 7時間')"),
 ("['Life','Death','The universe','Why do we wear masks?']","['人生','死','宇宙','人はなぜ仮面をつける？']"),
 ("'No mercy~!'","'容赦しませんよ〜！'"),("'Oh, likewise~!'","'こちらこそ〜！'"),("textSprite('wink',90","textSprite('ウインク',70"),
 ("chip('War: Year 3 · Casualties: 0')","chip('開戦から3年・死者：0')"),
 ("'Follow for more!'","'次の戦争編は？'"),("'Which type goes to war next?'","'どのタイプがいい？コメントで教えてね'"),
])
