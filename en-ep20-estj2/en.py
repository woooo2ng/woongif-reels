# [EN] ep20-estj2 on-screen text KO -> EN (run once on the Korean copy). Font Inter.
import glob
FILES=['head.html','top.js','common.js','s_common.js','sx.js','tail.js']+sorted(glob.glob('s[0-9].js'))
def sub(pairs):
    for a,b in pairs:
        n=0
        for f in FILES:
            s=open(f,encoding='utf8').read()
            if a in s:
                n+=s.count(a); open(f,'w',encoding='utf8').write(s.replace(a,b))
        assert n>=1,('NOT FOUND',a[:70])
sub([
 # fonts / caption css
 ("font-family:'Noto Sans CJK KR',sans-serif","font-family:'Inter','Noto Sans CJK KR',sans-serif"),
 ("const FONT='\"Noto Sans CJK KR\"'","const FONT='\"Inter\",\"Noto Sans CJK KR\"'"),
 ("letter-spacing:-1px;word-break:keep-all}","letter-spacing:0;word-spacing:6px;white-space:pre-line}"),
 # captions
 ('["온 세상이 ESTJ라면?"]','["What if everyone","was ESTJ?"]'),
 ('["패키지 여행을 가면,","가이드가 서른 명이에요."]','["On a package tour,","you get thirty tour guides."]'),
 ('["…저는 뭐 해요?"]','["…What do I do?"]'),
 ('["조기축구엔 선수가 없어요.","스물두 명 전원이 감독이거든요."]','["Weekend soccer has no players.","All twenty-two are the coach."]'),
 ('["그래, 취업은 했니?"]','["So, did you get a job yet?"]'),
 ('["큰아버지,","건강검진은 예약하셨어요?"],n3:["명절 잔소리는 일방적이지 않아요."]','["Uncle, did you","book your health checkup?"],n3:["Holiday nagging is","never one-way."]'),
 ('["식당에 \'아무거나\'는 없어요.","종업원이 오기 전에","주문이 끝나 있거든요."]','["There is no “whatever” at a restaurant.","The order is done before","the waiter even arrives."]'),
 ('["고백은 제안서로 해요.","5년 계획까지 들어가요."],y1:["검토하고,","내일 오전까지 회신 드릴게요."]','["Confessions come as a proposal.","Five-year roadmap included."],y1:["I\'ll review it and reply","by tomorrow morning."]'),
 ('["대신, 도와 달라고 안 해도","이삿날엔 다들 와 있어요.","한 시간 만에 끝내고,","가구 배치까지 해 주고 가요."]','["But on moving day,","you never have to ask.","Everyone just shows up.","Done in one hour,","furniture layout included."]'),
 ('["여러분 주변의 ESTJ는 어떤가요?","일 잘하는 ESTJ 친구를 태그해 주세요!"]','["What\'s the ESTJ in your life like?","Tag your hardworking ESTJ friend!"]'),
 # s0 airport
 ("'출발  DEPARTURES'","'DEPARTURES'"),
 ("['09:30','다낭','KE461','탑승 중','#5ccf7a'],['09:45','오사카','OZ112','탑승 준비','#ffd84d'],['10:05','방콕','KE651','정시','#cfe3ff'],['10:20','세부','7C2405','정시','#cfe3ff']",
  "['09:30','Da Nang','KE461','Boarding','#5ccf7a'],['09:45','Osaka','OZ112','Gate open','#ffd84d'],['10:05','Bangkok','KE651','On time','#cfe3ff'],['10:20','Cebu','7C2405','On time','#cfe3ff']"),
 ("'← 출국  Departures   |   3  게이트 →'","'← Departures   |   Gate 3 →'"),
 ("['저 따라오세요!','제가 인솔할게요','3번 게이트 이쪽!','일정표 여기요!','인원 체크할게요','여권 다 챙기셨죠?','두 줄로 서세요!']","['Follow me!','I will lead!','Gate 3, this way!','Itinerary here!','Headcount check!','Got your passports?','Two lines, please!']"),
 ("nameTag('가이드'","nameTag('GUIDE'"),
 ("'ESTJ 투어'","'ESTJ TOUR'"),
 ("bW('따라오세요!'","bW('Follow me!'"),
 ("bW('…저는 뭐 해요?'","bW('…What do I do?'"),
 ('<div class="tag">#020</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">ESTJ라면?</div>','<div class="title1 out" style="font-size:104px">What if everyone</div><div class="title2 out" style="color:${C_T};font-size:150px;letter-spacing:-3px">was ESTJ?</div>'),
 ("`패키지 여행 · 가이드 ${n}명`","`Package tour · Guides: ${n}`"),
 # s1 soccer
 ("['너 왼쪽!','라인 올려!','압박해!','수비 내려와!','간격 유지!','패스 각 봐!','거기 서 있어!','공 잡아!']","['You, left!','Line up!','Press!','Drop back!','Keep spacing!','Check angles!','Stay there!','Grab it!']"),
 ("'일요일 AM 7:00 · 조기축구'","'Sunday 7:00 AM · Weekend soccer'"),
 ("`${m<45?'전반':'후반'} ${m}분 · 슈팅 0개`","`${m<45?'1st half':'2nd half'} ${m} min · Shots: 0`"),
 ("'경기 90분 · 슈팅 0개'","'Match 90 min · Shots: 0'"),
 # s2 holiday
 ("'추석 특선 영화'","'Holiday movie'"),
 ("bW('그래, 취업은 했니?'","bW('So, got a job yet?'"),
 ("['큰아버지,','건강검진은 예약하셨어요?']","['Uncle,','did you book a checkup?']"),
 ("'결혼은 언제 하니?'","'Getting married?'"),
 ("['고모,','혈압약은 드셨어요?']","['Auntie,','took your pills?']"),
 ("'차는 언제 바꾸니?'","'Buying a new car?'"),
 ("['작은아버지,','금연은요?']","['Uncle,','quit smoking?']"),
 ("'명절 잔소리 · 쌍방 통행'","'Holiday nagging · Two-way street'"),
 ("'추석 · PM 1:00'","'Holiday · 1:00 PM'"),
 # s3 restaurant
 ("'메  뉴'","'MENU'"),
 ("[['짜장면','7,000'],['짬뽕','9,000'],['볶음밥','8,000'],['탕수육','18,000']]","[['Noodles','$7'],['Soup','$9'],['Rice','$8'],['Pork','$18']]"),
 ("txt(x,'주 방',w/2,h*0.45,h*0.3,","txt(x,'KITCHEN',w/2,h*0.45,h*0.2,"),
 ("['짜장 곱빼기','짬뽕','짜장','볶음밥','짬뽕 덜 맵게','짜장','탕수육 부먹','짜장','짬뽕밥','군만두']","['Large noodles','Soup','Noodles','Fried rice','Mild soup','Noodles','Pork, sauce on','Noodles','Soup rice','Dumplings']"),
 ("bW('…주문하시겠어…'","bW('…Ready to or…'"),
 ("chip('PM 12:30 · 7번 테이블')","chip('12:30 PM · Table 7')"),
 ("주문서 <small>7번 테이블 · 10명</small>","ORDER <small>Table 7 · 10 people</small>"),
 ("[['짜장면','4','곱빼기 1'],['짬뽕','2','1개 덜 맵게'],['짬뽕밥','1',''],['볶음밥','1',''],['탕수육 (대)','1','부먹'],['군만두','1',''],['단무지','','많이 ✔']]",
  "[['Noodles','4','1 large'],['Soup','2','1 milder'],['Soup rice','1',''],['Fried rice','1',''],['Pork (L)','1','sauce on'],['Dumplings','1',''],['Pickles','','extra ✔']]"),
 ("'아무거나: 0명 · 주문 3초'","'Whatever: 0 · Order in 3 sec'"),
 # s4 proposal
 ("['고백 제안서','1. 제안 배경','2. 기대 효과','3. 향후 5년 로드맵']","['Confession Proposal','1. Background','2. Benefits','3. 5-year roadmap']"),
 ("txt(x,'고백 제안서_최종_v3',w/2,h*0.45,h*0.11,","txt(x,'Confession_final_v3',w/2,h*0.45,h*0.08,"),
 ("'발표자: 김민준  ·  검토자: 이수진 님',w/2,h*0.65,h*0.055","'Presenter: Daniel  ·  Reviewer: Grace',w/2,h*0.65,h*0.045"),
 ("'· 알고 지낸 지 100일'","'· Known each other 100 days'"),
 ("'· 주 3회 연락, 답장 평균 2분'","'· Texts 3x/week, reply in 2 min'"),
 ("'호감도 ▲340%'","'Affection ▲340%'"),
 ("[['주말 외로움','-100%','#e5533f'],['맛집 동행','+∞','#1f6b35'],['기념일 놓침','0건','#1f6b35']]","[['Lonely weekends','-100%','#e5533f'],['Dining buddy','+∞','#1f6b35'],['Missed anniversaries','0','#1f6b35']]"),
 ("[['1년차','연애'],['2년차','여행'],['3년차','상견례'],['5년차','결혼 ♥']]","[['Year 1','Dating'],['Year 2','Travel'],['Year 3','Parents'],['Year 5','Marry ♥']]"),
 ("['검토하고,','내일 오전까지 회신 드릴게요.']","['I will review it and','reply by tomorrow morning.']"),
 ("chip('PM 7:30 · 단골 카페')","chip('7:30 PM · Regular cafe')"),
 ("받은메일함 <span style=\"font-size:30px;color:#5ccf7a\">● 새 메일 1</span>","Inbox <span style=\"font-size:30px;color:#5ccf7a\">● 1 new</span>"),
 ("보낸 사람: 이수진 · AM 9:00","From: Grace · 9:00 AM"),
 ("[회신] 고백 제안서_최종_v3 검토 결과","[Re] Confession_final_v3 review"),
 ("검토 결과를 알려 드립니다.<br>1. 제안 배경: 타당함<br>2. 기대 효과: 동의함<br>3. 로드맵: <b style=\"color:#e2557a\">2년차 여행지 오사카 → 제주로 수정 요청</b>","Review results:<br>1. Background: Valid<br>2. Benefits: Agreed<br>3. Roadmap: <b style=\"color:#e2557a\">Year 2 trip: Paris → Hawaii, please revise</b>"),
 ("margin:26px auto 0;width:340px","margin:26px auto 0;width:600px"),
 ("font-size:78px;font-weight:900;border-radius:24px","font-size:62px;font-weight:900;border-radius:24px"),
 ("승인 ✔","APPROVED ✔"),
 ("'다음 날 AM 9:00'","'Next day · 9:00 AM'"),
 # s5 moving day
 ("['주방','주방','욕실','책','책','겨울옷','여름옷','침실','침실','신발','공구','깨짐 주의']","['Kitchen','Kitchen','Bath','Books','Books','Winter','Summer','Bedroom','Bedroom','Shoes','Tools','FRAGILE']"),
 ("bW('…언제 다 하지'","bW('…How will I finish'"),
 ("['테이프','드릴','라벨기','배치도','장갑','줄자','청소기','카트','물티슈','간식']","['Tape','Drill','Labeler','Layout','Gloves','Measure','Vacuum','Cart','Wipes','Snacks']"),
 ("가구 배치도 <small>v2 · 확정</small>","Furniture layout <small>v2 · Final</small>"),
 (">선반</div>",">Shelf</div>"),(">소파</div>",">Sofa</div>"),(">러그</div>",">Rug</div>"),
 ("동선 ✔ 채광 ✔","Flow ✔ Light ✔"),
 ("chip('AM 8:50 · 이삿날')","chip('8:50 AM · Moving day')"),
 ("'AM 8:50 · 이삿날':'AM 9:00 · 도착 10명'","'8:50 AM · Moving day':'9:00 AM · 10 friends arrived'"),
 ("`AM ${m<60?'9':'10'}:${String(m%60).padStart(2,'0')} · 이사 진행 ${Math.round(kw*100)}%`","`${m<60?'9':'10'}:${String(m%60).padStart(2,'0')} AM · Moving ${Math.round(kw*100)}%`"),
 ("'AM 10:00 · 이사 끝 ✔ 1시간'","'10:00 AM · Done ✔ 1 hour'"),
 # s6 question
 ("labelBox(ppl[2].p.userData.arms[0],'주방')","labelBox(ppl[2].p.userData.arms[0],'Kitchen')"),
 ('>여러분 주변의<br><span style="color:${C_T}">ESTJ</span>는<br>어떤가요?</div>','>What\'s the<br><span style="color:${C_T}">ESTJ</span><br>in your life like?</div>'),
 ("일 잘하는 ESTJ 친구를 태그해 주세요!","Tag your hardworking ESTJ friend!"),
 ("다음 본편은? 신청소에서 골라 주세요","Which type is next? Tell us below!"),
])
print('ok')
