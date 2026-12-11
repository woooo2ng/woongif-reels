# 한국판 sp-istp-zombie 화면 글씨 → 일본어 (woong_if #29)
import re
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        if s.count(a) == 0:
            print('MISSING', path, repr(a[:80])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)
sub('head.html', [("'Noto Sans CJK KR'", "'Noto Sans CJK JP'"), ('"Noto Sans CJK KR"', '"Noto Sans CJK JP"')])
sub('top.js', [("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Noto Sans CJK JP\"'")]) if False else None
s = open('base.js', encoding='utf8').read()
# top.js TXT 교체
t = open('top.js', encoding='utf8').read()
a = t.index('const TXT={'); b = t.index('const CAPL')
NEW = r"""const P1B=0.9,N2B=1.7,N3B=0,N4B=[0,2.5,3.9];
const TXT={
 n1:[''],z1:['うあぁぁ！！'],p1:[['……なんだ。',0],['ヴィランか。',P1B]],n2:[['ゾンビ騒ぎは、はじまっていた。',0],['だれも、気づいて\nいなかっただけだ。',N2B]],
 b1:['安全のため、\nみなさんで集まってください！'],n3:['みんなで集まれと言われたのに、','ひとりでいるほうが安全だと、\nみんな思っていた。'],
 n4:[['ゾンビは、小さな音にも反応する。',N4B[0]],['でも、世界中のスマホは、',N4B[1]],['もともとマナーモードだった。',N4B[2]]],
 m1:['生きてる？'],h1:['うん。'],m2:['ご飯は？'],h2:['食べた。'],m3:['そう。'],z2:['…うあ？'],n5:['ゾンビ騒ぎでも、','家族の心配は、3秒で終わった。'],
 t1:['それでは、\n午前の会議を始めます。'],t2:['……田中さんだけ、\nやる気ありますね。'],n9:['この世界で、会議に\nいちばん積極的だったのは、','ゾンビだった。'],
 c3:['生存者はいますか！','いたら、反応してください！'],c2:['……反応なし。','ゾンビと判定。'],n7:[['ゾンビ発生から、1年。',0],['公式の生存者は、0人。',1.5]],n8:['……みんな、わりと\n元気に暮らしているようだ。'],
};
"""
t = t[:a] + NEW + t[b:]
t = t.replace("const C_T='#ffb84d';", "const C_T='#ffb84d';\nconst JPF=1;")
t = t.replace(".title1{top:320px;font-size:118px}", ".title1{top:320px;font-size:108px;white-space:nowrap}")
t = t.replace(".title2{top:450px;font-size:156px;letter-spacing:-4px}", ".title2{top:455px;font-size:150px;letter-spacing:-4px;white-space:nowrap}")
t = t.replace("top:640px;font-size:96px;letter-spacing:-4px}", "top:640px;font-size:80px;letter-spacing:-1px;white-space:nowrap}")
t = t.replace(".end1{position:absolute;left:0;right:0;text-align:center;top:520px;font-size:110px}", ".end1{position:absolute;left:0;right:0;text-align:center;top:520px;font-size:80px;white-space:nowrap}")
t = t.replace(".end2{position:absolute;left:0;right:0;text-align:center;top:690px;font-size:60px}", ".end2{position:absolute;left:0;right:0;text-align:center;top:690px;font-size:60px;white-space:nowrap}")
t = t.replace(".cap{", ".cap{") 
open('top.js', 'w', encoding='utf8').write(t)
sub('top.js', [("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Noto Sans CJK JP\"'")])
sub('scenes.js', [
 ("fillText('2호차',w/2,h/2+3)", "fillText('2号車',w/2,h/2+3)"),
 ("fillText('공식 생존자',w/2,140)", "fillText('公式の生存者',w/2,140)"), ("fillText('0명',w/2,240)", "fillText('0人',w/2,240)"),
 ('<div class="tag">ISTP × 좀비편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">ISTP인데</div><div class="title3 out">좀비 사태가 터진다면?</div>',
  '<div class="tag">ISTP × ゾンビ編</div><div class="title1 out">もし世界中が</div><div class="title2 out" style="color:${C_T}">ISTPで、</div><div class="title3 out">ゾンビが襲ってきたら？</div>'),
 ("bubI(spk.p,'…뭐지',{y:1.62,size:0.0026,fs:72})", "bubI(spk.p,'……なんだ',{y:1.62,size:0.0022,fs:72})"),
 ("bubZ(Z,'으어어어!!',{size:0.0042})", "bubZ(Z,'うあぁ！！',{size:0.0034})"),
 ("at(0,'p1',0.89)", "at(0,'p1',P1B)"),
 ("setBubble(bP,v?'빌런인가':'…뭐지',{bg:OR,fg:ORF,fs:72,size:0.0026})", "setBubble(bP,v?'ヴィランか':'……なんだ',{bg:OR,fg:ORF,fs:72,size:0.0022})"),
 ("2.1만", "2.1万"), ("<b></b>공유", "<b></b>シェア"), ("@cat_daily · 고양이 식빵 굽기", "@neko_nikki · 食パン座りの猫"),
 ("<i>긴급재난문자</i> 지금", "<i>緊急速報</i> 今"),
 ("[행정안전부] 전국 좀비 사태 발생. 외출을 자제하십시오.", "ゾンビが全国で発生中。<br>不要不急の外出は控えて。"),
 ("chip('좀비 사태 인지: 0명',330)", "chip('ゾンビ発生に気づいた人：0人',330)"),
 ("fillText('임시 대피소',w/2,h/2+6)", "fillText('臨時避難所',w/2,h/2+6)"),
 ("chip('3일 후')", "chip('3日後')"),
 ("동네 친구들", "地元の友達"), ("민수", "けんた"), ("야 좀비 사태래", "ゾンビ騒ぎだって"), ("지훈", "ゆうと"), ("아 그래?", "へー、そうなん？"), ("현우", "たくみ"), ("우리 집 모일 사람?", "うち集まる人？"), ("메시지 입력", "メッセージを入力"),
 ("<small>읽음</small>", "<small>既読</small>"), ("<small>답장</small><b>0</b>", "<small>返信</small><b>0</b>"),
 ("<small>대피소 이용자</small><b>0명</b>", "<small>避難所の利用者</small><b>0人</b>"),
 ("fillText('엄마',w/2,430)", "fillText('お母さん',w/2,430)"), ("fillText('수신 전화',w/2,500)", "fillText('着信',w/2,500)"),
 ("fillText('거절',130,800)", "fillText('拒否',130,800)"), ("fillText('응답',350,800)", "fillText('応答',350,800)"),
 ("bubZ(Zh,'…으어?',{size:0.0024})", "bubZ(Zh,'…うあ？',{size:0.0024})"),
 ("bubI(mom,'살아 있냐.'", "bubI(mom,'生きてる？'"), ("bubI(mom,'밥은.'", "bubI(mom,'ご飯は？'"), ("bubI(mom,'그래.'", "bubI(mom,'そう。'"),
 ("bubI(me,'어.'", "bubI(me,'うん。'"), ("bubI(me,'먹음.'", "bubI(me,'食べた。'"),
 ("chip('무음 모드: 3년째',170)", "chip('マナーモード：3年目',170)"), ("chip('안부 확인: 3초',330)", "chip('安否確認：3秒',330)"),
 ("div('who2','엄마')", "div('who2','お母さん')"), ("div('who2','나')", "div('who2','自分')"),
 ("통화 중 <i>00:00</i>", "通話中 <i>00:00</i>"),
 ("['박 팀장','이 주임','최 사원','정 과장','윤 대리','한 사원','오 주임','김 대리','서 대리','강 사원','임 과장','조 사원']", "['佐藤部長','鈴木','高橋','伊藤','渡辺','山本','中村','田中','小林','加藤','吉田','山田']"),
 ("<span>재택근무 · 오전 회의</span><span><i>●</i> REC 12명</span>", "<span>在宅勤務・午前会議</span><span><i>●</i> REC 12人</span>"),
 ('<div class="mu">음소거</div>', '<div class="mu">ミュート</div>'),
 ("<small>이달의 우수사원</small><b style=\"color:#d89a00\">김 대리</b>", "<small>今月の優秀社員</small><b style=\"color:#d89a00\">田中さん</b>"),
 ("chip('주인공 최대 리액션',330)", "chip('本人の最大リアクション',330)"),
 ("div('zst','좀비')", "div('zst','ゾンビ')"), ("chip('야간 생존자 수색',170)", "chip('夜間・生存者の捜索',170)"), ("div('yr out','1년 후')", "div('yr out','1年後')"),
 ("c2.font=`800 74px ${FONT}`;c2.fillText('좀비 사태 1년',w/2,240)", "c2.font=`800 66px ${FONT}`;c2.fillText('ゾンビ発生から1年',w/2,240)"),
 ("c2.font=`900 128px ${FONT}`;c2.fillText('공식 생존자 0명',w/2,420)", "c2.font=`900 92px ${FONT}`;c2.fillText('公式の生存者 0人',w/2,420)"),
 ("fillText('정부 \"생존자 확인 안 됨\"',w/2,h-30)", "fillText('政府「生存者は確認できず」',w/2,h-30)"),
 ("<small>공식 생존자</small><b>0명</b></div><div><small>실제 생존자</small><b style=\"color:#2a9d5c\">전 국민</b>", "<small>公式の生存者</small><b>0人</b></div><div><small>実際の生存者</small><b style=\"color:#2a9d5c\">全国民</b>"),
 ('<div class="hd">좀비 사태 1년</div><div class="big">공식 생존자 0명</div>', '<div class="hd">ゾンビ発生から1年</div><div class="big" style="font-size:88px">公式の生存者 0人</div>'),
 ('&nbsp;&nbsp;정부 "생존자 확인 안 됨" · 전국 아파트 창문 불빛은 매일 켜져 있어… · 라면 판매량 역대 최고', '&nbsp;&nbsp;政府「生存者は確認できず」 ・ 全国のマンションの窓の明かりは毎晩ついている… ・ カップ麺の売上、過去最高'),
 ("div('end1 out','다음 좀비편은?')", "div('end1 out','次のゾンビ編は何タイプ？')"), ("div('end2 out','팔로우하고 기다려 주세요')", "div('end2 out','コメントで教えてね')"),
])
sub('helpers.js', [("fillText('좀비 잡는',w/2,120)", "fillText('ゾンビ退治',w/2,120)"), ("fillText('귀요미들',w/2,185)", "fillText('かわいい隊',w/2,185)")])
# 한글 잔존 검사(주석 제외)
for f in ['scenes.js','top.js','common.js','base.js','helpers.js','head.html']:
    for i, l in enumerate(open(f, encoding='utf8'), 1):
        c = re.sub(r'//.*$', '', l) if not f.endswith('html') else l
        if re.search('[가-힣]', c): print('KOREAN', f, i, c.strip()[:160])
