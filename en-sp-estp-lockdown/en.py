# ESTP lockdown: on-screen text KO -> EN (woong.if.en). Run once on the Korean originals.
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
F_OLD = '"Noto Sans CJK KR"'; F_NEW = '"Inter","Noto Sans CJK KR"'
sub('head.html', [("font-family:'Noto Sans CJK KR'", "font-family:'Inter','Noto Sans CJK KR'"), ("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Inter\",\"Noto Sans CJK KR\"'")])
sub('estp.js', [(F_OLD, F_NEW),
 ('<div class="tag">ESTP × 외출 금지령</div><div class="title1 out">온 세상이</div><div class="title2 out">ESTP인데</div><div class="title3 out">외출 금지령이 떨어진다면?</div>',
  '<div class="tag">ESTP × LOCKDOWN</div><div class="title1 out">What if everyone</div><div class="title2 out">was ESTP</div><div class="title3 out">and a lockdown hit?</div>'),
 ("fillText('속보',30,h-55)", "fillText('LIVE',30,h-55)"), ("fillText('7일간 외출 금지',195,h-55)", "fillText('7-DAY LOCKDOWN',195,h-55)"),
 ("fillText('외출 금지',w/2,130)", "fillText('LOCKDOWN',w/2,130)"), ("fillText('역대급 한파 -20℃',w/2,235)", "fillText('COLD SNAP -4°F',w/2,235)")])
sub('scenes.js', [(F_OLD, F_NEW),
 ("fillText('한파 긴급 브리핑',px,560)", "fillText('COLD ALERT',px,560)"), ("fillText('브리핑',w/2,h*0.42)", "fillText('GOV',w/2,h*0.42)"),
 ('<div class="k">속보</div><div class="v">역대급 한파 · 7일간 전 국민 외출 금지</div>', '<div class="k">NEWS</div><div class="v">Record cold · 7-day lockdown</div>'),
 ("chip('외출 금지 0분째')", "chip('LOCKDOWN · 0 MIN')"),
 ("['h2','야!!!','#fff'],['b1','뭐!!!','#ffd84d'],['h3','내기!!!','#fff'],['b2','콜!!!','#ffd84d']", "['h2','HEY!!!','#fff'],['b1','WHAT!!!','#ffd84d'],['h3','BET!!!','#fff'],['b2','DEAL!!!','#ffd84d']"),
 ("['와아아!!','야아아!!','으아아!!','콜!!!']", "['WOOO!!','HEYYY!!','AAAH!!','DEAL!!!']"),
 ("chip('참은 시간 0:00')", "chip('HELD IN: 0:00')"), ("chip('바깥 기온 -20℃')", "chip('OUTSIDE: -4°F')"),
 ("'단지 소음 측정 <b>120dB</b>'", "'Noise level <b>120 dB</b>'"),
 ("`참은 시간 ${Math.floor(s/60)}", "`HELD IN: ${Math.floor(s/60)}"), ("'참은 시간 <b>3:00</b>'", "'HELD IN: <b>3:00</b>'"),
 ("['13층','11층','9층','7층','5층','3층','1층']", "['13F','11F','9F','7F','5F','3F','1F']"),
 ("['14층','13층','12층','11층','10층','9층','8층']", "['14F','13F','12F','11F','10F','9F','8F']"),
 ("labelSprite('비상구'", "labelSprite('EXIT'"), ("textContent='계단'", "textContent='STAIRS'"), ("textContent='엘리베이터'", "textContent='ELEVATOR'"),
 ("'오늘 배송 지연 <b>400건</b>'", "'Deliveries delayed today <b>400</b>'"), ("chip('1층 동시 도착')", "chip('Dead heat in the lobby')"),
 ("labelSprite('경비실'", "labelSprite('GUARD'"), ("fillText('경비실',720,478)", "fillText('GUARD',720,478)"), ("fillText(s+'동',a+70,b+105)", "fillText(s,a+70,b+105)"),
 ("'외출 금지 2일째 · 운동량 <b>평소의 3배</b>'", "'Lockdown day 2 · Exercise <b>3x normal</b>'"),
 ("'103동 · 화분 <b>3개</b>'", "'Bldg 103 · pots <b>3</b>'"), ("`104동 · 철봉 <b>${n}개</b>`", "`Bldg 104 · pull-ups <b>${n}</b>`"),
 ("chip('외출 금지 4일째 · PM 11:40')", "chip('Lockdown day 4 · 11:40 PM')"), ("'탈출 시간 <b>1초</b>'", "'Escape time <b>1 sec</b>'"),
 ("burst('쉿'", "burst('SHH'"), ("'금지령 기간 7일 · 지킨 사람 <b>0명</b>'", "'Lockdown 7 days · Obeyed <b>0</b>'"),
 ('>다음 상황편은?<', '>What’s next?<'), ('>팔로우하고 기다려 주세요<', '>Follow and stay tuned<'),
 ("['야!!!','콜!!!'].map", "['HEY!!!','DEAL!!!'].map")])
sub('top.js', [(".title3{position:absolute;left:0;right:0;top:650px;text-align:center;font-size:96px", ".title3{position:absolute;left:0;right:0;top:650px;text-align:center;font-size:88px"),
 ("font-weight:900;font-size:50px;padding:0 26px;display:flex;align-items:center;white-space:nowrap;letter-spacing:-1px}", "font-weight:900;font-size:42px;padding:0 26px;display:flex;align-items:center;white-space:nowrap;letter-spacing:-1px}")])
