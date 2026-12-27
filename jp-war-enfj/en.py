# [EN] war-enfj on-screen text KO -> EN (run once on the Korean originals)
def sub(s, pairs, name):
    for old, new, cnt in pairs:
        c = s.count(old)
        assert c == cnt, (name, old[:60], c, cnt)
        s = s.replace(old, new)
    return s
h = open('head.html').read()
h = h.replace("font-family:'Noto Sans CJK KR'", "font-family:'Inter','Noto Sans CJK KR'").replace("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Inter\",\"Noto Sans CJK KR\"'")
assert "word-break:keep-all}" in h
h = h.replace("word-break:keep-all}", "white-space:pre-line}")
open('head.html', 'w').write(h)
t = open('top.js').read()
t = t.replace("'Noto Sans CJK KR'", "'Inter'")
i0 = t.index('const TXT={'); i1 = t.index('};', i0) + 2
TXT = r'''const TXT={
 n1:['What if everyone was ENFJ…','and war broke out?'],
 g1:['Report the enemy’s weakness!'],
 s1:['Enemy soldier #7…','got dumped by his girlfriend yesterday.'],
 g2:['Good. That’s where we strike.','Tell me more.'],
 s2:['Three years… he wrote her a letter every night.','Never sent a single one.'],
 g3:['…Who’s crying? We’re mid-operation.','(sniff)','…Does anyone know #7’s ex’s','Instagram?'],
 g4:['Enemy General, come in.','We need #7’s ex’s Instagram handle.'],
 e1:['…Hold on.'],e2:['We were just looking at it ourselves.'],
 c1:['Her latest post…','“Finally feel like I can breathe.”'],
 g5:['…No single nation can stop this.'],e3:['…Let’s join hands.'],
 n2:['And so, history’s first','Reunion Alliance was formed.'],
 c2:['She replied!','“I’m fine.”'],
 g6:['…A period?'],g7:['DEFCON 2!!'],e4:null,
 n3:['Operation:','Unsent Letters.'],
 f1:['…I wrote every day,','but never sent a single one.'],
 w1:['…You wrote all of these?','Every day, for three years?'],
 n4:['War, year three. Casualties: zero.','4,821 couples reunited.'],
 s3:['General!','Enemy soldier #60 is…'],g8:['Tell me more.'],
};'''
t = t[:i0] + TXT + t[i1:]
assert "'으아아아아!'" in t
t = t.replace("'으아아아아!'", "'AAAAAHHH!!'")
open('top.js', 'w').write(t)
b = open('scenes_base.js').read()
b = sub(b, [("o.title||'작전 회의'", "o.title||'War Room'", 1)], 'scenes_base')
open('scenes_base.js', 'w').write(b)
hp = open('helpers_main.js').read()
hp = sub(hp, [
 ('<div class="tag">ENFJ × 전쟁편</div><div class="title1 out" style="top:320px">온 세상이</div><div class="title2 out" style="color:${C_P};top:455px">ENFJ인데</div><div class="title3 out" style="top:640px">전쟁이 난다면?</div>',
  '<div class="tag">WHAT IF · WAR</div><div class="title1 out" style="top:320px;font-size:100px">What if everyone</div><div class="title2 out" style="color:${C_P};top:445px;font-size:170px">was ENFJ</div><div class="title3 out" style="top:650px;font-size:92px;white-space:nowrap">and war broke out?</div>', 1),
 ('<div class="sd">전송</div>', '<div class="sd">Send</div>', 1)], 'helpers_main')
open('helpers_main.js', 'w').write(hp)
s = open('scenes_main.js').read().replace("'Noto Sans CJK KR'", "'Inter'")
s = sub(s, [
 ("x.fillText('7번?',360,225)", "x.fillText('#7?',360,225)", 1),
 ("x.fillText('편지 ♥',w/2,h/2+4)", "x.font=`900 44px ${FONT}`;x.fillText('LETTERS ♥',w/2,h/2+4)", 1),
 ('<div class="seal">극비</div><h2>정찰 보고서</h2>', '<div class="seal">SECRET</div><h2>Recon Report</h2>', 1),
 ('<p>대상: <b>적 병사 7번</b></p><p>약점: <b>어제 차임</b></p><p>연애 기간: 3년</p>', '<p>Target: <b>Enemy Soldier #7</b></p><p>Weakness: <b>Dumped yesterday</b></p><p>Relationship: 3 years</p>', 1),
 ("chip('적 병사 7번 · 쓴 편지 1,095통 · 부친 편지 0통',230)", "chip('Letters written: 1,095 · Sent: 0',230)", 1),
 ("chip('전군 인스타 검색 중…',230)", "chip('Army searching Instagram…',230)", 1),
 ("div('lbl','아군 작전실')", "div('lbl','ALLIED WAR ROOM')", 1),
 ("div('lbl','적군 작전실')", "div('lbl','ENEMY WAR ROOM')", 1),
 ("</i></b>7번의 전 여자친구</div><div class=\"ph\">이제야<br>숨 쉬는 것 같다</div><div class=\"ft\"><span>♥</span> 좋아요 2,341개</div>", "</i></b>#7’s ex</div><div class=\"ph\">Finally feel<br>like I can breathe</div><div class=\"ft\"><span>♥</span> 2,341 likes</div>", 1),
 ("chip('재회 연합군 결성 ♥',230)", "chip('Reunion Alliance formed ♥',230)", 1),
 ("x.fillText('재회 연합군 사령부 ♥',w/2,h/2+6)", "x.font=`900 62px ${FONT}`;x.fillText('REUNION ALLIANCE HQ ♥',w/2,h/2+6)", 1),
 ("kphone('7번의 전 여자친구','',{top:170})", "kphone('#7’s Ex','',{top:170})", 1),
 ("'…잘 지내? (7번 대신 보냄)',{me:true,tm:'오후 11:58',un:''}", "'…how are you? (sent for #7)',{me:true,tm:'11:58 PM',un:''}", 1),
 ("kmsg(P,'7번의 전 여자친구','응 잘 지내.',{av:'#f6a5c0',ini:'',tm:'오전 12:02'})", "kmsg(P,'#7’s Ex','I’m fine.',{av:'#f6a5c0',ini:'',tm:'12:02 AM'})", 1),
 ("chip('편지 1,095통 · 3년치',230)", "chip('1,095 letters · 3 years',230)", 1),
 ("chip('PM 7:30 · 7번의 전 여자친구 집 앞',230)", "chip('PM 7:30 · Outside her house',230)", 1),
 ("x.fillText('재회 연합군 · 국경 공원 ♥',w/2,h/2+6)", "x.font=`900 58px ${FONT}`;x.fillText('REUNION ALLIANCE · BORDER PARK ♥',w/2,h/2+6)", 1),
 ("<small>전쟁</small><b style=\"color:#555\">3년째</b></div><div><small>사상자</small><b>0명</b>", "<small>War</small><b style=\"color:#555\">Year 3</b></div><div><small>Casualties</small><b>0</b>", 1),
 ("chip('재회 성공 4,821쌍 ♥',470);ch.style.fontSize='66px'", "chip('4,821 couples reunited ♥',470);ch.style.fontSize='56px'", 1),
 ("div('end1 out','다음 전쟁편은?'),e2=div('end2 out','팔로우하고 기다려 주세요')", "div('end1 out','Which type is next?'),e2=div('end2 out','Tell us in the comments')", 1),
 ("'적의 약점: <b>어제 차임</b> 💔'", "'Enemy weakness: <b>Dumped yesterday</b> 💔'", 1),
 ("'→ 양국 장군 오열 중'", "'→ Both generals sobbing'", 1),
 ("<small>전 여자친구의 답장</small>응 잘 지내<span>.</span>", "<small>Her reply</small>I’m fine<span>.</span>", 1),
 ("'→ 데프콘 투 발령!!'", "'→ DEFCON 2!!'", 1),
], 'scenes_main')
open('scenes_main.js', 'w').write(s)
