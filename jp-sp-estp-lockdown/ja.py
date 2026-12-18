# ESTP 외출금지편: 영어판 화면 글씨 -> 일본어 (woong_if). 한 번만 실행.
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
FN = '"Inter","Noto Sans CJK KR"'; FJ = '"Noto Sans CJK JP"'
sub('head.html', [("font-family:'Inter','Noto Sans CJK KR'", "font-family:'Noto Sans CJK JP'"), ("const FONT='\"Inter\",\"Noto Sans CJK KR\"'", "const FONT='\"Noto Sans CJK JP\"'")])
sub('estp.js', [(FN, FJ),
 ('<div class="tag">ESTP × LOCKDOWN</div><div class="title1 out">What if everyone</div><div class="title2 out">was ESTP</div><div class="title3 out">and a lockdown hit?</div>',
  '<div class="tag">ESTP × 外出禁止令</div><div class="title1 out">もし世界中が</div><div class="title2 out">ESTPで、</div><div class="title3 out">外出禁止令が出たら？</div>'),
 ("fillText('LIVE',30,h-55)", "fillText('速報',30,h-55)"), ("fillText('7-DAY LOCKDOWN',195,h-55)", "fillText('7日間 外出禁止',160,h-55)"),
 ("fillText('LOCKDOWN',w/2,130)", "fillText('外出禁止',w/2,130)"), ("fillText('COLD SNAP -4°F',w/2,235)", "fillText('記録的寒波 -20℃',w/2,235)")])
sub('scenes.js', [(FN, FJ),
 ("fillText('COLD ALERT',px,560)", "fillText('寒波 緊急会見',px,560)"), ("fillText('GOV',w/2,h*0.42)", "fillText('会見',w/2,h*0.42)"),
 ('<div class="k">NEWS</div><div class="v">Record cold · 7-day lockdown</div>', '<div class="k">速報</div><div class="v">記録的寒波 · 7日間 外出禁止</div>'),
 ("chip('LOCKDOWN · 0 MIN')", "chip('外出禁止 0分目')"),
 ("['h2','HEY!!!','#fff'],['b1','WHAT!!!','#ffd84d'],['h3','BET!!!','#fff'],['b2','DEAL!!!','#ffd84d']", "['h2','おい！！！','#fff'],['b1','なんだよ！！！','#ffd84d'],['h3','勝負な！！！','#fff'],['b2','乗った！！！','#ffd84d']"),
 ("['WOOO!!','HEYYY!!','AAAH!!','DEAL!!!']", "['うおおお！！','おーい！！','あああ！！','乗った！！！']"),
 ("chip('HELD IN: 0:00')", "chip('我慢した時間 0:00')"), ("chip('OUTSIDE: -4°F')", "chip('外の気温 -20℃')"),
 ("'Noise level <b>120 dB</b>'", "'団地の騒音 <b>120dB</b>'"),
 ("`HELD IN: ${Math.floor(s/60)}", "`我慢した時間 ${Math.floor(s/60)}"), ("'HELD IN: <b>3:00</b>'", "'我慢した時間 <b>3:00</b>'"),
 ("['13F','11F','9F','7F','5F','3F','1F']", "['13階','11階','9階','7階','5階','3階','1階']"),
 ("['14F','13F','12F','11F','10F','9F','8F']", "['14階','13階','12階','11階','10階','9階','8階']"),
 ("labelSprite('EXIT'", "labelSprite('非常口'"), ("textContent='STAIRS'", "textContent='階段'"), ("textContent='ELEVATOR'", "textContent='エレベーター'"),
 ("'Deliveries delayed today <b>400</b>'", "'本日の配達遅延 <b>400件</b>'"), ("chip('Dead heat in the lobby')", "chip('1階 同時到着')"),
 ("labelSprite('GUARD'", "labelSprite('警備室'"), ("fillText('GUARD',720,478)", "fillText('警備室',720,478)"), ("fillText(s,a+70,b+105)", "fillText(s+'号棟',a+70,b+105)"),
 ("'Lockdown day 2 · Exercise <b>3x normal</b>'", "'外出禁止 2日目 · 運動量 <b>いつもの3倍</b>'"),
 ("'Bldg 103 · pots <b>3</b>'", "'103号棟 · 植木鉢 <b>3個</b>'"), ("`Bldg 104 · pull-ups <b>${n}</b>`", "`104号棟 · 懸垂 <b>${n}回</b>`"),
 ("chip('Lockdown day 4 · 11:40 PM')", "chip('外出禁止 4日目 · 23:40')"), ("'Escape time <b>1 sec</b>'", "'脱出時間 <b>1秒</b>'"),
 ("burst('SHH'", "burst('しーっ'"), ("'Lockdown 7 days · Obeyed <b>0</b>'", "'外出禁止 7日間 · 守った人 <b>0人</b>'"),
 ('>What’s next?<', '>次はどの状況編？<'), ('>Follow and stay tuned<', '>見逃さないようにフォローしてね<'),
 ("['HEY!!!','DEAL!!!'].map", "['おい！！！','乗った！！！'].map")])
