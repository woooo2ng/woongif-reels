# [JP] 영어판(en-war-entj) 화면 글씨·자막을 일본어로 바꾼다 (한 번만 실행)
import re
s=open('scenes.js').read()
R=[
("x.fillText(o.title||'WAR ROOM',30,60)}","boardTitle(x,o.title||'作戦会議')}\nfunction boardTitle(x,t){x.font=`900 50px ${FONT}`;const tw=x.measureText(t).width;x.fillStyle='rgba(255,255,255,.96)';rr(x,16,10,tw+44,74,14);x.fill();x.strokeStyle='#333';x.lineWidth=4;x.stroke();x.fillStyle='#222';x.textBaseline='middle';x.fillText(t,38,49);x.textBaseline='alphabetic'}"),
("bubS(EJ,'Enemy declared war!',{y:2.25,size:0.0017})","bubS(EJ,'敵が宣戦布告！',{y:2.25,size:0.0019})"),
("bubS(EJ,'Command goes to…',{y:2.25,size:0.0018})","bubS(EJ,'この戦争の指揮は…',{y:2.25,size:0.0018})"),
("i===0?'I’ll take command':'Me!'","i===0?'私が指揮を執ります':'私が！'"),
("chip('Soldiers: 0 · Generals: 3,000')","chip('兵士 0人 · 将軍 3,000人')"),
("""`<div class="tag">ENTJ × WAR</div><div class="title1 out" style="font-size:120px">If everyone</div><div class="title2 out" style="color:${C_T};font-size:170px;letter-spacing:-5px">was ENTJ</div><div class="title3 out" style="font-size:86px;letter-spacing:-2px">and a war broke out?</div>`""",
 """`<div class="tag">ENTJ × 戦争</div><div class="title1 out" style="font-size:118px;letter-spacing:0">もし世界中が</div><div class="title2 out" style="color:${C_T};font-size:180px;letter-spacing:-4px">ENTJで、</div><div class="title3 out" style="font-size:108px;letter-spacing:0">戦争が起きたら？</div>`"""),
("[['Here!',10],['No, here!',3],['Too slow!',8],['I’ll do it',4],['Source?',9],['Use mine',2]]","[['ここだ！',10],['いや、こっち！',3],['遅い！',8],['私がやる',4],['根拠は？',9],['私の案で',2]]"),
("chip('Plans: 0 · Approved: 0')","chip('作戦 0個 · 採用 0個')"),
("{title:'WAR ROOM (all generals)'}","{title:'作戦本部（全員将軍）'}"),
("`Plans: ${fmt(Math.round(3000*clamp01(t/TF)))} · Approved: 0`","`作戦 ${fmt(Math.round(3000*clamp01(t/TF)))}個 · 採用 0個`"),
("bubS(G,'You. Charge.',{y:2.55})","bubS(G,'君、突撃せよ。',{y:2.55,size:0.0026})"),
("'I’m a four-star too.'","'自分も星4つです'"),
("chip('People taking orders: 0')","chip('命令を聞く人 0人')"),
("bubS(G,'Lend us soldiers…?',{y:2.0,size:0.0019})","bubS(G,'兵士をお借りしたく…',{y:2.0,size:0.0019})"),
("bubF(EJ,'We came to borrow!',{y:2.0,size:0.0019})","bubF(EJ,'こちらも借りに！',{y:2.0,size:0.0019})"),
("bubF(EJ,'Serve under me.',{y:2.0,size:0.0019})","bubF(EJ,'私の下に入っては？',{y:2.0,size:0.0018})"),
("bubS(G,'9 AM. Slides.',{y:2.0,size:0.002})","bubS(G,'明朝9時、プレゼンで',{y:2.0,size:0.0018})"),
("labelSprite('ALLY',","labelSprite('味方',"),("labelSprite('ENEMY',","labelSprite('敵',"),
("labelSprite('ENEMY CAMP',","labelSprite('敵軍陣地',"),
("chip('Soldiers: 0 + 0 = 0')","chip('兵士 0人 + 0人 = 0人')"),
("['War Efficiency Plan','· One commander','· Cut plans to 3','· Commander: me']","['戦争効率化プラン','・指揮官は1人に','・作戦は3つに削減','・指揮官：私']"),
("['Leadership Record','· Meetings led: 1,204','· Decisions: 100%']","['リーダー実績','・主導した会議 1,204回','・決断率 100%']"),
("['p.17 Supply Efficiency','· Shorter routes: +200%','· Cost: -38%']","['p.17 補給の効率','・ルート短縮 +200%','・コスト -38%']"),
("['Appendix A. Data','· 47 sources','· Raw data attached'],{bar:'#2b6b4f',page:'Appx 1/48'}","['付録A データ','・出典 47件','・生データ添付'],{bar:'#2b6b4f',page:'付録1/48'}"),
("['Why I Should Lead','1. Decisive','2. Gets it done','3. I’m just faster']","['私が指揮すべき理由','1. 決断が早い','2. 結果を出す','3. 単純に有能']"),
("['Merger Roadmap','· Q1: Merge','· Q2: One leader (me)']","['合併ロードマップ','・Q1：合併','・Q2：代表は1人（私）']"),
("['Rebuttals','· \"Source?\"','· → Appendix']","['想定される反論','・「根拠は？」','・→ 付録へ']"),
("bubF(EJ,'Page 17?',{y:2.4,size:0.0017})","bubF(EJ,'感想ですよね？',{y:2.4,size:0.0017})"),
("bubS(G,'Appendix.',{y:2.4,size:0.0018})","bubS(G,'付録にあります',{y:2.4,size:0.0017})"),
("chip('Next day, 9:00 AM')","chip('翌日 午前9:00')"),
("chip('Shells fired: 0 · Slides: 0',330)","chip('砲弾 0発 · スライド 0枚',330)"),
("`Shells fired: 0 · Slides: ${sl}`","`砲弾 0発 · スライド ${sl}枚`"),
("x.fillText('ENEMY SUPPLY ROUTE',60,70)","x.fillText('敵軍の補給路',60,70)"),
("x.fillText('INEFFICIENT!',600,640)","x.fillText('非効率！',640,640)"),
("x.fillText('ALLIED ROSTER',30,50)","x.fillText('味方 編成表',30,50)"),
("`Co. ${i+1} · ${200+i*13} generals`","`第${i+1}中隊 · 将軍${200+i*13}人`"),
("x.fillText('ALL GENERALS?',60,250)","x.fillText('全員将軍？',70,250)"),
("bubF(EJ,'…Even worse.',{y:2.3,size:0.0019})","bubF(EJ,'…もっとヤバい',{y:2.3,size:0.0019})"),
("chip('Military power 100% · Fighters: 0')","chip('戦力 100% · 戦闘員 0人')"),
("`Military power ${pct}% · Fighters: 0`","`戦力 ${pct}% · 戦闘員 0人`"),
("`PM ${7+Math.floor(lk*10)}:00`:`AM ${Math.floor((lk-0.5)*12)}:00`","`午後${7+Math.floor(lk*10)}:00`:`午前${Math.floor((lk-0.5)*12)}:00`"),
("`${tm} · Power ${pct}% · Soldiers: 0`","`${tm} · 戦力 ${pct}% · 兵士 0人`"),
("x.fillText('ELECT A LEADER',w/2,h/2+4)","x.fillText('統一国家 代表選挙',w/2,h/2+4)"),
("bubF(EJ,'Let’s just merge.',{y:2.4,size:0.0022})","bubF(EJ,'いっそ合併で',{y:2.4,size:0.0022})"),
("bubS(G,'We’ll vote.',{y:2.4,size:0.0022})","bubS(G,'代表は投票で',{y:2.4,size:0.0022})"),
("bubS(G,'…Revote.',","bubS(G,'…再投票。',"),("bubF(EJ,'…Revote.',","bubF(EJ,'…再投票。',"),
(">RESULTS<",">開票結果<"),(">6,000 candidates · 6,000 votes<",">候補者 6,000人 · 投票 6,000票<"),
(">Everyone: <span style=\"color:#ff6b5a\">1 vote</span> · No winner<",">全員 <span style=\"color:#ff6b5a\">1票</span> · 当選者なし<"),
("['Smith','Jones','Brown','Davis','Lee','Clark']","['佐藤','鈴木','高橋','田中','伊藤','渡辺']"),
(">BALLOT<",">投票用紙<"),("Voter: Gen. ${n}","投票者：${n}将軍"),
("x.fillText('NATION OF ME',w/2,h/2+3)","x.fillText('わたしの国',w/2,h/2+3)"),
("k<0.05?'UNITED NATION':''","k<0.05?'統一国家':''"),
("`${fmt(cnt)} countries`","`${fmt(cnt)}か国`"),
("chip('6,000 countries · 1 citizen each')","chip('6,000か国 · 国民は各1人')"),
("<small>Casualties</small>","<small>犠牲者</small>"),("<small>Countries</small>","<small>国の数</small>"),
("div('end1 out','Follow for more!')","div('end1 out','フォローしてね！')"),
("div('end2 out','Which type goes to war next?')","div('end2 out','次に戦争するのはどのタイプ？')"),
]
for a,b in R:
    n=s.count(a)
    assert n>=1,('MISSING',a)
    s=s.replace(a,b)
open('scenes.js','w').write(s)
t=open('top.js').read()
i=t.index('const TXT={');j=t.index('};',i)+2
TXT='''const TXT={
 n1:[''],g0:[['敵が宣戦布告してきた！',0],['この戦争の指揮は…',2.32]],crowd:['私が指揮を執ります。'],
 n2:[['戦争は本気だった。',0],['ただ…作戦が\\n3,000個あっただけ。',2.36]],
 g1:['君、突撃せよ。'],s1:['自分も星4つですが。'],n3:[['命令するのは\\n全員得意。',0],['命令されるのは\\n全員ムリ。',2.52]],
 g2:['兵士を何人か\\nお借りできませんか？'],e3:[['奇遇ですね。',0],['こちらも借りに\\n行くところでした。',1.41]],e4:['では、そちらの軍が\\n私の下に入っては？'],
 g3:[['では、明日の朝9時。',0],['プレゼンで決めましょう。',2.03]],
 n4:[['指揮官を決めるため\\n両軍は銃を置き…',0],['パワポを開いた。',3.30]],e5:[['17ページ。',0],['…それって\\nあなたの感想ですよね？',1.71]],g4:['データなら\\n付録にあります。'],
 g5:[['…で、この補給路は\\n何ですか。',0],['非効率ですね。',2.76]],e6:['…こっちのほうが\\nヤバいですけど？'],
 n5:['両国は一晩中\\nお互いの軍を添削し合った。'],
 e7:[['いっそ合併しましょう。',0],['そのほうが効率的です。',1.62]],g6:[['賛成です。',0],['代表は投票で。',0.92]],
 n6:[['6,000人全員\\n得票数「1」。',0],['全員、自分に\\n投票したから。',3.43]],redo:['…再投票。'],
 n7:[['こうして彼らは見つけた。',0],['全員が代表になる\\n一番効率的な方法を。',2.10]],g8:['総員、集合！'],
 n8:[['開戦から5年\\n犠牲者ゼロ。',0],['そのかわり\\n国が6,000個できた。',3.23]],
};'''
t=t[:i]+TXT+t[j:]
t=t.replace("if(nx&&t>=LEAD+nx[0]-0.6){idx--;}","if(nx&&nx[0]-L[idx][0]<0.6){idx--;}")
t=t.replace('// ===== [EN] If everyone was ENTJ… and a war broke out?','// ===== [JP] もし世界中がENTJで、戦争が起きたら？')
open('top.js','w').write(t)
