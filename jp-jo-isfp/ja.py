def sub(path, pairs):
    s=open(path,encoding='utf8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',path,repr(a[:60])); continue
        s=s.replace(a,b)
    open(path,'w',encoding='utf8').write(s)
sub('head.html',[("'Noto Sans CJK KR'","'Noto Sans CJK JP'"),('"Noto Sans CJK KR"','"Noto Sans CJK JP"')])
sub('helpers.js',[
 ("ISFP × 조선시대편","ISFP × 朝鮮王朝編"),
 ('<div class="title1 out">온 세상이</div>','<div class="title1 out">もし世界中が</div>'),
 ('>ISFP인데</div>','>ISFPで、</div>'),
 ('>조선시대라면?</div>','>朝鮮王朝だったら？</div>'),
])
sub('scenes.js',[
 ("chip('의욕 100%',230)","chip('やる気 100%',230)"),
 ("chip('새벽 5:00',230)","chip('朝5:00',230)"),
 ("`의욕 ${Math.round(100*(1-q))}%`","`やる気 ${Math.round(100*(1-q))}%`"),
 ("chip('출석률 100% · 기상률 0%',230)","chip('出席率 100% · 起床率 0%',230)"),
 ("chip('거절한 메뉴 0개',230)","chip('断った料理 0品',230)"),
 ("chip('거절한 메뉴 46개 · 결정: 국밥',230)","chip('断った料理 46品 · 決定: クッパ',230)"),
 ("`거절한 메뉴 ${","`断った料理 ${"),("}개`;chipPop(ch,t,E.m0)","}品`;chipPop(ch,t,E.m0)"),
 ("약과'];const meals","약과'];const labels=['クッパ','冷麺','ビビンバ','プルコギ','チヂミ','サムゲタン','マンドゥ','チャプチェ','焼き魚','トック','かぼちゃ粥','薬菓'];const meals"),
 ("lab.textContent=names[mi]","lab.textContent=labels[mi]"),
 ("fillText('왕이 되실 분',w/2,170)","fillText('王様募集',w/2,170)"),
 ("fillText('새벽 5시',w/2,335)","fillText('朝5時',w/2,335)"),
 ("fillText('기상',w/2,500)","fillText('起床',w/2,500)"),
 ("chip('3년 후',230)","chip('3年後',230)"),
 ("chip('돌아간 반란군 46팀',230)","chip('引き返した反乱軍 46組',230)"),
 ("`돌아간 반란군 ${t>=E.chip+0.55?47:46}팀`","`引き返した反乱軍 ${t>=E.chip+0.55?47:46}組`"),
 ("'다음 조선시대편은?'","'次の朝鮮王朝編は？'"),("'팔로우하고 기다려 주세요'","'コメントで教えてね'"),
])
