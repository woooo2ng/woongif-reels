# 한국판 ep19-entj 소스 → 영어판 (원본 ../ep19-entj 에서 매번 새로 만든다). 지하철 장면(s2)은 한국판도 영상에서 빠졌으므로 제외.
import re, glob, os
SRC = '../ep19-entj/'
files = ['head.html', 'common.js', 's_common.js', 's0.js', 's1.js', 's3.js', 's4.js', 's5.js', 's6.js', 's7.js', 's8.js', 'tail.js']
src = {f: open(SRC + f, encoding='utf-8').read() for f in files}
top = open(SRC + 'top.js', encoding='utf-8').read()
CAPS = '''const CAPS={
 0:{n1:["What if everyone was ENTJ?"],f1:["So my boss yesterday, right…"],CH:["So what's the bottom line?"],n2:["Chats are over in four seconds.","So the café's turnover rate is 900%."]},
 1:{n3a:["When they taste something delicious,","they start thinking about business."],j3:["Sir, you should franchise this."],n3b:["A month later,","that pastry cart has 300 locations."]},
 3:{n5a:["Even their compliments work like this."],k2:["Delicious.","But a little less salt, and it'd be perfect."],n5b:["In this world, that's the highest praise.","Which is why the chili recipe is already on update 47."]},
 4:{n6:["Situationships don't last long either.","By day three, everyone asks this."],e3:["So what are we?"]},
 5:{n7:["There's no going easy at family game night.","The loser yells, \\"One more round!\\"","So Grandma and her grandson are on rematch #14."]},
 6:{n8:["Even on vacation, they can't rest for ten minutes.","The moment one person opens a laptop,","the beach becomes a coworking space."]},
 7:{f2:["I've been feeling so down lately…"],e4:["So the bottom line is…"],n9:["But when it's their person,","listening all the way through comes before conclusions.","And the next morning,","they show up with a solution."],e5:["Bottom line? You've got this."]}
};'''
top = re.sub(r'const CAPS=\{.*?\n\};', lambda m: CAPS, top, flags=re.S)
src['top.js'] = top
R = {  # 파일: [(old,new)]  — 모두 한 번 이상 맞아야 함
'head.html': [
 ("font-family:'Noto Sans CJK KR',sans-serif", "font-family:'Inter',sans-serif"),
 ("const FONT='\"Noto Sans CJK KR\"';", "const FONT='\"Inter\"';"),
 ("font-size:62px;line-height:1.32;letter-spacing:-1px;word-break:keep-all", "font-size:56px;line-height:1.32;letter-spacing:0;word-spacing:6px;word-break:normal"),
 ("font-size:130px;letter-spacing:-3px}", "font-size:98px;letter-spacing:-2px}"),
 ("font-size:190px;letter-spacing:-6px", "font-size:176px;letter-spacing:-4px"),
],
's0.js': [
 ("[['아메리카노','4,500'],['결론 라떼','5,000'],['요점만 에이드','5,500'],['한 줄 요약 케이크','6,000']]", "[['Americano','$4.50'],['Bottom-Line Latte','$5.00'],['Key Points Fizz','$5.50'],['TL;DR Cake','$6.00']]"),
 ("bW('어제 팀장님이…',{fs:52,size:0.0033})", "bW('My boss yesterday…',{fs:52,size:0.0023})"),
 ("bT('그래서 결론이 뭐야?',{fs:52,size:0.0033})", "bT(\"So what's the bottom line?\",{fs:52,size:0.0019})"),
 ("bW('…퇴사 고민 중.',{fs:52,size:0.0033,bg:'#eef0f4'})", "bW('…thinking of quitting.',{fs:52,size:0.0023,bg:'#eef0f4'})"),
 ('<div class="tag">#019</div>', '<div class="tag" style="display:none"></div>'),
 ('온 세상이</div>', 'What if everyone</div>'),
 ('ENTJ라면?</div>', 'was ENTJ?</div>'),
 ("`평균 수다 시간 4초 · 회전율 ${t<LV?100:rot}%`", "`Chat: 4 sec · Turnover ${t<LV?100:rot}%`"),
],
's1.js': [
 ("['세탁소','편의점','부동산','미용실','치킨','문구점','약국','분식','꽃집']", "['Laundry','Deli','Realty','Salon','Chicken','Print','Pharmacy','Diner','Florist']"),
 ("'붕어빵 3개 2,000원'", "'3 for $5'"),
 ("bT('사장님, 이거 프랜차이즈 하시죠.',{fs:52,size:0.0026})", "bT('Sir, you should franchise this.',{fs:52,size:0.0017})"),
 ("`붕어빵 ${n}호점`", "`Pastry #${n}`"),
 ("'ENTJ 붕어빵 본점'", "'ENTJ PASTRY HQ'"),
 ("chip('PM 6:30 · 골목 붕어빵 노점')", "chip('PM 6:30 · Street pastry cart')"),
 ("`받은 명함 ${Math.max(1,n)}장`", "`Business cards: ${Math.max(1,n)}`"),
 ("'한 달 뒤'", "'1 month later'"),
 ("`붕어빵 1개 → 가맹점 ${", "`1 pastry → ${"),
 ("+0.3)))}호`", "+0.3)))} franchises`"),
 ("b.position.set(x,2.12,z);A.add(b);return {p,card,b,x,z}", "b.position.set(x,i>=2?-50:2.12,z);A.add(b);return {p,card,b,x,z}"),
],
's3.js': [
 ("'메 뉴'", "'MENU'"),
 ("[[`김치찌개 v${v}`,'8,000'],['된장찌개','8,000'],['제육볶음','9,000'],['공깃밥','1,000']]", "[[`Chili v${v}`,'$8'],['Mac & Cheese','$8'],['Burger','$9'],['Fries','$3']]"),
 ("'착한가게'", "'LOCAL FAVE'"),
 ("bT('맛있네요. 근데…',{fs:58,size:0.0032})", "bT('Delicious. But…',{fs:58,size:0.0022})"),
 ("bW('근데…',{fs:58,size:0.0028})", "bW('But…',{fs:58,size:0.0028})"),
 ("'메모 완료.'", "'Noted.'"),
 ("chip('PM 12:30 · 동네 김치찌개집')", "chip('PM 12:30 · Neighborhood diner')"),
 ("김치찌개 v47 패치노트<small>업데이트 완료</small>", "Chili v47 Patch Notes<small>Update complete</small>"),
 ("소금 -0.5g", "Salt -0.5g"), ("두부 +1조각", "Beans +1 scoop"), ("국물 온도 +2℃", "Broth temp +2°F"), ("김치 숙성 +3일", "Spices aged +3 days"),
 ("손님 의견", "Feedback"),
 ("'칭찬 1줄 · 개선 의견 3줄'", "'1 compliment · 3 suggestions'"),
 ("`김치찌개 v${VERS[", "`Chili v${VERS["),
],
's4.js': [
 ("bT('우리 무슨 사이야?',{fs:58,size:bi?0.005:0.0034})", "bT('So what are we?',{fs:58,size:bi?0.0026:0.0024})"),
 ("bW('사귀자.',{fs:62,size:bi?0.005:0.0034})", "bW(\"Let's date.\",{fs:62,size:bi?0.0035:0.0026})"),
 ("chip('썸 1일째')", "chip('Situationship · Day 1')"),
 ("'썸 기간 평균 3일 · 애매한 사이 0명'", "'Avg situationship: 3 days · Undefined couples: 0'"),
 ("`썸 ${day+1}일째`", "`Situationship · Day ${day+1}`"),
 ("q1.position.set(bx-0.5,2.1,bz)", "q1.position.set(bx-0.5,bi&&bx!==0?-50:2.1,bz)"),
 ("q2.position.set(bx+0.55,2.05,bz)", "q2.position.set(bx+0.55,bi&&bx!==0?-50:2.05,bz)"),
],
's5.js': [
 ("'전적표'", "'SCORE'"), ("'할머니'", "'Grandma'"), ("'손주'", "'Kid'"), ("`${n}판째`", "`Game ${n}`"),
 ("'설날'", "'DEC'"), ("txt(x,'1',w/2,h*0.62,h*0.42,'#e23b4a')", "txt(x,'25',w/2,h*0.62,h*0.4,'#e23b4a')"),
 ("chip('설날 · PM 2:00')", "chip('Holiday · PM 2:00')"),
 ("'설날 · PM 2:00'", "'Holiday · PM 2:00'"),
 ("`봐주기 0판 · 설욕전 ${n}판째`", "`Mercy: 0 · Rematch #${n}`"),
 ("bT('한 판 더.',{fs:64,size:0.0038})", "bT('One more.',{fs:64,size:0.0034})"),
 ("bW('모!',{fs:70,size:0.0038})", "bW('Yes!',{fs:70,size:0.0038})"),
],
's6.js': [
 ("'공유오피스 · 해변점'", "'COWORKING · BEACH'"),
 ("['메일 3통만…','회의 잠깐만','엑셀 하나만…']", "['3 emails…','Quick sync','One sheet…']"),
 ("const b=bW(s,{fs:54,size:0.003});b.position.set(SP[i][0]+0.1", "const b=bW(s,{fs:54,size:0.0023});b.position.set(SP[i][0]+0.1"),
 ("b.position.set(SP[i][0]+0.5,1.25,SP[i][1])", "b.position.set(SP[i][0]+(i===2?0.0:0.5),1.25,SP[i][1])"),
 ("chip('휴가 1일차 · AM 10:00')", "chip('Vacation day 1 · AM 10:00')"),
 ("'휴가 2일차 · 해변 와이파이 접속 3,000명'", "'Day 2 · Beach Wi-Fi users: 3,000'"),
 ("'휴가 1일차 · 휴식 10분째'", "'Vacation day 1 · Rest: 10 min'"),
],
's7.js': [
 ("'채용 공고 검색'", "'Job Search'"), ("`추천 회사 ${i+1}`", "`Match #${i+1}`"),
 ("bT('그래서 결론이…',{fs:58,size:0.0032})", "bT('So the bottom line is…',{fs:58,size:0.0022})"),
 ("bW('응. 응. 계속 말해.',{fs:52,size:0.0028})", "bW('Mm-hm. Keep going.',{fs:52,size:0.0024})"),
 ("bW('(전화) 나 요즘 너무 힘들어…',{fs:52,size:0.0028,bg:'#e8f0ff'})", "bW(\"(Call) I've been so down…\",{fs:52,size:0.0024,bg:'#e8f0ff'})"),
 ("bW('…고마워',{fs:56,size:0.003})", "bW('…thank you',{fs:56,size:0.003})"),
 ("bT('그래서 결론은, 넌 잘될 거야.',{fs:54,size:0.0027})", "bT(\"Bottom line? You've got this.\",{fs:54,size:0.0021})"),
 ("다시 시작 키트<small>밤새 준비함</small>", "Fresh Start Kit<small>Made overnight</small>"),
 ("추천 회사 5곳<span class=\"r\">조사 완료</span>", "Matched companies: 5<span class=\"r\">Researched</span>"),
 ("이력서 첨삭<span class=\"r\">빨간펜 47개</span>", "Resume edits<span class=\"r\">47 red marks</span>"),
 ("면접 예상 질문 30개<span class=\"r\">답변 포함</span>", "Mock interview Qs: 30<span class=\"r\">With answers</span>"),
 ("응원 포스트잇 1장<span class=\"r\">\"넌 잘될 거야\"</span>", "Sticky note: 1<span class=\"r\">\"You've got this\"</span>"),
 ("chip('PM 11:00 · 친구한테 온 전화')", "chip('PM 11:00 · Call from a friend')"),
 ("`통화 ${1+Math.floor(k*6)}시간째`", "`Call: hour ${1+Math.floor(k*6)}`"),
 ("'AM 5:00 · 추천 회사 찾는 중'", "'AM 5:00 · Finding matches'"),
 ("'밤새 찾아본 회사 5곳 · 잔 시간 0시간'", "'5 matches found · Slept: 0 hrs'"),
],
}
out = {}
for f, s in src.items():
    for old, new in R.get(f, []):
        assert old in s, (f, old)
        s = s.replace(old, new)
    s = s.replace('word-break:keep-all', 'word-break:normal')
    out[f] = s
# s8: 엔딩 문구 줄 통째로 교체
s8 = out['s8.js']
s8 = re.sub(r"  ui\.innerHTML=`<div class=\"end1 out\".*?`;\n",
 lambda m: "  ui.innerHTML=`<div class=\"end1 out\" style=\"font-size:92px\">What are the<br><span style=\"color:${C_T}\">ENTJ</span>s around<br>you like?</div><div class=\"end2 out\" style=\"top:900px\">Tag your ENTJ friend!</div><div class=\"end3 out\" style=\"top:1530px\">Which type is next? Tell us in the comments</div>`;\n", s8, count=1, flags=re.S)
assert 'What are the' in s8
assert "LS(8,'n10',2.6)" in s8
s8 = s8.replace("LS(8,'n10',2.6)", "LS(8,'n10',1.7)")
out['s8.js'] = s8
order = ['head.html', 'timing.js', 'top.js', 'common.js', 's_common.js', 's0.js', 's1.js', 's3.js', 's4.js', 's5.js', 's6.js', 's7.js', 's8.js', 'tail.js']
parts = []
for f in order:
    parts.append(open(f, encoding='utf-8').read() if f == 'timing.js' else out.get(f, src.get(f)))
open('index.html', 'w', encoding='utf-8').write('\n'.join(parts))
# 남은 한글(주석 제외) 점검
html = open('index.html', encoding='utf-8').read()
bad = [l.strip()[:120] for l in html.split('\n') if re.search('[가-힣]', re.sub(r'//.*$', '', l))]
print('한글 남은 줄', len(bad)); [print(' ', b) for b in bad[:20]]
print('Noto' in html)
