// ===== '사랑에 빠지면' '고장 나는' 시리즈 1편 ENFP(broken-enfp) =====
const C_E='#ffb7c9',C_W='#ff8fc8';
const WB={bg:'#ffe0f0',fg:'#b0306e'},MB={bg:'#e2f2ff',fg:'#1f4f78'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["좋아하는 사람 앞에서만\n고장 나는 ENFP.", "처음 본 사람과도\n3초면 친해져요.", "그런데 그 사람한테는,", "\"안녕하세요\" 하려다,", "\"안녕히 계세요\" 하고,", "진짜 갔어요."], ["단톡방에선\n1분에 톡 40개.", "그 사람한테는\n인사 한 줄에, 2시간.", "그렇게 보낸 게,", "\"안녕하새요\"예요."], ["노래방에선\n마이크를 안 놓는데,", "그 사람이 들어오니까,", "리모컨에 대고 불렀어요.", "끝까지요."], ["그 사람이 물었어요.", "\"저랑 있으면,\n불편하세요?\"", "\"아니요.\n잘 보이고 싶어서요.\"", "그 사람 얼굴이\n빨개지더니,", "\"안녕히 계세요\" 하고,", "갔어요."], ["여러분 주변의 ENFP는,\n누구 앞에서 고장 나나요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 2.96, 5.46, 7.09, 8.81, 10.29], [0.0, 2.51, 5.23, 6.23], [0.0, 2.03, 3.37, 4.95], [0.0, 1.26, 3.49, 5.67, 7.69, 9.12], [0.0, 3.36]];
const MW=[["좋아하는", "사람", "앞에서만", "고장", "나는", "이엔에프피.", "처음", "본", "사람과도", "삼", "초면", "친해져요.", "그런데", "그", "사람한테는,", "\"안녕하세요\"", "하려다,", "\"안녕히", "계세요\"", "하고,", "진짜", "갔어요."], ["단톡방에선", "일", "분에", "톡", "마흔", "개.", "그", "사람한테는", "인사", "한", "줄에,", "두", "시간.", "그렇게", "보낸", "게,", "\"안녕하새요\"예요."], ["노래방에선", "마이크를", "안", "놓는데,", "그", "사람이", "들어오니까,", "리모컨에", "대고", "불렀어요.", "끝까지요."], ["그", "사람이", "물었어요.", "\"저랑", "있으면,", "불편하세요?\"", "\"아니요.", "잘", "보이고", "싶어서요.\"", "그", "사람", "얼굴이", "빨개지더니,", "\"안녕히", "계세요\"", "하고,", "갔어요."], ["여러분", "주변의", "이엔에프피는,", "누구", "앞에서", "고장", "나나요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 0.56, 0.77, 1.25, 1.53, 1.95, 3.07, 3.35, 3.46, 4.12, 4.4, 4.67, 5.47, 5.96, 6.1, 7.11, 7.94, 8.83, 9.14, 9.77, 10.29, 10.53], [0.12, 0.88, 1.09, 1.47, 1.72, 2.07, 2.53, 2.67, 3.47, 3.71, 3.92, 4.34, 4.48, 5.3, 5.64, 5.85, 6.23], [0.1, 0.73, 1.14, 1.28, 2.11, 2.21, 2.53, 3.51, 3.93, 4.13, 5.09], [0.03, 0.17, 0.52, 1.31, 1.63, 2.29, 3.55, 4.18, 4.35, 4.6, 5.74, 5.84, 6.09, 6.47, 7.73, 8.04, 8.67, 9.12], [0.04, 0.39, 0.87, 1.85, 2.06, 2.47, 2.68, 3.49, 3.94, 4.29]]; // 단어 시각(장면 안, LEAD 전)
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
