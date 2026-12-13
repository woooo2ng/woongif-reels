import re
S=open('scenes.js',encoding='utf8').read()
def rep(old,new,cnt=1):
    global S
    assert S.count(old)>=1,old
    S=S.replace(old,new)
# title
S=re.sub(r'<div class="tag">相性編</div>.*?カップルなら？</div>`;',
 '<div class="tag">What if</div><div class="title1 out" style="font-size:140px;top:330px;letter-spacing:-4px"><span style="color:${C_M}">ISFP</span>×<span style="color:${C_W}">ISFP</span></div><div class="title2 out" style="font-size:112px;top:510px;color:#fff">were a couple?</div>`;',S,flags=re.S)
rep("'喫茶 こもれび'","'SUNNY CAFE'");rep("'パン屋'","'BAKERY'");rep("'花屋'","'FLOWERS'")
rep('‹ ゆいさん','‹ Emma')
rep('すみません、<br>少し遅れます！','Sorry! Running<br>a little late!')
rep('すみません、<br>私も少し遅れそうです！','Sorry! I might be<br>a little late too!')
rep("'13:00 · 待ち合わせ 13:30'","'1:00 PM · Date at 1:30'")
rep("'待ち合わせ30分前 · 先に入った人 0人'","'30 min early · People who went in first: 0'")
rep("'☎ フロント'","'☎ FRONT DESK'")
rep("'延長されますか？'","'Want to extend?'")
rep("'先いいよ'","'You go first'");rep("'いやいや、先どうぞ…'","'No no, you go…'");rep("'いやいや…'","'No, really…'");rep("'いえいえ…'","'Nah, you…'")
rep("'…延長で。'","'…Extend.'")
rep("'楽しかった…'","'That was fun…'")
rep("[' 夜に駆ける',' 小さな恋のうた',' 残酷な天使のテーゼ',' マリーゴールド',' 怪獣の花唄',' 糸',' ドライフラワー']","[' Don\\'t Stop Believin\\'',' Sweet Caroline',' Mr. Brightside',' Bohemian Rhapsody',' Wonderwall',' Shallow',' Dancing Queen']")
rep("'♪ 演奏中'","'♪ NOW PLAYING'");rep("`${n}曲目`","`Song #${n}`");rep("'歌っている人：なし'","'Singer: none'")
rep("'歌った曲 0曲 · 流れた曲 24曲'","'Songs sung 0 · Songs played 24'");rep("'歌った曲 0曲 · 延長 1回'","'Songs sung 0 · Extensions 1'")
rep("'旅行行こうよ！'","'Let\\'s take a trip!'");rep("'行こう！！'","'Yes!!'")
rep("'コンビニ'","'DELI'")
rep("'旅行、楽しかったね。'","'That trip was so fun.'");rep("'うん…'","'Yeah…'")
rep("[['沖縄のホテル','#7fd0ff'],['京都の町家宿','#f2b07a'],['箱根の温泉旅館','#9ad6a8'],['北海道のペンション','#cfe3ff'],['ソウルのホテル','#ffb8c8'],['台湾のホテル','#ffd27a'],['金沢の宿','#d6c2ff'],['軽井沢のコテージ','#b8e6c8']]",
 "[['Maui beach resort','#7fd0ff'],['Vermont cabin','#f2b07a'],['Napa wine inn','#9ad6a8'],['Banff mountain lodge','#cfe3ff'],['Paris hotel','#ffb8c8'],['Tokyo hotel','#ffd27a'],['Savannah B&B','#d6c2ff'],['Lake Tahoe cottage','#b8e6c8']]")
rep("<span>お気に入りの宿</span><b id=\"fc\">♡ 0件</b>","<span>Saved stays</span><b id=\"fc\">♡ 0</b>")
rep("`♡ ${n}件`","`♡ ${n}`")
rep("'3か月後 · 「冒険家」の旅行先：近所'","'3 months later · The \"Adventurer\" destination: the neighborhood'")
rep("'お気に入りの宿 87件 · 移動距離 1.2km'","'Saved stays 87 · Distance traveled 0.7 mi'")
rep("'今日なにする？'","'What should we do today?'")
rep("'…おうち？'","'…Stay in?'")
rep("'今日のデート、最高だったね'","'Today was the best date'");rep("'うん、過去イチ'","'Yeah, best ever'")
rep("`現在 ${hh2}:${mi}`","`Now ${hh2}:${mi}`")
rep("'外出 0分 · 会話 3回 · 満足度 100%'","'Outside 0 min · Talked 3 times · Satisfaction 100%'")
rep("[['ブレンド','450'],['カフェラテ','500'],['クリームソーダ','600'],['プリン','400']]","[['Drip','3.00'],['Latte','4.50'],['Cream soda','4.00'],['Pudding','3.50']]")
rep("'¥'+m[1]","'$'+m[1]")
S=re.sub(r"const LIKE=\[.*?\];","const LIKE=['Your eyes crinkle when you laugh','You\\'re kind to waiters','You match my walking pace','We like the same songs','Your voice when you answer','Your bedhead (so cute)','How you enjoy your food','The sunset photos you send','How politely you say goodnight','Your warm hands','How you talk to cats','Your tiny sneezes','You lent me your umbrella','Your handwriting','Your texting sticker game','You extend the karaoke','Your sleepy voice','How well you listen','You share new snacks with me','You\\'re happy lying around with me','Your sock patterns','Your laugh','Everything','Everything','Everything'];",S,count=1,flags=re.S)
rep("<h3>さみしかったこと</h3><p>昨日、返信が遅くてさみしかった。</p><h3 id=\"lh\" style=\"margin-top:40px\">好きなところ</h3>","<h3>What hurt</h3><p>You replied late yesterday.</p><h3 id=\"lh\" style=\"margin-top:40px\">Things I love</h3>")
rep("<h3>さみしかったこと</h3><p>昨日、返信が遅くてさみしかった。</p><h3 style=\"margin-top:40px\">好きなところ</h3>","<h3>What hurt</h3><p>You replied late yesterday.</p><h3 style=\"margin-top:40px\">Things I love</h3>")
rep("<h3>好きなところ（つづき）</h3>","<h3>Things I love (cont.)</h3>")
rep("`気まずい沈黙 ${Math.min(40,Math.round(5+t*14))}分`","`Awkward silence ${Math.min(40,Math.round(5+t*14))} min`")
rep("'手紙で伝えることにした'","'Decided to write it down'")
rep("'不満 1行 · 好きなところ 便箋3枚'","'Complaints: 1 line · Things I love: 3 pages'");rep("'ケンカの原因：忘れた'","'Reason for the fight: forgot'")
rep("'50年後'","'50 YEARS LATER'")
rep("'出会って50年 · ゴロゴロした時間 測定不能'","'Together 50 years · Time spent lying around: unmeasurable'");rep("'出会って50年'","'Together 50 years'")
rep("あなたのまわりの<br><span style=\"color:${C_W}\">ISFP</span>カップルも、<br>こんな感じ？","Is your<br><span style=\"color:${C_W}\">ISFP</span> couple<br>like this?")
rep("コメントでタグ付けしてね！","Tag them in the comments!")
open('scenes.js','w',encoding='utf8').write(S)
H=open('head.html',encoding='utf8').read()
H=H.replace('Noto Sans CJK JP','Inter')
H=H.replace("font-size:62px;line-height:1.32;letter-spacing:0px;word-break:keep-all","font-size:56px;line-height:1.3;letter-spacing:-0.5px;word-break:normal")
open('head.html','w',encoding='utf8').write(H)
T=open('top.js',encoding='utf8').read()
T=re.sub(r'const CAPS=\{.*?\n\};','''const CAPS={
 "0":["What if an ISFP boyfriend\\nand an ISFP girlfriend\\nwere a couple?","First date.\\nThey both showed up\\n30 minutes early.","But going in first\\nfelt too embarrassing,","so they both hid.","Behind the same pillar."],
 "1":["Even at karaoke, neither\\nof them wants to sing first.","Two hours. 24 songs queued.\\nZero songs sung.","And they even extended."],
 "2":["\\"Let's take a trip!\\"\\nThey both say it, thrilled.","They saved 87\\nplaces to stay.","Three months later, they took\\na walk around the neighborhood\\nand said,","\\"That trip was so fun.\\""],
 "3":["On date day at home,\\nsix hours of just lying around.","They talked three times.","And both call it\\nthe best date ever."],
 "4":["When they fight, neither\\nof them can say a word.","So they decided to\\nwrite it all in a letter.","But the complaint was one line.\\nThe things they love?\\nThree pages."],
 "5":["Fifty years later,\\ntheir dates haven't changed.","And every single time,\\nit's still the best date ever."]
};''',T,flags=re.S)
T=T.replace('[JP] 相性編: ISFP彼氏 × ISFP彼女 (한 커플 시점, 일본어판 — 한국판 대본 v2.4 기반 새로 제작)','[EN] ISFP × ISFP couple (영어판, 일본판 코드 기반)')
open('top.js','w',encoding='utf8').write(T)
