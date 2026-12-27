// ===== '사랑에 빠지면' #1 ISFP =====
const C_E='#ffb7c9',C_W='#9df2c8';
const WB={bg:'#e3fbef',fg:'#1f6b4a'},MB={bg:'#fff3d9',fg:'#7a4a1e'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["ISFP가 사랑에 빠지면?", "그 사람한테만, 차가워져요.", "다른 사람한텐 잘만 웃다가, 그 사람이 인사하면 \"아, 네.\"", "근데 속에서는, 난리가 났어요."], ["집에 오면, 혼자 반성회를 열어요.", "안건은 하나예요.\n\"나 왜 '아, 네'라고 했지?\"", "새벽 두 시까지요."], ["말은 못 걸어도, 그 사람 인스타는 맨 밑까지 봐요.", "그러다 3년 전 사진에, 좋아요를 눌렀어요."], ["답장이 \"네\" 한 글자로 오면, 혼자 헤어져요.", "사귄 적은 없어요.", "다음 날 \"점심 드셨어요?\" 한마디에, 혼자 재회해요.", "그 사람은, 아무것도 몰라요."], ["좋아한다는 말은 못 하고,\n몰래 챙겨요.", "목이 아프다고 딱 한 번 말했는데, 책상에 유자차가 있어요.", "누가 뒀냐고 물으니까, \"글쎄요?\"", "유자청 병을 안고 있어요."], ["결국 그 사람이 먼저 물어봤어요.", "\"혹시 저 싫어하세요?\"", "ISFP는 처음으로, 도망가지 않고 말해요.", "\"…좋아해서 그런 건데요.\"", "그렇게 혼자 네 번 헤어진 끝에, 진짜 1일이 됐어요."], ["여러분 주변의 ISFP는, 사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.19, 4.29, 8.45], [0.0, 2.17, 5.53], [0.0, 2.96], [0.0, 2.87, 4.05, 7.47], [0.0, 2.46, 5.86, 8.02], [0.0, 2.08, 3.71, 6.77, 8.27], [0.0, 3.48]];
const MK=[[0.0, 1.11, 1.53, 2.27, 2.4, 3.48, 4.34, 4.62, 5.21, 5.45, 6.15, 6.29, 6.57, 7.4, 7.99, 8.51, 8.72, 9.48, 9.83], [0.1, 0.31, 0.87, 1.21, 1.63, 2.3, 2.78, 3.55, 3.76, 4.28, 4.66, 4.82, 4.94, 5.65, 6.0, 6.14], [0.12, 0.4, 0.53, 1.06, 1.16, 1.37, 1.96, 2.17, 2.48, 3.0, 3.49, 3.63, 3.83, 3.97, 4.53, 4.95], [0.12, 0.71, 1.02, 1.16, 1.51, 2.03, 2.31, 3.02, 3.23, 3.47, 4.1, 4.38, 4.78, 5.08, 5.7, 6.4, 6.78, 7.51, 7.65, 8.28, 8.77], [0.06, 0.68, 0.89, 1.17, 1.62, 1.9, 2.55, 2.76, 3.35, 3.49, 3.6, 3.73, 4.5, 4.92, 5.33, 5.96, 6.17, 6.52, 7.35, 8.12, 8.71, 8.95, 9.16], [0.09, 0.61, 0.72, 1.1, 1.34, 2.17, 2.83, 3.0, 3.8, 4.7, 5.4, 5.89, 6.23, 6.84, 7.5, 7.74, 8.33, 8.89, 9.2, 9.34, 9.52, 9.83, 10.53, 10.87, 10.98, 11.15], [0.07, 0.42, 0.77, 1.81, 2.16, 2.65, 3.62, 4.03, 4.38]]; // 단어 시각(장면 안, LEAD 전)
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
