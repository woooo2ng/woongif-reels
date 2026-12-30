// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 4편 INTP(flirt-intp) =====
const C_E='#ffb7c9',C_W='#c9a8ff';
const WB={bg:'#ece2ff',fg:'#5b3fa0'},MB={bg:'#fff1c9',fg:'#8a5a10'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["INTP 꼬시는 법.", "INTP는,\n원래 말이 없어요.", "\"주말에 뭐 했어요?\"\n\"집이요.\"", "\"집에서 뭐 했어요?\"\n\"그냥, 있었어요.\"", "아직,\n포기하지 마세요."], ["주제가 자기 관심 분야면,\n말이 많아져요.", "\"혹시,\n애니 좋아하세요?\"", "INTP의 눈빛이,\n변했어요.", "지금이에요.", "이때를, 노리세요!"], ["단, 아는 척은,\n하지 마세요.", "\"저도 그거 봤어요!\"", "\"몇 화까지요?\"", "INTP는, 다 알아요."], ["모르면,\n그냥 물어보세요.", "\"하나도 몰라요.\n뭐부터 봐요?\"", "INTP가, 세 시간 동안,\n설명했어요.", "1화는, 아직,\n틀지도 않았어요."], ["그러다 한 번,\n툭, 웃겨 주세요.", "INTP는,\n웃긴 사람한테,", "눈길이 가거든요.", "무표정이던 INTP가,", "피식, 웃었다면,", "효과가, 있는 거예요."], ["그리고 다음 날,\n진짜로, 보고 오세요.", "\"어제,\n12화까지 봤어요.\"", "INTP가,\n고장 났어요.", "추천한 걸,\n진짜 본 사람은,", "처음이거든요."], ["이제, INTP가,\n먼저 물어봐요.", "\"다음 화,\n같이 볼래요?\"", "\"그거,\n완결 났잖아요.\"", "\"…그럼, 처음부터,\n다시 볼까요?\"", "이게, INTP식,\n고백이에요."], ["INTP 공략,\n두 줄 요약.", "관심 분야 찾기,", "웃겨 주기.", "지금 떠오르는\nINTP가 있다면,", "저장해 두세요!"]];
const CAPT=[[0, 1.64, 4.02, 5.85, 8.37], [0, 3.01, 4.84, 7.27, 8.31], [0, 2.28, 3.76, 5.02], [0, 1.79, 3.68, 6.33], [0, 2.17, 3.91, 5.21, 6.74, 8.19], [0, 2.3, 4.23, 6.23, 7.97], [0, 2.36, 4.0, 5.81, 8.23], [0, 2.26, 3.67, 4.6, 6.48]];
const MW=[["아이엔티피", "꼬시는", "법.", "아이엔티피는,", "원래", "말이", "없어요.", "\"주말에", "뭐", "했어요?\"", "\"집이요.\"", "\"집에서", "뭐", "했어요?\"", "\"그냥,", "있었어요.\"", "아직,", "포기하지", "마세요."], ["주제가", "자기", "관심", "분야면,", "말이", "많아져요.", "\"혹시,", "애니", "좋아하세요?\"", "아이엔티피의", "눈빛이,", "변했어요.", "지금이에요.", "이때를,", "노리세요!"], ["단,", "아는", "척은,", "하지", "마세요.", "\"저도", "그거", "봤어요!\"", "\"몇", "화까지요?\"", "아이엔티피는,", "다", "알아요."], ["모르면,", "그냥", "물어보세요.", "\"하나도", "몰라요.", "뭐부터", "봐요?\"", "아이엔티피가,", "세", "시간", "동안,", "설명했어요.", "일화는,", "아직,", "틀지도", "않았어요."], ["그러다", "한", "번,", "툭,", "웃겨", "주세요.", "아이엔티피는,", "웃긴", "사람한테,", "눈길이", "가거든요.", "무표정이던", "아이엔티피가,", "피식,", "웃었다면,", "효과가,", "있는", "거예요."], ["그리고", "다음", "날,", "진짜로,", "보고", "오세요.", "\"어제,", "십이", "화까지", "봤어요.\"", "아이엔티피가,", "고장", "났어요.", "추천한", "걸,", "진짜", "본", "사람은,", "처음이거든요."], ["이제,", "아이엔티피가,", "먼저", "물어봐요.", "\"다음", "화,", "같이", "볼래요?\"", "\"그거,", "완결", "났잖아요.\"", "\"…그럼,", "처음부터,", "다시", "볼까요?\"", "이게,", "아이엔티피식,", "고백이에요."], ["아이엔티피", "공략,", "두", "줄", "요약.", "관심", "분야", "찾기,", "웃겨", "주기.", "지금", "떠오르는", "아이엔티피가", "있다면,", "저장해", "두세요!"]];
const MK=[[0.0, 0.72, 1.1, 1.64, 2.66, 2.94, 3.15, 4.02, 4.33, 4.44, 5.04, 5.85, 6.2, 6.3, 6.9, 7.53, 8.37, 8.93, 9.28], [0.09, 0.65, 0.93, 1.34, 1.9, 2.18, 3.01, 3.69, 3.97, 4.84, 5.5, 6.27, 7.27, 8.31, 8.87], [0.16, 0.65, 1.0, 1.34, 1.55, 2.28, 2.52, 2.8, 3.76, 3.97, 5.02, 6.0, 6.2], [0.11, 0.67, 0.87, 1.79, 2.13, 2.83, 3.18, 3.68, 4.62, 4.9, 5.1, 5.31, 6.33, 6.96, 7.24, 7.52], [0.05, 0.4, 0.53, 0.95, 1.33, 1.68, 2.17, 3.08, 3.36, 3.91, 4.19, 5.21, 5.8, 6.74, 7.09, 8.19, 8.61, 8.89], [0.05, 0.33, 0.6, 1.02, 1.51, 1.72, 2.3, 2.74, 3.02, 3.4, 4.23, 5.17, 5.45, 6.23, 6.65, 7.07, 7.41, 7.55, 7.97], [0.09, 0.54, 1.41, 1.69, 2.36, 2.67, 2.95, 3.23, 4.0, 4.41, 4.69, 5.81, 6.46, 7.22, 7.43, 8.23, 8.76, 9.62], [0.04, 0.7, 1.19, 1.33, 1.53, 2.26, 2.53, 2.88, 3.67, 3.92, 4.6, 4.88, 5.26, 5.85, 6.48, 6.83]]; // 단어 시각(장면 안, LEAD 전)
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
