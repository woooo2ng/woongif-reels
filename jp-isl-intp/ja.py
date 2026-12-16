def sub(fn, pairs):
    s=open(fn,encoding='utf-8').read()
    for a,b in pairs:
        assert a in s,(fn,a)
        s=s.replace(a,b)
    open(fn,'w',encoding='utf-8').write(s)
sub('scenes.js',[
 ('INTP × 무인도편','INTP × 無人島編'),('<div class="title1 out">온 세상이</div>','<div class="title1 out">もし世界中が</div>'),('<div class="title2 out">INTP인데</div>','<div class="title2 out">INTPで、</div>'),('무인도에 떨어진다면?</div>','無人島に流れ着いたら？</div>'),
 ('`침몰까지 <b>','`沈没まで <b>'),
 ("chip2('불 붙어 있던 시간 <b>4초</b> · 재현 실험 <b>6시간</b>')","chip2('燃えた時間 <b>4秒</b> · 再現実験 <b>6時間</b>')"),
 ("`불 피우는 법 <b>${n}가지</b> · 불 <b>0개</b>`:`불 <b>1개</b> · 붙은 이유 <b>모름</b>`","`火のおこし方 <b>${n}</b>通り · 火 <b>0</b>個`:`火 <b>1</b>個 · ついた理由 <b>不明</b>`"),
 ("'천재다!!'","'天才だ！！'"),("'필즈상!!'","'フィールズ賞！！'"),("'누구예요?!'","'誰が解いたの！？'"),
 ('● SAT-7 위성 사진','● SAT-7 衛星写真'),
 ('<b>속보</b>무인도 해변 위성 사진 공개','<b>速報</b>無人島の衛星写真を公開'),('"100년 미해결 난제 풀이 발견"','「100年来の難問、解法を発見」'),
 ("chip2('구조 신호 <b>0개</b> · 구조 성공')","chip2('救難信号 <b>0</b>件 · 救助 <b>成功</b>')"),
 ("makeBubble('물고기 847'","makeBubble('魚 847匹目'"),
 ("chip2('구조 대상 <b>6명</b> · 찾는 데 걸린 시간 <b>6시간</b>')","chip2('要救助者 <b>6人</b> · 見つけるまで <b>6時間</b>')"),
 ("'수색 <b>1시간</b>째'","'捜索 <b>1時間</b>目'"),("'수색 <b>3시간</b>째'","'捜索 <b>3時間</b>目'"),("'수색 <b>5시간</b>째'","'捜索 <b>5時間</b>目'"),("'수색 <b>6시간</b>째'","'捜索 <b>6時間</b>目'"),
 ("`물고기 ${cnt.toLocaleString()}마리째`","`魚 ${cnt.toLocaleString()}匹目`"),
 ("e1.textContent='다음 무인도편은?'","e1.innerHTML='次の無人島編、<br>どのタイプがいい？'"),("e2.textContent='팔로우하고 기다려 주세요'","e2.textContent='コメントで教えてね'"),
 ("chip2('회상')","chip2('回想')"),("chip2('실제 표류 <b>31일</b> · INTP 체감 <b>3일</b>')","chip2('実際の漂流 <b>31日</b> · INTPの体感 <b>3日</b>')"),("chip2('재현 실험 미완료 <b>1건</b>')","chip2('再現実験 未完了 <b>1件</b>')"),
 ('"Noto Sans CJK KR"','"Noto Sans CJK JP"'),
])
sub('head.html',[("'Noto Sans CJK KR'","'Noto Sans CJK JP'"),('"Noto Sans CJK KR"','"Noto Sans CJK JP"')])
sub('top.js',[("'Noto Sans CJK KR'","'Noto Sans CJK JP'"),
 ('top:640px;text-align:center;font-size:104px;letter-spacing:-4px;white-space:nowrap','top:640px;text-align:center;font-size:84px;letter-spacing:-2px;white-space:nowrap'),
 ('top:640px;text-align:center;font-size:118px;line-height:1.25;letter-spacing:-3px','top:600px;text-align:center;font-size:100px;line-height:1.25;letter-spacing:-2px'),
 ('top:820px;text-align:center;font-size:62px','top:900px;text-align:center;font-size:62px')])
