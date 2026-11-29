// ===== #003 ISTP — 日本語版 =====
const ORANGE='#ffa53a';
const CAPS={
 0:["もし世界中が、\nISTPだったら？"],
 1:["誰もLINEを返さない。","3日後、返ってきた返事は\n全部「りょ」。"],
 2:["タイプが\nピンポイントすぎて、","恋愛率は過去最低。"],
 3:["でも一度ハマると、","とことんいく。"],
 4:["悩み相談は、\n3秒で終わる。"],
 5:["なぐさめの代わりに、\n焼肉。"],
 6:["パーティーでは、\n黙って座ってて…","気づいたら、\n一人ずつ消えてる。"],
 7:["号泣映画でも、\n泣く人ゼロ。","聞こえるのは、\nポップコーンの音だけ。"],
 8:["人気の店は、\n全部おひとり様席。","一緒に来た友達も、\nバラバラに座る。"],
 9:["「具合悪い…」って送ると、\n返事は「りょ」。","でも30分後、","ドアの前に\nおかゆが置いてある。"],
};
let CAPT={};
const CAPW={};
// English voice lengths the scene timings were tuned to; vt() scales to the Japanese lengths
const VOICE_EN=[2.508,5.642,4.519,3.239,2.508,2.586,6.034,4.911,5.329,6.426,4.911];
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice,capt)=>{LEAD=lead;VOICE=voice;if(capt)CAPT=capt};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  const v=VOICE[si]||3;let starts;
  if(CAPT[si])starts=CAPT[si].map(x=>LEAD+x);
  else{const L=CAPW[si]||parts.map(p=>p.length);const tot=L.reduce((a,b)=>a+b,0);starts=[];let acc=LEAD;for(const l of L){starts.push(acc);acc+=v*l/tot}}
  let idx=0;for(let i=0;i<parts.length;i++)if(t>=starts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=starts[idx];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const vt=(si,x)=>LEAD+x*((VOICE[si]||VOICE_EN[si])/VOICE_EN[si]);
