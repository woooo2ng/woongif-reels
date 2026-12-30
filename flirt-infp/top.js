// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 3편 INFP(flirt-infp) =====
const C_E='#ffb7c9',C_W='#c9a8ff';
const WB={bg:'#ece2ff',fg:'#5b3fa0'},MB={bg:'#fff3d9',fg:'#7a4a1e'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["INFP 꼬시는 법.", "첫 번째, 톡을\n기다리지 마세요.", "INFP는,\n톡 대신,", "텔레파시를\n보내거든요.", "\"뭐 해요…?\"", "톡은, 안 왔어요."], ["갑자기,\n들이대도 안 돼요.", "\"저, 그쪽\n좋아해요!\"", "INFP는,\n설레는 대신,", "생각에 빠져요.", "\"왜… 나를?\"", "그 이유를,\n밤새, 찾아요."], ["제일 안 되는 건,\n지적이에요.", "\"이건, 좀 고치면\n좋겠어요.\"", "INFP는, \"아, 네!\"\n하고 웃었어요.", "그런데 마음속에,", "벽돌이,\n하나 쌓였어요."], ["그런데, 스토리에\n하트를 눌렀더니,", "확 올랐어요.", "저는,\n그냥 눌렀거든요.", "INFP한테는,\n고백이에요."], ["만났을 때\n말이 없어도,", "실망하지 마세요.", "\"네…\"\n\"아, 네…\"", "재미없었나 봐요.", "그런데\n집에 가니까,", "톡이,\n서른 개나 왔어요.", "\"오늘 진짜\n재밌었어요!!!\""], ["다가갈 땐,", "길고양이처럼,\n천천히요.", "첫날은, 3미터.", "한 달 뒤엔, 1미터.", "그러다 어느 날,\nINFP가,", "제 옆에서,\n어슬렁거리고 있어요."], ["\"저랑,\n만나 볼래요?\"", "INFP가,\n아무 말이 없어요.", "그런데,\n폰이 울렸어요.", "텔레파시 말고,\n진짜 톡이요.", "\"네!!!!!!", "사실 상상 속에서는,", "벌써 같이\n장 보고 있었어요.\""], ["INFP 공략,\n세 줄 요약.", "들이대지 말고,", "지적하지 말고,", "천천히\n옆에 있기.", "지금 떠오르는\nINFP가 있다면,", "저장해 두세요!"]];
const CAPT=[[0, 1.77, 4.1, 5.87, 7.45, 8.67], [0, 2.03, 3.55, 5.53, 6.71, 8.09], [0, 2.16, 4.09, 7.07, 8.53], [0, 2.17, 3.21, 4.8], [0, 1.76, 2.92, 5.02, 6.29, 7.68, 9.13], [0, 0.93, 2.82, 4.09, 5.5, 7.34], [0, 1.65, 4.06, 5.63, 7.63, 8.15, 9.61], [0, 2.41, 3.58, 4.87, 6.39, 8.34]];
const MW=[["아이엔에프피", "꼬시는", "법.", "첫", "번째,", "톡을", "기다리지", "마세요.", "아이엔에프피는,", "톡", "대신,", "텔레파시를", "보내거든요.", "\"뭐", "해요…?\"", "톡은,", "안", "왔어요."], ["갑자기,", "들이대도", "안", "돼요.", "\"저,", "그쪽", "좋아해요!\"", "아이엔에프피는,", "설레는", "대신,", "생각에", "빠져요.", "\"왜…", "나를?\"", "그", "이유를,", "밤새,", "찾아요."], ["제일", "안", "되는", "건,", "지적이에요.", "\"이건,", "좀", "고치면", "좋겠어요.\"", "아이엔에프피는,", "\"아,", "네!\"", "하고", "웃었어요.", "그런데", "마음속에,", "벽돌이,", "하나", "쌓였어요."], ["그런데,", "스토리에", "하트를", "눌렀더니,", "확", "올랐어요.", "저는,", "그냥", "눌렀거든요.", "아이엔에프피한테는,", "고백이에요."], ["만났을", "때", "말이", "없어도,", "실망하지", "마세요.", "\"네…\"", "\"아,", "네…\"", "재미없었나", "봐요.", "그런데", "집에", "가니까,", "톡이,", "서른", "개나", "왔어요.", "\"오늘", "진짜", "재밌었어요!\""], ["다가갈", "땐,", "길고양이처럼,", "천천히요.", "첫날은,", "삼", "미터.", "한", "달", "뒤엔,", "일", "미터.", "그러다", "어느", "날,", "아이엔에프피가,", "제", "옆에서,", "어슬렁거리고", "있어요."], ["\"저랑,", "만나", "볼래요?\"", "아이엔에프피가,", "아무", "말이", "없어요.", "그런데,", "폰이", "울렸어요.", "텔레파시", "말고,", "진짜", "톡이요.", "\"네!", "사실", "상상", "속에서는,", "벌써", "같이", "장", "보고", "있었어요.\""], ["아이엔에프피", "공략,", "세", "줄", "요약.", "들이대지", "말고,", "지적하지", "말고,", "천천히", "옆에", "있기.", "지금", "떠오르는", "아이엔에프피가", "있다면,", "저장해", "두세요!"]];
const MK=[[0.0, 0.82, 1.17, 1.77, 1.97, 2.67, 3.02, 3.43, 4.1, 5.25, 5.32, 5.87, 6.43, 7.45, 7.66, 8.67, 9.23, 9.4], [0.18, 0.87, 1.29, 1.43, 2.03, 2.55, 2.83, 3.55, 4.63, 4.98, 5.53, 5.88, 6.71, 7.51, 8.09, 8.3, 9.07, 9.45], [0.16, 0.44, 0.58, 0.86, 1.2, 2.16, 2.68, 2.89, 3.23, 4.09, 5.13, 5.55, 5.97, 6.14, 7.07, 7.7, 8.53, 8.85, 9.09], [0.08, 0.71, 1.13, 1.47, 2.17, 2.38, 3.21, 3.77, 3.98, 4.8, 6.09], [0.16, 0.65, 0.86, 1.17, 1.76, 2.18, 2.92, 3.59, 4.21, 5.02, 5.57, 6.29, 6.78, 6.99, 7.68, 7.96, 8.24, 8.38, 9.13, 9.59, 9.87], [0.1, 0.52, 0.93, 1.87, 2.82, 3.27, 3.48, 4.09, 4.23, 4.43, 4.78, 4.92, 5.5, 5.77, 5.98, 6.37, 7.34, 7.44, 8.0, 8.56], [0.07, 0.67, 0.87, 1.65, 2.69, 2.9, 3.14, 4.06, 4.62, 4.83, 5.63, 6.15, 6.6, 7.02, 7.63, 8.15, 8.63, 8.98, 9.61, 9.89, 10.1, 10.3, 10.44], [0.13, 0.8, 1.28, 1.49, 1.7, 2.41, 2.83, 3.58, 4.17, 4.87, 5.43, 5.81, 6.39, 6.67, 7.16, 7.81, 8.34, 8.69]]; // 단어 시각(장면 안, LEAD 전)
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
