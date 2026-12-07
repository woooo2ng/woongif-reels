import re,sys
def sub(path, pairs):
    s=open(path,encoding='utf8').read()
    for a,b in pairs:
        n=s.count(a)
        if n==0: print('MISSING',path,repr(a[:60])); continue
        s=s.replace(a,b)
    open(path,'w',encoding='utf8').write(s)
# ---- scenes.js
sub('scenes.js',[
 ('INTJ × 좀비편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">INTJ인데</div><div class="title3 out">좀비 사태가 터진다면?</div>',
  'INTJ × ゾンビ編</div><div class="title1 out">もし世界中が</div><div class="title2 out" style="color:${C_T}">INTJで、</div><div class="title3 out">ゾンビが襲ってきたら？</div>'),
 ("['카페'","['カフェ'"),("['서점'","['本屋'"),("['SALE'","['全品半額'"),("['신발'","['靴'"),
 ("signTex('1층 정문 · EXIT'","signTex('1階 正面玄関'"),
 ("'…막히는데'","'……つまるでしょ'"),
 ("'비명: <b>0회</b>'","'悲鳴：<b>0回</b>'"),
 ("'각자 계산한 탈출 경로: <b>312개</b>'","'計算した脱出ルート：<b>312通り</b>'"),
 ("'지시 따른 사람: <b>0명</b>'","'指示に従った人：<b>0人</b>'"),
 ("'(속마음) …동선 왜 저래.'","'（心の声）……なんだ、あの動線。'"),
 ("'무능함 참는 중: <b>1초</b>'","'ムダな動きを我慢中：<b>1秒</b>'"),
 ("'무능함 참는 중: <b>${n}초…</b>'","'ムダな動きを我慢中：<b>${n}秒…</b>'"),
 ("'좀비 효율 <b>","'ゾンビの効率 <b>"),
 ("'3초 단축'","'3秒短縮'"),
 ("'3일 후'","'3日後'"),
 ("'(속마음) …저거, 내가 알려 준 건데.'","'（心の声）……あの動き、俺が教えたやつだ。'"),
 ("'문은 미는 게 아니라<br>당기세요'","'ドアは押さずに、<br>引いてください'"),
 ("'한 줄로 오면<br>막혀요'","'一列で来ると、<br>渋滞します'"),
 ("'뛸 때 팔은<br>앞으로'","'走るときは、<br>腕を前に'"),
 ("'물어서 뭐 하실 건데요? 목표가 뭐예요?'","'噛んで、どうするんですか？ ゴールは？'"),
 ("'…괜찮네요.'","'……悪くないですね。'"),
 ("c.fillText('좀비',w/2+12,120);c.fillText('10개년',w/2+12,180);c.fillText('계획표',w/2+12,240)","c.fillText('ゾンビ',w/2+12,120);c.fillText('10カ年',w/2+12,180);c.fillText('計画表',w/2+12,240)"),
 ("2027~2036',w/2+12,300","2027〜2036',w/2+12,300"),
 ("'좀비 인생 목표: <b>없음</b>'","'ゾンビの人生の目標：<b>なし</b>'"),
 ("'INTJ한테 칭찬 들은 횟수: <b>인생 첫 1회</b>'","'褒められた回数：<b>人生初の1回</b>'"),
 ("<h2>2027 ~ 2036</h2><h1>좀비<br>10개년 계획표</h1><ul><li>1년차 · 동선 최적화</li><li>3년차 · 대형 완성</li><li>10년차 · 인생 목표 달성</li></ul>","<h2>2027〜2036</h2><h1>ゾンビ<br>10カ年計画表</h1><ul><li>1年目・動線の最適化</li><li>3年目・隊列の完成</li><li>10年目・人生の目標達成</li></ul>"),
 ("font=`900 40px ${FONT}`;c.fillText('목표:',w/2,72);c.fillText('칭찬 1회 더',w/2,138)","font=`900 36px ${FONT}`;c.fillText('目標：',w/2,52);c.fillText('もう1回',w/2,106);c.fillText('褒められる',w/2,160)"),
 ("card('1년 후')","card('1年後')"),
 ("div('clock','PM 5:59')","div('clock','17:59')"),
 ("'좀비 사태 1년째 · 물린 사람 <b>0명</b>'","'ゾンビ発生から1年・噛まれた人 <b>0人</b>'"),
 ("'칭찬 들은 횟수: <b>아직 1회</b>'","'褒められた回数：<b>まだ1回</b>'"),
 ("'다음 좀비편은?'","'次のゾンビ編は？'"),
 ("'팔로우하고 기다려 주세요'","'コメントで教えてね'"),
 ("t<T6?'PM 5:59':(night?'PM 11:00 · 야근 중':'PM 6:00')","t<T6?'17:59':(night?'23:00・残業中':'18:00・定時退社')"),
])
sub('helpers.js',[("fillText('좀비 잡는'","fillText('ゾンビ狩りの'"),("fillText('귀요미들'","fillText('かわいい子たち'")])
sub('head.html',[("Noto Sans CJK KR","Noto Sans CJK JP"),("text-align:center;font-size:62px;line-height:1.32;letter-spacing:-1px;word-break:keep-all}","text-align:center;font-size:62px;line-height:1.32;letter-spacing:0;white-space:pre-line}")])
sub('top.js',[
 (".title1{top:320px;font-size:118px}",".title1{top:320px;font-size:112px}"),
 (".title3{position:absolute;left:0;right:0;text-align:center;top:640px;font-size:96px;letter-spacing:-4px}",".title3{position:absolute;left:0;right:0;text-align:center;top:640px;font-size:82px;letter-spacing:-2px}"),
 (".doc h1{margin:40px 0 20px;font-size:84px",".doc h1{margin:40px 0 20px;font-size:74px"),
 ("word-break:keep-all}\n.note:before","word-break:keep-all;white-space:normal}\n.note:before"),
])
# TXT 교체
s=open('top.js',encoding='utf8').read()
a=s.index('const TXT={'); b=s.index('};',a)+2
new='''const TXT={
 n1:[''],a2:['ゾンビが発生しました。','落ち着いて、一階の正面玄関へ\\n避難してください。'],z1:['うああぁぁ！！'],a1:[''],k1:['（心の声）\\n……みんなそっち行ったら、\\nつまるでしょ。'],n2:['この世界の人たちは、\\n悲鳴をあげる時間で、','計算をしていました。'],
 z2:['うぁ……？'],h1:['（心の声）\\n……なんだ、あの動線。'],h2:[['……あの。',0],['そこ、左に曲がると\\n三秒早く着きますよ。',1.05]],z3:['……うぁ？'],h3:['……あ。'],n3:['彼らは、ゾンビよりも、\\nムダな動きが許せませんでした。'],
 n4:['それから人類全員が、\\n我慢できずに、','ゾンビにダメ出しを始めました。'],h4:['（心の声）\\n……あの動き、俺が教えたやつだ。'],n5:['ゾンビは日に日に、\\n有能になっていきました。'],
 h5:['噛む前に、ひとつだけ\\n聞いてもいいですか？'],h6:['……噛んで、どうするんですか？','ゴールはなんですか？'],h7:['ゴールがないから、\\n動線がバラバラなんですよ。'],h8:['……悪くないですね。'],z4:['うあぁ……！'],
 n6:['ゾンビ発生から一年。','噛まれた人は、\\nひとりもいません。'],n7:['ゾンビたちは、もう一度\\n「悪くないですね」と\\n言われたくて、','今日も残業中です。'],
};'''
s=s[:a]+new+s[b:]
open('top.js','w',encoding='utf8').write(s)
# 한글 잔여 검사
for f in ['scenes.js','helpers.js','top.js','head.html','common.js','base.js']:
    for i,l in enumerate(open(f,encoding='utf8'),1):
        m=re.findall(r"""['"`>][^'"`<>\n]*[가-힣][^'"`<>\n]*""",l)
        # 주석 제외
        if m and not l.strip().startswith('//') and not l.strip().startswith('/*'): print('KOREAN',f,i,m[:2])
