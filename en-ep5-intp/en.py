# 한국판 ep5-intp index.html → 영어판. 원본(../ep5-intp/index.html)에서 매번 새로 만든다.
import re
s = open('../ep5-intp/index.html', encoding='utf-8').read()
R = [
# 글꼴
("font-family:'Noto Sans CJK KR',sans-serif", "font-family:'Inter',sans-serif"),
("const FONT='\"Noto Sans CJK KR\"';", "const FONT='\"Inter\"';"),
("word-break:keep-all", "word-break:normal"),
# 자막
('0:["온 세상이 INTP라면?"]', '0:["What if everyone was INTP?"]'),
('1:["일단 밤에 자는 사람이 없어요.","궁금한 게 생기면 새벽 세 시까지 찾아보거든요."]', '1:["First of all, nobody sleeps.","If something makes them curious,\\nthey\'re researching it until 3 AM."]'),
('2:["주말엔 하루 종일 누워 있는데,","머릿속은 제일 바빠요."]', '2:["On weekends, they lie in bed all day.","But their brain has never been busier."]'),
('3:["무엇이든지 한번 꽂히면,","그것만 끝까지 파요."]', '3:["Once they get hooked on something,\\nthere\'s no stopping.","They dig all the way down."]'),
('4:["일상적인 대화엔 답장이 없는데,","우주나 철학적인 얘기엔 칼답이 와요."]', '4:["Everyday texts get left on read.","But ask about the universe,\\nand the reply is instant."]'),
('5:["라면 사러 갔다가,","라면이 왜 꼬불꼬불한지 토론하느라 세 시간이 걸려요."]', '5:["Went to buy ramen.","Spent three hours debating\\nwhy it\'s curly."]'),
('6:["이상형은 잘생기거나 예쁜 것도 좋지만,","유머 있고 특이한 사람이에요."]', '6:["Good looks are nice.","But their type is funny and weird."]'),
('7:["대신 아무리 이상한 질문을 해도,","이상하게 보는 사람이 없어요."]', '7:["Ask any weird question you want.","Nobody thinks you\'re weird."]'),
('8:["서로의 엉뚱한 생각을","제일 재밌어해 주는 세상이에요."]', '8:["Everyone has weird thoughts.","And everyone loves each other\'s."]'),
# S0
("['근데 왜요?','근데 왜요?','왜요?','그건 왜죠?','근데 왜요?','왜?']", "['But why?','But why?','Why?','Why?','But why?','Why tho?']"),
("makeBubble('질문 있나요?',{bg:'#ffffff',fg:'#333',fs:66,size:0.0030}", "makeBubble('Any questions?',{bg:'#ffffff',fg:'#333',fs:66,size:0.0021}"),
('<div class="tag">#005</div>', '<div class="tag" style="display:none"></div>'),
('온 세상이</div>', 'What if everyone</div>'),
('INTP라면?</div>', 'was INTP?</div>'),
("chip('강의 1분 · 진도 0%',760)", "chip('Class: 1 min · Progress 0%',760)"),
# S1
("makeBubble('오 이건 또 뭐야'", "makeBubble('Ooh, what\\'s this?'"),
("[['펭귄 무릎','펭귄도 무릎이 있다?','#bfe3ff'],['로마 수도관','2천 년 된 수도관','#ffd9b0'],['블랙홀','안에 들어가면?','#2b2b45'],['꿀벌의 춤','벌은 춤으로 말한다','#fff0a0'],['문어의 뇌','뇌가 9개?','#ffc8d8'],['양자 얽힘','멀리 있어도 연결','#d8ccff']]",
 "[['Penguin knees','Do penguins have knees?','#bfe3ff'],['Roman aqueduct','A 2,000-year-old pipe','#ffd9b0'],['Black holes','What\\'s inside?','#2b2b45'],['Bee dance','Bees talk by dancing','#fff0a0'],['Octopus brain','9 brains?','#ffc8d8'],['Quantum link','Connected from afar','#d8ccff']]"),
("cx.fillText('근데 '+PAGES[pi][0]+' 왜?',60,121)", "cx.fillText('wait, why '+PAGES[pi][0].toLowerCase()+'?',60,121)"),
("`AM ${hh}:${mm} · 탭 ${n}개`", "`AM ${hh}:${mm} · ${n} tabs`"),
# S2
("['공룡','피라미드','E=mc²','고양이는 왜 귀여움?','시간 여행','블랙홀','꿈은 왜 꿀까','문어 뇌 9개','평행 우주','하품은 왜 옮지?','개미 사회','로마 제국','우주 끝','상어 vs 고릴라','외계인 있음?','양자역학','왜 월요일은 싫지?','바나나는 베리?','심해어','빛보다 빠르면?','인생이란','뇌는 왜 뇌?']",
 "['Dinosaurs','Pyramids','E=mc²','Cats: why cute?','Time travel','Black holes','Why dream?','Octopus brains','Multiverse','Yawning?','Ant society','Rome','Space edge','Shark vs gorilla','Aliens?','Quantum','Mondays?','Banana = berry?','Deep sea','Warp speed?','Life?','Hot dog = sandwich?']"),
("`토요일 · 한 일 0 · 생각 ${thought.toLocaleString()}개`", "`Saturday · Done: 0 · Thoughts: ${thought.toLocaleString()}`"),
# S3
("['개미','양자역학','공룡','심해어','고대 이집트']", "['Ants','Quantum','Dinosaurs','Deep sea','Egypt']"),
("[['입문',-3.5],['중급',-7],['논문 읽는 중',-10.5],['현지인보다 잘 앎',-14]]", "[['Beginner',-3.5],['Intermediate',-7],['Papers',-10.5],['Local expert',-14]]"),
("makeBubble('이거다!'", "makeBubble('That\\'s it!'"),
("`파 내려간 깊이: ${m.toLocaleString()}km`:'파 내려간 깊이: 지구 핵 근처'", "`Rabbit hole depth: ${m.toLocaleString()}km`:'Rabbit hole depth: Earth\\'s core'"),
# S4
('>읽음</span>', '>Read</span>'),
('>민수</div>', '>Alex</div>'),
("‹ 민수", "‹ Alex"),
("ME('밥 먹었어?')", "ME('Did you eat?')"),
("'<div class=\"div\">3시간 뒤</div>'", "'<div class=\"div\">3 hours later</div>'"),
("ME('뭐해?')", "ME('what\\'s up?')"),
("'<div class=\"div\">다음 날</div>'", "'<div class=\"div\">Next day</div>'"),
("ME('주말에 뭐 함?')", "ME('plans this weekend?')"),
("ME('근데 우리 죽으면 어디 갈까?')", "ME('where do we go when we die?')"),
("YOU('ㅇㅇ 나도 그거 생각함')", "YOU('lol I think about that a lot')"),
("YOU('일단 의식이란 게 뭐냐면')", "YOU('ok so first, what is consciousness')"),
("YOU('그게 우주 끝이랑 연결됨')", "YOU('which connects to the edge of the universe')"),
("YOU('전화 ㄱ? 지금 바로')", "YOU('call? right now')"),
("chip('답장 대기 중… 1일째',190)", "chip('Waiting for a reply… 1 day',190)"),
("st.textContent='칼답!';st.style.cssText+='left:600px;top:930px;font-size:150px", "st.textContent='INSTANT!';st.style.cssText+='left:560px;top:960px;font-size:100px"),
("(t<1.3?'답장 대기 중… 3시간째':'답장 대기 중… 1일째'):'답장 속도 0.1초'", "(t<1.3?'Waiting for a reply… 3 hours':'Waiting for a reply… 1 day'):'Reply time: 0.1s'"),
# S5
("labelSprite('라면 코너'", "labelSprite('RAMEN AISLE'"),
("[['왜 꼬불꼬불?',0.3],['빨리 익으라고?',1.0],['아냐 부피 줄이려고',1.7],['실험해 보자',2.5],['논문 찾아봄',3.3]]", "[['Why curly?',0.3],['Cook faster?',1.0],['Saves space',1.7],['Test it',2.5],['Found a paper',3.3]]"),
("`라면 1개 사기 · ${hrs}시간째`", "`Buying 1 ramen · hour ${hrs}`"),
# S6
("`900 92px ${FONT}`;x.textAlign='center';x.fillText('이상형 월드컵'", "`900 66px ${FONT}`;x.textAlign='center';x.fillText('Dream Date Madness'"),
("fillText('결승',w/2,210)", "fillText('FINALS',w/2,210)"),
("textSprite('우승!'", "textSprite('WINNER!'"),
("makeBubble('잘생겼다…'", "makeBubble('So hot…'"),
("q.i%2?'나 저 사람 뽑음':'ㅋㅋㅋ 저 사람 뭐야'", "q.i%2?'Got my vote':'LOL who is that'"),
("chip('이상형 월드컵 · 결승')", "chip('Dream Date Madness · Finals')"),
# S7
("[['해',-0.75],['잎',-0.1],['?',0.6]]", "[['sun',-0.75],['leaf',-0.1],['?',0.6]]"),
("[['사람이 광합성하면?',0.3],['그럼 밥 안 먹어도 됨?',1.5],['초록색 되는 거임?',1.85],['겨울엔 어떡함?',2.25]]", "[['Human photosynthesis?',0.3],['No more eating?',1.5],['We\\'d turn green?',1.85],['But winter?',2.25]]"),
("chip('PM 11:30 · 포장마차')", "chip('PM 11:30 · Night market')"),
# S8
("'근데 별은 왜 반짝여?'", "'But why do stars twinkle?'"),
("'그거 재밌다!'", "'So interesting!'"),
("'나 그거 알아!'", "'I know this!'"),
("chip('AM 1:00 · 옥상')", "chip('AM 1:00 · Rooftop')"),
# S9
('여러분 주변의<br><span style="color:${PURPLE}">INTP</span>는 어떤가요?', 'What are the<br><span style="color:${PURPLE}">INTP</span>s around you like?'),
('궁금한 거 많은 INTP 친구를 태그해 주세요!', 'Tag your most curious INTP friend!'),
("font-size:56px}", "font-size:50px}"),
("text-align:center;font-size:62px;line-height:1.32;letter-spacing:-1px", "text-align:center;font-size:58px;line-height:1.32;letter-spacing:0"),
("font-size:130px;letter-spacing:-3px", "font-size:98px;letter-spacing:-1px"),
("font-size:190px;letter-spacing:-6px", "font-size:176px;letter-spacing:-3px"),
("font-size:110px;line-height:1.25;letter-spacing:-3px", "font-size:84px;line-height:1.25;letter-spacing:-1px"),
]
import json,os
R2=[
("0.0052+r()*0.001", "0.0038+r()*0.0008"),
("font-size:58px;line-height:1.32;letter-spacing:0;word-break:normal", "font-size:58px;line-height:1.32;letter-spacing:0;word-spacing:9px;word-break:normal"),
("font-size:98px;letter-spacing:-1px", "font-size:98px;letter-spacing:-1px;word-spacing:10px"),
("font-size:84px;line-height:1.25;letter-spacing:-1px", "font-size:84px;line-height:1.25;letter-spacing:-1px;word-spacing:10px"),
("left:560px;top:960px;font-size:100px", "left:400px;top:300px;font-size:100px"),
("textSprite('WINNER!',120,", "textSprite('WINNER!',84,"),
("[-1.6,-0.6,2.4,'I know this!'", "[-1.1,-0.6,2.4,'I know this!'"),
("win.position.set(1.7,3.45,-2.4)", "win.position.set(1.25,3.45,-2.4)"),
("{bg:'#ffe86b',fg:'#4a3a00',fs:60,size:0.0028}", "{bg:'#ffe86b',fg:'#4a3a00',fs:60,size:0.0021}"),
("b.position.y=2.05+(i%2)*0.35;p.add(b);ppl.push({p,b,t0:LINES", "b.position.y=2.05+[0,0.3,0.6,0.9,0.15][i];p.add(b);ppl.push({p,b,t0:LINES"),
]
if os.path.exists('capw.json'):
    R.append(("const CAPW={};",'const CAPW='+json.dumps(json.load(open('capw.json')))+';'))
for a, b in R:
    assert a in s, a[:60]
    s = s.replace(a, b)
for a,b in R2:
    if a in s: s=s.replace(a,b)
    else: print('R2 미적용:',a[:50])
open('index.html', 'w', encoding='utf-8').write(s)
left = [(i + 1, l.strip()[:120]) for i, l in enumerate(s.split('\n')) if re.search('[가-힣]', l) and not l.strip().startswith('//')]
print('한글 남은 줄:', len(left))
for x in left: print(x)
