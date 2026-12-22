# INTJ x ISFP couple: on-screen text EN -> JA (woong_if). Run once on the English copies.
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
sub('head.html', [("'Inter','Noto Sans CJK KR'", "'Noto Sans CJK JP'"), ('"Inter","Noto Sans CJK KR"', '"Noto Sans CJK JP"'),
  ("font-size:62px;line-height:1.32;letter-spacing:-1px;word-break:keep-all}", "font-size:60px;line-height:1.32;letter-spacing:-1px;white-space:pre-line}")])
sub('scenes.js', [
 ('<div class="tag">WHAT IF</div>', '<div class="tag">もしも</div>'),
 ('top:510px;color:#fff">were a couple?</div>', 'top:510px;color:#fff">カップルなら？</div>'),
 ('style="font-size:112px;top:510px;color:#fff"', 'style="font-size:130px;top:510px;color:#fff"'),
 ("'Your 5-year plan?'", "'5年後、どうしたい？'"),
 ("'1 yr → 3 yrs → 5 yrs ★'", "'1年 → 3年 → 5年 ★'"),
 ("'(…what for dinner?)'", "'(…夜ごはん何にしよう)'"),
 ("'Ooh, a cat!!'", "'あっ、猫！！'"),
 ("'1 five-year question · lost to a cat in 3 sec'", "'5年計画の質問 1つ · 猫に負けるまで 3秒'"),
 ("'SPRING FLORIST'", "'花屋 はるひ'"),
 ("'Take my photo!'", "'撮って！'"),
 ("'Head cut off'", "'頭が見切れてる'"), ("'Feet cut off'", "'足が見切れてる'"), ("'ID photo'", "'証明写真'"),
 ("'Photos taken: 30 · Keepers: 0'", "'撮った写真 30枚 · 使える写真 0枚'"),
 ("'Well?'", "'どう？'"), ("'…Delicious.'", "'……おいしい。'"), ("labelSprite('Seconds'", "labelSprite('おかわり'"),
 ("INTJ brain · feedback.txt", "INTJの脳内 · 感想.txt"),
 ("'Salt: <b>2.3x</b> the limit'", "'塩分: 基準の<b>2.3倍</b>'"), ("'Tofu: structural collapse'", "'豆腐: 形が崩壊'"), ("'Fixes: 3 ▼'", "'改善案: 3件 ▼'"),
 ("'Honesty deleted: 1 · Water drunk: 3L'", "'正論 削除 1回 · 飲んだ水 3L'"),
 ("INTJ's bag</div>", "INTJの荷物</div>"), ("ISFP's bag</div>", "ISFPの荷物</div>"),
 ("Packing list<span", "持ち物チェック<span"),
 ("'Passport'", "'パスポート'"), ("'Charger'", "'充電器'"), ("'Power bank'", "'モバイルバッテリー'"), ("'Meds'", "'常備薬'"), ("'Umbrella'", "'傘'"), ("'Power strip'", "'延長コード'"), ("'Wet wipes'", "'ウェットティッシュ'"),
 ("Packing<span>2 items</span>", "持ち物<span>2個</span>"),
 ("</span>Film camera</div>", "</span>フィルムカメラ</div>"), ("</span>Snacks</div>", "</span>お菓子</div>"),
 ("'Battery 1%'", "'電池 1%'"), ("'Tummy ache…'", "'お腹いたい…'"),
 ("'The sea'", "'海'"), ("'First meal'", "'最初のごはん'"), ("'Smiling INTJ (rare)'", "'笑ってるINTJ（レア）'"), ("'Stray cat we met'", "'道で会った猫'"),
 ("'47 items vs 2 items'", "'持ち物 47個 vs 2個'"),
 ("'47 items packed · 300 photos kept'", "'持ち物 47個 · 撮った写真 300枚'"),
 # S4 (cut from the video)
 ("'(Give them space to think)'", "'(ひとりで考える時間をあげよう)'"), ("'(They\\'d be annoyed if I texted first…)'", "'(先に連絡したら迷惑かな…)'"),
 ("'Typing…'", "'入力中…'"), ("'Sorry'", "'ごめん'"), ("'Cold war 72 hrs · apologies 0.1 sec apart'", "'冷戦72時間 · 謝罪の差 0.1秒'"),
 ("`No contact: day ${day}`", "`連絡なし ${day}日目`"),
 # S5
 ("'DAY 365 · Anniversary trip'", "'365日目 · 1周年旅行'"), ("Perfect shot (by INTJ)", "最高の1枚（INTJ撮影）"),
 (">Search history</div>", ">検索履歴</div>"),
 ("'how to take girlfriend photos'", "'彼女 写真 上手な撮り方'"), ("'best photo composition'", "'映える 構図'"), ("'make legs look longer'", "'脚 長く見える 撮り方'"),
 ("'what is low angle'", "'ローアングル とは'"), ("'backlight photo settings'", "'逆光 写真 設定'"), ("'bad at photographing gf'", "'彼女 写真 下手 彼氏'"),
 ("'rule of thirds'", "'三分割構図'"), ("'sunset photo time'", "'夕焼け 撮影 時間'"), ("'phone camera grid'", "'スマホ カメラ グリッド'"),
 ("'how to photograph the sea'", "'海 写真 きれいに撮る'"),
 ("['Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb']", "['3月','4月','5月','6月','7月','8月','9月','10月','11月','12月','1月','2月']"),
 ("'Keepers: 0 → 1 perfect shot'", "'使える写真 0枚 → 最高の1枚'"), ("`Same search: ${n}x`", "`同じ検索 ${n}回`"),
 ("Do you know any<br><span style=\"color:${C_J}\">INTJ</span>×<span style=\"color:${C_W}\">ISFP</span><br>couples?</div>", "身近な<span style=\"color:${C_J}\">INTJ</span>×<span style=\"color:${C_W}\">ISFP</span>の<br>カップル、<br>いますか？</div>"),
 ("Tag them in the comments!", "コメントでタグ付けしてね！"),
 ("'photo zone'", "'フォトスポット'"),
])
