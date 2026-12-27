// ===== '사랑에 빠지면' #4 INFP =====
const C_E='#ffb7c9',C_W='#c9a8ff';
const WB={bg:'#efe4ff',fg:'#5f3fa8'},MB={bg:'#ddf3df',fg:'#2f6a42'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["INFP가 사랑에 빠지면?", "머릿속에서,\n영화가 시작돼요.", "그 사람이 펜을\n한 번 빌려 갔을 뿐인데,", "머릿속에서는,\n벌써 결혼식이에요."], ["톡에 'ㅎ'이,\n하나 더 붙어서 왔어요.", "INFP는, 밤새\n그 이유를 생각해요.", "\"왜 오늘은, 세 개지?\""], ["새벽에는, 설레는 노래를 들어요.", "가사가 전부,\n그 사람 얘기 같거든요.", "그래서 노래 한 곡에,\n데이트 한 번을 상상해요."], ["상상은 이렇게 잘하면서,", "못 숨으면,\n책 읽는 척을 해요.", "거꾸로 들고요.", "진짜로 마주치면, 숨어요."], ["대신 그 사람 친구랑은,\n엄청 친해졌어요.", "그 사람 얘기가, 듣고 싶어서요.", "그랬더니,\n그 사람이 물어봤어요.", "\"둘이, 사귀어요?\""], ["INFP는 너무 놀라서,\n고개만 막 저었어요.", "그랬더니, 그 사람이 말했어요.", "\"그때 그 펜,\n일부러 빌린 거예요.", "그렇게 많이 상상했는데,\n이 장면은 없었어요.", "근데, 상상보다 훨씬 좋았어요.", "말 걸고 싶어서요.\""], ["여러분 주변의 INFP는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.01, 4.13, 6.61], [0.0, 2.48, 5.2], [0.0, 2.12, 4.52], [0.0, 3.57, 5.54, 1.84], [0.0, 2.66, 4.51, 6.52], [0.0, 3.04, 4.86, 8.07, 11.01, 7.07], [0.0, 3.52]];
const MK=[[0.0, 0.9, 1.32, 2.12, 2.96, 3.34, 4.18, 4.32, 4.84, 5.08, 5.22, 5.36, 5.57, 5.85, 6.61, 7.52, 7.87], [0.1, 0.59, 1.21, 1.42, 1.56, 1.87, 2.53, 3.71, 4.03, 4.13, 4.48, 5.23, 5.47, 6.03, 6.2], [0.12, 0.92, 1.23, 1.51, 2.23, 2.72, 3.21, 3.31, 3.52, 3.7, 4.57, 5.13, 5.33, 5.58, 5.96, 6.31, 6.45, 6.73], [0.17, 0.62, 0.93, 1.84, 2.26, 3.02, 3.72, 3.86, 4.56, 4.7, 4.9, 5.11, 5.7, 5.98], [0.08, 0.5, 0.6, 0.85, 1.47, 1.82, 2.72, 2.83, 3.03, 3.66, 3.87, 4.6, 5.27, 5.37, 5.65, 6.57, 7.23], [0.08, 0.92, 1.2, 1.75, 2.13, 2.31, 3.13, 3.76, 3.83, 4.17, 4.92, 5.2, 5.47, 5.89, 6.24, 6.45, 7.07, 7.21, 7.42, 8.17, 8.52, 8.8, 9.74, 9.91, 10.26, 11.1, 11.73, 12.42, 12.7], [0.07, 0.42, 0.8, 1.81, 2.16, 2.58, 3.69, 4.11, 4.39]]; // 단어 시각(장면 안, LEAD 전)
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
