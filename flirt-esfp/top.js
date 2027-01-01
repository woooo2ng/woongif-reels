// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 7편 ESFP(flirt-esfp) =====
const C_E='#ffb7c9',C_W='#3fe0d0';
const WB={bg:'#cbf7f1',fg:'#0a6660'},MB={bg:'#fff0d2',fg:'#7a4a18'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["ESFP 꼬시는 법.", "첫 번째, 텐션으로,\n이기려고 하지 마세요.", "친해지려고,\n더 크게, 놀았어요.", "\"와아아아!\"", "그런데 ESFP가,\n가방을 챙겨요.", "\"저보다 시끄러운 사람,\n처음 봐요.\"", "\"…기 빨려요.\""], ["훈수도,\n두지 마세요.", "\"어제, 또\n밤새 놀았어요!\"", "\"그러다,\n나중에 후회해요.\"", "고개를 들었더니,", "ESFP가, 없어요."], ["돌려 말하지도,\n마세요.", "\"저… 요즘,", "좋아하는 사람이,\n생겼어요.\"", "\"헐, 대박!\n누군데요?!\"", "ESFP만, 몰라요."], ["대신, 리액션을,\n잘해 주세요.", "\"저, 오늘,\n버스 놓쳤어요!\"", "\"헐, 진짜요?!\n그래서요?!\"", "ESFP가, 신나서,", "1인 3역을,\n시작했어요."], ["티키타카도,\n잘해 주세요.", "\"저, 오늘,\n좀 예쁘죠?\"", "\"어제도,\n예뻤는데요.\"", "\"그럼, 내일은요?\"", "\"내일은,\n봐야 알죠.\"", "\"그럼, 내일 봐요!\"", "얼떨결에,\n약속이, 잡혔어요."], ["그리고, 집에 가는 길에,\n챙겨 주세요.", "\"아까, 얘기하느라,\n하나도, 못 먹었죠?\"", "삼각김밥 하나에,", "그 시끄럽던 ESFP가,\n조용해졌어요."], ["그러니까, 고백은,\n그대로 말하세요.", "\"저, 그쪽\n좋아해요.\"", "ESFP가, 웬일로,\n장난을 안 쳐요.", "\"저, 좀 시끄러운데,\n괜찮아요?\"", "\"그래서, 좋은데요.\"", "\"저도요!!!!!!\"", "온 동네가, 알았어요."], ["ESFP 공략,\n세 줄 요약.", "리액션 잘하기,", "티키타카 잘하기,", "챙겨 주기.", "지금 떠오르는\nESFP가 있다면,", "저장해 두세요!"]];
const CAPT=[[0, 1.93, 5.16, 8.19, 9.52, 12.44, 14.88], [0, 1.9, 4.17, 6.4, 7.44], [0, 2.01, 3.5, 5.39, 7.5], [0, 2.29, 4.47, 6.38, 7.98], [0, 2.02, 4.12, 5.67, 6.97, 8.51, 10.16], [0, 2.48, 5.35, 6.46], [0, 2.63, 4.6, 7.58, 10.09, 11.64, 12.94], [0, 2.48, 3.82, 5.46, 6.54, 8.56]];
const MW=[["이에스에프피", "꼬시는", "법.", "첫", "번째,", "텐션으로,", "이기려고", "하지", "마세요.", "친해지려고,", "더", "크게,", "놀았어요.", "\"와아아아!\"", "그런데", "이에스에프피가,", "가방을", "챙겨요.", "\"저보다", "시끄러운", "사람,", "처음", "봐요.\"", "\"…기", "빨려요.\""], ["훈수도,", "두지", "마세요.", "\"어제,", "또", "밤새", "놀았어요!\"", "\"그러다,", "나중에", "후회해요.\"", "고개를", "들었더니,", "이에스에프피가,", "없어요."], ["돌려", "말하지도,", "마세요.", "\"저…", "요즘,", "좋아하는", "사람이,", "생겼어요.\"", "\"헐,", "대박!", "누군데요?\"", "이에스에프피만,", "몰라요."], ["대신,", "리액션을,", "잘해", "주세요.", "\"저,", "오늘,", "버스", "놓쳤어요!\"", "\"헐,", "진짜요?", "그래서요?\"", "이에스에프피가,", "신나서,", "일인", "삼역을,", "시작했어요."], ["티키타카도,", "잘해", "주세요.", "\"저,", "오늘,", "좀", "예쁘죠?\"", "\"어제도,", "예뻤는데요.\"", "\"그럼,", "내일은요?\"", "\"내일은,", "봐야", "알죠.\"", "\"그럼,", "내일", "봐요!\"", "얼떨결에,", "약속이,", "잡혔어요."], ["그리고,", "집에", "가는", "길에,", "챙겨", "주세요.", "\"아까,", "얘기하느라,", "하나도,", "못", "먹었죠?\"", "삼각김밥", "하나에,", "그", "시끄럽던", "이에스에프피가,", "조용해졌어요."], ["그러니까,", "고백은,", "그대로", "말하세요.", "\"저,", "그쪽", "좋아해요.\"", "이에스에프피가,", "웬일로,", "장난을", "안", "쳐요.", "\"저,", "좀", "시끄러운데,", "괜찮아요?\"", "\"그래서,", "좋은데요.\"", "\"저도요!\"", "온", "동네가,", "알았어요."], ["이에스에프피", "공략,", "세", "줄", "요약.", "리액션", "잘하기,", "티키타카", "잘하기,", "챙겨", "주기.", "지금", "떠오르는", "이에스에프피가", "있다면,", "저장해", "두세요!"]];
const MK=[[0.0, 0.74, 1.27, 1.93, 2.14, 2.63, 3.41, 3.86, 4.03, 5.16, 6.13, 6.44, 7.14, 8.19, 9.52, 10.08, 11.19, 11.57, 12.44, 12.86, 13.2, 13.76, 14.04, 14.88, 15.17], [0.18, 0.8, 1.01, 1.9, 2.56, 2.7, 3.04, 4.17, 4.87, 5.22, 6.4, 6.71, 7.44, 8.55], [0.1, 0.45, 1.14, 2.01, 2.84, 3.5, 3.92, 4.41, 5.39, 5.84, 6.36, 7.5, 8.57], [0.06, 0.61, 1.31, 1.52, 2.29, 2.81, 3.23, 3.43, 4.47, 4.85, 5.37, 6.38, 7.35, 7.98, 8.36, 8.81], [0.1, 0.93, 1.28, 2.02, 2.56, 3.11, 3.32, 4.12, 4.77, 5.67, 6.19, 6.97, 7.56, 7.8, 8.51, 8.96, 9.17, 10.16, 10.78, 11.41], [0.05, 0.6, 0.85, 1.02, 1.44, 1.65, 2.48, 3.1, 3.8, 4.08, 4.25, 5.35, 5.9, 6.46, 6.67, 7.16, 8.06], [0.05, 0.71, 1.33, 1.68, 2.63, 3.26, 3.54, 4.6, 5.51, 6.13, 6.48, 6.69, 7.58, 8.21, 8.42, 9.11, 10.09, 10.58, 11.64, 12.94, 13.26, 13.88], [0.07, 0.84, 1.26, 1.5, 1.67, 2.48, 2.97, 3.82, 4.52, 5.46, 5.7, 6.54, 6.89, 7.31, 7.96, 8.56, 8.91]]; // 단어 시각(장면 안, LEAD 전)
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
