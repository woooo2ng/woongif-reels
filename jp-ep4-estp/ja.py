# 영어판 코드의 화면 글씨를 일본어로 교체 (모든 치환은 정확히 일치해야 함)
import re,sys
def sub(fn,pairs):
    s=open(fn,encoding='utf-8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',fn,a[:60]); sys.exit(1)
        s=s.replace(a,b)
    open(fn,'w',encoding='utf-8').write(s)
sub('head.html',[
 ("font-family:'Inter',sans-serif","font-family:'Noto Sans CJK JP',sans-serif"),
 ('const FONT=\'"Inter"\'','const FONT=\'"Noto Sans CJK JP"\''),
 ("letter-spacing:-1px;word-break:keep-all}","letter-spacing:-1px;white-space:pre-line}"),
])
sub('scenes_b.js',[
 ("labelSprite('OUT',{bg:'rgba(255,255,255,0.92)',fg:'#555',fs:44,r:12,size:0.0058})","labelSprite('外出中',{bg:'rgba(255,255,255,0.92)',fg:'#555',fs:44,r:12,size:0.0052})"),
 ('<div class="title1 out" style="font-size:104px;letter-spacing:-2px;top:345px">What if everyone</div><div class="title2 out" style="color:${RED};font-size:162px;top:486px;letter-spacing:-4px">was ESTP?</div>',
  '<div class="title1 out" style="font-size:100px;letter-spacing:-2px;top:300px">もし世界中が</div><div class="title2 out" style="color:${RED};font-size:200px;top:430px;letter-spacing:-4px">ESTP</div><div class="title3 out" style="position:absolute;left:0;right:0;text-align:center;font-size:110px;top:670px;letter-spacing:-2px">だったら？</div>'),
 ("const tag=ui.querySelector('.tag'),t1=ui.querySelector('.title1'),t2=ui.querySelector('.title2');","const tag=ui.querySelector('.tag'),t1=ui.querySelector('.title1'),t2=ui.querySelector('.title2'),t3=ui.querySelector('.title3');"),
 ("t2.style.transform=`scale(${pop((t-0.25)/0.35)})`;t2.style.opacity=clamp01((t-0.25)/0.08);","t2.style.transform=`scale(${pop((t-0.25)/0.35)})`;t2.style.opacity=clamp01((t-0.25)/0.08);\n    t3.style.transform=`scale(${pop((t-0.45)/0.35)})`;t3.style.opacity=clamp01((t-0.45)/0.08);"),
 ("makeBubble('lol',{...BUBW,fs:60,size:0.0055});lol.position.set(-2.3","makeBubble('ウケるw',{...BUBW,fs:60,size:0.0050});lol.position.set(-2.3"),
 ("makeBubble('One more round!',{...BUBP,fs:60,size:0.0055})","makeBubble('もう1回！',{...BUBP,fs:60,size:0.0050})"),
 ('chip("Sat 10:00 AM · 0 people home")','chip("土曜 10:00 · 在宅 0人")'),
 ("chip('River Park · packed')","chip('河川敷 · 満員')"),
 ("makeBubble('Plans when we land?',{...BUBP,fs:60,size:0.0036})","makeBubble('着いたらどうする？',{...BUBP,fs:56,size:0.0030})"),
 ("makeBubble('lol no idea',{...BUBW,fs:60,size:0.0036})","makeBubble('なんも決めてないw',{...BUBW,fs:56,size:0.0030})"),
 ("chip('Trip plan: 0%')","chip('旅行の計画：0%')"),
 ("const words=['Rock!','Paper!','Scissors!']","const words=['最初はグー！','じゃんけん…','ぽん！']"),
 ("textSprite('AAAH!',110,'#ff5c3a',0.0034)","textSprite('うおおお！',110,'#ff5c3a',0.0030)"),
 ("chip('◀◀ SLOW · Coffee bet')","chip('◀◀ スロー · コーヒー代')"),
 ("COFFEE BET FINALS","コーヒー代 決勝戦"),
 ("labelSprite('FITTING',{bg:'#ffffff',fg:'#e24e2e',fs:44,r:6,size:0.0045})","labelSprite('試着室',{bg:'#ffffff',fg:'#e24e2e',fs:44,r:6,size:0.0045})"),
 ("makeBubble(\"How's this?\",{...BUBP,fs:62,size:0.0040})","makeBubble('これどう？',{...BUBP,fs:62,size:0.0040})"),
 ("makeBubble('Nah',{...BUBW,fs:62,size:0.0040})","makeBubble('微妙',{...BUBW,fs:62,size:0.0040})"),
 ("makeBubble(\"That one's better\",{...BUBW,fs:62,size:0.0040})","makeBubble('あっちの方がいい',{...BUBW,fs:62,size:0.0034})"),
 ("makeBubble('Better?',{...BUBP,fs:62,size:0.0040})","makeBubble('これは？',{...BUBP,fs:62,size:0.0040})"),
 ("makeBubble('Good!',{bg:'#8fe0a0',fg:'#1d5a2a',fs:62,size:0.0040});g1","makeBubble('いいじゃん！',{bg:'#8fe0a0',fg:'#1d5a2a',fs:62,size:0.0038});g1"),
 ("makeBubble('Good!',{bg:'#8fe0a0',fg:'#1d5a2a',fs:62,size:0.0040});g2","makeBubble('いいじゃん！',{bg:'#8fe0a0',fg:'#1d5a2a',fs:62,size:0.0038});g2"),
 ("chip('Upset: 0 people')","chip('傷ついた人：0人')"),
])
sub('scenes_c.js',[
 ("makeBubble(\"That's not what—\",{...BUBP,fs:58,size:0.0042})","makeBubble('いや、そうじゃなくて…',{...BUBP,fs:58,size:0.0034})"),
 ("makeBubble('No, what I mean is—',{...BUBP,fs:58,size:0.0042})","makeBubble('だからさ、言いたいのは…',{...BUBP,fs:58,size:0.0032})"),
 ("textSprite('DING!',120,'#ffd84d',0.0048)","textSprite('カーン！',120,'#ffd84d',0.0042)"),
 ("makeBubble('That was fun lol',{...BUBP,fs:58,size:0.0042})","makeBubble('楽しかったw',{...BUBP,fs:58,size:0.0040})"),
 ("makeBubble('fr',{...BUBW,fs:58,size:0.0042})","makeBubble('それなw',{...BUBW,fs:58,size:0.0040})"),
 ("NO ARGUING · SETTLE IT IN THE RING","口ゲンカ禁止 · 決着はリングで"),
 ("chip('Round 1')","chip('第1ラウンド')"),
 ("want=t<shake?'Round 1':(t<fin?'3 sec later':'Grudges: 0%')","want=t<shake?'第1ラウンド':(t<fin?'3秒後':'根に持つ度：0%')"),
 ("labelSprite('Mind Games 101',{bg:'#ffffff',fg:'#c0406a',fs:40,r:8,size:0.0026})","labelSprite('駆け引き入門',{bg:'#ffffff',fg:'#c0406a',fs:40,r:8,size:0.0026})"),
 ("makeBubble('thinking of u lol',{...BUBP,fs:58,size:0.0044})","makeBubble('いま君のこと考えてたw',{...BUBP,fs:58,size:0.0034})"),
 ("makeBubble('wyd?',{...BUBW,fs:58,size:0.0044})","makeBubble('いま何してる？',{...BUBW,fs:58,size:0.0040})"),
 ("setBubble(bb,'lol same',{...BUBP,fs:58,size:0.0044})","setBubble(bb,'私もw',{...BUBP,fs:58,size:0.0044})"),
 ("chip('Reply time: 0.5 sec',915)","chip('返信まで：0.5秒',915)"),
 ("makeBubble('Hey, come out!',{...BUBP,fs:58,size:0.0055})","makeBubble('おーい、出てこいよ！',{...BUBP,fs:58,size:0.0042})"),
 ("makeBubble(\"Let's go!\",{...BUBP,fs:58,size:0.0055})","makeBubble('行こうぜ！',{...BUBP,fs:58,size:0.0048})"),
 ("makeBubble('Come out',{...BUBP,fs:58,size:0.0055})","makeBubble('出てこいよ！',{...BUBP,fs:58,size:0.0048})"),
 ("makeBubble('lol',{...BUBP,fs:58,size:0.0055});lol.position.set(0.5","makeBubble('今行くw',{...BUBP,fs:58,size:0.0048});lol.position.set(0.5"),
 ("chip('Rain · Mood: gloomy')","chip('雨 · 気分：どんより')"),
 ("ch.textContent='Sunny · Mood: best'","ch.textContent='晴れ · 気分：最高'"),
 ('What are the<br><span style="color:${RED}">ESTPs</span> in<br>your life like?','あなたの周りの<br><span style="color:${RED}">ESTP</span>は、<br>どんな人？'),
 ("Tag the ESTP friend you're hanging out with today!","今日一緒に遊ぶ友達を<br>タグ付けしてね！"),
])
print('ok')
