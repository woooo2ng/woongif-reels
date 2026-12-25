// ===== #020 온 세상이 ESTJ라면? 2탄 =====
const C_T='#5ccf7a';
const TB={bg:'#d9f5df',fg:'#1f6b35'};
const CAPS={
 0:{n1a:["What if everyone","was ESTJ?"],n1b:["On a package tour,","you get thirty tour guides."],g1:["…What do I do?"]},
 1:{n2:["Weekend soccer has no players.","All twenty-two are the coach."]},
 2:{k1:["So, did you get a job yet?"],j1:["Uncle, did you","book your health checkup?"],n3:["Holiday nagging is","never one-way."]},
 3:{n4:["There is no “whatever” at a restaurant.","The order is done before","the waiter even arrives."]},
 4:{n5:["Confessions come as a proposal.","Five-year roadmap included."],y1:["I'll review it and reply","by tomorrow morning."]},
 5:{n6:["But on moving day,","you never have to ask.","Everyone just shows up.","Done in one hour,","furniture layout included."]},
 6:{n7:["What's the ESTJ in your life like?","Tag your hardworking ESTJ friend!"]},
};
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
const LS=(si,n,k=0)=>LEAD+TM[si].lines[n][0]+k;
const LE=(si,n,k=0)=>LEAD+TM[si].lines[n][0]+TM[si].lines[n][1]+k;
const EV=(si,k)=>TM[si].ev[k];
function talkK(si,n,t){const L=TM[si].lines[n];if(!L)return 0;const e=TM[si].env[n];const i=Math.floor((t-LEAD-L[0])*30);return i>=0&&i<e.length?e[i]:0}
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
