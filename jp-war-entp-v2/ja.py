# 한국판 v2(war-entp-v2, 대본 v17) 코드 → 일본어판 글씨 교체 (한 번 실행, 이미 적용됨)
import re
def rep(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        if a not in s: raise SystemExit(f'NOT FOUND in {f}: {a[:70]}')
        s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s)

rep('head.html', [
 ("font-family:'Noto Sans CJK KR',sans-serif;", "font-family:'Noto Sans CJK JP',sans-serif;"),
 ("line-height:1.32;letter-spacing:-1px;word-break:keep-all}", "line-height:1.32;letter-spacing:0px;word-break:keep-all;white-space:pre-line}"),
])
s = open('head.html', encoding='utf-8').read()
s = re.sub(r"const FONT=[^;]*;", "const FONT='\"Noto Sans CJK JP\"';", s)
open('head.html', 'w', encoding='utf-8').write(s)
for f in ('base.js', 'common.js', 'helpers.js', 'scenes.js', 'top.js'):
    s = open(f, encoding='utf-8').read()
    s = s.replace("'Noto Sans CJK KR'", "'Noto Sans CJK JP'").replace("toLocaleString('en-US')", "toLocaleString('ja-JP')")
    open(f, 'w', encoding='utf-8').write(s)

TXT = r"""const TXT={
 n1:[''],gb:['あのボタンを押したら、\n戦争が始まる。','絶対に、押すなよ。'],
 sq:['…でも押したら何が出るか、\n気にならね？'],gn:['…気になる。'],bt:['ピンポーン！','押すなって言ったじゃーん！'],nb:['押すなと言われると、','押したくなる人たちだった。'],
 gj:['遊びは終わりだ。','今度こそ、本番だ。'],fs:['止まれ！それ以上\n来たら、撃つぞ！'],f1:['威嚇射撃だ！'],s4:['将軍…俺の分まで…'],f2:['く、空砲なのに！？','ごめん！！当てるつもり\nなかったの！！'],
 sm:['ドッキリでしたー！'],nk:['この国の人々は、\n勝つことより','相手のリアクションを\n見るのが好きだった。'],
 sm1:['将軍！敵の兵士が…','チョコミントを\n食べてます！'],gm1:['おい！それ、金払って\n食ってんのか？'],fm1:['チョコミントの\n何が悪いんだよ？'],sm2:['…俺、チョコミン党\nなんすけど。'],
 fm2:['正直、チョコミントって\n歯磨き粉だろ。'],gm2:['…え？'],eo2:['…え？'],nm:['その日、国境線は\n引き直された。','今度は、\nチョコミント基準で。'],
 gq:['なあ…銃撃戦、\nそろそろ飽きてない？'],en:['それな。\n今言おうと思ってた。'],gw:['明日は水鉄砲に\nしない？'],eo:['お、いいね。'],
 ne:['戦争3年目、死傷者ゼロ。','今は47個目のジャンル、','しりとり戦争の\n真っ最中だ。'],
};"""
s = open('top.js', encoding='utf-8').read()
s = re.sub(r"const TXT=\{.*?\n\};", lambda m: TXT, s, flags=re.S)
s = s.replace("// ===== 온 세상이 ENTP인데 전쟁이 난다면? (전쟁편) =====", "// ===== [JP] もし世界中がENTPで、戦争が起きたら？ (전쟁편 일본어판, 한국판 v17 기반) =====")
# 자막 버그 수정(jp-war-istp와 같음): 0.6초 미만 쉼만 이전 자막 유지
s = s.replace("if(nx&&t>=LEAD+nx[0]-0.6){idx--;}", "if(nx&&nx[0]-L[idx][0]<0.6){idx--;}")
open('top.js', 'w', encoding='utf-8').write(s)

rep('helpers.js', [("'작전 회의'", "'作戦会議'"), ("'1소대'", "'第1小隊'"), ("'2소대'", "'第2小隊'"), ("'3소대'", "'第3小隊'"), ("'적군'", "'敵軍'"), ("'첫 승리 기념 회식'", "'初勝利の打ち上げ'")])

rep('scenes.js', [
 ("<small>도파민 게이지</small>", "<small>ドーパミン</small>"),
 ("'공포탄'", "'空砲'"),
 ("c.font=`900 84px ${FONT}`;c.fillText('전쟁 개시 버튼',w/2,h*0.33)", "c.font=`900 84px ${FONT}`;c.fillText('戦争開始ボタン',w/2,h*0.33)"),
 ("c.font=`900 72px ${FONT}`;c.fillText('절대 누르지 마시오',w/2,h*0.7)", "c.font=`900 84px ${FONT}`;c.fillText('絶対に押すな',w/2,h*0.7)"),
 ("bubS(G,'절대 누르지 마라',{size:0.0017})", "bubS(G,'絶対に押すなよ',{size:0.0017})"),
 ("sb(scene,'…궁금하지 않냐?',", "sb(scene,'…気にならね？',"),
 ("bubS(G,'…나도.',{size:0.0019})", "bubS(G,'…気になる。',{size:0.0017})"),
 ("sb(scene,'띵동~ 누르지 말랬잖아~ ㅋ',0,2.6,BZ,{c:{bg:'#fff0f7',fg:'#c2185b'},size:0.0034})", "sb(scene,'ピンポーン♪ 押すなって言ったじゃーん',0,2.6,BZ,{c:{bg:'#fff0f7',fg:'#c2185b'},size:0.0028})"),
 ("chip('누른 사람 0명')", "chip('押した人 0人')"),
 ('<div class="tag">ENTP × 전쟁편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">ENTP인데</div><div class="title3 out">전쟁이 난다면?</div>',
  '<div class="tag">ENTP × 戦争</div><div class="title1 out" style="font-size:116px;letter-spacing:0">もし世界中が</div><div class="title2 out" style="color:${C_T};font-size:180px;letter-spacing:-4px">ENTPで、</div><div class="title3 out" style="font-size:104px;letter-spacing:0;top:690px">戦争が起きたら？</div>'),
 ("ch.textContent='누른 사람 '+fmt(n)+'명'", "ch.textContent='押した人 '+fmt(n)+'人'"),
 ("labelSprite('몰래카메라',{bg:'#ffe066',fg:'#c8231b',fs:80,size:0.0019})", "labelSprite('ドッキリ大成功',{bg:'#ffe066',fg:'#c8231b',fs:80,size:0.0016})"),
 ("bubS(G,'이번엔 진짜다',{size:0.0019})", "bubS(G,'今度こそ本番だ',{size:0.0019})"),
 ("bubF(F,'멈춰! 더 오면 쏜다!',{size:0.0018})", "bubF(F,'止まれ！来たら撃つぞ！',{size:0.0017})"),
 ("bubF(F,'경고 사격이다!',{size:0.0022})", "bubF(F,'威嚇射撃だ！',{size:0.0022})"),
 ("bubS(A,'장군님… 제 몫까지…',{size:0.0014,y:1.0})", "bubS(A,'将軍…俺の分まで…',{size:0.0014,y:1.0})"),
 ("bubF(F,'공포탄인데?!',{size:0.0018,y:1.6})", "bubF(F,'空砲なのに！？',{size:0.0018,y:1.6})"),
 ("bubF(F,'미안해!!',{size:0.0018,y:1.6})", "bubF(F,'ごめん！！',{size:0.0018,y:1.6})"),
 ("bubS(A,'몰카였지롱~ ㅋㅋㅋ',{size:0.0015,y:2.3})", "bubS(A,'ドッキリでした〜ｗ',{size:0.0015,y:2.3})"),
 ("labelSprite('몰카',{bg:'#ffe066',fg:'#c8231b',fs:70,size:0.004})", "labelSprite('ドッキリ',{bg:'#ffe066',fg:'#c8231b',fs:70,size:0.0036})"),
 ("'<div>전사 <b>0명</b></div><div>몰카 <b class=\"c\">0</b>건</div><div>케첩 소비량 <b>+3,000%</b></div>'",
  "'<div>死傷者 <b>0</b>人</div><div>ドッキリ <b class=\"c\">0</b>回</div><div>ケチャップ消費 <b>+3,000%</b></div>'"),
 ("signBoard(scene,'민초파',-4.2,0.8,0,{bg:'#9ef0d2',fg:'#1d5a46'}),pc=signBoard(scene,'반민초파',4.2,0.8,0,{bg:'#e8c9a8',fg:'#5a2e14',fs:80})",
  "signBoard(scene,'チョコミン党',-4.2,0.8,0,{bg:'#9ef0d2',fg:'#1d5a46',fs:68}),pc=signBoard(scene,'アンチ',4.2,0.8,0,{bg:'#e8c9a8',fg:'#5a2e14',fs:92})"),
 ("bubS(B,'장군님! 적이 민초를…!',{size:0.0017})", "bubS(B,'将軍！敵がチョコミントを…！',{size:0.0015})"),
 ("bubS(G,'그걸 돈 주고 먹냐?',{size:0.0019})", "bubS(G,'それ金払って食ってんの？',{size:0.0016})"),
 ("bubF(FE,'민초가 어때서?',{size:0.0022})", "bubF(FE,'チョコミントの何が悪い？',{size:0.0018})"),
 ("bubS(M2,'…저 민초파인데요',{size:0.0019})", "bubS(M2,'…俺、チョコミン党っす',{size:0.0018})"),
 ("bubF(F2,'솔직히 민초는 치약이지',{size:0.0017})", "bubF(F2,'チョコミントは歯磨き粉',{size:0.0017})"),
 ("bubS(G,'…어?',{size:0.0016}),bE=bubF(EG,'…어?',{size:0.0016})", "bubS(G,'…え？',{size:0.0016}),bE=bubF(EG,'…え？',{size:0.0016})"),
 ("labelSprite(j<12?'아군':'적군',j<12?TAGA:TAGF)", "labelSprite(j<12?'味方':'敵',j<12?TAGA:TAGF)"),
 ("[[G,'아군'],[EG,'적군']].forEach(([p,tx])=>{const s=labelSprite(tx,tx==='아군'?TAGA:TAGF)", "[[G,'味方'],[EG,'敵']].forEach(([p,tx])=>{const s=labelSprite(tx,tx==='味方'?TAGA:TAGF)"),
 ("labelSprite(q.m?'민초':'반민초',", "labelSprite(q.m?'チョコミン党':'アンチ',"),
 ("'<div>아군 · 적군</div><div style=\"font-size:52px;color:#999\">↓</div><div><b style=\"color:#2fb98a\">민초파</b> · <b style=\"color:#8a5a3c\">반민초파</b></div>'",
  "'<div>味方 · 敵</div><div style=\"font-size:52px;color:#999\">↓</div><div><b style=\"color:#2fb98a\">チョコミン党</b> · <b style=\"color:#8a5a3c\">アンチ</b></div>'"),
 ("x.fillText('끝말잇기 전쟁',w/2,h/2+4)", "x.fillText('しりとり戦争',w/2,h/2+4)"),
 ("sb(scene,'총싸움 좀 질리지 않냐?',", "sb(scene,'銃撃戦、飽きてない？',"),
 ("sb(scene,'어, 나도 그 말 하려고 했는데',", "sb(scene,'それな、今言おうと思ってた',"),
 ("sb(scene,'내일은 물총 어때?',", "sb(scene,'明日は水鉄砲にしない？',"),
 ("sb(scene,'오, 좋아.',", "sb(scene,'お、いいね。',"),
 ("const W1=bubS(G,'전쟁!',{size:0.0026}),W2=bubF(EG,'쟁반!',{size:0.0026}),W3=bubS(G,'반장!!',{size:0.0026});",
  "const W1=bubS(G,'せんそう！',{size:0.0024}),W2=bubF(EG,'うみ！',{size:0.0026}),W3=bubS(G,'みかん！！',{size:0.0024}),W4=bubF(EG,'「ん」ついた〜ｗ',{size:0.0022});"),
 ("'<div>전쟁 장르 변경 <b class=\"n\">0</b>회</div><div class=\"g\" style=\"font-size:54px;color:#555\">총싸움</div>'",
  "'<div>戦争ジャンル変更 <b class=\"n\">0</b>回</div><div class=\"g\" style=\"font-size:54px;color:#555\">銃撃戦</div>'"),
 ("div('end1 out','다음 전쟁편은?'),e2=div('end2 out','팔로우하고 기다려 주세요')", "div('end1 out','フォローしてね！'),e2=div('end2 out','次に戦争するのはどのタイプ？')"),
 ("['총싸움','물총 전쟁','눈싸움','베개 싸움','끝말잇기'][mode]", "['銃撃戦','水鉄砲バトル','雪合戦','まくら投げ','しりとり'][mode]"),
 # しりとり: 장군 「みかん！！」 → 적장 「「ん」ついた〜ｗ」
 ("show(W1,t,WD+0.3,WD+1.6);show(W2,t,WD+1.6,WD+3.0);show(W3,t,WD+3.0,END);",
  "show(W1,t,WD+0.3,WD+1.4);show(W2,t,WD+1.4,WD+2.5);show(W3,t,WD+2.5,WD+3.6);show(W4,t,WD+3.6,END);"),
])
print('ok')
