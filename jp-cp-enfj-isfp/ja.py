# ENFJ x ISFP couple: on-screen text EN -> JA (woong_if). Run once on the English copy.
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        if s.count(a) == 0: print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
sub('head.html', [("font-family:'Inter','Noto Sans CJK KR'", "font-family:'Noto Sans CJK JP'"), ("const FONT='\"Inter\",\"Noto Sans CJK KR\"'", "const FONT='\"Noto Sans CJK JP\"'")])
sub('base.js', [('<div class="tag">WHAT IF</div>', '<div class="tag">相性編</div>'),
 ('font-size:132px;top:300px;letter-spacing:-4px"><span style="color:${C_E}">ENFJ</span><span style="font-size:90px">♂</span>×<span style="color:${C_W}">ISFP</span><span style="font-size:90px">♀</span>',
  'font-size:118px;top:285px;letter-spacing:-2px"><span style="color:${C_E}">ENFJ</span><span style="font-size:76px">彼氏</span>×<span style="color:${C_W}">ISFP</span><span style="font-size:76px">彼女</span>'),
 ('font-size:108px;top:450px;color:#fff">were a couple?</div>', 'font-size:124px;top:415px;color:#fff">カップルなら？</div>')])
sub('scenes.js', [
 ('"Inter","Noto Sans CJK KR"', '"Noto Sans CJK JP"'),
 ("x.fillText('TAIYAKI',w/2,h/2)", "x.fillText('たい焼き',w/2,h/2)"),
 ("'ISFP ♥ DAY 100'", "'ISFP ♥ 100日'"),
 ("'…Just us next time?'", "'…次は二人きりで'"),
 ("'Clapped: 23 · Wants to hide: 1'", "'拍手した人 23人・隠れたい人 1人'"),
 ("['Your hair looks great','Love your voice','Your hands are so cute','Best smile ever']", "['今日の髪、かわいいね','声いいね','手がほんとかわいい','笑顔最高だよ']"),
 ("'Oh, stop~'", "'いやいや〜'"),
 ("'Outside: \"stop\" · Inside: 3 hrs replay'", "'表:「いやいや」・裏: 3時間リプレイ'"),
 ("'Gift Shop · Afternoon Garden'", "'雑貨屋・午後の庭'"),
 ("'Wow, did you make this?'", "'これ、手作りですか？'"),
 ("'Oh yes~! How did you know?'", "'えっ、よく分かりましたね〜！'"),
 ("'Followed ✔'", "'相互フォロー ✔'"), ("'Free postcard ♥'", "'おまけポストカード ♥'"),
 ("'ISFP: 3 yrs a regular · 0 words'", "'ISFP 常連3年・会話0回'"),
 ("'ENFJ: 5 min · follow + freebie'", "'ENFJ 5分・フォロー+おまけ'"),
 ("'What did you eat for lunch?'", "'お昼、何食べた？'"), ("'Walk after work?'", "'仕事終わりに散歩する？'"),
 ("'Busy day?'", "'今日いそがしかった？'"), ("'How was your day?'", "'今日どうだった？'"),
 ("add(0,'k.',true)", "add(0,'うん。',true)"),
 ("ISFP reply decoder <span>ENFJ notes</span>", "ISFPの返信 解読表 <span>ENFJメモ</span>"),
 ("['yup hehe','happy','#2a8a5a'],['yup!','excited','#2a8a5a'],['yup...','tired','#8a6a2a'],['k.','ALERT','#e2455a']", "['うんふふ','ご機嫌','#2a8a5a'],['うん！','ノリノリ','#2a8a5a'],['うん…','お疲れ','#8a6a2a'],['うん。','緊急','#e2455a']"),
 (">ALERT!!</div>", ">緊急！！</div>"),
 ("'yup hehe'", "'うんふふ'"), ("'yup!'", "'うん！'"), ("'yup...'", "'うん…'"),
 ("'Hot taiyaki'", "'たい焼き'"), ("'huff… huff…'", "'はぁ…はぁ…'"), ("'…How did you know?'", "'…なんで分かったの？'"),
 ("'1-letter reply · 12 min away'", "'返信2文字・到着まで12分'"), ("'Arriving in '+Math.min(12,Math.floor(lt/0.11))+' min'", "'到着まで'+Math.min(12,Math.floor(lt/0.11))+'分'"),
 ("'No new notifications'", "'新着通知なし'"), ("'…Everyone must be busy?'", "'…みんな、いそがしいのかな？'"),
 ("'SURPRISE!'", "'サプライズ！'"), ("'…Thought you would like it.'", "'…喜ぶと思って。'"),
 ("'ENFJ birthday · messages: 0'", "'ENFJの誕生日・連絡 0件'"),
 ("'Calls ISFP made: '+Math.min(21,1+Math.floor((t-CNT)/0.045))", "'ISFPがかけた電話 '+Math.min(21,1+Math.floor((t-CNT)/0.045))+'件'"),
 ("'Calls ISFP made: 1'", "'ISFPがかけた電話 1件'"),
 ("'ISFP hosts first party ever'", "'ISFP 人生初のパーティー主催'"),
 ('Do you know any<br><span style="color:${C_E}">ENFJ</span>×<span style="color:${C_W}">ISFP</span><br>couples?', 'まわりの<br><span style="color:${C_E}">ENFJ</span>×<span style="color:${C_W}">ISFP</span><br>カップルはどう？'),
 ('>Tag them in the comments!<', '>コメントでタグしてね！<'),
])
sub('scenes.js',[("'HAPPY BIRTHDAY'","'おめでとう'")])
sub('top.js', [("// ===== 궁합편: ENFJ♂ × ISFP♀ 커플이라면? (한 커플 시점) =====", "// ===== 相性編 ENFJ彼氏 × ISFP彼女 (JP) =====")])
import json,re
CAPS={"0":["ENFJの彼氏と\nISFPの彼女が\n付き合ったら？","付き合って100日目。ENFJは\nカフェのお客さん全員を巻き込んで\nサプライズを企画しました。","ISFPは、うれしかった。","そして、\n地面に潜りたかった。"],
"1":["ENFJは、息をするように\n褒めます。","ISFPはそのたびに\n「いやいやいや〜」と言うけど、\n家に帰って三時間かみしめます。"],
"2":["ISFPが三年通っている雑貨屋さんに、\n初めてENFJを連れていきました。","ISFPは店主さんと\n一言も話したことがないのに、\nENFJは五分で相互フォローになって\nおまけまでもらいました。"],
"3":["ISFPの返信は、いつも「うん」。","でもENFJは、その二文字だけで\n気持ちが全部わかります。","ある日、「うん。」が届きました。","ENFJは十二分後、\nあつあつのたい焼きを持って\n玄関の前にいました。"],
"4":["みんなの誕生日を祝うENFJなのに、\n自分の誕生日は\n誰からも連絡がありませんでした。","…みんな、いそがしいのかな？","その日、人が多いのが\n一番苦手なISFPが、\n初めてパーティーを開きました。","みんなを誘うために\n電話を二十一回もかけたそうです。"],
"5":["まわりのENFJとISFPの\nカップルは、どうですか？","コメントでタグしてね！"]}
s=open('top.js',encoding='utf8').read()
pass
s=re.sub(r'const CAPT=\{.*?\};\n', 'const CAPT='+json.dumps({str(i):v for i,v in enumerate(json.load(open('capt.json')))})+';\n', s, count=1)
open('top.js','w',encoding='utf8').write(s)
