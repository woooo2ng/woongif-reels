def sub(fn, pairs):
    s=open(fn,encoding='utf-8').read()
    for a,b in pairs:
        assert a in s,(fn,a)
        s=s.replace(a,b)
    open(fn,'w',encoding='utf-8').write(s)
sub('scenes.js',[
 ('INTP × 무인도편','INTP × Island'),('<div class="title1 out">온 세상이</div>','<div class="title1 out">What if everyone</div>'),('<div class="title2 out">INTP인데</div>','<div class="title2 out">was INTP…</div>'),('무인도에 떨어진다면?</div>','stranded on an island?</div>'),
 ('`침몰까지 <b>','`Sinking in <b>'),
 ("chip2('불 붙어 있던 시간 <b>4초</b> · 재현 실험 <b>6시간</b>')","chip2('Fire <b>4 sec</b> · Study <b>6 hrs</b>')"),
 ("`불 피우는 법 <b>${n}가지</b> · 불 <b>0개</b>`:`불 <b>1개</b> · 붙은 이유 <b>모름</b>`","`Fire-starting methods <b>${n}</b> · Fires <b>0</b>`:`Fires <b>1</b> · Why it worked <b>unknown</b>`"),
 ("'천재다!!'","'Genius!!'"),("'필즈상!!'","'Fields Medal!!'"),("'누구예요?!'","'Who?!'"),("'Fields Medal!!',{y:2.2","'Fields Medal!!',{y:2.95"),
 ('● SAT-7 위성 사진','● SAT-7 satellite photo'),
 ('<b>속보</b>무인도 해변 위성 사진 공개','<b>BREAKING</b>Beach satellite photo'),('"100년 미해결 난제 풀이 발견"','"100-year problem solved"'),
 ("chip2('구조 신호 <b>0개</b> · 구조 성공')","chip2('Signals <b>0</b> · Rescue <b>success</b>')"),
 ("makeBubble('물고기 847'","makeBubble('Fish #847'"),
 ("chip2('구조 대상 <b>6명</b> · 찾는 데 걸린 시간 <b>6시간</b>')","chip2('Survivors <b>6</b> · Search <b>6 hrs</b>')"),
 ("'수색 <b>1시간</b>째'","'Search time <b>1 hr</b>'"),("'수색 <b>3시간</b>째'","'Search time <b>3 hrs</b>'"),("'수색 <b>5시간</b>째'","'Search time <b>5 hrs</b>'"),("'수색 <b>6시간</b>째'","'Search time <b>6 hrs</b>'"),
 ("`물고기 ${cnt.toLocaleString()}마리째`","`Fish #${cnt.toLocaleString()}`"),
 ("e1.textContent='다음 무인도편은?'","e1.textContent='Which type is next?'"),("e2.textContent='팔로우하고 기다려 주세요'","e2.textContent='Tell us in the comments'"),
 ("chip2('회상')","chip2('Flashback')"),("chip2('실제 표류 <b>31일</b> · INTP 체감 <b>3일</b>')","chip2('Real <b>31 days</b> · INTP felt <b>3 days</b>')"),("chip2('재현 실험 미완료 <b>1건</b>')","chip2('Unsolved mysteries <b>1</b>')"),
])
sub('head.html',[("font-family:'Noto Sans CJK KR',sans-serif","font-family:'Inter',sans-serif"),('const FONT=\'"Noto Sans CJK KR"\'','const FONT=\'"Inter"\''),
 ('font-size:62px;line-height:1.32;letter-spacing:-1px;word-break:keep-all','font-size:56px;line-height:1.3;letter-spacing:-0.5px;word-wrap:break-word;text-wrap:balance')])
sub('top.js',[("'Noto Sans CJK KR'","'Inter'"),
 ('.hl{position:absolute;left:0;right:0;bottom:24px;background:#fff;color:#1b1b22;font-weight:900;font-size:44px;padding:14px 30px;line-height:1.2}','.hl{position:absolute;left:0;right:0;bottom:24px;background:#fff;color:#1b1b22;font-weight:900;font-size:40px;padding:14px 30px;line-height:1.2;white-space:nowrap}'),
 ('top:640px;text-align:center;font-size:118px;line-height:1.25;letter-spacing:-3px','top:640px;text-align:center;font-size:96px;line-height:1.25;letter-spacing:-2px;white-space:nowrap'),
 ('.tag{top:250px}','.tag{top:250px;white-space:nowrap}'),
 ('.title1{top:320px;font-size:118px}','.title1{top:320px;font-size:112px;letter-spacing:-2px}'),
 ('.title2{top:450px;font-size:156px;letter-spacing:-4px;color:#c9a8ff}','.title2{top:450px;font-size:170px;letter-spacing:-4px;color:#c9a8ff;white-space:nowrap}'),
 ('top:640px;text-align:center;font-size:104px;letter-spacing:-4px;white-space:nowrap','top:660px;text-align:center;font-size:84px;letter-spacing:-2px;white-space:nowrap')])
