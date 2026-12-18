// ===== 온 세상이 ESTP인데 외출 금지령이 떨어진다면? =====
const C_E='#ff7a3d';
let LEAD=0.25,TM={durs:[],lines:[],m:{}};
window.setTiming=(lead,tm)=>{LEAD=lead;TM=tm};
// 자막: timing.json 대사 배치를 따름. 주인공 주황, 다른 등장인물 노랑, 장관 하늘색, 내레이션 흰색
const CAPCOL={n:'#fff',h:'#ffb27a',o:'#ffd84d',m:'#9cd3ff'};
function caption(si,t,hideAfter){
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  const ls=TM.lines.filter(l=>l.s===si);let txt='',st=0,who='n';
  for(const l of ls){if(t<l.t0-0.05)continue;if(t>l.t1+0.6&&l.who!=='n')continue;if(l.who==='n'&&t>l.t1+0.6&&ls.some(o=>o.t0>l.t0&&o.t0<=t))continue;
    if(ls.some(o=>o!==l&&o.t0>l.t0&&o.t0-0.05<=t))continue;
    const L=l.parts.map(p=>p.length),tot=L.reduce((a,b)=>a+b,0);let acc=l.t0;
    for(let i=0;i<l.parts.length;i++){if(t>=acc-0.05){txt=l.parts[i];st=acc;who=l.who}acc+=(l.t1-l.t0)*L[i]/tot}}
  if(hideAfter!=null&&t>hideAfter)txt='';
  if(el.dataset.x!==txt){el.dataset.x=txt;el.textContent=txt;el.style.color=CAPCOL[who]||'#fff'}
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=txt?clamp01((t-st+0.1)/0.1):0;
}
const ln=(si,k)=>TM.lines.find(l=>l.s===si&&l.k===k);
const MK=k=>TM.m[k];
// 말하는 동안 입 열기 (env: 50ms 음량)
function talk(p,si,keys,t){const u=p.userData;if(!u.mouth)return;let open=0;
  for(const k of keys){const l=ln(si,k);if(!l||t<l.t0||t>l.t1)continue;const i=Math.floor((t-l.t0)/0.05);const e=l.env[i]||0;open=Math.max(open,clamp01(e*9))}
  u.mouth.visible=open>0.08;u.mouth.scale.set(1,0.5+open*1.3,0.4)}
{const st=document.createElement('style');st.textContent=`
.tag{top:250px;background:#ff7a3d;color:#fff;white-space:nowrap;font-size:44px}
.title1{top:330px;font-size:106px;white-space:nowrap}
.title2{top:460px;font-size:156px;letter-spacing:-4px;color:#ff7a3d}
.title3{position:absolute;left:0;right:0;top:650px;text-align:center;font-size:88px;letter-spacing:-4px;white-space:nowrap}
.clock b{color:#e2335a}
.fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.ticker{position:absolute;left:40px;right:40px;top:1125px;display:flex;align-items:stretch;height:100px;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.ticker .k{background:#e2335a;color:#fff;font-weight:900;font-size:58px;padding:0 30px;display:flex;align-items:center}
.ticker .v{flex:1;background:#fff;color:#1b2238;font-weight:900;font-size:42px;padding:0 26px;display:flex;align-items:center;white-space:nowrap;letter-spacing:-1px}
.live{position:absolute;left:70px;top:900px;background:rgba(20,24,40,.75);color:#fff;font-weight:900;font-size:36px;padding:6px 18px;border-radius:10px}
.live i{display:inline-block;width:18px;height:18px;border-radius:50%;background:#ff3b3b;margin-right:10px;vertical-align:1px}
.half{position:absolute;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.94);color:#333;font-weight:900;font-size:46px;padding:8px 28px;border-radius:999px;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.divl{position:absolute;left:0;right:0;top:954px;height:12px;background:#fff;box-shadow:0 0 18px rgba(0,0,0,.35)}
.floor{position:absolute;right:70px;background:#111;color:#ff9d3d;font-family:monospace;font-weight:900;font-size:70px;padding:4px 24px;border-radius:12px;border:4px solid #444}
.dim{position:absolute;inset:0;background:#141a2e;opacity:0}
.end1{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:118px;line-height:1.25;letter-spacing:-3px}
.end2{position:absolute;left:0;right:0;top:820px;text-align:center;font-size:62px}
.stat{white-space:nowrap;position:absolute;left:50%;transform:translateX(-50%);top:1110px;background:#2b2b3a;color:#fff;font-weight:900;font-size:50px;padding:12px 36px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.stat b{color:#ffd84d}
`;document.head.appendChild(st)}
