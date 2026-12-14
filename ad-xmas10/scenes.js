// ---------- 크리스마스 매칭 홍보 7편: 2,000명 넘게 신청 + 신청 방법 따라 하기 (성비·환불 규칙은 캡션에만) ----------
const EXTRA=document.createElement('style');EXTRA.textContent=`
.counter{top:170px}
.boom{position:absolute;left:0;right:0;top:470px;text-align:center;font-size:132px;letter-spacing:-5px;line-height:1.05}
.boom em{font-style:normal;color:#ffd84d}
.phx{position:absolute;left:50%;top:120px;width:640px;height:1090px;margin-left:-320px;border-radius:74px;background:#1b1b22;padding:18px;box-sizing:border-box;box-shadow:0 30px 70px rgba(30,20,60,.45);transform-origin:50% 0}
.sc{position:relative;width:100%;height:100%;border-radius:58px;overflow:hidden;background:#fff8f0;font-weight:900;color:#1a1a1a}
.sb{position:absolute;left:0;right:0;top:0;height:64px;display:flex;justify-content:space-between;align-items:center;padding:0 44px;font-size:26px;color:#1a1a1a;z-index:5}
.pg{position:absolute;inset:0;padding:84px 30px 30px;box-sizing:border-box;opacity:0}
.tp{position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;background:rgba(255,255,255,.55);border:7px solid #e0474f;box-shadow:0 6px 18px rgba(0,0,0,.25);opacity:0;z-index:9;pointer-events:none}
.h{font-size:40px;letter-spacing:-1px;margin:6px 0 16px}
.lbl2{font-size:30px;color:#6a6488;margin:14px 0 10px}
.cta2{display:flex;align-items:center;justify-content:center;height:96px;border-radius:30px;background:#e0474f;color:#fff;font-size:40px;border:5px solid #1a1a1a;box-shadow:0 8px 0 #1a1a1a}
.cta2.y{background:#ffd84d;color:#1a1a1a}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.ch{height:62px;border-radius:18px;background:#fff;border:4px solid #1a1a1a;display:flex;align-items:center;justify-content:center;font-size:28px;position:relative}
.ch.on{background:#ffd84d}.ch.w.on{background:#ff8fa8;color:#fff}
.ch .hp{position:absolute;right:-10px;top:-18px;font-size:34px;color:#ff4d6d;opacity:0}
.prof .av{width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#9ee6ff,#3f8fd8);border:5px solid #1a1a1a;margin:10px auto 10px}
.prof .nm{text-align:center;font-size:42px}
.prof .st{display:flex;justify-content:space-around;margin:18px 0;font-size:26px;color:#555;text-align:center}.prof .st b{display:block;font-size:36px;color:#1a1a1a}
.prof .bio{font-size:30px;line-height:1.45;font-weight:500;color:#333}
.prof .lk{margin-top:10px;font-size:32px;color:#2f6fd8;font-weight:900}
.prof .gr{margin-top:28px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.prof .gr i{height:180px;border-radius:8px;background:linear-gradient(#cfe3ff,#ffd3de)}
.lt .tt{text-align:center;font-size:44px;margin:30px 0 30px}
.lt .bt{height:110px;border-radius:30px;border:5px solid #1a1a1a;display:flex;align-items:center;justify-content:center;font-size:36px;margin-bottom:22px;background:#fff;box-shadow:0 7px 0 #1a1a1a}
.lt .bt.x{background:#e0474f;color:#fff;font-size:40px}
.hero{height:420px;border-radius:34px;background:linear-gradient(#2b2f6e,#8a6fa8 60%,#ffc2c8);border:5px solid #1a1a1a;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;font-size:54px;line-height:1.2;letter-spacing:-1px;text-shadow:0 3px 0 #1a1a1a}
.hero small{font-size:30px;margin-top:14px;background:#ffd84d;color:#1a1a1a;text-shadow:none;border-radius:999px;padding:4px 20px;border:4px solid #1a1a1a}
.stp{margin:22px 0;display:flex;flex-direction:column;gap:12px;font-size:30px}.stp div{background:#fff;border:4px solid #1a1a1a;border-radius:20px;padding:12px 18px}.stp b{color:#e0474f}
.plan2{border:5px solid #1a1a1a;border-radius:28px;padding:22px 24px;margin-bottom:18px;background:#fff;font-size:38px;box-shadow:0 7px 0 #1a1a1a}
.plan2 small{display:block;font-size:28px;color:#6a6488;margin-top:6px}.plan2.on{background:#fff2b0}.plan2 em{font-style:normal;float:right;color:#b3261e}
.agr{display:flex;align-items:center;justify-content:space-between;background:#fff;border:4px solid #1a1a1a;border-radius:22px;padding:12px 18px;margin-bottom:12px;font-size:32px}
.agr .bx{display:flex;align-items:center;gap:16px}.agr .pm{width:62px;height:62px;border-radius:18px;border:4px solid #1a1a1a;background:#ffd84d;display:flex;align-items:center;justify-content:center;font-size:40px}
.agr .v{min-width:90px;text-align:center;font-size:38px}
.inp{background:#fff;border:4px solid #1a1a1a;border-radius:22px;padding:18px 20px;font-size:32px;min-height:46px;font-weight:500}
.inp .cr{display:inline-block;width:4px;height:36px;background:#e0474f;vertical-align:middle;margin-left:2px}
.acct{background:#fff6cc;border:5px solid #1a1a1a;border-radius:30px;padding:22px 24px;font-size:32px;line-height:1.6}
.acct .r2{display:flex;justify-content:space-between}.acct .r2 i{font-style:normal;color:#7a6a3a}
.timer{margin:20px 0;text-align:center;font-size:72px;color:#e0474f;letter-spacing:2px}
.stamp2{position:absolute;left:50%;top:430px;transform:translate(-50%,0) rotate(-10deg);border:10px solid #1d7a4c;color:#1d7a4c;border-radius:30px;padding:6px 30px;font-size:70px;background:rgba(255,255,255,.9);opacity:0;white-space:nowrap}
.mcard{background:#fff;border:5px solid #1a1a1a;border-radius:34px;padding:26px;box-shadow:0 8px 0 #1a1a1a;text-align:center}
.mcard .tg{display:inline-block;font-size:60px;background:#cfe3ff;border:5px solid #1a1a1a;border-radius:24px;padding:4px 30px;margin:6px 0 12px}
.mcard .ln{font-size:32px;color:#444;font-weight:500;margin:6px 0}
.mcard .sc2{margin-top:14px;font-size:36px;background:#9df2c8;border:4px solid #1a1a1a;border-radius:999px;display:inline-block;padding:4px 24px}
.both{margin-top:18px;text-align:center;font-size:52px;color:#ff4d6d;opacity:0}
.i4 .r i{width:220px!important;white-space:nowrap}
.ig{margin-top:12px;display:flex;align-items:center;justify-content:center;gap:14px;background:#1a1a1a;color:#fff;border-radius:24px;padding:16px;font-size:36px;opacity:0}
`;document.head.appendChild(EXTRA);
// ---------- 크리스마스 매칭 홍보 9편: 2,000명 넘게 + 마감 D-3 + '하나·둘·셋' 3단계 신청 방법 (성비·환불은 캡션에만) ----------
const EXTRA9=document.createElement('style');EXTRA9.textContent=`
.d3{position:absolute;left:50%;top:800px;white-space:nowrap;background:#e0474f;color:#fff;border:10px solid #1a1a1a;border-radius:34px;box-shadow:0 14px 0 #1a1a1a;padding:10px 44px 14px;font-weight:900;font-size:92px;letter-spacing:-2px;opacity:0}
.d3 small{font-size:52px;margin-right:16px;color:#ffd84d}
.sbig{position:absolute;left:0;top:0;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;background:#e0474f;border:12px solid #1a1a1a;box-shadow:0 16px 0 #1a1a1a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;z-index:20;box-sizing:border-box}
.sbig b{font-size:160px;line-height:0.95}
.sbig span{font-size:52px}
.sdots{position:absolute;left:50%;top:40px;transform:translateX(-50%);display:flex;gap:16px;z-index:19}
.sdots i{width:66px;height:22px;border-radius:11px;background:rgba(255,255,255,.35);border:4px solid #1a1a1a}
.sdots i.on{background:#ffd84d}
`;document.head.appendChild(EXTRA9);
const TJ=await (await fetch('timing.json')).json();
const CAPT=TJ.CAPT,MK=TJ.MK;
const CAPS={0:["크리스마스 MBTI 소개팅,","이렇게 닫혀요."],1:["근데 아직,","사흘 남았어요!"],2:["벌써 2,000명 넘게","들어와 있어요."],3:["MBTI랑 나이, 지역 고르고","입금하면 끝.","결과는 18일 저녁 6시!"],4:["문 닫히기 전에,","프로필 링크에서 신청하세요!"]};
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  if(t<LEAD-0.1){el.style.opacity=0;return}
  const ts=CAPT[si];let idx=0;for(let i=0;i<ts.length;i++)if(t>=LEAD+ts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=LEAD+ts[idx];const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const S=[];
function givePhone(p,col=0x2b2b36){const u=p.userData;const ph=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.3,0.035),lamb(col));ph.add(b);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.25),basic(0xbfe3ff));sc.position.z=0.019;ph.add(sc);
  ph.position.set(0,-0.66,0.05);ph.rotation.x=Math.PI/2-0.25;u.arms[1].add(ph);u.phone=ph;return ph}
function phonePose(p,k=1){const u=p.userData;u.arms[1].rotation.x=-1.25*k;u.arms[1].rotation.z=0.25*k;u.arms[0].rotation.x=-1.05*k;u.arms[0].rotation.z=-0.3*k}
function confetti(scene,n,r){const cols=[0xff6b7a,0xffd84d,0x7fd3ff,0x9df2c8,0xc59bff,0xffffff];const ps=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.2),new THREE.MeshBasicMaterial({color:cols[i%6],side:THREE.DoubleSide}));m.visible=false;scene.add(m);
    const a=r()*Math.PI*2,sp=2+r()*4;ps.push({m,vx:Math.cos(a)*sp*0.6,vy:4+r()*5,vz:Math.sin(a)*sp*0.4,sp:(r()-0.5)*12})}
  return (t,x0,y0,z0)=>ps.forEach(p=>{if(t<0){p.m.visible=false;return}p.m.visible=t<2.6;p.m.position.set(x0+p.vx*t,y0+p.vy*t-4.9*t*t*0.55,z0+p.vz*t);p.m.rotation.set(t*p.sp,t*p.sp*0.7,0)})}
function cheer(p,t,k,ph=0){const u=p.userData;stand(p);u.arms[0].rotation.z=-2.5*k;u.arms[1].rotation.z=2.5*k;u.hip.position.y=0.8+Math.abs(Math.sin(t*9+ph))*0.22*k}
// ---------- 폰 공통 ----------
const MBTIS=['ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP','ESTP','ESFP','ENFP','ENTP','ESTJ','ESFJ','ENFJ','ENTJ'];
function phoneUI(pages){
  const w=document.createElement('div');w.className='phx';
  w.innerHTML=`<div class="sc"><div class="sb"><span>9:41</span><span>●●● ▮</span></div>${pages.map((p,i)=>`<div class="pg p${i}">${p}</div>`).join('')}<div class="tp"></div></div>`;
  ui.appendChild(w);const sc=w.querySelector('.sc');const pg=[...w.querySelectorAll('.pg')],tp=w.querySelector('.tp');
  const at=(sel)=>{const e=w.querySelector(sel),r=e.getBoundingClientRect(),q=sc.getBoundingClientRect(),k=w.getBoundingClientRect().width/640;return[(r.left+r.width/2-q.left)/k,(r.top+r.height/2-q.top)/k]};
  return {w,sc,pg,tp,at};
}
function showPage(P,t,times){ // times: 각 페이지 시작 시각
  let cur=0;times.forEach((s,i)=>{if(t>=s)cur=i});
  P.pg.forEach((e,i)=>{const s=times[i];if(i===cur){const k=ease((t-s)/0.22);e.style.opacity=i===0?1:k;e.style.transform=`translateX(${i===0?0:(1-k)*60}px)`}else e.style.opacity=0});
  return cur;
}
function taps(P,t,list){ // list: [시각, [x,y]]
  let hit=null;list.forEach(([s,xy])=>{if(t>=s-0.12&&t<s+0.42)hit=[s,xy]});
  if(!hit){P.tp.style.opacity=0;return}
  const k=(t-hit[0]+0.12)/0.54;P.tp.style.left=hit[1][0]+'px';P.tp.style.top=hit[1][1]+'px';
  P.tp.style.opacity=k<0.75?1:(1-k)*4;P.tp.style.transform=`scale(${t<hit[0]?1.3:0.8+0.5*Math.min(1,(t-hit[0])/0.3)})`;
}
function bg3d(seed){
  bgEl.style.background='linear-gradient(#20244f 0%,#4b3f86 42%,#b37aa8 75%,#ffc2a8 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xc0a6c9,12,48);LIGHT(scene);
  const r=rng(seed);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-8]]});const sf=snowfall(scene,150,r,[14,18]);xtree(scene,0,-8,1.1);
  const ppl=[];[[-1.9,1.2],[1.9,1.0],[-0.9,-0.6],[1.0,-0.9]].forEach(([x,z],i)=>{const p=guy(i%2?'여':'남',seed+i,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.2,1);givePhone(p);scene.add(p);ppl.push(p)});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,120);
  return t=>{sf(t);ppl.forEach((p,i)=>{stand(p);phonePose(p,1);p.userData.head.rotation.x=0.35;p.userData.hip.position.y=0.8+Math.sin(t*2+i)*0.01});
    cam.position.set(Math.sin(t*0.3)*0.4,1.5,6.2-t*0.05);cam.lookAt(0,3.6,-3);renderer.render(scene,cam)};
}
const chips=(cls,on=[])=>`<div class="grid">${MBTIS.map(m=>`<div class="ch ${cls} c${cls}${m}">${m}<span class="hp">♥</span></div>`).join('')}</div>`;
function typed(el,txt,t,t0,dur){const n=Math.max(0,Math.min(txt.length,Math.floor((t-t0)/dur*txt.length)));el.innerHTML=txt.slice(0,n)+(t>t0-0.3&&n<txt.length?'<span class="cr"></span>':'')}
// ---------- 크리스마스 매칭 홍보 10편: 마감 카운트다운 — 문 닫히는 순간 → 되감기 → D-3 (성비·환불은 캡션에만) ----------
const EXTRA10=document.createElement('style');EXTRA10.textContent=`
.clk{position:absolute;left:50%;top:140px;transform:translateX(-50%);white-space:nowrap;background:#1d1b2b;border:8px solid #1a1a1a;border-radius:40px;box-shadow:0 12px 0 #000;padding:14px 46px 18px;text-align:center;font-weight:900;color:#fff}
.clk small{display:block;font-size:40px;color:#ffd84d;letter-spacing:-1px}
.clk b{display:block;font-size:112px;letter-spacing:4px;font-family:'DejaVu Sans Mono',monospace;color:#ff6b7a;line-height:1.05}
.clk.ok b{color:#9df2c8;font-family:${FONT};letter-spacing:-2px;font-size:96px}
.shut{position:absolute;left:50%;top:640px;white-space:nowrap;background:#3a3a46;color:#fff;border:10px solid #1a1a1a;border-radius:34px;box-shadow:0 14px 0 #1a1a1a;padding:10px 48px 14px;font-weight:900;font-size:104px;letter-spacing:-3px;opacity:0}
.vhs{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 3px,rgba(0,0,0,.12) 3px 7px)}
.vhs .rw{position:absolute;left:60px;top:430px;font-size:72px;font-weight:900;color:#fff;text-shadow:4px 0 0 #ff2d55,-4px 0 0 #2de2ff}
.vhs .bar{position:absolute;left:0;right:0;height:60px;background:rgba(255,255,255,.18)}
.lock{position:absolute;inset:0;background:linear-gradient(#232857,#6b5aa0 55%,#f0aac0);color:#fff;text-align:center;padding-top:110px;box-sizing:border-box}
.lock .dt{font-size:36px;opacity:.9}.lock .tm{font-size:170px;letter-spacing:-4px;line-height:1.05}
.nt{margin:60px 24px 0;background:rgba(255,255,255,.92);color:#1a1a1a;border-radius:34px;padding:22px 26px;text-align:left;box-shadow:0 10px 30px rgba(0,0,0,.25);opacity:0}
.nt .ap{font-size:24px;color:#6a6488;display:flex;justify-content:space-between}.nt .ap b{color:#e0474f}
.nt .ms{font-size:31px;margin-top:8px;line-height:1.3}
`;document.head.appendChild(EXTRA10);
const cv=document.getElementById('c');
const MBC=['ISFJ','ENFP','INFJ','ESTP'];
// ---------- 문 무대 ----------
function doorWorld(seed,o={}){
  bgEl.style.background='linear-gradient(#1c2050 0%,#3f3a7e 42%,#a374a6 76%,#ffc2a8 100%)';cv.style.filter='';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a3c9,14,46);LIGHT(scene);
  const r=rng(seed);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(160,160),lamb(0xf3f1fb));g.rotation.x=-Math.PI/2;g.position.y=-0.01;scene.add(g);
  for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(0.3+r()*0.6,0),lamb(0xf7f5ff));m.scale.y=0.35;const s=r()<0.5?-1:1;m.position.set(s*(2.6+r()*3),0,1.2+r()*9);scene.add(m)}
  for(const [x,z] of [[-2.6,3.2],[2.6,3.2],[-2.6,8],[2.6,8]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.06,3.2,6),lamb(0x3a3f4a));p.position.set(x,1.6,z);scene.add(p);
    const l=new THREE.Mesh(new THREE.SphereGeometry(0.18,10,8),basic(0xfff1c4));l.position.set(x,3.25,z);scene.add(l);const gl=glow(GY,2.2);gl.position.set(x,3.25,z);scene.add(gl)}
  // 담장 + 눈
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(8,3.4,0.6),lamb(0xe9cdb4));w.position.set(s*(1.95+4),1.7,0);scene.add(w);
    const cap=new THREE.Mesh(new THREE.BoxGeometry(8.1,0.22,0.75),lamb(0xffffff));cap.position.set(s*5.95,3.5,0);scene.add(cap)}
  // 문틀
  const frm=lamb(0x7a4a3a);
  for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.4,4.3,0.75),frm);p.position.set(s*1.8,2.15,0);scene.add(p)}
  const lin=new THREE.Mesh(new THREE.BoxGeometry(4.2,0.5,0.8),frm);lin.position.set(0,4.35,0);scene.add(lin);
  const sn=new THREE.Mesh(new THREE.BoxGeometry(4.3,0.18,0.9),lamb(0xffffff));sn.position.set(0,4.68,0);scene.add(sn);
  const cols=[0xff6b7a,0xffd84d,0x7fd3ff,0x9df2c8,0xc59bff];for(let i=0;i<13;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.08,8,6),basic(cols[i%5]));b.position.set(-2+i*(4/12),4.08-Math.sin(i/12*Math.PI)*0.12,0.42);scene.add(b)}
  const sign=textSprite('크리스마스 매칭',90,'#ffd84d',0.0062);sign.position.set(0,5.15,0.3);scene.add(sign);
  const hl=glow(GY,7);hl.position.set(0,2,-1.2);hl.material.opacity=0.9;scene.add(hl);
  // 문짝 (안쪽으로 열림)
  const panel=s=>{const pv=new THREE.Group();pv.position.set(s*1.6,0,0);scene.add(pv);
    const m=new THREE.Mesh(new THREE.BoxGeometry(1.6,4.05,0.16),lamb(0xd9545c));m.position.set(-s*0.8,2.03,0);pv.add(m);
    for(const y of[1.1,3.0]){const tr=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.12,0.04),lamb(0xa83a44));tr.position.set(-s*0.8,y,0.1);pv.add(tr)}
    const wr=new THREE.Mesh(new THREE.TorusGeometry(0.33,0.11,8,18),lamb(0x3f8f5e));wr.position.set(-s*0.8,2.4,0.14);pv.add(wr);
    const bw=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.14,0.05),basic(0xff4d6d));bw.position.set(-s*0.8,2.08,0.2);pv.add(bw);
    const kn=new THREE.Mesh(new THREE.SphereGeometry(0.08,10,8),lamb(0xffd84d));kn.position.set(-s*1.42,1.9,0.14);pv.add(kn);
    return pv};
  const L=panel(-1),R=panel(1);
  const setDoor=a=>{L.rotation.y=a;R.rotation.y=-a};
  // 안쪽 광장
  xtree(scene,0,-9,1.2);
  const crowd=[];for(let i=0;i<34;i++){const row=Math.floor(i/7),c=i%7;const x=-3.3+c*1.1+(row%2)*0.5+(r()-0.5)*0.3,z=-2.8-row*1.3;
    const p=guy(i%3?'남':'여',i+11,{scarf:i%2===0});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.2,1);givePhone(p);scene.add(p);crowd.push({p,ph:r()*6})}
  for(let i=0;i<5;i++){const b=makeBuilding(r,5,7+r()*6,4);b.position.set(-10+i*5,b.position.y,-15);scene.add(b)}
  const sf=snowfall(scene,170,r,[14,22]);
  return {scene,setDoor,crowd,sf,r,sign,hl};
}
const OPEN=1.35;
// ---------- 0: 23:59:57 → 문이 코앞에서 쾅, '신청 마감' ----------
function scene0State(w,run,t,TC){ // t: 장면0 시각
  const tB=TC+0.12;
  w.setDoor(t<TC-0.35?OPEN:OPEN*(1-Math.pow(clamp01((t-(TC-0.35))/0.35),2)));
  const u=run.userData;let z;
  if(t<tB){z=7.2+(0.5-7.2)*clamp01(t/tB);walkPose(run,t*17,0.95);run.rotation.x=0;run.position.y=0}
  else{const k=ease((t-tB)/0.28);z=0.5+0.9*k;stand(run);const s=ease((t-tB-0.15)/0.3);u.hip.position.y=0.8-0.42*s;u.legs.forEach(l=>l.rotation.x=-1.45*s);u.arms[0].rotation.z=-0.9*s;u.arms[1].rotation.z=0.9*s;run.rotation.x=-0.12*s}
  run.position.z=z;return z;
}
function makeRunner(scene){const p=guy('남',4,{scarf:true,hat:'beanie',cl:2});p.rotation.y=Math.PI;scene.add(p);const b=makeBubble('앗!',{bg:'#ffffff',fs:80,size:0.004});b.position.y=2.2;p.add(b);scaleBubble(b,0);return {p,b}}
function clockUI(){ui.insertAdjacentHTML('beforeend',`<div class="clk"><small class="cd">12월 17일 (목)</small><b class="ct">23:59:57</b></div>`);return [ui.querySelector('.clk'),ui.querySelector('.cd'),ui.querySelector('.ct')]}
function clock0(el,cd,ct,t,TC){if(t<TC){ct.textContent='23:59:5'+(7+Math.min(2,Math.floor(t/TC*3)));cd.textContent='12월 17일 (목)'}else{ct.textContent='00:00:00';cd.textContent='12월 18일 (금) · 신청 마감'}
  const k=t>=TC?1+0.18*Math.max(0,1-(t-TC)/0.3):1+0.04*Math.max(0,1-((t%(TC/3))/0.15));el.style.transform=`translateX(-50%) scale(${pop(t/0.25)*k})`}
S[0]=()=>{
  const w=doorWorld(1101);const {p:run,b:ah}=makeRunner(w.scene);
  const [ce,cd,ct]=clockUI();ui.insertAdjacentHTML('beforeend','<div class="shut">신청 마감</div>');const sh=ui.querySelector('.shut');
  const TC=LEAD+MK[0].close,tB=TC+0.12;const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  return t=>{
    w.sf(t);w.crowd.forEach(o=>{stand(o.p);phonePose(o.p,1)});
    const z=scene0State(w,run,t,TC);scaleBubble(ah,pop((t-tB)/0.25));
    clock0(ce,cd,ct,t,TC);
    const k=t-TC-0.06;sh.style.opacity=clamp01(k/0.05);sh.style.transform=`translateX(-50%) rotate(-6deg) scale(${k<0?2.4:1+1.3*Math.max(0,1-k/0.15)})`;
    const cz=Math.max(z+3.8,9.0);const sk=t>TC?Math.sin(t*90)*0.07*Math.max(0,1-(t-TC)/0.35):0;
    cam.position.set(0.7+sk,1.9+sk*0.5,cz);cam.lookAt(0,3.4,-3);
    caption(0,t);renderer.render(w.scene,cam);
  };
};
// ---------- 1: 지지직 되감기 → 오늘(12/14) → D-3 ----------
S[1]=()=>{
  const w=doorWorld(1101);const {p:run,b:ah}=makeRunner(w.scene);
  const [ce,cd,ct]=clockUI();
  ui.insertAdjacentHTML('beforeend',`<div class="vhs"><div class="bar"></div><div class="rw">◀◀ 되감기</div></div><div class="d3"><small>신청 마감</small>D-3</div>`);
  const vh=ui.querySelector('.vhs'),bar=ui.querySelector('.bar'),d3=ui.querySelector('.d3');
  const TC0=LEAD+MK[0].close,T0=TJ.D[0],RW=0.85,TD=LEAD+MK[1].d3;
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);const rr2=rng(77);
  return t=>{
    w.sf(T0-t);w.crowd.forEach((o,i)=>{stand(o.p);phonePose(o.p,1)});
    let z;
    if(t<RW){const tau=T0*(1-ease(t/RW));z=scene0State(w,run,tau,TC0);scaleBubble(ah,tau>TC0+0.12?1:0);
      ct.textContent=`${String(Math.floor(rr2()*24)).padStart(2,'0')}:${String(Math.floor(rr2()*60)).padStart(2,'0')}:${String(Math.floor(rr2()*60)).padStart(2,'0')}`;cd.textContent=`12월 ${17-Math.floor(t/RW*3.99)}일`;ce.classList.remove('ok');
      cv.style.filter=`saturate(0.6) hue-rotate(${Math.sin(t*40)*12}deg) contrast(1.15)`;vh.style.opacity=1;bar.style.top=((t*2600)%1920)+'px';vh.style.transform=`translateX(${Math.sin(t*70)*8}px)`}
    else{w.setDoor(OPEN);scaleBubble(ah,0);run.rotation.x=0;run.rotation.y=Math.PI;z=5.4;run.position.z=z;
      const k=t-TD;const jump=k>0?Math.abs(Math.sin(k*9))*0.3*Math.max(0,1-k/1.2):0;stand(run);run.position.y=jump;if(k>0){run.userData.arms[0].rotation.z=-2.5;run.userData.arms[1].rotation.z=2.5}
      ct.textContent='오후 3:40';cd.textContent='오늘 · 12월 14일 (월)';ce.classList.add('ok');cv.style.filter='';vh.style.opacity=0}
    ce.style.transform=`translateX(-50%) scale(${t>=RW?1+0.15*Math.max(0,1-(t-RW)/0.25):1})`;
    const k3=t-TD;d3.style.opacity=clamp01(k3/0.05);d3.style.transform=`translateX(-50%) rotate(4deg) scale(${k3<0?2.4:1+1.3*Math.max(0,1-k3/0.15)})`;
    cam.position.set(0.7,1.9,Math.max(z+3.8,9.0));cam.lookAt(0,3.4,-3);
    caption(1,t);renderer.render(w.scene,cam);
  };
};
// ---------- 2: 열린 문 안으로 쭉 → 안에는 2,000명+ ----------
S[2]=()=>{
  const w=doorWorld(1101);w.setDoor(OPEN);const cf=confetti(w.scene,110,w.r);
  ui.innerHTML=`<div class="counter"><small>크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div><div class="boom out" style="opacity:0;top:560px"><em>2,000명</em><br>넘게 신청!</div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),bm=ui.querySelector('.boom');
  const END=LEAD+MK[2].boom;const cam=new THREE.PerspectiveCamera(52,W/H,0.1,200);
  return t=>{
    w.sf(t+3);
    w.crowd.forEach((o,i)=>{if(t>END){cheer(o.p,t,1,o.ph)}else{stand(o.p);phonePose(o.p,1)}});
    const c=t<END?Math.floor(1999*Math.pow(ease(clamp01((t-0.05)/(END-0.05))),1.3)):0;cn.textContent=t>=END?'2,000+':c.toLocaleString();
    const bump=t>=END?1+0.2*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    bm.style.opacity=clamp01((t-END)/0.08);bm.style.transform=`scale(${pop((t-END)/0.35)}) rotate(-3deg)`;
    cf(t-END,0,3.5,-4);
    const k=ease(t/1.3);cam.position.set(0,1.9+0.7*k,9.0-7.0*k);w.hl.material.opacity=0.9*clamp01((cam.position.z-1.5)/3);cam.lookAt(0,2.6+0.4*k,-8);
    caption(2,t);renderer.render(w.scene,cam);
  };
};
// ---------- 3: MBTI·나이·지역 → 입금 → 신청 완료 → 18일 6시 잠금화면 알림 ----------
S[3]=()=>{
  const draw=bg3d(1121);cv.style.filter='';const RG=['서울','경기','인천','부산','대구','대전','광주','울산'];
  const P=phoneUI([`<div class="h">만나고 싶은 MBTI</div><div class="lbl2">여러 개 골라도 OK</div>${chips('w')}`,
   `<div class="h">원하는 나이</div>
    <div class="agr"><span>나보다 위로</span><span class="bx"><span class="pm">−</span><span class="v v1">1살</span><span class="pm pu">+</span></span></div>
    <div class="agr"><span>나보다 아래로</span><span class="bx"><span class="pm">−</span><span class="v">2살</span><span class="pm">+</span></span></div>
    <div class="h" style="margin-top:30px">사는 지역</div><div class="grid">${RG.map(r=>`<div class="ch r${r}">${r}</div>`).join('')}</div>`,
   `<div class="h" style="text-align:center">입금하면 신청 완료!</div><div class="acct"><div class="r2"><i>은행</i><span>토스뱅크</span></div><div class="r2"><i>계좌</i><span>1000-****-****</span></div><div class="r2"><i>금액</i><span>2,900원</span></div></div>
    <div class="timer">10:00</div><div class="cta2 y paid">입금했어요</div><div class="stamp2">신청 완료 ✔</div>`,
   `<div class="lock"><div class="dt">12월 18일 금요일</div><div class="tm">6:00</div>
     <div class="nt"><div class="ap"><b>웅이프 신청소</b><span>지금</span></div><div class="ms">크리스마스 매칭 결과가 도착했어요 ♥</div></div></div>`]);
  const WS=['ENFP','INFJ'],W2=WS.map(m=>P.w.querySelector('.cw'+m));
  const tw=[0.8,1.05],tA=Math.max(1.2,LEAD+MK[3].age),tR=LEAD+MK[3].reg+0.12,tP=LEAD+MK[3].pay-0.1,tD=LEAD+MK[3].done,tS=LEAD+MK[3].res-0.12;
  const tl=WS.map((m,i)=>[tw[i],P.at('.cw'+m)]);let s1=false,s2=false;
  const v1=P.w.querySelector('.v1'),bs=P.w.querySelector('.r부산'),tm=P.w.querySelector('.timer'),sp=P.w.querySelector('.stamp2'),nt=P.w.querySelector('.nt');
  return t=>{
    phoneIn(P,t);const cur=showPage(P,t,[0,tA-0.12,tP,tS]);
    if(cur>=1&&!s1){s1=true;tl.push([tA+0.12,P.at('.pu')],[tR,P.at('.r부산')])}
    if(cur>=2&&!s2){s2=true;tl.push([tD-0.18,P.at('.paid')])}
    taps(P,t,cur===3?[]:tl);
    W2.forEach((e,i)=>{const on=t>=tw[i];e.classList.toggle('on',on);const h=e.querySelector('.hp');const k=t-tw[i];h.style.opacity=on?clamp01(1-(k-0.5)/0.3):0;h.style.transform=`translateY(${on?-k*40:0}px) scale(${pop(k/0.25)})`});
    v1.textContent=(t>=tA+0.12?2:1)+'살';bs.classList.toggle('on',t>=tR);
    const left=Math.max(0,600-Math.floor(Math.max(0,t-tP)*90));tm.textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
    const k=t-tD;sp.style.opacity=clamp01(k/0.05);sp.style.transform=`translate(-50%,0) rotate(-10deg) scale(${k<0?2.2:1+1.2*Math.max(0,1-k/0.14)})`;
    const kn=t-tS-0.3;nt.style.opacity=clamp01(kn/0.1);nt.style.transform=`translateY(${(1-ease(kn/0.25))*-80}px) scale(${kn>0?1+0.05*Math.max(0,1-(kn-0.25)/0.3):1})`;
    caption(3,t);draw(t);
  };
};
function phoneIn(P,t){const k=ease((t-0.3)/0.3);P.w.style.transform=`translateY(${(1-k)*1100}px)`}
// ---------- 4: 문 앞에서 손짓 + 마감 카드 + 프로필 링크 ----------
S[4]=()=>{
  const w=doorWorld(1101);
  const front=[];[[-1.3,2.4],[-0.45,3.0],[0.45,3.0],[1.3,2.4]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+41,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.25,1);w.scene.add(p);
    const b=mb(MBC[i],{size:0.0034});b.position.y=2.05;p.add(b);front.push({p,b,i})});
  ui.insertAdjacentHTML('beforeend',`<div class="icard i4" style="opacity:0;top:190px"><span class="k">크리스마스 MBTI 소개팅</span>
    <div class="r"><i>신청 마감</i><b>12/17(목) 밤 12시</b></div><div class="r" style="border-bottom:0"><i>결과 공개</i><b>12/18(금) 저녁 6시</b></div></div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`);
  const ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2');const tLK=LEAD+MK[4].link;
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  return t=>{
    w.sf(t+6);w.setDoor(OPEN-0.45*ease(t/TJ.D[4]));
    w.crowd.forEach(o=>cheer(o.p,t,0.6,o.ph));
    front.forEach(o=>{stand(o.p);scaleBubble(o.b,pop((t-0.15-o.i*0.07)/0.3));const u=o.p.userData;u.arms[1].rotation.z=2.3+Math.sin(t*8+o.i)*0.4;u.arms[0].rotation.x=-0.6+Math.sin(t*8+o.i)*0.5});
    ic.style.opacity=clamp01((t-0.1)/0.1);ic.style.transform=`scale(${pop((t-0.1)/0.35)})`;
    e2.style.opacity=clamp01((t-tLK)/0.1);e2.style.transform=`scale(${pop((t-tLK)/0.3)*(1+0.04*Math.sin(Math.max(0,t-tLK-0.5)*6))})`;
    cam.position.set(0,2.2,11.5-t*0.15);cam.lookAt(0,2.6,-2);
    caption(4,t);renderer.render(w.scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
