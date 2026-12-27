// ===== '사랑에 빠지면' #2 ENFP =====
const C_E='#ffb7c9',C_W='#ff8fc8';
const WB={bg:'#ffe0f0',fg:'#b0306e'},MB={bg:'#e2f2ff',fg:'#1f4f78'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["ENFP가 사랑에 빠지면?", "온몸에서, 티가 나요.", "좋아하는 사람이\n\"안녕하세요\" 인사만 해 줘도,", "집에 가는 내내 춤을 춰요."], ["비밀이라면서, 친구한테 말해요.", "\"너만 알아야 돼.\"", "그 말을, 17명한테 했어요."], ["그 사람이 등산을 좋아한대요.", "ENFP는 산을 싫어해요.", "근데 벌써, 산꼭대기예요."], ["톡은 열 줄을 썼다가,\n다 지우고 한 줄만 보내요.", "\"넹ㅋㅋ\"", "답장이 1분만 늦어도,\n머릿속은 긴급 특보예요."], ["티 안 내려고, 모르는 척도 해 봤어요.", "2초 참았어요."], ["그런데 진짜 고백하려니까,\n그 말 많던 ENFP가, 말을 못 해요.", "\"저… 진짜로, 좋아해요.\"", "그 사람이 웃었어요.", "\"알아요. 17명이 말해 줬어요.\""], ["여러분 주변의 ENFP는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.02, 4.0, 6.9], [0.0, 2.13, 3.2], [0.0, 1.92, 3.83], [0.0, 3.24, 3.86], [0.0, 2.37], [0.0, 4.62, 7.15, 8.53], [0.0, 3.5]];
const MK=[[0.0, 0.83, 1.32, 2.17, 3.11, 3.39, 4.05, 4.47, 5.06, 5.86, 6.24, 6.35, 6.9, 7.25, 7.46, 7.88, 8.09], [0.08, 1.2, 1.61, 2.15, 2.46, 2.77, 3.27, 3.4, 3.89, 4.38, 4.73], [0.07, 0.2, 0.69, 1.11, 1.97, 2.88, 3.16, 3.87, 4.21, 4.87], [0.13, 0.52, 0.73, 0.97, 1.56, 1.84, 2.33, 2.47, 2.74, 3.45, 4.02, 4.37, 4.58, 4.79, 5.34, 5.9, 6.18], [0.09, 0.23, 0.44, 1.07, 1.41, 1.59, 1.73, 2.43, 2.64, 2.85], [0.05, 0.67, 1.09, 2.13, 2.31, 2.52, 2.76, 3.67, 3.87, 4.08, 4.7, 5.57, 6.44, 7.24, 7.38, 7.73, 8.59, 9.29, 9.7, 9.91, 10.16], [0.08, 0.43, 0.78, 1.68, 2.1, 2.59, 3.57, 4.13, 4.47]]; // 단어 시각(장면 안, LEAD 전)
let LEAD=0.1,VOICE=[];
window.setTiming=(l,v)=>{LEAD=l;VOICE=v};
function caption(si,t){let e=ui.querySelector('.cap');if(!e){e=document.createElement('div');e.className='cap out';ui.appendChild(e)}
  const st=CAPT[si].map(x=>LEAD+x);let i=0;st.forEach((s,k)=>{if(t>=s-0.05)i=k});
  if(e.dataset.i!=i){e.dataset.i=i;e.textContent=CAPS[si][i]}
  const k=pop((t-st[i]+0.05)/0.18);e.style.transform=`scale(${0.85+0.15*k})`;e.style.opacity=clamp01((t-st[i]+0.1)/0.1)}
const capAt=(si,i)=>LEAD+CAPT[si][i],wAt=(si,i)=>LEAD+MK[si][i],vEnd=si=>LEAD+VOICE[si];
const EV={};function ev(si,t,k,v=1){(EV[si]=EV[si]||[]).push([+t.toFixed(3),k,v])}
window.getEV=()=>EV;
{const s=document.createElement('style');s.textContent=`
.cap{text-wrap:balance;white-space:pre-line}
.mind{position:absolute;left:70px;width:940px;border-radius:120px;border:12px solid #fff;box-sizing:border-box;box-shadow:0 16px 40px rgba(60,40,80,.28);transform-origin:30% 110%}
.dot{position:absolute;border-radius:50%;background:#fff}
.card{position:absolute;left:150px;width:780px;background:#fff;border-radius:44px;box-shadow:0 18px 44px rgba(30,30,60,.28);padding:26px 34px;box-sizing:border-box;display:flex;gap:24px;align-items:center;transform-origin:50% 0}
.card i{width:92px;height:92px;border-radius:32px;background:#ffd9a0;flex:none}
.card b{display:block;font-size:34px;color:#8a8a98;font-weight:800}
.card span{display:block;font-size:58px;font-weight:900;color:#2b2b3a;white-space:nowrap}
.sns{position:absolute;left:190px;top:230px;width:700px;height:960px;border-radius:76px;background:#1b1b22;padding:20px;box-sizing:border-box;box-shadow:0 30px 70px rgba(60,40,90,.4)}
.sns .in{position:relative;width:100%;height:100%;border-radius:58px;background:#fff;overflow:hidden}
.sns .hd{position:absolute;z-index:3;left:0;right:0;top:0;height:104px;background:#fff;border-bottom:3px solid #eee;display:flex;align-items:center;justify-content:center;font-size:42px;font-weight:900;color:#333}
.sns .gr{position:absolute;left:0;top:104px;width:660px}
.sns .big{position:absolute;inset:104px 0 0 0;background:#fff}
.sns .dt{position:absolute;left:36px;top:716px;font-size:40px;font-weight:900;color:#444}
.stampc{position:absolute;font-weight:900;border:10px solid;border-radius:26px;padding:10px 34px;background:rgba(255,255,255,.93)}
`;document.head.appendChild(s)}
