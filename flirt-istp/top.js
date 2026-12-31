// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 5편 ISTP(flirt-istp) =====
const C_E='#ffb7c9',C_W='#ffb84d';
const WB={bg:'#ffdca8',fg:'#6b3d00'},MB={bg:'#ffe3ec',fg:'#a5315f'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["ISTP 꼬시는 법.", "첫 번째,\n밀당하지 마세요.", "살짝, 밀었는데,", "우주까지,\n밀려났어요.", "근데, 좀,\n편해 보여요."], ["그렇다고,", "\"제가, 그쪽\n꼬실 거예요!\"", "해도, 안 돼요.", "\"…왜요?\"", "없던 정까지,\n떨어졌어요."], ["톡에서, 숨은 뜻도,\n찾지 마세요.", "\"뭐 해요?\"", "\"누워 있어요.\"", "화난 걸까요?", "오지 말라는 걸까요?", "친구들이랑, 밤새,\n회의했어요.", "정답은,\n누워 있다는, 뜻이에요."], ["궁금하면, 그냥,\n만나자고 해 보세요.", "ISTP는, 싫으면,\n안 나와요.", "그런데 이불을 이기고,\n나왔다면,", "벌써,\n반은 성공이에요."], ["선물은, 작은 걸로,\n툭, 주세요.", "\"오다 주웠어요.\"", "귤 한 개요.", "그런데 ISTP는,\n빚지고는, 못 살아요.", "다음 날, 귤이,\n한 박스 왔어요."], ["그다음엔, 그냥,\n내버려 두세요.", "ISTP가 게임할 때,\n말 걸지 않고,", "옆에서,\n제 할 일을 했어요.", "그런데 어느 날,", "ISTP가, 게임기를,\n하나 더, 꺼내 왔어요.", "\"…할래요?\""], ["고백은, 짧게,\n이유까지 말해 주세요.", "\"말없이 챙겨 주는 게,\n좋아요.\"", "\"저랑 만나요.", "귀찮게, 안 할게요.\"", "ISTP가,\n한참 있다가, 말했어요.", "\"그쪽은, 좀,\n귀찮아도 돼요.\""], ["ISTP 공략,\n세 줄 요약.", "밀지 말고,", "넘겨짚지 말고,", "편하게 두기.", "지금 떠오르는\nISTP가 있다면,", "저장해 두세요!"]];
const CAPT=[[0, 1.77, 3.94, 5.67, 7.51], [0, 0.94, 2.54, 4.06, 5.03], [0, 2.37, 3.07, 4.21, 5.12, 6.5, 8.97], [0, 2.47, 4.87, 7.1], [0, 2.36, 3.43, 4.35, 7.47], [0, 2.17, 4.83, 6.43, 7.33, 10.58], [0, 2.77, 4.73, 5.58, 7.11, 10.0], [0, 2.34, 3.45, 4.74, 5.81, 7.76]];
const MW=[["아이에스티피", "꼬시는", "법.", "첫", "번째,", "밀당하지", "마세요.", "살짝,", "밀었는데,", "우주까지,", "밀려났어요.", "근데,", "좀,", "편해", "보여요."], ["그렇다고,", "\"제가,", "그쪽", "꼬실", "거예요!\"", "해도,", "안", "돼요.", "\"…왜요?\"", "없던", "정까지,", "떨어졌어요."], ["톡에서,", "숨은", "뜻도,", "찾지", "마세요.", "\"뭐", "해요?\"", "\"누워", "있어요.\"", "화난", "걸까요?", "오지", "말라는", "걸까요?", "친구들이랑,", "밤새,", "회의했어요.", "정답은,", "누워", "있다는,", "뜻이에요."], ["궁금하면,", "그냥,", "만나자고", "해", "보세요.", "아이에스티피는,", "싫으면,", "안", "나와요.", "그런데", "이불을", "이기고,", "나왔다면,", "벌써,", "반은", "성공이에요."], ["선물은,", "작은", "걸로,", "툭,", "주세요.", "\"오다", "주웠어요.\"", "귤", "한", "개요.", "그런데", "아이에스티피는,", "빚지고는,", "못", "살아요.", "다음", "날,", "귤이,", "한", "박스", "왔어요."], ["그다음엔,", "그냥,", "내버려", "두세요.", "아이에스티피가", "게임할", "때,", "말", "걸지", "않고,", "옆에서,", "제", "할", "일을", "했어요.", "그런데", "어느", "날,", "아이에스티피가,", "게임기를,", "하나", "더,", "꺼내", "왔어요.", "\"…할래요?\""], ["고백은,", "짧게,", "이유까지", "말해", "주세요.", "\"말없이", "챙겨", "주는", "게,", "좋아요.", "저랑", "만나요.", "귀찮게,", "안", "할게요.\"", "아이에스티피가,", "한참", "있다가,", "말했어요.", "\"그쪽은,", "좀,", "귀찮아도", "돼요.\""], ["아이에스티피", "공략,", "세", "줄", "요약.", "밀지", "말고,", "넘겨짚지", "말고,", "편하게", "두기.", "지금", "떠오르는", "아이에스티피가", "있다면,", "저장해", "두세요!"]];
const MK=[[0.0, 0.83, 1.22, 1.77, 1.98, 2.53, 3.02, 3.94, 4.77, 5.67, 6.43, 7.51, 8.31, 8.77, 8.97], [0.04, 0.94, 1.43, 1.71, 1.99, 2.54, 3.03, 3.24, 4.06, 5.03, 5.38, 6.07], [0.1, 0.76, 1.0, 1.49, 1.7, 2.37, 2.58, 3.07, 3.28, 4.21, 4.53, 5.12, 5.33, 5.67, 6.5, 7.41, 7.9, 8.97, 9.67, 9.97, 10.4], [0.07, 0.84, 1.29, 1.67, 1.78, 2.47, 3.51, 4.0, 4.14, 4.87, 5.42, 5.77, 6.12, 7.1, 7.66, 7.93], [0.13, 0.69, 0.97, 1.49, 1.84, 2.36, 2.63, 3.43, 3.57, 3.7, 4.35, 4.84, 5.88, 6.44, 6.65, 7.47, 7.75, 8.2, 8.51, 8.65, 8.86], [0.1, 0.8, 1.21, 1.49, 2.17, 2.93, 3.38, 3.7, 3.94, 4.22, 4.83, 5.29, 5.43, 5.57, 5.81, 6.43, 6.71, 6.92, 7.33, 8.24, 8.8, 9.07, 9.28, 9.53, 10.58], [0.13, 0.82, 1.31, 1.87, 2.14, 2.77, 3.19, 3.4, 3.64, 3.89, 4.73, 4.94, 5.58, 6.13, 6.24, 7.11, 8.02, 8.46, 8.85, 10.0, 10.8, 11.22, 11.6], [0.07, 0.77, 1.19, 1.4, 1.53, 2.34, 2.62, 3.45, 4.04, 4.74, 5.05, 5.81, 6.09, 6.51, 7.16, 7.76, 8.04]]; // 단어 시각(장면 안, LEAD 전)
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
