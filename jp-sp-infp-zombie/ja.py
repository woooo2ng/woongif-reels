# 영어판 INFP 좀비편 화면 글씨 → 일본어 일괄 교체 (woong_if #27)
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0:
            print('MISSING', path, repr(a[:80])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)

TIT_EN = 'INFP × ZOMBIES</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:${C_T}">was INFP</div><div class="title3 out">and zombies attacked?</div>'
TIT_JA = 'INFP × ゾンビ編</div><div class="title1 out">もし世界中が</div><div class="title2 out" style="color:${C_T}">INFPで、</div><div class="title3 out">ゾンビが襲ってきたら？</div>'

sub('scenes.js', [
 (TIT_EN, TIT_JA),
 ("'RESCUE'", "'救助隊'"), ("'SHELTER'", "'避難所'"), ("'STAFF ID'", "'社員証'"),
 ("'Imagined <b>backstory</b>'", "'想像した<b>過去</b>'"),
 ("['Collapsed building · carrying a kid','Last civilian inside the shelter','Left outside, alone']", "['崩れたビルで、子どもを背負って','最後のひとりを避難所へ','外に、ひとり残された']"),
 ("'Attacks: <b>0</b>'", "'攻撃：<b>0</b>回'"), ("'Backstories: <b>1,204</b>'", "'想像した過去：<b>1,204</b>編'"),
 ("'Bitten: <b>47</b> · Not bitten: <b>1</b>'", "'かまれた<b>47</b>人／かまれてない<b>1</b>人'"),
 ("const q='why zombies won\\'t bite me';", "const q='ゾンビ かまれない 理由';"),
 ("'<b style=\"color:#4a6fb5\">r/zombies</b> Why am I the only one not bitten?<br><span style=\"color:#888\">↳ maybe you just taste bad?</span><br><br><b style=\"color:#4a6fb5\">r/zombies</b> Are zombies picky eaters?'",
  "'<b style=\"color:#4a6fb5\">質問広場</b> ゾンビにかまれないのは、なぜ？<br><span style=\"color:#888\">↳ 味がまずいからでは？</span><br><br><b style=\"color:#4a6fb5\">質問広場</b> ゾンビって好き嫌いある？'"),
 ("['Work stuff','Friend stuff','Crush stuff','Childhood stuff','Mom stuff','MBTI stuff']", "['仕事の話','友だちの話','推しの話','子どものころの話','お母さんの話','MBTIの話']"),
 ("'Rope: <b>40 ft</b> · Duct tape: <b>3 rolls</b>'", "'ロープ<b>12m</b>・ガムテープ<b>3本</b>'"),
 ("chip('AM 2:00',200)", "chip('午前2:00',200)"), ("`AM ${hr}:00`", "`午前${hr}:00`"),
 ("'Talking: <b>6 hrs</b>'", "'話した時間：<b>6時間</b>'"),
 ("'Zombie replies: Urgh <b>1,312</b>'", "'ゾンビの返事「うあ」<b>1,312</b>回'"),
 ("'Escape attempts: <b>48</b>'", "'脱走未遂：<b>48</b>回'"),
 ("x.fillText('urgh',94,40)", "x.fillText('うあ',94,40)"),
 ("nameTag(z,'Mochi')", "nameTag(z,'もち')"),
 ("signTex('ZOMBIE THERAPY','#9b6bff','#ffffff',900,180,80)", "signTex('ゾンビ相談所','#9b6bff','#ffffff',900,180,100)"),
 ("signTex('3,000 WAITING','#ff5a7a','#ffffff',600,160,58)", "signTex('3,000人待ち','#ff5a7a','#ffffff',600,160,72)"),
 ("'Venting per zombie: <b>14 hrs/day</b>'", "'ゾンビ1体あたり<b>1日14時間</b>'"),
 ("signTex('FREE CURE · GET VACCINATED','#e2332d','#ffffff',900,180,56)", "signTex('治療薬 無料接種中！','#e2332d','#ffffff',900,180,76)"),
 ("'1 YEAR LATER'", "'1年後'"),
 ("'Cure sign-ups: <b>0</b>'", "'治療薬の接種希望：<b>0</b>人'"),
 ("'Which type is next?'", "'次のゾンビ編は何タイプ？'"), ("'Tell us in the comments'", "'コメントで教えてね'"),
 ("'…wait. <b>That vest…?</b>'", "'…待って。<b>あのベスト…？</b>'"),
])
sub('top.js', [
 ("n1:[''],h1:['Come on…!'],h2:['(inner voice) …Wait.','That vest… he\\'s a rescue worker.'],h3:['…Did you get like this','saving us? Did you??'],",
  "n1:[''],h1:['えいっ！'],h2:['（心の声）…待って。','あのベスト…\\n救助隊の人だ。'],h3:['ぼくたちを助けようとして、\\nこうなっちゃったんですか？','そうなんですよね？'],"),
 ("n2:['This country gave every zombie','a tragic backstory','before swinging.'],z1:['Uurgh!!'],",
  "n2:['みんな、殴る前に、\\nゾンビひとりひとりの','泣ける過去を想像しちゃって。','けっきょく、\\nだれも殴れなかった。'],z1:['うあぁぁっ！！'],"),
 ("y1:['Why am I not getting bitten..?'],y2:['(inner voice) Why just me…?','Do I taste bad…?'],n3:['Some people were actually','upset they didn\\'t get bitten.'],",
  "y1:['なんで私、\\nかまれないの…？'],y2:['（心の声）なんで私だけ…？','私って、まずいのかな？'],n3:['かまれなかったことに、\\n本気で落ち込む人がいた。'],"),
 ("y3:['I had kind of a rough day…'],z2:['…Uurgh.'],y4:['…Yeah.','You too?'],y5:['Everyone just interrupts to give advice…','but you actually listen.'],",
  "y3:['ちょっと今日、\\nしんどいことがあって…'],z2:['…うあぁ。'],y4:['…そっか。','あなたも？'],y5:['みんな、話の途中で\\nアドバイスしてくるのに…','あなただけだよ、\\nちゃんと聞いてくれるの。'],"),
 ("n4:['Someone who listens to your whole story.','The one thing INFPs','were looking for all along.'],",
  "n4:['最後まで話を聞いてくれる人。','INFPがずっと探してたのは、\\nたったそれだけだった。'],"),
 ("h4:['Mochi,','will you hear me out…?'],z3:['…Uurgh.'],n5:['Zombies weren\\'t patients anymore.','They were therapists.'],",
  "h4:['もち、','ちょっと聞いてくれる？'],z3:['…うあぁ。'],n5:['ゾンビはもう、\\n敵でも患者でもない。','カウンセラーだった。'],"),
 ("k1:['A cure has been developed!','Sign up now!'],h5:['…So, I\\'ve got something','on my mind, Rescue Guy.'],n6:['One year into the outbreak.','A cure was invented.','And nobody wants it.'],",
  "k1:['治療薬が完成しました。','希望の方は、\\n無料で接種を受けられます。'],h5:['…あの、救助隊さん。','じつはちょっと、\\n悩みがあって…'],n6:['一年たっても、','治療薬を打つ人は、ゼロ人。'],"),
 (".title1{top:320px;font-size:118px}", ".title1{top:320px;font-size:108px}"),
 (".title2{top:450px;font-size:156px;letter-spacing:-4px}", ".title2{top:455px;font-size:150px;letter-spacing:-4px}"),
 ("top:640px;font-size:78px;letter-spacing:-2px}", "top:640px;font-size:74px;letter-spacing:-1px}"),
 (".endt1{position:absolute;left:0;right:0;text-align:center;top:560px;font-size:92px;white-space:nowrap}", ".endt1{position:absolute;left:0;right:0;text-align:center;top:560px;font-size:80px;white-space:nowrap}"),
])
