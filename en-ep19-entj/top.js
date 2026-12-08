// ===== #019 온 세상이 ENTJ라면? =====
const C_T='#ff6b5a';
const TB={bg:'#ffe1dc',fg:'#a3271a'};
const CAPS={
 0:{n1:["온 세상이 ENTJ라면?"],f1:["어제 팀장님이 있잖아…"],CH:["그래서 결론이 뭐야?"],n2:["수다가 4초 만에 끝나요.","덕분에 카페 회전율이 900%예요."]},
 1:{n3a:["다들 맛있는 걸 먹으면,","사업부터 생각해요."],j3:["사장님, 이거 프랜차이즈 하시죠."],n3b:["한 달 뒤,","붕어빵은 300호점이 됐어요."]},
 2:{n4a:["눈이 마주치면,","다들 이렇게 물어요."],W:["왜요?"],n4b:["싸우자는 거 아니에요.","진짜 궁금해서 묻는 거예요."]},
 3:{n5a:["칭찬도 이렇게 해요."],k2:["맛있네요.","근데 소금만 조금 줄이면 완벽하겠어요."],n5b:["이 세상에선 이게 최고의 칭찬이에요.","그래서 김치찌개가 벌써","47번째 업데이트예요."]},
 4:{n6:["썸도 오래 안 타요.","사흘째 되는 날, 다들 이걸 물어봐요."],e3:["우리 무슨 사이야?"]},
 5:{n7:["명절 윷놀이에 봐주기는 없어요.","진 사람이 \"한 판 더\"를 외쳐서,","할머니랑 손주가 14판째 설욕전 중이에요."]},
 6:{n8:["다들 휴가를 가도, 10분을 못 쉬어요.","한 명이 노트북을 여는 순간,","해변이 공유오피스가 돼요."]},
 7:{f2:["나 요즘 너무 힘들어…"],e4:["그래서 결론이…"],n9:["대신 내 사람 일이면,","결론보다 끝까지 들어 주는 게 먼저예요.","그리고 다음 날 아침,","해결책을 들고 찾아와요."],e5:["그래서 결론은,","넌 잘될 거야."]},
};
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
const LS=(si,n,k=0)=>LEAD+TM[si].lines[n][0]+k;
const LE=(si,n,k=0)=>LEAD+TM[si].lines[n][0]+TM[si].lines[n][1]+k;
const EV=(si,k)=>TM[si].ev[k];
function caption(si,t){
  const C=CAPS[si];if(!C)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  const names=Object.keys(TM[si].lines);let txt=null,st=0;
  for(const n of Object.keys(C)){
    const a=LS(si,n),b=LE(si,n);const ni=names.indexOf(n);const nx=names[ni+1];
    const until=nx?Math.min(b+0.45,LS(si,nx)-0.05):b+1.5;
    if(t>=a-0.05&&t<until){const parts=C[n];const L=parts.map(p=>p.length),tot=L.reduce((x,y)=>x+y,0);
      let acc=a;for(let i=0;i<parts.length;i++){if(t>=acc-0.05){txt=parts[i];st=acc}acc+=(b-a)*L[i]/tot}}
  }
  if(txt===null){el.style.opacity=0;return}
  if(el.textContent!==txt)el.textContent=txt;
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
{const st=document.createElement('style');st.textContent=`
.card{position:absolute;left:120px;right:120px;top:330px;background:#fff;border-radius:34px;box-shadow:0 24px 60px rgba(0,0,0,.3);overflow:hidden;transform-origin:50% 0}
.card .ch{height:96px;background:#e5533f;color:#fff;font-size:44px;font-weight:900;display:flex;align-items:center;justify-content:space-between;padding:0 34px}
.card .ch small{font-size:30px;opacity:.9}
.card .rw{display:flex;align-items:center;gap:22px;height:94px;border-bottom:2px solid #f4ecea;padding:0 34px;font-size:42px;font-weight:700;color:#333;transform-origin:0 50%}
.card .rw b{width:52px;font-size:46px;color:#e5533f;flex:none;text-align:center}
.card .rw .r{margin-left:auto;font-size:34px;color:#e5533f;font-weight:900}
.flash{position:absolute;inset:0;background:#fff;opacity:0}
.big{position:absolute;left:0;right:0;text-align:center;font-weight:900}
.end3{position:absolute;left:0;right:0;top:1500px;text-align:center;font-size:46px}
`;document.head.appendChild(st)}
function el(html){const d=document.createElement('div');d.innerHTML=html;const n=d.firstElementChild;ui.appendChild(n);return n}
function popEl(e,t,t0,base='',out=null){const o=out==null?1:1-ease((t-out)/0.2);e.style.transform=`${base}scale(${pop((t-t0)/0.3)*(0.9+0.1*o)})`;e.style.opacity=clamp01((t-t0)/0.08)*o}
const onTop=b=>{b.material.depthTest=false;b.renderOrder=10;return b};
const bT=(txt,o={})=>onTop(makeBubble(txt,{...TB,fs:o.fs||64,size:o.size||0.0042}));
const bW=(txt,o={})=>onTop(makeBubble(txt,{bg:o.bg||'#ffffff',fg:o.fg||'#2b2b3a',fs:o.fs||64,size:o.size||0.0042}));
const bub=(b,t,a,z)=>scaleBubble(b,pop((t-a)/0.22)*(z==null?1:1-ease((t-z)/0.18)));
