// ===== '사랑에 빠지면' #11 ESTP(love-estp) =====
const C_E='#ffb7a8',C_W='#ff6a4d';
const WB={bg:'#ffe3da',fg:'#b8341c'},MB={bg:'#dcecff',fg:'#2a5ea8'},PB={bg:'#fff1cf',fg:'#8a5a00'};
const CAPS=[["ESTP가 사랑에 빠지면?", "연락 안 되던 사람이,\n1초 만에 답해요.", "친구 톡은,\n사흘째 안 봤어요.", "그런데 그 사람 톡에는,", "\"네!\" \"좋아요!\"\n\"지금 갈까요?\""], ["ESTP는, 친구들 중에\n제일 시끄러워요.", "그런데 그 사람이 오면,\n갑자기, 고장 나요.", "\"오, 오셨습니까.\""], ["ESTP는, 기억을 잘 못해요.", "그런데 그 사람이\n지나가듯 한 말,", "\"저, 붕어빵 좋아해요.\"", "이건, 절대 안 까먹어요.", "\"지나가다, 샀어요.\"", "친구 생일도, 까먹어요."], ["ESTP는, 쓸데없는\n상상을 안 해요.", "친구가,", "\"안 변해.\"", "그런데 그 사람이 물어보면,\n진지하게 고민해요.", "\"…그럼, 붕어빵은\n먹을 수 있어요?\"", "\"내가 바퀴벌레로 변하면,\n어떡할 거야?\" 하면,"], ["그런데 그 사람은,\n헷갈려요.", "잘해 주는데, 눈만 마주치면,\n조용해지거든요.", "그래서 친구한테\n물어봤어요.", "친구가 말했어요.", "그런데, 못 물어봤어요.", "\"ESTP가,\n나 좋아하는 걸까?\"", "\"그냥, 물어봐.\""], ["어느 날 밤, 그 사람이\n톡을 보냈어요.", "\"아직 회사예요.\n오늘, 좀 힘드네요.\"", "그런데 처음으로,\n답장이 안 와요.", "1분, 5분, 10분.", "그때, 누가 뛰어왔어요.", "\"답장보다,\n뛰어오는 게 빨라서요.\"", "말보다 몸이\n먼저 달려온다면,", "그건, 좋아하는 거예요."], ["여러분 주변의 ESTP는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.86, 4.5, 6.82, 8.34], [0.0, 2.91, 5.97], [0.0, 3.86, 6.07, 7.91, 9.72, 2.23], [0.0, 2.53, 6.22, 7.18, 10.03, 3.44], [0.0, 1.97, 5.15, 8.92, 11.2, 6.85, 9.98], [0.0, 2.28, 4.84, 7.07, 9.3, 10.85, 12.93, 15.11], [0.0, 3.25]];
const MW=[["이에스티피가", "사랑에", "빠지면?", "연락", "안", "되던", "사람이,", "일", "초", "만에", "답해요.", "친구", "톡은,", "사흘째", "안", "봤어요.", "그런데", "그", "사람", "톡에는,", "\"네!\"", "\"좋아요!\"", "\"지금", "갈까요?\""], ["이에스티피는,", "친구들", "중에", "제일", "시끄러워요.", "그런데", "그", "사람이", "오면,", "갑자기,", "고장", "나요.", "\"오,", "오셨습니까.\""], ["이에스티피는,", "기억을", "잘", "못해요.", "친구", "생일도,", "까먹어요.", "그런데", "그", "사람이", "지나가듯", "한", "말,", "\"저,", "붕어빵", "좋아해요.\"", "이건,", "절대", "안", "까먹어요.", "\"지나가다,", "샀어요.\""], ["이에스티피는,", "쓸데없는", "상상을", "안", "해요.", "친구가,", "\"내가", "바퀴벌레로", "변하면,", "어떡할", "거야?\"", "하면,", "\"안", "변해.\"", "그런데", "그", "사람이", "물어보면,", "진지하게", "고민해요.", "\"…그럼,", "붕어빵은", "먹을", "수", "있어요?\""], ["그런데", "그", "사람은,", "헷갈려요.", "잘해", "주는데,", "눈만", "마주치면,", "조용해지거든요.", "그래서", "친구한테", "물어봤어요.", "\"이에스티피가,", "나", "좋아하는", "걸까?\"", "친구가", "말했어요.", "\"그냥,", "물어봐.\"", "그런데,", "못", "물어봤어요."], ["어느", "날", "밤,", "그", "사람이", "톡을", "보냈어요.", "\"아직", "회사예요.", "오늘,", "좀", "힘드네요.\"", "그런데", "처음으로,", "답장이", "안", "와요.", "일", "분,", "오", "분,", "십", "분.", "그때,", "누가", "뛰어왔어요.", "\"답장보다,", "뛰어오는", "게", "빨라서요.\"", "말보다", "몸이", "먼저", "달려온다면,", "그건,", "좋아하는", "거예요."], ["여러분", "주변의", "이에스티피는,", "사랑에", "빠지면", "어떤가요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 0.75, 1.2, 1.94, 2.22, 2.36, 2.56, 3.33, 3.54, 3.68, 3.82, 4.62, 4.97, 5.59, 5.94, 6.12, 6.83, 7.32, 7.46, 7.67, 8.39, 8.85, 9.46, 9.72], [0.06, 1.03, 1.45, 1.8, 2.14, 2.92, 3.44, 3.55, 3.9, 4.39, 5.16, 5.5, 5.99, 6.54], [0.07, 1.04, 1.39, 1.53, 2.23, 2.51, 3.13, 3.91, 4.47, 4.61, 5.03, 5.51, 5.65, 6.11, 6.77, 7.26, 7.97, 8.6, 8.95, 9.09, 9.8, 10.53], [0.05, 1.06, 1.51, 1.93, 2.03, 2.63, 3.44, 3.88, 4.37, 4.92, 5.23, 5.76, 6.26, 6.53, 7.23, 7.71, 7.82, 8.13, 8.93, 9.38, 10.06, 10.87, 11.64, 11.85, 11.92], [0.09, 0.58, 0.72, 1.31, 2.12, 2.33, 3.1, 3.37, 4.14, 5.17, 5.66, 6.07, 6.85, 7.9, 8.03, 8.38, 9.01, 9.36, 9.98, 10.54, 11.3, 11.93, 12.07], [0.07, 0.27, 0.52, 0.87, 0.97, 1.39, 1.6, 2.32, 2.6, 3.43, 3.99, 4.17, 4.93, 5.42, 6.12, 6.47, 6.6, 7.21, 7.45, 7.9, 8.11, 8.67, 8.95, 9.46, 9.91, 10.12, 10.94, 11.7, 12.05, 12.19, 13.07, 13.7, 13.98, 14.26, 15.25, 15.77, 16.19], [0.08, 0.43, 0.78, 1.68, 2.03, 2.45, 3.3, 3.83, 4.21]]; // 단어 시각(장면 안, LEAD 전)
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
