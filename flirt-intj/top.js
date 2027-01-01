// ===== '사랑에 빠지면' '꼬시는 법' 시리즈 9편 INTJ(flirt-intj) =====
const C_E='#ffb7c9',C_W='#8fa0ff';
const WB={bg:'#dfe8ff',fg:'#2c468c'},MB={bg:'#ffe3ec',fg:'#a5315f'},PB={bg:'#ffffff',fg:'#4a5270'};
const CAPS=[["INTJ 꼬시는 법.", "첫 번째 INTJ가 친절해도\n설레지 마세요.", "\"와 정말요?\n대단하시네요.\"", "아직은 사회생활\n하는 중이에요."], ["힌트도\n주지 마세요.", "\"손이 너무\n시려요…\"", "\"장갑을 사세요.\"", "링크까지\n보내 줬어요.", "최저가로요."], ["대신 귀엽다고\n해 보세요.", "\"귀여우시네요.\"", "\"전혀요.\"", "표정은\n그대로예요.", "그런데 집에 가서\n밤새 생각해요."], ["퀴즈 프로그램도\n같이 보세요.", "\"심장이 세 개인\n동물은?\"", "\"문어요.\"", "이때를\n놓치지 마세요.", "\"천재예요?\"", "\"상식이죠.\"", "어깨가 천장까지\n올라갔어요."], ["그래도 철벽이\n안 무너지면", "고양이를\n부르세요.", "\"아이고 누가\n이렇게 귀여워?\"", "방금\n누가 말했죠?", "\"저 아닌데요.\""], ["궁금하면 갑자기\n불러 보세요.", "\"지금 나올래요?\"", "INTJ는 계획에 없는\n약속을 제일 싫어해요.", "\"14분 뒤\n도착이요.\"", "나왔다면\n끝난 거예요."], ["이제\n그냥 물어보세요.", "\"혹시\n저 좋아해요?\"", "\"네.\"", "…네?", "\"왜 말 안 했어요?\"", "\"안 물어보셨잖아요.\""], ["INTJ 공략\n세 줄 요약.", "귀엽다고 하기.", "천재라고 하기.", "그냥 물어보기.", "지금 떠오르는\nINTJ가 있다면", "저장해 두세요!"]];
const CAPT=[[0, 1.81, 5.39, 8.17], [0, 1.51, 3.23, 4.63, 6.14], [0, 2.02, 3.4, 4.46, 5.98], [0, 1.98, 3.69, 4.67, 6.22, 7.3, 8.68], [0, 1.79, 3.61, 5.93, 7.97], [0, 2.1, 3.43, 6.87, 9.05], [0, 1.75, 3.56, 4.39, 5.31, 6.63], [0, 2.45, 3.69, 4.94, 6.27, 8.21]];
const MW=[["아이엔티제이", "꼬시는", "법.", "첫", "번째", "아이엔티제이가", "친절해도", "설레지", "마세요.", "\"와", "정말요?", "대단하시네요.\"", "아직은", "사회생활", "하는", "중이에요."], ["힌트도", "주지", "마세요.", "\"손이", "너무", "시려요…\"", "\"장갑을", "사세요.\"", "링크까지", "보내", "줬어요.", "최저가로요."], ["대신", "귀엽다고", "해", "보세요.", "\"귀여우시네요.\"", "\"전혀요.\"", "표정은", "그대로예요.", "그런데", "집에", "가서", "밤새", "생각해요."], ["퀴즈", "프로그램도", "같이", "보세요.", "\"심장이", "세", "개인", "동물은?\"", "\"문어요.\"", "이때를", "놓치지", "마세요.", "\"천재예요?\"", "\"상식이죠.\"", "어깨가", "천장까지", "올라갔어요."], ["그래도", "철벽이", "안", "무너지면", "고양이를", "부르세요.", "\"아이고", "누가", "이렇게", "귀여워?\"", "방금", "누가", "말했죠?", "\"저", "아닌데요.\""], ["궁금하면", "갑자기", "불러", "보세요.", "\"지금", "나올래요?\"", "아이엔티제이는", "계획에", "없는", "약속을", "제일", "싫어해요.", "\"십사", "분", "뒤", "도착이요.\"", "나왔다면", "끝난", "거예요."], ["이제", "그냥", "물어보세요.", "\"혹시", "저", "좋아해요?\"", "\"네.\"", "…네?", "\"왜", "말", "안", "했어요?\"", "\"안", "물어보셨잖아요.\""], ["아이엔티제이", "공략", "세", "줄", "요약.", "귀엽다고", "하기.", "천재라고", "하기.", "그냥", "물어보기.", "지금", "떠오르는", "아이엔티제이가", "있다면", "저장해", "두세요!"]];
const MK=[[0.0, 0.73, 1.14, 1.81, 2.26, 2.51, 3.48, 4.28, 4.6, 5.39, 5.84, 6.75, 8.17, 8.73, 9.15, 9.43], [0.09, 0.51, 0.72, 1.51, 1.86, 2.14, 3.23, 3.69, 4.63, 5.12, 5.33, 6.14], [0.07, 0.63, 1.08, 1.19, 2.02, 3.4, 4.46, 4.87, 5.98, 6.6, 6.81, 7.23, 7.51], [0.11, 0.49, 0.94, 1.15, 1.98, 2.53, 2.67, 2.95, 3.69, 4.67, 5.16, 5.44, 6.22, 7.3, 8.68, 9.17, 9.62], [0.15, 0.57, 0.95, 1.06, 1.79, 2.2, 3.61, 4.24, 4.45, 4.8, 5.93, 6.41, 6.62, 7.97, 8.14], [0.12, 0.78, 1.09, 1.3, 2.1, 2.41, 3.43, 4.41, 4.76, 4.97, 5.52, 5.87, 6.87, 7.25, 7.36, 7.46, 9.05, 9.75, 9.99], [0.05, 0.47, 0.71, 1.75, 2.38, 2.8, 3.56, 4.39, 5.31, 5.47, 5.61, 5.78, 6.63, 6.81], [0.08, 0.78, 1.27, 1.47, 1.68, 2.45, 2.93, 3.69, 4.32, 4.94, 5.33, 6.27, 6.54, 7.0, 7.68, 8.21, 8.56]]; // 단어 시각(장면 안, LEAD 전)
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
