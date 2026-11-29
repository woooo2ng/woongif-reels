# 영어판 코드 → 일본어판 글씨 교체 (한 번 실행)
import re
def rep(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: raise SystemExit(f'NOT FOUND in {f}: {a[:60]}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s)
rep('head.html', [
 ("font-family:'Inter','Noto Sans CJK KR',sans-serif;", "font-family:'Noto Sans CJK JP',sans-serif;"),
 ("const FONT='\"Inter\",\"Noto Sans CJK KR\"';", "const FONT='\"Noto Sans CJK JP\"';"),
 ("line-height:1.32;letter-spacing:-1px;word-break:normal}", "line-height:1.32;letter-spacing:0px;word-break:keep-all;white-space:pre-line}"),
])
rep('top.js', [
 ("// ===== [EN] ENFP 나라와 INFP 나라가 전쟁이 난다면? (전쟁편 × 나라 대결편) =====", "// ===== [JP] もしENFPの国とINFPの国が戦争したら？ (전쟁편 × 나라 대결편, 일본어판) ====="),
 ("font-family:'Noto Sans CJK KR'", "font-family:'Noto Sans CJK JP'"),
])
# 자막 (\n = 직접 줄바꿈, 한 줄 15자 안팎)
TXT = r"""const TXT={
 n1:['もしENFPの国と\nINFPの国が','戦争したら？'],g1:['全軍、突撃ーーっ！！'],crowd:[''],
 n2:['ENFPの国が\n総攻撃を開始した。','目的は…','INFPの国と\n友達になること。'],k1:['…いっそ撃ってくれた方が\nマシだ。'],
 e1:['こんにちはーっ！','いるの知ってるよー！','電気ついてたもん！'],n3:['INFPにとって\nインターホンは','砲撃より怖い。'],
 e4:['はじめましてーっ！！\nENFPです！','焼肉と人間が\n大好きでーす！！'],s4:['（心の声）はじめまして、\nINFPの…','いや違う。もう一回。\nはじめまして…'],s5:['…あ、えっと…','INFPです。'],s6:['…以上です。'],n9:['37回練習した自己紹介…','本番は3秒だった。'],
 e2:['もう親友だよね？？','おそろいのブレスレット\nしよ！！'],s1:['（心の声）断れ。はっきり。'],s2:['…あ、うん、いいね\n楽しそう（笑）'],n5:['INFPにとって\n断ることは','引き金を引くより\n難しい。'],
 k2:['最後の手段だ。','…真心で行く。'],g2:['こんなに心のこもった手紙\n初めてだ！！','全員、返事を書けーっ！！'],n6:['「そっとしておいて」\nという手紙に…','返事が300通届いた。'],
 e3:['将軍！','あっちに新しい国が！！'],g3:['行くぞーーっ！！'],s3:['…なんで誰も\nLINEくれないの。'],
 n7:[['開戦2年。死傷者ゼロ。',0],['INFPの国に\nついに平和が訪れた。',N7B]],n8:['…ちょっとだけ\nさみしかった。'],
};"""
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const TXT=\{.*?\n\};", lambda m: TXT, s, flags=re.S)
open('top.js', 'w', encoding='utf-8').write(s)
rep('scenes.js', [
 ("banner('LET\\'S BE FRIENDS!!',4.4,1.0);scene.add(BN)", "banner('友達になろう！！',4.4,1.0);scene.add(BN)"),
 ("chip('Weapons: flowers · snacks · tees')", "chip('武器：花・お菓子・おそろいT')"),
 ("sb(scene,'ALL TROOPS, CHARGE!!!'", "sb(scene,'全軍、突撃ーっ！！'"),
 ("sb(scene,'…just shoot us instead.'", "sb(scene,'…撃ってくれ。'"),
 ("sb(scene,'go…'", "sb(scene,'帰って…'"),
 ("sb(scene,'go… away…'", "sb(scene,'お願い…帰って…'"),
 ("'<small>INFP Survival Rule #1</small><b>Doorbell = play dead</b>'", "'<small>INFP生存ルール その1</small><b>ピンポン＝居留守</b>'"),
 ("banner('Friend Games ♥'", "banner('なかよし大会 ♥'"),
 ("'I\\'m an ENFP~!!','I love travel!!','Let\\'s all be friends!!','Karaoke later!!'", "'ENFPでーす！！','旅行大好き！！','みんな友達！！','このあとカラオケ！！'"),
 ("sb(scene,'Hi!!'", "sb(scene,'はじめまして！！'"),
 ("sb(scene,'(inner) Hi, I\\'m… no. Again.'", "sb(scene,'（心の声）いや違う。もう一回。'"),
 ("sb(scene,'…uh, hi… INFP.'", "sb(scene,'…あ、えっと…INFPです。'"),
 ("sb(scene,'…that\\'s it.'", "sb(scene,'…以上です。'"),
 ("chip('Intro rehearsals: 1')", "chip('自己紹介の練習：1回')"),
 ("chip('Intro length: 3 sec')", "chip('本番：3秒')"),
 ("`Intro rehearsals: ${n}`", "`自己紹介の練習：${n}回`"),
 ("fillText('BFF Bracelets ♥'", "fillText('おそろいブレス ♥'"),
 ("sb(scene,'Besties now??'", "sb(scene,'もう親友だよね？？'"),
 ("sb(scene,'Matching bracelets!!'", "sb(scene,'おそろいしよ！！'"),
 ("sb(scene,'(inner) Say no. Firmly.'", "sb(scene,'（心の声）断れ。はっきり。'"),
 ("sb(scene,'…oh sure haha'", "sb(scene,'…あ、うん、いいね（笑）'"),
 ("sb(scene,'Me too!!'", "sb(scene,'ぼくも！！'"),
 ("sb(scene,'Me too!!!'", "sb(scene,'わたしも！！！'"),
 ("chip('Met 3 hrs ago · Besties: 12')", "chip('出会って3時間・親友：12人')"),
 ('<p class="to">Dear ENFP Nation,</p>', '<p class="to">ENFPの国のみなさまへ</p>'),
 ('<p style="text-align:right">— INFP General</p>', '<p style="text-align:right">INFP将軍より</p>'),
 ("['We really need','some alone time.','Could you please','not text us for','just 3 days…']", "['どうか少しだけ','ひとりの時間を','ください。','3日だけ、LINEを','送らないでください…']"),
 ("sb(scene,'WRITE BACK!!'", "sb(scene,'返事を書けーっ！！'"),
 ("<small>INFP letters</small>", "<small>INFPの手紙</small>"),
 ("<small>ENFP replies</small>", "<small>ENFPの返事</small>"),
 ("sb(scene,'General! A new country!!'", "sb(scene,'将軍！新しい国が！！'"),
 ("sb(scene,'GO!!!'", "sb(scene,'行くぞ！！！'"),
 ("sb(scene,'finally…'", "sb(scene,'やっと…'"),
 ("sb(scene,'…why no texts?'", "sb(scene,'…LINE来ない'"),
 ("chip('1 day later')", "chip('1日後')"),
 ("<small>War</small><b>Year 2</b>", "<small>開戦</small><b>2年目</b>"),
 ("<small>Casualties</small><b>0</b>", "<small>死傷者</small><b>0</b>"),
 ('LET’S BE FRIENDS ♥ <small>312</small>', '友達になろう♥ <small>312</small>'),
 ('<div class="sys">2 years ago</div>', '<div class="sys">2年前</div>'),
 ('<div class="b">see u tomorrow!!</div>', '<div class="b">また明日ね！！</div>'),
 ('<div class="sys">No new messages</div>', '<div class="sys">新しいメッセージはありません</div>'),
 ("div('end1 out','Which war is next?')", "div('end1 out','次はどの戦争？')"),
 ("div('end2 out','Follow so you don\\'t miss it')", "div('end2 out','見逃さないようにフォローしてね')"),
 ("const BN=banner('LET\\'S BE FRIENDS!!',4.4,1.0);BN.position", "const BN=banner('友達になろう！！',4.4,1.0);BN.position"),
])
