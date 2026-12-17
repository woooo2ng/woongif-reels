// ===== 온 세상이 INTP인데 무인도에 떨어진다면? =====
const C_I='#c9a8ff';
let LEAD=0.25,TM={durs:[],lines:[],m:{}};
window.setTiming=(lead,tm)=>{LEAD=lead;TM=tm};
// 자막: INTP 대사는 연보라, 수학자·구조대원 대사는 노랑, 내레이션은 흰색
function caption(si,t,hideAfter){
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  const ls=TM.lines.filter(l=>l.s===si);let txt='',st=0,who='n';
  for(const l of ls){if(t<l.t0-0.05)continue;if(t>l.t1+0.45&&l.who!=='n')continue;if(l.who==='n'&&t>l.t1+0.6&&ls.some(o=>o.t0>l.t0&&o.t0<=t))continue;if(l.who==='n'&&t>l.t1+1.2)continue;const L=l.parts.map(p=>p.length),tot=L.reduce((a,b)=>a+b,0);let acc=l.t0;
    for(let i=0;i<l.parts.length;i++){if(t>=acc-0.05){txt=l.parts[i];st=acc;who=l.who}acc+=(l.t1-l.t0)*L[i]/tot}}
  if(hideAfter!=null&&t>hideAfter)txt='';
  if(el.dataset.x!==txt){el.dataset.x=txt;el.textContent=txt;el.style.color=who==='i'?C_I:who==='o'?'#ffd84d':'#fff'}
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=txt?clamp01((t-st+0.1)/0.1):0;
}
const ln=(si,k)=>TM.lines.find(l=>l.s===si&&l.k===k);
const MK=k=>TM.m[k];
{const st=document.createElement('style');st.textContent=`
.tag{top:250px;white-space:nowrap}
.title1{top:320px;font-size:112px;letter-spacing:-2px}
.title2{top:450px;font-size:170px;letter-spacing:-4px;color:#c9a8ff;white-space:nowrap}
.title3{position:absolute;left:0;right:0;top:660px;text-align:center;font-size:84px;letter-spacing:-2px;white-space:nowrap}
.clock b{color:#7a4fd6}
.fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.end1{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:96px;line-height:1.25;letter-spacing:-2px;white-space:nowrap}
.end2{position:absolute;left:0;right:0;top:820px;text-align:center;font-size:62px}
.tv{position:absolute;left:90px;right:90px;top:300px;height:640px;border-radius:40px;background:#1b1b22;padding:18px;box-sizing:border-box;box-shadow:0 30px 70px rgba(0,0,0,.4)}
.tvs{position:relative;width:100%;height:100%;border-radius:26px;overflow:hidden;background:linear-gradient(#2a3a5a,#1a2238)}
.brk{position:absolute;left:0;right:0;bottom:120px;background:#e2335a;color:#fff;font-weight:900;font-size:44px;padding:14px 30px;white-space:nowrap}
.brk b{background:#fff;color:#e2335a;padding:2px 14px;border-radius:8px;margin-right:16px}
.hl{position:absolute;left:0;right:0;bottom:24px;background:#fff;color:#1b1b22;font-weight:900;font-size:40px;padding:14px 30px;line-height:1.2;white-space:nowrap}
.live{position:absolute;right:26px;top:22px;background:#e2335a;color:#fff;font-weight:900;font-size:30px;padding:4px 16px;border-radius:8px}
.vf{position:absolute;inset:150px 70px 520px 70px;pointer-events:none}
.vf i{position:absolute;width:90px;height:90px;border:10px solid #7dffb0}
.vf .rec{position:absolute;left:0;right:0;top:-70px;text-align:center;color:#7dffb0;font:900 40px 'Inter';letter-spacing:2px;text-shadow:0 2px 6px #000}
.vf .zm{position:absolute;right:20px;bottom:20px;color:#7dffb0;font:900 44px 'Inter';text-shadow:0 2px 6px #000}
.vf .cr{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px;border:6px solid rgba(125,255,176,.8);border-radius:50%}
`;document.head.appendChild(st)}
