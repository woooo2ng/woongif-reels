// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 1편 ISFP(flirt-isfp) =====
const C_E='#d8fbe9',C_W='#9df2c8';
const WB={bg:'#e3fbef',fg:'#1f6b4a'},MB={bg:'#fff3d9',fg:'#7a4a1e'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["ISFP 꼬시는 법.", "첫 번째,\n들이대지 마세요.", "\"저, 그쪽 좋아해요!\"\n했더니,", "ISFP가, 사라졌어요."], ["답장 재촉도,\n하지 마세요.", "\"자요?\" \"바빠요?\"\n\"화났어요?\"", "물음표가\n하나 올 때마다,", "호감도가,\n뚝뚝 떨어져요."], ["그럼 밀당은요?", "일부러\n답장을 안 했더니,", "ISFP는, \"아, 나한테\n관심 없구나.\" 하고,", "혼자 마음을 접었어요.", "5분 만에요.", "제일 안 돼요."], ["데이트 신청은,\n의외로 잘 받아 줘요.", "거절을, 못 하거든요.", "그런데 호감도가\n제일 많이 오른 건,", "\"피곤하면,\n다음에 볼까요?\"", "했을 때예요."], ["진짜 통하는 건,\n대놓고 다정한 거예요.", "손 시리다고 했더니,", "지나가듯 말한 빵을,", "ISFP는,\n심장이 멈췄어요.", "핫팩을 주고,", "기억했다가 사 오고."], ["칭찬도, 하나 해 주세요.", "\"오늘 옷, 예쁘네요.\"", "ISFP는, \"아, 네.\"\n하고 말았는데,", "버스에서도,", "침대에서도,", "그 말만 생각해요."], ["그렇게 천천히,\n옆에 있었더니,", "어느 날 ISFP가,", "\"저, 그쪽이,", "ISFP한테\n침대 다음이면,", "사람 중에선,\n1등이에요.", "먼저 와서 앉았어요.", "침대 다음으로 좋아요.\""], ["ISFP 공략,\n세 줄 요약.", "들이대지 말고,", "재지 말고,", "대놓고 다정하게.", "지금 떠오르는\nISFP가 있다면,", "저장해 두세요!"]];
const CAPT=[[0.0, 1.8, 3.89, 6.6], [0.0, 2.12, 4.26, 5.87], [0.0, 2.34, 4.0, 7.62, 9.23, 1.33], [0.0, 2.33, 3.83, 6.38, 8.07], [0.0, 2.74, 4.9, 7.66, 3.97, 6.23], [0.0, 1.73, 3.23, 6.57, 7.52, 8.35], [0.0, 2.1, 5.09, 8.11, 10.43, 3.69, 6.57], [0.0, 2.36, 3.48, 4.64, 6.18, 8.47]];
const MW=[["아이에스에프피", "꼬시는", "법.", "첫", "번째,", "들이대지", "마세요.", "\"저,", "그쪽", "좋아해요!\"", "했더니,", "아이에스에프피가,", "사라졌어요."], ["답장", "재촉도,", "하지", "마세요.", "\"자요?\"", "\"바빠요?\"", "\"화났어요?\"", "물음표가", "하나", "올", "때마다,", "호감도가,", "뚝뚝", "떨어져요."], ["그럼", "밀당은요?", "제일", "안", "돼요.", "일부러", "답장을", "안", "했더니,", "아이에스에프피는,", "\"아,", "나한테", "관심", "없구나.\"", "하고,", "혼자", "마음을", "접었어요.", "오", "분", "만에요."], ["데이트", "신청은,", "의외로", "잘", "받아", "줘요.", "거절을,", "못", "하거든요.", "그런데", "호감도가", "제일", "많이", "오른", "건,", "\"피곤하면,", "다음에", "볼까요?\"", "했을", "때예요."], ["진짜", "통하는", "건,", "대놓고", "다정한", "거예요.", "손", "시리다고", "했더니,", "핫팩을", "주고,", "지나가듯", "말한", "빵을,", "기억했다가", "사", "오고.", "아이에스에프피는,", "심장이", "멈췄어요."], ["칭찬도,", "하나", "해", "주세요.", "\"오늘", "옷,", "예쁘네요.\"", "아이에스에프피는,", "\"아,", "네.\"", "하고", "말았는데,", "버스에서도,", "침대에서도,", "그", "말만", "생각해요."], ["그렇게", "천천히,", "옆에", "있었더니,", "어느", "날", "아이에스에프피가,", "먼저", "와서", "앉았어요.", "\"저,", "그쪽이,", "침대", "다음으로", "좋아요.\"", "아이에스에프피한테", "침대", "다음이면,", "사람", "중에선,", "일", "등이에요."], ["아이에스에프피", "공략,", "세", "줄", "요약.", "들이대지", "말고,", "재지", "말고,", "대놓고", "다정하게.", "지금", "떠오르는", "아이에스에프피가", "있다면,", "저장해", "두세요!"]];
const MK=[[0.0, 0.9, 1.32, 1.89, 2.1, 2.61, 3.03, 3.97, 4.52, 4.8, 5.57, 6.65, 7.8], [0.13, 0.47, 1.17, 1.38, 2.2, 2.83, 3.43, 4.41, 4.87, 5.04, 5.25, 5.87, 6.57, 7.09], [0.05, 0.47, 1.33, 1.6, 1.81, 2.49, 2.9, 3.18, 3.36, 4.08, 5.12, 5.75, 6.1, 6.3, 7.14, 7.79, 8.03, 8.38, 9.31, 9.52, 9.66], [0.07, 0.42, 0.98, 1.4, 1.6, 1.81, 2.45, 3.01, 3.15, 3.93, 4.41, 5.04, 5.32, 5.53, 5.73, 6.43, 7.23, 7.51, 8.07, 8.35], [0.15, 0.5, 0.85, 1.27, 1.82, 2.17, 2.86, 3.07, 3.42, 3.97, 4.32, 5.01, 5.5, 5.81, 6.23, 6.89, 7.03, 7.73, 8.85, 9.3], [0.2, 0.75, 0.96, 1.2, 1.79, 2.1, 2.35, 3.29, 4.4, 4.96, 5.55, 5.73, 6.72, 7.52, 8.35, 8.49, 8.77], [0.05, 0.53, 1.13, 1.3, 2.2, 2.4, 2.65, 3.69, 3.93, 4.21, 5.18, 5.81, 6.57, 6.85, 7.27, 8.22, 9.3, 9.54, 10.57, 10.85, 11.33, 11.54], [0.12, 0.88, 1.37, 1.51, 1.72, 2.46, 2.88, 3.73, 4.01, 4.82, 5.41, 6.31, 6.59, 7.07, 7.86, 8.47, 8.78]]; // 단어 시각(장면 안, LEAD 전)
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
