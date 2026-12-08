# [JP] 한국판 war-enfp-2 화면 글씨를 일본어로 바꾼다 (한 번만 실행)
def sub(s, pairs, name):
    for old, new, cnt in pairs:
        c = s.count(old)
        assert c == cnt, (name, old[:60], c, cnt)
        s = s.replace(old, new)
    return s
# ---------- head.html
h = open('head.html').read()
h = h.replace("'Noto Sans CJK KR'", "'Noto Sans CJK JP'").replace('"Noto Sans CJK KR"', '"Noto Sans CJK JP"')
h = h.replace("letter-spacing:-1px;word-break:keep-all}", "letter-spacing:-1px;white-space:pre-line;line-break:strict}")
open('head.html', 'w').write(h)
# ---------- top.js
t = open('top.js').read()
t = t.replace("'Noto Sans CJK KR'", "'Noto Sans CJK JP'")
i0 = t.index('const TXT={'); i1 = t.index('};', i0) + 2
TXT = r'''const TXT={
 n1:['もし世界中がENFPで、\nまた戦争が起きたら？'],
 g1:['……「。」だけ？','ぼくたちの仲で、\n「。」だけ？'],g2:['全軍、また戦争だ！！'],
 n2:['1年ぶりに、戦争が再開した。','理由は、「。」だけだった。'],
 g3:['なんだ〜、いいよいいよ！！','全軍、停止！'],g5:['全軍、もう一度、突撃！！'],
 g4b:['……運転中って言ってたよね。','ぼく抜きで、\n旅行に行くの？'],n3b:['ENFPがいちばん\n耐えられないのは、','攻撃ではなかった。','自分抜きで\n遊びに行かれることだった。'],
 g11:['ちゃんと怒ってるって\n見せなきゃ。','作戦名、既読スルー！'],n8:['既読スルー作戦は、','3分ももたなかった。'],
 g8:['……正直に言うね。','あの「。」だけ、\nほんとにさみしかった。'],
 e1:['……おれも。','お前の「親しい友達」の\nストーリー、','おれだけ\n入ってなかったじゃん。','緑の丸……','おれのとこだけ、\nなかった。'],
 g9:['えっ……ごめん……\nごめんね……'],
 n6:['銃声のかわりに、','1年分のさみしさが\n飛び交った。','そして3分で、\n全部解決した。'],
 g10:['第一条。','返信には「！」を\n三つ以上つけること。'],e2:['のった！！！'],
 n7:['戦争2年目、死者0人。','両国の平和協定、第一条。','「！」は、三つ以上。'],
};'''
t = t[:i0] + TXT + t[i1:]
open('top.js', 'w').write(t)
# ---------- scenes_main.js
s = open('scenes_main.js').read()
s = s.replace("'Noto Sans CJK KR'", "'Noto Sans CJK JP'")
P = [
# 타이틀
('<div class="tag">ENFP × 전쟁편 2탄</div><div class="title1 out" style="top:320px">온 세상이</div><div class="title2 out" style="color:${C_P};top:455px">ENFP인데</div><div class="title3 out" style="top:640px">전쟁이 또 난다면?</div>',
 '<div class="tag">ENFP × 戦争編 第2弾</div><div class="title1 out" style="top:320px;font-size:120px">もし世界中が</div><div class="title2 out" style="color:${C_P};top:470px">ENFPで、</div><div class="title3 out" style="top:660px;font-size:100px;white-space:nowrap">また戦争が起きたら？</div>', 1),
('<div class="sd">전송</div>', '<div class="sd">送信</div>', 1),
("x.fillText('양국 우정 1주년 축제 ♥',w/2,h/2+6)", "x.fillText('両国 友好1周年祭 ♥',w/2,h/2+6)", 1),
("x.font=`900 92px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('両国", "x.font=`900 84px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('両国", 1),
("textSprite('ㅋ',260,'#ffffff',0.0042)", "textSprite('。',420,'#ffffff',0.0027)", 1),
("chip('평화 1년째 ♥',830)", "chip('平和1年目 ♥',830)", 1),
("</b>아군 장군 · 방금</div><div class=\"txt\">우정 1주년!!<br>다들 사랑해 ♥</div>", "</b>味方の将軍 · たった今</div><div class=\"txt\">友好1周年！！<br>みんな大好き ♥</div>", 1),
("<div>적장님의 답장<br><small style=\"font-size:30px;color:#888\">방금</small></div><span>ㅋ</span>", "<div>敵将からの返信<br><small style=\"font-size:30px;color:#888\">たった今</small></div><span style=\"font-size:90px\">。</span>", 1),
("chip('받은 ㅋ: 1개',100)", "chip('返信：「。」ひとつ',100)", 1),
("const PT=['흥!','나만 빼고…','흥!!','여행…?','삐짐']", "const PT=['むぅ！','ぼく抜きで…','むぅ〜！！','旅行…？','すねた']", 1),
("kphone('적장 ♥'", "kphone('敵将 ♥'", 2),
("kmsg(P,'적장','헐 미안ㅠㅠㅠ 운전 중이었어ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ'", "kmsg(P,'敵将','ごめんね〜！運転中だったwwwwwwww'", 1),
("ini:'적',tm:'방금'", "ini:'敵',tm:'たった今'", 1),
("</b>적장 · 방금</div><div class=\"txt\" style=\"top:200px\">여행 가는 길~ ㅋㅋ</div>", "</b>敵将 · たった今</div><div class=\"txt\" style=\"top:200px\">旅行に行く途中〜 ww</div>", 1),
('<div class="loc" style="top:640px">with 옆 나라 장군</div>', '<div class="loc" style="top:640px">隣の国の将軍と一緒</div>', 1),
("chip('서운함: MAX',1140)", "chip('さみしさ：MAX',1140)", 1),
("x.fillText('작전명: 읽씹',w/2,h/2+6)", "x.font=`900 62px ${FONT}`;x.fillText('作戦名',w/2,h/2-62);x.font=`900 124px ${FONT}`;x.fillText('既読スルー',w/2,h/2+50)", 1),
("kmsg(P,'적장','헐 왜 읽고 답장 안 해ㅠㅠ',{av:'#9a8fd0',ini:'적',tm:'2:00'})", "kmsg(P,'敵将','え、なんで既読スルーするの…？',{av:'#9a8fd0',ini:'敵',tm:'2:00'})", 1),
("kmsg(P,'적장','혹시 화났어…?',{av:'#9a8fd0',ini:'적',tm:'2:01'})", "kmsg(P,'敵将','もしかして、怒ってる…？',{av:'#9a8fd0',ini:'敵',tm:'2:01'})", 1),
("kmsg(P,'적장','나 진짜 미안해ㅠㅠㅠ',{av:'#9a8fd0',ini:'적',tm:'2:02'})", "kmsg(P,'敵将','ほんとにごめんね〜〜',{av:'#9a8fd0',ini:'敵',tm:'2:02'})", 1),
("kmsg(P,'','…우리 얘기 좀 해.',{me:true,tm:'2:02'})", "kmsg(P,'','……話そう。',{me:true,tm:'2:02'})", 1),
("kmsg(P,'적장','나 지금 노을해변 ㅠㅠ<br>와 줄 수 있어?',{av:'#9a8fd0',ini:'적',tm:'2:03'})", "kmsg(P,'敵将','いま夕焼けビーチにいるの。<br>来てくれる？',{av:'#9a8fd0',ini:'敵',tm:'2:03'})", 1),
("kmsg(P,'적장','<div style=\"width:400px", "kmsg(P,'敵将','<div style=\"width:400px", 1),
("위치 공유 · 노을해변</div>',{av:'#9a8fd0',ini:'적',tm:'2:03'})", "位置情報を共有 · 夕焼けビーチ</div>',{av:'#9a8fd0',ini:'敵',tm:'2:03'})", 1),
("P.box.textContent=typing?'…우리 얘기 좀 해.'.slice(0,Math.ceil(10*clamp01((t-E.type)/0.75))):''", "P.box.textContent=typing?'……話そう。'.slice(0,Math.ceil(6*clamp01((t-E.type)/0.75))):''", 1),
("ch.textContent=e<1.2?'읽씹 0분 경과':e<2.4?'읽씹 1분 경과':e<3.3?'읽씹 2분 경과':'읽씹 2분 59초…'", "ch.textContent=e<1.2?'既読スルー 0分経過':e<2.4?'既読スルー 1分経過':e<3.3?'既読スルー 2分経過':'既読スルー 2分59秒…'", 1),
("'…저 먼저 가 볼게요'", "'……お先に失礼します'", 1),
("const LINES=['나 생일 축하 늦게 했잖아','단톡 읽씹했잖아','나만 사진 이상하게 나왔잖아','내 스토리만 안 봤잖아','맨날 나만 먼저 연락하잖아','이모티콘 하나로 끝냈잖아']", "const LINES=['誕生日の連絡、遅かったよね','グループLINE既読スルーされた','集合写真、ぼくだけ変顔','ぼくのストーリーだけ見てない','いつもぼくから連絡してる','スタンプ一個で終了']", 1),
("(p,'ㅋㅋㅋㅋ',{size:0.0024", "(p,'あはは！',{size:0.0024", 1),
("<small>친한 친구 스토리</small>", "<small>「親しい友達」ストーリー</small>", 1),
("<b>나만 없음</b>", "<b>おれだけ入ってない</b>", 1),
("'서운함 1,204건 · 해소까지 3분':`1년 치 서운함 공개: ${fmt(n)}건`", "'さみしさ1,204件 · 解決まで3分':`1年分のさみしさ公開：${fmt(n)}件`", 1),
("x.fillText('평화 협정 체결 ♥',w/2,h/2+6)", "x.fillText('平和協定 締結 ♥',w/2,h/2+6)", 1),
("<h1>평화 협정</h1>", "<h1>平和協定</h1>", 1),
('<div class="a">아군 장군<span></span></div><div class="f">적장<span></span></div>', '<div class="a">味方の将軍<span></span></div><div class="f">敵将<span></span></div>', 1),
("const L1='제1조. ㅋ는 다섯 개 이상 친다.',L2='제2조. 스토리는 서로 무조건 하트.'", "const L1='第一条　返信には「！」を三つ以上つけること。',L2='第二条　お互いのストーリーには、必ずハートで反応すること。'", 1),
("div('stampP','체결')", "div('stampP','締結')", 1),
("kphone('양국 우정 단톡방','6,000'", "kphone('両国なかよしグループ','6,000'", 1),
("const KS=['ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋ (다섯 개 이상 ✔)','ㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ']",
 "const KS=['やったー！！！！！！','ありがと！！！！！','うれしい！！！！！！！！','おっけー！！！（三つ以上 ✓）','だいすき！！！！！！','まって、むり！！！！','たのしい！！！！！！','さいこう！！！！！！！！']", 1),
("i%2?'적군 병사':'아군 병사'", "i%2?'敵兵':'味方の兵'", 1),
("ini:i%2?'적':'아'", "ini:i%2?'敵':'味'", 1),
("<small>전쟁</small><b style=\"color:#555\">2년째</b></div><div><small>사상자</small><b>0명</b>", "<small>戦争</small><b style=\"color:#555\">2年目</b></div><div><small>死者</small><b>0人</b>", 1),
("div('end1 out','다음 전쟁편은?'),e2=div('end2 out','팔로우하고 기다려 주세요')", "div('end1 out','次の戦争編は、<br>どのタイプ？'),e2=div('end2 out','コメントで教えてね')", 1),
("p1.innerHTML=n1>=L1.length?'제1조. <b>ㅋ는 다섯 개 이상</b> 친다.':L1.slice(0,n1)", "p1.innerHTML=n1>=L1.length?'第一条　返信には<b>「！」を三つ以上</b>つけること。':L1.slice(0,n1)", 1),
("sgA.textContent=t>=E.sign-0.5?'초록♥':'';sgF.textContent=t>=E.sign-0.25?'보라♥':''", "sgA.textContent=t>=E.sign-0.5?'緑♥':'';sgF.textContent=t>=E.sign-0.25?'紫♥':''", 1),
]
s = sub(s, P, 'scenes_main')
open('scenes_main.js', 'w').write(s)
b = open('scenes_base.js').read().replace("'작전 회의'", "'作戦会議'")
open('scenes_base.js', 'w').write(b)
print('ok')
