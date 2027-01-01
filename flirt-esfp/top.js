// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 7편 ESFP(flirt-esfp) =====
const C_E='#ffb7c9',C_W='#3fe0d0';
const WB={bg:'#cbf7f1',fg:'#0a6660'},MB={bg:'#fff0d2',fg:'#7a4a18'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["ESFP 꼬시는 법.", "첫 번째 텐션으로\n이기려고 하지 마세요.", "친해지려고\n더 크게 놀았어요.", "\"와아아아!\"", "그런데 ESFP가\n가방을 챙겨요.", "\"저보다 시끄러운 사람\n처음 봐요.\"", "\"…기 빨려요.\""], ["훈수도\n두지 마세요.", "\"어제 또\n밤새 놀았어요!\"", "\"그러다\n나중에 후회해요.\"", "고개를 들었더니", "ESFP가 없어요."], ["돌려 말하지도\n마세요.", "\"저… 요즘", "좋아하는 사람이\n생겼어요.\"", "\"헐 대박!\n누군데요?!\"", "ESFP만 몰라요."], ["대신 리액션을\n잘해 주세요.", "\"저 오늘\n버스 놓쳤어요!\"", "\"헐 진짜요?!\n그래서요?!\"", "ESFP가 신나서", "1인 3역을\n시작했어요."], ["티키타카도\n잘해 주세요.", "\"저 오늘\n좀 예쁘죠?\"", "\"어제도\n예뻤는데요.\"", "\"그럼 내일은요?\"", "\"내일은\n봐야 알죠.\"", "\"그럼 내일 봐요!\"", "얼떨결에\n약속이 잡혔어요."], ["그리고 집에 가는 길에\n챙겨 주세요.", "\"아까 얘기하느라\n하나도 못 먹었죠?\"", "삼각김밥 하나에", "그 시끄럽던 ESFP가\n조용해졌어요."], ["그러니까 고백은\n그대로 말하세요.", "\"저 그쪽\n좋아해요.\"", "ESFP가 웬일로\n장난을 안 쳐요.", "\"저 좀 시끄러운데\n괜찮아요?\"", "\"그래서 좋은데요.\"", "\"저도요!!!!!!\"", "온 동네가 알았어요."], ["ESFP 공략\n세 줄 요약.", "리액션 잘하기", "티키타카 잘하기", "챙겨 주기.", "지금 떠오르는\nESFP가 있다면", "저장해 두세요!"]];
const CAPT=[[0, 1.93, 4.89, 7.01, 8.39, 11.04, 13.46], [0, 1.77, 3.77, 5.75, 6.72], [0, 1.77, 3.13, 4.84, 6.84], [0, 2.22, 3.99, 5.86, 7.39], [0, 1.9, 3.45, 4.66, 5.8, 7.22, 8.81], [0, 2.43, 4.86, 5.9], [0, 2.55, 4.47, 7.21, 9.28, 10.66, 11.88], [0, 2.44, 3.73, 5.24, 6.28, 8.3]];
const MW=[["이에스에프피", "꼬시는", "법.", "첫", "번째", "텐션으로", "이기려고", "하지", "마세요.", "친해지려고", "더", "크게", "놀았어요.", "\"와아아아!\"", "그런데", "이에스에프피가", "가방을", "챙겨요.", "\"저보다", "시끄러운", "사람", "처음", "봐요.\"", "\"…기", "빨려요.\""], ["훈수도", "두지", "마세요.", "\"어제", "또", "밤새", "놀았어요!\"", "\"그러다", "나중에", "후회해요.\"", "고개를", "들었더니", "이에스에프피가", "없어요."], ["돌려", "말하지도", "마세요.", "\"저…", "요즘", "좋아하는", "사람이", "생겼어요.\"", "\"헐", "대박!", "누군데요?\"", "이에스에프피만", "몰라요."], ["대신", "리액션을", "잘해", "주세요.", "\"저", "오늘", "버스", "놓쳤어요!\"", "\"헐", "진짜요?", "그래서요?\"", "이에스에프피가", "신나서", "일인", "삼역을", "시작했어요."], ["티키타카도", "잘해", "주세요.", "\"저", "오늘", "좀", "예쁘죠?\"", "\"어제도", "예뻤는데요.\"", "\"그럼", "내일은요?\"", "\"내일은", "봐야", "알죠.\"", "\"그럼", "내일", "봐요!\"", "얼떨결에", "약속이", "잡혔어요."], ["그리고", "집에", "가는", "길에", "챙겨", "주세요.", "\"아까", "얘기하느라", "하나도", "못", "먹었죠?\"", "삼각김밥", "하나에", "그", "시끄럽던", "이에스에프피가", "조용해졌어요."], ["그러니까", "고백은", "그대로", "말하세요.", "\"저", "그쪽", "좋아해요.\"", "이에스에프피가", "웬일로", "장난을", "안", "쳐요.", "\"저", "좀", "시끄러운데", "괜찮아요?\"", "\"그래서", "좋은데요.\"", "\"저도요!\"", "온", "동네가", "알았어요."], ["이에스에프피", "공략", "세", "줄", "요약.", "리액션", "잘하기.", "티키타카", "잘하기.", "챙겨", "주기.", "지금", "떠오르는", "이에스에프피가", "있다면", "저장해", "두세요!"]];
const MK=[[0.0, 0.81, 1.23, 1.93, 2.07, 2.6, 3.3, 3.72, 3.93, 4.89, 5.69, 5.86, 6.07, 7.01, 8.39, 8.95, 9.85, 10.23, 11.04, 11.49, 11.84, 12.12, 12.4, 13.46, 13.68], [0.15, 0.64, 0.85, 1.77, 2.07, 2.38, 2.63, 3.77, 4.07, 4.42, 5.75, 6.03, 6.72, 7.52], [0.17, 0.45, 0.93, 1.77, 2.6, 3.13, 3.54, 3.89, 4.84, 5.22, 5.71, 6.84, 7.71], [0.1, 0.66, 1.21, 1.42, 2.22, 2.39, 2.6, 2.88, 3.99, 4.2, 4.9, 5.86, 6.77, 7.39, 7.74, 8.09], [0.12, 0.88, 1.09, 1.9, 2.07, 2.42, 2.7, 3.45, 3.82, 4.66, 5.03, 5.8, 6.18, 6.5, 7.22, 7.59, 7.8, 8.81, 9.5, 9.85], [0.09, 0.65, 0.89, 1.07, 1.41, 1.62, 2.43, 2.74, 3.3, 3.57, 3.71, 4.86, 5.42, 5.9, 6.18, 6.63, 7.5], [0.08, 0.74, 1.3, 1.65, 2.55, 3.11, 3.46, 4.47, 5.34, 5.83, 6.17, 6.38, 7.21, 7.38, 7.59, 8.32, 9.28, 9.56, 10.66, 11.88, 12.23, 12.64], [0.09, 0.86, 1.27, 1.41, 1.62, 2.44, 2.93, 3.73, 4.36, 5.24, 5.52, 6.28, 6.56, 7.01, 7.74, 8.3, 8.58]]; // 단어 시각(장면 안, LEAD 전)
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
