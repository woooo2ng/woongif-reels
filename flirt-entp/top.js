// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 8편 ENTP(flirt-entp) =====
const C_E='#ffb7c9',C_W='#ffe14d';
const WB={bg:'#dfe8ff',fg:'#2c468c'},MB={bg:'#ffe3ec',fg:'#a5315f'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["ENTP 꼬시는 법.", "첫 번째 그냥 좋다고\n하지 마세요.", "\"저 그쪽\n그냥 좋아요!\"", "\"왜요?\"", "\"…그냥요.\"", "\"그냥이 뭔데요?\"", "고백하러 갔다가\n면접 보고 왔어요."], ["돌려 말하지도\n마세요.", "\"주말에\n날씨 좋대요.\"", "\"그래서요?\"", "\"영화도 재밌는 거\n나왔대요.\"", "\"그래서요?\"", "결론이 나올 때까지\n안 끝나요."], ["하지 말라고도\n하지 마세요.", "\"이 버튼\n누르지 마세요.\"", "눌렀어요."], ["대신 이상한 질문을\n받아쳐 주세요.", "\"지구가 네모면\n어떡해요?\"", "\"모서리 땅값이\n제일 비싸겠죠.\"", "\"그럼 저는\n모서리에 살래요.\"", "\"자다가\n떨어지면요?\"", "ENTP의 눈이\n번쩍 떠졌어요."], ["칭찬은 자세하게\n해 주세요.", "\"멋있어요.\"", "안 들려요.", "\"게으른 천재\n같아요.\"", "들렸어요."], ["그러다 ENTP가\n자꾸 물어봐요.", "\"뭐 먹었어요?", "왜요?", "누구랑요?\"", "귀찮아하지\n마세요.", "ENTP는 관심 없는\n사람한테는 안 물어봐요."], ["이제 다시\n고백하세요.", "\"저 그쪽\n좋아해요.\"", "\"왜요?\"", "\"말도 안 되는 얘기를\n제일 진지하게 해서요.\"", "ENTP가 반박할 말을\n찾아요.", "그런데 없어요.", "\"…인정이요.\""], ["ENTP 공략\n세 줄 요약.", "받아쳐 주기.", "자세히 칭찬하기.", "이유 말해 주기.", "지금 떠오르는\nENTP가 있다면", "저장해 두세요!"]];
const CAPT=[[0, 1.72, 4.29, 6.08, 6.88, 7.81, 9.13], [0, 1.7, 3.37, 4.1, 5.82, 6.85], [0, 2.03, 3.85], [0, 2.64, 4.35, 6.57, 8.29, 9.8], [0, 2.12, 3.28, 4.37, 5.97], [0, 2.52, 3.32, 3.8, 4.87, 6.37], [0, 1.88, 3.63, 4.49, 7.34, 9.75, 11.48], [0, 2.11, 3.26, 4.75, 6.08, 7.89]];
const MW=[["이엔티피", "꼬시는", "법.", "첫", "번째", "그냥", "좋다고", "하지", "마세요.", "\"저", "그쪽", "그냥", "좋아요!\"", "\"왜요?\"", "\"…그냥요.\"", "\"그냥이", "뭔데요?\"", "고백하러", "갔다가", "면접", "보고", "왔어요."], ["돌려", "말하지도", "마세요.", "\"주말에", "날씨", "좋대요.\"", "\"그래서요?\"", "\"영화도", "재밌는", "거", "나왔대요.\"", "\"그래서요?\"", "결론이", "나올", "때까지", "안", "끝나요."], ["하지", "말라고도", "하지", "마세요.", "\"이", "버튼", "누르지", "마세요.\"", "눌렀어요."], ["대신", "이상한", "질문을", "받아쳐", "주세요.", "\"지구가", "네모면", "어떡해요?\"", "\"모서리", "땅값이", "제일", "비싸겠죠.\"", "\"그럼", "저는", "모서리에", "살래요.\"", "\"자다가", "떨어지면요?\"", "이엔티피의", "눈이", "번쩍", "떠졌어요."], ["칭찬은", "자세하게", "해", "주세요.", "\"멋있어요.\"", "안", "들려요.", "\"게으른", "천재", "같아요.\"", "들렸어요."], ["그러다", "이엔티피가", "자꾸", "물어봐요.", "\"뭐", "먹었어요?", "왜요?", "누구랑요?\"", "귀찮아하지", "마세요.", "이엔티피는", "관심", "없는", "사람한테는", "안", "물어봐요."], ["이제", "다시", "고백하세요.", "\"저", "그쪽", "좋아해요.\"", "\"왜요?\"", "\"말도", "안", "되는", "얘기를", "제일", "진지하게", "해서요.\"", "이엔티피가", "반박할", "말을", "찾아요.", "그런데", "없어요.", "\"…인정이요.\""], ["이엔티피", "공략", "세", "줄", "요약.", "받아쳐", "주기.", "자세히", "칭찬하기.", "이유", "말해", "주기.", "지금", "떠오르는", "이엔티피가", "있다면", "저장해", "두세요!"]];
const MK=[[0.0, 0.7, 1.04, 1.72, 1.86, 2.38, 2.83, 3.18, 3.35, 4.29, 4.43, 4.98, 5.26, 6.08, 6.88, 7.81, 8.2, 9.13, 9.58, 10.17, 10.45, 10.63], [0.16, 0.44, 0.86, 1.7, 2.18, 2.5, 3.37, 4.1, 4.45, 4.76, 4.87, 5.82, 6.85, 7.2, 7.48, 7.97, 8.17], [0.07, 0.41, 1.04, 1.25, 2.03, 2.21, 2.56, 2.83, 3.85], [0.07, 0.62, 1.11, 1.53, 1.94, 2.64, 3.06, 3.48, 4.35, 4.8, 5.29, 5.57, 6.57, 6.94, 7.15, 7.57, 8.29, 8.7, 9.8, 10.43, 10.92, 11.27], [0.2, 0.82, 1.2, 1.31, 2.12, 3.28, 3.49, 4.37, 4.89, 5.17, 5.97], [0.05, 0.6, 1.3, 1.65, 2.52, 2.69, 3.32, 3.8, 4.87, 5.42, 6.37, 7.2, 7.48, 7.69, 8.45, 8.59], [0.07, 0.55, 0.83, 1.88, 2.43, 2.71, 3.63, 4.49, 4.77, 4.9, 5.11, 5.67, 6.09, 6.43, 7.34, 8.18, 8.6, 8.87, 9.75, 10.44, 11.48], [0.13, 0.61, 1.03, 1.17, 1.38, 2.11, 2.53, 3.26, 3.82, 4.75, 5.1, 5.31, 6.08, 6.36, 6.77, 7.35, 7.89, 8.17]]; // 단어 시각(장면 안, LEAD 전)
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
