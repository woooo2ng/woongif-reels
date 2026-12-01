// ===== [JP] もし世界中がESFPで、戦争が起きたら？ (전쟁편 일본판, 영어판 en-war-esfp 기반) =====
const C_T='#c8ff4d';
// [음성 기준 시작 초, 자막]
// [대사 이름, 자막] — 시작 시점은 TIM_JP(audio/timing.json)에서 읽는다
const CAPN={
 0:[['n1',''],['g1','前置きはいい。\n戦争、始めるぞ！']],
 1:[['s2a','将軍、すみません！\nもう一回お願いします！'],['s2b','逆光です。'],['g2','…じゃあ、頭から。']],
 2:[['e3a','え、今の俺\n写ってる？'],['e3b','その写真、\n俺にも送って！'],['s3','うわ、めっちゃ盛れてる…\nインスタ教えて！'],['n3','この戦争で最初に交わしたのは…\n弾じゃなくて、フォロバだった。']],
 3:[['n4','その日から、戦争は\n“いいね”の奪い合いになった。'],['g4','負けるな！\n全員、盛れる角度を探せ！']],
 4:[['c5a','将軍！敵の将軍が\nライブ配信を始めました！'],['c5b','投げ銭、もう\n8000超えてます！'],['g5a','…こっちも配信だ。'],['n5','いいね戦争は…やがて\n投げ銭戦争になった。'],['t5a','ESFP王さんから\n投げ銭1000コイン'],['t5b','将軍、ぜったい\n勝ってください'],['g5b','ESFP王さん、\nありがと〜！']],
 5:[['j6a','我々は…'],['j6b','…降伏する。'],['g6a','…じゃあ明日、\n何を投稿すんの？'],['g6b','却下。'],['n6a','人類史上はじめて、\n降伏が却下された。'],['n6b','戦争が終わったら…\n投稿するネタがなくなるから。']],
 6:[['n7a','開戦から10年。'],['n7b','死者、ゼロ。'],['n7c','国境のフォトスポットは\n3時間待ち。'],['g7a','本日も戦争にお越しいただき\nありがとうございます〜！'],['g7b','タグ付け、\nよろしくね〜！']],
};
const LT=(si,nm)=>TIM_JP[si].lines.find(l=>l[0]===nm);
const CAPL={};for(const k in CAPN)CAPL[k]=CAPN[k].map(([n,s])=>[LT(k,n)[1],s]);
// 영어판 대사 시점(초) → 일본어 대사 시점: 같은 이름 대사의 시작·끝을 기준점으로 구간별 선형 대응
const ANCH=TIM_EN.map((en,si)=>{const a=[[0,0]];en.lines.forEach(l=>{const j=LT(si,l[0]);if(j){a.push([l[1],j[1]]);a.push([l[1]+l[2],j[1]+j[2]])}});a.push([en.len,TIM_JP[si].len]);a.sort((p,q)=>p[0]-q[0]);return a});
function mapT(si,x){const a=ANCH[si];if(x<=a[0][0])return x;for(let i=1;i<a.length;i++){if(x<=a[i][0]){const [x0,y0]=a[i-1],[x1,y1]=a[i];return x1>x0?y0+(x-x0)*(y1-y0)/(x1-x0):y1}}const l=a[a.length-1];return l[1]+(x-l[0])}
window.VS=0;
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){if(window.noCap)return;
  const L=CAPL[si];if(!L)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  let idx=-1;for(let i=0;i<L.length;i++)if(t>=LEAD+L[i][0]-0.05)idx=i;
  if(idx<0||!L[idx][1]){el.style.opacity=0;return}
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=L[idx][1]}
  const st=LEAD+L[idx][0];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const vt=x=>LEAD+mapT(window.VS,x); // 영어판 음성 기준 초 -> 일본어판 장면 시간
const jt=(nm,o=0)=>LEAD+LT(window.VS,nm)[1]+o; // 일본어 대사 시작 -> 장면 시간
{const st=document.createElement('style');st.textContent=`
.title3{position:absolute;left:0;right:0;top:740px;text-align:center;font-size:110px;letter-spacing:0}
.tag{top:270px}
.title1{top:350px}
.title2{top:490px;font-size:190px}
.notif{position:absolute;left:60px;right:60px;top:200px;background:rgba(255,255,255,.96);border-radius:36px;padding:22px 30px;display:flex;align-items:center;gap:22px;box-shadow:0 14px 40px rgba(0,0,0,.2);color:#222}
.notif .ic{width:100px;height:100px;border-radius:24px;flex:none;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:30px}
.notif .tx{font-size:42px;font-weight:700;line-height:1.3}
.notif .tx b{font-weight:900}
.notif .bt{margin-left:auto;background:#3b82f6;color:#fff;font-weight:900;font-size:32px;padding:12px 24px;border-radius:18px;white-space:nowrap}
.photo{position:absolute;left:190px;top:240px;width:700px;height:880px;background:#fff;padding:24px 24px 90px;box-sizing:border-box;border-radius:14px;box-shadow:0 30px 70px rgba(0,0,0,.35)}
.photo canvas{width:100%;height:100%;display:block;border-radius:6px}
.photo .pl{position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:40px;font-weight:900;color:#333}
.ring{position:absolute;border:8px solid #ff3b5c;border-radius:50%;box-shadow:0 0 0 4px #fff}
.flash{position:absolute;inset:0;background:#fff;pointer-events:none}
.feed{position:absolute;left:120px;top:250px;width:840px;height:960px;border-radius:70px;background:#1b1b22;padding:20px;box-sizing:border-box;box-shadow:0 30px 70px rgba(60,40,90,.35)}
.feed .scr{position:relative;width:100%;height:100%;border-radius:52px;background:#fff;overflow:hidden}
.post{position:absolute;left:0;right:0;height:450px}
.post .ph{display:flex;align-items:center;gap:16px;height:70px;padding:0 26px;font-size:32px;font-weight:900;color:#222}
.post .av{width:50px;height:50px;border-radius:50%}
.post canvas{display:block;width:100%;height:300px}
.post .lk{height:70px;display:flex;align-items:center;padding:0 26px;font-size:44px;font-weight:900;color:#222}
.post .lk span{color:#ff3b6b;margin-right:12px}
.big1{position:absolute;left:50%;top:360px;transform:translateX(-50%);background:#fff;border-radius:999px;padding:12px 40px;font-size:72px;font-weight:900;color:#222;white-space:nowrap;box-shadow:0 10px 30px rgba(0,0,0,.2)}
.big1 span{color:#ff3b6b}
.live{position:absolute;background:#ff2e4d;color:#fff;font-weight:900;border-radius:12px;padding:4px 16px;font-size:34px}
.pane{position:absolute;top:300px;width:495px;height:880px;border-radius:40px;box-shadow:0 0 0 10px #1b1b22,0 30px 60px rgba(0,0,0,.3);overflow:hidden}
.pane .nm{position:absolute;left:20px;top:70px;font-size:30px;font-weight:900;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.5)}
.pane .cnt{position:absolute;left:0;right:0;bottom:24px;text-align:center;font-size:56px;font-weight:900;color:#fff;text-shadow:0 0 2px #111,3px 0 0 #111,-3px 0 0 #111,0 3px 0 #111,0 -3px 0 #111}
.pane .cnt span{color:#ffd84d}
.toast{position:absolute;left:16px;right:16px;background:rgba(0,0,0,.55);color:#fff;font-size:26px;font-weight:700;border-radius:16px;padding:6px 14px;white-space:nowrap;overflow:hidden}
.toast b{color:#ffd84d}
.alert{position:absolute;left:10px;right:10px;top:250px;background:#fff7d1;border:6px solid #ffb800;border-radius:30px;text-align:center;padding:20px 8px;color:#5a3a00}
.alert .s{font-size:90px;line-height:1;color:#ffb800}
.alert .a{font-size:34px;font-weight:900;margin-top:8px}
.alert .b{font-size:46px;font-weight:900;color:#ff6a00}
.stamp{position:absolute;left:50%;top:640px;transform:translateX(-50%) rotate(-10deg);border:12px solid #ff3b4f;color:#ff3b4f;font-size:110px;font-weight:900;padding:0 40px;border-radius:24px;white-space:nowrap;background:rgba(255,255,255,.75)}
.chatbox{position:absolute;left:40px;width:520px;top:640px;height:520px;overflow:hidden}
.chatbox .ln{color:#fff;font-size:34px;font-weight:700;padding:4px 0;white-space:nowrap;text-shadow:0 0 2px #111,2px 0 0 #111,-2px 0 0 #111,0 2px 0 #111,0 -2px 0 #111}
.chatbox .ln b{color:#c8ff4d;margin-right:10px}
.pscr{position:absolute;left:60px;top:330px;width:440px;height:600px;transform-origin:center;border-radius:60px;background:#1b1b22;padding:18px;box-sizing:border-box;box-shadow:0 30px 70px rgba(0,0,0,.4)}
.pscr .in{position:relative;width:100%;height:100%;border-radius:44px;overflow:hidden;background:linear-gradient(#a8d58a,#e9f5d8)}
.pscr .bar{position:absolute;left:0;right:0;bottom:0;height:100px;background:rgba(0,0,0,.65);color:#fff;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:900;white-space:nowrap}
.pscr .bar b{color:#c8ff4d;margin-left:12px}
.end1{position:absolute;left:0;right:0;top:190px;text-align:center;font-size:92px;letter-spacing:0}
.end2{position:absolute;left:0;right:0;top:340px;text-align:center;font-size:58px}
`;document.head.appendChild(st)}
