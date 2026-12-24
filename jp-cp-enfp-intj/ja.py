# ENFP x INTJ couple: on-screen text EN -> JA (woong_if). Run once on the English copies.
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
sub('head.html', [("'Inter','Noto Sans CJK KR'", "'Noto Sans CJK JP'"), ('"Inter","Noto Sans CJK KR"', '"Noto Sans CJK JP"'),
  ("font-size:62px;line-height:1.32;letter-spacing:-1px;word-break:keep-all}", "font-size:57px;line-height:1.32;letter-spacing:-1px;white-space:pre-line}")])
sub('base.js', [('<div class="tag">WHAT IF</div>', '<div class="tag">もしも</div>'),
 ('top:510px;color:#fff">were a couple?</div>', 'top:510px;color:#fff">カップルなら？</div>'),
 ('style="font-size:112px;top:510px;color:#fff"', 'style="font-size:124px;top:510px;color:#fff"')])
sub('helpers.js', [("fillText('Bun'", "fillText('たい焼き'")])
sub('chars.js', [("text='INVISIBLE MODE'", "text='透明人間モード'"), ("fillText('HEAT'", "fillText('カイロ'")])
sub('scenes.js', [
 ("fillText('JELLY'", "fillText('ゼリー'"),
 ("[['Americano','4.5'],['Latte','5.0'],['Berry cake','6.5'],['Croffle','5.5']]", "[['アメリカーノ','450'],['カフェラテ','500'],['いちごケーキ','650'],['クロッフル','550']]"),
 ("['What is your MBTI?!','This cake is insane!!','Last night in my dream!!','hahahaha','Do you like cats?!']", "['MBTIなに？！','このケーキやばい！！','昨日の夢でね！！','笑笑笑笑','猫好き？！']"),
 ("'CAFE COZY'", "'カフェ ふわり'"),
 ("fillText('TODAY',w/2,40);c.fillText('CAKE',w/2,66)", "fillText('今日の',w/2,40);c.fillText('ケーキ',w/2,66)"),
 ("fillText('Berry ♥',w/2,100)", "fillText('いちご ♥',w/2,100)"),
 ("bE('Cold, huh~? Sit on this'", "bE('寒いでしょ〜？これ敷いて'"),
 ("bW('(…second date approved)'", "bW('(…2回目もあり)'"),
 ("INTJ secret scorecard", "INTJの心の採点表"), ("<span>Talks too much</span>", "<span>話しすぎ</span>"), ("<span>Laughs too loud</span>", "<span>笑い声が大きい</span>"),
 ("<span>12 cake photos</span>", "<span>ケーキの写真12枚</span>"), ("<span>Heat pack for cat</span>", "<span>野良猫にカイロ</span>"), (">Total<", ">合計<"),
 ("chip('First impression 25 · Final 125'", "chip('第一印象 25点 · 最終 125点'"),
 ("bW('I want to be alone today.'", "bW('今日はひとりでいたい。'"),
 ("bE('Okay! I will go invisible!'", "bE('わかった！透明人間になる！'"),
 ("cloudSprite('(…bored)'", "cloudSprite('(…ひま)'"),
 ("bE('What did you eat for dinner?!!'", "bE('ところで夕飯なに食べた？！'"),
 ("chip('Invisible for 4 min 12 sec'", "chip('透明人間 4分12秒'"),
 ("fillText('3-MONTH PASS'", "fillText('3か月会員券'"),
 ("['I am a guitarist now!!','Joined a CrossFit gym!!','I will be a baker!!']", "['ギタリストになる！！','ジム入会した！！','パン屋になる！！']"),
 ("[['Guitar 3 days','#888'],['CrossFit 2 days','#888'],['Baking 4 days','#888']]", "[['ギター 3日','#888'],['ジム 2日','#888'],['パン作り 4日','#888']]"),
 ("▦ Boyfriend hobby survival.xlsx", "▦ 彼氏の趣味 継続期間.xlsx"),
 ("<td>Hobby</td><td>Lasted</td>", "<td>趣味</td><td>続いた日数</td>"),
 ("<td>Guitar</td><td>3 days</td>", "<td>ギター</td><td>3日</td>"), ("<td>CrossFit</td><td>2 days</td>", "<td>ジム</td><td>2日</td>"),
 ("<td>Baking</td><td>4 days</td>", "<td>パン作り</td><td>4日</td>"), ("<td>Average</td><td>3 days</td>", "<td>平均</td><td>3日</td>"),
 ("chip('Hobby avg: 3 days · Dating: day 500'", "chip('趣味は平均3日 · 交際500日目'"),
 ("s1='INTJ (me)',s2t='ongoing · day 500'", "s1='INTJ（私）',s2t='継続中 · 500日目'"),
 ("['Status message',", "['ステータス',"), ("['Profile pic',", "['プロフ画像',"), (">B&amp;W</div>", ">白黒</div>"),
 ("['Story',", "['ストーリー',"), ("♪ Sad song</div>", "♪ 悲しい曲</div>"), ("['Text to a friend',", "['友達へのLINE',"), (">haha it is fine</div>", ">笑 大丈夫</div>"),
 ("[[110,110,'Status …'],[600,110,'B&W pic'],[110,380,'Sad song'],[600,380,'haha fine']]", "[[110,110,'ステータス…'],[600,110,'プロフ白黒'],[110,380,'悲しい曲'],[600,380,'笑 大丈夫']]"),
 ("fillText('Conclusion',0,-24)", "fillText('結論',0,-24)"), ("fillText('Yesterday I was',0,12)", "fillText('昨日のデート中',0,12)"), ("fillText('on my phone',0,46)", "fillText('スマホ見てた',0,46)"),
 ("bW('Sorry about the phone.'", "bW('昨日スマホ見ててごめん。'"), ("bE('…Are you a detective?!'", "bE('…探偵なの？！'"),
 ("chip('Hurt: all social media · Cause: 10 min'", "chip('不満の表現: SNS全部 · 原因特定 10分'"),
 ("'24H STORE'", "'コンビニ'"),
 ("bE('Should I be a YouTuber?!'", "bE('YouTuberやろうかな？！'"), ("bW('Expected subscribers: 1. Me.'", "bW('予想登録者数: 1人。私。'"),
 ("['RIBS','WINGS','FRIES','BEER','COLA','PIE']", "['焼肉','唐揚げ','焼鳥','ビール','ワイン','冷麺']"),
 ("fillText('ANOTHER',w/2,70);c.fillText('ROUND?',w/2,130)", "fillText('もう一杯',w/2,70);c.fillText('いく？',w/2,130)"),
 ("'Dude, you are all talk, lol'", "'お前いつも口だけじゃんw'"),
 ("bW('Nobody roasts my boyfriend but me.'", "bW('うちの彼氏にツッコんでいいのは私だけ。'"),
 ("chip('ENFP roasting rights: INTJ only'", "chip('ENFPへのツッコミ権: INTJ専用'"),
 ("fillText('Final result notice',12,23)", "fillText('最終結果のお知らせ',12,23)"), ("fillText('REJECTED',w/2,150)", "fillText('不合格',w/2,150)"), ("fillText('Unfortunately, not this time…',w/2,195)", "fillText('残念ながら、今回は…',w/2,195)"),
 ("fillText('Plan '+s", "fillText('プラン'+s"),
 ("add(false,'Did you get the results?')", "add(false,'結果出た？')"), ("add(true,'I am fine. Alone tonight.')", "add(true,'大丈夫。今夜はひとりでいる。')"),
 ("chip('Invisible time: 4 min → 4 hours'", "chip('透明人間の時間: 4分 → 4時間'"),
 ("labelSprite('∞ pts'", "labelSprite('∞ 点'"),
 ('Do you know any<br><span style="color:${C_E}">ENFP</span>×<span style="color:${C_W}">INTJ</span><br>couples?', '身近な<br><span style="color:${C_E}">ENFP</span>×<span style="color:${C_W}">INTJ</span>の<br>カップル、いますか？'),
 (">Tag them in the comments!<", ">コメントでタグ付けしてね！<"),
])
