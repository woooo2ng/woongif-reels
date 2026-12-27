// ===== '사랑에 빠지면' #6 ENTP =====
const C_E='#ffb7c9',C_W='#ffe14d';
const WB={bg:'#dfe8ff',fg:'#2c468c'},MB={bg:'#ffe0ea',fg:'#a83a62'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["ENTP가 사랑에 빠지면?", "쓸데없는 걸,\n계속 물어봐요.", "그 사람이랑,\n계속 말하고 싶거든요.", "\"펭귄도, 무릎이\n있는 거 알아요?\""], ["그리고, 자꾸 놀려요.", "반응이 귀여워서요.", "그런데 다른 사람이 놀리면,\n바로 정색해요.", "\"그건 좀, 아니죠.\""], ["ENTP는,\n말싸움에서 안 져요.", "민트초코는 치약이라고,\n세 시간도 우겨요.", "그런데 그 사람이, 좋아한대요.", "\"…민초, 맛있죠.\""], ["말을 그렇게 잘하면서,", "\"오늘 멋있네요.\"", "\"아, 네, 감자합니다.\"", "그 사람이 칭찬하면,\n고장 나요."], ["집에 가면, 머릿속에서\n토론이 열려요.", "주제는, \"나는 그 사람을\n좋아하는가?\"", "그런데 반대 측이,\n할 말이 없대요."], ["어느 날, 둘이\n말다툼을 했어요.", "ENTP는, 이길 말이\n열 개나 있었어요.", "그런데, 한마디만 했어요.", "이기는 것보다,", "\"제가 졌어요.\"", "그 사람이 웃는 게,\n더 좋았거든요."], ["여러분 주변의 ENTP는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.0, 4.4, 6.62], [0.0, 1.94, 3.33, 6.17], [0.0, 2.5, 5.31, 7.5], [0.0, 3.62, 4.81, 1.6], [0.0, 2.53, 5.14], [0.0, 2.03, 4.62, 7.55, 6.47, 8.61], [0.0, 3.42]];
const MK=[[0.0, 0.83, 1.25, 2.2, 2.65, 3.17, 3.45, 4.46, 4.57, 5.26, 5.57, 5.85, 6.65, 7.34, 7.55, 7.76, 7.83], [0.07, 0.69, 1.04, 2.09, 2.44, 3.37, 3.86, 4.14, 4.49, 5.04, 5.32, 6.21, 6.63, 6.94], [0.07, 0.91, 1.6, 1.81, 2.6, 3.29, 4.06, 4.27, 4.61, 5.38, 5.9, 6.01, 6.63, 7.6, 8.51], [0.13, 0.41, 0.83, 1.6, 1.73, 2.08, 2.78, 3.06, 3.65, 3.93, 4.94, 5.32, 5.74], [0.11, 0.32, 0.8, 1.5, 1.85, 2.64, 3.34, 3.86, 3.97, 4.31, 5.31, 5.87, 6.25, 6.63, 6.77, 7.01], [0.07, 0.28, 0.7, 0.91, 1.4, 2.12, 2.89, 3.17, 3.44, 3.72, 3.86, 4.7, 5.26, 5.67, 6.47, 6.86, 7.63, 7.98, 8.61, 8.75, 9.13, 9.44, 9.72, 9.86], [0.08, 0.43, 0.85, 1.68, 2.03, 2.52, 3.49, 3.98, 4.26]]; // 단어 시각(장면 안, LEAD 전)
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
