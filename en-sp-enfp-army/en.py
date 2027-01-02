# 한국판 sp-enfp-army 코드의 화면 글씨·자막을 영어로 치환 (한 번만 실행)
import re
def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: print('MISSING', path, repr(a)[:80]); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)
sub('head.html', [("'Noto Sans CJK KR',sans-serif", "'Inter',sans-serif")])

# --- top.js 자막 ---
s = open('top.js', encoding='utf-8').read()
i = s.index('const TXT={'); j = s.index('};', i) + 2
TXT = '''const TXT={
 k1:['Everybody UP!!'],n1:[['What if everyone was ENFP,',0],['and went to boot camp?',2.02]],q1:['Any questions?!'],yo:['Me!!'],h8:[['Drill sergeant,',0],['do you have a girlfriend?',0.91]],q2:[['…Well,',0],["it's kind of a long story.",0.69]],q3:[['And then,',0],['she turned around and looked right at me!!',0.74]],t9:['Oh my god, no way!!'],
 k4:['Lights out!!'],h2:['…You asleep?'],t1:['Nope.'],k5:["Who's talking?!"],k6:['…What were you talking about?'],
 k7:[['Eyes front!',0],['Keep walking!!',0.8]],h3:[['…Huh?',0],['A puppy.',0.65]],k12:[['Hey, you there!!',0],['What are you doing?!',1.07]],k8:['…What\\'s your naaame?'],n2:[["That day's march ended",0],['after three hundred yards.',1.0]],
 k9:[['A soldier…',0],['does not cry!!',1.03]],k10:['…Mooooom!!'],h4:["That's my mom, though."],n3:[['Starting next week,',0],['the drill sergeant got letters too.',0.97]],
 k13:[['Good work, everyone!!',0],["Don't look back…",1.26],['Go!!',2.22]],h5:['…Drill sergeant?'],k4b:null,h2b:null,t1b:null,k6b:null,n4:[['Training was five weeks.',0],['The after-party is in its third year.',1.56]],
};'''
s = s[:i] + TXT + s[j:]
open('top.js', 'w', encoding='utf-8').write(s)
sub('top.js', [('.title1{top:320px;font-size:120px}', '.title1{top:330px;font-size:92px}'), ('.title2{top:455px;font-size:150px;letter-spacing:-4px}', '.title2{top:450px;font-size:170px;letter-spacing:-4px}'), ('.title3{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:120px;letter-spacing:-3px}', '.title3{position:absolute;left:0;right:0;top:650px;text-align:center;font-size:92px;letter-spacing:-2px}')])
sub('helpers.js', [
 ('ENFP × 훈련소편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_P}">ENFP인데</div><div class="title3 out" style="font-size:96px;top:645px">군대 훈련소에 간다면?</div>',
  'WHAT IF… ENFP × BOOT CAMP</div><div class="title1 out">What if everyone was</div><div class="title2 out" style="color:${C_P}">ENFP</div><div class="title3 out" style="font-size:88px;top:655px">and went to boot camp?</div>')])
sub('army.js', [("x.fillText('조교',128,60)", "x.fillText('SGT',128,60)"), ("SIGN('제1생활관'", "SIGN('Barracks 1'")])
sub('scenes.js', [
 ("x.font=`900 92px ${FONT}`;x.fillText('조교의 연애사',w/2,112)", "x.font=`900 84px ${FONT}`;x.fillText(\"Sarge's Love Story\",w/2,112)"),
 ("x.font=`900 62px ${FONT}`;x.fillText('1부. 첫 만남 (총 5부)',w/2,200)", "x.font=`900 56px ${FONT}`;x.fillText('Part 1 of 5: First Meet',w/2,200)"),
 ("[['만남',130,'#3f9bd8'],['썸',385,'#f0a63a'],['고백',640,'#ff6f9a']", "[['Meet',130,'#3f9bd8'],['Flirt',385,'#f0a63a'],['Ask',640,'#ff6f9a']"),
 ("x.fillStyle='#fff';x.font=`900 62px ${FONT}`;x.fillText(n,X,412)", "x.fillStyle='#fff';x.font=`900 44px ${FONT}`;x.fillText(n,X,408)"),
 ("'※ 여기서 뒤돌아봄'", "'※ She turns around here'"),
 ("SIGN('정숙'", "SIGN('QUIET'"),
 ("chip('질문 있는 사람 47명',300)", "chip('47 hands up',300)"), ("chip('3시간 뒤',230)", "chip('3 hours later',230)"), ("chip('질문 1개 · 답변 3시간',230)", "chip('1 question · 3-hour answer',230)"),
 ("chip('취침 22:00 → 04:12',230);[c0,c1].forEach(c=>c.style.fontSize='72px')", "chip('Lights out 10 PM → 4:12 AM',230);[c0,c1].forEach(c=>c.style.fontSize='56px')"),
 ("SIGN('← 훈련소 300m'", "SIGN('← Camp 300 yd'"),
 ("chip('행군 40km 시작',230),c1=chip('행군 40km · 이동 300m',230);[c0,c1].forEach(c=>c.style.fontSize='70px')", "chip('25-mile march begins',230),c1=chip('25-mile march · moved 300 yd',230);[c0,c1].forEach(c=>c.style.fontSize='54px')"),
 ("'아들, 밥은 잘 먹고 있지?<br>네 방 불은 아직도<br>매일 켜 놔.<b>- 엄마가 ♥</b>'", "'Son, are you eating well?<br>I still leave your<br>room light on every night.<b>- Love, Mom ♥</b>'"),
 ("<small>보낸 사람: 27번 엄마</small><i>♥</i><b>조교님께</b>", "<small>From: Recruit #27's Mom</small><i>♥</i><b>To: Drill Sgt.</b>"),
 ("chip('일주일 뒤',230)", "chip('A week later',230)"), ("chip('조교 앞으로 온 편지 38통',745)", "chip('38 letters for the drill sgt.',745)"), ("c1.style.fontSize='62px';", "c1.style.fontSize='54px';"),
 ("SIGN('신병 훈련소'", "SIGN('BOOT CAMP'"),
 ("새 단톡방 만들기", "New Group Chat"), ("<small>방 이름</small>", "<small>Chat name</small>"),
 ("['27번 훈련병','12번 훈련병','8번 훈련병','33번 훈련병']", "['Recruit #27','Recruit #12','Recruit #8','Recruit #33']"),
 ("47명 초대하기", "Invite 47"),
 ("RN='제1생활관 (퇴소 안 함)'", "RN='Barracks 1 (not leaving)'"),
 ("제1생활관 (퇴소 안 함)</div><div class=\"msgs\" style=\"justify-content:flex-start", "Barracks 1 (not leaving)</div><div class=\"msgs\" style=\"justify-content:flex-start"),
 ("<b>조교님</b>이<br><b>훈련병 47명</b>을 초대했습니다", "<b>Drill Sgt.</b> invited<br><b>47 recruits</b>"),
 ('style="background:#e23a34">조교</div><div><div class="who">조교님</div><div class="b" style="font-size:60px">잘 가고 있지?</div>', 'style="background:#e23a34">DS</div><div><div class="who">Drill Sgt.</div><div class="b" style="font-size:60px">Getting home safe?</div>'),
 ("<div class=\"sd\">전송</div>", "<div class=\"sd\">Send</div>"),
 ("chip('퇴소 후 1초',250)", "chip('1 sec after discharge',250)"),
 ("제1생활관 (퇴소 안 함)</div><div class=\"msgs\"></div>", "Barracks 1 (not leaving)</div><div class=\"msgs\"></div>"),
 ("const AV={조교:'#e23a34',동기1:'#7f9bb8',동기2:'#d9a05c'}", "const AV={Sarge:'#e23a34',Bud1:'#7f9bb8',Bud2:'#d9a05c'}"),
 ("w==='나'?' me':''", "w==='Me'?' me':''"), ("d.innerHTML=w==='나'?", "d.innerHTML=w==='Me'?"),
 ("${w==='조교'?'조교':w}</div><div><div class=\"who\">${w==='조교'?'조교님':w}</div>", "${w==='Sarge'?'DS':w.replace('Bud','B')}</div><div><div class=\"who\">${w==='Sarge'?'Drill Sgt.':w==='Bud1'?'Buddy 1':'Buddy 2'}</div>"),
 ("[['조교','취침!!',", "[['Sarge','Lights out!!',"), ("['나','…자?',", "['Me','…You asleep?',"), ("['동기1','아니.',", "['Bud1','Nope.',"),
 ("['조교','…무슨 얘기 했는데?',", "['Sarge','…What were you talking about?',"), ("['동기1','ㅋㅋㅋㅋㅋㅋㅋ',", "['Bud1','LOLOLOLOL',"),
 ("['나','야 내일 만나자',", "['Me',\"Hey, let's meet tomorrow\","), ("['동기2','강아지 보러 갈 사람',", "['Bud2','Who wants to see the puppy?',"),
 ("['나','저요!!',", "['Me','Me!!',"), ("['동기1','저요!!!',", "['Bud1','Me!!!',"), ("['동기2','조교님도 오세요',", "['Bud2','Sarge, come too!',"), ("['조교','이미 출발했다',", "['Sarge','Already on my way',"),
 ("chip('훈련 5주 · 뒤풀이 3년째',150)", "chip('Camp: 5 weeks · After-party: 3 years',150)"), ("c1.style.fontSize='66px'", "c1.style.fontSize='46px'"),
 ("'다음엔 어떤 MBTI가<br>입소할까요?'", "'Which MBTI should<br>enlist next?'"), ("'팔로우하고 기다려 주세요'", "'Follow and stay tuned'"),
 ("div('end2 out','질문 있는 사람!!')", "div('end2 out','Any questions?!')"),
 ("T[1].style.fontSize='130px';T[2].style.fontSize='190px';T[2].style.top='440px';T[3].style.top='655px';T[3].style.fontSize='104px'", "T[1].style.fontSize='96px';T[2].style.fontSize='200px';T[2].style.top='440px';T[3].style.top='665px';T[3].style.fontSize='92px'"),
])
