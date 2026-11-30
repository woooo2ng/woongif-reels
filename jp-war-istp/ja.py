# 영어판(en-war-istp) 코드 → 일본어판 글씨 교체 (한 번 실행, 이미 적용됨)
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
for f in ('base.js', 'common.js'):
    s = open(f, encoding='utf-8').read()
    s = re.sub(r"const FONT=[^;]*;", "const FONT='\"Noto Sans CJK JP\"';", s)
    s = s.replace("'Noto Sans CJK KR'", "'Noto Sans CJK JP'").replace('Inter', 'Noto Sans CJK JP')
    open(f, 'w', encoding='utf-8').write(s)

TXT = r"""const TXT={
 e1:['ただいまより！\n貴様らに宣戦布告する！！'],n1:[''],
 n2:['本物の戦争だった。','…ただ、誰も\n聞いてなかった。'],
 s1:['…は？なんすか。'],g1:['戦争だ。'],s2:['…うっす。'],n3:['こうして兵士たちは\n戦場へ向かった。','全員、今すぐ\n帰りたい顔で。'],
 fN:['…なんでそんなに\n怒ってんの？'],s4:['いや、これ真顔です。'],gw:['それな。\n始末書だるい。'],
 n4:['お互い、相手が\nキレてると思っていた。','誰もキレてなかった。','ただの真顔だった。'],
 f4:['…今の、わざと\n外したでしょ？'],s5:['当てたら\n始末書なんで。'],
 s6:['…ランクどこ？'],f6:['ダイヤ。'],s7:['…デュオ行く？'],n5:['興味ないことには\n指一本動かさない。','でもハマったら、\n戦争より大事。'],
 n6:['翌日、作戦が\nグループLINEに届いた。','誰も読まなかった。'],n7:['ノイキャンでも、\n既読スルーでも…','大事な1通だけは\n防げなかった。'],g2:[''],
 n8:['その日から、両国とも','誰ひとり\n家から出なくなった。'],e2:['和平条約…国境まで\nサインしに来れる？'],g3:['…行かなきゃダメ？'],
 n9:['こうしてこの戦争は','人類史上初めて…','「めんどくさい」で\n終わった戦争になった。'],
 n10:['開戦3日で終戦。','死傷者ゼロ。\n始末書ゼロ。'],
};"""
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const TXT=\{.*?\n\};", lambda m: TXT, s, flags=re.S)
s = s.replace("// ===== [EN] 온 세상이 ISTP인데 전쟁이 난다면? (전쟁편) =====", "// ===== [JP] もし世界中がISTPで、戦争が起きたら？ (전쟁편 일본어판) =====")
s = s.replace("font-family:'Noto Sans CJK KR'", "font-family:'Noto Sans CJK JP'")
# LINE 느낌: 내 말풍선·전송 버튼 초록, 읽음 표시 회색 작은 글씨
s = s.replace(".kphone .me .b{background:#ffe86b}", ".kphone .me .b{background:#8de055}")
s = s.replace(".kphone .un{font-size:38px;font-weight:900;color:#e8b400;min-width:10px;text-align:right}", ".kphone .un{font-size:26px;font-weight:700;color:#4a5a6a;min-width:10px;text-align:right;white-space:pre-line;line-height:1.2}")
s = s.replace(".kphone .inp .sd{width:80px;height:72px;border-radius:24px;background:#ffe86b;", ".kphone .inp .sd{width:80px;height:72px;border-radius:24px;background:#06c755;")
s = s.replace("color:#3a3000}", "color:#fff}")
open('top.js', 'w', encoding='utf-8').write(s)

rep('scenes.js', [
 ("bub(EJ,'WE DECLARE WAR!!'", "bub(EJ,'宣戦布告ーっ！！'"),
 ("chip('Listening: 0%')", "chip('聞いてる人：0%')"),
 ('<div class="tag">ISTP × WAR</div><div class="title1 out" style="font-size:120px">If everyone</div><div class="title2 out" style="color:${C_T};font-size:170px;letter-spacing:-5px">was ISTP</div><div class="title3 out" style="font-size:96px;letter-spacing:-2px">and a war broke out?</div>',
  '<div class="tag">ISTP × 戦争</div><div class="title1 out" style="font-size:116px;letter-spacing:0">もし世界中が</div><div class="title2 out" style="color:${C_T};font-size:180px;letter-spacing:-4px">ISTPで、</div><div class="title3 out" style="font-size:104px;letter-spacing:0">戦争が起きたら？</div>'),
 ("textSprite('BOOM!!',120,", "textSprite('ドカーン！！',110,"),
 ("textSprite('thud',90,", "textSprite('ズン…',90,"),
 ("bub(hero,'♪ bop bop'", "bub(hero,'♪ ズンチャ'"),
 ('<div class="c1"><small>Outside</small><b>BOOM!!</b></div><div class="c2"><small>In his ears</small><b>♪ thud…</b></div>',
  '<div class="c1"><small>外</small><b>ドカーン！！</b></div><div class="c2"><small>イヤホンの中</small><b>♪ ズン…</b></div>'),
 ("chip('Noise-canceling: 100%')", "chip('ノイキャン：100%')"),
 ("bub(hero,'…what?'", "bub(hero,'…は？'"),
 ("sbub(scene,\"We're at war.\"", "sbub(scene,'戦争だ。'"),
 ("bub(hero,'…fine.'", "bub(hero,'…うっす。'"),
 ("textSprite('pop!',70,", "textSprite('スポッ',70,"),
 ("chip('Will to fight: 3%')", "chip('やる気：3%')"),
 ("[[A,'US','#5b8a3a'],[F,'ENEMY','#6d62ad']].map(([p,tx,c])=>{const s=labelSprite(tx,{fs:44,bg:c,fg:'#fff',size:0.0034});s.position.y=2.1;",
  "[[A,'味方','#5b8a3a'],[F,'敵','#6d62ad']].map(([p,tx,c])=>{const s=labelSprite(tx,{fs:44,bg:c,fg:'#fff',size:0.0034});s.position.y=2.1;"),
 ("sbub(scene,'…missed on purpose?'", "sbub(scene,'…わざと外した？'"),
 ("sbub(scene,'Hits = paperwork.'", "sbub(scene,'当てたら始末書。'"),
 ("sbub(scene,'Fair. Reports suck.'", "sbub(scene,'それな。だるい。'"),
 ("textSprite('MISS',44,", "textSprite('ミス',44,"),
 ("chip('Hit rate: 0%')", "chip('命中率：0%')"),
 ("[[A,'US','#5b8a3a'],[F,'ENEMY','#6d62ad']].map(([p,tx,c])=>{const s=labelSprite(tx,{fs:44,bg:c,fg:'#fff',size:0.0036})",
  "[[A,'味方','#5b8a3a'],[F,'敵','#6d62ad']].map(([p,tx,c])=>{const s=labelSprite(tx,{fs:44,bg:c,fg:'#fff',size:0.0036})"),
 ("sbub(scene,'…why do you look so mad?'", "sbub(scene,'…なんで怒ってんの？'"),
 ("sbub(scene,'This is just my face.'", "sbub(scene,'これ真顔です。'"),
 ("sbub(scene,'k.'", "sbub(scene,'りょ。'"),
 ("chip('Convo over · 3 sec')", "chip('会話終了：3秒')"),
 ("labelSprite('just my face'", "labelSprite('真顔です'"),
 ("e[1]==='Those were just their faces.'", "e[1]==='ただの真顔だった。'"),
 ("[[A,'US','#5b8a3a'],[F,'ENEMY','#6d62ad']].map(([p,tx,c])=>{const s=labelSprite(tx,{fs:44,bg:c,fg:'#fff',size:0.0034});s.position.y=1.92;",
  "[[A,'味方','#5b8a3a'],[F,'敵','#6d62ad']].map(([p,tx,c])=>{const s=labelSprite(tx,{fs:44,bg:c,fg:'#fff',size:0.0034});s.position.y=1.92;"),
 ("x.font='900 30px sans-serif';x.fillStyle='#7cf0ff';x.fillText('◆ DIA',14,46)", "x.font='900 30px \"Noto Sans CJK JP\"';x.fillStyle='#7cf0ff';x.fillText('◆ダイヤ',14,46)"),
 ("x.font='900 22px sans-serif';x.fillText('ATK',115,488)", "x.font='900 22px \"Noto Sans CJK JP\"';x.fillText('攻撃',118,488)"),
 ("labelSprite('Duo match found!'", "labelSprite('マッチング成立！'"),
 ("sbub(scene,'…what rank?'", "sbub(scene,'…ランクどこ？'"),
 ("sbub(scene,'◆ Diamond.'", "sbub(scene,'◆ ダイヤ。'"),
 ("sbub(scene,'…wanna duo?'", "sbub(scene,'…デュオ行く？'"),
 ("chip('Fights: 0 · Duo games: 1')", "chip('戦闘：0回・デュオ：1戦')"),
 ("ch.textContent=`Fights: 0 · Duo games: ${n}`", "ch.textContent=`戦闘：0回・デュオ：${n}戦`"),
 # 6. 작전 단톡방 → LINE 그룹 (카톡 '안 읽음 수' 대신 LINE '既読' 수)
 ("kchat('ALL TROOPS · Ops','3,000'", "kchat('全軍・作戦会議','(3000)'"),
 ("kmsg(K,'[NOTICE] Tomorrow 05:00, all troops charge.<br>1st platoon left, 2nd right, 3rd…',{me:1,un:'3000',tm:'AM 2:00'})",
  "kmsg(K,'【連絡】明日5時、全軍突撃。<br>第1小隊は左、第2小隊は右、第3小隊は…',{me:1,un:'',tm:'午前2:00'})"),
 ("kmsg(K,'if you read this, reply',{me:1,un:'3000',tm:'AM 5:00'}),m3=kmsg(K,'please',{me:1,un:'3000',tm:'AM 5:01'}),m4=kmsg(K,'war ends early today',{me:1,un:'3000',tm:'AM 5:02'}),m5=kmsg(K,'oh so THIS you read',{me:1,un:'3000',tm:'AM 5:03'})",
  "kmsg(K,'読んだら返信して',{me:1,un:'',tm:'午前5:00'}),m3=kmsg(K,'お願い',{me:1,un:'',tm:'午前5:01'}),m4=kmsg(K,'今日はもう解散',{me:1,un:'',tm:'午前5:02'}),m5=kmsg(K,'これは読むんかい',{me:1,un:'',tm:'午前5:03'})"),
 ("chip('3 hours later',55)", "chip('3時間後',55)"),
 ("chip('Time to get home: 3 sec')", "chip('帰宅まで：3秒')"),
 ("div('cut','Meanwhile · Enemy side')", "div('cut','その頃・敵軍では')"),
 ("const tStr='war ends early today',tStr2='oh so THIS you read';", "const tStr='今日はもう解散',tStr2='これは読むんかい';"),
 ("textContent=foe?'ENEMY · Ops':'ALL TROOPS · Ops'", "textContent=foe?'敵軍・作戦会議':'全軍・作戦会議'"),
 ("u.textContent=z||t>=E.oops?'':'3000'", "u.textContent=z||t>=E.oops?'既読\\n3000':''"),
 ("big.textContent=t<E.oops?'Unread: 0':'Unread: 3000'", "big.textContent=t<E.oops?'既読 3000':'既読 0'"),
 # 7.
 ("kchat('Enemy General',''", "kchat('敵の将軍',''"),
 ("kmsg(K,'Peace treaty… meet at the border to sign?',{who:'Enemy General',av:'#6d62ad'}),c2=kmsg(K,'do we have to?',{me:1,un:'',tm:'PM 9:12'}),c3=kmsg(K,'k',{who:'Enemy General',av:'#6d62ad'})",
  "kmsg(K,'和平条約…国境までサインしに来れる？',{who:'敵の将軍',av:'#6d62ad'}),c2=kmsg(K,'行かなきゃダメ？',{me:1,un:'既読',tm:'午後9:12'}),c3=kmsg(K,'りょ',{who:'敵の将軍',av:'#6d62ad'})"),
 ('<h1>PEACE TREATY</h1><div class="ln"></div><p>Art. 1. The war is over.</p><p>Art. 2. Nobody texts anybody.</p><div class="why">Reason for peace<br><b>Too much hassle</b></div><div class="sg"><div>Our General<span class="s1"></span></div><div>Enemy General<span class="s2"></span></div></div>',
  '<h1>和平条約</h1><div class="ln"></div><p>第1条　戦争は終わり。</p><p>第2条　お互い、もう連絡しない。</p><div class="why">和平の理由<br><b>めんどくさいから</b></div><div class="sg"><div>我が軍の将軍<span class="s1"></span></div><div>敵軍の将軍<span class="s2"></span></div></div>'),
 ("div('stamp2','PEACE')", "div('stamp2','平和')"),
 ("chip('People outside: 0')", "chip('外にいる人：0人')"),
 ("div('end1 out','Which war is next?'),e2=div('end2 out',\"Follow so you don't miss it\")", "div('end1 out','次はどの国の戦争？'),e2=div('end2 out','見逃さないようにフォローしてね')"),
 ("'<div><small>Casualties</small><b>0</b></div><div><small>Reports</small><b>0</b></div>'", "'<div><small>死傷者</small><b>0</b></div><div><small>始末書</small><b>0</b></div>'"),
 ("textContent=t>E.stamp-0.6?'ok':''", "textContent=t>E.stamp-0.6?'りょ':''"),
 ("textContent=t>E.stamp-0.35?'ok':''", "textContent=t>E.stamp-0.35?'りょ':''"),
])
print('ok')
