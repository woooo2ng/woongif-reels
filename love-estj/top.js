// ===== '사랑에 빠지면' #9 ESTJ(love-estj) =====
const C_E='#ffb7c9',C_W='#5ccf7a';
const WB={bg:'#d9f7e0',fg:'#17683a'},MB={bg:'#ffe6d6',fg:'#a34a1a'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["ESTJ가 사랑에 빠지면?", "매일 오후 1시에,\n영양제를 줘요.", "1분도, 안 늦어요.", "그런데 이유를,\n말을 안 해 줘요.", "그 사람은, 자기가\n어디 아픈 줄 알았어요."], ["ESTJ는, 관심 없으면,\n잔소리도 안 해요.", "동료가 3일째\n라면을 먹어도,", "그 사람이,\n한 번 먹으면,", "\"국물은 남겨요.", "\"맛있게 드세요.\"", "물은요?", "채소는요?\""], ["친구가, 밀당을 하래요.", "\"답장을,\n좀 늦게 해 봐.\"", "그래서 ESTJ는,\n톡을 보냈어요.", "\"답장은, 3시간 뒤에\n드리겠습니다.\""], ["ESTJ는, 식단을\n3년 동안 지켰어요.", "회식 때도,\n닭가슴살이에요.", "그런데 그 사람이,", "ESTJ가,\n일정표를 꺼냈어요.", "\"마침, 오늘이\n치킨 먹는 날이네요.\"", "\"치킨 먹을래요?\" 했어요."], ["그런데 어느 날,\n1시가 됐는데,", "감기로,\n처음 결근했거든요.", "그 사람은,\n시계만 계속 봤어요.", "ESTJ가 안 왔어요."], ["다음 날 1시, 이번엔\n그 사람이 왔어요.", "\"드세요.\"", "늘 챙기기만 하던 ESTJ는,\n고장 났어요.", "\"이걸, 왜 저한테…\"", "\"매일 주셨잖아요.\"", "\"저도, 같은 이유예요.\"", "ESTJ가, 매일 같은 시간에\n챙겨 준다면,", "그건, 좋아하는 거예요."], ["여러분 주변의 ESTJ는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.86, 4.32, 5.97, 8.68], [0.0, 3.13, 6.23, 8.0, 5.16, 9.14, 9.77], [0.0, 1.88, 3.77, 6.14], [0.0, 2.9, 4.8, 7.34, 9.63, 5.97], [0.0, 3.6, 5.83, 2.03], [0.0, 2.64, 3.38, 6.34, 7.99, 9.39, 10.99, 13.87], [0.0, 3.44]];
const MW=[["이에스티제이가", "사랑에", "빠지면?", "매일", "오후", "한", "시에,", "영양제를", "줘요.", "일", "분도,", "안", "늦어요.", "그런데", "이유를,", "말을", "안", "해", "줘요.", "그", "사람은,", "자기가", "어디", "아픈", "줄", "알았어요."], ["이에스티제이는,", "관심", "없으면,", "잔소리도", "안", "해요.", "동료가", "삼", "일째", "라면을", "먹어도,", "\"맛있게", "드세요.\"", "그", "사람이,", "한", "번", "먹으면,", "\"국물은", "남겨요.", "물은요?", "채소는요?\""], ["친구가,", "밀당을", "하래요.", "\"답장을,", "좀", "늦게", "해", "봐.\"", "그래서", "이에스티제이는,", "톡을", "보냈어요.", "\"답장은,", "세", "시간", "뒤에", "드리겠습니다.\""], ["이에스티제이는,", "식단을", "삼", "년", "동안", "지켰어요.", "회식", "때도,", "닭가슴살이에요.", "그런데", "그", "사람이,", "\"치킨", "먹을래요?\"", "했어요.", "이에스티제이가,", "일정표를", "꺼냈어요.", "\"마침,", "오늘이", "치킨", "먹는", "날이네요.\""], ["그런데", "어느", "날,", "한", "시가", "됐는데,", "이에스티제이가", "안", "왔어요.", "감기로,", "처음", "결근했거든요.", "그", "사람은,", "시계만", "계속", "봤어요."], ["다음", "날", "한", "시,", "이번엔", "그", "사람이", "왔어요.", "\"드세요.\"", "늘", "챙기기만", "하던", "이에스티제이는,", "고장", "났어요.", "\"이걸,", "왜", "저한테…\"", "\"매일", "주셨잖아요.\"", "\"저도,", "같은", "이유예요.\"", "이에스티제이가,", "매일", "같은", "시간에", "챙겨", "준다면,", "그건,", "좋아하는", "거예요."], ["여러분", "주변의", "이에스티제이는,", "사랑에", "빠지면", "어떤가요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 0.81, 1.2, 1.97, 2.25, 2.53, 2.73, 3.29, 3.81, 4.37, 4.62, 5.14, 5.28, 6.02, 6.72, 7.55, 7.83, 7.97, 8.14, 8.73, 8.87, 9.5, 9.84, 10.12, 10.4, 10.5], [0.07, 1.11, 1.42, 2.01, 2.43, 2.6, 3.23, 3.72, 3.86, 4.14, 4.49, 5.16, 5.46, 6.32, 6.42, 6.94, 7.15, 7.29, 8.08, 8.45, 9.14, 9.77], [0.13, 0.83, 1.25, 1.98, 2.61, 2.75, 3.03, 3.27, 3.92, 4.3, 5.2, 5.48, 6.23, 6.86, 7.07, 7.28, 7.49], [0.1, 1.0, 1.56, 1.7, 1.91, 2.12, 3.0, 3.28, 3.77, 4.9, 5.21, 5.31, 5.97, 6.22, 6.81, 7.41, 8.32, 8.94, 9.68, 10.2, 10.55, 10.76, 11.03], [0.08, 0.36, 0.67, 0.99, 1.13, 1.33, 2.03, 2.87, 3.04, 3.79, 4.49, 4.83, 5.92, 6.06, 6.61, 7.1, 7.41], [0.1, 0.38, 0.52, 0.73, 1.14, 1.6, 1.7, 1.98, 2.72, 3.55, 3.76, 4.25, 4.53, 5.43, 5.71, 6.39, 6.98, 7.19, 8.1, 8.41, 9.47, 10.1, 10.34, 11.08, 11.98, 12.37, 12.61, 12.96, 13.17, 14.03, 14.48, 14.9], [0.1, 0.45, 0.8, 1.77, 2.12, 2.6, 3.58, 4.0, 4.38]]; // 단어 시각(장면 안, LEAD 전)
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
