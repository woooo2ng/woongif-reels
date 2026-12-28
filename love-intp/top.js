// ===== '사랑에 빠지면' #8 INTP =====
const C_E='#ffb7c9',C_W='#c9a8ff';
const WB={bg:'#ece2ff',fg:'#53379a'},MB={bg:'#fff1c9',fg:'#8a5a10'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["INTP가 사랑에 빠지면?", "그 사람이 웃었는데,\n심장이 쿵 했어요.", "그래서, 커피를 끊었어요."], ["커피를 끊어도, 똑같았어요.", "그래서, 밤새 검색해요.", "검색 결과가 전부\n사랑이라는데,", "광고인 줄 알고 넘겨요."], ["이번엔, 실험을 해 봐요.", "친구가 웃으면,\n조용해요.", "고양이가 하품해도,\n조용해요.", "그 사람이 웃으면,\n또 쿵이에요."], ["결론이 나왔어요.", "\"저 사람 옆은,\n건강에 해롭다.\"", "그래서, 거리를 둬요."], ["그런데 멀어지니까,\n더 이상해요.", "책도 안 읽히고,\n잠도 안 와요.", "친구가 말해요.", "INTP는 물어봐요.", "\"야, 그거 좋아하는 거야.\"", "\"근거는?\""], ["그날 밤, 연구 노트를\n다시 읽어 봤어요.", "실험 기록이,\n전부 그 사람 얘기였어요.", "커피 때문이,\n아니었던 거예요.", "말은, 못 했어요.", "대신 다음 날, 3미터가\n2미터가 됐어요.", "그다음 날은, 1미터요.", "그리고 마지막 1미터는,", "그 사람이 왔어요."], ["여러분 주변의 INTP는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.83, 4.59], [0.0, 2.12, 3.95, 6.27], [0.0, 1.54, 3.39, 5.42], [0.0, 1.12, 3.26], [0.0, 2.34, 4.52, 7.4, 5.59, 8.9], [0.0, 2.41, 4.9, 6.93, 8.31, 11.12, 12.68, 14.23], [0.0, 3.5]];
const MK=[[0.0, 0.96, 1.28, 1.86, 2.0, 2.35, 3.32, 3.74, 3.95, 4.64, 5.34, 5.68], [0.1, 0.52, 1.21, 2.17, 2.94, 3.22, 4.11, 4.39, 4.87, 5.15, 6.27, 6.54, 6.68, 6.96], [0.07, 0.69, 0.97, 1.11, 1.7, 2.05, 2.68, 3.53, 3.95, 4.71, 5.52, 5.66, 6.0, 6.67, 6.91], [0.17, 0.45, 1.17, 1.35, 1.7, 2.25, 2.6, 3.34, 3.9, 4.25], [0.08, 0.64, 1.47, 1.61, 2.54, 2.82, 2.96, 3.65, 4.0, 4.07, 4.72, 5.0, 5.59, 6.11, 6.39, 6.73, 7.48, 8.21, 8.9], [0.1, 0.45, 0.87, 1.07, 1.42, 1.7, 1.91, 2.61, 2.82, 3.51, 3.79, 3.93, 4.14, 5.09, 5.37, 5.93, 6.41, 7.13, 7.62, 7.83, 8.43, 8.7, 8.98, 9.47, 9.68, 10.17, 10.37, 10.65, 11.25, 11.6, 12.01, 12.22, 12.77, 13.12, 13.47, 13.61, 14.23, 14.37, 14.72], [0.15, 0.5, 0.81, 1.75, 2.17, 2.66, 3.66, 4.15, 4.43]]; // 단어 시각(장면 안, LEAD 전)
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
