# ISFP zombie episode: on-screen text JP -> EN (woong.if.en)
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        if a not in s:
            print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)

sub('head.html', [("font-family:'Noto Sans CJK JP',sans-serif", "font-family:'Inter','Noto Sans CJK JP',sans-serif"),
  ("word-break:normal;white-space:pre-line}", "word-break:normal;white-space:pre-line}")])
sub('helpers.js', [("const FONT='\"Noto Sans CJK JP\"'", "const FONT='\"Inter\",\"Noto Sans CJK JP\"'"),
  ("'좀비 잡는'", "'ZOMBIE'"), ("'귀요미들'", "'CUTIES'")])
sub('base.js', [("const FONT='\"Noto Sans CJK JP\"'", "const FONT='\"Inter\",\"Noto Sans CJK JP\"'")])
sub('common.js', [("const FONT='\"Noto Sans CJK JP\"'", "const FONT='\"Inter\",\"Noto Sans CJK JP\"'")])
sub('scenes.js', [
 ("ISFP × ゾンビ編", "ISFP × ZOMBIES"), ('<div class="title1 out">もし世界中が</div>', '<div class="title1 out">What if everyone</div>'),
 ('ISFPで、</div>', 'was ISFP</div>'), ('ゾンビが襲ってきたら？</div>', 'and zombies attacked?</div>'),
 ("'ハッピー団地'", "'HAPPY APTS'"), ("makeBubble('はぁ…'", "makeBubble('Sigh…'"), ("'ハッピーマート'", "'HAPPY MART'"),
 ("'寝具コーナー'", "'BEDDING'"), ("'ふわふわ毛布 50%オフ'", "'FLUFFY BLANKETS 50% OFF'"), ("'展示品'", "'DISPLAY'"),
 ("'国境・さようなら'", "'BORDER · GOODBYE'"),
 ("fillText('生存者なし。',w/2,110)", "fillText('NO SURVIVORS.',w/2,110)"), ("fillText('撤収。',w/2,225)", "fillText('RETREAT.',w/2,225)"),
 ("'平日 午後3:00'", "'WEEKDAY 3:00 PM'"),
 ('<i>緊急速報</i> いま</div><div class="m">ゾンビ事態が発生しました。<br>指示があるまで外出を禁止します。</div>', '<i>EMERGENCY ALERT</i> now</div><div class="m">Zombie outbreak.<br>Do not leave your home until further notice.</div>'),
 ("'全国同時 安堵のため息：<b>5,100万回</b>'", "'Nationwide sighs of relief: <b>51 million</b>'"),
 ("'ゾンビ事態発生・反応した人：<b>0人</b>'", "'Zombie outbreak · People who reacted: <b>0</b>'"),
 ("'生体反応：<b>なし</b>'", "'Vital signs: <b>none</b>'"), ("'くんくん'", "'sniff sniff'"),
 ("['302号室','1104号室','708号室']", "['Apt 302','Apt 1104','Apt 708']"),
 ("'<h1>ゾンビ巡回マップ・ハッピー団地</h1>", "'<h1>Zombie patrol map · Happy Apts</h1>"), ("}棟<i>✕</i>", "}<i>✕</i>"),
 ("'確認された生存者：<b>0人</b>'", "'Confirmed survivors: <b>0</b>'"),
 ("<b>速報</b><span>ゾンビ「この国に、生きた人間はいない」</span>", "<b>BREAKING</b><span>Zombies: \"Nobody alive in this country\"</span>"),
 ("'外出禁止 <b>21日目</b>'", "'Lockdown <b>day 21</b>'"),
 ("'宅配アプリ 開いて閉じた回数：<b>0回</b>'", "'Delivery app opened and closed: <b>0x</b>'"), ("'（配達員さんも寝ている）'", "'(the driver is asleep too)'"),
 ("`宅配アプリ 開いて閉じた回数：<b>${cnt}回</b>`", "`Delivery app opened and closed: <b>${cnt}x</b>`"),
 ("'玄関で出発待ち：<b>1時間12分</b>'", "'Waiting at the door: <b>1h 12m</b>'"),
 ("'スーパー入店 <b>312人</b>・退店 <b>0人</b>'", "'Entered the store <b>312</b> · Left <b>0</b>'"),
 ("card('1年後')", "card('1 YEAR LATER')"),
 ('<i>緊急速報</i> いま</div><div class="m">ゾンビ事態は終息しました。<br>外出禁止を解除します。</div>', '<i>EMERGENCY ALERT</i> now</div><div class="m">The zombie crisis is over.<br>The lockdown is lifted.</div>'),
 ('<div class="hd">オンライン署名</div>', '<div class="hd">Online Petition</div>'),
 ("ゾンビはいなくなったけど<br>まだ外に出る心の準備が…<br>もうちょっとだけ…", "The zombies are gone,<br>but we are not mentally<br>ready to go out yet…<br>just a little longer…"),
 ('賛同<b>0人</b>', 'Signed<b>0</b>'), ('>賛同する<', '>Sign<'),
 ("'署名への賛同：<b>5,100万人</b>'", "'Petition signatures: <b>51 million</b>'"),
 ("'次のゾンビ編は何タイプ？'", "'Which type is next?'"), ("'コメントで教えてね'", "'Tell us in the comments'"),
 ("'外出禁止を延長してください'", "'Please extend the lockdown'"),
 ("toLocaleString('ja-JP')+'人'", "toLocaleString('en-US')"),
])
sub('top.js', [
 ("n1:[''],h1:['（心の声）……国が、','出るなって。'],h2:['（心の声）……国が。'],S:['はぁ…'],n2:['この国の人たちにとって、','外出禁止は、災難じゃなかった。','ごほうびだった。'],",
  "n1:[''],h1:['(thinking) …They said','we can\\'t go outside.'],h2:['(thinking) …They said.'],S:['Sigh…'],n2:['To these people,','a lockdown wasn\\'t a disaster.','It was a reward.'],"),
 ("z1:['うあぁぁっ！！'],z2:['……うあ？'],z3:['……うあ。（死んでるな）'],n3:['ゾンビは、ISFPが','死んでると思った。','ただ、寝てただけなのに。'],",
  "z1:['Graaaah!!'],z2:['…Grr?'],z3:['…Grr. (Dead.)'],n3:['The zombie thought','the ISFP was dead.','They were just sleeping.'],"),
 ("k1:['速報です…ゾンビたちは…','私たちが全員、','死んでると思っています…'],n4:['この国で生き残る方法は、','ただひとつ。','いつも通りに過ごすこと。'],",
  "k1:['Breaking news… the zombies…','think we\\'re all dead…'],n4:['The only way to survive here','was to live exactly','like normal.'],"),
 ("h3:['（心の声）ちょっと見るだけ。','ほんとに、見るだけ。'],z4:['……うあ。（また死んでるな）'],h4:['（心の声）……助かった。'],h5:['（心の声）……でも、','このベッド、いい。'],n5:['食料を探しに行った人たちは、','寝具コーナーで見つかった。','もちろん、生きていた。'],",
  "h3:['(thinking) Just a quick look.','Just looking, I swear.'],z4:['…Grr. (Dead again.)'],h4:['(thinking) …Phew.'],h5:['(thinking) …But this','bed is nice.'],n5:['The people who went out for food','were found in the bedding aisle.','Alive, of course.'],"),
 ("m1:['ゾンビ事態は終息しました！','外出しても大丈夫です！'],h6:['……あ。'],h7:['……明日、学校行きたくないな。'],D:['はぁ…'],n6:['ゾンビ事件から1年。','ゾンビは、去った。','外出禁止は、','署名で延長された。'],",
  "m1:['The zombie crisis is over!','It\\'s safe to go outside now!'],h6:['…Oh.'],h7:['…I don\\'t want to go','to school tomorrow.'],D:['Sigh…'],n6:['One year after the outbreak.','The zombies were gone.','The lockdown was extended','by online petition.'],"),
])
