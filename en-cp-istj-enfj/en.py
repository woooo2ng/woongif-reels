# ISTJ x ENFJ couple: on-screen text KO -> EN (woong.if.en). Run once on the Korean-derived files.
import re, json
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        if s.count(a) == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
sub('head.html', [("font-family:'Noto Sans CJK KR'", "font-family:'Inter','Noto Sans CJK KR'"), ("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Inter\",\"Noto Sans CJK KR\"'")])
CAPS = {"0": ["She asked her ISTJ boyfriend, “What are you doing?” He sent back his schedule.", "Hurt, she opened it. And every night at 10 PM, it said: “Call girlfriend.”", "There was no end date."],
 "1": ["ENFJs love anniversaries.", "The ISTJ asked why there were so many.", "Then that night, he put every single one in his calendar.", "Now he remembers the ones even she forgot."],
 "2": [""],
 "3": ["ENFJs spend all their money on gifts for other people.", "The ISTJ showed her a budget app.", "Then he handed her an envelope,", "money she is never allowed to spend on anyone else."],
 "4": ["ENFJs want to hear “I love you.”", "For an ISTJ, those are the hardest words in the world.", "He practiced in the mirror 47 times, and never once finished."],
 "5": ["An ISTJ’s love isn’t flashy,", "but for three years, his 10 PM call never missed once,", "even across time zones.", "“…I’ll call you again at ten tomorrow.”"],
 "6": ["Do you know any ISTJ and ENFJ couples?", "Tag them in the comments!"]}
s = open('top.js', encoding='utf8').read()
s = re.sub(r'const CAPS=\{.*?\};\n', 'const CAPS='+json.dumps(CAPS, ensure_ascii=False)+';\n', s, count=1, flags=re.S)
s = re.sub(r'const CAPT=\{.*?\};\n', 'const CAPT='+json.dumps({str(i): c for i, c in enumerate(json.load(open('capt.json')))})+';\n', s, count=1, flags=re.S)
open('top.js', 'w', encoding='utf8').write(s)
sub('base.js', [
 ('<div class="tag">궁합편</div>', '<div class="tag">WHAT IF</div>'),
 ('style="font-size:150px;top:500px;color:#fff">커플이라면?</div>', 'style="font-size:112px;top:510px;color:#fff">were a couple?</div>'),
])
sub('s0.js', [
 ("bF('뭐 해? ♥',{fs:70,size:0.0017})", "bF('What are you doing? ♥',{fs:52,size:0.0017})"),
 ("'<div class=\"kb\">자기 뭐 해? ♥</div>'", "'<div class=\"kb\">Babe, what are you doing? ♥</div>'"),
 ("공유 캘린더<br><span style=\"font-size:30px;color:#666\">ISTJ의 하루</span>", "Shared calendar<br><span style=\"font-size:30px;color:#666\">ISTJ’s Day</span>"),
 ("궁금하면 여기 보면 돼.", "If you’re curious, look here."),
 ("[['07:00','기상'],['08:30','출근'],['12:00','점심 · 김치찌개'],['18:30','헬스'],['21:00','독서'],['22:00','여자친구 전화']]", "[['07:00','Wake up'],['08:30','Work'],['12:00','Lunch · Turkey sandwich'],['18:30','Gym'],['21:00','Reading'],['22:00','Call girlfriend']]"),
 ("<div class=\"ch\">ISTJ의 하루<small>공유됨</small></div>", "<div class=\"ch\">ISTJ’s Day<small>Shared</small></div>"),
 ("<div class=\"dt\">여자친구 전화</div><div class=\"ln\"><span>시간</span><span>PM 10:00</span></div><div class=\"ln\"><span>반복</span><span>매일</span></div><div class=\"ln\"><span>종료일</span><b>없음</b></div>", "<div class=\"dt\">Call girlfriend</div><div class=\"ln\"><span>Time</span><span>PM 10:00</span></div><div class=\"ln\"><span>Repeat</span><span>Daily</span></div><div class=\"ln\"><span>End date</span><b>None</b></div>"),
 ("chip(\"'뭐 해?' 질문 0회\",120)", "chip('“What are you doing?” asked: 0',120)"),
])
sub('s1.js', [
 ("fillText('12월',w/2,48)", "fillText('DEC',w/2,48)"), ("['일','월','화','수','목','금','토']", "['S','M','T','W','T','F','S']"),
 ("['22일!','50일!','100일!','첫 영화 본 날!']", "['Day 22!','Day 50!','Day 100!','First movie!']"),
 ("bI('…기념일이 왜 이렇게 많아?'", "bI('…Why are there so many anniversaries?'"),
 ("bF('…나도 까먹었는데?!'", "bF('…I forgot that one too?!'"),
 ("<span>기념일 등록</span>", "<span>Anniversaries saved</span>"),
 ("['22일','50일','100일','첫 영화 본 날','처음 손잡은 날 +300일','첫 여행','…']", "['Day 22','Day 50','Day 100','First movie','Hand-holding +300 days','First trip','…']"),
 ("알림 ON", "Alert ON"),
 ("<small>ISTJ ♥ · 지금</small>오늘 처음 손잡은 지 300일.", "<small>ISTJ ♥ · now</small>300 days since we held hands."),
 ("chip('등록된 기념일 37개 · 놓친 날 0개',230)", "chip('37 anniversaries saved · 0 missed',230)"),
])
sub('s3.js', [
 ("fillText('너만 쓰는 돈',w/2,h*0.62)", "fillText('JUST FOR YOU',w/2,h*0.62)"), ("fillText('(남 선물 금지)',w/2,h*0.84)", "fillText('(no gifts for others)',w/2,h*0.84)"),
 ("[[0xff8fa8,'동료 생일'],[0x9cc9ff,'친구 승진'],[0xffd84d,'후배 이사'],[0x9df2c8,'회사 선배'],[0xc9a8ff,'단톡 생일']]", "[[0xff8fa8,'Coworker B-day'],[0x9cc9ff,'Promotion'],[0xffd84d,'Housewarming'],[0x9df2c8,'Boss gift'],[0xc9a8ff,'Group B-day']]"),
 ("labelSprite('텅'", "labelSprite('EMPTY'"), ("bF('헉…'", "bF('Oh no…'"),
 ("가계부 · 12월", "Budget · Dec"), ("<span>남한테 쓴 돈</span><b style=\"color:#e2455a\" class=\"v1\">0원</b>", "<span>Spent on others</span><b style=\"color:#e2455a\" class=\"v1\">$0</b>"),
 ("<span>나한테 쓴 돈</span><b class=\"v2\">0원</b>", "<span>Spent on me</span><b class=\"v2\">$0</b>"),
 ("동료 생일 · 친구 승진 · 후배 이사 …", "Coworker B-day · promotion · housewarming …"),
 ("chip('남 챙기는 돈 87만 원 → 나 챙기는 돈 신설',230)", "chip('For others: $650 → For herself: new budget',230)"),
 ("*870000);v1.textContent=n.toLocaleString()+'원'", "*650);v1.textContent='$'+n.toLocaleString()"),
])
sub('s4.js', [
 ("bF('자기 나 사랑해?'", "bF('Babe, do you love me?'"), ("bI('…말 안 해도 알잖아.'", "bI('…You already know.'"), ("bI('사…'", "bI('I l…'"),
 ("chip('연습 47번 · 성공 0번',230)", "chip('Practice #47 · Success: 0',230)"), ("`연습 ${n}번`", "`Practice #${n}`"), ("chip('연습 1번',230)", "chip('Practice #1',230)"),
 ("['사…','사랑…','사…','사ㄹ…','사랑ㅎ…','…']", "['I l…','I lo…','I l…','I lov…','I love y…','…']"),
])
sub('s5.js', [
 ("bI('…내일도 10시에 전화할게.'", "bI('…I’ll call you again at ten tomorrow.'"), ("bF('자기, 나 사랑해?'", "bF('Babe, do you love me?'"),
 ("chip('현지 PM 9:59',230)", "chip('Local PM 9:59',230)"), ("'현지 PM 9:59':'현지 PM 10:00'", "'Local PM 9:59':'Local PM 10:00'"),
 ("<div class=\"st\">수신 전화</div><div class=\"say\">…오늘 어땠어?</div>", "<div class=\"st\">Incoming call</div><div class=\"say\">…How was your day?</div>"),
 ("<div class=\"lgh\">최근 통화 · ISTJ ♥</div>", "<div class=\"lgh\">Recent · ISTJ ♥</div>"),
 ("chip('통화 1,095일 연속 · 빠진 날 0일',1450)", "chip('1,095 days of calls · 0 missed',1450)"),
 (">서울 AM 6:00<", ">Seoul AM 6:00<"), (">현지 PM 10:00<", ">Local PM 10:00<"),
 ("'수신 전화':'통화 중 00:0'", "'Incoming call':'On call 00:0'"), ("<div>${k}일째 · PM 10:00</div><span>통화 ✔</span>", "<div>Day ${k} · PM 10:00</div><span>Call ✔</span>"),
 ("여러분 주변의<br><span style=\"color:${C_E}\">ISTJ</span>×<span style=\"color:${C_W}\">ENFJ</span> 커플은<br>어떤가요?", "Do you know any<br><span style=\"color:${C_E}\">ISTJ</span>×<span style=\"color:${C_W}\">ENFJ</span><br>couples?"),
 ("댓글에 태그해 주세요!", "Tag them in the comments!"),
])
