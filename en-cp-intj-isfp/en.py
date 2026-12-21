# INTJ x ISFP couple: on-screen text KO -> EN (woong.if.en). Run once on the Korean originals.
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
sub('head.html', [("font-family:'Noto Sans CJK KR'", "font-family:'Inter','Noto Sans CJK KR'"), ("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Inter\",\"Noto Sans CJK KR\"'")])
sub('scenes.js', [
 ('<div class="tag">궁합편</div>', '<div class="tag">WHAT IF</div>'),
 ('top:500px;color:#fff">커플이라면?</div>', 'top:510px;color:#fff">were a couple?</div>'),
 ('style="font-size:150px;top:500px;color:#fff"', 'style="font-size:112px;top:510px;color:#fff"'),
 ("bJ('5년 뒤에 뭐 하고 싶어요?'", "bJ('Where do you see yourself in 5 years?'"),
 ("'1년 → 3년 → 5년 ★'", "'1 yr → 3 yrs → 5 yrs ★'"),
 ("'(…저녁 뭐 먹지)'", "'(…what for dinner?)'"),
 ("bW('앗 고양이!!'", "bW('Ooh, a cat!!'"),
 ("'5년 계획 질문 1개 · 고양이한테 진 시간 3초'", "'1 five-year question · lost to a cat in 3 sec'"),
 ("'꽃집 봄날'", "'SPRING FLORIST'"),
 ("bW('나 찍어 줘!'", "bW('Take my photo!'"),
 ("'머리 잘림'", "'Head cut off'"), ("'발 잘림'", "'Feet cut off'"), ("'증명사진'", "'ID photo'"),
 ("'찍은 사진 30장 · 건진 사진 0장'", "'Photos taken: 30 · Keepers: 0'"),
 ("bW('어때?'", "bW('Well?'"), ("bJ('…맛있어.'", "bJ('…Delicious.'"), ("labelSprite('한 그릇 더'", "labelSprite('Seconds'"),
 ("INTJ 머릿속 · 피드백.txt", "INTJ brain · feedback.txt"),
 ("['염도: 기준치의 <b>2.3배</b>','두부: 형태 붕괴','개선안: 3개 ▼']", "['Salt: <b>2.3x</b> the limit','Tofu: structural collapse','Fixes: 3 ▼']"),
 ("'팩폭 삭제 1회 · 마신 물 3L'", "'Honesty deleted: 1 · Water drunk: 3L'"),
 ("INTJ의 짐</div>", "INTJ's bag</div>"), ("ISFP의 짐</div>", "ISFP's bag</div>"),
 ("준비물 체크<span", "Packing list<span"),
 ("['여권','충전기','보조배터리','상비약','우산','멀티탭','물티슈','…']", "['Passport','Charger','Power bank','Meds','Umbrella','Power strip','Wet wipes','…']"),
 ("준비물<span>2개</span>", "Packing<span>2 items</span>"),
 ("</span>필름카메라</div>", "</span>Film camera</div>"), ("</span>과자</div>", "</span>Snacks</div>"),
 ("labelSprite('우산'", "labelSprite('Umbrella'"), ("labelSprite('상비약'", "labelSprite('Meds'"), ("labelSprite('충전기'", "labelSprite('Charger'"),
 ("labelSprite('배터리 1%'", "labelSprite('Battery 1%'"), ("bW('배 아파…'", "bW('Tummy ache…'"),
 ("['sea','바다'],['food','첫 끼'],['intj','웃는 INTJ (희귀)'],['cat','길에서 만난 고양이']", "['sea','The sea'],['food','First meal'],['intj','Smiling INTJ (rare)'],['cat','Stray cat we met']"),
 ("'준비물 47개 vs 2개'", "'47 items vs 2 items'"),
 ("'준비물 47개 · 남은 사진 300장'", "'47 items packed · 300 photos kept'"),
 # S4 (cut from the video but translated anyway)
 ("'(혼자 생각할 시간을 주자)'", "'(Give them space to think)'"), ("'(먼저 연락하면 귀찮아하겠지…)'", "'(They\\'d be annoyed if I texted first…)'"),
 ("'입력 중…'", "'Typing…'"), ("bJ('미안'", "bJ('Sorry'"), ("bW('미안'", "bW('Sorry'"),
 ("`연락 없음 ${day}일째`", "`No contact: day ${day}`"), ("'냉전 72시간 · 동시 사과 0.1초 차'", "'Cold war 72 hrs · apologies 0.1 sec apart'"),
 # S5
 ("'D+365 · 1주년 여행'", "'DAY 365 · Anniversary trip'"), ("인생샷 (INTJ 촬영)", "Perfect shot (by INTJ)"),
 (">검색 기록</div>", ">Search history</div>"),
 ("['여자친구 사진 잘 찍는 법','인생샷 구도','다리 길어 보이게 찍는 법','로우앵글 뜻','역광 사진 설정','여친 사진 못 찍는 남친','삼분할 구도','노을 사진 시간','핸드폰 카메라 격자','여자친구 사진 잘 찍는 법','인생샷 구도','바다 사진 잘 찍는 법']",
  "['how to take girlfriend photos','best photo composition','make legs look longer','what is low angle','backlight photo settings','bad at photographing gf','rule of thirds','sunset photo time','phone camera grid','how to take girlfriend photos','best photo composition','how to photograph the sea']"),
 ("['3월','4월','5월','6월','7월','8월','9월','10월','11월','12월','1월','2월']", "['Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb']"),
 ("'건진 사진 0장 → 인생샷 1장'", "'Keepers: 0 → 1 perfect shot'"), ("`같은 검색 ${n}번`", "`Same search: ${n}x`"),
 # S6
 ('여러분 주변의<br><span style="color:${C_J}">INTJ</span>×<span style="color:${C_W}">ISFP</span> 커플은<br>어떤가요?', 'Do you know any<br><span style="color:${C_J}">INTJ</span>×<span style="color:${C_W}">ISFP</span><br>couples?'),
 ('>댓글에 태그해 주세요!<', '>Tag them in the comments!<'),
])
