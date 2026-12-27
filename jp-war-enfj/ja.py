# [JP] war-enfj on-screen text EN -> JA (applied to the English code)
def sub(s, pairs, name):
    for old, new, cnt in pairs:
        c = s.count(old)
        assert c == cnt, (name, old[:60], c, cnt)
        s = s.replace(old, new)
    return s
h = open('head.html').read()
h = h.replace("font-family:'Inter','Noto Sans CJK KR'", "font-family:'Noto Sans CJK JP'").replace("const FONT='\"Inter\",\"Noto Sans CJK KR\"'", "const FONT='\"Noto Sans CJK JP\"'")
h = h.replace(";word-spacing:6px}", "}")
open('head.html', 'w').write(h)
t = open('top.js').read()
t = t.replace("'Inter'", "'Noto Sans CJK JP'")
i0 = t.index('const TXT={'); i1 = t.index('};', i0) + 2
TXT = r'''const TXT={
 n1:['もし世界中がENFJで、','戦争が起きたら？'],
 g1:['敵の弱点を報告せよ！'],
 s1:['敵兵7番は……','昨日、彼女にふられたそうです。'],
 g2:['よし、そこを突くぞ。','……詳しく聞かせろ。'],
 s2:['3年間……毎晩、彼女に\n手紙を書いていたそうです。','1通も、出せなかったそうです。'],
 g3:['……誰だ、泣いているのは。\n作戦中だぞ。','（ぐすっ）','……誰か、7番の元カノの\nインスタ、知らないか？'],
 g4:['敵将、応答せよ。','7番の元カノのインスタの\nアカウントを教えてくれ。'],
 e1:['……待て。'],e2:['こちらも、ちょうど\n見ていたところだ。'],
 c1:['元カノの最新の投稿です……','「やっと、\n息ができる気がする」'],
 g5:['……もはや、一国で\n止められる事態ではない。'],e3:['……手を、組もう。'],
 n2:['こうして、史上初の','「復縁連合軍」が結成された。'],
 c2:['返信が来ました！','「うん、元気。」'],
 g6:['……マルが、ついている。'],g7:['全軍、デフコン2！！'],e4:null,
 n3:['作戦名は、','「出せなかった手紙」。'],
 f1:['……毎晩、書いたんです。','でも、1通も、\n出せませんでした。'],
 w1:['……これ、全部、書いたの？','毎晩、3年間も？'],
 n4:['戦争3年目。死者、ゼロ。','復縁に成功した\nカップル、4,821組。'],
 s3:['司令官！','敵兵60番が……'],g8:['……詳しく聞かせろ。'],
};'''
t = t[:i0] + TXT + t[i1:]
assert "'AAAAAHHH!!'" in t
t = t.replace("'AAAAAHHH!!'", "'うわあああああ！！'")
open('top.js', 'w').write(t)
b = open('scenes_base.js').read()
b = sub(b, [("o.title||'War Room'", "o.title||'作戦室'", 1)], 'scenes_base')
open('scenes_base.js', 'w').write(b)
hp = open('helpers_main.js').read()
hp = sub(hp, [
 ('<div class="tag">WHAT IF · WAR</div><div class="title1 out" style="top:320px;font-size:100px;word-spacing:14px">What if everyone</div><div class="title2 out" style="color:${C_P};top:445px;font-size:170px;word-spacing:14px">was ENFJ</div><div class="title3 out" style="top:650px;font-size:92px;white-space:nowrap;word-spacing:12px">and war broke out?</div>',
  '<div class="tag">ENFJ × 戦争編</div><div class="title1 out" style="top:320px;font-size:110px">もし世界中が</div><div class="title2 out" style="color:${C_P};top:445px;font-size:170px">ENFJで、</div><div class="title3 out" style="top:650px;font-size:104px;white-space:nowrap">戦争が起きたら？</div>', 1),
 ('<div class="sd">Send</div>', '<div class="sd">送信</div>', 1)], 'helpers_main')
open('helpers_main.js', 'w').write(hp)
s = open('scenes_main.js').read().replace("'Inter'", "'Noto Sans CJK JP'")
s = sub(s, [
 ("x.fillText('#7?',360,225)", "x.fillText('7番？',360,225)", 1),
 ("x.font=`900 44px ${FONT}`;x.fillText('LETTERS ♥',w/2,h/2+4)", "x.font=`900 56px ${FONT}`;x.fillText('手紙 ♥',w/2,h/2+4)", 1),
 ('<div class="seal">SECRET</div><h2>Recon Report</h2>', '<div class="seal">極秘</div><h2>偵察報告書</h2>', 1),
 ('<p>Target: <b>Enemy Soldier #7</b></p><p>Weakness: <b>Got dumped</b></p><p>Relationship: 3 years</p>', '<p>対象：<b>敵兵7番</b></p><p>弱点：<b>昨日ふられた</b></p><p>交際期間：3年</p>', 1),
 ("chip('Letters written: 1,095 · Sent: 0',230)", "chip('敵兵7番・書いた手紙1,095通・出した手紙0通',230)", 1),
 ("chip('Army searching Instagram…',230)", "chip('全軍、インスタ検索中……',230)", 1),
 ("div('lbl','ALLIED WAR ROOM')", "div('lbl','自軍 作戦室')", 1),
 ("div('lbl','ENEMY WAR ROOM')", "div('lbl','敵軍 作戦室')", 1),
 ("</i></b>#7’s ex</div><div class=\"ph\">Finally feel<br>like I can breathe</div><div class=\"ft\"><span>♥</span> 2,341 likes</div>", "</i></b>7番の元カノ</div><div class=\"ph\">やっと<br>息ができる気がする</div><div class=\"ft\"><span>♥</span> いいね！2,341件</div>", 1),
 ("chip('Reunion Alliance formed ♥',230)", "chip('復縁連合軍、結成 ♥',230)", 1),
 ("x.font=`900 62px ${FONT}`;x.fillText('REUNION ALLIANCE HQ ♥',w/2,h/2+6)", "x.font=`900 62px ${FONT}`;x.fillText('復縁連合軍 司令部 ♥',w/2,h/2+6)", 1),
 ("kphone('#7’s Ex','',{top:170})", "kphone('7番の元カノ','',{top:170})", 1),
 ("'…how are you? (sent for #7)',{me:true,tm:'11:58 PM',un:''}", "'……元気？',{me:true,tm:'午後11:58',un:''}", 1),
 ("kmsg(P,'#7’s Ex','I’m fine.',{av:'#f6a5c0',ini:'',tm:'12:02 AM'})", "kmsg(P,'7番の元カノ','うん、元気。',{av:'#f6a5c0',ini:'',tm:'午前0:02'})", 1),
 ("chip('1,095 letters · 3 years',230)", "chip('手紙1,095通・3年分',230)", 1),
 ("chip('PM 7:30 · Outside her house',230)", "chip('19:30・元カノの家の前',230)", 1),
 ("x.fillText('REUNION PARK ♥',w/2,h/2+6)", "x.fillText('復縁公園 ♥',w/2,h/2+6)", 1),
 ("<small>War</small><b style=\"color:#555\">Year 3</b></div><div><small>Casualties</small><b>0</b>", "<small>戦争</small><b style=\"color:#555\">3年目</b></div><div><small>死者</small><b>0人</b>", 1),
 ("chip('4,821 couples reunited ♥',470);ch.style.fontSize='56px'", "chip('復縁成功 4,821組 ♥',470);ch.style.fontSize='62px'", 1),
 ("div('end1 out','Which type is next?'),e2=div('end2 out','Tell us in the comments')", "div('end1 out','次の戦争編は？'),e2=div('end2 out','コメントでリクエストしてね')", 1),
 ("'Weakness: <b>got dumped</b> 💔'", "'敵の弱点：<b>ふられた</b> 💔'", 1),
 ("'→ Both generals sobbing'", "'→ 両軍の将軍、号泣中'", 1),
 ("<small>Her reply</small>I’m fine<span>.</span>", "<small>元カノの返信</small>うん、元気<span>。</span>", 1),
 ("const endOn=t>=E.end;vis(dim,endOn)", "const endOn=t>=E.end;ban.visible=!endOn;vis(dim,endOn)", 1),
 ("div('defcon','DEFCON 2')", "div('defcon','デフコン2')", 1),
 ("'→ DEFCON 2!!'", "'→ デフコン2発令！！'", 1),
], 'scenes_main')
open('scenes_main.js', 'w').write(s)
