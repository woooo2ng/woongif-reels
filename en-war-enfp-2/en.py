# [EN] war-enfp-2 on-screen text KO -> EN (run once on the Korean originals)
def sub(s, pairs, name):
    for old, new, cnt in pairs:
        c = s.count(old)
        assert c == cnt, (name, old[:60], c, cnt)
        s = s.replace(old, new)
    return s
h = open('head.html').read()
h = h.replace("font-family:'Noto Sans CJK KR'", "font-family:'Inter','Noto Sans CJK KR'").replace("const FONT='\"Noto Sans CJK KR\"'", "const FONT='\"Inter\",\"Noto Sans CJK KR\"'")
assert "word-break:keep-all}" in h
h = h.replace("word-break:keep-all}", "white-space:pre-line}")
open('head.html', 'w').write(h)
t = open('top.js').read()
t = t.replace("'Noto Sans CJK KR'", "'Inter'")
i0 = t.index('const TXT={'); i1 = t.index('};', i0) + 2
TXT = r'''const TXT={
 n1:['What if everyone\nwas an ENFP…','and war broke out again?'],
 g1:['…Just a K?','After everything we’ve been through…\njust a K?!'],g2:['All troops!\nWe’re going to war again!!'],
 n2:['A year of peace.','Then war broke out again.','The reason? One single K.'],
 g3:['Oh, come on~ it’s fine!!','All troops, halt!'],g5:['All troops, charge again!!'],
 g4b:['…You said you were driving.','You went on a trip…\nwithout me?'],n3b:['The one thing an ENFP\ncan’t stand…','isn’t an attack.','It’s being left out.'],
 g11:['I need to show them\nI’m mad.','Operation…\nLeft on Read!'],n8:['Operation Left on Read','lasted less than\nthree minutes.'],
 g8:['…Honestly?','That one K really hurt.'],
 e1:['…Me too.','You left me off your\nClose Friends story.','The green circle…','I was the only\none missing.'],
 g9:['Oh no…\nI’m so sorry…'],
 n6:['Instead of bullets,','a whole year of hurt\nfeelings came flying.','And in three minutes,\nit was all sorted out.'],
 g10:['Article one.','Every reply needs at least\nthree exclamation marks.'],e2:['Deal!!!'],
 n7:['War, year two.\nCasualties: zero.','Article one of the peace treaty:','three exclamation marks.\nMinimum.'],
};'''
t = t[:i0] + TXT + t[i1:]
open('top.js', 'w').write(t)
s = open('scenes_main.js').read()
s = s.replace("'Noto Sans CJK KR'", "'Inter'")
P = [
('<div class="tag">ENFP × 전쟁편 2탄</div><div class="title1 out" style="top:320px">온 세상이</div><div class="title2 out" style="color:${C_P};top:455px">ENFP인데</div><div class="title3 out" style="top:640px">전쟁이 또 난다면?</div>',
 '<div class="tag">WHAT IF · WAR PART 2</div><div class="title1 out" style="top:320px;font-size:100px">What if everyone</div><div class="title2 out" style="color:${C_P};top:445px;font-size:170px">was ENFP</div><div class="title3 out" style="top:650px;font-size:92px;white-space:nowrap">and war broke out again?</div>', 1),
('<div class="sd">전송</div>', '<div class="sd">Send</div>', 1),
("x.fillText('양국 우정 1주년 축제 ♥',w/2,h/2+6)", "x.font=`900 66px ${FONT}`;x.fillText('FRIENDSHIP FESTIVAL · YEAR 1 ♥',w/2,h/2+6)", 1),
("textSprite('ㅋ',260,'#ffffff',0.0042)", "textSprite('K',360,'#ffffff',0.0034)", 1),
("chip('평화 1년째 ♥',830)", "chip('Year 1 of peace ♥',830)", 1),
("</b>아군 장군 · 방금</div><div class=\"txt\">우정 1주년!!<br>다들 사랑해 ♥</div>", "</b>Ally General · just now</div><div class=\"txt\">1 year of friendship!!<br>Love you all ♥</div>", 1),
("<div>적장님의 답장<br><small style=\"font-size:30px;color:#888\">방금</small></div><span>ㅋ</span>", "<div>Enemy General replied<br><small style=\"font-size:30px;color:#888\">just now</small></div><span>k.</span>", 1),
("chip('받은 ㅋ: 1개',100)", "chip('Reply received: “k.”',100)", 1),
("const PT=['흥!','나만 빼고…','흥!!','여행…?','삐짐']", "const PT=['Hmph!','Left me out…','HMPH!!','A trip…?','Pouting']", 1),
("kphone('적장 ♥'", "kphone('Enemy General ♥'", 2),
("kmsg(P,'적장','헐 미안ㅠㅠㅠ 운전 중이었어ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ'", "kmsg(P,'Enemy','omg sorry!! i was driving lmaooooo'", 1),
("ini:'적',tm:'방금'", "ini:'E',tm:'now'", 1),
("</b>적장 · 방금</div><div class=\"txt\" style=\"top:200px\">여행 가는 길~ ㅋㅋ</div>", "</b>Enemy General · just now</div><div class=\"txt\" style=\"top:200px\">road trip time~ lol</div>", 1),
('<div class="loc" style="top:640px">with 옆 나라 장군</div>', '<div class="loc" style="top:640px">with the General next door</div>', 1),
("chip('서운함: MAX',1140)", "chip('Hurt feelings: MAX',1140)", 1),
("x.fillText('작전명: 읽씹',w/2,h/2+6)", "x.font=`900 56px ${FONT}`;x.fillText('OPERATION',w/2,h/2-62);x.font=`900 100px ${FONT}`;x.fillText('LEFT ON READ',w/2,h/2+40)", 1),
("kmsg(P,'적장','헐 왜 읽고 답장 안 해ㅠㅠ',{av:'#9a8fd0',ini:'적',tm:'2:00'})", "kmsg(P,'Enemy','wait you read it and didn’t reply??',{av:'#9a8fd0',ini:'E',tm:'2:00'})", 1),
("kmsg(P,'적장','혹시 화났어…?',{av:'#9a8fd0',ini:'적',tm:'2:01'})", "kmsg(P,'Enemy','are you mad…?',{av:'#9a8fd0',ini:'E',tm:'2:01'})", 1),
("kmsg(P,'적장','나 진짜 미안해ㅠㅠㅠ',{av:'#9a8fd0',ini:'적',tm:'2:02'})", "kmsg(P,'Enemy','i’m so sorry fr',{av:'#9a8fd0',ini:'E',tm:'2:02'})", 1),
("kmsg(P,'','…우리 얘기 좀 해.',{me:true,tm:'2:02'})", "kmsg(P,'','…we need to talk.',{me:true,tm:'2:02'})", 1),
("kmsg(P,'적장','나 지금 노을해변 ㅠㅠ<br>와 줄 수 있어?',{av:'#9a8fd0',ini:'적',tm:'2:03'})", "kmsg(P,'Enemy','i’m at Sunset Beach rn<br>can you come?',{av:'#9a8fd0',ini:'E',tm:'2:03'})", 1),
("kmsg(P,'적장','<div style=\"width:400px", "kmsg(P,'Enemy','<div style=\"width:400px", 1),
("위치 공유 · 노을해변</div>',{av:'#9a8fd0',ini:'적',tm:'2:03'})", "Location shared · Sunset Beach</div>',{av:'#9a8fd0',ini:'E',tm:'2:03'})", 1),
("P.box.textContent=typing?'…우리 얘기 좀 해.'.slice(0,Math.ceil(10*clamp01((t-E.type)/0.75))):''", "P.box.textContent=typing?'…we need to talk.'.slice(0,Math.ceil(17*clamp01((t-E.type)/0.75))):''", 1),
("ch.textContent=e<1.2?'읽씹 0분 경과':e<2.4?'읽씹 1분 경과':e<3.3?'읽씹 2분 경과':'읽씹 2분 59초…'", "ch.textContent=e<1.2?'Left on read: 0 min':e<2.4?'Left on read: 1 min':e<3.3?'Left on read: 2 min':'Left on read: 2 min 59 sec…'", 1),
("'…저 먼저 가 볼게요'", "'…I’ll see myself out'", 1),
("const LINES=['나 생일 축하 늦게 했잖아','단톡 읽씹했잖아','나만 사진 이상하게 나왔잖아','내 스토리만 안 봤잖아','맨날 나만 먼저 연락하잖아','이모티콘 하나로 끝냈잖아']", "const LINES=['Late birthday text','Left the group chat on read','Only my photo is blurry','Skipped only my story','I always text first','One emoji. That’s it.']", 1),
("(p,'ㅋㅋㅋㅋ',{size:0.0024", "(p,'haha!',{size:0.0024", 1),
("<small>친한 친구 스토리</small>", "<small>Close Friends story</small>", 1),
("<b>나만 없음</b>", "<b>Only me missing</b>", 1),
("'서운함 1,204건 · 해소까지 3분':`1년 치 서운함 공개: ${fmt(n)}건`", "'Hurt feelings: 1,204 · resolved in 3 min':`A year of hurt feelings: ${fmt(n)}`", 1),
("x.fillText('평화 협정 체결 ♥',w/2,h/2+6)", "x.fillText('PEACE TREATY SIGNED ♥',w/2,h/2+6)", 1),
("<h1>평화 협정</h1>", "<h1>Peace Treaty</h1>", 1),
('<div class="a">아군 장군<span></span></div><div class="f">적장<span></span></div>', '<div class="a">Ally General<span></span></div><div class="f">Enemy General<span></span></div>', 1),
("const L1='제1조. ㅋ는 다섯 개 이상 친다.',L2='제2조. 스토리는 서로 무조건 하트.'", "const L1='Article 1. Every reply needs 3+ exclamation marks.',L2='Article 2. Always heart each other’s stories.'", 1),
("div('stampP','체결')", "div('stampP','SIGNED')", 1),
("kphone('양국 우정 단톡방','6,000'", "kphone('Friendship Group Chat','6,000'", 1),
("const KS=['ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋ (다섯 개 이상 ✔)','ㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ']",
 "const KS=['YAYYYY!!!!!!','thank you!!!!!','so happy!!!!!!!!','okay!!! (3+ ✓)','love you!!!!!!','wait I can’t!!!!','so fun!!!!!!','the best!!!!!!!!']", 1),
("i%2?'적군 병사':'아군 병사'", "i%2?'Enemy soldier':'Ally soldier'", 1),
("ini:i%2?'적':'아'", "ini:i%2?'E':'A'", 1),
("<small>전쟁</small><b style=\"color:#555\">2년째</b></div><div><small>사상자</small><b>0명</b>", "<small>War</small><b style=\"color:#555\">Year 2</b></div><div><small>Casualties</small><b>0</b>", 1),
("div('end1 out','다음 전쟁편은?'),e2=div('end2 out','팔로우하고 기다려 주세요')", "div('end1 out','Which type is next?'),e2=div('end2 out','Tell us in the comments')", 1),
("p1.innerHTML=n1>=L1.length?'제1조. <b>ㅋ는 다섯 개 이상</b> 친다.':L1.slice(0,n1)", "p1.innerHTML=n1>=L1.length?'Article 1. Every reply needs <b>3+ exclamation marks</b>.':L1.slice(0,n1)", 1),
("sgA.textContent=t>=E.sign-0.5?'초록♥':'';sgF.textContent=t>=E.sign-0.25?'보라♥':''", "sgA.textContent=t>=E.sign-0.5?'Green♥':'';sgF.textContent=t>=E.sign-0.25?'Purple♥':''", 1),
]
s = sub(s, P, 'scenes_main')
open('scenes_main.js', 'w').write(s)
b = open('scenes_base.js').read().replace("'작전 회의'", "'War Council'")
open('scenes_base.js', 'w').write(b)
print('ok')
