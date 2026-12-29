// ===== '사랑에 빠지면' 14편 ESFP(love-esfp) =====
const C_E='#d2f7f2',C_W='#3fe0d0';
const WB={bg:'#cdf6f0',fg:'#0a6660'},MB={bg:'#fff1c2',fg:'#8a5a00'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["ESFP가 사랑에 빠지면?", "그 사람만 빼고,", "부장님한테도,", "그런데 그 사람\n앞에서는,", "\"…안녕하세요.\"", "끝이에요.", "전부한테 장난쳐요.", "택배 기사님한테도."], ["그 사람이\n근처에 있으면,", "별로 안 웃긴\n얘기에도,", "사실, 신경은\n딴 데 가 있어요.", "그 사람이 보는지만,\n보고 있어요.", "옆 사람이랑,\n더 크게 놀아요.", "\"아 진짜요? 대박!\""], ["퇴근할 때,\n그 사람이 물어봐요.", "\"어느 쪽으로\n가세요?\"", "\"어? 저도,\n그쪽이에요!\"", "집은, 반대쪽이에요."], ["ESFP는, 노는 게\n제일 좋아요.", "집에도,\n제일 늦게 가요.", "그런데 그 사람이,", "\"저요?\n아무것도 안 해요!\"", "\"지금 뭐 해요?\" 하면,"], ["그런데 그 사람은,\n헷갈려요.", "맨날 옆에 있는데,", "나한테만,\n장난을 안 치니까요."], ["회식이 끝나고,\n둘만 남았어요.", "그 사람이 물어봐요.", "\"저한테는,\n왜 장난 안 치세요?\"", "제일 시끄럽던 ESFP가,\n조용해져요.", "\"…떨려서요.\"", "모두를 웃기는 사람이,", "그건, 좋아하는 거예요.", "내 앞에서만\n조용해진다면,"], ["여러분 주변의 ESFP는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.9, 4.56, 6.82, 8.83, 9.75, 3.16, 5.65], [0.0, 3.5, 6.81, 9.04, 1.56, 4.98], [0.0, 2.0, 3.22, 5.17], [0.0, 2.69, 4.5, 7.18, 5.66], [0.0, 2.1, 3.49], [0.0, 2.12, 3.31, 5.55, 8.78, 9.98, 13.2, 11.49], [0.0, 3.58]];
const MW=[["이에스에프피가", "사랑에", "빠지면?", "그", "사람만", "빼고,", "전부한테", "장난쳐요.", "부장님한테도,", "택배", "기사님한테도.", "그런데", "그", "사람", "앞에서는,", "\"…안녕하세요.\"", "끝이에요."], ["그", "사람이", "근처에", "있으면,", "옆", "사람이랑,", "더", "크게", "놀아요.", "별로", "안", "웃긴", "얘기에도,", "\"아", "진짜요?", "대박!\"", "사실,", "신경은", "딴", "데", "가", "있어요.", "그", "사람이", "보는지만,", "보고", "있어요."], ["퇴근할", "때,", "그", "사람이", "물어봐요.", "\"어느", "쪽으로", "가세요?\"", "\"어?", "저도,", "그쪽이에요!\"", "집은,", "반대쪽이에요."], ["이에스에프피는,", "노는", "게", "제일", "좋아요.", "집에도,", "제일", "늦게", "가요.", "그런데", "그", "사람이,", "\"지금", "뭐", "해요?\"", "하면,", "\"저요?", "아무것도", "안", "해요!\""], ["그런데", "그", "사람은,", "헷갈려요.", "맨날", "옆에", "있는데,", "나한테만,", "장난을", "안", "치니까요."], ["회식이", "끝나고,", "둘만", "남았어요.", "그", "사람이", "물어봐요.", "\"저한테는,", "왜", "장난", "안", "치세요?\"", "제일", "시끄럽던", "이에스에프피가,", "조용해져요.", "\"…떨려서요.\"", "모두를", "웃기는", "사람이,", "내", "앞에서만", "조용해진다면,", "그건,", "좋아하는", "거예요."], ["여러분", "주변의", "이에스에프피는,", "사랑에", "빠지면", "어떤가요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 0.96, 1.28, 1.98, 2.12, 2.53, 3.16, 3.72, 4.61, 5.65, 5.89, 6.84, 7.39, 7.5, 7.74, 8.83, 9.92], [0.07, 0.2, 0.55, 0.93, 1.56, 1.73, 2.36, 2.64, 2.85, 3.59, 3.87, 4.0, 4.21, 4.98, 5.26, 6.02, 6.97, 7.66, 8.08, 8.22, 8.29, 8.43, 9.1, 9.24, 9.59, 10.35, 10.56], [0.12, 0.53, 0.81, 0.95, 1.27, 2.03, 2.35, 2.56, 3.27, 3.75, 4.17, 5.38, 5.87], [0.07, 1.12, 1.5, 1.67, 2.02, 2.83, 3.38, 3.77, 4.01, 4.58, 4.89, 5.0, 5.66, 5.97, 6.11, 6.6, 7.27, 7.83, 8.25, 8.39], [0.09, 0.4, 0.51, 1.17, 2.24, 2.52, 2.8, 3.49, 4.19, 4.53, 4.74], [0.12, 0.5, 1.09, 1.37, 2.18, 2.29, 2.6, 3.39, 4.33, 4.53, 4.74, 4.95, 5.68, 6.1, 6.58, 7.63, 8.83, 10.1, 10.55, 10.93, 11.49, 11.66, 12.11, 13.28, 13.9, 14.32], [0.09, 0.44, 0.86, 1.83, 2.18, 2.67, 3.73, 4.19, 4.47]]; // 단어 시각(장면 안, LEAD 전)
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
