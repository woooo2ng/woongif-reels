# ENFJ x ISFP couple: on-screen text KO -> EN (woong.if.en). Run once on the Korean originals.
import re
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
sub('head.html', [("font-family:'Noto Sans CJK KR'", "font-family:'Inter','Noto Sans CJK KR'"), ("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Inter\",\"Noto Sans CJK KR\"'")])
sub('base.js', [('<div class="tag">궁합편</div>', '<div class="tag">WHAT IF</div>'), ('color:#fff">커플이라면?</div>', 'color:#fff">were a couple?</div>'), ('style="font-size:150px;top:500px;color:#fff"', 'style="font-size:112px;top:510px;color:#fff"')])
sub('scenes.js', [
 ('"Noto Sans CJK KR"', '"Inter","Noto Sans CJK KR"'),
 ("x.fillText('붕어빵',w/2,h/2)", "x.fillText('TAIYAKI',w/2,h/2)"),
 ("'ISFP ♥ 100일'", "'ISFP ♥ DAY 100'"),
 ("'…다음엔 둘이서만 해 줘'", "'…Just us next time?'"),
 ("'박수 친 사람 23명 · 숨고 싶은 사람 1명'", "'Clapped: 23 · Wants to hide: 1'"),
 ("['오늘 머리 예쁘다','목소리 좋다','손 진짜 귀엽다','웃는 거 최고야']", "['Your hair looks great','Love your voice','Your hands are so cute','Best smile ever']"),
 ("'아 아니야~'", "'Oh, stop~'"),
 ("'겉으로: 아니야 · 속으로: 3시간 곱씹음'", "'Outside: \"stop\" · Inside: 3 hrs replay'"),
 ("'소품샵 · 오후의 정원'", "'Gift Shop · Afternoon Garden'"),
 ("'와 이거 사장님이 직접 만드신 거예요?'", "'Wow, did you make this?'"),
 ("'어머 네~! 어떻게 아셨어요?'", "'Oh yes~! How did you know?'"),
 ("'맞팔 ✔'", "'Followed ✔'"), ("'서비스 엽서 ♥'", "'Free postcard ♥'"),
 ("'ISFP 단골 3년 · 사장님과 대화 0번'", "'ISFP: 3 yrs a regular · 0 words'"),
 ("'ENFJ 5분 · 맞팔 + 서비스'", "'ENFJ: 5 min · follow + freebie'"),
 ("'오늘 점심 뭐 먹었어?'", "'What did you eat for lunch?'"), ("'웅ㅎㅎ'", "'yup hehe'"),
 ("'퇴근하면 산책 갈래?'", "'Walk after work?'"), ("'웅!'", "'yup!'"),
 ("'오늘 많이 바빴지?'", "'Busy day?'"), ("'웅…'", "'yup...'"),
 ("'오늘 하루 어땠어?'", "'How was your day?'"), ("add(0,'응.',true)", "add(0,'k.',true)"),
 ("ISFP 답장 해석 <span>ENFJ 메모</span>", "ISFP reply decoder <span>ENFJ notes</span>"),
 ("['웅ㅎㅎ','기분 좋음','#2a8a5a'],['웅!','신남','#2a8a5a'],['웅…','피곤함','#8a6a2a'],['응.','비상','#e2455a']", "['yup hehe','happy','#2a8a5a'],['yup!','excited','#2a8a5a'],['yup...','tired','#8a6a2a'],['k.','ALERT','#e2455a']"),
 ("width:240px;color:#333", "width:290px;color:#333"),
 (">비상!!</div>", ">ALERT!!</div>"),
 ("'따끈한 붕어빵'", "'Hot taiyaki'"), ("'헉… 헉…'", "'huff… huff…'"), ("'…어떻게 알았어?'", "'…How did you know?'"),
 ("'답장 1글자 · 도착까지 12분'", "'1-letter reply · 12 min away'"), ("'도착까지 '+Math.min(12,Math.floor(lt/0.11))+'분'", "'Arriving in '+Math.min(12,Math.floor(lt/0.11))+' min'"),
 ("'새 알림 없음'", "'No new notifications'"), ("'…다들 바쁜가?'", "'…Everyone must be busy?'"),
 ("'서프라이즈!'", "'SURPRISE!'"), ("'…좋아할 것 같아서.'", "'…Thought you would like it.'"),
 ("'ENFJ 생일 · 받은 연락 0개'", "'ENFJ birthday · messages: 0'"),
 ("'ISFP가 건 전화 1통'", "'Calls ISFP made: 1'"), ("'ISFP가 건 전화 '+Math.min(21,1+Math.floor((t-CNT)/0.045))+'통'", "'Calls ISFP made: '+Math.min(21,1+Math.floor((t-CNT)/0.045))"),
 ("'ISFP 인생 첫 파티 주최'", "'ISFP hosts first party ever'"),
 ('여러분 주변의<br><span style="color:${C_E}">ENFJ</span>×<span style="color:${C_W}">ISFP</span> 커플은<br>어떤가요?', 'Do you know any<br><span style="color:${C_E}">ENFJ</span>×<span style="color:${C_W}">ISFP</span><br>couples?'),
 ('>댓글에 태그해 주세요!<', '>Tag them in the comments!<'),
])
