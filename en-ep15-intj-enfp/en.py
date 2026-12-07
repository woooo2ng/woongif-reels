# 한국판 ep15-intj-enfp 코드 → 영어판 글씨 교체 (한 번 실행). CAPT는 build_voice.py가 만든 capt.json
import re, json
def rep(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: raise SystemExit(f'NOT FOUND in {f}: {a[:80]}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s)
rep('head.html', [("font-family:'Noto Sans CJK KR',sans-serif;", "font-family:'Inter',sans-serif;"),
 ("letter-spacing:-1px;word-break:keep-all}", "letter-spacing:-0.5px;word-break:normal;white-space:pre-line}"),
 ("const FONT='\"Noto Sans CJK KR\"';", "const FONT='\"Inter\"';")])
CAPS = {
 0: ["What if an INTJ boyfriend\nand an ENFP girlfriend\nwere a couple?", "The INTJ spent three months\nplanning his confession.", "He calculated the success rate,\nthe location, everything.", "Then, over coffee, the ENFP\nasked him out first.", "Three days after\nthey met."],
 1: ["The INTJ plans\nevery date in advance.", "But for his girlfriend,\nhe adds one thing.", "Four free hours,\njust for spontaneity."],
 2: ["The ENFP is having\na rough day.", "The INTJ brings\nthree solutions.", "She says, \"I need empathy,\nnot solutions!\"", "So that night, he studies\nhow to empathize.", "The next day, everything she says\ngets the same answer:\n\"That sounds rough.\""],
 3: ["The ENFP takes him\nto her friends' party.", "His social battery\nlasts about an hour.", "She notices, and pretends\nto have a stomachache.", "And they escape together,\nhand in hand.", "She is a terrible actress."],
 4: ["After a fight, the INTJ\nwrites an apology letter.", "Complete with a root cause\nanalysis and prevention plan.", "The ENFP is still furious...", "but it's so ridiculous,\nshe forgives him in ten seconds."],
 5: ["The ENFP sends him\nforty-seven texts.", "The INTJ replies, \"Ok.\"", "Hurt, she secretly\nchecks his phone...", "and she's the only person\nwith notifications turned on."],
 6: ["At 1 AM, the ENFP asks\na silly question.", "The INTJ already has\na ten-year plan.", "Down to the dog's name."],
}
CAPT = json.load(open('capt.json'))
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const CAPS=\{.*?\n\};", lambda m: 'const CAPS=' + json.dumps({str(k): v for k, v in CAPS.items()}, ensure_ascii=False) + ';', s, count=1, flags=re.S)
s = re.sub(r"const CAPT=\{.*?\};", lambda m: 'const CAPT=' + json.dumps({str(i): CAPT[i] for i in range(7)}) + ';', s, count=1)
s = s.replace("// ===== #015 궁합편: INTJ♂ × ENFP♀ 커플이라면? (한 커플 시점) =====", "// ===== [EN] #015 couples edition: INTJ boyfriend × ENFP girlfriend (한 커플 시점, 영어판) =====")
open('top.js', 'w', encoding='utf-8').write(s)
rep('scenes.js', [
 ('style="font-size:150px;top:500px;color:#fff">커플이라면?</div>', 'style="font-size:104px;top:520px;color:#fff">were a couple?</div>'),
 ("titleUI('#015 궁합편')", "titleUI('What if')"),
 ("'고백 계획서 v12.pptx'", "'Confession Plan v12.pptx'"), ("'성공 확률'", "'Success rate'"), ("'장소 후보'", "'Location'"),
 ("['① 한강 공원','② 전시회','③ 단골 카페']", "['① Riverside Park','② Art museum','③ Fav café']"),
 ("'우리 그냥 사귈래?'", "'Wanna just date?'"), ("'…응.'", "'…Yes.'"), ("'고백 계획서 v12'", "'Confession Plan v12'"),
 ("['D-day: 90일 차','장소: 한강 공원','멘트 47개 준비']", "['D-day: Day 90','Spot: Riverside Park','47 lines prepared']"),
 ("'와르르'", "'CRASH'"),
 ("`고백 준비 ${d}일째`", "`Confession prep · Day ${d}`"),
 ("'만난 지 3일':'만난 지 3일 · 계획서 사용 0회'", "'Known her 3 days':'Known her 3 days · Plan used: 0 times'"),
 ("'여름 바다'", "'Beach Weekend'"), ("'기차로 2시간!'", "'2 hrs by train!'"),
 ("'어!! 바다 보러 가자!!'", "'Whoa!! Let\\'s go to the beach!!'"), ("'…지금 자유시간이네. 가자.'", "'…It\\'s free time. Let\\'s go.'"),
 ('오늘 데이트 코스<small>by INTJ</small>', "Today's date plan<small>by INTJ</small>"),
 ('<span class="tm">11:00</span>전시회<span class="ok">예매 ✔</span>', '<span class="tm">11:00 AM</span>Art museum<span class="ok">Booked ✔</span>'),
 ('<span class="tm">13:00</span>파스타 맛집<span class="ok">예약 ✔</span>', '<span class="tm">1:00 PM</span>Pasta place<span class="ok">Booked ✔</span>'),
 ('<span class="tm">14~18시</span>자유시간 (즉흥용)</div>', '<span class="tm">2-6 PM</span>Free time (spontaneity)</div>'),
 ('<span class="tm">19:00</span>저녁 + 산책<span class="ok">예약 ✔</span>', '<span class="tm">7:00 PM</span>Dinner + walk<span class="ok">Booked ✔</span>'),
 ('<span class="tm" style="font-size:44px">14~18시</span>자유시간 (즉흥용)<span class="ok" style="color:#c2307a">지금 ✔</span>', '<span class="tm" style="font-size:44px">2-6 PM</span>Free time<span class="ok" style="color:#c2307a">Now ✔</span>'),
 ("'즉흥 데이트: 계획대로 진행 중'", "'Spontaneous date: going to plan'"),
 ("'해결책'", "'Solutions'"), ("['① 이직하기','② 대화 녹음','③ 인사팀 신고']", "['① Quit','② Record calls','③ Report to HR']"),
 ("'팀장님이 나한테… ㅠㅠ'", "'My manager just…'"), ("'해결 말고 공감해 달라고!!'", "'I need empathy, not solutions!!'"),
 ("'공감 대화법'", "'Empathy 101'"),
 ('공감 공부 노트 · INTJ', 'Empathy Study Notes · INTJ'), ('공감 = "그랬구나"', 'Empathy = "That sounds rough"'),
 ('※ 해결책 말하기 금지', '* No solutions allowed'), ('※ 표정: 진지하게', '* Facial expression: serious'),
 ("['나 커피 쏟았어','버스 놓쳤어','택배 안 왔어','배고파','나 오늘 예뻐?']", "['I spilled my coffee','I missed the bus','My package never came','I\\'m hungry','Do I look cute today?']"),
 ("'그랬구나.'", "'That sounds rough.'"), ("bE('ㅋㅋㅋㅋㅋㅋ'", "bE('LOL STOP'"),
 ("'해결책 3개 · 공감 0개'", "'3 solutions · 0 empathy'"), ("'AM 2:00 · 공감 공부 중'", "'2:00 AM · studying empathy'"),
 ("`\"그랬구나\" ${n}회`", "`\"That sounds rough\" x${n}`"),
 ("['ㅋㅋㅋㅋㅋ','대박!!','건배~!','2차 가?','노래방 콜!!','사진 찍자!!']", "['LOLOLOL','No way!!','Cheers~!','Next bar?','Karaoke!!','Group pic!!']"),
 ("'배 아픈 사람 맞아?'", "'Are you even sick?'"), ("'아야… 나 배 아파서 먼저 갈게~'", "'Ow… stomachache, gotta go~'"),
 ("'친구 모임 1시간째':'연기력 0점 · 배터리 충전 중'", "'Friends hangout · 1 hour in':'Acting skills: 0/10 · Recharging'"),
 ("'사과문'", "'Apology'"), ("'흥!'", "'Hmph!'"), ("'ㅋㅋㅋㅋ 이게 뭐야'", "'LOL what is this??'"), ("'…사과문입니다.'", "'…I wrote an apology.'"),
 ('<h1>사 과 문</h1><div class="sub">작성자: INTJ · 총 3장</div>', '<h1>APOLOGY</h1><div class="sub">By: INTJ · 3 pages</div>'),
 ('1. 원인 분석', '1. Root Cause Analysis'), ('2. 내 잘못 3가지', '2. My 3 Mistakes'),
 ('· 답장 늦음 · 말투가 딱딱함 · 기념일 착각', '· Slow replies · Stiff tone · Forgot anniversary'),
 ('3. 재발 방지 대책', '3. Prevention Plan'), ('· 기념일 캘린더 등록 완료 ✔<br>· 답장 30분 이내 원칙', '· Anniversary added to calendar ✔<br>· Reply within 30 min'),
 ("'사과문 3장 · 정독 중':'사과문 3장 · 화 풀리는 데 10초'", "'3-page apology · reading':'3-page apology · forgiven in 10 sec'"),
 ("['ㅋㅋㅋㅋㅋㅋ'],['점심 뭐 먹었어?'],['pic','#ffd9a8'],['이거 봐 고양이!!'],['pic','#d8d0c8'],['너무 귀엽지 ㅠㅠ'],['뭐해??'],['바빠?'],['나 지금 버스!'],['옆 사람 코 골아 ㅋㅋㅋ'],['보고 싶다~'],['답장해!!!']",
  "['lolololol'],['what did you eat for lunch?'],['pic','#ffd9a8'],['look at this cat!!'],['pic','#d8d0c8'],['he is SO cute'],['what are you doing??'],['busy?'],['I\\'m on the bus!'],['guy next to me is snoring lol'],['miss you~'],['reply!!!']"),
 ('>ㅇㅇ</div>', '>ok.</div>'), ("(…나 사랑하긴 하나)", "(…does he even love me?)"),
 ('>알림 설정</div>', '>Notifications</div>'),
 ("[['가족방','#ffd9a8',0],['회사 팀방','#c9d4e8',0],['동기 단톡','#d9fbe9',0],['동아리','#ece2ff',0],['친구들','#fff4c2',0],['동네 모임','#d6ecff',0],['ENFP ♥',C_E,1]]",
  "[['Family','#ffd9a8',0],['Work Team','#c9d4e8',0],['College Group','#d9fbe9',0],['Hobby Club','#ece2ff',0],['Friends','#fff4c2',0],['Neighbors','#d6ecff',0],['ENFP ♥',C_E,1]]"),
 ("`오늘 보낸 카톡 ${n}개`", "`Texts sent today: ${n}`"), ("'알림 켜진 사람: 1명'", "'Notifications on: 1 person'"),
 ("'우리 나중에 강아지 이름 뭐로 해~?'", "'What should we name our dog someday~?'"), ("'잠깐만.'", "'Hold on.'"),
 ('▦ 우리 10년 계획.xlsx', '▦ Our 10-Year Plan.xlsx'), ('<td>연도</td><td>계획</td>', '<td>Year</td><td>Plan</td>'),
 ('1주년 여행 (예약 ✔)', '1st anniversary trip (booked ✔)'), ('같이 살 동네 정하기', 'Pick a neighborhood'), ('<td>같이 살기</td>', '<td>Move in together</td>'),
 ('강아지 입양<br><span style="font-size:30px;color:#777">이름 후보:</span> <span class="nm">콩이</span> <span class="nm">두부</span> <span class="nm">감자</span>', 'Adopt a dog<br><span style="font-size:30px;color:#777">Name ideas:</span> <span class="nm">Biscuit</span> <span class="nm">Waffles</span> <span class="nm">Potato</span>'),
 ('ENFP 즉흥 여행용 예산', 'Budget for ENFP spontaneous trip'),
 ("'AM 1:00 · 통화 중':'즉흥 질문 1개 · 계획 10년치'", "'1:00 AM · on the phone':'1 spontaneous question · 10 years of plans'"),
 ('여러분 주변의<br><span style="color:${C_J}">INTJ</span>×<span style="color:${C_E}">ENFP</span> 커플은<br>어떤가요?', 'What about the<br><span style="color:${C_J}">INTJ</span>×<span style="color:${C_E}">ENFP</span> couples<br>around you?'),
 ('>댓글에 태그해 주세요!<', '>Tag them in the comments!<'),
])
