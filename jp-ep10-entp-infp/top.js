// ===== [JP] #010 相性編: ENTP彼氏 × INFP彼女 (한 커플 시점, 일본어판) =====
const C_T='#ffc04d', C_F='#c9a8ff';
const TB={bg:'#fff0cc',fg:'#6a4300'}, FB={bg:'#ece2ff',fg:'#4a2f86'};
const CAPS={"0": ["ENTP彼氏とINFP彼女が\n付き合ったら？", "「もし私が虫になったら、\nどうする？」", "って聞くと、ENTPは答える前に\n質問を20個返す。", "いつから？しゃべれる？", "条件を全部チェックしてから、\nやっと答える。", "「…飼うよ。」"], "1": ["INFPは、LINEのアイコン\nひとつ変えるのにも、", "候補を47枚選んで、\n3日悩む。", "なのにENTPが\nチラッと見て、", "「全部同じじゃん？」の\nひと言。", "傷ついたINFPは、\nその夜アイコンを消した。", "まっさらな初期アイコンを見て、\nENTPは反省した。"], "2": ["ENTPは、からかうのが\n愛情表現。", "しかもINFPは、\nリアクションまでかわいすぎて、", "ふたりは、むしろ\n相性ぴったり。"], "3": ["INFPは、返信の「。」\nひとつで小説を書く。", "倦怠期、別れ話、猫3匹との\n老後エンドまで行ったのに、", "ENTPは運転中に、\n音声入力しただけだった。"], "4": ["ENTPは、予定が多すぎる。", "INFPは\n「大丈夫だよ〜」って言うけど、", "心の中で、さみしさを\nひとつずつ溜めている。", "ENTPは、本当に\n大丈夫だと思っている。"], "5": ["その代わり「もしも」の話は、\nふたりとも止まらない。", "「地球にふたりだけ\n残ったら？」から始まって、", "朝4時には、ふたりで\n国をひとつ作っていた。"], "6": ["ENTPは、勝てる口ゲンカも", "INFPには、\nわざと負けてあげる。", "そしてINFPは、3か月前に\nENTPがぽろっと欲しがってた", "限定スニーカーを覚えていて、\nプレゼントする。"]};
// 음성의 실제 쉼 위치(silencedetect)로 맞춘 자막 시작 시각(음성 기준 초)
const CAPT={"0": [0.0, 3.7, 6.33, 10.74, 12.72, 15.47], "1": [0.0, 3.43, 6.67, 9.47, 11.89, 15.6], "2": [0.0, 2.98, 6.28], "3": [0.0, 4.1, 8.43], "4": [0.0, 2.78, 5.95, 9.32], "5": [0.0, 3.18, 6.21], "6": [0.0, 2.48, 5.08, 9.74]};
const CAPW={};
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  let starts;
  if(CAPT[si])starts=CAPT[si].map(x=>LEAD+x);
  else{const L=CAPW[si]||parts.map(p=>p.length);const v=VOICE[si]||3,tot=L.reduce((a,b)=>a+b,0);starts=[];let acc=LEAD;for(let i=0;i<parts.length;i++){starts.push(acc);acc+=v*L[i]/tot}}
  let idx=0;for(let i=0;i<parts.length;i++)if(t>=starts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=starts[idx];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const capAt=(si,i)=>LEAD+CAPT[si][i];
{const st=document.createElement('style');st.textContent=`
.pgrid{position:absolute;left:24px;right:24px;top:180px;bottom:24px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:150px;gap:10px;align-content:start}
.pt{border-radius:16px;position:relative;overflow:hidden}
.pt .hd{position:absolute;left:50%;top:34px;width:56px;height:56px;margin-left:-28px;border-radius:50%;background:#f3cfae}
.pt .hr{position:absolute;left:50%;top:26px;width:64px;height:40px;margin-left:-32px;border-radius:32px 32px 10px 10px;background:#5a3826}
.pt .bd{position:absolute;left:50%;top:92px;width:86px;height:70px;margin-left:-43px;border-radius:30px 30px 0 0;background:#c9a8ff}
.pt .ck{position:absolute;right:8px;top:6px;font-size:26px;font-weight:900;color:#fff}
.prof{position:absolute;left:0;right:0;top:170px;text-align:center}
.prof .av{width:340px;height:340px;border-radius:50%;margin:0 auto;position:relative;overflow:hidden}
.prof .nm{margin-top:26px;font-size:54px;font-weight:900;color:#222}
.prof .st{margin-top:10px;font-size:34px;color:#888;font-weight:700}
.btn{position:absolute;left:60px;right:60px;height:110px;border-radius:30px;font-size:46px;font-weight:900;display:flex;align-items:center;justify-content:center}
.tap{position:absolute;width:90px;height:90px;border-radius:50%;background:rgba(80,80,90,.35);border:6px solid rgba(255,255,255,.9)}
.bigmsg{position:absolute;left:90px;right:90px;top:360px;border-radius:44px;background:#fff;box-shadow:0 24px 60px rgba(30,20,70,.35);padding:30px 40px;box-sizing:border-box}
.bigmsg .who{font-size:34px;color:#888;font-weight:700;margin:0 0 10px 4px}
.bigmsg .b{font-size:96px;font-weight:900;color:#222;max-width:none;background:#ffe3a8;display:inline-block;border-radius:40px;padding:14px 44px}
.chatp{position:absolute;left:80px;right:80px;top:330px;border-radius:44px;background:#c9dbea;box-shadow:0 24px 60px rgba(20,20,60,.4);padding:0 0 30px;overflow:hidden}
.chatp .cht{height:96px;display:flex;align-items:center;padding:0 40px;font-size:42px;font-weight:900;color:#222;background:rgba(255,255,255,.55);margin-bottom:20px}
.chatp .rw{display:flex;align-items:flex-end;gap:14px;padding:10px 34px;transform-origin:left bottom}
.chatp .av2{width:70px;height:70px;border-radius:26px;background:#ffc04d;flex:none}
.chatp .bb{font-size:46px;font-weight:700;background:#fff;color:#222;border-radius:30px;padding:16px 28px}
.chatp .old .bb{opacity:.75}
.chatp .tm{font-size:26px;color:#5a6a7a;font-weight:700}
.chatp .dv{align-self:center;margin:14px auto 4px;width:140px;text-align:center;font-size:28px;color:#fff;background:rgba(0,0,0,.2);border-radius:999px;padding:4px 0}
.chatp .big{font-size:84px;font-weight:900;padding:12px 70px 12px 36px;background:#fff}
.dot{display:inline-block;position:relative;color:#222}
.ring{position:absolute;border-radius:50%;border:12px solid #e2335a}
`;document.head.appendChild(st)}
