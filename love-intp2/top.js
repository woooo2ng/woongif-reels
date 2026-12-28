// ===== '사랑에 빠지면' #8 INTP 새 버전(love-intp2) =====
const C_E='#ffb7c9',C_W='#c9a8ff';
const WB={bg:'#ece2ff',fg:'#53379a'},MB={bg:'#fff1c9',fg:'#8a5a10'},PB={bg:'#ffe3ea',fg:'#a8304e'};
const CAPS=[["INTP가 사랑에 빠지면?", "본인만, 몰라요.", "\"왜 자꾸,\n저 사람 생각이 나지?\"", "그래서, 검색을 해요.", "그 사람 말고, 자기를요."], ["영상을 보니까,\n전부 자기 얘기예요.", "열 개 중에,\n열 개가 맞아요.", "INTP는, 결론을 내려요.", "\"우연이네.\""], ["INTP는, 남의 일을\n잘 기억 못 해요.", "옆자리 동료 생일은,\n3년째 까먹어요.", "그런데 그 사람이\n지난달에 먹은 점심은,", "전부 기억나요."], ["좋아하면 보통,\n눈을 피하잖아요.", "INTP는,\n몰래 계속 쳐다봐요.", "그러다 눈이 마주치면,\n고장 나요."], ["그러다 어느 날, 깨달아요.", "\"아. 나, 좋아하네.\"", "보통은, 설레죠.", "INTP는,\n세상이 무너져요.", "\"큰일 났다.", "이제 엄청,\n피곤해지겠다.\""], ["INTP는, 네 컷 사진을\n이해 못 해요.", "\"폰으로 찍으면,\n공짜잖아요.\"", "그런 INTP가, 토끼\n머리띠를 쓰고 있어요.", "그 사람이 물었어요.", "\"네. 이해는, 안 돼요.\"", "\"한 번 더, 찍을까요?\"", "INTP가 이해 안 되는 걸,\n같이 하고 있다면,", "그건, 좋아하는 거예요.", "\"이런 거,\n이해 안 된다면서요?\""], ["여러분 주변의 INTP는,\n사랑에 빠지면 어떤가요?", "댓글에 태그해 주세요!"]];
const CAPT=[[0.0, 1.79, 3.68, 5.77, 7.28], [0.0, 2.4, 4.33, 6.28], [0.0, 2.67, 5.03, 7.48], [0.0, 2.54, 4.93], [0.0, 1.58, 3.77, 5.18, 7.29, 8.38], [0.0, 2.6, 4.55, 7.17, 10.25, 12.15, 13.5, 16.32, 8.41], [0.0, 3.37]];
const MW=[["'아이엔티피'가", "사랑에", "빠지면?", "본인만,", "몰라요.", "\"왜", "자꾸,", "저", "사람", "생각이", "나지?\"", "그래서,", "검색을", "해요.", "그", "사람", "말고,", "자기를요."], ["영상을", "보니까,", "전부", "자기", "얘기예요.", "열", "개", "중에,", "열", "개가", "맞아요.", "'아이엔티피'는,", "결론을", "내려요.", "\"우연이네.\""], ["'아이엔티피'는,", "남의", "일을", "잘", "기억", "못", "해요.", "옆자리", "동료", "생일은,", "삼", "년째", "까먹어요.", "그런데", "그", "사람이", "지난달에", "먹은", "점심은,", "전부", "기억나요."], ["좋아하면", "보통,", "눈을", "피하잖아요.", "'아이엔티피'는,", "몰래", "계속", "쳐다봐요.", "그러다", "눈이", "마주치면,", "고장", "나요."], ["그러다", "어느", "날,", "깨달아요.", "\"아.", "나,", "좋아하네.\"", "보통은,", "설레죠.", "'아이엔티피'는,", "세상이", "무너져요.", "\"큰일", "났다.", "이제", "엄청,", "피곤해지겠다.\""], ["'아이엔티피'는,", "네", "컷", "사진을", "이해", "못", "해요.", "\"폰으로", "찍으면,", "공짜잖아요.\"", "그런", "'아이엔티피'가,", "토끼", "머리띠를", "쓰고", "있어요.", "그", "사람이", "물었어요.", "\"이런", "거,", "이해", "안", "된다면서요?\"", "\"네.", "이해는,", "안", "돼요.\"", "\"한", "번", "더,", "찍을까요?\"", "'아이엔티피'가", "이해", "안", "되는", "걸,", "같이", "하고", "있다면,", "그건,", "좋아하는", "거예요."], ["여러분", "주변의", "'아이엔티피'는,", "사랑에", "빠지면", "어떤가요?", "댓글에", "태그해", "주세요!"]];
const MK=[[0.0, 0.72, 1.24, 1.92, 2.96, 3.68, 3.89, 4.59, 4.72, 4.93, 5.21, 5.79, 6.49, 6.83, 7.33, 7.47, 7.68, 8.3], [0.13, 0.4, 1.1, 1.38, 1.66, 2.51, 2.72, 2.86, 3.35, 3.56, 3.77, 4.37, 5.35, 5.7, 6.34], [0.01, 1.06, 1.27, 1.54, 1.75, 2.07, 2.2, 2.83, 3.18, 3.46, 3.95, 4.09, 4.37, 5.12, 5.6, 5.74, 6.16, 6.58, 6.86, 7.48, 7.83], [0.12, 0.85, 1.44, 1.72, 2.59, 3.63, 4.02, 4.26, 5.01, 5.29, 5.5, 6.19, 6.47], [0.04, 0.39, 0.6, 0.94, 1.6, 2.43, 3.06, 3.87, 4.56, 5.23, 6.2, 6.62, 7.37, 7.72, 8.38, 8.66, 9.07], [0.02, 1.0, 1.2, 1.34, 1.76, 1.97, 2.18, 2.72, 3.07, 3.56, 4.62, 4.88, 5.73, 6.01, 6.47, 6.64, 7.23, 7.33, 7.68, 8.41, 8.72, 9.07, 9.28, 9.45, 10.34, 10.9, 11.52, 11.73, 12.22, 12.39, 12.53, 12.88, 13.56, 14.29, 14.57, 14.81, 14.98, 15.19, 15.47, 15.68, 16.46, 16.98, 17.37], [0.08, 0.43, 0.78, 1.68, 2.03, 2.52, 3.44, 4.0, 4.35]]; // 단어 시각(장면 안, LEAD 전)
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
