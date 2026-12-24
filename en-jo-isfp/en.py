# [EN] jo-isfp on-screen text KO -> EN (run once on the Korean copy)
def sub(path, pairs):
    s=open(path,encoding='utf8').read()
    for a,b in pairs:
        assert s.count(a)>=1,(path,a[:60])
        s=s.replace(a,b)
    open(path,'w',encoding='utf8').write(s)
sub('head.html',[("font-family:'Noto Sans CJK KR',sans-serif","font-family:'Inter','Noto Sans CJK KR',sans-serif"),
 ("const FONT='\"Noto Sans CJK KR\"'","const FONT='\"Inter\",\"Noto Sans CJK KR\"'"),
 ("word-break:keep-all}","white-space:pre-line}")])
sub('top.js',[("font-family:'Noto Sans CJK KR'","font-family:'Inter'")])
sub('helpers.js',[
 ("ISFP × 조선시대편","ISFP × JOSEON"),
 ('<div class="title1 out">온 세상이</div>','<div class="title1 out" style="font-size:104px">What if everyone</div>'),
 ('>ISFP인데</div>','>was ISFP</div>'),
 ('>조선시대라면?</div>','>in Joseon Korea?</div>'),
])
sub('scenes.js',[
 ("chip('의욕 100%',230)","chip('Motivation 100%',230)"),
 ("chip('새벽 5:00',230)","chip('5:00 AM',230)"),
 ("`의욕 ${Math.round(100*(1-q))}%`","`Motivation ${Math.round(100*(1-q))}%`"),
 ("chip('출석률 100% · 기상률 0%',230)","chip('Attendance 100% · Awake 0%',230)"),
 ("chip('거절한 메뉴 0개',230)","chip('Dishes refused: 0',230)"),
 ("chip('거절한 메뉴 46개 · 결정: 국밥',230)","chip('Refused: 46 · Decision: Stew',230)"),
 ("`거절한 메뉴 ${","`Dishes refused: ${"),("}개`;chipPop(ch,t,E.m0)","}`;chipPop(ch,t,E.m0)"),
 ("약과'];const meals","약과'];const labels=['Stew','Cold noodles','Bibimbap','Bulgogi','Scallion pancake','Chicken soup','Dumplings','Glass noodles','Grilled fish','Rice cakes','Pumpkin porridge','Honey cookies'];const meals"),
 ("lab.textContent=names[mi]","lab.textContent=labels[mi]"),
 ("fillText('왕이 되실 분',w/2,170)","fillText('KING WANTED',w/2,170)"),
 ("fillText('새벽 5시',w/2,335)","fillText('WAKE UP',w/2,335)"),
 ("fillText('기상',w/2,500)","fillText('AT 5 AM',w/2,500)"),
 ("chip('3년 후',230)","chip('3 years later',230)"),
 ("chip('돌아간 반란군 46팀',230)","chip('Rebel armies turned back: 46',230)"),
 ("`돌아간 반란군 ${t>=E.chip+0.55?47:46}팀`","`Rebel armies turned back: ${t>=E.chip+0.55?47:46}`"),
 ("'다음 조선시대편은?'","'Which type is next?'"),("'팔로우하고 기다려 주세요'","'Tell us in the comments'"),
])
