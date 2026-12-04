import re,sys
def sub(path, pairs):
    s=open(path,encoding='utf-8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',path,repr(a[:60])); sys.exit(1)
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)

# ---- head.html: 글꼴 JP
sub('head.html',[("""const FONT='"Inter","Noto Sans CJK KR"';""","""const FONT='"Noto Sans CJK JP","Noto Sans JP"';""")])
sub('top.js',[("font-family:'Noto Sans CJK KR'","font-family:'Noto Sans CJK JP'")])
sub('scenes_base.js',[("o.title||'WAR ROOM'","o.title||'作戦室'")])

# ---- top.js: 자막 텍스트
s=open('top.js',encoding='utf-8').read()
a=s.index('const TXT={');b=s.index('};',a)+2
TXT='''const TXT={
 n1:[''],
 h1:['……止まれ。'],h2:['……雑魚だな。'],
 g3:['正面から攻める価値もない。','森を回り込み、\\n10分で終わらせる。'],
 n2:['お互いを雑魚だと思っていた\\n二つの国。','どちらも、10分で\\n終わると思っていた。'],
 f1:['左の森。14時14分に到着。','予想どおりです。','どうぞ、おかけください。'],
 s1:['……では、右で。'],f2:['右には二個小隊がいます。','あちらにも、\\nお茶はありますよ。'],
 n3:['この世界の人たちは、','計画を読まれるのが\\n何より嫌いだった。'],
 s2:['全員で正面突破は、\\nどうでしょう？'],g4:['……3年前に\\n却下した案だ。'],s3:['では、夜襲は……'],g5:['……もういい。自分でやる。'],
 n4:['人に任せるより、\\n自分でやったほうが早い。','両軍とも、そうだ。'],
 n5:['互いの作戦は、\\nすべて読まれていた。','勝つ方法は、たったひとつ。','計画なしで行くことだ。'],
 g6:['……どこでもいい。前進だ。'],e3:['……想定外だ。'],
 g7:['……終わりだ。'],g8:['……しっ。\\n猫が寝ている。'],e4:['（無線）……こちらもだ。\\n三匹、寝ている。'],g9:['（無線）……起こすな。'],
 f3:['……かわいすぎます……。'],n6:['人間には、ことごとく\\n「D-」をつけてきた','人たちだった。'],
 n7:[''],
};'''
s=s[:a]+TXT+s[b:]
s=s.replace("if(nx&&t>=LEAD+nx[0]-0.6&&nx[0]-L[idx][0]<0.9){idx--;}","if(nx&&t>=LEAD+nx[0]-0.6&&nx[0]-L[idx][0]<0.6){idx--;}")
s=s.replace('<div class="tag" style="background:#a9b6ff;color:#1e2650">INTJ × WAR</div>','')
open('top.js','w',encoding='utf-8').write(s)

# ---- scenes_main.js
sub('scenes_main.js',[
 ("x.fillText('FOREST',60,260)","x.fillText('森',60,260)"),
 ("textPlane('MINES',0.55,0.28,{bg:'#ffcc33',fg:'#c0201a',fs:120})","textPlane('地雷',0.55,0.28,{bg:'#ffcc33',fg:'#c0201a',fs:150})"),
 ("textPlane('CANNON RANGE',3.0,0.5,{fg:'#d8322c',fs:150})","textPlane('射程ここまで',3.0,0.5,{fg:'#d8322c',fs:150})"),
 ("chip('Stopped: 1 m outside cannon range')","chip('停止位置：射程の1m手前')"),
 ("chip('Frontal assault success rate: 0.3%')","chip('正面突破の成功率：0.3%')"),
 ("chip('Estimated time: 10 min')","chip('所要時間：10分')"),
 ("div('who3','OUR GENERAL')","div('who3','味方の将軍')"),
 ("div('who3','ENEMY GENERAL')","div('who3','敵の将軍')"),
 ("textPlane('WELCOME, ALLIES  ·  ETA 2:14',2.8,0.5,{bg:'#fff8e6',fg:'#4a3a20',fs:96})","textPlane('ようこそ、侵攻軍のみなさま',2.8,0.5,{bg:'#fff8e6',fg:'#4a3a20',fs:92})"),
 ("chip('Teacups ready: 312 (our headcount)')","chip('ティーカップ：312個（味方の人数分）')"),
 ('''"General's rating of enemy: <b style='color:#e23b3b'>D-</b>":"General's rating of enemy: <b>…?</b>"''','''"将軍による敵の評価：<b style='color:#e23b3b'>D-</b>":"将軍による敵の評価：<b>……？</b>"'''),
 ("chip('Troops fighting: 2 (both armies)')","chip('実際に動いた人数：2人')"),
 ("`Plans already ruled out: <b style=\"color:#e23b3b\">${N[n]}</b>`","`却下済み：<b style=\"color:#e23b3b\">${N[n]}件</b>`"),
 ("chip('Improvising: first time in his life')","chip('アドリブ：人生初')"),
 ("chip('Victory: 1 move away')","chip('勝利まであと1手')"),
 ("['PLAN A','PLAN B','PLAN C','PLAN D','PLAN E']","['作戦A','作戦B','作戦C','作戦D','作戦E']"),
 ("['PREDICTION #313','PREDICTION #257','PREDICTION #401','PREDICTION #88']","['予想 No.313','予想 No.257','予想 No.401','予想 No.88']"),
 ("textPlane('FIRE',0.36,0.12,{bg:'#ffd84d',fg:'#c0201a',fs:170})","textPlane('発射',0.36,0.12,{bg:'#ffd84d',fg:'#c0201a',fs:190})"),
 ("labelSprite('Rating: N/A (too cute)',{fs:60,","labelSprite('採点不能（かわいすぎ）',{fs:56,"),
 ("chip('Mission paused: cat asleep')","chip('作戦中断の理由：猫が就寝中')"),
 ("'For the first time<br>in history, a war ended<br>so a cat could sleep.'","'人類史上はじめて、<br>猫を起こさないために<br>終わった戦争。'"),
 ("'Which type goes to war next?'","'次の戦争は、何タイプで見たい？<br>コメントで教えてね'"),
 ("'Finger to button: <b>3 cm</b>':'Finger to button: <b style=\"color:#e23b3b\">1 cm</b>'","'指からボタンまで：<b>3cm</b>':'指からボタンまで：<b style=\"color:#e23b3b\">1cm</b>'"),
 ("<div class=\"tag\" style=\"background:#a9b6ff;color:#1e2650\">INTJ × WAR</div><div class=\"title1 out\" style=\"top:300px;font-size:104px;letter-spacing:-3px\">What if everyone</div><div class=\"title2 out\" style=\"color:${C_T};top:420px;font-size:170px;letter-spacing:-5px\">was INTJ…</div><div class=\"title3 out\" style=\"top:640px;font-size:88px\">and a war broke out?</div>",
  "<div class=\"tag\" style=\"background:#a9b6ff;color:#1e2650;top:150px\">INTJ × 戦争編</div><div class=\"title1 out\" style=\"top:215px;font-size:128px;letter-spacing:-2px\">もし世界中が</div><div class=\"title2 out\" style=\"color:${C_T};top:345px;font-size:200px;letter-spacing:-6px\">INTJで、</div><div class=\"title3 out\" style=\"top:570px;font-size:126px;letter-spacing:-2px\">戦争が起きたら？</div>"),
])
