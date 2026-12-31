// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 6편 INFJ(flirt-infj) =====
const C_E='#ffb7c9',C_W='#9df2a8';
const WB={bg:'#d6f5da',fg:'#1f5a36'},MB={bg:'#fff0d2',fg:'#7a4a18'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["INFJ 꼬시는 법.", "첫 번째, 빨리\n고백하지 마세요.", "\"저, 그쪽\n좋아해요!\"", "\"저에 대해서,\n뭘 아세요?\"", "그러고 보니,", "이름도, 몰라요."], ["그렇다고,\n밀당도, 안 돼요.", "일부러, 세 시간 뒤에,\n답장했어요.", "그랬더니,\n톡이 왔어요.", "\"밀당 끝나면,\n연락 주세요.\""], ["그런데도, INFJ는,\n계속 친절해요.", "\"오늘도,\n좋은 하루 보내세요.\"", "혹시,\n나 좋아하나?", "아니요.", "아직은, 그냥,\n예의예요."], ["답장이 늦어도,\n재촉하지 마세요.", "\"왜 답이 없어요?\"", "대신, 고양이 영상을,\n하나 보내세요.", "한참 뒤에,\n답이 왔어요.", "\"…하나 더, 없어요?\""], ["챙겨 줄 땐,\n생색내지 마세요.", "감기 걸린 날,", "책상에, 유자차만,\n몰래 두고 왔어요.", "그런데 INFJ가,\n와서 말해요.", "\"이거, 그쪽이죠?\"", "작전만 들키는 게 아니라,", "진심도, 다 들켜요."], ["그러다 어느 날, INFJ가,\n이상한 소리를 해요.", "\"저 비둘기들, 지금,\n회의하는 것 같지 않아요?\"", "당황하지 마세요.", "마음을,\n열었다는 뜻이에요.", "\"…안건이, 뭘까요?\""], ["고백은, 작전 없이,\n진심으로요.", "\"저, 그쪽 좋아해요.\"", "INFJ가,\n눈을 감았어요.", "그리고 10초 뒤에,\n말했어요.", "\"방금, 싸우고, 화해하고,", "같이 늙어 봤는데요.\"", "\"…좋네요.\""], ["INFJ 공략,\n세 줄 요약.", "서두르지 말고,", "작전 쓰지 말고,", "진심으로.", "지금 떠오르는\nINFJ가 있다면,", "저장해 두세요!"]];
const CAPT=[[0, 1.95, 4.44, 6.3, 8.31, 9.28], [0, 2.67, 5.19, 7.05], [0, 3.15, 5.27, 7.07, 7.77], [0, 2.26, 3.77, 6.48, 8.26], [0, 2.35, 3.25, 5.85, 8.32, 10.15, 11.68], [0, 3.23, 6.47, 7.6, 9.73], [0, 2.6, 4.45, 6.9, 9.01, 11.13, 12.74], [0, 2.57, 3.82, 5.28, 6.4, 8.42]];
const MW=[["아이엔에프제이", "꼬시는", "법.", "첫", "번째,", "빨리", "고백하지", "마세요.", "\"저,", "그쪽", "좋아해요!\"", "\"저에", "대해서,", "뭘", "아세요?\"", "그러고", "보니,", "이름도,", "몰라요."], ["그렇다고,", "밀당도,", "안", "돼요.", "일부러,", "세", "시간", "뒤에,", "답장했어요.", "그랬더니,", "톡이", "왔어요.", "\"밀당", "끝나면,", "연락", "주세요.\""], ["그런데도,", "아이엔에프제이는,", "계속", "친절해요.", "\"오늘도,", "좋은", "하루", "보내세요.\"", "혹시,", "나", "좋아하나?", "아니요.", "아직은,", "그냥,", "예의예요."], ["답장이", "늦어도,", "재촉하지", "마세요.", "\"왜", "답이", "없어요?\"", "대신,", "고양이", "영상을,", "하나", "보내세요.", "한참", "뒤에,", "답이", "왔어요.", "\"…하나", "더,", "없어요?\""], ["챙겨", "줄", "땐,", "생색내지", "마세요.", "감기", "걸린", "날,", "책상에,", "유자차만,", "몰래", "두고", "왔어요.", "그런데", "아이엔에프제이가,", "와서", "말해요.", "\"이거,", "그쪽이죠?\"", "작전만", "들키는", "게", "아니라,", "진심도,", "다", "들켜요."], ["그러다", "어느", "날,", "아이엔에프제이가,", "이상한", "소리를", "해요.", "\"저", "비둘기들,", "지금,", "회의하는", "것", "같지", "않아요?\"", "당황하지", "마세요.", "마음을,", "열었다는", "뜻이에요.", "\"…안건이,", "뭘까요?\""], ["고백은,", "작전", "없이,", "진심으로요.", "\"저,", "그쪽", "좋아해요.\"", "아이엔에프제이가,", "눈을", "감았어요.", "그리고", "십", "초", "뒤에,", "말했어요.", "\"방금,", "싸우고,", "화해하고,", "같이", "늙어", "봤는데요.\"", "\"…좋네요.\""], ["아이엔에프제이", "공략,", "세", "줄", "요약.", "서두르지", "말고,", "작전", "쓰지", "말고,", "진심으로.", "지금", "떠오르는", "아이엔에프제이가", "있다면,", "저장해", "두세요!"]];
const MK=[[0.0, 0.83, 1.29, 1.95, 2.16, 2.82, 3.13, 3.55, 4.44, 5.07, 5.35, 6.3, 6.61, 7.23, 7.37, 8.31, 8.66, 9.28, 10.12], [0.03, 0.97, 1.7, 1.91, 2.67, 3.37, 3.57, 3.78, 4.13, 5.19, 5.95, 6.2, 7.05, 7.33, 7.88, 8.27], [0.1, 0.87, 1.84, 2.26, 3.15, 3.88, 4.05, 4.19, 5.27, 5.9, 6.11, 7.07, 7.77, 8.47, 8.88], [0.12, 0.53, 1.09, 1.58, 2.26, 2.57, 2.71, 3.77, 4.29, 4.67, 5.13, 5.33, 6.48, 6.83, 7.25, 7.49, 8.26, 8.64, 9.03], [0.11, 0.39, 0.53, 0.94, 1.36, 2.35, 2.56, 2.83, 3.25, 3.81, 4.5, 4.78, 5.03, 5.85, 6.47, 7.31, 7.59, 8.32, 8.91, 10.15, 10.63, 10.98, 11.09, 11.68, 12.37, 12.51], [0.06, 0.37, 0.58, 0.93, 1.83, 2.21, 2.49, 3.23, 3.5, 4.34, 4.76, 5.17, 5.31, 5.52, 6.47, 6.82, 7.6, 8.16, 8.64, 9.73, 10.61], [0.12, 0.78, 1.13, 1.51, 2.6, 3.17, 3.44, 4.45, 5.42, 5.7, 6.9, 7.46, 7.63, 7.77, 8.05, 9.01, 9.77, 10.37, 11.13, 11.41, 11.62, 12.74], [0.07, 0.84, 1.33, 1.53, 1.67, 2.57, 2.92, 3.82, 4.24, 4.48, 5.28, 6.4, 6.68, 7.13, 7.79, 8.42, 8.77]]; // 단어 시각(장면 안, LEAD 전)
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
