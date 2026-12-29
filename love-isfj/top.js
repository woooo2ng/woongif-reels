// ===== '사랑에 빠지면' 11편 ISFJ(love-isfj) =====
const C_E='#dff5d8',C_W='#a5e69a';
const WB={bg:'#e2f6dc',fg:'#2f7a34'},MB={bg:'#ece4ff',fg:'#6a48b8'},PB={bg:'#fff1cf',fg:'#8a5a00'};
const CAPS=[["ISFJ가 사랑에 빠지면?", "그 사람이 한 말을,\n전부 기억해요.", "\"아, 립밤 다 썼네.\"", "다음 날, 책상 위에\n립밤이 있어요.", "\"원 플러스 원이라서요.\"", "원 플러스 원,\n아니었어요."], ["톡이 오면, 1초 만에\n답을 다 써요.", "그런데, 안 보내요.", "너무 빠르면,\n부담스러울까 봐요.", "10분을, 꾹 참고\n보내요.", "\"앗, 지금 봤어요!\""], ["ISFJ도, 티를 내요.", "그 사람이 물을\n마시러 가면, 같이 가요.", "그리고,\n옆에 서 있어요.", "끝이에요.", "아주, 크게 내요."], ["둘이 밥을 먹기로 하면,\n전날 미리 가 봐요.", "주차는 되는지,\n의자는 편한지,", "그리고 당일엔,\n이렇게 말해요.", "\"저도, 여기 처음이에요.\"", "그때, 사장님이 나와요.", "\"어? 어제 오신 분!\"", "시끄럽진 않은지."], ["그런데 ISFJ는,\n자기 얘기는 안 해요.", "\"뭐 못 드시는 거 있어요?\"", "\"저는, 다 괜찮아요!\"", "사실, 오이를\n못 먹어요.", "그 사람이 냉면을\n좋아한다고 해서, 온 거예요."], ["며칠 뒤, 그 냉면집에\n또 갔어요.", "그 사람이, 주문을 해요.", "\"저, 말한 적 없는데…\"", "\"지난번에,\n다 골라내시길래요.\"", "늘 기억해 주기만 하던\nISFJ를, 누가 기억해 준 거예요.", "지나가듯 한 말까지\n기억해 준다면,", "그건, 좋아하는 거예요.", "\"하나는,\n오이 빼 주세요.\""], ["여러분 주변의 ISFJ는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.99, 4.25, 6.01, 8.24, 9.62], [0.0, 2.29, 3.81, 6.08, 8.22], [0.0, 3.32, 5.67, 7.37, 1.98], [0.0, 2.58, 6.02, 7.69, 9.36, 11.03, 5.03], [0.0, 2.86, 4.32, 5.67, 7.57], [0.0, 2.27, 5.18, 6.91, 8.82, 12.77, 14.92, 3.65], [0.0, 3.39]];
const MW=[["아이에스에프제이가", "사랑에", "빠지면?", "그", "사람이", "한", "말을,", "전부", "기억해요.", "\"아,", "립밤", "다", "썼네.\"", "다음", "날,", "책상", "위에", "립밤이", "있어요.", "\"원", "플러스", "원이라서요.\"", "원", "플러스", "원,", "아니었어요."], ["톡이", "오면,", "일", "초", "만에", "답을", "다", "써요.", "그런데,", "안", "보내요.", "너무", "빠르면,", "부담스러울까", "봐요.", "십", "분을,", "꾹", "참고", "보내요.", "\"앗,", "지금", "봤어요!\""], ["아이에스에프제이도,", "티를", "내요.", "아주,", "크게", "내요.", "그", "사람이", "물을", "마시러", "가면,", "같이", "가요.", "그리고,", "옆에", "서", "있어요.", "끝이에요."], ["둘이", "밥을", "먹기로", "하면,", "전날", "미리", "가", "봐요.", "주차는", "되는지,", "의자는", "편한지,", "시끄럽진", "않은지.", "그리고", "당일엔,", "이렇게", "말해요.", "\"저도,", "여기", "처음이에요.\"", "그때,", "사장님이", "나와요.", "\"어?", "어제", "오신", "분!\""], ["그런데", "아이에스에프제이는,", "자기", "얘기는", "안", "해요.", "\"뭐", "못", "드시는", "거", "있어요?\"", "\"저는,", "다", "괜찮아요!\"", "사실,", "오이를", "못", "먹어요.", "그", "사람이", "냉면을", "좋아한다고", "해서,", "온", "거예요."], ["며칠", "뒤,", "그", "냉면집에", "또", "갔어요.", "그", "사람이,", "주문을", "해요.", "\"하나는,", "오이", "빼", "주세요.\"", "\"저,", "말한", "적", "없는데…\"", "\"지난번에,", "다", "골라내시길래요.\"", "늘", "기억해", "주기만", "하던", "아이에스에프제이를,", "누가", "기억해", "준", "거예요.", "지나가듯", "한", "말까지", "기억해", "준다면,", "그건,", "좋아하는", "거예요."], ["여러분", "주변의", "아이에스에프제이는,", "사랑에", "빠지면", "어떤가요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 1.02, 1.41, 2.08, 2.18, 2.5, 2.64, 3.19, 3.57, 4.3, 4.92, 5.2, 5.34, 6.07, 6.35, 6.8, 7.04, 7.39, 7.67, 8.29, 8.5, 8.78, 9.73, 9.94, 10.28, 10.9], [0.16, 0.37, 0.86, 1.07, 1.2, 1.41, 1.62, 1.83, 2.35, 3.1, 3.24, 3.87, 4.22, 4.99, 5.61, 6.17, 6.44, 7.07, 7.28, 7.56, 8.25, 8.67, 8.84], [0.07, 1.26, 1.53, 1.98, 2.61, 2.89, 3.38, 3.52, 3.97, 4.14, 4.42, 5.01, 5.26, 5.72, 6.38, 6.59, 6.7, 7.53], [0.12, 0.4, 0.6, 0.88, 1.47, 1.79, 2.0, 2.13, 2.67, 3.23, 3.89, 4.27, 5.03, 5.45, 6.1, 6.38, 6.9, 7.21, 7.77, 8.39, 8.6, 9.48, 9.93, 10.39, 11.09, 11.5, 11.75, 12.03], [0.07, 0.56, 1.74, 1.95, 2.3, 2.44, 2.94, 3.36, 3.45, 3.67, 3.77, 4.39, 4.84, 4.98, 5.77, 6.47, 6.82, 6.96, 7.63, 7.77, 8.29, 8.67, 9.2, 9.37, 9.51], [0.12, 0.4, 0.81, 0.95, 1.58, 1.75, 2.32, 2.46, 3.02, 3.33, 3.65, 4.17, 4.41, 4.52, 5.29, 5.81, 6.02, 6.16, 7.02, 7.67, 7.88, 9.03, 9.3, 9.65, 10.0, 10.28, 11.39, 11.81, 12.16, 12.26, 12.91, 13.4, 13.57, 13.92, 14.23, 15.07, 15.59, 16.04], [0.09, 0.44, 0.79, 1.9, 2.25, 2.67, 3.55, 3.97, 4.31]]; // 단어 시각(장면 안, LEAD 전)
let LEAD=0.1,VOICE=[];
window.setTiming=(l,v)=>{LEAD=l;VOICE=v};
function caption(si,t){let e=ui.querySelector('.cap');if(!e){e=document.createElement('div');e.className='cap out';ui.appendChild(e)}
  const st=CAPT[si].map(x=>LEAD+x);let i=0;st.forEach((s,k)=>{if(t>=s-0.05&&s>=st[i])i=k});
  if(e.dataset.i!=i){e.dataset.i=i;e.textContent=CAPS[si][i]}
  const k=pop((t-st[i]+0.05)/0.18);e.style.transform=`scale(${0.85+0.15*k})`;e.style.opacity=clamp01((t-st[i]+0.1)/0.1)}
const capAt=(si,i)=>LEAD+CAPT[si][i],wAt=(si,i)=>LEAD+MK[si][i],vEnd=si=>LEAD+VOICE[si];
const wd=(si,w)=>{const i=MW[si].findIndex(x=>x.startsWith(w));if(i<0)throw new Error('no word '+w);return LEAD+MK[si][i]};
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
