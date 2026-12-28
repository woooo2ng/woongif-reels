// ===== '사랑에 빠지면' #1 ISFP 새 버전(love-isfp2) =====
const C_E='#ffb7c9',C_W='#9df2c8';
const WB={bg:'#e3fbef',fg:'#1f6b4a'},MB={bg:'#fff3d9',fg:'#7a4a1e'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["ISFP가 사랑에 빠지면?", "그 사람 옆을,\n계속 지나가요.", "물 뜨러 한 번,\n또 한 번, 또 한 번.", "말 걸어 주길,\n기다리는 거예요.", "그런데 진짜 말을 걸면,\n도망가요."], ["친구 톡은,\n3일 뒤에 답해요.", "그 사람 톡은,\n3초 만에 봤어요.", "그런데 바로 답하면\n티 날까 봐,", "10분을 세고 보내요."], ["친구가 배 아프다고 하면,", "그 사람이\n배 아프다고 하면,", "\"약 먹어.\"", "\"헐, 괜찮아요?\n어디가요? 언제부터요?\""], ["ISFP는 원래, 약속이\n취소되면 제일 행복해요.", "그런데 그 사람이, \"오늘\n못 볼 것 같아요\" 했어요.", "처음으로,\n하나도 안 기뻤어요."], ["그러다 그 사람이,\n먼저 다가왔어요.", "\"우리, 더 친해져요.\"", "ISFP는,\n뒷걸음질 쳤어요.", "싫어서가 아니에요.", "너무 좋으면,\n겁부터 나거든요."], ["그래서 그 사람은,\n헷갈려요.", "그런데요.", "귀찮음 많은 ISFP가,", "그건, 좋아하는 거예요.", "연락을 꾸준히 이어 오고,", "답장까지 빠르다면,"], ["여러분 주변의 ISFP는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.01, 4.24, 6.87, 9.07], [0.0, 1.99, 4.05, 6.12], [0.0, 2.52, 1.62, 4.11], [0.0, 3.62, 6.79], [0.0, 2.21, 3.68, 5.88, 7.19], [0.0, 2.04, 2.92, 7.57, 4.77, 6.37], [0.0, 3.44]];
const MK=[[0.0, 1.02, 1.41, 2.05, 2.19, 2.54, 3.2, 3.51, 4.32, 4.52, 4.73, 4.94, 5.39, 5.57, 5.71, 6.16, 6.26, 6.47, 6.98, 7.19, 7.4, 8.02, 8.44, 9.08, 9.78, 10.05, 10.33, 10.89], [0.09, 0.37, 0.93, 1.07, 1.2, 1.41, 2.04, 2.18, 2.5, 2.98, 3.12, 3.23, 3.47, 4.07, 4.62, 4.9, 5.28, 5.39, 5.67, 6.12, 6.29, 6.5, 6.71], [0.09, 0.54, 0.72, 1.13, 1.62, 1.87, 2.58, 2.72, 3.07, 3.21, 3.63, 4.11, 4.6, 5.3, 5.99], [0.05, 0.95, 1.61, 2.0, 2.62, 2.9, 3.7, 4.12, 4.26, 4.93, 5.17, 5.3, 5.41, 5.51, 6.17, 6.95, 7.72, 8.0, 8.2], [0.04, 0.42, 0.53, 1.15, 1.47, 2.23, 2.83, 3.03, 3.72, 4.83, 5.32, 6.02, 6.44, 7.3, 7.58, 8.2, 8.55], [0.06, 0.51, 0.61, 1.34, 2.09, 3.07, 3.45, 3.68, 4.77, 5.19, 5.6, 5.81, 6.37, 6.86, 7.71, 8.23, 8.65], [0.08, 0.43, 0.78, 1.82, 2.17, 2.66, 3.59, 4.04, 4.39]]; // 단어 시각(장면 안, LEAD 전)
let LEAD=0.1,VOICE=[];
window.setTiming=(l,v)=>{LEAD=l;VOICE=v};
function caption(si,t){let e=ui.querySelector('.cap');if(!e){e=document.createElement('div');e.className='cap out';ui.appendChild(e)}
  const st=CAPT[si].map(x=>LEAD+x);let i=0;st.forEach((s,k)=>{if(t>=s-0.05&&s>=st[i])i=k});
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
