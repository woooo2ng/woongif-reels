// ===== '사랑에 빠지면' #5 ISTP =====
const C_E='#ffb7c9',C_W='#ffb84d';
const WB={bg:'#ffe9c7',fg:'#8a5200'},MB={bg:'#ffe0dc',fg:'#a8404a'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["ISTP가 찐사랑에 빠지면?", "아무도 몰라요.", "표정이, 똑같거든요."], ["ISTP는,\n집에서 잘 안 나와요.", "친구가 부르면,\n\"귀찮아.\"", "그 사람이 부르면,\n벌써 신발을 신고 있어요."], ["그 사람이,\n\"배고프다\" 했어요.", "ISTP는, 대답도 없이\n나가 버렸어요.", "그 사람은,\n화난 줄 알았어요.", "10분 뒤에,\n떡볶이를 들고 왔어요.", "\"먹어요.\""], ["그 사람이, \"파마하면\n어울리겠다\" 한마디 했어요.", "다음 날,\n파마를 하고 왔어요.", "왜 했냐고 물으면,\n\"그냥요.\""], ["그날 밤,\nISTP가 톡을 보냈어요.", "\"뭐 해요?\"\n딱 세 글자요.", "근데 친구들은, 난리가 났어요.", "ISTP가 먼저 톡을 보낸 게,\n3년 만이거든요."], ["ISTP는, 귀찮은 걸\n제일 싫어해요.", "그런데 그 사람 일이면,", "그 사람이 물었어요.", "\"다른 사람이면,\n안 왔어요.\"", "새벽에도 데리러 가고,", "두 시간씩 줄도 서요.", "\"안 귀찮아요?\""], ["여러분 주변의 ISTP는,\n찐사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.14, 3.51], [0.0, 2.5, 4.64], [0.0, 2.32, 4.94, 6.82, 8.96], [0.0, 2.95, 4.79], [0.0, 2.47, 4.3, 6.57], [0.0, 2.77, 6.82, 8.98, 4.24, 5.43, 8.01], [0.0, 3.69]];
const MK=[[0.0, 0.87, 1.43, 2.26, 2.61, 3.62, 4.28], [0.02, 1.17, 1.52, 1.66, 1.8, 2.58, 2.93, 3.72, 4.7, 4.84, 5.12, 5.81, 6.09, 6.37, 6.65], [0.05, 0.19, 0.85, 1.68, 2.37, 3.41, 3.79, 3.97, 4.17, 4.98, 5.12, 5.74, 6.02, 6.13, 6.87, 7.08, 7.22, 7.7, 8.12, 8.37, 8.96], [0.07, 0.17, 0.87, 1.28, 2.05, 2.33, 3.0, 3.28, 3.7, 4.04, 4.22, 4.85, 4.99, 5.37, 6.1], [0.1, 0.41, 0.75, 1.56, 1.77, 2.52, 2.7, 3.36, 3.53, 3.7, 4.35, 4.77, 5.47, 5.81, 6.64, 7.39, 7.63, 7.91, 8.19, 8.54, 8.68, 8.82], [0.04, 1.15, 1.57, 1.74, 2.09, 2.85, 3.27, 3.41, 3.65, 4.24, 4.66, 4.94, 5.43, 5.57, 5.98, 6.26, 6.87, 7.0, 7.28, 8.01, 8.26, 9.06, 9.3, 10.06, 10.23], [0.08, 0.43, 0.82, 1.82, 2.31, 2.8, 3.8, 4.22, 4.6]]; // 단어 시각(장면 안, LEAD 전)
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
