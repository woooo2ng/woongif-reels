// ===== #004 ESTP — 日本語版 =====
const RED='#ff5c3a';
const CAPS={
 0:["もし世界中が、\nESTPだったら？"],
 1:["まず、休日は\n誰も家にいない。","みんな、\n遊びに出かけてる。"],
 2:["飛行機に乗ってから、\n旅行の計画を立てる。","行き先は、\n着いてから決める。"],
 3:["コーヒーを賭けた\nじゃんけんでも、","全員、人生をかけて\n勝負する。"],
 4:["誰もオブラートに\n包まない。","似合わなかったら、\n「似合わない」と言う。","それでも、\n誰も怒らない。"],
 5:["口ゲンカはない。","もめたら、リングで\n1ラウンドだけ戦う。","終わったら、握手。","あとくされ、ゼロ。"],
 6:["好きな人ができても、\n駆け引きはなし。","好きなら、\nそのまま伝える。"],
 7:["極めつけは、","「出てこいよ！」の\nひと言で、","どんな雨の日も\nぱっと晴れる世界。"],
};
let CAPT={};
const CAPW={};
// 영어판 대사 길이(장면 타이밍을 맞춘 기준). 자막 시작이 없는 이벤트만 vt()로 비율 환산
const VOICE_EN=[2.508,3.709,4.676,5.407,6.191,6.426,4.206,6.269,5.251];
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice,capt)=>{LEAD=lead;VOICE=voice;if(capt)CAPT=capt};
function capStarts(si){
  const parts=CAPS[si]||[];const v=VOICE[si]||3;
  if(CAPT[si]&&CAPT[si].length>=parts.length)return CAPT[si].slice(0,parts.length).map(x=>LEAD+x);
  const L=CAPW[si]||parts.map(p=>p.length);const tot=L.reduce((a,b)=>a+b,0);const s=[];let acc=LEAD;for(const l of L){s.push(acc);acc+=v*l/tot}return s;
}
const cs=(si,i)=>{const s=capStarts(si);return s[i]!=null?s[i]:(CAPT[si]&&CAPT[si][i]!=null?LEAD+CAPT[si][i]:LEAD)};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  const starts=capStarts(si);
  let idx=0;for(let i=0;i<parts.length;i++)if(t>=starts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=starts[idx];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const vt=(si,x)=>LEAD+x*((VOICE[si]||VOICE_EN[si])/VOICE_EN[si]);
