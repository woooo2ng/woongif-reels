// ===== '사랑에 빠지면' #7 INFJ =====
const C_E='#ffb7c9',C_W='#9df2a8';
const WB={bg:'#e0f7e4',fg:'#1f6b43'},MB={bg:'#dcecff',fg:'#2a5590'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["INFJ가 사랑에 빠지면?", "좋아하는 사람이 인사했는데,\n못 본 척했어요.", "그리고 3초 만에,\n후회해요."], ["INFJ는 원래,\n남의 마음을 잘 읽어요.", "친구가 괜찮다고 해도,\n안 괜찮은 걸 바로 알아요."], ["그런데 그 사람이\n나를 좋아하는지는,", "\"밥 먹었어요?\"", "이 한마디를,\n새벽까지 분석해요.", "도저히 모르겠어요."], ["그래서, 티를 안 내요.", "그 사람이 다른 사람이랑\n웃고 있어도,", "속은, 난리예요.", "표정은 평온해요."], ["너무 티를 안 내서,\n그 사람은 몰라요.", "오히려, 자기를\n싫어하는 줄 알아요."], ["결국 그 사람이,\n물어봤어요.", "\"혹시, 저 싫어하세요?\"", "INFJ는 놀라서,\n처음으로 크게 말했어요.", "\"아니요! 그 반대예요!\"", "말하고 나서,\n본인이 제일 놀랐어요."], ["여러분 주변의 INFJ는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.02, 5.0], [0.0, 3.37], [0.0, 3.65, 4.92, 2.48], [0.0, 1.57, 5.07, 3.82], [0.0, 2.37], [0.0, 2.01, 3.83, 6.77, 8.88], [0.0, 3.7]];
const MK=[[0.0, 1.09, 1.47, 2.02, 2.57, 2.89, 3.89, 4.07, 4.17, 5.01, 5.29, 5.5, 5.64, 6.4], [0.02, 0.86, 1.55, 1.76, 2.25, 2.49, 3.44, 3.89, 4.41, 4.97, 5.14, 5.6, 5.8, 6.01], [0.01, 0.64, 0.78, 1.13, 1.4, 2.48, 2.8, 3.65, 3.97, 4.96, 5.2, 5.86, 6.42], [0.05, 0.6, 0.88, 1.09, 1.59, 1.73, 2.22, 2.5, 2.95, 3.19, 3.82, 4.34, 5.38, 5.8], [0.07, 0.41, 0.62, 0.76, 1.21, 1.32, 1.67, 2.54, 3.17, 3.59, 3.97, 4.07], [0.09, 0.54, 0.65, 1.17, 2.03, 2.9, 3.07, 3.86, 4.69, 5.39, 5.87, 6.08, 6.94, 7.67, 7.81, 8.97, 9.31, 9.8, 10.22, 10.57], [0.02, 0.37, 0.83, 1.9, 2.25, 2.73, 3.83, 4.28, 4.56]]; // 단어 시각(장면 안, LEAD 전)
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
