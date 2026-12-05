# [JP] 영어판(en-war-estj-isfp) 화면 글씨를 일본어로 바꾼다 (한 번만 실행)
s=open('scenes_main.js').read()
T1_OLD='''<div class="tag">ESTJ vs ISFP × WAR</div><div class="title1 out" style="color:${C_E};font-size:150px;letter-spacing:-4px;top:290px;line-height:1.02"><span style="font-size:86px;color:#fff;letter-spacing:-2px">What if</span><br>ESTJ Nation</div><div class="title2 out" style="color:${C_F};font-size:132px;letter-spacing:-4px;top:625px">&amp; ISFP Nation</div><div class="title3 out" style="top:790px">went to war?</div>'''
T1_NEW='''<div class="tag">ESTJ vs ISFP × 戦争</div><div class="title1 out" style="color:${C_E};font-size:140px;letter-spacing:-2px;top:290px;line-height:1.08"><span style="font-size:90px;color:#fff;letter-spacing:0">もし</span><br>ESTJの国と</div><div class="title2 out" style="color:${C_F};font-size:140px;letter-spacing:-2px;top:600px">ISFPの国が</div><div class="title3 out" style="top:790px;font-size:118px;letter-spacing:0">戦争したら？</div>'''
T2_OLD='''<div class="tag" style="top:200px;font-size:62px;padding:8px 34px">ESTJ vs ISFP × WAR</div><div class="title1 out" style="color:${C_E};font-size:168px;letter-spacing:-5px;top:280px;line-height:1.0"><span style="font-size:100px;color:#fff;letter-spacing:-2px">What if</span><br>ESTJ Nation</div><div class="title2 out" style="color:${C_F};font-size:150px;letter-spacing:-5px;top:630px">&amp; ISFP Nation</div><div class="title3 out" style="top:810px;font-size:130px">went to war?</div>'''
T2_NEW='''<div class="tag" style="top:200px;font-size:62px;padding:8px 34px">ESTJ vs ISFP × 戦争</div><div class="title1 out" style="color:${C_E};font-size:150px;letter-spacing:-2px;top:280px;line-height:1.08"><span style="font-size:96px;color:#fff;letter-spacing:0">もし</span><br>ESTJの国と</div><div class="title2 out" style="color:${C_F};font-size:150px;letter-spacing:-2px;top:640px">ISFPの国が</div><div class="title3 out" style="top:810px;font-size:124px;letter-spacing:0">戦争したら？</div>'''
R=[(T1_OLD,T1_NEW,1),(T2_OLD,T2_NEW,1),
("Occupy_ISFP_Nation_v27.xlsx","占領計画_v27.xlsx",1),
("chip('AM 08:59:55')","chip('08:59:55')",1),
("'AM 09:00:00':`AM 08:59:${sec}`","'09:00:00':`08:59:${sec}`",1),
("chip('ISFP Army attendance: 0')","chip('ISFP軍の出席：0人')",1),
("Declaration_of_War.pdf","宣戦布告状.pdf",1),
("To: ISFP Nation, Dept. of Defense","宛先：ISFP国 国防省",1),
("Sent: Yesterday 9:04 PM","送信：昨日 21:04",1),
('<div class="rd">Read ✓</div>','<div class="rd">既読 ✓</div>',1),
("sb(scene,'09:00 WAR'","sb(scene,'9:00 開戦！'",1),
("'typing · · ·'","'入力中 · · ·'",1),
("'…a date…?'","'……日付……？'",1),
("chip('typing… for 47 min')","chip('入力中… 47分')",1),
("kphone('ISFP General'","kphone('ISFP将軍'",1),
("'Please confirm the declaration of war. Today, 09:00, border.'","'開戦の確認をお願いします。<br>本日9:00、国境にて。'",1),
("tm:'8:12 AM'","tm:'8:12'",1),
("'omg today\\'s kinda… can we do it another time? 🥺'","'えっ、今日はちょっと…<br>また今度でもいい？🥺'",1),
("tm:'9:03 AM'","tm:'9:03'",2),
("'Another time WHEN? Give me a date and a time.'","'「また今度」とは、いつだ。<br>日付と時刻を言え。'",1),
("un:'Read'","un:'既読'",1),
("chip('War date: TBD')","chip('開戦日：未定')",1),
("'Another time WHEN? Give me a date…'.slice(0,Math.floor((t-SD+1.6)/1.5*36))","'「また今度」とは、いつだ。日付と時刻を言え。'.slice(0,Math.floor((t-SD+1.6)/1.5*22))",1),
("'typing '+'· · ·'","'入力中 '+'· · ·'",1),
("'ISFP BARRACKS'","'ISFP兵舎'",1),
("['BOOKS','MUGS','PILLOWS']","['本','マグ','クッション']",1),
("labelSprite('MUG RACK'","labelSprite('マグ立て'",1),
("chip('Occupied 0% · Organized 0%')","chip('占領 0% · 整理 0%')",1),
("`Occupied 0% · Organized ${pc}%`","`占領 0% · 整理 ${pc}%`",1),
("x.font=`900 50px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('INTERROGATION'","x.font=`900 110px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('取調室'",1),
("x.fillText('ISFP POW'","x.fillText('ISFP捕虜'",1),
("<b>Spring<br>flowers</b>","<b>春<br>お花見</b>",1),
("<b>Summer<br>beach</b>","<b>夏<br>海</b>",1),
("div('stamp3','…prob won\\'t go')","div('stamp3','…でも行かないかも')",1),
("chip('Interrogation · 1 ISFP prisoner')","chip('取り調べ · ISFP捕虜 1名')",1),
("chip('Blanket confiscation: failed')","chip('毛布の没収：失敗')",1),
("chip('Yearly plan: 365 blank days')","chip('年間計画：365日すべて空欄')",1),
("'Plans. Now.'","'計画を言え'",1),
("'Vibes…'","'気分で…'",1),
("x.fillText('ESTJ OCCUPATION HQ',w/2,h/2+6)","x.fillText('ESTJ占領本部',w/2,h/2+6)",1),
("x.measureText('ESTJ OCCUPATION HQ')","x.measureText('ESTJ占領本部')",1),
("x.fillText('SCHEDULE',255,71)","x.fillText('日課表',255,71)",1),
("chip('Occupied ISFP Nation · Day 7')","chip('ISFPの国 占領7日目')",1),
("<h3>Residents\\' Daily Schedule</h3>","<h3>住民の一日</h3>",1),
("<b>06:00</b>Wake up</div>","<b>06:00</b>起床</div>",1),
("<b>06:10</b>Roll call</div>","<b>06:10</b>点呼</div>",1),
("<b>07:00</b>Group workout</div>","<b>07:00</b>ラジオ体操</div>",1),
("<b>08:00</b>Work begins</div>","<b>08:00</b>業務開始</div>",1),
("chip('3,000 handed out · 0 left')","chip('配布 3,000枚 · 残り 0枚')",1),
("<h2>ESTJ General · To-Do</h2>","<h2>ESTJ将軍 · ToDo</h2>",1),
('<i class="c0"></i>Wake up</div>','<i class="c0"></i>起床</div>',1),
("</i>Full roll call</div>","</i>全員点呼</div>",1),
("</i>Occupy ISFP Nation</div>","</i>ISFPの国を占領</div>",1),
("</i>Occupation report</div>","</i>占領報告</div>",1),
("</i>Rest for 1 day</div><u>(from the ISFPs)</u>","</i>1日だけ休む</div><u>（追記：ISFP）</u>",1),
("chip('AM 6:00')","chip('6:00')",1),
("chip('First break ever · asleep in 3 min')","chip('初めての休み · 3分で就寝')",1),
("chip('1 year later')","chip('1年後')",1),
("<small>War</small><b>Year 1</b>","<small>開戦から</small><b>1年</b>",1),
("<small>Casualties</small><b>0</b>","<small>死傷者</small><b>0人</b>",1),
("<h3>ESTJ Nation Schedule</h3>","<h3>ESTJの国 予定表</h3>",1),
("</b>Afternoon work</div>","</b>午後の業務</div>",1),
("</b>Nap (ISFP-style)</div>","</b>昼寝（ISFP式）</div>",1),
("</b>Back to work</div>","</b>業務再開</div>",1),
("chip('PM 2:30 ⏰');al.textContent='2:30 PM · Alarm'","chip('14:30 ⏰');al.textContent='14:30 · アラーム'",1),
("chip('ISFP wake-up time: TBD')","chip('ISFPの起床時刻：未定')",1),
("'Which nations<br>fight next?'","'次に戦争するのは<br>どの国？'",1),
("'Tell us in the comments 👇'","'コメントで教えてね👇'",1),
("sb(scene,'Up!'","sb(scene,'起床！'",1),
("'…another time'","'…また今度'",2),
("'9 AM SHARP. WAR!!'","'9:00ちょうど。開戦！！'",1),
("'Noto Sans CJK KR'","'Noto Sans CJK JP'",None),
]
for a,b,n in R:
    c=s.count(a)
    if n is None: 
        s=s.replace(a,b);continue
    if c!=n: print('COUNT',c,'want',n,a[:70])
    s=s.replace(a,b)
open('scenes_main.js','w').write(s)
t=open('top.js').read()
TX=r"""const TXT={
 n1:[''],
 g1:['九時ちょうどに、攻撃を開始する。\n全員、配置につけ！'],g2:[['三…… 二…… 一……',0],['突撃！！',1.8]],
 g3:['……宣戦布告の書面は、\n昨日送ったな？'],s1:['はい。既読スルーです。'],
 g4:['「また今度」とは、いつだ。\n日付と時刻を言え。'],k1:['（心の声）……日付……？'],n2:['ISFPの「また今度」には、\n日付がありません。'],
 g5:['来ないなら、\nこちらから行く。'],s2:['……閣下。侵攻の前に、\n片づけたほうがよろしいかと。'],f1:['あの……そのマグカップ、\nわざと斜めに置いてるんです……\n雰囲気で……。'],s3:[''],
 n3:['ESTJ軍は、敵基地を占領する\nかわりに、整理整頓しました。'],
 g6:['作戦計画を言え。\n週間計画。月間計画。'],g12:['違う。聞いているのは\n戦争の計画だ。花見ではない。'],f2:['……その日の、\n気分次第で……。'],g7:['年間計画は。'],f3:['春は……お花見に、\n行きたいなって……。'],f4:['……たぶん、\n行かないですけど。'],
 n4:['計画のない敵は、\n予測不能でした。'],
 p1:['占領地での\n一日のスケジュールです。\n厳守してください。'],g11:['……配った日課表は、\nどこへ行った？'],r1:['きれいだったので、\n折りました。'],n6:['ISFPの国では、\n日課表は……折り紙になりました。'],
 g9:['……リストに載っているなら、\nやるまでだ。'],
 n5:[['開戦から一年。\n死傷者、ゼロ。',0],['そして最近、\nESTJの国の予定表には、',2.85],['こんな予定が、加わりました。',5.42]],
 g10:['十四時三十分！\n全員、起床！'],k4:['（寝言）\n……また、今度……'],
};"""
a=t.index('const TXT={');b=t.index('};',a)+2
t=t[:a]+TX+t[b:]
t=t.replace("'Noto Sans CJK KR'","'Noto Sans CJK JP'").replace('// ===== [EN] ESTJ Nation vs ISFP Nation at war (ESTJ 나라와 ISFP 나라가 전쟁이 난다면? 영어판) =====','// ===== [JP] もしESTJの国とISFPの国が戦争したら？ (woong_if #17) =====')
open('top.js','w').write(t)
h=open('head.html').read().replace("font-family:'Inter','Noto Sans CJK KR',sans-serif","font-family:'Noto Sans CJK JP',sans-serif").replace('const FONT=\'"Inter","Noto Sans CJK KR"\'','const FONT=\'"Noto Sans CJK JP"\'')
open('head.html','w').write(h)
