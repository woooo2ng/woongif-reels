// ===== #001 ISFP — 日本語版 =====
const MINT='#9df2c8';
const CAPS={
 0:["もし世界中が、\nISFPだったら？"],
 1:["まず、朝は\n誰も外に出てこない。","出勤は、みんな\nベッドの中から“心だけ”。"],
 2:["会議では、みんな\n意見があるのに、","誰も先に言わない。","結論はいつも\n「なんでもいいよ」。"],
 3:["お昼ごはんより、\n空の写真が先。","夕焼けになると、\n街全体が止まる。"],
 4:["約束を決める時は\nテンション高いのに、","当日の朝になると、\nみんな急に静かになる。"],
 5:["誰かが「…次にする？」\nって言うと、","全員、1秒で賛成。"],
 6:["そのかわり、\nケンカは起きない。","揉める前にお互い謝って、\nそのまま帰るから。"],
 7:["ちょっとのんびりで\n静かだけど、","みんな自分の部屋で、\n幸せな世界。"],
};
let CAPT={};
const CAPW={};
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
const vt=(si,x)=>LEAD+x;
// caption part start (seconds, scene-local)
const cs=(si,i)=>{if(CAPT[si])return LEAD+CAPT[si][i];const parts=CAPS[si];const v=VOICE[si]||3;const L=parts.map(p=>p.length);const tot=L.reduce((a,b)=>a+b,0);let acc=LEAD;for(let k=0;k<i;k++)acc+=v*L[k]/tot;return acc};
