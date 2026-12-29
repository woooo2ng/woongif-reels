// ===== '사랑에 빠지면' 13편 ENTJ(love-entj) =====
const C_E='#ffd9cf',C_W='#ff8570';
const WB={bg:'#ffe2dc',fg:'#9a2438'},MB={bg:'#fff1c2',fg:'#8a5a00'},PB={bg:'#dcecff',fg:'#2a5ea8'};
const CAPS=[["ENTJ가 사랑에 빠지면?", "쓸데없는 톡을,\n보내기 시작해요.", "원래는,\n용건만 보내요.", "\"네.\" \"확인.\"\n\"전화로 하죠.\"", "그런데 그 사람한테는,", "용건은, 없어요.", "\"뭐 해요?\""], ["ENTJ는, 약속 잡기가\n어려워요.", "친구가\n\"언제 봐?\" 하면,", "그런데 그 사람이,\n\"토요일에 시간 돼요?\" 하면,", "\"마침, 비었어요.\"", "사실, 토요일에 할 일이,\n열 개나 있었어요.", "그걸 금요일에\n밤새워서,", "\"다음 달\n셋째 주 어때?\"", "미리 다 해 버린\n거예요."], ["같이 밥을 먹으면,\n질문을 해요.", "\"5년 뒤엔,\n뭐 하고 싶으세요?\"", "그 사람은, 갑자기\n자세를 고쳐 앉아요.", "면접이, 아니에요.", "ENTJ는, 좋아하면,", "그 사람의 미래까지\n궁금해져요."], ["누가 힘들다고 하면,\n해결책부터 말해요.", "\"원인이 세 가지네.\"", "그런데 그 사람이,", "해결책이,\n목까지 올라와요.", "꾹, 참아요.", "\"…힘들었겠다.\"", "\"오늘, 너무\n힘들었어요.\" 하면,"], ["ENTJ는, 할 말은\n다 하는 사람이에요.", "사장님한테도 말해요.", "그런데 그 사람\n앞에서는,", "\"저, 좋…\"", "\"…은 저녁 되세요.\"", "\"그건, 아닌 것\n같습니다.\""], ["ENTJ는,\n쉬는 걸 못해요.", "쉬는 날에도,\n할 일이 있어요.", "그런데 그 사람이\n말했어요.", "한 시간이 지나도,\n시계를 안 봐요.", "\"바쁘신데,\n이러고 있어도 돼요?\"", "\"저한텐 지금이,\n제일 안 아까워요.\"", "시간을 제일\n아까워하는 사람이,", "그건, 좋아하는 거예요.", "\"우리, 그냥\n앉아 있을까요?\"", "아무것도 안 하고\n옆에 있어 준다면,"], ["여러분 주변의 ENTJ는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.82, 4.01, 5.9, 7.83, 10.15, 9.4], [0.0, 2.52, 5.93, 8.76, 10.15, 13.0, 4.51, 14.9], [0.0, 2.04, 3.89, 6.38, 8.13, 9.84], [0.0, 2.6, 3.97, 7.58, 9.48, 10.73, 5.14], [0.0, 2.7, 5.66, 7.36, 9.01, 3.97], [0.0, 2.11, 3.95, 7.4, 9.6, 11.69, 13.92, 17.97, 5.5, 15.95], [0.0, 3.43]];
const MW=[["이엔티제이가", "사랑에", "빠지면?", "쓸데없는", "톡을,", "보내기", "시작해요.", "원래는,", "용건만", "보내요.", "\"네.\"", "\"확인.\"", "\"전화로", "하죠.\"", "그런데", "그", "사람한테는,", "\"뭐", "해요?\"", "용건은,", "없어요."], ["이엔티제이는,", "약속", "잡기가", "어려워요.", "친구가", "\"언제", "봐?\"", "하면,", "\"다음", "달", "셋째", "주", "어때?\"", "그런데", "그", "사람이,", "\"토요일에", "시간", "돼요?\"", "하면,", "\"마침,", "비었어요.\"", "사실,", "토요일에", "할", "일이,", "열", "개나", "있었어요.", "그걸", "금요일에", "밤새워서,", "미리", "다", "해", "버린", "거예요."], ["같이", "밥을", "먹으면,", "질문을", "해요.", "\"오", "년", "뒤엔,", "뭐", "하고", "싶으세요?\"", "그", "사람은,", "갑자기", "자세를", "고쳐", "앉아요.", "면접이,", "아니에요.", "이엔티제이는,", "좋아하면,", "그", "사람의", "미래까지", "궁금해져요."], ["누가", "힘들다고", "하면,", "해결책부터", "말해요.", "\"원인이", "세", "가지네.\"", "그런데", "그", "사람이,", "\"오늘,", "너무", "힘들었어요.\"", "하면,", "해결책이,", "목까지", "올라와요.", "꾹,", "참아요.", "\"…힘들었겠다.\""], ["이엔티제이는,", "할", "말은", "다", "하는", "사람이에요.", "사장님한테도", "말해요.", "\"그건,", "아닌", "것", "같습니다.\"", "그런데", "그", "사람", "앞에서는,", "\"저,", "좋…\"", "\"…은", "저녁", "되세요.\""], ["이엔티제이는,", "쉬는", "걸", "못해요.", "쉬는", "날에도,", "할", "일이", "있어요.", "그런데", "그", "사람이", "말했어요.", "\"우리,", "그냥", "앉아", "있을까요?\"", "한", "시간이", "지나도,", "시계를", "안", "봐요.", "\"바쁘신데,", "이러고", "있어도", "돼요?\"", "\"저한텐", "지금이,", "제일", "안", "아까워요.\"", "시간을", "제일", "아까워하는", "사람이,", "아무것도", "안", "하고", "옆에", "있어", "준다면,", "그건,", "좋아하는", "거예요."], ["여러분", "주변의", "이엔티제이는,", "사랑에", "빠지면", "어떤가요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 0.76, 1.21, 2.0, 2.55, 2.94, 3.21, 4.1, 4.9, 5.29, 5.98, 6.49, 6.99, 7.29, 7.92, 8.41, 8.55, 9.4, 9.57, 10.32, 11.09], [0.07, 1.07, 1.42, 1.77, 2.58, 3.32, 3.63, 4.04, 4.51, 4.81, 5.05, 5.26, 5.37, 5.96, 6.24, 6.38, 7.05, 7.53, 7.7, 8.26, 8.83, 9.42, 10.26, 10.88, 11.3, 11.44, 11.86, 12.07, 12.27, 13.13, 13.58, 14.14, 14.9, 15.18, 15.36, 15.46, 15.67], [0.08, 0.36, 0.64, 1.2, 1.54, 2.08, 2.25, 2.5, 2.88, 3.05, 3.23, 3.96, 4.1, 4.76, 5.14, 5.56, 5.87, 6.49, 7.39, 8.24, 9.14, 9.84, 9.98, 10.4, 11.02], [0.14, 0.35, 0.84, 1.4, 2.02, 2.65, 3.1, 3.24, 4.05, 4.33, 4.43, 5.14, 5.72, 6.0, 7.07, 7.72, 8.52, 8.83, 9.69, 9.9, 10.81], [0.09, 1.0, 1.13, 1.55, 1.8, 1.97, 2.82, 3.51, 3.97, 4.59, 4.83, 4.94, 5.75, 6.17, 6.31, 6.55, 7.47, 8.23, 9.1, 9.46, 9.7], [0.09, 1.0, 1.27, 1.41, 2.3, 2.57, 3.06, 3.2, 3.41, 4.04, 4.46, 4.6, 4.87, 5.5, 6.1, 6.55, 6.72, 7.5, 7.74, 8.06, 8.54, 8.89, 9.1, 9.7, 10.53, 10.74, 11.09, 11.79, 12.51, 12.86, 13.13, 13.27, 14.14, 14.49, 14.83, 15.39, 15.95, 16.43, 16.57, 16.78, 17.06, 17.27, 18.12, 18.64, 19.03], [0.08, 0.47, 0.81, 1.79, 2.13, 2.62, 3.51, 4.0, 4.34]]; // 단어 시각(장면 안, LEAD 전)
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
