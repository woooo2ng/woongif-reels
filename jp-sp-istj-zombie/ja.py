# 영어판 ISTJ 좀비편 화면 글씨 → 일본어 일괄 교체 (woong_if #28)
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        if s.count(a) == 0:
            print('MISSING', path, repr(a[:80])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)

sub('head.html', [("'Inter',sans-serif", "'Noto Sans CJK JP',sans-serif"), ("const FONT='\"Inter\"'", "const FONT='\"Noto Sans CJK JP\"'")])
sub('scenes.js', [
 ("'TICKET'", "'番号札'"), ("'INTAKE'", "'受付'"), ("'NOW SERVING'", "'現在の番号'"), ("'TAKE ▶'", "'番号札 ▶'"),
 ('<div class="tag">ISTJ × ZOMBIES</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:${C_T}">was ISTJ</div><div class="title3 out">and zombies attacked?</div>',
  '<div class="tag">ISTJ × ゾンビ編</div><div class="title1 out">もし世界中が</div><div class="title2 out" style="color:${C_T}">ISTJで、</div><div class="title3 out">ゾンビが襲ってきたら？</div>'),
 ("['#ffffff','Change of Address'],['#dff0ff','Permits & Records'],['#ffe4e4','Zombie Outbreak Info'],['#fff4c8','Please take a number']",
  "['#ffffff','引越しの手続き'],['#dff0ff','証明書の発行'],['#ffe4e4','ゾンビ対応窓口'],['#fff4c8','番号札をどうぞ']"),
 ("fillText('CITY HALL',520,140)", "fillText('市役所',520,140)"), ("fillText('Open 9 AM – 6 PM',520,190)", "fillText('受付 9:00〜18:00',520,190)"),
 ("<i>EMERGENCY ALERT</i> now", "<i>緊急速報</i> 今"),
 ("Zombie outbreak. All residents must stay indoors.", "ゾンビが発生しました。<br>外出を控えてください。"),
 ("<h2>Mon, Nov 23</h2><h1>Today's Plan</h1>", "<h2>12月14日（月）</h2><h1>今日の予定</h1>"),
 ("Wake up ✔", "起床 ✔"), ("<i>07:30</i>Work", "<i>08:30</i>出勤"), ("Lunch</p>", "昼食</p>"), ("Gym</p>", "ジム</p>"), ("Zombies</p>", "ゾンビ</p>"),
 ("chip('Not on the schedule',180)", "chip('予定外のこと発生',180)"),
 ("'Take a number'", "'番号札どうぞ'"), ("'In order'", "'順番です'"),
 ("'INFO'", "'案内'"),
 ("'Uhhhh!!'", "'うあぁぁ！！'"), ("'…Uhh?'", "'…うあ？'"), ("'…Uhh.'", "'…うあ。'"),
 ("chip('Waiting: 47 people',1110)", "chip('待ち人数 47人',1110)"), ("chip('AM 8:59 · Still at work',200)", "chip('午前8:59・それでも出勤',200)"),
 ("fillText('CLOSED',w/2,160)", "fillText('受付終了',w/2,160)"), ("'Back tomorrow 9:00'", "'明日 9:00から'"),
 ("<h1>Infection Form</h1><p>Name <span></span></p><p>Address <span></span></p><p>Reason <span></span></p><p>Photo ID <span>□ attached</span></p><p>Signature <span class=\"scr\"></span></p>",
  "<h1>かみつき申請書</h1><p>氏名 <span></span></p><p>住所 <span></span></p><p>かみつきの理由 <span></span></p><p>本人確認書類 <span>□ 添付</span></p><p>署名 <span class=\"scr\"></span></p>"),
 ("div('stampR','DENIED')", "div('stampR','不備')"), ("'uhh':''", "'うあ':''"),
 ("<small>Bitten</small><b>0</b></div><div><small>Zombies waiting</small><b>0</b>", "<small>かまれた人</small><b>0</b></div><div><small>番号札の発行数</small><b>0</b>"),
 ("div('yr out','One year later')", "div('yr out','1年後')"),
 ("'PM 5:59'", "'午後5:59'"), ("'PM 6:00'", "'午後6:00'"),
 ("<small>Outbreak</small><b>Year 1</b></div><div><small>Bitten</small>", "<small>ゾンビ発生から</small><b>1年</b></div><div><small>かまれた人</small>"),
 ("div('end1 out','Which type is next?')", "div('end1 out','次のゾンビ編は何タイプ？')"), ("div('end2 out','Tell us in the comments')", "div('end2 out','コメントで教えてね')"),
])
sub('top.js', [
 (""" n1:[''],p1:[["…This wasn't",0],["on today's schedule.",0.55]],n2:[["In this world, the only thing\\nscarier than zombies…",0],["was a sudden change of plans.",2.7]],
 z1:['Uhhhh…!!'],p2:['Take a number.'],z2:['…Uhh?'],p3:['We do this in order.'],n3:[["The zombie came to bite someone.",0],["But apparently… there was a line.",1.7]],
 a1:['Now serving number 48.'],c1:[["Please fill in your name\\nand address,",0],["and I'll need a photo ID.",1.7]],z3:['…Uhh.'],c2:["Incomplete form.\\nApplication denied. Next."],n4:["When it came to the rules,\\neven zombies got no exceptions."],
 a2:['Now serving number 3,812.'],c3:[["…We're closed for the day.",0],["Please come back\\ntomorrow at nine.",1.25]],z4:['…Uhh.'],n5:[["Year one of the outbreak.",0],["Number of people bitten…\\nstill zero.",1.65]],""",
  """ n1:[''],p1:['……今日の予定に、\\n入ってないな。'],n2:['この世界で、ゾンビより\\nこわいのは…','急な予定変更だった。'],
 z1:['うあぁぁ…！！'],p2:['番号札を、\\nお取りください。'],z2:['…うあ？'],p3:['順番ですので。'],n3:['ゾンビは、人をかみに来た。','ところが、先に\\n番号札を取らされた。'],
 a1:['48番の方、\\n3番窓口へお越しください。'],c1:['こちらにお名前とご住所を\\nご記入ください。','あわせて、本人確認書類を\\nご提示ください。'],z3:['…うあ。'],c2:['書類に不備がございます。','受理できません。次の方。'],n4:['ルールの前では、\\nゾンビも平等だった。'],
 a2:['3812番の方、\\n3番窓口へお越しください。'],c3:['……本日の受付は、\\n終了いたしました。','明日、9時からお願いします。'],z4:['…うあ。'],n5:['ゾンビ発生から、1年。','かまれた人は、\\nまだ、ひとりもいなかった。'],"""),
 (".title1{top:320px;font-size:118px}", ".title1{top:320px;font-size:108px}"),
 (".title2{top:450px;font-size:156px;letter-spacing:-4px}", ".title2{top:455px;font-size:150px;letter-spacing:-4px}"),
 ("top:640px;font-size:78px;letter-spacing:-2px}", "top:640px;font-size:74px;letter-spacing:-1px}"),
 (".end1{position:absolute;left:0;right:0;text-align:center;top:520px;font-size:92px;white-space:nowrap}", ".end1{position:absolute;left:0;right:0;text-align:center;top:520px;font-size:80px;white-space:nowrap}"),
 (".stampR{position:absolute;left:380px;top:700px;border:16px solid #e2332d;color:#e2332d;font-size:130px;", ".stampR{position:absolute;left:540px;top:700px;border:16px solid #e2332d;color:#e2332d;font-size:190px;"),
])
# (2차 수정) 남은 영어 간판, 좀비 말풍선이 화면 오른쪽에서 잘려 축소
sub('scenes.js', [("labelSprite('CITY HALL'", "labelSprite('市役所'"), ("bubZ(Z,'うあぁぁ！！',{size:0.0034,y:2.25})", "bubZ(Z,'うあぁ！！',{size:0.0027,y:2.25})")])
# (3차 수정) 번호札どうぞ 말풍선 왼쪽 잘림 → 축소, 4장면 좀비 말풍선이 카운터 카드와 겹침 → 카드 뜨기 전에 사라지게
sub('scenes.js', [("bP=bubJ(me,'番号札どうぞ',{size:0.0024,y:2.2}),bP2=bubJ(me,'順番です',{size:0.0024,y:2.2})", "bP=bubJ(me,'番号札どうぞ',{size:0.0018,y:2.2}),bP2=bubJ(me,'順番です',{size:0.0022,y:2.2})"), ("show(bZ2,t,Z4,TS+0.4)", "show(bZ2,t,Z4,TS-0.3)")])
sub('scenes.js', [("bP=bubJ(me,'番号札どうぞ',{size:0.0018,y:2.2})", "bP=bubJ(me,'番号札を',{size:0.0022,y:2.2})")])
