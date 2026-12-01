# 영어판(en-war-entp) 코드 → 일본어판 글씨 교체 (한 번 실행, 이미 적용됨)
import re
def rep(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: raise SystemExit(f'NOT FOUND in {f}: {a[:70]}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s)

rep('head.html', [
 ("font-family:'Inter','Noto Sans CJK KR',sans-serif;", "font-family:'Noto Sans CJK JP',sans-serif;"),
 ("line-height:1.32;letter-spacing:-1px;word-break:normal}", "line-height:1.32;letter-spacing:0px;word-break:keep-all;white-space:pre-line}"),
])
s = open('head.html', encoding='utf-8').read()
s = re.sub(r"const FONT=[^;]*;", "const FONT='\"Noto Sans CJK JP\"';", s)
open('head.html', 'w', encoding='utf-8').write(s)
for f in ('base.js', 'common.js', 'helpers.js', 'scenes.js', 'top.js'):
    s = open(f, encoding='utf-8').read()
    s = s.replace("'Noto Sans CJK KR'", "'Noto Sans CJK JP'").replace("toLocaleString('en-US')", "toLocaleString('ja-JP')")
    open(f, 'w', encoding='utf-8').write(s)

TXT = r"""const TXT={
 n1:[''],g1:['敵が先に動くまで、\n絶対に動くな。'],s1:['将軍…ひまです。'],g2:['同じく。'],g3:['おーい！で、宣戦布告\nいつすんの？'],
 e1:['その線を一歩でも\n越えたら、撃つ！'],s2:['…で、「越える」って\nどこからですか？'],s3:['越えてません。\n乗ってるだけです。'],e2:['…まあ、ルール上は\nセーフだな。'],
 n2:['ルールは守った。','…めちゃくちゃ、\nずる賢く。'],crowd:['撃ってみろ〜\nほら、撃ってみろよ〜！'],
 f1:['威嚇射撃！'],s4:['将軍…俺の分まで…\n生きて…'],f2:['え、空砲だったよね！？','ごめん！！当てるつもり\nなかったの！！'],s5:['ドッキリ、大成功〜！'],
 n3:['この国の人々は、\n勝つことより','相手のリアクションが\n好きだった。','そう。ドーパミン中毒\nだったのだ。'],
 s6:['将軍！敵の将軍が…','唐揚げに勝手に\nレモンかけてます！'],g4:['おい。唐揚げにレモンは\n唐揚げへの冒涜だ。'],e3:['ソースは？'],g5:['…勝つのも、\nつまらんな。','よし、今日から俺は\nレモン派だ。'],e4:['お、じゃあ俺は\nレモンなし派で。'],
 n4:['議論は9時間続いた。','唐揚げは、\n誰も食べなかった。'],
 e5a:['これが…我々の…\n最終…'],e5p:['けいこくだッ↑！'],s7:['…ぷっ。'],e6:['…笑うな！','…てか、それ\nスタンプにして。'],n5:['その日から、敵の将軍の\nLINEのアイコンは…','ずっと、あの顔だ。'],
 g6:['なあ…この戦争、\nそろそろ飽きてない？'],e7:['それな。\n今言おうと思ってた。'],n6:['人類史上はじめて、','「飽きた」で終わった\n戦争だった。'],
};"""
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const TXT=\{.*?\n\};", lambda m: TXT, s, flags=re.S)
s = s.replace("// ===== 온 세상이 ENTP인데 전쟁이 난다면? (전쟁편) =====", "// ===== [JP] もし世界中がENTPで、戦争が起きたら？ (전쟁편 일본어판) =====")
# 자막 버그 수정(jp-war-istp와 같음): 0.6초 미만 쉼만 이전 자막 유지
s = s.replace("if(nx&&t>=LEAD+nx[0]-0.6){idx--;}", "if(nx&&nx[0]-L[idx][0]<0.6){idx--;}")
open('top.js', 'w', encoding='utf-8').write(s)

rep('scenes.js', [
 # 공통 소품
 ("'<small>DOPAMINE</small>", "'<small>ドーパミン</small>"),
 ("b.textContent=v>=100?'MAX':", "b.textContent=v>=100?'満タン':"),
 ("c.font=`900 54px ${FONT}`;c.fillText('BLANKS',w/2,h/2+4)", "c.font=`900 70px ${FONT}`;c.fillText('空砲',w/2,h/2+4)"),
 # 唐揚げ(파인애플 피자 대신): 접시 + 양상추 + 唐揚げ(N) + 레몬즙 조각(sauce)
 ("const cr=new THREE.Mesh(new THREE.CylinderGeometry(0.39,0.39,0.05,24),lamb(0xdca560));cr.position.y=0.045;g.add(cr);",
  "const cr=new THREE.Mesh(new THREE.CylinderGeometry(0.33,0.36,0.03,9),lamb(0x8cc96a));cr.position.y=0.03;g.add(cr);"),
 ("const ch=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.02,24),lamb(0xf5d36b));ch.position.y=0.07;g.add(ch);",
  "const ch=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.05,3),lamb(0xffe23a));ch.rotation.z=Math.PI/2;ch.position.set(0.3,0.07,0.12);g.add(ch);"),
 ("for(let i=0;i<7;i++){const n=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.015,12),lamb(0xc8422e).clone());const a=r()*Math.PI*2,d=0.08+r()*0.2;n.position.set(Math.cos(a)*d,0.085,Math.sin(a)*d);g.add(n);N.push(n)}",
  "for(let i=0;i<9;i++){const n=new THREE.Mesh(new THREE.IcosahedronGeometry(0.085,0),lamb(0xc8842e).clone());const a=i/9*Math.PI*2+r()*0.4,d=i===0?0:0.1+r()*0.13;n.position.set(Math.cos(a)*d,0.1+(i===0?0.06:0),Math.sin(a)*d);n.rotation.set(r()*3,r()*3,0);n.scale.set(1,0.8,1.1);g.add(n);N.push(n)}"),
 ("for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.035,0.05),pm);const a=r()*Math.PI*2,d=r()*0.29;c.position.set(Math.cos(a)*d,0,Math.sin(a)*d);c.rotation.y=r()*3;sauce.add(c)}",
  "for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(0.03,8,6),pm);const a=r()*Math.PI*2,d=r()*0.25;c.position.set(Math.cos(a)*d,0.07,Math.sin(a)*d);c.scale.y=0.4;sauce.add(c)}"),
 ("const bowl=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.08,0.1,14),lamb(0xf4f4f4));scene.add(bowl);{const f=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,0.02,14),lamb(0xffe23a));f.position.y=0.045;bowl.add(f)}",
  "const bowl=new THREE.Mesh(new THREE.SphereGeometry(0.1,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2),lamb(0xffd51a));scene.add(bowl);{const f=new THREE.Mesh(new THREE.CircleGeometry(0.095,16),lamb(0xfff3a0));f.rotation.x=-Math.PI/2;f.position.y=0.001;bowl.add(f)}"),
 ("TS2.userData.N.forEach(n=>n.material.color.set(lerpCol('#c8422e','#7a4a40',ck)))", "TS2.userData.N.forEach(n=>n.material.color.set(lerpCol('#c8842e','#7a6450',ck)))"),
 # 0. 국경 대치 (타이틀)
 ("const b1=bubS(G,'Do NOT move.',{size:0.0017}),b2=bubS(S1,'General… I\\'m bored',{size:0.004}),b3=bubS(G,'Same.',{size:0.0019}),b4=bubS(G,'So when\\'s the war?',{size:0.0017});",
  "const b1=bubS(G,'絶対に動くな。',{size:0.0017}),b2=bubS(S1,'将軍…ひまです',{size:0.0036}),b3=bubS(G,'同じく。',{size:0.0019}),b4=bubS(G,'宣戦布告いつ？',{size:0.0017});"),
 ("const ch=chip('Standoff: 3 min');", "const ch=chip('にらみ合い 3分経過');"),
 ('<div class="tag">ENTP × WAR</div><div class="title1 out" style="font-size:120px">If everyone</div><div class="title2 out" style="color:${C_T};font-size:170px;letter-spacing:-5px">was ENTP</div><div class="title3 out" style="font-size:96px;letter-spacing:-2px">and a war broke out?</div>',
  '<div class="tag">ENTP × 戦争</div><div class="title1 out" style="font-size:116px;letter-spacing:0">もし世界中が</div><div class="title2 out" style="color:${C_T};font-size:180px;letter-spacing:-4px">ENTPで、</div><div class="title3 out" style="font-size:104px;letter-spacing:0">戦争が起きたら？</div>'),
 # 1. 국경선 걸치기
 ("signBoard(scene,'CROSS = FIRE',2.6,-5.6,0,{fs:68});signBoard(scene,'CROSS = FIRE',-6.5,-5.6,0,{fs:68});",
  "signBoard(scene,'越えたら撃つ',2.6,-5.6,0,{fs:74});signBoard(scene,'越えたら撃つ',-6.5,-5.6,0,{fs:74});"),
 ("const b1=bubF(EG,'Cross it and we shoot!',{size:0.0016}),b2=bubS(S1,'Where does \"over\" start?',{size:0.0034}),b3=bubS(S1,'Not over. Just ON it.',{size:0.0015}),b4=bubF(EG,'…Technically legal',{size:0.0016});",
  "const b1=bubF(EG,'越えたら撃つ！',{size:0.0017}),b2=bubS(S1,'「越える」ってどこから？',{size:0.0032}),b3=bubS(S1,'乗ってるだけです',{size:0.0015}),b4=bubF(EG,'…ルール上はセーフ',{size:0.0016});"),
 ("bubS(al[i].p,'Shoot me~',{size:0.0042})", "bubS(al[i].p,'撃ってみろ〜',{size:0.0040})"),
 # 2. 공포탄 → 케첩 몰카
 ("labelSprite('PRANK!',{bg:'#ffe066',fg:'#c8231b',fs:80,size:0.0019})", "labelSprite('ドッキリ！',{bg:'#ffe066',fg:'#c8231b',fs:80,size:0.0017})"),
 ("const b1=bubF(F,'Warning shot!',{size:0.0022}),b2=bubS(A,'Live… for both of us…',{size:0.0014,y:1.0}),b3=bubF(F,'Those were blanks?!',{size:0.0018,y:1.6}),b4=bubF(F,'I\\'m sorry!!',{size:0.0018,y:1.6}),b5=bubS(A,'Gotcha! lol',{size:0.0015,y:2.3}),b6=bubF(F,'……',{size:0.0018,y:1.6});",
  "const b1=bubF(F,'威嚇射撃！',{size:0.0022}),b2=bubS(A,'俺の分まで…生きて…',{size:0.0014,y:1.0}),b3=bubF(F,'空砲だったよね！？',{size:0.0017,y:1.6}),b4=bubF(F,'ごめん！！',{size:0.0018,y:1.6}),b5=bubS(A,'ドッキリでした〜',{size:0.0015,y:2.3}),b6=bubF(F,'……',{size:0.0018,y:1.6});"),
 ("labelSprite('PRANK',{bg:'#ffe066',fg:'#c8231b',fs:70,size:0.004})", "labelSprite('ドッキリ',{bg:'#ffe066',fg:'#c8231b',fs:70,size:0.0036})"),
 ("'<div>Casualties <b>0</b></div><div>Pranks <b class=\"c\">0</b></div><div>Ketchup used <b>+3,000%</b></div>'",
  "'<div>死傷者 <b>0</b>人</div><div>ドッキリ <b class=\"c\">0</b>回</div><div>ケチャップ消費 <b>+3,000%</b></div>'"),
 # 3. 唐揚げレモン論争
 ("const bS=bubS(B,'He puts PINEAPPLE on it!',{size:0.0016}),bG=bubS(G,'Crime against pizza.',{size:0.0015});",
  "const bS=bubS(B,'唐揚げに勝手にレモン！',{size:0.0015}),bG=bubS(G,'唐揚げへの冒涜だ。',{size:0.0015});"),
 ("const ARG=['Point 1: fruit ≠ topping','Point 2: Italy said no','Point 3: soggy crust','Rebutted','Re-rebutted'];",
  "const ARG=['論点1：衣がしなしな','論点2：味が変わる','論点3：勝手にかけるな','反論','再反論'];"),
 ("const bG5=sb(scene,'…Winning is boring',-0.8,2.75,-4.3,{c:AB,size:0.0022});const bE4=sb(scene,'Then I\\'m anti-pineapple',0.8,2.75,-5.7,{c:FB,size:0.0022});",
  "const bG5=sb(scene,'…勝つのもつまらん',-0.8,2.75,-4.3,{c:AB,size:0.0022});const bE4=sb(scene,'じゃあ俺はなし派',0.8,2.75,-5.7,{c:FB,size:0.0022});"),
 ("const LB=['Pineapple is wrong','No, it\\'s elite','Source?','Rebutted','Rebutted that too','Ok fair','But flip it around'];",
  "const LB=['レモンは邪道','いや、正義','ソースは？','反論','それも反論','一理ある','でも逆に考えて'];"),
 ("const bE=bubF(E2,'Source?',{size:0.0024});", "const bE=bubF(E2,'ソースは？',{size:0.0024});"),
 ("'<div>Debate: <b class=\"h\">0</b> hrs</div><div>Sides switched: <b class=\"n\">0</b>x</div>'",
  "'<div>議論 <b class=\"h\">0</b>時間</div><div>寝返り <b class=\"n\">0</b>回</div>'"),
 # 4. 최후통첩 → 스탬프
 ("x.font=`900 104px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('ULTIMATUM',w/2,h/2+4)",
  "x.font=`900 116px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('最後通告',w/2,h/2+4)"),
 ("x.font=`900 84px ${FONT}`;x.textAlign='center';x.lineWidth=16;x.strokeStyle='#111';x.fillStyle='#fff';x.strokeText('*SQUEAK*',320,575);x.fillText('*SQUEAK*',320,575)",
  "x.font=`900 80px ${FONT}`;x.textAlign='center';x.lineWidth=16;x.strokeStyle='#111';x.fillStyle='#fff';x.strokeText('けいこくだッ↑',320,580);x.fillText('けいこくだッ↑',320,580)"),
 ("x.font=`900 58px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('SQUEAK',w/2,h/2+8)",
  "x.font=`900 84px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('裏声',w/2,h/2+8)"),
 ("bubF(p,i%2?'LMAOOO':'lol',{size:0.0026})", "bubF(p,i%2?'ｗｗｗ':'草',{size:0.0026})"),
 ("const piik=div('out','SQUEAK!');Object.assign(piik.style,{position:'absolute',left:'0',right:'0',top:'330px',textAlign:'center',fontSize:'190px',color:'#ff4fc4',opacity:0});",
  "const piik=div('out','声、裏返った！');Object.assign(piik.style,{position:'absolute',left:'0',right:'0',top:'330px',textAlign:'center',fontSize:'136px',color:'#ff4fc4',opacity:0});"),
 ("const b1=bubF(EG,'This is… our final…',{size:0.0019,y:2.4}),b2=bubS(PF,'…pfft',{size:0.0017}),b3=bubF(EG,'…Stop laughing!',{size:0.0022,y:2.4}),b4=bubF(EG,'…Send me that meme',{size:0.0019,y:2.4});",
  "const b1=bubF(EG,'これが…我々の…最終…',{size:0.0017,y:2.4}),b2=bubS(PF,'…ぷっ',{size:0.0017}),b3=bubF(EG,'…笑うな！',{size:0.0022,y:2.4}),b4=bubF(EG,'…それスタンプにして',{size:0.0018,y:2.4});"),
 ("'<div>Memes made: <b class=\"m\">0</b></div><div>Meme views: <b class=\"v\">0</b></div>'",
  "'<div>スタンプ化 <b class=\"m\">0</b>件</div><div>拡散 <b class=\"v\">0</b>回</div>'"),
 ("st.querySelector('.v').textContent=vv>=1e8?'100M':fmt(vv);", "st.querySelector('.v').textContent=vv>=1e8?'1億':fmt(vv);"),
 ("const cut=div('cut','3 minutes later');", "const cut=div('cut','3分後');"),
 ('<div class="nm">Enemy General</div><div class="msg">WAR*SQUEAK*NING</div><div class="bt"><span>Message</span><span>Edit profile</span><span>Story</span></div>',
  '<div class="nm">敵の将軍</div><div class="msg">けいこくだッ↑</div><div class="bt"><span>トーク</span><span>音声通話</span><span>ビデオ通話</span></div>'),
 # 5. 노잼 엔딩
 ("labelSprite('Launching a startup',{bg:'#fff',fg:'#333',fs:56,size:0.0032})", "labelSprite('起業します',{bg:'#fff',fg:'#333',fs:60,size:0.0032})"),
 ("const b1=bubS(G,'Kinda sick of this war?',{size:0.0017}),b2=bubF(EG,'Was JUST gonna say that',{size:0.0017});",
  "const b1=bubS(G,'この戦争、飽きてない？',{size:0.0016}),b2=bubF(EG,'それな、今言おうとしてた',{size:0.0016});"),
 ("const e1=div('end1 out','Follow for more!'),e2=div('end2 out','Which type goes to war next?');",
  "const e1=div('end1 out','フォローしてね！'),e2=div('end2 out','次に戦争するのはどのタイプ？');"),
])
print('ok')
