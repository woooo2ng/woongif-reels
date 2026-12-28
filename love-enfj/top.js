// ===== '사랑에 빠지면' #10 ENFJ(love-enfj) =====
const C_E='#ffb7c9',C_W='#ff8fa8';
const WB={bg:'#ffe0e8',fg:'#b52a50'},MB={bg:'#e9e1ff',fg:'#5a3fa8'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["ENFJ가 사랑에 빠지면?", "안 물어봤는데,\n다 알려 줘요.", "\"저 밥 먹으러 가요!\"", "\"저 밥 먹었어요!\"", "\"저 이제, 커피 마셔요!\""], ["그런데 그 사람은,\n몰라요.", "ENFJ는 원래,\n모두한테 다정하거든요.", "떨리는 마음으로,\n커피를 줬는데,", "\"역시, 다들 챙기시네요.\""], ["그래서, 직진해요.", "\"주말에,\n둘이서 밥 먹어요.\"", "\"아, 회식이요?\"", "\"아니요. 둘이요.\"", "\"아, 다른 분들은\n늦게 오세요?\""], ["퇴근 인사까지 했는데,", "그 사람이,\n야근을 한대요.", "ENFJ는, 가방을\n다시 내려놨어요.", "\"아, 저도,\n일이 남았네요.\"", "남은 일은, 없어요."], ["그런데 ENFJ는,\n자기가 힘든 날엔,", "\"저요? 괜찮아요!\"", "웃으면서 말하니까,\n다들 믿었어요.", "말을 안 해요."], ["그 사람만, 안 믿었어요.", "\"오늘, 힘들었죠?\"", "\"어떻게, 알았어요?\"", "\"톡에, 느낌표가\n없어서요.\"", "모두한테 웃어 주는\nENFJ가,", "힘들다는 말을\n꺼낸다면,", "그건, 좋아하는 거예요."], ["여러분 주변의 ENFJ는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.86, 4.07, 5.31, 6.54], [0.0, 2.33, 5.43, 7.59], [0.0, 1.43, 3.16, 4.47, 5.68], [0.0, 1.5, 3.33, 5.82, 7.8], [0.0, 3.55, 4.91, 2.66], [0.0, 1.84, 3.23, 4.58, 6.42, 8.57, 10.31], [0.0, 3.46]];
const MW=[["이엔에프제이가", "사랑에", "빠지면?", "안", "물어봤는데,", "다", "알려", "줘요.", "\"저", "밥", "먹으러", "가요!\"", "\"저", "밥", "먹었어요!\"", "\"저", "이제,", "커피", "마셔요!\""], ["그런데", "그", "사람은,", "몰라요.", "이엔에프제이는", "원래,", "모두한테", "다정하거든요.", "떨리는", "마음으로,", "커피를", "줬는데,", "\"역시,", "다들", "챙기시네요.\""], ["그래서,", "직진해요.", "\"주말에,", "둘이서", "밥", "먹어요.\"", "\"아,", "회식이요?\"", "\"아니요.", "둘이요.\"", "\"아,", "다른", "분들은", "늦게", "오세요?\""], ["퇴근", "인사까지", "했는데,", "그", "사람이,", "야근을", "한대요.", "이엔에프제이는,", "가방을", "다시", "내려놨어요.", "\"아,", "저도,", "일이", "남았네요.\"", "남은", "일은,", "없어요."], ["그런데", "이엔에프제이는,", "자기가", "힘든", "날엔,", "말을", "안", "해요.", "\"저요?", "괜찮아요!\"", "웃으면서", "말하니까,", "다들", "믿었어요."], ["그", "사람만,", "안", "믿었어요.", "\"오늘,", "힘들었죠?\"", "\"어떻게,", "알았어요?\"", "\"톡에,", "느낌표가", "없어서요.\"", "모두한테", "웃어", "주는", "이엔에프제이가,", "힘들다는", "말을", "꺼낸다면,", "그건,", "좋아하는", "거예요."], ["여러분", "주변의", "이엔에프제이는,", "사랑에", "빠지면", "어떤가요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 0.83, 1.21, 1.93, 2.07, 3.04, 3.18, 3.5, 4.08, 4.26, 4.4, 4.68, 5.37, 5.56, 5.7, 6.58, 6.72, 7.19, 7.42], [0.01, 0.57, 0.71, 1.65, 2.39, 3.19, 3.71, 4.41, 5.47, 5.88, 6.49, 6.86, 7.63, 8.43, 8.7], [0.06, 0.72, 1.49, 2.11, 2.39, 2.53, 3.19, 3.71, 4.54, 5.12, 5.72, 6.38, 6.59, 7.14, 7.35], [0.13, 0.33, 0.75, 1.58, 1.72, 2.27, 2.62, 3.42, 4.32, 4.74, 5.02, 5.86, 6.45, 6.9, 7.07, 7.95, 8.23, 8.64], [0.01, 0.5, 1.54, 2.0, 2.24, 2.66, 2.93, 3.07, 3.59, 4.15, 4.98, 5.47, 6.09, 6.37], [0.07, 0.28, 0.98, 1.12, 1.87, 2.43, 3.27, 3.83, 4.65, 5.21, 5.63, 6.56, 7.05, 7.26, 7.53, 8.73, 9.26, 9.5, 10.47, 10.99, 11.44], [0.04, 0.39, 0.8, 1.78, 2.13, 2.61, 3.5, 3.99, 4.34]]; // 단어 시각(장면 안, LEAD 전)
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
