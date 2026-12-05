import re,sys
def sub(path, pairs):
    s=open(path,encoding='utf-8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',path,repr(a[:70])); sys.exit(1)
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)

sub('head.html',[("""const FONT='"Inter","Noto Sans CJK KR"';""","""const FONT='"Noto Sans CJK JP","Noto Sans JP"';"""),
 ("font-family:'Inter','Noto Sans CJK KR',sans-serif","font-family:'Noto Sans CJK JP',sans-serif")])
s=open('top.js',encoding='utf-8').read()
s=s.replace("Noto Sans CJK KR","Noto Sans CJK JP")
a=s.index('const TXT={');b=s.index('};',a)+2
TXT='''const TXT={
 n1:[''],
 e1:['30日後！','国境で決着をつけるぞ！！'],g1:['いいだろう！\\n30日後に会おう！！'],
 n2:['両国には、準備する\\n時間があった。','たっぷり30日も。'],
 g2:['準備は進んでいるか？'],s1:['……まだ三日も\\nありますよ。'],
 n3:['準備期間は、30日。','実際に準備したのは……\\n最後の7時間だけだった。'],
 x1:['……何時から\\nやりました？'],s2:['……夜の11時から。'],x2:['……ですよね。\\n普通です。'],
 g3:['全軍、整列！','……突撃ーっ！！'],g4:['……命令だぞ！！'],s3:['……いや、\\n納得できてなくて。'],x3:['……えっ。そっちも\\n納得してないんですか？'],s4:['……はい。'],
 n4:['INTPにとって命令は、\\n納得できてはじめて','命令になる。'],
 cv:['（全員）……納得。'],g5:['全軍……突撃ーっ！！！'],x4:['（ぐすっ）……痛いです。'],
 s5:[['原因は三つあります。',0],['視界。',0],['速度。',0],['そして……ぶっちゃけ、',0],['人間の膝は、二足歩行に\\n最適化されてないんです。',0]],
 x5:['……へえ。\\nそれは知りませんでした。'],n5:['この国では、\\n原因分析こそが','慰めだった。'],
 g6:['お前は我が国の誇りだ！！'],s6:['……いえ。統計的には、\\nただの偶然です。'],g7:['ははは！謙虚だな！'],s7:['……謙虚とかじゃなくて、\\n確率的には、そもそも——'],
 n6:['砲撃の中でも\\n冷静だった兵士が、','褒め言葉ひとつで、\\n40秒フリーズした。'],
 e2:['30日以内に\\n平和条約を仕上げましょう。'],g8:['承知した。\\n今度こそ、ちゃんと仕上げよう。'],
 n7:['今度こそ、本気だった。','なにしろファイル名に\\n「本当に最終」と入っている。'],
 g9:['……期限の延長を……\\nお願いしたく。'],e3:['……期限の延長を……\\nお願いしたく。'],
 n8:[['開戦から5年。\\n死者はゼロ。',0],['平和条約は、いまだに\\n「最終_本当に最終」のまま。',0]],
};'''
s=s[:a]+TXT+s[b:]
s=s.replace("{const o=TM[3].offs.s5,d=TM[3].lines.s5[1];TXT.s5[1][1]=o[0]-0.05;TXT.s5[2][1]=o[1]-0.05;TXT.s5[3][1]=o[1]+0.75;TXT.s5[4][1]=o[2]-0.05;}",
 "{const o=TM[3].offs.s5;TXT.s5[1][1]=o[0]-0.05;TXT.s5[2][1]=o[1]-0.05;TXT.s5[3][1]=o[2]-0.05;TXT.s5[4][1]=o[3]-0.05;}")
s=s.replace("nx[0]-L[idx][0]<0.9){idx--;}","nx[0]-L[idx][0]<0.6){idx--;}")
s=s.replace(".cal{",".cal{") 
s=s.replace("// ===== [EN] What if everyone was INTP… and a war broke out? (영어 계정 오리지널) =====","// ===== [JP] もし世界中がINTPで、戦争が起きたら？ =====")
s+="\n"
open('top.js','w',encoding='utf-8').write(s)

m=open('scenes_main.js',encoding='utf-8').read()
T1='<div class="tag" style="top:150px">INTP × 戦争編</div><div class="title1 out" style="top:215px;font-size:128px;letter-spacing:-2px">もし世界中が</div><div class="title2 out" style="color:${C_T};top:345px;font-size:200px;letter-spacing:-6px">INTPで、</div><div class="title3 out" style="top:570px;font-size:126px;letter-spacing:-2px">戦争が起きたら？</div>'
T2='<div class="tag" style="top:150px;font-size:62px;padding:8px 34px">INTP × 戦争編</div><div class="title1 out" style="top:240px;font-size:140px;letter-spacing:-2px;white-space:nowrap">もし世界中が</div><div class="title2 out" style="color:${C_T};top:390px;font-size:230px;letter-spacing:-6px;white-space:nowrap">INTPで、</div><div class="title3 out" style="top:650px;font-size:140px;letter-spacing:-2px;white-space:nowrap">戦争が起きたら？</div>'
pat=re.compile(r'<div class="tag"[^>]*>INTP × WAR</div>.*?and a war broke out\?</div>',re.S)
reps=[T1,T2];it=iter(reps)
m=pat.sub(lambda mo:next(it),m)
open('scenes_main.js','w',encoding='utf-8').write(m)
sub('scenes_main.js',[
 ("chip('War begins in: D-30')","chip('開戦まで：あと30日')"),
 ("sb(scene,'D-30!!',0,0,0,{c:OB,size:0.0028})","sb(scene,'30日後！！',0,0,0,{c:OB,size:0.0026})"),
 ("sb(scene,'D-30!!',0,0,0,{c:BB,size:0.0028})","sb(scene,'30日後！！',0,0,0,{c:BB,size:0.0026})"),
 ("'<div class=\"h\">WAR COUNTDOWN</div><div class=\"d\">D-29</div><div class=\"s\">Prep: 0%</div>'","'<div class=\"h\">開戦カウントダウン</div><div class=\"d\">あと29日</div><div class=\"s\">準備：0%</div>'"),
 ("'<small>D-1</small><b>11:00 PM</b>'","'<small>開戦前日</small><b>23:00</b>'"),
 ("chip('Actual prep time: 7 hours')","chip('実際の準備時間：7時間')"),
 ("chip('5:59 AM · D-day')","chip('開戦日 5:59')"),
 ("'DOCUMENTARY · Ep 14'","'ドキュメンタリー 第14話'"),
 ("st===0?'D-29':st===1?'D-15':'D-3'","st===0?'あと29日':st===1?'あと15日':'あと3日'"),
 ("st===0?'Prep: 0%':st===1?'Prep: 0%':'Prep: still 0%'","st===0?'準備：0%':st===1?'準備：0%':'準備：まだ0%'"),
 ("chip('D-day · 06:00 AM')","chip('開戦日 6:00')"),
 ("chip('Charge orders: 2 · Moved: 0')","chip('突撃命令：2回 ・ 動いた人：0人')"),
 ("sb(scene,'…not convinced.',0,0,0,{c:BB,size:0.0015})","sb(scene,'……納得できない',0,0,0,{c:BB,size:0.0013})"),
 ("sb(scene,'…same?',0,0,0,{c:OB,size:0.0015})","sb(scene,'……そっちも？',0,0,0,{c:OB,size:0.0013})"),
 ("`WHY WE CHARGE  (${k}/47)`","`なぜ突撃するのか (${k}/47)`"),
 ("chip('3:00 AM · Slides: 47')","chip('3:00 ・ スライド47枚')"),
 ("'<div class=\"hd\">WHY WE CHARGE<small>47 / 47</small></div><div class=\"r\">1. They are literally right there.</div><div class=\"r\">2. Slides 1–46 cover every other option.</div><div class=\"r\">3. Conclusion: charging is the most logical move. <b>✓</b></div>'",
  "'<div class=\"hd\">なぜ突撃するのか<small>47 / 47</small></div><div class=\"r\">1. 敵は、すぐそこにいる</div><div class=\"r\">2. 他の案は1〜46枚目で検討済み</div><div class=\"r\">3. 結論：突撃が最も合理的 <b>✓</b></div>'"),
 ("chip('First battle: 1 collision')","chip('初の交戦：衝突1回')"),
 ("'<h3>ROOT-CAUSE ANALYSIS</h3><div class=\"r\">1. Visibility</div><div class=\"r\">2. Speed</div><div class=\"r k\">3. Human knees — not optimized for walking upright</div>'",
  "'<h3>原因分析</h3><div class=\"r\">1. 視界</div><div class=\"r\">2. 速度</div><div class=\"r k\">3. 膝は二足歩行に不向き</div>'"),
 ("chip('Medal Ceremony')","chip('勲章授与式')"),
 ("chip('Rebuttals: 2 · Frozen: 40 sec')","chip('反論：2回 ・ フリーズ：40秒')"),
 ("chip('Meanwhile, in the enemy camp…')","chip('いっぽう、敵陣では……')"),
 ("sb(scene,'…statistically?',0,0,0,{c:BB,size:0.0013})","sb(scene,'……統計的には？',0,0,0,{c:BB,size:0.0012})"),
 ("x.fillText('New Message',24,44)","x.fillText('新規メール',24,44)"),
 ("x.fillText('Subject: Deadline extension request',24,120)","x.fillText('件名：期限延長のお願い',24,120)"),
 ("chip('Peace talks · Deadline: 30 days')","chip('和平会談 ・ 期限：30日')"),
 ("'Peace_Treaty.docx','Peace_Treaty_FINAL.docx','Peace_Treaty_FINAL_final.docx','Peace_Treaty_FINAL_final_REAL.docx','Peace_Treaty_FINAL_final_REAL_this_one.docx','Peace_Treaty_FINAL_final_REAL(7).docx'",
  "'平和条約.docx','平和条約_最終.docx','平和条約_最終_改.docx','平和条約_最終_改2.docx','平和条約_最終_本当に最終.docx','平和条約_最終_本当に最終(7).docx'"),
 ("'<div class=\"bar\">Desktop</div>'","'<div class=\"bar\">デスクトップ</div>'"),
 ("'<small>Treaty deadline: D-1</small><b>11:58 PM</b>'","'<small>条約の期限：前日</small><b>23:58</b>'"),
 ("'<div class=\"hd\">New Message</div><div class=\"r\">To: <b>Enemy General</b></div><div class=\"r\">Subject: <b>Deadline extension request</b></div><div class=\"bd\"></div><div class=\"st\">Sent ✓</div>'",
  "'<div class=\"hd\">新規メッセージ</div><div class=\"r\">宛先：<b>敵将</b></div><div class=\"r\">件名：<b>期限延長のお願い</b></div><div class=\"bd\"></div><div class=\"st\">送信済み ✓</div>'"),
 ("'<b>📩 New email · Enemy General</b>Subject: Deadline extension request'","'<b>新着メール ・ 敵将</b>件名：期限延長のお願い'"),
 ("me?'Enemy General':'General (Our Nation)'","me?'敵将':'将軍（味方）'"),
 ("const tx='…Requesting… a deadline extension.'","const tx='……期限の延長を……お願いしたく。'"),
 ("'<div><small>War</small><b>Year 5</b></div><div><small>Casualties</small><b>0</b></div>'","'<div><small>戦争</small><b>5年目</b></div><div><small>死者</small><b>0</b></div>'"),
 ("'<div class=\"tb\">Peace_Treaty_FINAL_final_REAL(12).docx — Word</div>","'<div class=\"tb\">平和条約_最終_本当に最終(12).docx</div>"),
 ("'Which type goes<br>to war next?'","'次の戦争は、<br>何タイプで見たい？'"),
 ("'Tell us in the comments 👇'","'コメントで教えてね'"),
 ("sb(scene,'CHARGE!!',0,0,0,{c:BB,size:0.0034})","sb(scene,'突撃ーっ！！',0,0,0,{c:BB,size:0.0030})"),
 ('sb(scene,"…not convinced.",0,0,0,{c:GB,size:0.0028})','sb(scene,"……納得できない",0,0,0,{c:GB,size:0.0024})'),
])
sub('top.js',[(".tag{top:250px}",".tag{top:250px}\n.cal{width:560px !important}\n.cal .d{font-size:118px !important}")])
sub('scenes_main.js',[(".cal{position:absolute;left:50%;top:110px;transform:translateX(-50%);width:420px;",".cal{position:absolute;left:50%;top:110px;transform:translateX(-50%);width:560px;"),(".cal .d{font-size:150px;",".cal .d{font-size:118px;")])
sub('mix.py',[("woongif_INTP_war_EN.mp4","woongif_JP_018_INTP_war.mp4")])
sub('thumb.py',[("cover_INTP_war_EN.jpg","thumb_INTP_war_JP.jpg")])
print('ja ok')
