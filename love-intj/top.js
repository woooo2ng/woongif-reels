// ===== '사랑에 빠지면' #3 INTJ =====
const C_E='#ffb7c9',C_W='#8fa0ff';
const WB={bg:'#e2e7ff',fg:'#2f3f9a'},MB={bg:'#fff3cf',fg:'#8a5a10'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["INTJ가 사랑에 빠지면?", "몸이, 고장 난 줄 알아요.", "그 사람이 웃을 때마다,\n심장이 빨리 뛰거든요.", "그래서, 병원부터 예약했어요."], ["병원에서는, 이상이 없대요.", "그제야 인정해요. \"좋아하는 거네.\"", "그리고 바로, 잊을 계획을 세워요.", "3분 만에, 실패했어요."], ["시간 낭비를 제일 싫어하는 INTJ인데,", "누가 물어보면, 운동이래요.", "그 사람을 마주치려고,\n먼 길로 돌아가요."], ["그 사람이 힘들다고 하면,\n위로 대신 해결책을 보내요.", "12개를, 표로 정리해서요.", "그런데 맨 밑에, 한 줄이 더 있었어요.", "\"밥은, 꼭 드세요.\""], ["그 사람 앞에서는,\n절대 안 웃으려고 해요.", "표정 관리는 완벽했어요.", "귀가, 빨개진 것만 빼고요."], ["고백도, 정리해서 해요.", "\"좋아하는 이유를,\n열 가지로 정리해 봤는데요.\"", "그런데 그 사람이 웃으니까,\n전부 까먹었어요.", "남은 말은, 하나였어요.", "\"그냥, 좋아해요.\""], ["여러분 주변의 INTJ는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.1, 4.11, 6.97], [0.0, 1.91, 4.33, 6.45], [0.0, 5.05, 2.65], [0.0, 3.31, 5.31, 7.87], [0.0, 2.47, 4.16], [0.0, 1.73, 4.42, 7.4, 9.06], [0.0, 3.66]];
const MK=[[0.0, 1.04, 1.39, 2.26, 2.92, 3.2, 3.33, 3.47, 4.16, 4.3, 4.57, 4.85, 5.65, 6.03, 6.24, 7.1, 7.76, 8.1], [0.08, 0.99, 1.3, 1.98, 2.4, 3.23, 3.72, 4.38, 4.73, 5.32, 5.57, 5.91, 6.58, 6.79, 6.96, 7.48], [0.11, 0.39, 0.84, 1.15, 1.47, 2.65, 2.75, 3.1, 3.97, 4.14, 4.39, 5.16, 5.37, 6.2], [0.05, 0.19, 0.53, 0.95, 1.51, 1.82, 2.27, 2.76, 3.41, 3.83, 4.31, 4.52, 5.4, 5.85, 6.09, 6.58, 6.72, 6.93, 7.07, 7.87, 8.56, 8.73], [0.08, 0.19, 0.4, 1.23, 1.51, 1.65, 2.0, 2.57, 2.89, 3.27, 4.27, 4.82, 5.17, 5.38], [0.09, 0.79, 1.27, 1.8, 2.32, 2.81, 3.02, 3.37, 3.64, 4.51, 5.0, 5.13, 5.41, 6.25, 6.53, 7.54, 7.85, 8.23, 9.16, 9.85], [0.07, 0.42, 0.84, 1.88, 2.23, 2.79, 3.75, 4.31, 4.69]]; // 단어 시각(장면 안, LEAD 전)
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
