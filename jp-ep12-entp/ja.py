# 영어판(en-ep12-entp) 화면 글씨 → 일본어 치환 후 index.html 생성. 모든 치환은 반드시 1회 이상 일치해야 함.
import re, sys
def sub(s, pairs, name):
    for a, b in pairs:
        if a not in s:
            print('MISSING in', name, ':', a[:70]); sys.exit(1)
        s = s.replace(a, b)
    return s

head = open('../en-ep12-entp/head.html').read()
head = sub(head, [
    ("""const FONT='"Inter","Noto Sans CJK KR"';""", """const FONT='"Noto Sans CJK JP"';"""),
    ("font-family:'Inter','Noto Sans CJK KR',sans-serif;", "font-family:'Noto Sans CJK JP',sans-serif;"),
    ("word-break:keep-all}", "word-break:keep-all;white-space:pre-line}"),
], 'head')

top = open('../en-ep12-entp/top.js').read()
CAPS = '''const CAPS={
 0:["もし世界中が\\nENTPだったら？","みんなドーパミン不足で、","ふつうの速さじゃ\\nもどかしくて見られません。","だから世界中の映画館は、","全部2倍速で\\n上映しています。"],
 1:["試験勉強はしないで、","「勉強法」を\\n3時間も検索します。","そして試験の前の晩、","全員、天才になります。"],
 2:["新しい趣味は、まず道具を\\nフルセットでそろえます。","そして3日後に、\\n全部フリマで売ります。","私が売ったギターは、","町を一周して、\\n私のところに戻ってきました。"],
 3:["みんな討論が大好きで、\\n飲み会もすぐ討論会になります。","今夜のテーマは\\n「猫が人間サイズなら、\\nどっちが勝つか」。","最後は、店長まで\\n参戦していました。"],
 4:["グループLINEに\\nお知らせが届くと、\\nネタ返信が300個つきます。","お知らせはネタに埋もれて、\\n誰も気づきませんでした。"],
 5:["ふだんは、ふざけてばかりですが、","友達が濡れ衣を着せられると、\\n急に真面目になります。","そのよく回る口で、","仲間を最後まで守ります。"],
};'''
top = re.sub(r'const CAPS=\{.*?\n\};', lambda m: CAPS, top, count=1, flags=re.S)
assert 'もし世界中が' in top
top = top.replace('let LEAD=0.25,VOICE=[]', 'let LEAD=0.1,VOICE=[]')

sc = open('../en-ep12-entp/scenes.js').read()
sc = sub(sc, [
 # S0
 ("['THE END','','Director  ○○○','Starring  ○○○ · ○○○','Music  ○○○','Camera  ○○○','','Thanks for watching']",
  "['完','','監督  ○○○','出演  ○○○ · ○○○','音楽  ○○○','撮影  ○○○','','ご鑑賞ありがとうございました']"),
 ("`▶▶ ${speed}x`", "`▶▶ ×${speed}`"),
 ("'Can I get 2x?',{size:0.0046}", "'2倍速で見たい…',{size:0.0042,y:2.6}"),
 ("'*yawn*',{size:0.0042}", "'ふぁ〜',{size:0.0036}"),
 ('>What if everyone</div>', '>もし世界中が</div>'),
 ('font-size:160px;top:500px">was ENTP?</div>', 'font-size:118px;top:510px;white-space:nowrap">ENTPだったら？</div>'),
 ("chip('Runtime 2 hours')", "chip('上映時間 2時間')"),
 ("ch.textContent='Runtime 2 hours → 2 min';", "ch.textContent='上映時間 2時間 → 1時間';"),
 ("btn.textContent='2x';btn.style.top='790px'", "btn.textContent='×2';btn.style.top='790px'"),
 ("btn.textContent=['2x','4x'][k]", "btn.textContent=['×2','×4'][k]"),
 ('<div class="btn2x" style="opacity:0">1x</div>', '<div class="btn2x" style="opacity:0">×1</div>'),
 # S1
 ("'GENIUS MODE ON'", "'天才モード ON'"),
 ("chip('D-7 · Exam week')", "chip('試験の1週間前')"),
 ('<div class="k">Now watching</div>', '<div class="k">再生中</div>'),
 ("['▶ How to Study: TOP 10','✎ Decorating my planner','♪ 3-hour focus music']", "['▶ 勉強法 TOP10','✎ 手帳をデコる','♪ 作業用BGM 3時間']"),
 ("ch.textContent=t>c1+(c2-c1)*0.5?'3 hrs of tips · 0 min studying':'D-7 · Exam week';", "ch.textContent=t>c1+(c2-c1)*0.5?'調べた時間 3時間 · 勉強 0分':'試験の1週間前';"),
 ("ch.textContent.startsWith('3 hrs')", "ch.textContent.startsWith('調べた')"),
 ("ch.textContent='Exam tomorrow · 11 PM';", "ch.textContent='試験前日 · 夜11時';"),
 # S2
 ("'This time it\\'s real!'", "'今度こそ本気！'"),
 ("labelSprite('Used 1x'", "labelSprite('1回使用'"),
 ("'…Huh?'", "'…あれ？'"),
 ("chip('Package arrived · new hobby kit')", "chip('荷物が届いた · 新しい趣味セット')"),
 ("ch.textContent='Package arrived · new hobby kit'", "ch.textContent='荷物が届いた · 新しい趣味セット'"),
 ("ch.textContent='3 days later'", "ch.textContent='3日後'"),
 ("u>0.5?'47 hobbies started · 0 kept':'Local resale map'", "u>0.5?'始めた趣味 47個 · 続いた趣味 0個':'近所のフリマ'"),
 ("[['Guitar','Used once','#d9904a'],['Climbing shoes','Used once','#4ab0e0'],['Bread maker','Unopened','#cfcfcf'],['Yoga mat','Used once','#b08ae4'],['Drone','Used once','#6a7a8a'],['Camp chair','Used once','#7ac47a'],['Watercolor set','Unopened','#e48ac0'],['E-scooter','Used once','#e4c06a'],['Ukulele','Used once','#c98a3c'],['Boxing gloves','Used once','#e46a6a']]",
  "[['ギター','1回だけ使用','#d9904a'],['クライミングシューズ','1回だけ使用','#4ab0e0'],['ホームベーカリー','未開封','#cfcfcf'],['ヨガマット','1回だけ使用','#b08ae4'],['ドローン','1回だけ使用','#6a7a8a'],['キャンプチェア','1回だけ使用','#7ac47a'],['水彩絵の具セット','未開封','#e48ac0'],['電動キックボード','1回だけ使用','#e4c06a'],['ウクレレ','1回だけ使用','#c98a3c'],['ボクシンググローブ','1回だけ使用','#e46a6a']]"),
 ('<div class="head">Marketplace · Nearby</div>', '<div class="head">フリマ · 近くの出品</div>'),
 ('<div class="pr">$${Math.round(3+a.length*1.7)*5}</div>', '<div class="pr">¥${Math.round(3+a.length*1.7)*500}</div>'),
 # S3
 ("'Pizza night $14'", "'本日のピザ ¥1,400'"),
 ("'Horse-sized duck or 100 duck-sized horses?',-0.05,2.05,-0.4,{size:0.0015,fs:62}", "'もし猫が人間サイズなら？',-0.05,2.05,-0.4,{size:0.0021,fs:62}"),
 ("[['Ducks can fly tho',-0.4,2.05],['Horses are FAST',0.4,2.4],['100 tiny hooves…',-0.35,2.4],['That is cheating!',0.45,2.05],['Let me pull up stats',-0.5,2.05],['Measure the beak first',0.35,2.4]]",
  "[['ジャンプ力やばい',-0.4,2.05],['道具が使える',0.5,2.4],['かわいさ巨大化',-0.5,2.4],['前提ずるくない？',0.45,2.05],['データ出すね',-0.5,2.05],['爪の長さ測ろ',0.35,2.4]]"),
 ("'The duck. It has a beak.'", "'猫の勝ちですよ。爪があるので'"),
 ("'…Okay, that\\'s airtight.'", "'…店長の理屈、強すぎる'"),
 ("chip('Team dinner · 7 PM · Cheers!')", "chip('会社の飲み会 · 夜7時 · 乾杯！')"),
 ("ch.textContent=t>tBoss?'11 PM · Closing time · Debate over':(t>tArgue?`Debate hour ${Math.min(3,1+Math.floor((t-tArgue)*0.9))} · pizza getting cold`:'Team dinner · 7 PM · Cheers!');",
  "ch.textContent=t>tBoss?'夜11時 · 閉店 · 討論終了':(t>tArgue?`討論 ${Math.min(3,1+Math.floor((t-tArgue)*0.9))}時間経過 · ピザ冷えた`:'会社の飲み会 · 夜7時 · 乾杯！');"),
 # S4
 ("'…Water was off?'", "'…断水だった？'"),
 ("'There was a notice?'", "'お知らせ、あった？'"),
 ("chip('Building group chat')", "chip('マンションのグループLINE')"),
 ("[['Apt 702','Can I shower in soda?'],['Apt 1103','Group hot tub then'],['Apt 508','Are water balloons banned?'],['Apt 303','Selling bottled water lol'],['Apt 907','Washing my hair Thursday'],['Apt 1201','No water, no worries 💀'],['Apt 401','Is the manager an ENTP?'],['Apt 605','Pre-shower contest tonight?'],['Apt 812','I\\'ll shower in memes'],['Apt 204','LMAOOOOOO']]",
  "[['702号室','炭酸水でシャワー浴びていい？'],['1103号室','じゃあ全員で銭湯行こ'],['508号室','水風船はセーフですか？'],['303号室','ペットボトルの水、売ります笑'],['907号室','髪は木曜に洗うわ'],['1201号室','水がなくても心は潤ってる'],['401号室','管理会社の人ってENTPでしょ'],['605号室','断水前の洗いだめ大会する？'],['812号室','エアシャワー浴びるわ'],['204号室','ｗｗｗｗｗｗ']]"),
 ('<span>8:10 PM</span>', '<span>20:10</span>'),
 ('<div class="head">Maple Court Residents (300)</div>', '<div class="head">マンション住民グループ (98)</div>'),
 ('[Building Management] Notice', '【管理会社】お知らせ'),
 ('Water will be off tomorrow 9 AM–12 PM', '明日 午前9時〜12時 断水します'),
 ("`1 notice · ${cnt} jokes`", "`お知らせ 1件 · ネタ ${cnt}件`"),
 ("t<t0?'Building group chat'", "t<t0?'マンションのグループLINE'"),
 ("ch.textContent='Next day · 9:10 AM · Water off'", "ch.textContent='翌朝 · 9:10 · 断水中'"),
 # S5
 ("'Try this on lol',-2.7,2.3,-0.4", "'かぶってみて笑',-2.4,2.3,-0.4"),
 ("'LMAOOO',-1.3,2.15,-0.4", "'あはは！',-1.5,2.15,-0.4"),
 ("'Leaving without paying?'", "'会計せずに出るんですか？'"),
 ("'I did pay…'", "'払いましたけど…'"),
 ("[['Here\\'s the receipt',-0.45,2.6],['Paid at 3:12 PM',-0.4,2.28],['Shall we check CCTV?',-0.35,1.96]]",
  "[['レシートです',-0.45,2.6],['15時12分に支払い済みです',-0.4,2.28],['防犯カメラ見ますか？',-0.35,1.96]]"),
 ("'Our mistake, so sorry'", "'失礼しました。申し訳ありません'"),
 ("'Free drinks hit lol'", "'サービスのドリンク、うま笑'"),
 ("chip('Seriousness: 0 sec')", "chip('真面目な時間 0秒')"),
 ("ch.textContent='Seriousness: 0 sec'", "ch.textContent='真面目な時間 0秒'"),
 ("t>tF?'Goofing 100% · Loyalty 100%':(t>tIn?'Serious mode ON':'Falsely accused')", "t>tF?'ふざけ 100% · 友情 100%':(t>tIn?'真面目モード ON':'疑われた')"),
 # S6
 ('<div class="end1 out">Is your<br><span style="color:${C_T}">ENTP</span> friend<br>like this?</div><div class="end2 out" style="top:890px">Tag them in the comments!</div><div class="end3">Which MBTI is next? Comment below</div>',
  '<div class="end1 out">あなたの<br>まわりの<br><span style="color:${C_T}">ENTP</span>は<br>どんな人？</div><div class="end2 out" style="top:1000px;font-size:76px">コメントでタグしてね！</div><div class="end3">次はどのタイプがいい？ コメントで教えてね</div>'),
 # 템포: 장면 끝 여백 0.45 → 0.15 (LEAD 0.1 + TAIL 0.15)
], 'scenes')
sc = sc.replace('+0.45;', '+0.15;')
# 장면 끝 T 정의 확인
assert 'vEnd(2)+0.15' in sc

out = head + open('../en-ep12-entp/common.js').read() + top + sc if False else None
# index.html = head + top.js + common.js + scenes.js (build.sh와 같은 순서)
open('head.html', 'w').write(head); open('top.js', 'w').write(top); open('scenes.js', 'w').write(sc)
open('index.html', 'w').write(head + top + open('common.js').read() + sc)
print('ok', len(head + top + sc))
