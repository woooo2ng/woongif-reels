# 한국판 sp-enfp-zombie 화면 글씨 → 일본어 일괄 교체 (woong_if #26)
import re
def sub(path, pairs):
    s = open(path, encoding='utf8').read()
    for a, b in pairs:
        n = s.count(a)
        if n == 0:
            print('MISSING', path, repr(a[:70])); continue
        s = s.replace(a, b)
    open(path, 'w', encoding='utf8').write(s)

BAN = 'ゾンビ討伐 かわいい隊 ♥'
RP = [('301号室','えっ、こわい〜！みなさん大丈夫ですか？'),('302号室','302号室ですけど、一緒に隠れる人いませんか！'),('504号室','はーい！！'),('1203号室','私も！！お菓子持っていきます'),
('807号室','パジャマで行ってもいいですか？'),('205号室','何時までに行けばいいですか？'),('1102号室','えっ、ひとりだった〜泣'),('403号室','まくら持っていきますか？'),
('907号室','ボードゲームあります！！'),('601号室','www みんな302号室へ！！'),('1001号室','私も行きます！！！'),('303号室','隣です、今行きます'),
('708号室','えっ、私もひとりです〜泣'),('1504号室','カップ麺持っていきます！！'),('202号室','302号室ってどこですか？'),('906号室','行く行く行く行く'),
('1302号室','毛布3枚あります'),('401号室','私も私も！！'),('1110号室','エレベーターで行ってもいい？'),('804号室','友達も連れていっていい？'),
('505号室','今から出ます！！'),('1205号室','えっ、みんな集まってるww'),('306号室','お菓子は何が好きですか？'),('1404号室','私も行きたい！！！'),
('703号室','わ、パーティーだ'),('1001号室','向かってます〜'),('209号室','302号室、ドア開けてください！！'),('1506号室','wwwwwww'),
('610号室','私も！！'),('1108号室','ちょっと待って、髪乾かしてから行きます'),('402号室','ギター持っていきます'),('807号室','お布団持ちました！！')]

# ---- scenes.js
s = open('scenes.js', encoding='utf8').read()
i = s.index('  const RP=['); j = s.index('];', i) + 2
s = s[:i] + '  const RP=' + repr(RP).replace('(', '[').replace(')', ']') + ';' + s[j:]
open('scenes.js', 'w', encoding='utf8').write(s)
sub('scenes.js', [
 ("c.font=`900 54px ${FONT}`;c.fillText('좀비 잡는',w/2,120);c.font=`900 58px ${FONT}`;c.fillText('귀요미들',w/2,185)",
  "c.font=`900 46px ${FONT}`;c.fillText('ゾンビ討伐',w/2,120);c.font=`900 46px ${FONT}`;c.fillText('かわいい隊',w/2,185)"),
 ('ENFP × 좀비편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">ENFP인데</div><div class="title3 out">좀비 사태가 터진다면?</div>',
  'ENFP × ゾンビ編</div><div class="title1 out">もし世界中が</div><div class="title2 out" style="color:${C_T}">ENFPで、</div><div class="title3 out">ゾンビが襲ってきたら？</div>'),
 ('<div class="h"><i>긴급재난문자</i> 지금</div><div class="m">[행정안전부] 전국 좀비 사태 발생. 생존자는 <b style="color:#e2332d">각자</b> 조용히 숨으십시오.</div>',
  '<div class="h"><i>緊急速報</i> いま</div><div class="m">【緊急速報】全国でゾンビが発生。生存者は<b style="color:#e2332d">各自</b>、静かに隠れてください。</div>'),
 ('<div class="head">긴급재난문자 <small>#행정안전부</small></div>', '<div class="head">緊急速報メール <small>送信専用</small></div>'),
 ('[행정안전부] 생존자는 각자 조용히 숨으십시오.', '【緊急速報】生存者は各自、静かに隠れてください。'),
 ('회신이 불가능한 번호입니다', '送信専用のため返信できません'),
 ('<div class="box">메시지 입력</div>', '<div class="box">メッセージを入力</div>'),
 ("chip('답장 0개',95)", "chip('返信 0件',95)"),
 ("`답장 ${fmt(n)}개`", "`返信 ${fmt(n)}件`"),
 ('<small>각자 숨은 사람</small><b>0명</b></div><div><small>302호에 숨은 사람</small><b>30명</b>', '<small>各自で隠れた人</small><b>0人</b></div><div><small>302号室に隠れた人</small><b>30人</b>'),
 ("'과자 가져왔어요!!'", "'お菓子持ってきた！！'"), ("'저 잠옷인데 괜찮죠?'", "'パジャマだけどいい？'"),
 ("'좀비 잡는 귀요미들 ♥'", "'" + BAN + "'"),
 ("[A,'우리 진짜 완벽하게 살아남자!!']", "[A,'ぜったい、みんなで\\n生き残ろうね！！']"),
 ("[A,'우리 생존 브이로그 찍자!!']", "[A,'サバイバルの\\nブイログ撮ろうよ！！']"),
 ("[B,'좀비랑 친해지는 법도 연구하자!']", "[B,'ゾンビと仲良くなる\\n方法も研究しよう！']"),
 ("[A,'생존 굿즈 만들자! 좀비 키링!!']", "[A,'サバイバルグッズ作ろう！\\nゾンビのキーホルダー！！']"),
 ("[B,'새 생존자 오면 환영 파티 하자!!']", "[B,'新しい生存者が来たら\\n歓迎パーティーしよう！！']"),
 ("[A,'어? 새 손님 왔나 봐!!']", "[A,'あれ？新しいお客さん\\n来たかも！！']"),
 ("textSprite('똑똑',100,'#ff4d9a',0.0045)", "textSprite('コンコン',90,'#ff4d9a',0.0045)"),
 ("textSprite('쿵…',120,'#ffffff',0.005)", "textSprite('ドン…',120,'#ffffff',0.005)"),
 ("textSprite('뿅',90,'#ffd84d',0.004)", "textSprite('ポン',90,'#ffd84d',0.004)"),
 ("chip('1일 차 · 생존 회의')", "chip('1日目・サバイバル会議')"),
 ("['▶ 생존 브이로그 채널','좀비랑 친해지기 연구','좀비 키링 굿즈','새 손님 환영 파티 ★']", "['▶ サバイバルVlog','ゾンビと仲良くなる研究','ゾンビのキーホルダー','新入り歓迎パーティー ★']"),
 ("chip('아이디어 0개',230)", "chip('アイデア 0個',230)"), ("`아이디어 ${n}개`", "`アイデア ${n}個`"),
 ("chip('31번째 생존자 · 환영식: 박수')", "chip('31人目・歓迎会：拍手')"),
 ("chip('32번째 생존자 · 환영식: 현수막 + 폭죽')", "chip('32人目・歓迎会：横断幕＋クラッカー')"),
 ("div('judge','33번째 손님: 좀비')", "div('judge','33人目のお客さん：ゾンビ')"),
 ("'새 생존자다!!'", "'新しい生存者だ！！'"),
 ("'어서 오세요!!'", "'ようこそー！！'"),
 ("'오늘 손님 많다!!'", "'今日はお客さん多いね！！'"),
 ("'으어…!'", "'うあ…！'"),
 ("'환영해요 32번째 생존자님 ♥'", "'32人目の生存者さん ようこそ♥'"),
 ("'…으어?'", "'…うあ？'"), ("'…꺄아?'", "'…きゃあ？'"), ("'꺄아아악!!'", "'きゃああ！！'"),
 ("div('judge','좀비 · 생존자 구분 불가')", "div('judge','ゾンビ？生存者？ 見分けつかず')"),
 ("chip('1년 후')", "chip('1年後')"), ("chip('생존자: 0명',345)", "chip('生存者：0人',345)"),
 ("['민지','준호','하린','도윤','서아','지우','예준','수빈']", "['みずき','はると','ひなた','そうた','あおい','ゆい','れん','さくら']"),
 ("['으어ㅋㅋㅋ','으어ㅋㅋㅋㅋ','으어?? ㅋㅋ','ㅋㅋㅋ으어','으어 ♥','으어ㅋㅋㅋㅋㅋㅋ','으어어ㅋㅋ']", "['うあ〜www','うあ〜wwww','うあ？？ww','www うあ','うあ ♥','うあ〜wwwwww','うああww']"),
 ('(단체 사진)', '(集合写真)'), ('으어 ♥ 30', 'うあ ♥ 30'),
 ('좀비 잡는 귀요미들 <small>30</small>', 'ゾンビ討伐 かわいい隊 <small>30</small>'),
 ('<div class="box">으어…</div>', '<div class="box">うあ…</div>'),
 ("div('end1 out','다음 좀비편은?')", "div('end1 out','次のゾンビ編は？')"), ("div('end2 out','팔로우하고 기다려 주세요')", "div('end2 out','コメントで教えてね')"),
 ("Noto Sans CJK KR", "Noto Sans CJK JP"),
 ("background:#b2c7da", "background:#8fa8cf"),
])
# ---- head.html / top.js
sub('head.html', [
 ("Noto Sans CJK KR", "Noto Sans CJK JP"),
 ("font-size:62px;line-height:1.32;letter-spacing:-1px;word-break:keep-all}", "font-size:60px;line-height:1.32;letter-spacing:0;white-space:pre-line}"),
])
s = open('top.js', encoding='utf8').read()
s = s.replace("Noto Sans CJK KR", "Noto Sans CJK JP")
s = s.replace(".title3{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:120px;letter-spacing:-3px}", ".title3{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:84px;letter-spacing:-1px}")
s = s.replace(".title1{top:320px;font-size:120px}", ".title1{top:320px;font-size:108px}")
i = s.index('const TXT={'); j = s.index('};', i) + 2
TXT = r'''const TXT={
 n1:[''],a1:[['速報です。',0],['生存者は各自、',1.05],['静かに隠れてください！',2.2]],
 r1:['えっ、こわい〜！\nみなさん大丈夫ですか？'],r2:['302号室ですけど、\n一緒に隠れる人いませんか！'],
 n2:[['ゾンビより怖いものが、\nありました。',0],['ひとりでいることです。',2.7]],
 i1:['サバイバルの\nブイログ撮ろうよ！！'],i2:['ゾンビと仲良くなる方法も、\n研究しよう！'],i3:['サバイバルグッズ作ろう！\nゾンビのキーホルダー！！'],i5:['新しい生存者が来たら、\n歓迎パーティーしよう！！'],G3:['いいね！！！'],nw:['あれ？\n新しいお客さん来たかも！！'],
 G1:['ようこそー！！'],G1b:['ようこそー！！'],g3:['今日はお客さん多いね！！'],G2:['ようこそ〜！！'],
 n7:[['新しいお客さんは、\nいつでもうれしいものでした。',0],['33人目のお客さんだけは、\n別ですけど。',3.2]],
 e2:['ぜったい、みんなで\n生き残ろうね！！'],
 z1:['うあ…！'],
 S:['きゃあああ！！！'],z2:['…うあ？'],e6:['……きゃあ？'],
 n5:[['ゾンビも混乱しました。',0],['どっちも両腕を広げて、\n叫びながら、',1.85],['人に走ってきたからです。',3.9]],
 z4:['うあ〜 wwww'],
 n6:[['ゾンビが出てから、一年。',0],['結局、みんな\nゾンビになりました。',2.0],['でも、グループラインは、',4.35],['まだ生きています。',5.7]],
};'''
s = s[:i] + TXT + s[j:]
open('top.js', 'w', encoding='utf8').write(s)
# ---- 말풍선 줄바꿈(\n) 지원
h = open('head.html', encoding='utf8').read()
old_start = h.index('function bubbleTex(text,bg,fg,fs){'); old_end = h.index('\n}\n', old_start) + 3
new = '''function bubbleTex(text,bg,fg,fs){
  const key=text+bg+fg+fs; if(texCache[key])return texCache[key];
  const c=document.createElement('canvas'),ctx=c.getContext('2d');
  const L=String(text).split('\\n');
  ctx.font=`900 ${fs}px ${FONT}`;const tw=Math.max(...L.map(l=>ctx.measureText(l).width));
  const pad=fs*0.55,lh=fs*1.18,h=fs*0.37+lh*L.length+(L.length>1?fs*0.1:0),tail=fs*0.32,rad=Math.min(h/2,fs*0.9);
  c.width=Math.ceil(tw+pad*2)+8;c.height=Math.ceil(h+tail)+8;
  ctx.translate(4,4);
  ctx.fillStyle='rgba(0,0,0,0.18)';rr(ctx,0,4,c.width-8,h,rad);ctx.fill();
  ctx.fillStyle=bg;rr(ctx,0,0,c.width-8,h,rad);ctx.fill();
  ctx.beginPath();const cx=(c.width-8)/2;ctx.moveTo(cx-tail*0.8,h-2);ctx.lineTo(cx,h+tail);ctx.lineTo(cx+tail*0.8,h-2);ctx.fill();
  ctx.font=`900 ${fs}px ${FONT}`;ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';
  L.forEach((l,k)=>ctx.fillText(l,cx,(h-lh*L.length)/2+lh*(k+0.5)+fs*0.04));
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  return texCache[key]={t,w:c.width,h:c.height};
}
'''
h = h[:old_start] + new + h[old_end:]
open('head.html', 'w', encoding='utf8').write(h)
print('ok')
