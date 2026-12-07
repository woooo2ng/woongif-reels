// ===== 심해 롱폼 런타임 =====
const TM=await (await fetch('timing.json')).json();
const TMK={};TM.forEach(sc=>TMK[sc.key]=sc);
function sentSplit(t){const out=[];let cur='';const a=[...t];for(let i=0;i<a.length;i++){const ch=a[i];cur+=ch;if('.?!'.includes(ch)&&!'.?!'.includes(a[i+1]||'')&&!/[0-9]/.test(a[i+1]||'')&&cur.trim().length>3){out.push(cur.trim());cur=''}}if(cur.trim())out.push(cur.trim());
  const r=[];const cut=s=>{if(s.length>30&&s.includes(', ')){let best=-1,bd=1e9;let i=s.indexOf(', ');while(i>0){const dd=Math.abs(i-s.length/2);if(dd<bd){bd=dd;best=i}i=s.indexOf(', ',i+1)}cut(s.slice(0,best+1));cut(s.slice(best+2));return}if(s.length>34){let best=-1,bd=1e9;let i=s.indexOf(' ');while(i>0){const dd=Math.abs(i-s.length/2);if(dd<bd){bd=dd;best=i}i=s.indexOf(' ',i+1)}r.push(s.slice(0,best));r.push(s.slice(best+1));return}r.push(s)};out.forEach(cut);
  const m=[];for(const s of r){if(m.length&&s.length<8&&(m[m.length-1].length+s.length)<30)m[m.length-1]+=' '+s;else m.push(s)}return m}
const CAPL={};
TM.forEach(sc=>{const L=[];for(const [nm,[st,d]] of Object.entries(sc.lines)){const parts=sentSplit(TXT[nm]);const tot=parts.reduce((a,p)=>a+p.length,0);let acc=st;parts.forEach(p=>{L.push([acc,p]);acc+=d*p.length/tot});L.push([st+d+0.3,null])}CAPL[sc.key]=L});
function caption(si,t){if(window.noCap)return;const L=CAPL[si];if(!L||!L.length)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap nar';ui.appendChild(el)}
  let idx=-1;for(let i=0;i<L.length;i++)if(t>=L[i][0]-0.05)idx=i;
  if(idx<0||!L[idx][1]){el.style.opacity=0;return}
  const [st,txt]=L[idx];if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=txt}
  const k=pop((t-st+0.05)/0.16);el.style.transform=`translateX(-50%) scale(${0.9+0.1*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const DUR=si=>TMK[si].dur;
const AT=si=>{const v=Object.values(TMK[si].lines)[0];return v?v[0]:0};
const AEND=si=>{const v=Object.values(TMK[si].lines)[0];return v?v[0]+v[1]:DUR(si)};
const P=(si,t)=>clamp01(t/DUR(si)); // 장면 진행도
const S={};
renderer.setClearColor(0x000000,0);
// 장면 공용: 3D 장면 + 카메라 + HUD 깊이 보간
function shot(si,o,build){
  const scene=seaScene(o.d0,o);const c=cam(o.fov??40);const r=rng(o.seed??(si.charCodeAt(0)*100+si.length));
  const upd=build(scene,c,r);
  return t=>{const p=P(si,t);const d=lerp(o.d0,o.d1??o.d0,o.dease?ease(p):p);if(o.d1!=null&&o.d1!==o.d0)setDepth(scene,d);
    if(!o.noHud)hud(d);upd(t,p,d);caption(si,t);renderer.render(scene,c)};
}
function chip(html,o={}){const d=div('lbl',html);d.style.left='50%';d.style.top=(o.top??46)+'px';d.style.transform='translateX(-50%)';if(o.bg)d.style.background=o.bg;if(o.fs)d.style.fontSize=o.fs+'px';return d}
function popIn(el,t,t0,dur=0.3,base=''){const k=pop((t-t0)/dur);el.style.opacity=clamp01((t-t0)/0.12);el.style.transform=base+` scale(${Math.max(0.001,k)})`}
function fadeEl(el,t,t0,dur=0.4){el.style.opacity=clamp01((t-t0)/dur)}
function card(cls,html,css=''){const d=div(cls,html);d.style.cssText+=css;return d}
