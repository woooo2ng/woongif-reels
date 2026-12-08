# [JP] 영어판(en-war-intj-intp) 화면 글씨를 일본어로 바꾼다 (한 번만 실행)
import re
def sub(s, pairs, name):
    for old, new in pairs:
        c = s.count(old)
        assert c == 1, (name, old[:60], c)
        s = s.replace(old, new)
    return s
# ---------- head.html: 글꼴
h = open('head.html').read()
h = h.replace("'Inter','Noto Sans CJK KR',sans-serif", "'Noto Sans CJK JP',sans-serif").replace('"Inter","Noto Sans CJK KR"', '"Noto Sans CJK JP"')
open('head.html', 'w').write(h)
# ---------- top.js
t = open('top.js').read()
i0 = t.index('const TXT={'); i1 = t.index('};', i0) + 2
TXT = r'''const TXT={
 n1:[''],
 g1:['明朝6時までに降伏せよ。','さもなくば攻撃する。'],
 p1:['ひとつ質問。','「降伏」の定義は？'],g2:['……は？'],p2:['いや、その……\n哲学的に。'],
 n2:['初日。\n銃声はゼロ。','ひとつの言葉をめぐって、\n40分間、議論していた。'],
 g3:['敵の動きは、\nすべて予測済みだ。','312通り、全部だ。'],
 s1:['（無線）報告です。','敵兵が一人、\n戦車を分解しています。'],g4:['我々を攻撃するためか？'],s2:['（無線）……いえ。','「中がどうなってるのか、\n気になって」だそうです。'],
 n3:['次に何をするか、\n本人にもわからない。','そんな相手は、\n予測できない。'],
 n4:['そこでINTJの国は、\n最後通告を送った。','回答期限は、24時間。'],
 f1:['あー……あとでやる。'],
 n5:['彼は、ちゃんとやった。','残り、3秒で。'],
 g5:['……40ページ、だと？'],g6:['3ページ目だ。','私の作戦に、\n欠陥を見つけている。'],g7:['……正論だ。'],
 n6:['INTJがいちばん\n腹が立つもの。','それは……\n正しい指摘だ。'],
 p3:['いや、ちょっと\n聞いてほしいんだけど――'],g8:['……聞こう。'],
 n7:['ふたりとも、\n今まで出会ったことがなかった。','自分の話に、\n本当についてこられる相手に。'],
 s3:['（小声）\n……あの二人、友達になった？'],f2:['しっ。\n気まずくなるだろ。'],
 g9:['草案は、第47版だ。','きみの担当は、まだか？'],p4:['ほぼ、できてる。'],
 n8:[''],
};'''
t = t[:i0] + TXT + t[i1:]
t = t.replace("const C_T='#a9b6ff';", "const C_T='#a9b6ff';")
open('top.js', 'w').write(t)
# ---------- scenes_main.js
s = open('scenes_main.js').read()
s = s.replace("font-family:'Noto Sans CJK KR'", "font-family:'Noto Sans CJK JP'")
P = [
("x.fillText('FOREST',60,260)", "x.fillText('森',60,260)"),
("groundText(sc,'INTJ NATION',0,-1.8,9,1.4,'rgba(60,80,40,.55)');groundText(sc,'INTP NATION',0,1.6,9,1.4,'rgba(70,50,130,.5)');",
 "groundText(sc,'INTJの国',0,-1.8,9,1.4,'rgba(60,80,40,.55)');groundText(sc,'INTPの国',0,1.6,9,1.4,'rgba(70,50,130,.5)');"),
("chip('Shots fired: 0')", "chip('発砲：0')"),
("<small>Debating the word \"surrender\"</small>", "<small>「降伏」の定義を議論中</small>"),
("title:'ENEMY MOVES: 312'", "title:'敵の動き：312通り'"),
("[['Cloud-gazing',O1,1.0],['Reading: octopuses',O2,2.4],['Card tower: lvl 4',O3,1.9]]", "[['雲を観察中',O1,1.0],['読書：タコの生態',O2,2.4],['トランプタワー：4段目',O3,1.9]]"),
("chip('Predicted enemy moves: 312')", "chip('予測した敵の動き：312通り')"),
("chip('Purpose: curiosity')", "chip('目的：好奇心')"),
("`Predicted: 312 · Correct: <b style=\"color:#e23b3b\">0</b>`", "`予測：312通り · 的中：<b style=\"color:#e23b3b\">0</b>`"),
("x.fillText('ULTIMATUM',w/2,70)", "x.fillText('最後通告',w/2,70)"),
("<h1>FINAL ULTIMATUM</h1><div class=\"ln\"></div><p>To: INTP Nation</p><p>You have <b>24 hours</b> to respond.</p><p>No extensions.</p><div class=\"sg\">— INTJ Nation</div>",
 "<h1>最後通告</h1><div class=\"ln\"></div><p>宛先：INTPの国</p><p>回答期限は<b>24時間</b>です。</p><p>延長は認めません。</p><div class=\"sg\">— INTJの国</div>"),
("chip('Response length: 40 pages')", "chip('回答の長さ：40ページ')"),
("chip('INTJ annoyance: 100%')", "chip('INTJのイライラ：100%')"),
("<div class=\"no\">page 3</div>", "<div class=\"no\">3ページ目</div>"),
("Flaw: Step 31 assumes<br>we show up on time.", "欠陥：手順31は、<br>全員が時間どおりに<br>来る前提になっている。"),
("${t>=E.slam?'Submitted with':'Time left to respond'}", "${t>=E.slam?'提出（残り）':'回答期限まで'}"),
("title:'WHY THIS WAR IS ILLOGICAL'", "title:'この戦争が非合理な理由'"),
("['∴','≠','∀x','P(war)≈0','see note 14','?!','if/then']", "['∴','≠','∀x','戦争確率≈0','注14参照','?!','ならば']"),
("chip('Debate: hour 7')", "chip('議論 7時間目')"),
("textPlane('PEACE TREATY',1.2,0.22,{bg:'#fffdf3',fg:'#2a2a2a',fs:150})", "textPlane('平和条約',1.2,0.22,{bg:'#fffdf3',fg:'#2a2a2a',fs:150})"),
("labelSprite('DRAFT 47'", "labelSprite('草案47'"),
("labelSprite('INTP: 0 pages'", "labelSprite('INTP：0ページ'"),
("chip('Year 3 of the war')", "chip('戦争3年目')"),
("div('endbig out','Year 3 of the war.<br>0 casualties.<br>Peace treaty:<br>“almost done.”')", "div('endbig out','戦争3年目。<br>死者0人。<br>平和条約：<br>「ほぼできてる」')"),
("div('endsub out','INTJ or INTP: who wins?')", "div('endsub out','INTJとINTP、勝つのはどっち？')"),
]
s = sub(s, P, 'scenes_main')
# 타이틀
i0 = s.index('function titleUI(){'); i1 = s.index('return [', i0)
NEWT = '''function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#2a2a2a;color:#fff">INTJ vs INTP × 戦争</div><div class="title1 out" style="color:${C_J};top:290px;font-size:140px;letter-spacing:-2px;line-height:1.08;white-space:nowrap"><span style="font-size:90px;color:#fff;letter-spacing:0">もし</span><br>INTJの国と</div><div class="title2 out" style="top:600px;font-size:140px;letter-spacing:-2px;color:${C_P};white-space:nowrap">INTPの国が</div><div class="title3 out" style="top:790px;font-size:118px;letter-spacing:0;white-space:nowrap">戦争したら？</div>`);
  '''
s = s[:i0] + NEWT + s[i1:]
open('scenes_main.js', 'w').write(s)
print('ok')
