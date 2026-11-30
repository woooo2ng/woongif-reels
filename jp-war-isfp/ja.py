# 영어판(en-war-isfp) 코드 → 일본어판 글씨 교체 (한 번 실행, 이미 적용됨)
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
for f in ('base.js', 'common.js', 'scenes.js'):
    s = open(f, encoding='utf-8').read()
    s = re.sub(r"const FONT=[^;]*;", "const FONT='\"Noto Sans CJK JP\"';", s)
    s = s.replace("'Noto Sans CJK KR'", "'Noto Sans CJK JP'").replace('"Inter",', '').replace("'Inter',", '')
    open(f, 'w', encoding='utf-8').write(s)

TXT = r"""const TXT={
 n1:[''],e1:['ただいまより、\n貴国に宣戦布告する！！'],g1:['望むところだ！！\n明日の朝、国境で会おう！！'],cheer:['うおおおおお！！'],
 n2:['その日までは、\nみんな本気だった。'],
 s1:['（心の声）…え、\n今日ほんとにやるの？'],
 n3:['でも翌朝。','全員が、\n延期したくなっていた。','ただ、誰も最初に\n言い出せなかった。'],
 e2:['あの…今日、\n体調どうですか？'],g4:['…実は自分も、\nちょっと…'],both:['また今度に\nしません！？'],
 n4:['開戦1日目。\n戦争は延期になった。','…お互いへの、\n気づかいで。'],
 n5:['戦争は37回、\n延期された。','そして37回とも、','両国は心の底から\n喜んだ。'],
 g2:['もう延期は禁止だ！\n今度こそ本番だ！！'],n6:['そして38回目。','ついに両軍が\n国境で向かい合った。'],
 s2:['ひとりで飛んでくの、\nさみしくないように…','お花、描いてあげるね。'],s3:['今日から君は…\nもちまるだよ。'],g3:['装填！！'],
 s4:['…もちまるは、\n撃てません。'],f1:['…ココアも、無理です。'],n7:['名前をつけた武器は…','もう、誰にも撃てない。'],
 g6a:['撃てー…っ！'],g6b:['…うわ、きれい。'],f3:['あの…写真、\n撮りましょうか？'],s6:['えっ、いいんですか！？\nお願いしますー！'],n11:['その日、国境に\n鳴りひびいたのは…','シャッターの音\nだけだった。'],
 g7:[''],yes:[''],n9:[''],
 e4:['じゃあ…また今度！'],g8:['はい！また今度！'],n10:['開戦3年目。\n死傷者ゼロ。','両国はいまだに…','日程調整中だ。'],
};"""
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const TXT=\{.*?\n\};", lambda m: TXT, s, flags=re.S)
s = s.replace("// ===== [EN] 온 세상이 ISFP인데 전쟁이 난다면? (전쟁편) =====", "// ===== [JP] もし世界中がISFPで、戦争が起きたら？ (전쟁편 일본어판) =====")
s = s.replace("font-family:'Noto Sans CJK KR'", "font-family:'Noto Sans CJK JP'")
# 자막 버그 수정(jp-war-istp와 같음): 0.6초 미만 쉼만 이전 자막 유지
s = s.replace("if(nx&&t>=LEAD+nx[0]-0.6){idx--;}", "if(nx&&nx[0]-L[idx][0]<0.6){idx--;}")
# LINE 느낌: 내 말풍선·전송 버튼 초록
s = s.replace(".kphone .me .b{background:#ffe86b}", ".kphone .me .b{background:#8de055}")
s = s.replace(".kphone .inp .sd{width:80px;height:72px;border-radius:24px;background:#ffe86b;", ".kphone .inp .sd{width:80px;height:72px;border-radius:24px;background:#06c755;")
s = s.replace("color:#3a3000}", "color:#fff}")
open('top.js', 'w', encoding='utf-8').write(s)

rep('scenes.js', [
 # 0. 선전포고 (타이틀)
 ("bubE(EG,'I DECLARE WAR!!',{y:2.4,size:0.0019}),bA=bubA(AG,'Bring it!!',{y:2.4,size:0.002})",
  "bubE(EG,'宣戦布告する！！',{y:2.4,size:0.0019}),bA=bubA(AG,'望むところだ！！',{y:2.4,size:0.0019})"),
 ("i%2?'RAAAH!!':\"LET'S GO!!\"", "i%2?'うおお！！':'やるぞー！！'"),
 ("const ch=chip('Army morale: 100%');\n  ui.insertAdjacentHTML", "const ch=chip('士気：100%');\n  ui.insertAdjacentHTML"),
 ('<div class="tag">ISFP × WAR</div><div class="title1 out" style="font-size:120px">If everyone</div><div class="title2 out" style="color:${C_T};font-size:170px;letter-spacing:-5px">was ISFP</div><div class="title3 out" style="font-size:96px;letter-spacing:-2px">and a war broke out?</div>',
  '<div class="tag">ISFP × 戦争</div><div class="title1 out" style="font-size:116px;letter-spacing:0">もし世界中が</div><div class="title2 out" style="color:${C_T};font-size:180px;letter-spacing:-4px">ISFPで、</div><div class="title3 out" style="font-size:104px;letter-spacing:0">戦争が起きたら？</div>'),
 ("const flash=div('flash');const SB=sideBadge('Ally General','Enemy General');", "const flash=div('flash');const SB=sideBadge('味方の将軍','敵の将軍');"),
 # 1. 다음 날 아침 · 단톡방(LINE 그룹)
 ("const ch=chip('Army morale: 100%');\n  const P=kphone('Army Group Chat','3,000');", "const ch=chip('士気：100%');\n  const P=kphone('全軍グループ','(3000)');"),
 ("kmsg(P,'General','Tomorrow morning, at the border!!',{av:'#56703f',ini:'G',tm:'Yesterday'})", "kmsg(P,'将軍','明日の朝、国境で！！',{av:'#56703f',ini:'将',tm:'昨日'})"),
 ("kmsg(P,'Soldier 1,203','Yes sir!!',{av:'#7f9b5a',tm:'Yesterday'})", "kmsg(P,'兵士1203','了解であります！！',{av:'#7f9b5a',tm:'昨日'})"),
 ("kmsg(P,'Soldier 77',\"LET'S GOOO!!\",{av:'#7f9b5a',tm:'Yesterday'})", "kmsg(P,'兵士77','やったるぞー！！',{av:'#7f9b5a',tm:'昨日'})"),
 ("ch.textContent=`Army morale: ${mor}%`", "ch.textContent=`士気：${mor}%`"),
 ("const s='Hey, about today…';", "const s='あの、今日って…';"),
 # 2. 적장 문자 → 동시 전송
 ("i%2?'Home time~!':'See ya next time~!'", "i%2?'帰ろ〜！':'また今度〜！'"),
 ("const ch=chip('War postponed: 1');\n  const P=kphone('Enemy General','');", "const ch=chip('戦争延期：1回');\n  const P=kphone('敵の将軍','');"),
 ("kmsg(P,'Enemy General','So… are you feeling okay today?',{av:'#6d62ad',ini:'E',tm:'7:01 AM'})", "kmsg(P,'敵の将軍','あの…今日、体調どうですか？',{av:'#6d62ad',ini:'敵',tm:'午前7:01'})"),
 ("kmsg(P,'',\"Honestly, I'm kinda…\",{me:1,tm:'7:01 AM'})", "kmsg(P,'','実は自分も、ちょっと…',{me:1,un:'既読',tm:'午前7:01'})"),
 ("kmsg(P,'Enemy General','Wanna just do it another time?!',{av:'#6d62ad',ini:'E',tm:'7:02 AM'})", "kmsg(P,'敵の将軍','また今度にしません！？',{av:'#6d62ad',ini:'敵',tm:'午前7:02'})"),
 ("kmsg(P,'','Wanna just do it another time?!',{me:1,tm:'7:02 AM'})", "kmsg(P,'','また今度にしません！？',{me:1,un:'既読',tm:'午前7:02'})"),
 ("div('pill','Sent at the same time')", "div('pill','同時に送信')"),
 # 3. 달력 延期 도장
 ("const ch=chip('Postponed: 0');", "const ch=chip('延期：0回');"),
 ("div('cal','<div class=\"mh\">NOV</div><div class=\"dn\">8</div><div class=\"why\"></div>')", "div('cal','<div class=\"mh\">11月</div><div class=\"dn\">8</div><div class=\"why\"></div>')"),
 ("const stp=div('stampR','POSTPONED');cal.appendChild(stp);\n  const sat=div('pill','Public satisfaction: 100%');", "const stp=div('stampR','延期');cal.appendChild(stp);\n  const sat=div('pill','国民満足度：100%');"),
 ("const MON=['NOV','NOV','NOV','NOV','DEC','JAN','MAR','MAY','AUG']", "const MON=['11月','11月','11月','11月','12月','1月','3月','5月','8月']"),
 ("const WHY=['Rain','Weather too nice','Socially drained','Busy <b>(not really)</b>','Just because…','Not feeling it','Package coming','Too lazy to wash hair','Everyone looked busy'];",
  "const WHY=['雨','天気が良すぎる','人に会う気力ゼロ','用事がある <b>（ない）</b>','なんとなく…','気分じゃない','再配達待ち','風呂キャンセル界隈','みんな忙しそう'];"),
 ("innerHTML='Reason: '+WHY[j]", "innerHTML='理由：'+WHY[j]"),
 ("ch.textContent=`Postponed: ${i>=0?CNT[i]:0}`", "ch.textContent=`延期：${i>=0?CNT[i]:0}回`"),
 # 4. 국경 대치 · 포탄 이름
 ("bubA(SG,'For real!!',{y:2.3,size:0.0024})", "bubA(SG,'今度こそ！！',{y:2.3,size:0.0024})"),
 ("name:side>0?(i===2?'Mochi':['Bean','Pip','Nugget','Tofu','Mochi'][i]):(i===2?'Cocoa':['Cloud','Mango','Cookie','Waffle','Cocoa'][i])",
  "name:side>0?(i===2?'もちまる':['ポチ','きなこ','おはぎ','タマ','もちまる'][i]):(i===2?'ココア':['ラテ','マロン','こむぎ','わらび','ココア'][i])"),
 ("bubA(MS.p,'Not Mochi…',{y:2.0,size:0.0021}),bF=bubE(ES.p,'Not Cocoa…',{y:2.0,size:0.0018})", "bubA(MS.p,'もちまるは無理…',{y:2.0,size:0.0019}),bF=bubE(ES.p,'ココアも無理…',{y:2.0,size:0.0017})"),
 ("'LOAD!!',{y:2.3,size:0.003}", "'装填！！',{y:2.3,size:0.003}"),
 ("const ch=chip('Postponing: BANNED');const ch2=chip('Named shells: 0 · Fired: 0');", "const ch=chip('延期：禁止');const ch2=chip('名前つき砲弾：0発・発射：0発');"),
 ("const SB=sideBadge('Ally Soldier','Enemy Soldier'),SBG=sideBadge('Ally General','Enemy General');", "const SB=sideBadge('味方の兵士','敵の兵士'),SBG=sideBadge('味方の将軍','敵の将軍');"),
 ("ch2.textContent=`Named shells: ${fmt(nn)} · Fired: 0`", "ch2.textContent=`名前つき砲弾：${fmt(nn)}発・発射：0発`"),
 # 5. 노을 · 사진
 ("bubA(G,'FI…!',{y:2.45,size:0.003}),bW=bubA(G,'…whoa',{y:2.45,size:0.003})", "bubA(G,'撃てー…！',{y:2.45,size:0.0028}),bW=bubA(G,'…きれい',{y:2.45,size:0.0028})"),
 ("bubE(ES,'Want a photo?',{y:2.15,size:0.0014}),bA=bubA(MS,'OMG yes pls!',{y:1.8,size:0.0014})", "bubE(ES,'撮りましょうか？',{y:2.15,size:0.0013}),bA=bubA(MS,'お願いします！',{y:1.8,size:0.0013})"),
 ("const ch=chip('Sunset gazing: 10 min');", "const ch=chip('夕日鑑賞：10分');"),
 ("div('polaroid','<b>click!</b>')", "div('polaroid','<b>パシャ！</b>')"),
 ("['Enemy snaps Ally','Ally snaps Enemy','Ally + Enemy selfie']", "['敵が味方を撮影','味方が敵を撮影','敵味方で自撮り']"),
 ("txt='Sunset gazing: 10 min'", "txt='夕日鑑賞：10分'"),
 # 7. 종전 협상도 연기
 ("kmsg(P,'Enemy General',\"Shall we just end the war? Let's meet and sign!\",{av:'#6d62ad',ini:'E',tm:'2:10 PM'})", "kmsg(P,'敵の将軍','もう戦争、終わりにしません？会ってサインしましょう！',{av:'#6d62ad',ini:'敵',tm:'午後2:10'})"),
 ("kmsg(P,'','Sounds good~ When works for you?',{me:1,tm:'2:10 PM'})", "kmsg(P,'','いいですね〜 いつ空いてます？',{me:1,un:'既読',tm:'午後2:10'})"),
 ("div('cal','<div class=\"mh\">PEACE TALKS</div><div class=\"dn\">D-1</div><div class=\"why\">Place: the border</div>')", "div('cal','<div class=\"mh\">和平交渉</div><div class=\"dn\">D-1</div><div class=\"why\">場所：国境</div>')"),
 ("const stp=div('stampR','POSTPONED');cal.appendChild(stp);\n  const ch=chip('Peace talks postponed: 0');", "const stp=div('stampR','延期');cal.appendChild(stp);\n  const ch=chip('和平交渉の延期：0回');"),
 ("'<div class=\"screen\"><div class=\"nm\">Enemy General</div><div class=\"tm2\">On call 00:07</div><div class=\"ava\">E</div><div class=\"btn\">End</div></div>'", "'<div class=\"screen\"><div class=\"nm\">敵の将軍</div><div class=\"tm2\">通話中 00:07</div><div class=\"ava\">敵</div><div class=\"btn\">終了</div></div>'"),
 ("div('note','※ \"next time\" = never')", "div('note','※「また今度」は来ない')"),
 ("'<div><small>War</small><b>Year 3</b></div><div><small>Casualties</small><b>0</b></div>'", "'<div><small>戦争</small><b>3年目</b></div><div><small>死傷者</small><b>0</b></div>'"),
 ("div('end1 out','Which war is next?'),e2=div('end2 out',\"Follow so you don't miss it\")", "div('end1 out','次はどの国の戦争？'),e2=div('end2 out','見逃さないようにフォローしてね')"),
 ("ch.textContent=`Peace talks postponed: ${n}`", "ch.textContent=`和平交渉の延期：${n}回`"),
 ("textContent=`On call 00:${", "textContent=`通話中 00:${"),
])
print('ok')
