// ===== '사랑에 빠지면' 12편 ISTJ(love-istj) =====
const C_E='#cfe4ff',C_W='#9cc9ff';
const WB={bg:'#dcecff',fg:'#2a5ea8'},MB={bg:'#ffe3da',fg:'#c0432c'},PB={bg:'#fff1cf',fg:'#8a5a00'};
const CAPS=[["ISTJ가 사랑에 빠지면?", "톡 하나 보내는 데,\n30분이 걸려요.", "\"내일 회의, 몇 시예요?\"", "사실, 알고 있어요.", "그냥, 말 걸고 싶었어요."], ["답장이 오면,\n질문만 해요.", "\"점심 드셨어요?\"", "관심 없는 게 아니에요.", "뭐라고 받아쳐야 할지,\n모르는 거예요.", "\"뭐 드셨어요?\"", "\"맛있었어요?\""], ["원래는, 남한테\n관심이 없어요.", "옆자리 동료가\n염색을 해도, 몰라요.", "그런데 그 사람은,\n앞머리만 잘라도 알아요.", "하루 종일 고민하다가,\n겨우 말해요.", "\"머리… 자르셨네요.\""], ["갑자기 부르는 것도,\n정말 싫어해요.", "친구가\n\"지금 나올래?\" 하면,", "그 사람이\n\"지금 나올래요?\" 하면,", "씻었는데,\n또 씻어요.", "\"나 벌써 씻었어.\""], ["ISTJ는, 티를 다\n냈다고 생각해요.", "먼저 톡하고,\n머리도 알아보고,", "그런데 그 사람은,\n친구한테 이렇게 말해요.", "\"그분, 나한테\n관심 없는 것 같아.\"", "밤에 나가기까지\n했으니까요."], ["그러다 그 사람이,\n톡을 올려 봤어요.", "\"잘 들어가셨어요?\"", "어제도, 그제도,", "말은 서툴러도,\n하루도 안 빠지고 챙긴다면,", "그건, 좋아하는 거예요.", "바쁜 날에도,\n매일 와 있었어요."], ["여러분 주변의 ISTJ는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.92, 4.33, 5.86, 7.71], [0.0, 1.9, 4.7, 6.31, 2.98, 3.83], [0.0, 2.2, 4.65, 7.2, 9.87], [0.0, 2.51, 5.65, 7.97, 4.48], [0.0, 2.7, 6.4, 8.66, 4.89], [0.0, 2.05, 3.2, 6.65, 9.52, 4.76], [0.0, 3.56]];
const MW=[["아이에스티제이가", "사랑에", "빠지면?", "톡", "하나", "보내는", "데,", "삼십", "분이", "걸려요.", "\"내일", "회의,", "몇", "시예요?\"", "사실,", "알고", "있어요.", "그냥,", "말", "걸고", "싶었어요."], ["답장이", "오면,", "질문만", "해요.", "\"점심", "드셨어요?\"", "\"뭐", "드셨어요?\"", "\"맛있었어요?\"", "관심", "없는", "게", "아니에요.", "뭐라고", "받아쳐야", "할지,", "모르는", "거예요."], ["원래는,", "남한테", "관심이", "없어요.", "옆자리", "동료가", "염색을", "해도,", "몰라요.", "그런데", "그", "사람은,", "앞머리만", "잘라도", "알아요.", "하루", "종일", "고민하다가,", "겨우", "말해요.", "\"머리…", "자르셨네요.\""], ["갑자기", "부르는", "것도,", "정말", "싫어해요.", "친구가", "\"지금", "나올래?\"", "하면,", "\"나", "벌써", "씻었어.\"", "그", "사람이", "\"지금", "나올래요?\"", "하면,", "씻었는데,", "또", "씻어요."], ["아이에스티제이는,", "티를", "다", "냈다고", "생각해요.", "먼저", "톡하고,", "머리도", "알아보고,", "밤에", "나가기까지", "했으니까요.", "그런데", "그", "사람은,", "친구한테", "이렇게", "말해요.", "\"그분,", "나한테", "관심", "없는", "것", "같아.\""], ["그러다", "그", "사람이,", "톡을", "올려", "봤어요.", "\"잘", "들어가셨어요?\"", "어제도,", "그제도,", "바쁜", "날에도,", "매일", "와", "있었어요.", "말은", "서툴러도,", "하루도", "안", "빠지고", "챙긴다면,", "그건,", "좋아하는", "거예요."], ["여러분", "주변의", "아이에스티제이는,", "사랑에", "빠지면", "어떤가요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 0.96, 1.34, 2.01, 2.15, 2.36, 2.7, 3.22, 3.5, 3.71, 4.39, 4.73, 5.12, 5.26, 5.99, 6.79, 6.96, 7.74, 8.44, 8.61, 8.81], [0.12, 0.47, 1.02, 1.44, 1.93, 2.24, 2.98, 3.12, 3.83, 4.84, 5.12, 5.3, 5.4, 6.43, 6.77, 7.19, 7.82, 8.13], [0.06, 0.82, 1.17, 1.55, 2.32, 2.67, 3.16, 3.5, 3.99, 4.69, 5.04, 5.18, 5.91, 6.36, 6.64, 7.28, 7.7, 8.04, 8.91, 9.16, 9.98, 10.74], [0.14, 0.56, 0.84, 1.4, 1.88, 2.6, 3.28, 3.51, 4.13, 4.48, 4.69, 4.9, 5.7, 5.83, 6.43, 6.74, 7.37, 8.11, 8.87, 9.01], [0.05, 1.16, 1.51, 1.74, 2.07, 2.8, 3.19, 3.85, 4.2, 4.89, 5.1, 5.66, 6.44, 6.72, 6.86, 7.42, 7.83, 8.11, 8.73, 9.42, 9.84, 10.05, 10.29, 10.4], [0.03, 0.38, 0.52, 1.07, 1.28, 1.53, 2.11, 2.32, 3.3, 4.0, 4.76, 4.97, 5.6, 5.87, 5.94, 6.79, 7.07, 7.9, 8.18, 8.39, 8.67, 9.66, 10.11, 10.46], [0.04, 0.39, 0.8, 1.85, 2.2, 2.68, 3.67, 4.09, 4.43]]; // 단어 시각(장면 안, LEAD 전)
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
