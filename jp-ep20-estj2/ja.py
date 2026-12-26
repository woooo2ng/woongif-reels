import glob
FILES=['head.html','top.js','common.js','s_common.js','sx.js','tail.js']+sorted(glob.glob('s[0-9].js'))
def sub(pairs):
    for a,b in pairs:
        n=0
        for f in FILES:
            s=open(f,encoding='utf8').read()
            if a in s:
                n+=s.count(a); open(f,'w',encoding='utf8').write(s.replace(a,b))
        assert n>=1,('NOT FOUND',a[:70])
sub([
 ("font-family:'Inter','Noto Sans CJK KR',sans-serif","font-family:'Noto Sans CJK JP',sans-serif"),
 ("const FONT='\"Inter\",\"Noto Sans CJK KR\"'","const FONT='\"Noto Sans CJK JP\"'"),
 ("letter-spacing:0;word-spacing:6px;white-space:pre-line","letter-spacing:0;white-space:pre-line"),
 # captions
 ('["What if everyone","was ESTJ?"]','["もし世界中が","ESTJだったら？"]'),
 ('["On a package tour,","you get thirty tour guides."]','["パッケージツアーに行くと、","ガイドが三十人いる。"]'),
 ('["…What do I do?"]','["……私は、何をすれば？"]'),
 ('["Weekend soccer has no players.","All twenty-two are the coach."]','["草サッカーに、選手はいない。","二十二人、全員が監督だ。"]'),
 ('["So, did you get a job yet?"]','["で、就職は決まったのか？"]'),
 ('["Uncle, did you","book your health checkup?"]','["おじさんこそ、","健康診断は予約しました？"]'),
 ('["Holiday nagging is","never one-way."]','["お正月の小言は、","一方通行じゃない。"]'),
 ('["There is no “whatever” at a restaurant.","The order is done before","the waiter even arrives."]','["中華屋に「なんでもいい」はない。","店員が来る前に、","注文はもう終わっている。"]'),
 ('["Confessions come as a proposal.","Five-year roadmap included."]','["告白は、企画書でする。","五年計画つき。"]'),
 ('["I\'ll review it and reply","by tomorrow morning."]','["確認のうえ、","明日の午前中にお返事します。"]'),
 ('["But on moving day,","you never have to ask.","Everyone just shows up.","Done in one hour,","furniture layout included."]','["ただ、引っ越しの日だけは、","頼まなくてもみんな来てくれる。","一時間で終わらせて、","家具の配置までして帰っていく。"]'),
 ('["What\'s the ESTJ in your life like?","Tag your hardworking ESTJ friend!"]','["あなたの周りのESTJは、どんな人？","仕事ができる友達を、タグ付けしてね！"]'),
 # s0
 ("'DEPARTURES'","'出発'"),("'AM 09:10'","'09:10'"),
 ("'Da Nang'","'ダナン'"),("'Boarding'","'搭乗中'"),("'Osaka'","'ソウル'"),("'Gate open'","'搭乗案内中'"),("'Bangkok'","'バンコク'"),("'On time'","'定刻'"),("'Cebu'","'セブ'"),
 ("'← Departures   |   Gate 3 →'","'← 出発   |   3番ゲート →'"),
 ("['Follow me!','I will lead!','Gate 3, this way!','Itinerary here!','Count off!','Got your passports?','Two lines, please!']","['ついてきて！','私が引率します！','3番ゲートはこちら！','日程表、配ります！','人数を確認します！','パスポートは大丈夫？','二列に並んで！']"),
 ("nameTag('GUIDE'","nameTag('ガイド'"),("'ESTJ TOUR'","'ESTJツアー'"),
 ("bW('Follow me!'","bW('ついてきて！'"),("bW('…What do I do?'","bW('……私は何を…'"),
 ('<div class="title1 out" style="font-size:104px">What if everyone</div><div class="title2 out" style="color:${C_T};font-size:150px;letter-spacing:-3px">was ESTJ?</div>','<div class="title1 out" style="font-size:124px">もし世界中が</div><div class="title2 out" style="color:${C_T};font-size:138px;letter-spacing:-3px">ESTJだったら？</div>'),
 ("`Package tour · Guides: ${n}`","`パッケージツアー · ガイド ${Math.min(n,31)}人`"),
 # s1
 ("['You, left!','Line up!','Press!','Drop back!','Keep spacing!','Pass it!','Stay there!','Grab it!']","['お前、左！','ライン上げろ！','プレスかけろ！','戻れ！','間隔を保て！','パスコース見ろ！','そこに立ってろ！','ボール取りに行け！']"),
 ("'Sunday 7:00 AM · Weekend soccer'","'日曜 午前7:00 · 草サッカー'"),
 ("Math.round(90*ease(day))","Math.round(60*ease(day))"),
 ("`${m<45?'1st half':'2nd half'} ${m} min · Shots: 0`","`${m<30?'前半':'後半'} ${m}分 · シュート0本`"),
 ("'Match 90 min · Shots: 0'","'試合終了 60分 · シュート0本'"),
 # s2
 ("'Holiday movie'","'お正月特番'"),("'So, got a job yet?'","'就職は決まったのか？'"),
 ("['Uncle,','did you book a checkup?']","['おじさんこそ、','健康診断は予約した？']"),
 ("'Getting married?'","'結婚はいつだ？'"),("['Auntie,','took your pills?']","['おばさん、','血圧の薬は飲んだ？']"),
 ("'Buying a new car?'","'車は買い替えないのか？'"),("['Uncle,','quit smoking?']","['おじさん、','禁煙は？']"),
 ("'Nagging goes both ways'","'お正月の小言は双方向'"),("'Holiday · 1:00 PM'","'お正月 · 午後1:00'"),
 # s3
 ("'MENU'","'メニュー'"),("[['Noodles','$7'],['Soup','$9'],['Rice','$8'],['Pork','$18']]","[['ラーメン','800'],['タンメン','900'],['チャーハン','850'],['天津飯','900']]"),
 ("'KITCHEN'","'厨房'"),
 ("['Large noodles','Soup','Noodles','Fried rice','Mild soup','Noodles','Pork','Noodles','Soup rice','Dumplings']","['ラーメン大盛り','タンメン','ラーメン','チャーハン','タンメン薄味','ラーメン','天津飯 あん別','ラーメン','中華丼','餃子']"),
 ("bW('…Ready to or…'","bW('…ご注文は…'"),("'12:30 PM · Table 7'","'午後12:30 · 7番テーブル'"),
 ("ORDER <small>Table 7 · 10 people</small>","伝票 <small>7番テーブル · 10名</small>"),
 ("[['Noodles','4','1 large'],['Soup','2','1 milder'],['Soup rice','1',''],['Fried rice','1',''],['Pork (L)','1','sauce on'],['Dumplings','1',''],['Pickles','','extra ✔']]","[['ラーメン','4','大盛り1'],['タンメン','2','1つ薄味'],['中華丼','1',''],['チャーハン','1',''],['天津飯','1','あん別'],['餃子','1',''],['ザーサイ','','多め ✔']]"),
 ("'Whatever: 0 · Order in 3 sec'","'「なんでもいい」：0人 · 注文3秒'"),
 # s4
 ("['Confession Proposal','1. Background','2. Benefits','3. 5-year roadmap']","['告白企画書','1. 企画の背景','2. 期待される効果','3. 今後5年のロードマップ']"),
 ("'Confession_final_v3'","'告白企画書_最終_v3'"),("'Presenter: Daniel  ·  Reviewer: Grace'","'発表者：ハルキ  ·  確認者：ミサキ'"),
 ("'· Known each other 100 days'","'・知り合って100日'"),("'· Texts 3x/week, reply in 2 min'","'・連絡は週3回、返信は平均2分'"),
 ("'Affection ▲340%'","'好感度 ↑340%'"),
 ("[['Lonely weekends','-100%','#e5533f'],['Dining buddy','+∞','#1f6b35'],['Missed anniversaries','0','#1f6b35']]","[['ひとりの週末','−100%','#e5533f'],['グルメ仲間','+∞','#1f6b35'],['記念日忘れ','0件','#1f6b35']]"),
 ("[['Year 1','Dating'],['Year 2','Travel'],['Year 3','Parents'],['Year 5','Marry ♥']]","[['1年目','交際'],['2年目','旅行'],['3年目','ご挨拶'],['5年目','結婚 ♥']]"),
 ("['I will review it and','reply by tomorrow morning.']","['確認のうえ、','明日の午前中にお返事します。']"),
 ("'7:30 PM · Regular cafe'","'午後7:30 · 行きつけのカフェ'"),
 ("Inbox <span style=\"font-size:30px;color:#5ccf7a\">● 1 new</span>","受信箱 <span style=\"font-size:30px;color:#5ccf7a\">● 新着1</span>"),
 ("From: Grace · 9:00 AM","差出人：ミサキ · 午前9:00"),("[Re] Confession_final_v3 review","Re: 告白企画書_最終_v3 確認結果"),
 ("Review results:<br>1. Background: Valid<br>2. Benefits: Agreed<br>3. Roadmap: <b style=\"color:#e2557a\">Year 2 trip: Paris → Hawaii, please revise</b>","確認結果をお知らせします。<br>1. 企画の背景：妥当<br>2. 期待される効果：同意<br>3. ロードマップ：<b style=\"color:#e2557a\">2年目の旅行先 パリ → 沖縄に修正希望</b>"),
 ("font-size:62px;font-weight:900;border-radius:24px","font-size:78px;font-weight:900;border-radius:24px"),("margin:26px auto 0;width:600px","margin:26px auto 0;width:340px"),
 ("APPROVED ✔","承認 ✔"),("'Next day · 9:00 AM'","'翌日 · 午前9:00'"),
 # s5
 ("['Kitchen','Kitchen','Bath','Books','Books','Winter','Summer','Bedroom','Bedroom','Shoes','Tools','FRAGILE']","['キッチン','キッチン','浴室','本','本','冬服','夏服','寝室','寝室','靴','工具','割れ物注意']"),
 ("bW('…How will I finish'","bW('…これ、終わるのかな'"),
 ("['Tape','Drill','Labeler','Layout','Gloves','Measure','Vacuum','Cart','Wipes','Snacks']","['テープ','ドリル','ラベラー','配置図','軍手','メジャー','掃除機','台車','ウェットティッシュ','差し入れ']"),
 ("Furniture layout <small>v2 · Final</small>","家具配置図 <small>v2 · 確定</small>"),
 (">Shelf</div>",">棚</div>"),(">Sofa</div>",">ソファ</div>"),(">Rug</div>",">ラグ</div>"),(">TV</div>",">テレビ</div>"),
 ("Flow ✔ Light ✔","動線 ✔ 採光 ✔"),
 ("'8:50 AM · Moving day'","'午前8:50 · 引っ越し当日'"),("'9:00 AM · 10 friends arrived'","'午前9:00 · 10人到着'"),
 ("`${m<60?'9':'10'}:${String(m%60).padStart(2,'0')} AM · Moving ${Math.round(kw*100)}%`","`午前${m<60?'9':'10'}:${String(m%60).padStart(2,'0')} · 作業 ${Math.round(kw*100)}%`"),
 ("'10:00 AM · Done ✔ 1 hour'","'午前10:00 · 完了 ✔ 1時間'"),
 # s6
 ("'Kitchen')","'キッチン')"),
 ('>What\'s the<br><span style="color:${C_T}">ESTJ</span><br>in your life like?</div>','>あなたの周りの<br><span style="color:${C_T}">ESTJ</span>は<br>どんな人？</div>'),
 ("Tag your hardworking ESTJ friend!","仕事ができるESTJの友達を、タグ付けしてね！"),
 ("Which type is next? Tell us below!","次のタイプは？ コメントで教えてね！"),
])
print('ok')
