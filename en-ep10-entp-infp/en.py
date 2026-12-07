# 일본어판 jp-ep10-entp-infp 코드 → 영어판 글씨 교체 (한 번 실행). 자막 시작 시각은 build_voice.py가 만든 capt.json
import re, json
def rep(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: raise SystemExit(f'NOT FOUND in {f}: {a[:70]}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s)
rep('head.html', [("font-family:'Noto Sans CJK JP',sans-serif;", "font-family:'Inter',sans-serif;"),
 ("letter-spacing:0px;word-break:keep-all;white-space:pre-line}", "letter-spacing:-0.5px;word-break:normal;white-space:pre-line}"),
 ("const FONT='\"Noto Sans CJK JP\"';", "const FONT='\"Inter\"';")])
CAPS = {
 0: ["What if an ENTP boyfriend\nand an INFP girlfriend\nstarted dating?", "\"What would you do\nif I turned into a bug?\"", "Before answering, the ENTP\nfires back twenty questions.", "Since when? Can you talk?", "He checks every condition.\nThen, finally, he answers.", "\"…I'd keep you.\""],
 1: ["An INFP can't just\nchange a profile pic.", "She picks 47 candidates\nand agonizes for three days.", "Then the ENTP\nglances at it.", "\"They all look the same.\"", "Hurt, the INFP deleted her\nprofile pic that night.", "Seeing the blank default icon,\nthe ENTP felt guilty."],
 2: ["An ENTP shows love\nby teasing.", "And an INFP has\nthe cutest reactions.", "So honestly,\nthey're a perfect match."],
 3: ["An INFP can write a whole\nnovel from one period.", "Boredom, a breakup,\ngrowing old with three cats.\nShe went through all of it.", "The ENTP was just using\nvoice-to-text while driving."],
 4: ["An ENTP has\nway too many plans.", "The INFP says,\n\"It's fine!\"", "But quietly, she keeps a tally\nof every little hurt.", "The ENTP genuinely\nthinks she's fine."],
 5: ["When it comes to \"what ifs,\"\nneither of them ever stops.", "\"What if only the two of us\nwere left on Earth?\"", "By 4 AM, they've founded\na country together."],
 6: ["An ENTP can win\nany argument.", "But with an INFP,\nhe loses on purpose.", "And the INFP remembers the\nsneakers he mentioned once,\nthree months ago.", "Then she buys them for him."],
}
CAPT = json.load(open('capt.json'))
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const CAPS=\{.*?\};", lambda m: 'const CAPS=' + json.dumps({str(k): v for k, v in CAPS.items()}, ensure_ascii=False) + ';', s, count=1)
s = re.sub(r"const CAPT=\{.*?\};", lambda m: 'const CAPT=' + json.dumps({str(i): CAPT[i] for i in range(7)}) + ';', s, count=1)
s = s.replace("// ===== [JP] #010 相性編: ENTP彼氏 × INFP彼女 (한 커플 시점, 일본어판) =====", "// ===== [EN] #010 couples edition: ENTP boyfriend × INFP girlfriend (한 커플 시점, 영어판) =====")
open('top.js', 'w', encoding='utf-8').write(s)
rep('scenes.js', [
 ('style="font-size:136px;top:500px;color:#fff">カップルなら？</div>', 'style="font-size:104px;top:520px;color:#fff">were a couple?</div>'),
 ("titleUI('相性編')", "titleUI('What if')"),
 ("'もし私が虫になったら？'", "'What if I was a bug?'"),
 ("['いつから？','しゃべれる？','見分けつく？','サイズは？','飛べる？','元に戻る？','何食べるの？','何匹？']", "['Since when?','Can you talk?','Which bug?','How big?','Can you fly?','Turn back?','What do you eat?','How many?']"),
 ("'飼うよ。'", "'I\\'d keep you.'"),
 ("`逆質問 ${n}個`:t<ANS?'条件チェック中…':'条件チェック完了 ✔'", "`Follow-up Qs ${n}`:t<ANS?'Checking conditions…':'Conditions checked ✔'"),
 ("'これどう？'", "'How about this?'"), ("'全部同じじゃん？'", "'All the same?'"),
 ("'アイコンなし'", "'No photo'"), ("'…俺のせい？'", "'…did I do that?'"),
 ('アイコン候補 <span id="pc" style="margin-left:14px;color:#8a63e8">0枚</span>', 'Profile pic ideas <span id="pc" style="margin-left:14px;color:#8a63e8">0</span>'),
 ("‹ プロフィール編集", "‹ Edit Profile"), ("ステータスメッセージなし", "No status message"), ("アイコンを削除", "Delete profile photo"),
 ("pc.textContent=`${n}枚`", "pc.textContent=`${n}`"),
 ("`アイコン選び ${day}日目`", "`Profile pic · Day ${day}`"),
 ("'候補47枚から選び中':'悩んだ3日 → ひと言1秒'", "'Choosing from 47':'3 days of agony → 1 sec'"),
 ("'その夜 23:48'", "'That night · 11:48 PM'"),
 ("`翌日 · ENTPの反省度 ${", "`Next day · ENTP guilt ${"),
 ("['カフェ','パン屋','花屋','本屋','雑貨','ケーキ','古着','スイーツ']", "['Cafe','Bakery','Florist','Books','Gifts','Cakes','Vintage','Sweets']"),
 ("bT('拗ねてる？'", "bT('You pouting?'"), ("bF('違う！'", "bF('I\\'m not!'"), ("'ふん'", "'Hmph'"),
 ("TL=['拗ねてる？','拗ねてんじゃんｗ','あ、拗ねた〜','絶対拗ねてる'],FL=['違う！','拗ねてないし！','違うってば！！','ふんっ！']", "TL=['You pouting?','Oh, you ARE pouting','Aw, she\\'s pouting~','Definitely pouting'],FL=['I\\'m not!','I\\'M NOT POUTING!','I said no!!','Hmph!']"),
 ("`からかい ${k+1}回目`:'リアクションのかわいさ 100%'", "`Teasing · round ${k+1}`:'Reaction cuteness 100%'"),
 ("'かわいすぎｗ'", "'So cute lol'"), ("'…ｗ'", "'…lol'"), ("'相性ぴったり ✔'", "'Perfect match ✔'"),
 ("[['倦怠期…？','#ffffff'],['別れ話…？','#e9e2ff'],['猫3匹と老後','#ffe9f1']]", "[['Boredom…?','#ffffff'],['Breakup…?','#e9e2ff'],['Old with 3 cats','#ffe9f1']]"),
 ("'音声入力：「わかった。」'", "'Voice-to-text: \"Okay.\"'"),
 ("[['3日前','おけｗｗ'],['昨日','わかった〜！'],['昨日','うんうん、いいよ♥']]", "[['3 days ago','lol ok'],['Yesterday','okay!!'],['Yesterday','sure, sounds good ♥']]"),
 ('<div class="dv">今日</div>', '<div class="dv">Today</div>'),
 ('わかった<span class="dot">。', 'Okay<span class="dot">.'),
 ('<span class="tm">21:12</span>', '<span class="tm">9:12 PM</span>'),
 ("'いつものテンション 100% → 今日 0%':`妄想シナリオ #${sc} · ${sc*40}分経過`", "'Usual \"!!!\" 100% → today 0%':`Overthinking #${sc} · ${sc*40} min in`"),
 ("'同じころ · 運転中'", "'Meanwhile · driving'"),
 ("'生'", "'BAR'"), ("'酒'", "'BEER'"),
 ("'さみしさノート 15'", "'Hurt Notebook 15'"),
 ("['飲み会','フットサル','勉強会','サークル','誕生日会']", "['Happy Hour','Pickup Soccer','Study Group','Club Night','Birthday']"),
 ("'遅れてごめん！'", "'Sorry I\\'m late!'"), ("'大丈夫だよ〜！'", "'It\\'s fine~!'"), ("'お、大丈夫だって ✔'", "'Cool, she\\'s fine ✔'"),
 ("`さみしさノート ${c}`", "`Hurt Notebook ${c}`"),
 ("'もし地球にふたりだけ残ったら？'", "'What if it\\'s just us?'"),
 ("'ふたりの国'", "'Our Land'"), ("'建国 ✔'", "'Founded ✔'"),
 ("`午前${t>FL+0.6?4:h}時 · 通話中`", "`${t>FL+0.6?4:h} AM · on the phone`"),
 ("['その1','その2','その3']", "['#1','#2','#3']"),
 ("bT('俺が悪かった'", "bT('My bad.'"), ("'限定'", "'LIMITED'"),
 ("'口ゲンカ · ENTP勝率 99%':'勝率99% → わざと負け'", "'ENTP win rate 99%':'Loses on purpose ✔'"),
 ("'数日後':'3か月前の何気ないひと言'", "'A few days later':'Said once, 3 months ago'"),
 ('あなたのまわりの<br><span style="color:${C_T}">ENTP</span>×<span style="color:${C_F}">INFP</span><br>カップルはどう？', 'What about the<br><span style="color:${C_T}">ENTP</span>×<span style="color:${C_F}">INFP</span> couples<br>around you?'),
 ('>コメントでタグしてね！<', '>Tag them in the comments!<'),
])
