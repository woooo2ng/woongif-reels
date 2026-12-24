# ENFP x INTJ couple: on-screen text KO -> EN (woong.if.en). Run once on the Korean originals.
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
sub('head.html', [("font-family:'Noto Sans CJK KR'", "font-family:'Inter','Noto Sans CJK KR'"), ("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Inter\",\"Noto Sans CJK KR\"'")])
sub('base.js', [
 ('<div class="tag">궁합편</div>', '<div class="tag">WHAT IF</div>'),
 ('top:500px;color:#fff">커플이라면?</div>', 'top:510px;color:#fff">were a couple?</div>'),
 ('style="font-size:150px;top:500px;color:#fff"', 'style="font-size:112px;top:510px;color:#fff"'),
])
sub('helpers.js', [("fillText('붕어빵'", "fillText('Bun'")])
sub('chars.js', [("text='투명인간 모드'", "text='INVISIBLE MODE'"), ("fillText('핫팩'", "fillText('HEAT'")])
sub('scenes.js', [
 ("fillText('젤리'", "fillText('JELLY'"),
 ("[['아메리카노','4.5'],['카페라떼','5.0'],['딸기 케이크','6.5'],['몽글 크로플','5.5']]", "[['Americano','4.5'],['Latte','5.0'],['Berry cake','6.5'],['Croffle','5.5']]"),
 ("['저 MBTI 뭐 같아요?!','여기 케이크 미쳤다!!','저 어제 꿈에서요!!','ㅋㅋㅋㅋㅋㅋ','고양이 좋아해요?!']", "['What is your MBTI?!','This cake is insane!!','Last night in my dream!!','hahahaha','Do you like cats?!']"),
 ("'카페 몽글'", "'CAFE COZY'"),
 ("fillText('오늘의',w/2,40);c.fillText('케이크',w/2,66)", "fillText('TODAY',w/2,40);c.fillText('CAKE',w/2,66)"),
 ("fillText('딸기 ♥',w/2,100)", "fillText('Berry ♥',w/2,100)"),
 ("bE('춥지~? 이거 깔고 있어'", "bE('Cold, huh~? Sit on this'"),
 ("bW('(…애프터 가능)'", "bW('(…second date approved)'"),
 ("INTJ 속마음 채점표", "INTJ secret scorecard"), ("<span>말 너무 많음</span>", "<span>Talks too much</span>"), ("<span>웃음소리 큼</span>", "<span>Laughs too loud</span>"),
 ("<span>케이크 사진 12장</span>", "<span>12 cake photos</span>"), ("<span>길고양이 핫팩</span>", "<span>Heat pack for cat</span>"), (">총점<", ">Total<"),
 ("chip('첫인상 25점 · 최종 125점'", "chip('First impression 25 · Final 125'"),
 ("bW('나 오늘 혼자 있고 싶어.'", "bW('I want to be alone today.'"),
 ("bE('알았어! 그럼 나 투명인간 할게!'", "bE('Okay! I will go invisible!'"),
 ("cloudSprite('(…심심해)'", "cloudSprite('(…bored)'"),
 ("bE('근데 저녁 뭐 먹었어?!!'", "bE('What did you eat for dinner?!!'"),
 ("chip('투명인간 유지 시간 4분 12초'", "chip('Invisible for 4 min 12 sec'"),
 ("fillText('3개월 회원권'", "fillText('3-MONTH PASS'"),
 ("['나 이제 기타리스트야!!','크로스핏 회원권 끊었다!!','제빵사 될 거야!!']", "['I am a guitarist now!!','Joined a CrossFit gym!!','I will be a baker!!']"),
 ("[['기타 3일','#888'],['크로스핏 2일','#888'],['베이킹 4일','#888']]", "[['Guitar 3 days','#888'],['CrossFit 2 days','#888'],['Baking 4 days','#888']]"),
 ("▦ 남자친구 취미 생존 기간.xlsx", "▦ Boyfriend hobby survival.xlsx"),
 ("<td>항목</td><td>지속 기간</td>", "<td>Hobby</td><td>Lasted</td>"),
 ("<td>기타</td><td>3일</td>", "<td>Guitar</td><td>3 days</td>"), ("<td>크로스핏</td><td>2일</td>", "<td>CrossFit</td><td>2 days</td>"),
 ("<td>베이킹</td><td>4일</td>", "<td>Baking</td><td>4 days</td>"), ("<td>평균</td><td>3일</td>", "<td>Average</td><td>3 days</td>"),
 ("chip('취미 평균 3일 · 연애 500일째'", "chip('Hobby avg: 3 days · Dating: day 500'"),
 ("s1='INTJ (나)',s2t='진행 중 · 500일째'", "s1='INTJ (me)',s2t='ongoing · day 500'"),
 ("['카톡 상태메시지',", "['Status message',"), ("['프사 변경',", "['Profile pic',"), (">흑백</div>", ">B&amp;W</div>"),
 ("['스토리',", "['Story',"), ("♪ 슬픈 노래</div>", "♪ Sad song</div>"), ("['친구한테 카톡',", "['Text to a friend',"), (">ㅎㅎ 괜찮아</div>", ">haha it is fine</div>"),
 ("[[110,110,'상태 …'],[600,110,'프사 흑백'],[110,380,'슬픈 노래'],[600,380,'ㅎㅎ 괜찮아']]", "[[110,110,'Status …'],[600,110,'B&W pic'],[110,380,'Sad song'],[600,380,'haha fine']]"),
 ("fillText('결론',0,-24)", "fillText('Conclusion',0,-24)"), ("fillText('어제 데이트 끝에',0,12)", "fillText('Yesterday I was',0,12)"), ("fillText('내가 폰 봄',0,46)", "fillText('on my phone',0,46)"),
 ("bW('어제 폰 봐서 미안.'", "bW('Sorry about the phone.'"), ("bE('…탐정이야?!'", "bE('…Are you a detective?!'"),
 ("chip('서운함 표현: SNS 전체 · 원인 파악 10분'", "chip('Hurt: all social media · Cause: 10 min'"),
 ("'24시 편의점'", "'24H STORE'"),
 ("bE('나 유튜버 할까?!'", "bE('Should I be a YouTuber?!'"), ("bW('예상 구독자 1명. 나.'", "bW('Expected subscribers: 1. Me.'"),
 ("['삼겹살','목살','항정살','소주','맥주','냉면']", "['RIBS','WINGS','FRIES','BEER','COLA','PIE']"),
 ("fillText('오늘도',w/2,70);c.fillText('한잔?',w/2,130)", "fillText('ANOTHER',w/2,70);c.fillText('ROUND?',w/2,130)"),
 ("'야 넌 맨날 말만 하잖아ㅋㅋ'", "'Dude, you are all talk, lol'"),
 ("bW('제 남자친구 팩폭은, 제가 합니다.'", "bW('Nobody roasts my boyfriend but me.'"),
 ("chip('ENFP 팩폭 권한: INTJ 단독 보유'", "chip('ENFP roasting rights: INTJ only'"),
 ("fillText('최종 결과 안내',12,23)", "fillText('Final result notice',12,23)"), ("fillText('최종 탈락',w/2,150)", "fillText('REJECTED',w/2,150)"), ("fillText('아쉽게도 이번에는…',w/2,195)", "fillText('Unfortunately, not this time…',w/2,195)"),
 ("fillText('플랜 '+s", "fillText('Plan '+s"),
 ("add(false,'자기 결과 나왔어?')", "add(false,'Did you get the results?')"), ("add(true,'괜찮아. 오늘은 혼자 있을래.')", "add(true,'I am fine. Alone tonight.')"),
 ("chip('투명인간 유지 시간 4분 → 4시간'", "chip('Invisible time: 4 min → 4 hours'"),
 ("labelSprite('∞ 점'", "labelSprite('∞ pts'"),
 ('여러분 주변의<br><span style="color:${C_E}">ENFP</span>×<span style="color:${C_W}">INTJ</span> 커플은<br>어떤가요?', 'Do you know any<br><span style="color:${C_E}">ENFP</span>×<span style="color:${C_W}">INTJ</span><br>couples?'),
 (">댓글에 태그해 주세요!<", ">Tag them in the comments!<"),
])
