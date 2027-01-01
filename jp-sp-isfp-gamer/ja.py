# 영어판(en-sp-isfp-gamer) 코드의 화면 글씨를 일본어로 치환 (한 번만 실행)
def sub(path, pairs):
    s = open(path, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: print('MISSING', path, repr(a)); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf-8').write(s)
sub('head.html', [("'Inter',sans-serif", "'Noto Sans CJK JP',sans-serif"), ("'\"Inter\"'", "'\"Noto Sans CJK JP\"'"),
  ("letter-spacing:-1px;word-break:keep-all}", "letter-spacing:-1px;white-space:pre-line}")])
sub('helpers.js', [
 ('WHAT IF… ISFP × PRO GAMER</div><div class="title1 out" style="color:${C_P}">ISFP</div><div class="title2 out" style="color:#fff">became a</div><div class="title3 out">pro gamer?</div>',
  'もしも… ISFP × プロゲーマー編</div><div class="title1 out" style="color:${C_P}">もしISFPが</div><div class="title2 out" style="color:#fff">プロゲーマーに</div><div class="title3 out">なったら？</div>')])
sub('top.js', [("W[0]+(inn?' (thoughts)':'')", "W[0]+(inn?'（心の声）':'')"),
 ("c:['Coach'", "c:['コーチ'"), ("u:['Support'", "u:['サポート'"), ("d:['Caster'", "d:['解説'"), ("t:['Teammate'", "t:['チームメイト'"), ("k:['Teammate'", "k:['チームメイト'"), ("p:['Reporter'", "p:['記者'")])
s = open('top.js', encoding='utf-8').read()
i = s.index('const TXT={'); j = s.index('};', i) + 2
new = r"""const TXT={
 n1:['もしISFPが','プロゲーマーになったら？'],
 c1:['あと10秒だぞ！','カウンターだ、カウンター！','あれだ、あれ選べ！'],y1:['はい！'],y2:['……でも、あのキャラ、','スキンがかわいくないんだよなぁ'],c2:['おい、違うだろ！！'],y3:['……手が、すべりました。'],
 u1:['あっ、キャノン取っちゃった！','ごめん！'],y4:['だいじょうぶですよ〜。'],u2:['あっ、また取っちゃった？','ごめん！'],y5:['だいじょうぶです。'],u3:['え？'],y6:['……だいじょうぶです。'],y7:['……ぼくの、キャノン。'],u4:['あれ？','うちのキャリー、どこ行くの？'],y8:['……ちょっと、散歩してきます。'],
 n2:['ISFPは、怒りません。','ただ静かに、','レーンを離れていくだけです。'],
 d1:['いまのは芸術だ！！','三人まとめて、かわしきった！'],y9:['……げ、芸術……？','ぼくが……？'],n3:['敵のスキルは、','ぜんぶよけたのに。','ほめられるのだけは、','よけきれませんでした。'],
 y10:['あの……ちょっと、','いいですか……バロン……'],t1:null,k1:null,k2:null,y11:['……バロン……'],t2:['え？なに？'],y12:['……いえ、なんでもないです。'],
 p1:['優勝、おめでとうございます！','ひと言お願いします！'],
 z1:[['この優勝は、\nぼくひとりの力ではありません。',0],['みんなで勝ち取った優勝です。',3.05],['最後まで応援してくれた\nファンのみなさん、',5.09],['愛してます！',7.42],['そして、キャノンの件は……',8.58],['許します。',10.76]],
 z2:['よし、完ぺき。'],z3:[['あ……その……ぼ、ぼく……',0],['ありが……とう……ございます……',3.28]],z4:['……終わった。'],p2:['では、いま一番したいことは','何ですか？'],z5:['家に帰って、','横になりたいです。'],
 n4:['この日、一度も噛まずに','言えたのは、','このひと言だけでした。'],
};"""
s = s[:i] + new + s[j:]
open('top.js', 'w', encoding='utf-8').write(s)
sub('scenes.js', [
 ("'Lock In'", "'ロックイン'"), ("'Strategy 2 sec · Skin picking 58 sec'", "'作戦会議 2秒 ・ スキン選び 8秒'"),
 ("'Spring Fairy skin'", "'春の妖精スキン'"), ("'Counter pick'", "'カウンターピック'"), ("'Cuteness 100%'", "'かわいさ 100%'"), ("'72% win rate · default skin'", "'勝率72% ・ デフォルトスキン'"),
 ("'Locked in!'", "'ロックイン！'"), ("'Lock in'", "'ロックイン'"),
 ("hpbar('Support'", "hpbar('サポート'"), ("hpbar('Cannon'", "hpbar('キャノン'"),
 ("div('camtag','Support'),t2=div('camtag','ISFP · Carry')", "div('camtag','サポート'),t2=div('camtag','ISFP ・ キャリー')"),
 ("'<b>Cannon minion</b> = gives lots of gold'", "'<b>キャノンミニオン</b>＝倒すとゴールドを多くもらえる大きめのミニオン'"), ("'+Gold'", "'+ゴールド'"),
 ("chip('\"It\\'s fine\" ×1',690)", "chip('『だいじょうぶ』1回',690)"),
 ("'\"It\\'s fine\" ×3 · Actually fine ×0':`\"It\\'s fine\" ×${nc}`", "'『だいじょうぶ』3回 ・ 本当にだいじょうぶ 0回':`『だいじょうぶ』${nc}回`"),
 ("hpbar('Enemy'", "hpbar('敵'"), ("'Caster'", "'解説'"),
 ("'<b>Flash</b> = emergency teleport'", "'<b>フラッシュ</b>＝ピンチで使う瞬間移動スキル'"), ("'Compliments ×1 · Flash into a wall ×1'", "'ほめられた 1回 ・ フラッシュ壁打ち 1回'"), ("'1 vs 3'", "'1対3'"),
 ("'<b>Baron</b> = huge-advantage monster'", "'<b>バロン</b>＝倒すとチーム全体が強くなる大型モンスター'"),
 ("'Dragon, go!!'", "'ドラゴン！！'"), ("'Push mid!!'", "'ミッド！！'"), ("'Back off!!'", "'引いて！！'"),
 ("'Said \"Baron\" ×2 · Heard ×0'", "'『バロン』と言った 2回 ・ 伝わった 0回'"),
 ("['Top','Jungle','ISFP','Mid','Supp']", "['トップ','ジャグ','ISFP','ミッド','サポ']"), ("'Team Voice'", "'チームボイス'"),
 ("'Anyway, we won'", "'それでも、優勝。'"), ("'In their head'", "'頭の中'"), ("'Planned 3 min · Actual 4 sec'", "'考えてきたコメント 3分 ・ 実際 4秒'"),
 ("'Which MBTI is the<br>next pro gamer?'", "'次にプロゲーマーになるのは<br>どのMBTI？'"), ("'Follow and stay tuned'", "'フォローして待っててね'"),
])
