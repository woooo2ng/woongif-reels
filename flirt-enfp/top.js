// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 2편 ENFP(flirt-enfp) =====
const C_E='#ffb7c9',C_W='#ff8fc8';
const WB={bg:'#ffe0f0',fg:'#b0306e'},MB={bg:'#fff3d9',fg:'#7a4a1e'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["ENFP 꼬시는 법.", "첫 번째,\n착각하지 마세요.", "ENFP가,\n하트를 보냈어요.", "\"혹시,\n나 좋아하나?\"", "그런데 부장님한테도,\n하트.", "택배 기사님한테도,\n하트예요."], ["밀당도, 하지 마세요.", "일부러,\n답장을 안 했어요.", "지금쯤, 애타겠죠?", "ENFP는, 벌써 까먹고,", "폰만 보고 있는 건,", "신나게 놀고 있어요.", "저예요."], ["제일 안 되는 건,\n말리는 거예요.", "\"저, 붕어빵 장사\n해 볼까요?\"", "\"그거,\n남는 거 없어요.\"", "신나서 흔들던\n두 팔이,", "축, 처졌어요."], ["그럼\n이렇게 해 보세요.", "\"좋은데요?\n저는, 팥 담당할게요.\"", "5분 만에,\n가게 이름까지 지었어요.", "그리고 다음 날,\n까먹었어요.", "그래도, 같이\n신나 했던 사람은,", "안 까먹어요."], ["ENFP가,\n혼잣말을 했어요.", "\"아, 바다 보고 싶다.\"", "그냥, 한 말이에요.", "그런데, \"토요일에\n갈래요?\" 했더니,", "벌써,\n튜브를 불고 있어요."], ["칭찬은,\n아끼지 마세요.", "\"웃는 거 예뻐요.\n얘기도 재밌어요.\"", "\"아, 그만해요!\"\n하면서,", "의자를,\n더 가까이 당겨요."], ["고백은,\n그냥 솔직하게요.", "\"저, 그쪽 좋아해요.\"", "1초 만에,\n답이 왔어요.", "\"저도요!", "사실, 같이\n할머니 할아버지", "된 것까지,\n상상했어요.\""], ["ENFP 공략,\n세 줄 요약.", "재지 말고,", "말리지 말고,", "솔직하게.", "지금 떠오르는\nENFP가 있다면,", "저장해 두세요!"]];
const CAPT=[[0.0, 1.66, 3.56, 5.7, 7.59, 9.87], [0.0, 1.93, 3.96, 6.0, 9.76, 8.46, 10.97], [0.0, 2.27, 4.59, 6.46, 8.23], [0.0, 1.42, 3.62, 6.08, 8.18, 10.22], [0.0, 2.09, 3.9, 5.25, 7.63], [0.0, 1.73, 3.93, 6.04], [0.0, 1.92, 3.65, 5.24, 6.04, 7.61], [0.0, 2.25, 3.36, 4.52, 5.44, 7.53]];
const MW=[["이엔에프피", "꼬시는", "법.", "첫", "번째,", "착각하지", "마세요.", "이엔에프피가,", "하트를", "보냈어요.", "\"혹시,", "나", "좋아하나?\"", "그런데", "부장님한테도,", "하트.", "택배", "기사님한테도,", "하트예요."], ["밀당도,", "하지", "마세요.", "일부러,", "답장을", "안", "했어요.", "지금쯤,", "애타겠죠?", "이엔에프피는,", "벌써", "까먹고,", "신나게", "놀고", "있어요.", "폰만", "보고", "있는", "건,", "저예요."], ["제일", "안", "되는", "건,", "말리는", "거예요.", "\"저,", "붕어빵", "장사", "해", "볼까요?\"", "\"그거,", "남는", "거", "없어요.\"", "신나서", "흔들던", "두", "팔이,", "축,", "처졌어요."], ["그럼", "이렇게", "해", "보세요.", "\"좋은데요?", "저는,", "팥", "담당할게요.\"", "오", "분", "만에,", "가게", "이름까지", "지었어요.", "그리고", "다음", "날,", "까먹었어요.", "그래도,", "같이", "신나", "했던", "사람은,", "안", "까먹어요."], ["이엔에프피가,", "혼잣말을", "했어요.", "\"아,", "바다", "보고", "싶다.\"", "그냥,", "한", "말이에요.", "그런데,", "\"토요일에", "갈래요?\"", "했더니,", "벌써,", "튜브를", "불고", "있어요."], ["칭찬은,", "아끼지", "마세요.", "\"웃는", "거", "예뻐요.", "얘기도", "재밌어요.\"", "\"아,", "그만해요!\"", "하면서,", "의자를,", "더", "가까이", "당겨요."], ["고백은,", "그냥", "솔직하게요.", "\"저,", "그쪽", "좋아해요.\"", "일", "초", "만에,", "답이", "왔어요.", "\"저도요!", "사실,", "같이", "할머니", "할아버지", "된", "것까지,", "상상했어요.\""], ["이엔에프피", "공략,", "세", "줄", "요약.", "재지", "말고,", "말리지", "말고,", "솔직하게.", "지금", "떠오르는", "이엔에프피가", "있다면,", "저장해", "두세요!"]];
const MK=[[0.0, 0.7, 1.22, 1.76, 1.97, 2.5, 2.91, 3.61, 4.59, 4.93, 5.8, 6.54, 6.75, 7.67, 8.23, 9.31, 9.97, 10.18, 11.09], [0.02, 0.93, 1.13, 1.99, 2.83, 3.17, 3.35, 4.02, 5.07, 6.06, 7.17, 7.52, 8.46, 8.77, 8.98, 9.86, 10.13, 10.27, 10.59, 10.97], [0.13, 0.47, 0.61, 0.93, 1.31, 1.69, 2.36, 3.02, 3.43, 3.68, 3.78, 4.69, 5.25, 5.53, 5.6, 6.6, 7.02, 7.5, 7.64, 8.23, 8.54], [0.08, 0.43, 0.71, 0.81, 1.52, 2.22, 2.63, 2.84, 3.68, 3.89, 4.03, 4.52, 4.8, 5.28, 6.13, 6.41, 6.76, 7.24, 8.34, 8.93, 9.21, 9.49, 9.67, 10.22, 10.36], [0.09, 1.0, 1.41, 2.15, 2.74, 3.05, 3.26, 3.96, 4.38, 4.52, 5.33, 5.93, 6.31, 6.87, 7.79, 8.27, 8.59, 8.8], [0.16, 0.82, 1.1, 1.81, 2.05, 2.3, 2.85, 3.2, 3.99, 4.37, 5.49, 6.2, 6.72, 6.9, 7.21], [0.1, 0.73, 1.0, 2.03, 2.58, 2.86, 3.75, 3.96, 4.1, 4.45, 4.69, 5.3, 6.15, 6.7, 6.98, 7.26, 7.61, 7.75, 8.23], [0.09, 0.51, 1.27, 1.48, 1.62, 2.39, 2.67, 3.49, 3.9, 4.65, 5.58, 5.86, 6.31, 6.9, 7.53, 7.87]]; // 단어 시각(장면 안, LEAD 전)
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
