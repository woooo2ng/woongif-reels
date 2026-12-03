# [JP] 영어판(en-war-istp-enfj) 화면 글씨를 일본어로 바꾼다 (한 번만 실행). 4번 장면(롤링페이퍼)은 렌더하지 않음
s=open('scenes_main.js').read()
R=[
("x.strokeText('♥ OPEN HEARTS',w/2,h/2+10);x.fillText('♥ OPEN HEARTS',w/2,h/2+10)","x.strokeText('♥ 心を開こう',w/2,h/2+10);x.fillText('♥ 心を開こう',w/2,h/2+10)"),
("""`<div class="tag">ISTP vs ENFJ × WAR</div><div class="title1 out" style="color:${C_T};font-size:150px;letter-spacing:-4px;top:290px;line-height:1.02"><span style="font-size:86px;color:#fff;letter-spacing:-2px">What if</span><br>ISTP Nation</div><div class="title2 out" style="color:${C_J};font-size:132px;letter-spacing:-4px;top:625px">&amp; ENFJ Nation</div><div class="title3 out" style="top:790px">went to war?</div>`""",
 """`<div class="tag">ISTP vs ENFJ × 戦争</div><div class="title1 out" style="color:${C_T};font-size:140px;letter-spacing:-2px;top:290px;line-height:1.08"><span style="font-size:90px;color:#fff;letter-spacing:0">もし</span><br>ISTPの国と</div><div class="title2 out" style="color:${C_J};font-size:140px;letter-spacing:-2px;top:600px">ENFJの国が</div><div class="title3 out" style="top:790px;font-size:118px;letter-spacing:0">戦争したら？</div>`"""),
("'<small>⏱ SPEECH TIME</small><b>2h 40m</b><i>…and still going</i>'","'<small>⏱ 演説時間</small><b>2時間40分</b><i>…しかも、まだ続いてる</i>'"),
("sb(scene,'…Still going?',0,0,0,{c:TB,size:0.0019})","sb(scene,'…まだやってんの？',0,0,0,{c:TB,size:0.0018})"),
("x.fillText('Talk Log',30,70)","x.fillText('相談記録',30,70)"),
("chip('1 new heart-to-heart request');const ch2=chip('ISTP problems: 0')","chip('お悩み相談 1件');const ch2=chip('ISTPの悩み：ゼロ')"),
("sb(scene,'Everything okay?',0,0,0,{c:JB,size:0.0021}),b2=sb(scene,'This is just my face.',0,0,0,{c:TB,size:0.0021})","sb(scene,'最近、大丈夫？',0,0,0,{c:JB,size:0.0021}),b2=sb(scene,'元からこういう顔っす',0,0,0,{c:TB,size:0.0019})"),
("b3=sb(scene,\"I'm ready to listen.\",0,0,0,{c:JB,size:0.0021}),b4=sb(scene,'…Nope. Nothing.',0,0,0,{c:TB,size:0.0021})","b3=sb(scene,'ちゃんと聞くから',0,0,0,{c:JB,size:0.0021}),b4=sb(scene,'…特にないっす',0,0,0,{c:TB,size:0.0021})"),
("labelSprite('Journal · p.3',","labelSprite('日記 3ページ目',"),
("chip('87 compliments · 0 reactions'),ch2=chip('4:00 AM · Overthinking')","chip('褒め言葉 87回 · 反応 0'),ch2=chip('4:00 · ひとり反省会')"),
("sb(s1,'Your stance is SO cool!',0,0,0,{c:JB,size:0.0024}),b2=sb(s1,\"You're SO special!!\",0,0,0,{c:JB,size:0.0024}),b3=sb(s1,'…Thanks.',0,0,0,{c:TB,size:0.0024})",
 "sb(s1,'その構え、かっこいい！',0,0,0,{c:JB,size:0.0022}),b2=sb(s1,'存在してくれてありがとう！！',0,0,0,{c:JB,size:0.0020}),b3=sb(s1,'…どうも',0,0,0,{c:TB,size:0.0024})"),
("sb(s2,'Was I too much…?',0,0,0,{c:THB,size:0.0019}),bT2=sb(s2,'Not enough compliments…?',0,0,0,{c:THB,size:0.0019})","sb(s2,'言いすぎた…？',0,0,0,{c:THB,size:0.0019}),bT2=sb(s2,'褒め足りなかった…？',0,0,0,{c:THB,size:0.0019})"),
("chip('Problem solved in: 3 sec')","chip('解決までの時間：3秒')"),
("sb(scene,\"I'm exhausted…\",0,0,0,{c:JB,size:0.002}),b2=sb(scene,\"…So don't.\",0,0,0,{c:TB,size:0.002})","sb(scene,'疲れちゃった…',0,0,0,{c:JB,size:0.002}),b2=sb(scene,'…じゃあ、やめれば？',0,0,0,{c:TB,size:0.002})"),
("x.fillText('COFFEE',cx,82)","x.fillText('コーヒー',cx,82)"),
("sb(scene,'…For me?',0,0,0,{c:JB,size:0.0026}),bK2=sb(scene,'Had an extra.',0,0,0,{c:TB,size:0.0026})","sb(scene,'…私に？',0,0,0,{c:JB,size:0.0026}),bK2=sb(scene,'…余ってただけだ',0,0,0,{c:TB,size:0.0022})"),
("bG4=sb(scene,\"…There's nothing playing?\",0,0,0,{c:JB,size:0.0019}),bK3=sb(scene,'…I heard the whole speech.',0,0,0,{c:TB,size:0.0019}),bK4=sb(scene,'…It was long, though.',0,0,0,{c:TB,size:0.0019})",
 "bG4=sb(scene,'…何も流れてない…？',0,0,0,{c:JB,size:0.0019}),bK3=sb(scene,'…演説、全部聞いてた',0,0,0,{c:TB,size:0.0019}),bK4=sb(scene,'…長かったけどな',0,0,0,{c:TB,size:0.0019})"),
("<div class=\"tt\">Not Playing</div><div class=\"sub\">ISTP General\\'s earbuds</div>","<div class=\"tt\">再生していません</div><div class=\"sub\">ISTP将軍のイヤホン</div>"),
("<div class=\"lb\">2h 40m earlier</div>","<div class=\"lb\">昨日の演説中</div>"),
("chip('6:00 AM · The next morning'),chC=chip('Warm canned coffee'),chB=chip('One earbud'),ch=chip('Listened to all 2h 40m'),ch2=chip('#1 weekend getaway for ENFJs: ISTP Nation')",
 "chip('翌朝 6:00'),chC=chip('あったか〜い缶コーヒー'),chB=chip('イヤホン片方'),ch=chip('2時間40分、全部聞いてた'),ch2=chip('ENFJの国 週末の行き先1位：ISTPの国')"),
("'<div><small>WAR</small><b>Year 1</b></div><div><small>CASUALTIES</small><b>0</b></div>'","'<div><small>戦争</small><b>1年目</b></div><div><small>死傷者</small><b>0人</b></div>'"),
("div('end1 out','Which nations<br>fight next?'),e2=div('end2 out','Tell us in the comments 👇')","div('end1 out','次に戦争するのは<br>どの国？'),e2=div('end2 out','コメントで教えてね👇')"),
]
for a,b in R:
    n=s.count(a)
    if n!=1: print('MISS' if n==0 else 'MULTI',n,a[:70])
    s=s.replace(a,b)
s=s.replace('// ================= ISTP 나라 vs ENFJ 나라 전쟁편 =================','// ================= [JP] もしISTPの国とENFJの国が戦争したら？ (woong_if #13) =================')
open('scenes_main.js','w').write(s)
import re
# 남은 영어(4글자 이상) 확인 — 4번 장면(S[4], 렌더 안 함) 밖에서
body=s.split('S[4]=')[0]+s.split('// ===== 5.')[1]
for m in sorted(set(re.findall(r"['\"`][^'\"`\n]*?[A-Za-z]{4,}[^'\"`\n]*?['\"`]",body))):
    print(m[:90])
