# 한국판 sp-istp-zombie 화면 글씨 → 영어 (한 번만 실행)
import re
def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: print('MISSING', path, repr(a[:80])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)
sub('head.html', [("'Noto Sans CJK KR',sans-serif", "'Inter',sans-serif"), ("'\"Noto Sans CJK KR\"'", "'\"Inter\"'")])
sub('scenes.js', [
 ("fillText('2호차',w/2,h/2+3)", "fillText('CAR 2',w/2,h/2+3)"),
 ("fillText('공식 생존자',w/2,140)", "fillText('Official survivors',w/2,140)"), ("fillText('0명',w/2,240)", "fillText('0',w/2,240)"),
 ('<div class="tag">ISTP × 좀비편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">ISTP인데</div><div class="title3 out">좀비 사태가 터진다면?</div>',
  '<div class="tag">ISTP × ZOMBIES</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:${C_T}">was ISTP</div><div class="title3 out">and zombies attacked?</div>'),
 ("bubI(spk.p,'…뭐지',{y:1.62,size:0.0026,fs:72})", "bubI(spk.p,'…Huh?',{y:1.62,size:0.0026,fs:72})"),
 ("bubZ(Z,'으어어어!!',{size:0.0042})", "bubZ(Z,'Uhhhh!!',{size:0.0042})"),
 ("v?'빌런인가':'…뭐지'", "v?'Villain?':'…Huh?'"),
 ("2.1만", "21K"), ("<b></b>공유", "<b></b>Share"), ("@cat_daily · 고양이 식빵 굽기", "@cat_daily · loaf mode"),
 ("<i>긴급재난문자</i> 지금", "<i>EMERGENCY ALERT</i> now"),
 ("[행정안전부] 전국 좀비 사태 발생. 외출을 자제하십시오.", "Zombie outbreak nationwide. Please avoid going outside."),
 ("chip('좀비 사태 인지: 0명',330)", "chip('Noticed the outbreak: 0 people',330)"),
 ("fillText('임시 대피소',w/2,h/2+6)", "fillText('SHELTER',w/2,h/2+6)"),
 ("chip('3일 후')", "chip('3 days later')"),
 ("동네 친구들", "Neighborhood"), ("민수", "Mike"), ("야 좀비 사태래", "zombie outbreak lol"), ("지훈", "Jake"), ("아 그래?", "oh really?"), ("현우", "Ben"), ("우리 집 모일 사람?", "anyone wanna come over?"), ("메시지 입력", "iMessage"),
 ("<small>읽음</small>", "<small>Read</small>"), ("<small>답장</small><b>0</b>", "<small>Replies</small><b>0</b>"),
 ("<small>대피소 이용자</small><b>0명</b>", "<small>Shelter occupants</small><b>0</b>"),
 ("fillText('엄마',w/2,430)", "fillText('Mom',w/2,430)"), ("fillText('수신 전화',w/2,500)", "fillText('Incoming call',w/2,500)"),
 ("fillText('거절',130,800)", "fillText('Decline',110,800)"), ("fillText('응답',350,800)", "fillText('Accept',330,800)"),
 ("bubZ(Zh,'…으어?',{size:0.0024})", "bubZ(Zh,'…Uhh?',{size:0.0024})"),
 ("bubI(mom,'살아 있냐.'", "bubI(mom,'You alive?'"), ("bubI(mom,'밥은.'", "bubI(mom,'Did you eat?'"), ("bubI(mom,'그래.'", "bubI(mom,'Okay.'"),
 ("bubI(me,'어.'", "bubI(me,'Yeah.'"), ("bubI(me,'먹음.'", "bubI(me,'Ate.'"),
 ("chip('무음 모드: 3년째',170)", "chip('Silent mode: 3 years',170)"), ("chip('안부 확인: 3초',330)", "chip('Family check-in: 3 sec',330)"),
 ("div('who2','엄마')", "div('who2','Mom')"), ("div('who2','나')", "div('who2','Me')"),
 ("통화 중 <i>00:00</i>", "On call <i>00:00</i>"),
 ("['박 팀장','이 주임','최 사원','정 과장','윤 대리','한 사원','오 주임','김 대리','서 대리','강 사원','임 과장','조 사원']", "['Dan (Lead)','Amy','Chris','Dana','Jordan','Ryan','Olivia','Kevin','Sam','Tina','Mark','Zoe']"),
 ("<span>재택근무 · 오전 회의</span><span><i>●</i> REC 12명</span>", "<span>Remote · Morning meeting</span><span><i>●</i> REC 12</span>"),
 ('<div class="mu">음소거</div>', '<div class="mu">Muted</div>'),
 ("<small>이달의 우수사원</small><b style=\"color:#d89a00\">김 대리</b>", "<small>Employee of the Month</small><b style=\"color:#d89a00\">Kevin</b>"),
 ("chip('주인공 최대 리액션',330)", "chip('Max reaction',330)"),
 ("div('zst','좀비')", "div('zst','ZOMBIE')"), ("chip('야간 생존자 수색',170)", "chip('Night search for survivors',170)"), ("div('yr out','1년 후')", "div('yr out','One year later')"),
 ("c2.font=`800 74px ${FONT}`;c2.fillText('좀비 사태 1년',w/2,240)", "c2.font=`800 64px ${FONT}`;c2.fillText('Zombie outbreak: Year 1',w/2,240)"),
 ("c2.font=`900 128px ${FONT}`;c2.fillText('공식 생존자 0명',w/2,420)", "c2.font=`900 84px ${FONT}`;c2.fillText('Official survivors: 0',w/2,420)"),
 ("fillText('정부 \"생존자 확인 안 됨\"',w/2,h-30)", "fillText('Gov: \"No survivors confirmed\"',w/2,h-30)"),
 ("<small>공식 생존자</small><b>0명</b></div><div><small>실제 생존자</small><b style=\"color:#2a9d5c\">전 국민</b>", "<small>Official survivors</small><b>0</b></div><div><small>Actual survivors</small><b style=\"color:#2a9d5c\">Everyone</b>"),
 ('<div class="hd">좀비 사태 1년</div><div class="big">공식 생존자 0명</div>', '<div class="hd">Zombie outbreak: Year 1</div><div class="big" style="font-size:84px">Official survivors: 0</div>'),
 ('&nbsp;&nbsp;정부 "생존자 확인 안 됨" · 전국 아파트 창문 불빛은 매일 켜져 있어… · 라면 판매량 역대 최고', '&nbsp;&nbsp;Gov: "No survivors confirmed" · Apartment lights still on every night… · Instant noodle sales hit all-time high'),
 ("div('end1 out','다음 좀비편은?')", "div('end1 out','Which type is next?')"), ("div('end2 out','팔로우하고 기다려 주세요')", "div('end2 out','Tell us in the comments')"),
])
sub('helpers.js', [("fillText('좀비 잡는',w/2,120)", "fillText('Zombie',w/2,120)"), ("fillText('귀요미들',w/2,185)", "fillText('Squad',w/2,185)")])
sub('top.js', [
 (".title1{top:320px;font-size:118px}", ".title1{top:320px;font-size:118px;white-space:nowrap}"),
 (".title2{top:450px;font-size:156px;letter-spacing:-4px}", ".title2{top:450px;font-size:156px;letter-spacing:-4px;white-space:nowrap}"),
 ("top:640px;font-size:96px;letter-spacing:-4px}", "top:640px;font-size:76px;letter-spacing:-2px;white-space:nowrap}"),
 (".end1{position:absolute;left:0;right:0;text-align:center;top:520px;font-size:110px}", ".end1{position:absolute;left:0;right:0;text-align:center;top:520px;font-size:92px;white-space:nowrap}"),
])
cmd = open('build.sh').read()
for f in ['scenes.js','top.js','common.js','base.js','helpers.js','head.html']:
    for i, l in enumerate(open(f, encoding='utf8'), 1):
        c = re.sub(r'//.*$', '', l) if not f.endswith('html') else l
        if re.search('[가-힣]', c): print('KOREAN', f, i, re.findall('.{0,30}[가-힣]+.{0,20}', c)[:3])
