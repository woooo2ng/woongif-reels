// ---------- INTP 무인도편 공용 ----------
function title(){
  ui.insertAdjacentHTML('beforeend',`<div class="tag">INTP × Island</div><div class="title1 out">What if everyone</div><div class="title2 out">was INTP…</div><div class="title3 out">stranded on an island?</div>`);
  const el=['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s));
  return (t,hide)=>{const o=hide?0:1;el[0].style.transform=`translateX(-50%) scale(${pop(t/0.3)})`;el[0].style.opacity=o;
    el.slice(1).forEach((e,i)=>{const t0=0.1+i*0.25;e.style.transform=`scale(${pop((t-t0)/0.35)})`;e.style.opacity=clamp01((t-t0)/0.1)*o})};
}
// INTP 6명: 0 연희(긴 머리, 패닉→궁금) · 1 안경(Lon, 계산) · 2 보라 후드(JunHo) · 3 부스스 머리(KKC, 불 붙인 사람) · 4 단발+안경(스노클) · 5 베이지(게 굴)
const CAST=[
  {shirt:0xb9a7d9,pants:0x4a4a5a,hair:0x3a2a22,long:true},
  {shirt:0x7d8ba3,pants:0x33384a,hair:0x1d1d24,glasses:true},
  {shirt:0x9b86c9,pants:0x3d3a46,hair:0x2a2220,hood:true},
  {shirt:0xa3b8a0,pants:0x55506a,hair:0x4a3426,messy:true},
  {shirt:0x8fa9c9,pants:0x4a4a5a,hair:0x1d1d24,bob:true,glasses:true},
  {shirt:0xc9b8a3,pants:0x3d3a36,hair:0x2a2220},
];
function intp(i){const o=CAST[i];const p=makeHero({shirt:o.shirt,pants:o.pants,hair:o.hair,long:o.long||o.bob});const u=p.userData;const h=u.head;
  if(o.bob){h.children.forEach(c=>{if(c.geometry&&c.geometry.parameters&&c.geometry.parameters.radius===0.2){c.scale.set(1.45,1.0,0.75);c.position.set(0,0.12,-0.12)}})}
  if(o.glasses){const gm=basic(0x2b2b33);for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(0.058,0.011,6,18),gm);r.position.set(s*0.09,0.25,0.252);h.add(r)}
    const br=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.012,0.01),gm);br.position.set(0,0.26,0.255);h.add(br)}
  if(o.hood){const hd=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.08,10,20),lamb(o.shirt));hd.rotation.x=Math.PI/2;hd.scale.set(1.1,0.9,1);hd.position.set(0,0.66,-0.08);u.hip.add(hd)}
  if(o.messy){for(let k=0;k<7;k++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.07+(k%3)*0.015,16,12),smooth(o.hair));const a=k/7*Math.PI*2;s.position.set(Math.cos(a)*0.16,0.44+Math.sin(k*2.1)*0.03,Math.sin(a)*0.13-0.04);h.add(s)}}
  // 입: 일자(기본) · 슬픈 입 · 동그란 입
  const fl=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.01),basic(0x5a2a2a));fl.position.set(0,0.14,0.246);h.add(fl);u.flat=fl;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.009,6,16,Math.PI),basic(0x5a2a2a));fr.position.set(0,0.12,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  u.dark=[];for(const s of[-1,1]){const d=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.022,0.01),basic(0xb39ac9));d.position.set(s*0.09,0.205,0.244);h.add(d);u.dark.push(d)}
  u.tears=[];for(const s of[-1,1]){const d=new THREE.Mesh(new THREE.SphereGeometry(0.024,10,8),basic(0x7fd0ff));d.visible=false;h.add(d);u.tears.push({d,s})}
  u.sweat=new THREE.Mesh(new THREE.SphereGeometry(0.035,10,8),basic(0x8fd8ff));u.sweat.scale.set(0.8,1.3,0.6);u.sweat.position.set(0.2,0.36,0.16);u.sweat.visible=false;h.add(u.sweat);
  u.idx=i;return p}
function face(p,m){const u=p.userData;u.smile.visible=m==='smile';u.mouth.visible=m==='open'||m==='o';u.frown.visible=m==='sad';u.flat.visible=m==='flat';
  if(m==='open')u.mouth.scale.set(1,1.25,0.4);if(m==='o')u.mouth.scale.set(0.7,0.8,0.4)}
function cry(p,t,on,ph=0){const u=p.userData;u.tears.forEach((q,i)=>{const lt=((t*1.6+ph+i*0.5)%1);q.d.visible=on;q.d.position.set(q.s*0.1,0.2-lt*0.18,0.25);q.d.scale.setScalar(on?1-lt*0.4:0)})}
function resetP(p){standPose(p);const u=p.userData;p.rotation.set(0,p.rotation.y,0);u.hip.rotation.set(0,0,0);u.head.rotation.set(0,0,0);u.hip.position.x=0;u.arms.forEach(a=>{a.rotation.set(0,0,0)});u.legs.forEach(l=>l.rotation.set(0,0,0));if(u.eyes)eyesK(p,0.62);if(u.tears)u.tears.forEach(q=>q.d.visible=false);if(u.sweat)u.sweat.visible=false;if(u.flat)face(p,'flat')}
function squat(p){const u=p.userData;u.hip.position.y=0.42;u.legs.forEach(l=>l.rotation.x=-1.9);u.hip.rotation.x=0.35;u.arms.forEach(a=>a.rotation.x=-0.9)}
const speak=(si,t,pre)=>TM.lines.some(l=>l.s===si&&(Array.isArray(pre)?pre.some(p=>l.k.startsWith(p)):l.k.startsWith(pre))&&t>l.t0+0.03&&t<l.t1-0.05);
function lip(p,t,on,ph=0){if(!on)return;const u=p.userData;const k=Math.abs(Math.sin(t*16+ph))*0.75+Math.abs(Math.sin(t*7.3+ph*2))*0.25;
  if(k>0.3){u.mouth.visible=true;u.mouth.scale.set(1,0.5+1.1*k,0.4);if(u.flat)u.flat.visible=false;if(u.frown)u.frown.visible=false;u.smile.visible=false}
  else{u.mouth.visible=false;if(u.flat)u.flat.visible=true;u.smile.visible=false}}
function chipSet(el,html){if(el.dataset.h!==html){el.dataset.h=html;el.innerHTML=html}}
function rain(scene,n,r){const g=new THREE.Group();scene.add(g);const m=new THREE.MeshBasicMaterial({color:0xcfd8e6,transparent:true,opacity:0.55});const a=[];
  for(let i=0;i<n;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.5,0.02),m);s.rotation.z=0.25;g.add(s);a.push({s,x:(r()-0.5)*24,z:-6+r()*14,ph:r()})}
  return {g,upd(t,k){g.visible=k>0.02;m.opacity=0.55*k;a.forEach(q=>{const y=9-((t*9+q.ph*9)%10);q.s.position.set(q.x-y*0.25,y,q.z)})}}}
function bubI(p,text,o={}){return bub(p,text,{x:o.x||0,y:o.y??2.15,bg:o.bg||'#efe6ff',fg:o.fg||'#4a2f86',fs:o.fs||66,size:o.size||0.0026})}
// 모래에 쓴 수식(투명 캔버스). seed마다 다른 배치
const FORM=['E=mc²','F=μN','Q=mcΔT','a²+b²=c²','PV=nRT','ΔS≥0','e^iπ+1=0','∑1/n²=π²/6','1/f=1/a+1/b','v=√2gh','∇·E=ρ/ε₀','dy/dx=ky','x=?','P(fire)=?','∫sin x dx','λ=h/p','f(t)=Ae^-kt','Ω','n!','log₂x','T=2π√L/g','ε','θ≈37°'];
function formulaTex(seed,w,h,n,col){const r=rng(seed);return canvasTex(w,h,(x)=>{x.clearRect(0,0,w,h);x.strokeStyle=col||'rgba(140,105,60,0.85)';x.fillStyle=col||'rgba(140,105,60,0.85)';x.lineCap='round';
  for(let i=0;i<n;i++){const px=40+r()*(w-80),py=40+r()*(h-80);x.save();x.translate(px,py);x.rotate((r()-0.5)*0.5);
    const k=r();if(k<0.68){x.font=`900 ${Math.round(50+r()*60)}px "Noto Sans CJK KR"`;x.fillText(pick(r,FORM),-80,0)}
    else if(k<0.8){x.lineWidth=7;x.beginPath();x.arc(0,0,40+r()*50,0,Math.PI*2);x.stroke();x.beginPath();x.moveTo(0,0);x.lineTo(60,-30);x.stroke()}
    else if(k<0.9){x.lineWidth=7;x.beginPath();x.moveTo(-60,50);x.lineTo(70,50);x.lineTo(-60,-60);x.closePath();x.stroke()}
    else{x.lineWidth=7;x.beginPath();x.moveTo(-70,60);x.lineTo(-70,-70);x.moveTo(-70,60);x.lineTo(90,60);x.stroke();x.beginPath();for(let j=0;j<=20;j++){const xx=-70+j*8,yy=60-Math.pow(j/20,2)*120;j?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke()}
    x.restore()}})}
function decal(tex,w,h){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;return m}
// 배
function ship(){const g=new THREE.Group();const wood=lamb(0x9a7652),dk=lamb(0x7a5a3c),lt=lamb(0xb08a60);
  const hull=new THREE.Mesh(new THREE.BoxGeometry(8,1.2,4),dk);hull.position.y=-0.6;g.add(hull);
  const deck=new THREE.Mesh(new THREE.BoxGeometry(8,0.14,4),wood);deck.position.y=0.0;g.add(deck);
  for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(8,0.02,0.02),lamb(0x7a5a3c));l.position.set(0,0.075,-1.8+i*0.45);g.add(l)}
  // 난간(앞·뒤)
  for(const z of[-1.9]){const rl=new THREE.Mesh(new THREE.BoxGeometry(8,0.08,0.1),lt);rl.position.set(0,0.95,z);g.add(rl);for(let i=0;i<9;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.95,0.08),lt);p.position.set(-3.9+i*0.975,0.5,z);g.add(p)}}
  // 돛대 + 찢어진 돛
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.13,6,8),dk);mast.position.set(-2.6,3,-1.2);g.add(mast);
  const sail=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.8,4,4),new THREE.MeshLambertMaterial({color:0xf2ead8,side:THREE.DoubleSide,flatShading:true}));sail.position.set(-1.45,3.8,-1.2);g.add(sail);
  // 가운데 구멍
  const hole=new THREE.Mesh(new THREE.CircleGeometry(0.42,18),basic(0x1b2a3a));hole.rotation.x=-Math.PI/2;hole.position.set(0,0.08,0.3);g.add(hole);
  const hr=new THREE.Mesh(new THREE.TorusGeometry(0.44,0.05,6,18),lamb(0x6a4a2c));hr.rotation.x=Math.PI/2;hr.position.set(0,0.08,0.3);g.add(hr);
  // 분수처럼 솟는 물
  const jets=[];for(let i=0;i<16;i++){const d=new THREE.Mesh(new THREE.IcosahedronGeometry(0.09,0),lamb(0xbfeaff));g.add(d);jets.push({d,ph:i/16,a:i*2.4})}
  // 썩은 판자(INTP3가 두드림)
  const pl=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.04,0.3),lamb(0x6b5a40));pl.position.set(-1.25,0.085,0.15);g.add(pl);
  const chips=[];for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.03,0.06),lamb(0x6b5a40));g.add(c);c.visible=false;chips.push({c,vx:(i-2)*0.5,vy:1.2+i*0.2})}
  g.userData={sail,jets,pl,chips,upd(t,k){sail.rotation.y=Math.sin(t*3)*0.2;jets.forEach(q=>{const lt=(t*1.2+q.ph)%1;q.d.visible=k>0;q.d.position.set(Math.cos(q.a)*0.25*lt,0.1+lt*1.6*k-lt*lt*1.0*k,0.3+Math.sin(q.a)*0.25*lt);q.d.scale.setScalar((1-lt)*1.2*k)})},
    knock(t,t0){chips.forEach(q=>{const d=t-t0;q.c.visible=d>0&&d<1;if(q.c.visible)q.c.position.set(-1.25+q.vx*d*0.5,0.1+q.vy*d-5*d*d,0.15)})}};
  return g}
function sea(scene,col=0x3f6f8f,col2=0x2f5a78){const s=new THREE.Mesh(new THREE.PlaneGeometry(400,400,40,40),new THREE.MeshLambertMaterial({color:col,flatShading:true}));s.rotation.x=-Math.PI/2;scene.add(s);
  const pos=s.geometry.attributes.position;const base=pos.array.slice();
  return {m:s,upd(t,amp=0.35){for(let i=0;i<pos.count;i++){const x=base[i*3],y=base[i*3+1];pos.array[i*3+2]=Math.sin(x*0.3+t*2)*amp+Math.cos(y*0.25+t*1.6)*amp*0.8}pos.needsUpdate=true;s.geometry.computeVertexNormals()}}}
function addFaceTo(p){const u=p.userData;const h=u.head;
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.013,4,10,Math.PI),basic(0x5a2a2a));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(0.085,0.016,0.01),basic(0x5a2a2a));fl.position.set(0,0.145,0.248);h.add(fl);
  const om=new THREE.Mesh(new THREE.CircleGeometry(0.05,16),basic(0x5a2a2a));om.scale.y=1.2;om.position.set(0,0.14,0.248);h.add(om);
  u.rf={sm,fl,om};rface(p,'flat')}
function rface(p,m){const f=p.userData.rf;f.sm.visible=m==='smile';f.fl.visible=m==='flat';f.om.visible=m==='open'}
function rescuerP(r,o={}){const p=rescuer(r);const u=p.userData;const helm=u.head.children[u.head.children.length-1];u.helm=helm;addFaceTo(p);
  if(o.mega){ // 확성기: 입에 대고 앞으로(얼굴 기준)
    const mg=new THREE.Group();mg.position.set(0,0.15,0.24);u.head.add(mg);
    const wm=new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide});
    const cone=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.06,0.42,16,1,true),wm);cone.rotation.x=Math.PI/2;cone.position.z=0.21;mg.add(cone);
    const band=new THREE.Mesh(new THREE.CylinderGeometry(0.205,0.205,0.06,16,1,true),new THREE.MeshLambertMaterial({color:0xe2553f,side:THREE.DoubleSide}));band.rotation.x=Math.PI/2;band.position.z=0.4;mg.add(band);
    const grip=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.16,0.06),lamb(0x3a3a44));grip.position.set(0,-0.12,0.14);mg.add(grip);
    u.mega=mg}
  return p}
function mathematician(r,i){const p=makeHero({shirt:0xfafafa,pants:[0x4a4a5a,0x6a5a48,0x33384a][i%3],hair:[0x1d1d24,0x8a8a8a,0x4a3426,0xd9d9d9][i%4]});const u=p.userData;
  const gm=basic(0x2b2b33);for(const s of[-1,1]){const rr2=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.012,6,18),gm);rr2.position.set(s*0.09,0.25,0.252);u.head.add(rr2)}
  const tie=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.3,0.02),lamb([0xe2553f,0x4f7ad6,0x5aa86a][i%3]));tie.position.set(0,0.42,0.17);u.hip.add(tie);
  // 가운 자락
  const coat=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.4,0.34),lamb(0xffffff));coat.position.y=-0.1;u.hip.add(coat);u.smile.visible=true;return p}
function heliOpen(){const g=new THREE.Group();const red=lamb(0xff6b5a),wh=lamb(0xffffff),dk=lamb(0x3a3a44);
  const add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
  add(new THREE.BoxGeometry(3.0,0.14,1.6),red,0,-0.72,0);add(new THREE.BoxGeometry(3.1,0.14,1.7),red,0,0.78,0);add(new THREE.BoxGeometry(3.0,1.5,0.1),red,0,0.03,-0.78);add(new THREE.BoxGeometry(0.1,1.5,1.6),red,-1.5,0.03,0);
  add(new THREE.BoxGeometry(3.0,1.48,0.04),lamb(0x8a4a48),0,0.03,-0.72);add(new THREE.BoxGeometry(3.0,0.3,0.08),red,0,-0.58,0.78);add(new THREE.BoxGeometry(3.0,0.08,0.09),wh,0,-0.4,0.79);
  for(const x of[-1.48,1.45])add(new THREE.BoxGeometry(0.12,1.5,0.12),red,x,0.03,0.78);
  const nose=add(new THREE.SphereGeometry(0.85,24,16,0,Math.PI),red,1.5,0.03,0);nose.rotation.y=Math.PI/2;nose.scale.set(1,0.9,0.95);
  const glass=add(new THREE.SphereGeometry(0.7,24,16,0,Math.PI,0,Math.PI/2),smooth(0xbfe8ff),1.55,0.12,0);glass.rotation.y=Math.PI/2;glass.scale.set(1.15,1,0.95);
  const tail=add(new THREE.CylinderGeometry(0.12,0.26,2.6,8),red,-2.8,0.35,0);tail.rotation.z=Math.PI/2;add(new THREE.BoxGeometry(0.4,0.9,0.08),wh,-4.0,0.7,0);add(new THREE.CylinderGeometry(0.08,0.08,0.35,6),dk,0,1.0,0);
  const rot=new THREE.Group();rot.position.y=1.2;g.add(rot);for(let i=0;i<2;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(6.0,0.04,0.22),lamb(0x333338));b.rotation.y=i*Math.PI/2;rot.add(b)}
  for(const z of[-0.7,0.7]){add(new THREE.BoxGeometry(3.0,0.08,0.1),dk,0,-1.15,z);for(const x of[-0.7,0.7])add(new THREE.BoxGeometry(0.06,0.4,0.06),dk,x,-0.95,z)}
  const mk=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#ffffff';x.beginPath();x.arc(w/2,h/2,120,0,Math.PI*2);x.fill();x.fillStyle='#ff6b5a';x.fillRect(w/2-28,40,56,176);x.fillRect(40,h/2-28,176,56)});
  const cross=new THREE.Mesh(new THREE.PlaneGeometry(0.55,0.55),new THREE.MeshBasicMaterial({map:mk,transparent:true}));cross.position.set(-2.4,0.36,0.28);g.add(cross);
  g.userData.rot=rot;return g}
function fishM(col){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,12,8),lamb(col));b.scale.set(1.4,0.8,0.5);g.add(b);const tl=new THREE.Mesh(new THREE.ConeGeometry(0.14,0.24,4),lamb(col));tl.rotation.z=Math.PI/2;tl.position.x=-0.36;tl.scale.z=0.3;g.add(tl);
  const e=new THREE.Mesh(new THREE.SphereGeometry(0.03,6,6),basic(0x111111));e.position.set(0.18,0.04,0.1);g.add(e);return g}
function crabM(){const g=new THREE.Group();const red=lamb(0xe8604a);const b=new THREE.Mesh(new THREE.SphereGeometry(0.2,12,8),red);b.scale.set(1.3,0.55,1);g.add(b);
  for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.SphereGeometry(0.08,8,6),red);c.scale.set(1.2,0.7,0.8);c.position.set(s*0.3,0.05,0.18);g.add(c);
    for(let k=0;k<3;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.025,0.025),red);l.position.set(s*0.27,-0.04,-0.08+k*0.08);l.rotation.z=s*-0.5;g.add(l)}
    const st=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.12,5),red);st.position.set(s*0.06,0.14,0.12);g.add(st);const ey=new THREE.Mesh(new THREE.SphereGeometry(0.03,8,6),basic(0x111111));ey.position.set(s*0.06,0.21,0.12);g.add(ey)}
  return g}
function blanket(p){const b=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.5,0.95,10,1,true),new THREE.MeshLambertMaterial({color:0xc9c4d6,side:THREE.DoubleSide,flatShading:true}));b.position.y=0.28;p.userData.hip.add(b);return b}
// 큰 칩 2단(아래쪽)
function chip2(text,top){const el=chip('',top);el.innerHTML=text;el.style.opacity=0;return el}

// ===== S0 침몰 중 4분 카운트다운 → 왜 가운데부터 가라앉지? → 쿠궁 → 해변 =====
S[0]=()=>{
  const scene=IS();scene.fog=new THREE.Fog(0x5a6678,25,90);const r=rng(5101);
  const SEAo=sea(scene,0x3f6f8f);SEAo.m.position.y=-0.9;
  const SH=ship();scene.add(SH);
  // 갑판 위로 차오르는 물
  const flood=new THREE.Mesh(new THREE.BoxGeometry(7.9,1,3.9),new THREE.MeshLambertMaterial({color:0x5fa8d0,transparent:true,opacity:0.55}));SH.add(flood);
  const C=CAST.map((_,i)=>intp(i));C.forEach(p=>SH.add(p));
  // 앞줄 0·2·4, 뒷줄(난간) 1·3·5
  const pos=[[0,-0.35],[-1.25,-1.45],[-1.35,-0.25],[0,-1.5],[1.35,-0.25],[1.25,-1.45]];
  const tagB=C.map(p=>bubI(p,'INTP',{y:2.15,size:0.0022}));
  const qB=C.map(p=>bubI(p,'?',{y:2.15,size:0.0026}));
  const RN=rain(scene,170,r);
  const spl=[];for(let i=0;i<40;i++){const d=new THREE.Mesh(new THREE.IcosahedronGeometry(0.11,1),lamb(0xe6f6ff));scene.add(d);d.visible=false;spl.push({d,vx:(r()-0.5)*8,vy:3+r()*5,vz:(r()-0.5)*4})}
  // 해변(1초) 세트: 멀리
  const bset=new THREE.Group();bset.position.set(200,0,0);scene.add(bset);
  const sand=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(SAND));sand.rotation.x=-Math.PI/2;bset.add(sand);
  const bsea=new THREE.Mesh(new THREE.PlaneGeometry(120,60),lamb(SEA));bsea.rotation.x=-Math.PI/2;bsea.position.set(0,0.005,-32);bset.add(bsea);
  const BC=CAST.map((_,i)=>intp(i));BC.forEach((p,i)=>{const w=lie(p,-2.6+i*1.05,-0.6+(i%2)*1.1,(i%2?0.4:-0.3),{star:i%2===0});bset.add(w)});
  const pw=[];for(let i=0;i<5;i++){const pl=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.06,0.22),lamb(0x9a7652));pl.position.set(-3+i*1.5,0.03,1.6+(i%2)*0.8);pl.rotation.y=i*1.3;bset.add(pl)}
  const cr=crabM();bset.add(cr);
  const fl=document.createElement('div');fl.className='fl';ui.appendChild(fl);
  const ck=chip2('');
  const TK=MK('tick'),KN=MK('knock'),ST=MK('stop'),LK=MK('look'),SK=MK('sink'),BE=MK('beach');const CRY=ln(0,'a_cry'),B4=ln(0,'b_4min');
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,400);const tl=title();
  return t=>{
    const beach=t>=BE;
    if(!beach)sky('#3e4658','#6d7788','#8d97a6');else sky('#7fc6ef','#c9eef6','#eafaf8');
    fl.style.opacity=(t>0.5&&t<0.7?0.6*(1-(t-0.5)/0.2):0)+(t>BE-0.12&&t<BE+0.2?0.8*(1-Math.abs(t-BE+0.0)/0.2):0);
    SEAo.upd(t,0.35);RN.upd(t,beach?0:1);SH.userData.upd(t,t>B4.t0?Math.min(1,0.4+(t-B4.t0)*0.15):0.4);SH.userData.knock(t,KN+0.05);
    const fk=clamp01((t-TK)/(SK-TK));flood.scale.y=Math.max(0.01,fk*0.55);flood.position.y=0.07+fk*0.55/2;flood.visible=fk>0.02;
    // 배 기울기 + 쿠궁(뱃머리 들리며 가라앉음)
    const sk=ease((t-SK)/1.0);const wv=Math.exp(-Math.max(0,t-0.05)*2.2)*(t>0.05?1:0);const tilt=Math.sin(t*1.3)*0.05+Math.sin(t*0.7)*0.03+Math.sin(t*9)*0.16*wv;
    SH.rotation.set(Math.sin(t*1.1)*0.03-sk*0.55,0,tilt+sk*0.25);SH.position.set(0,-0.15-fk*0.25-sk*3.2,0);SH.visible=!beach;
    spl.forEach((q,i)=>{const d=t-SK-0.15-(i%5)*0.03;q.d.visible=d>0&&d<1.2&&!beach;if(q.d.visible){q.d.position.set(q.vx*d*0.7,-0.3+q.vy*d-6*d*d,1.2+q.vz*d);q.d.scale.setScalar(1-d*0.6)}});
    C.forEach((p,i)=>{resetP(p);const [x,z]=pos[i];p.position.set(x+Math.sin(t*9+i)*0.18*wv,0.07,z);p.rotation.y=0;const u=p.userData;
      if(wv>0.08){u.arms[0].rotation.z=-1.1*wv;u.arms[1].rotation.z=1.1*wv;u.hip.rotation.z=Math.sin(t*9+i)*0.3*wv;eyesK(p,0.62+0.8*wv)}
      if(i===0){
        if(t>CRY.t0-0.1&&t<ST){armUp(p,0,1);armUp(p,1,1);u.arms[0].rotation.z=-0.4-Math.sin(t*14)*0.4;u.arms[1].rotation.z=0.4+Math.sin(t*14+1)*0.4;face(p,'sad');cry(p,t,true);eyesK(p,0.4);u.hip.position.x=Math.sin(t*30)*0.02;
          if(t>CRY.t1){u.arms.forEach(a=>a.rotation.set(-0.3,0,0));u.hip.rotation.x=0.1;cry(p,t,true)}}
        if(t>=ST&&t<LK){eyesK(p,1.0);face(p,'flat');u.head.rotation.z=0.3*ease((t-ST-0.2)/0.4);u.head.rotation.x=0.2*ease((t-ST-0.6)/0.4)}}
      if(i===1&&t>B4.t0-0.1&&t<LK){u.arms[0].rotation.set(-1.7,0,0.9);u.head.rotation.x=0.35;u.head.rotation.y=0.2;eyesK(p,0.8)} // 손목시계 보기
      if(i===2&&t>KN-0.3&&t<ST+0.3){p.position.set(-1.35,0.07,-0.1);squat(p);u.hip.rotation.x=0.5;u.arms[1].rotation.x=-0.6+Math.max(0,Math.sin((t-KN)*18))*0.5;p.rotation.y=0.2}
      if(t>=LK){const a=i/6*Math.PI*2+0.6;const tx=Math.cos(a)*0.95,tz=0.3+Math.sin(a)*0.7;const k=ease((t-LK-i*0.05)/0.6);
        p.position.set(x+(tx-x)*k,0.07,z+(tz-z)*k);p.rotation.y=Math.atan2(-tx,0.3-tz)*k;if(k<1&&k>0)walkPose(p,(t-LK)*10,0.4);
        if(k>=1){u.hip.rotation.x=0.55;u.head.rotation.x=0.4;u.head.rotation.z=(i%2?0.2:-0.2);u.arms.forEach(a2=>a2.rotation.x=0.3)}
        if(t>SK){u.hip.rotation.x=0;u.head.rotation.set(-0.2,0,0);armUp(p,0,1);armUp(p,1,1);eyesK(p,1.4);face(p,'o')}}
      if(t>LK+0.5&&t<SK)scaleBubble(qB[i],pop((t-LK-0.5-i*0.05)/0.25));else if(!(i===0&&t>ST&&t<LK))scaleBubble(qB[i],0);
      if(i%2===0)showB(tagB[i],t,0.5+i*0.07,3.2);else scaleBubble(tagB[i],0);
      lip(p,t,(i===0&&speak(0,t,'a_'))||(i===1&&speak(0,t,'b_'))||(i===2&&speak(0,t,'c_')),i);
    });
    if(t>ST&&t<LK)scaleBubble(qB[0],pop((t-ST-0.4)/0.25));
    if(t>=TK&&t<BE){const s=Math.round(240*(1-Math.pow(fk,2.2)));chipSet(ck,`Sinking in <b>${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</b>`);chipPop(ck,t,TK)}else ck.style.opacity=0;
    bset.visible=beach;
    if(beach){const d=t-BE;BC.forEach((p,i)=>{eyesK(p,i===0&&d>0.6?0.8:0.15);face(p,'flat');p.userData.head.rotation.x=0});if(d>0.6)BC[0].userData.head.rotation.x=-0.5*ease((d-0.6)/0.3);
      cr.position.set(-3.4+d*2.4,0.06+Math.abs(Math.sin(d*14))*0.03,1.0);cr.rotation.y=0;
      cam.position.set(200,6.8,6.8);cam.lookAt(200,0.2,0.2)}
    else if(t<3.4){cam.position.set(Math.sin(t*0.8)*0.2+Math.sin(t*37)*0.12*wv,3.3+Math.sin(t*41)*0.12*wv,7.6);cam.lookAt(0,2.7,-0.4)}
    else if(t<LK){const c=ease((t-3.4)/1.2);cam.position.set(Math.sin(t*0.8)*0.2,3.3,7.6-c*0.6);cam.lookAt(0,2.7-c*0.9,-0.4)}
    else{const c=ease((t-LK)/1.2);cam.position.set(0,3.3+c*2.4,7.0-c*1.8);cam.lookAt(0,1.8-c*1.0,-0.4+c*0.6);if(t>SK){const s2=ease((t-SK)/0.5);cam.position.set(0,4.2-s2*0.6,7.6+s2*1.2);cam.lookAt(0,1.0-s2*0.8,0);cam.position.y+=Math.sin(t*60)*0.1*(1-s2)}}
    tl(t,t>3.4);caption(0,t);renderer.render(scene,cam);
  };
};

// ===== S1 불 피우는 이론 6가지 → 딴생각하며 비볐더니 화르륵 → …왜 됐지? → 모래로 끄고 재현 실험 =====
S[1]=()=>{
  const scene=IS();const r=rng(5111);const B=beach(scene,r,{shore:-5});
  const lights=scene.children.filter(o=>o.isLight);
  palm(scene,-3.2,-3.4,1.6,0.3,0.3);palm(scene,3.4,-3.6,1.5,-0.3,2);rock(scene,-2.6,2.2,0.5);
  const st=stars(scene,200,r,{y0:6,h:26,z:-60,w:120});st.material.transparent=true;
  const sun=new THREE.Mesh(new THREE.SphereGeometry(2.4,24,16),basic(0xffb36b));scene.add(sun);
  const FX=0.55,FZ=1.3; // 불 자리
  const seat=[[-1.45,-0.9],[-0.72,-1.0],[0,-0.9],[1.15,0.75],[0.72,-1.0],[1.45,-0.9]];
  const D=[];for(let i=0;i<6;i++){if(i===3){D.push(null);continue}const d=decal(formulaTex(300+i,1024,1024,10,'rgba(105,70,32,0.95)'),1.25,1.25);d.position.set(seat[i][0],0.012,seat[i][1]+0.95);scene.add(d);D.push(d)}
  const big=decal(formulaTex(390,2048,1024,40,'rgba(105,70,32,0.9)'),8,3.4);big.position.set(-0.2,0.011,0.5);scene.add(big);
  const C=CAST.map((_,i)=>intp(i));C.forEach(p=>scene.add(p));const sticks=C.map(p=>stick(p,0.8));
  const rubS=[0,1].map(k=>{const s2=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.035,0.7,5),lamb(0x8a6a44));scene.add(s2);return s2});
  const F=fireMake(scene,FX,FZ);const fg=glowSprite('rgba(255,170,80,1)',5);fg.position.set(FX,0.6,FZ);scene.add(fg);
  const fpl=new THREE.PointLight(0xffa850,0,8);fpl.position.set(FX,1.0,FZ);scene.add(fpl);
  const smk=[];for(let i=0;i<8;i++){const s2=new THREE.Mesh(new THREE.IcosahedronGeometry(0.3,1),new THREE.MeshLambertMaterial({color:0xd9d9d9,transparent:true}));scene.add(s2);smk.push(s2)}
  const sandPile=new THREE.Mesh(new THREE.ConeGeometry(0.5,0.38,10),lamb(SAND));sandPile.position.set(FX,0.19,FZ);scene.add(sandPile);
  const dots=bubI(C[3],'…',{y:1.75,size:0.0022,bg:'#f2f2f2',fg:'#555'});
  const exc=C.map(p=>bubI(p,'!',{y:1.85,size:0.0024}));
  const mag=new THREE.Group();const ring=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.03,8,20),lamb(0x3a3a44));mag.add(ring);const lens=new THREE.Mesh(new THREE.CircleGeometry(0.15,20),new THREE.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:0.6}));mag.add(lens);const hd=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.3,0.05),lamb(0x3a3a44));hd.position.y=-0.3;mag.add(hd);mag.position.set(0,-0.62,0.25);C[1].userData.arms[1].add(mag);
  const ck=chip2('');const ck2=chip2('Fire <b>4 sec</b> · Study <b>6 hrs</b>');
  const GW=ln(1,'g_why');const WR=MK('write'),NT=MK('night'),RB=MK('rub'),FI=MK('fire'),TU=MK('turn'),PO=MK('pour'),EX=MK('exp');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,300);
  return t=>{B.upd(t*0.6);
    const dk=ease((t-NT)/1.6);
    bgEl.style.background=`linear-gradient(${mixc('#ff9e7a','#141a3a',dk)},${mixc('#ffd0a0','#2a2f5a',dk)} 55%,${mixc('#fff0d6','#3a3a64',dk)})`;
    lights[0].intensity=1.5-dk*0.7;lights[1].intensity=1.5-dk*1.0;lights[1].color.setHex(dk>0.5?0x8a9ad6:0xffd2a0);
    st.material.opacity=dk;sun.position.set(-2,1.2-dk*5,-60);
    D.forEach((d,i)=>{if(!d)return;const k=ease((t-WR-0.05-i*0.15)/1.2);d.scale.set(Math.max(0.01,k),Math.max(0.01,k),1);d.visible=k>0.01});
    const bk=ease((t-WR-0.5)/1.6);big.material.opacity=bk;big.visible=bk>0.01;
    const n=Math.min(6,Math.floor(clamp01((t-WR)/1.5)*6)+1);
    if(t>WR&&t<PO){chipSet(ck,t<FI?`Fire-starting methods <b>${n}</b> · Fires <b>0</b>`:`Fires <b>1</b> · Why it worked <b>unknown</b>`);chipPop(ck,t,t<FI?WR+0.1:FI+0.05)}else ck.style.opacity=0;
    const fireK=t>FI&&t<PO+0.25?ease((t-FI)/0.25):0;F.upd(t,fireK);F.g.children.slice(8).forEach(o=>o.visible=false);fg.visible=fireK>0;fg.material.opacity=fireK*0.9;fpl.intensity=fireK*2.2;
    C.forEach((p,i)=>{resetP(p);const [x,z]=seat[i];p.position.set(x,0,z);p.rotation.y=0;sticks[i].visible=i!==3&&t<PO+0.3;const u=p.userData;
      if(i!==3){squat(p);u.head.rotation.x=0.45;u.arms[1].rotation.x=-0.7+Math.sin(t*9+i)*0.25;u.arms[1].rotation.z=Math.sin(t*5+i)*0.25;
        if(t>TU){const k=ease((t-TU-Math.abs(x)*0.1)/0.6);const ang=Math.atan2(FX-x,FZ-z);u.head.rotation.x=0.45*(1-k);p.rotation.y=ang*k*0.6;u.head.rotation.y=ang*k*0.35;u.arms[1].rotation.x=-0.7*(1-k);eyesK(p,0.62+0.75*k);if(k>0.5)face(p,'o')}}
      else{sitPose(p);p.rotation.y=-1.25;u.head.rotation.x=-0.45;u.head.rotation.y=-0.2;u.arms.forEach(a=>a.rotation.x=-1.2);eyesK(p,0.5);
        const rubbing=t>RB&&t<FI;u.arms[0].rotation.z=rubbing?Math.sin(t*28)*0.25:0;u.arms[1].rotation.z=rubbing?-Math.sin(t*28)*0.25:0;
        if(t>FI+0.2){const k=ease((t-FI-0.6)/0.5);u.head.rotation.x=-0.45+0.85*k;u.head.rotation.y=-0.2+0.3*k;eyesK(p,0.5+0.9*k);if(k>0.5)face(p,'o')}}
      if(t>PO-0.4){const k=ease((t-PO+0.4)/0.4);if(i===1&&t<EX){const tx=FX-0.5,tz=FZ-0.6;p.position.set(x+(tx-x)*k,0,z+(tz-z)*k);standPose(p);u.hip.rotation.x=0.45*k;armUp(p,0,0.35*k);armUp(p,1,0.35*k);p.rotation.y=0.7*k}}
      if(t>EX){const a=i/6*Math.PI*2+0.3;const tx=FX+Math.cos(a)*0.95,tz=FZ+Math.sin(a)*0.7-0.2;p.position.set(tx,0,tz);p.rotation.y=Math.atan2(FX-tx,FZ-tz);resetP(p);p.rotation.y=Math.atan2(FX-tx,FZ-tz);squat(p);u.head.rotation.x=0.55;eyesK(p,1.2);u.arms.forEach(a2=>a2.rotation.x=-1.1);face(p,'flat')}
      showB(exc[i],t,FI+0.6+i*0.04,TU+0.6);
      lip(p,t,(i===1&&speak(1,t,'b_'))||(i<=3&&speak(1,t,'g_')),i);
    });
    const rb=t>RB-0.3&&t<PO;rubS.forEach((s2,k)=>{s2.visible=rb;s2.position.set(FX+(k?0.06:-0.06)+(t<FI&&t>RB?Math.sin(t*28+k*3)*0.05:0),t<FI?0.62:0.25,FZ-0.05);s2.rotation.set(0,0,t<FI?(k?0.6:-0.6):(k?1.3:-1.3))});
    showB(dots,t,RB+0.2,FI);
    const pk=ease((t-PO)/0.4);sandPile.visible=t>PO+0.2;sandPile.scale.setScalar(Math.max(0.01,pk));
    smk.forEach((s2,i)=>{const d=t-PO-0.35-i*0.05;s2.visible=d>0&&d<1.6;if(s2.visible){s2.position.set(FX+Math.sin(i*2)*0.3*d,0.4+d*1.5,FZ+Math.cos(i*3)*0.2*d);s2.scale.setScalar(0.5+d);s2.material.opacity=0.8*(1-d/1.6)}});
    mag.visible=t>EX;
    chipPop(ck2,t,EX);if(t<EX)ck2.style.opacity=0;
    if(t<FI){const c=ease(t/FI);cam.position.set(0,2.7-c*0.15,6.8-c*0.4);cam.lookAt(0,0.65,0.0+c*0.2)}
    else if(t<EX){const c=ease((t-FI)/0.8);cam.position.set(c*0.15,2.55,6.4-c*0.3);cam.lookAt(c*0.2,0.65,0.2+c*0.3)}
    else{const c=ease((t-EX)/3);cam.position.set(0.2+c*0.3,3.1+c*0.4,6.2+c*0.5);cam.lookAt(FX,0.6,FZ-0.4)}
    caption(1,t);renderer.render(scene,cam);
  };
};

// ===== S2 위성 찰칵 → 수식 해변 줌 → 속보 → 헬기 → 수학자 20명 → 굳음 =====
S[2]=()=>{
  const scene=IS();const r=rng(5121);
  // 우주 세트(y=200)
  const sp=new THREE.Group();sp.position.set(0,200,0);scene.add(sp);
  const earth=new THREE.Mesh(new THREE.SphereGeometry(20,48,32),new THREE.MeshLambertMaterial({color:0x3f86c9}));earth.position.set(0,-24,-6);sp.add(earth);
  for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.IcosahedronGeometry(2+r()*2.5,1),lamb(0x6fb36a));const a=r()*Math.PI,b=r()*Math.PI*0.6;l.position.set(Math.cos(a)*Math.sin(b)*19.4,Math.cos(b)*19.4,Math.sin(a)*Math.sin(b)*19.4);l.scale.y=0.25;l.lookAt(0,0,0);earth.add(l)}
  const isl=new THREE.Mesh(new THREE.CircleGeometry(0.6,16),basic(0xf3deb0));isl.position.set(0,-3.98,0.0);isl.rotation.x=-Math.PI/2+0.0;sp.add(isl);
  const ring=new THREE.Mesh(new THREE.RingGeometry(0.8,0.95,32),basic(0x7dffb0));ring.position.set(0,-3.95,0);ring.rotation.x=-Math.PI/2;sp.add(ring);
  const sat=new THREE.Group();sat.position.set(0.8,1.0,3);sat.scale.setScalar(0.55);sp.add(sat);
  const body=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.9,1.3),lamb(0xd9c27a));sat.add(body);
  for(const s of[-1,1]){const pn=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.04,0.9),lamb(0x3b5fb8));pn.position.set(s*1.75,0,0);sat.add(pn);for(let k=0;k<4;k++){const ln2=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.05,0.9),lamb(0xd9d9e6));ln2.position.set(s*(0.7+k*0.6),0,0);sat.add(ln2)}}
  const lensS=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.28,0.4,16),lamb(0x2b2b33));lensS.position.set(0,-0.6,0);sat.add(lensS);
  const st=stars(sp,260,r,{y0:-10,h:30,z:-30,w:80});
  // 위성 사진(위에서 본 섬) 세트(y=100)
  const top=new THREE.Group();top.position.set(0,100,0);scene.add(top);
  const tsea=new THREE.Mesh(new THREE.PlaneGeometry(400,400),lamb(SEA));tsea.rotation.x=-Math.PI/2;top.add(tsea);
  const tisl=new THREE.Mesh(new THREE.CircleGeometry(14,40),lamb(SAND));tisl.rotation.x=-Math.PI/2;tisl.position.y=0.01;top.add(tisl);
  const tf=decal(formulaTex(901,2048,2048,90,'rgba(120,85,45,0.95)'),20,20);tf.position.set(0,0.03,0);top.add(tf);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;palm(top,Math.cos(a)*12,Math.sin(a)*12,2.2,0.3,a)}
  const tC=CAST.map((_,i)=>intp(i));tC.forEach((p,i)=>{top.add(p);p.position.set(-1.5+i*0.6,0,0.5);p.scale.setScalar(0.9)});
  // 해변(지상) 세트
  const B=beach(scene,r,{shore:-6});palm(scene,-5.4,-3.0,1.7,0.3,0.3);palm(scene,5.8,-2.6,1.6,-0.3,2);
  const gF=decal(formulaTex(902,2048,1024,40),16,7);gF.position.set(0,0.012,1.0);scene.add(gF);
  const HL=heliOpen();HL.scale.setScalar(1.2);scene.add(HL);
  const C=CAST.map((_,i)=>intp(i));C.forEach(p=>scene.add(p));
  const MT=[];for(let i=0;i<14;i++){const p=mathematician(r,i);scene.add(p);MT.push(p)}
  const shout=[bub(MT[2],'Genius!!',{y:2.2,bg:'#fff3c2',fg:'#7a4a00',fs:66,size:0.0026}),bub(MT[5],'Fields Medal!!',{y:2.95,bg:'#fff3c2',fg:'#7a4a00',fs:66,size:0.0026}),bub(MT[13],'Who?!',{y:2.2,bg:'#fff3c2',fg:'#7a4a00',fs:66,size:0.0026})];
  const dots=C.map(p=>bubI(p,'…',{y:2.05,size:0.0022,bg:'#f2f2f2',fg:'#555'}));
  // DOM: 뷰파인더, 뉴스
  const vf=document.createElement('div');vf.className='vf';vf.innerHTML='<i style="left:0;top:0;border-right:none;border-bottom:none"></i><i style="right:0;top:0;border-left:none;border-bottom:none"></i><i style="left:0;bottom:0;border-right:none;border-top:none"></i><i style="right:0;bottom:0;border-left:none;border-top:none"></i><div class="rec">● SAT-7 satellite photo</div><div class="cr"></div><div class="zm">x1</div>';ui.appendChild(vf);
  const tv=document.createElement('div');tv.className='tv';tv.innerHTML='<div class="tvs"><div class="live">LIVE</div><div class="brk"><b>BREAKING</b>Beach satellite photo</div><div class="hl">"100-year problem solved"</div></div>';ui.appendChild(tv);
  const tvImg=document.createElement('canvas');tvImg.width=900;tvImg.height=420;tvImg.style.cssText='position:absolute;left:0;top:0;width:100%;height:68%';tv.firstChild.prepend(tvImg);
  const fl=document.createElement('div');fl.className='fl';ui.appendChild(fl);
  const ck=chip2('Signals <b>0</b> · Rescue <b>success</b>');
  const SN=MK('snap'),NW=MK('news'),HE=MK('heli'),LA=MK('land'),RU=MK('run'),FZ=MK('freeze');const M1=ln(2,'m1'),N3=ln(2,'n3');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,600);
  let tvDrawn=false;
  return t=>{
    const ph=t<SN+0.15?0:t<NW?1:t<HE?2:3;
    fl.style.opacity=t>SN&&t<SN+0.3?1-(t-SN)/0.3:0;
    vf.style.display=ph===1?'block':'none';tv.style.display=ph===2?'block':'none';
    if(ph===0){bgEl.style.background='linear-gradient(#05070f,#0c1430 60%,#1a2550)';
      sat.rotation.set(0.2,t*0.3,0.1);sat.position.set(0.7-t*0.15,1.6,1.5);earth.rotation.y=t*0.02;
      cam.position.set(0,200+0.6,9);cam.lookAt(0.6,200-1.2,0)}
    else if(ph===1){bgEl.style.background='#4fb9c8';const z=ease((t-SN-0.15)/(N3.t1-SN-0.6));
      vf.querySelector('.zm').textContent='x'+Math.round(1+z*z*3999).toLocaleString();
      tC.forEach(p=>{resetP(p);squat(p);p.userData.head.rotation.x=0.4});
      cam.position.set(0,100+60-z*52,0.01);cam.up.set(0,0,-1);cam.lookAt(0,100,0)}
    else if(ph===2){bgEl.style.background='#1b1b22';const k=pop((t-NW)/0.3);tv.style.transform=`scale(${k})`;
      if(!tvDrawn){tvDrawn=true;const x=tvImg.getContext('2d');x.fillStyle='#4fb9c8';x.fillRect(0,0,900,420);x.fillStyle='#f3deb0';x.beginPath();x.ellipse(450,210,330,180,0,0,Math.PI*2);x.fill();
        const fr=rng(77);x.fillStyle='rgba(120,85,45,0.95)';for(let i=0;i<40;i++){x.font=`900 ${16+fr()*18}px "Noto Sans CJK KR"`;x.fillText(pick(fr,FORM),170+fr()*520,80+fr()*270)}}
      cam.up.set(0,1,0);cam.position.set(0,200,9);cam.lookAt(0,200,0)}
    else{cam.up.set(0,1,0);sky('#7fc6ef','#c9eef6','#eafaf8');B.upd(t);
      const dn=ease((t-HE)/(LA-HE));HL.position.set(-3.2,1.45+(1-dn)*7,-2.4);HL.rotation.y=0.35;HL.userData.rot.rotation.y=t*30;
      C.forEach((p,i)=>{resetP(p);p.position.set(1.25+i*0.46,0,1.6+(i%2)*0.5);p.rotation.y=-0.5;
        const u=p.userData;
        if(t<RU+0.3){u.head.rotation.y=-0.4;eyesK(p,0.62)}
        if(t>FZ){const k=ease((t-FZ-i*0.04)/0.3);p.rotation.y=-0.5+k*(0.9+(i%3)*0.4);u.head.rotation.y=k*0.5;u.head.rotation.x=-0.1*k;eyesK(p,0.62-0.3*k);u.sweat.visible=k>0.5;u.sweat.position.y=0.36-((t*0.6+i*0.2)%0.2);
          u.arms.forEach(a=>a.rotation.set(0,0,0));p.position.x+=Math.sin(t*40+i)*0.005}
        showB(dots[i],t,FZ+0.2+i*0.05,FZ+2.6)});
      MT.forEach((p,i)=>{resetP(p);p.userData.smile.visible=true;const d=t-RU-i*0.07;const row=i%3;const tx=-1.25+(i%7)*0.3,tz=2.7+Math.floor(i/7)*0.6;
        if(d<0){p.visible=false;return}p.visible=true;const k=clamp01(d/1.1);p.position.set(-2.4+(tx+2.4)*ease(k),0,-1.6+(tz+1.6)*ease(k));p.rotation.y=Math.atan2(2.6-p.position.x,1.8-p.position.z);
        if(k<1){walkPose(p,d*13,0.8);p.userData.arms.forEach(a=>a.rotation.x=-1.6)}else{armUp(p,i%2,1);wave(p,t,i%2,i);p.position.y=Math.max(0,Math.sin(t*10+i))*0.15}
        if(k>=1)lip(p,t,[0,2,5,13].includes(i)&&t>M1.t0&&t<M1.t1,i)});
      shout.forEach((b,j)=>showB(b,t,M1.t0+j*0.35,FZ+0.2));
      chipPop(ck,t,FZ+0.45);
      if(t<RU){const c=ease((t-HE)/1.5);cam.position.set(0.6,4.4,12.5-c*0.5);cam.lookAt(0.3,1.9,0.6)}
      else if(t<FZ){const c=ease((t-RU)/1.8);cam.position.set(0.6+c*0.4,4.4,12.6-c*0.8);cam.lookAt(0.4+c*0.6,1.7,1.8)}
      else{const c=ease((t-FZ)/0.4);cam.position.set(1.0+c*1.3,4.2-c*0.9,10.6-c*3.4);cam.lookAt(1.0+c*1.3,1.7+c*0.2,1.8)}}
    if(ph<3){ck.style.opacity=0}
    caption(2,t);renderer.render(scene,cam);
  };
};

// ===== S3 슬금슬금 사라짐 → 확성기 → 수색 몽타주 → 줄줄이 헬기로 =====
S[3]=()=>{
  const scene=IS();const r=rng(5131);const B=beach(scene,r,{shore:-6});palm(scene,-5.4,-3.0,1.7,0.3,0.3);palm(scene,5.8,-2.6,1.6,-0.3,2);
  const gF=decal(formulaTex(902,2048,1024,40),16,7);gF.position.set(0,0.012,1.0);scene.add(gF);
  const HL=heliOpen();HL.scale.setScalar(1.2);HL.position.set(-3.2,1.45,-2.4);HL.rotation.y=0.35;scene.add(HL);
  const C=CAST.map((_,i)=>intp(i));C.forEach(p=>scene.add(p));
  const MT=[];for(let i=0;i<9;i++){const p=mathematician(r,i);scene.add(p);MT.push(p)}
  const R=rescuerP(r,{mega:true});scene.add(R);
  // 동굴 세트(x=100)
  const cave=new THREE.Group();cave.position.set(100,0,0);scene.add(cave);
  const cf=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0x4a4a55));cf.rotation.x=-Math.PI/2;cf.position.y=0.06;cave.add(cf);
  const cw=new THREE.Mesh(new THREE.BoxGeometry(12,8,0.5),lamb(0x5a5a68));cw.position.set(0,4,-2.2);cave.add(cw);
  const cwF=new THREE.Mesh(new THREE.PlaneGeometry(7,4.2),new THREE.MeshBasicMaterial({map:formulaTex(931,1400,840,26,'rgba(250,250,250,0.92)'),transparent:true}));cwF.position.set(0,2.6,-1.94);cave.add(cwF);
  for(let i=0;i<6;i++){const st=new THREE.Mesh(new THREE.ConeGeometry(0.3,1.4,5),lamb(0x4f4f5c));st.rotation.x=Math.PI;st.position.set(-4+i*1.6,7.3,-1.4+(i%2));cave.add(st)}
  const beam0=new THREE.Mesh(new THREE.ConeGeometry(1.6,6,20,1,true),new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:0.18,side:THREE.DoubleSide,depthWrite:false}));const beam={material:{}};
  const P2=intp(1);cave.add(P2);
  // 나무 위 세트(x=200)
  const tset=new THREE.Group();tset.position.set(200,0,0);scene.add(tset);
  const tg=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(SAND));tg.rotation.x=-Math.PI/2;tg.position.y=0.06;tset.add(tg);const pt=palm(tset,0,0,2.4,0.15,0);const P3=intp(2);tset.add(P3);
  const tst=stars(tset,220,r,{y0:4,h:30,z:-40,w:90});
  const cons=new THREE.Group();tset.add(cons);const cpts=[[-3,13],[-1.5,14.5],[0.5,13.8],[2,15.2],[3.5,13.5]];for(let i=0;i<cpts.length;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.14,8,6),basic(0xffffff));s.position.set(cpts[i][0],cpts[i][1],-12);cons.add(s);if(i){const a=new THREE.Vector3(cpts[i-1][0],cpts[i-1][1],-12),b=new THREE.Vector3(cpts[i][0],cpts[i][1],-12);const L2=a.distanceTo(b);const l=new THREE.Mesh(new THREE.BoxGeometry(L2,0.04,0.04),basic(0xbfe0ff));l.position.copy(a.clone().add(b).multiplyScalar(0.5));l.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);cons.add(l)}}
  const R3=rescuerP(r);tset.add(R3);
  // 바닷속 세트(x=300)
  const uw=new THREE.Group();uw.position.set(300,0,0);scene.add(uw);
  const sf=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0xe0c690));sf.rotation.x=-Math.PI/2;uw.add(sf);
  const fishes=[];for(let i=0;i<22;i++){const f=fishM([0xffb84d,0xff8fb3,0x7fd0ff,0xffe066,0x9df2c8][i%5]);uw.add(f);fishes.push({f,y:0.8+r()*3.6,z:-3+r()*4,ph:r()*10,sp:0.6+r()*0.8})}
  for(let i=0;i<7;i++){const w=new THREE.Mesh(new THREE.ConeGeometry(0.18,1.2+r(),5),lamb(0x4ba05c));w.position.set(-4+i*1.3,0.6,-2.5+(i%2));uw.add(w)}
  const P5=intp(4);uw.add(P5);const mask=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.18,0.08),new THREE.MeshLambertMaterial({color:0x9fe0ff,transparent:true,opacity:0.7}));mask.position.set(0,0.26,0.26);P5.userData.head.add(mask);
  const snork=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.6,6),lamb(0xffd84d));snork.position.set(0.24,0.5,0.05);P5.userData.head.add(snork);
  const bubs=[];for(let i=0;i<12;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.6}));uw.add(b);bubs.push({b,ph:i/12})}
  const fc=makeBubble('Fish #847',{bg:'#efe6ff',fg:'#4a2f86',fs:66,size:0.0026});fc.position.set(0.1,3.45,0.4);uw.add(fc);
  // 게 굴 세트(x=400)
  const cset=new THREE.Group();cset.position.set(400,0,0);scene.add(cset);
  const cs=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(SAND));cs.rotation.x=-Math.PI/2;cset.add(cs);
  const holes=[];[[0.2,1.55],[-1.3,0.8],[1.5,0.9],[-0.8,2.2],[1.1,2.4]].forEach(([x,z],i)=>{const h=new THREE.Mesh(new THREE.CircleGeometry(i?0.15:0.22,14),basic(0x6a5a3a));h.rotation.x=-Math.PI/2;h.position.set(x,0.01,z);cset.add(h);holes.push(h)});
  const P6=intp(5);cset.add(P6);const crs=[crabM(),crabM()];crs.forEach(c=>cset.add(c));const nb=decal(formulaTex(941,512,512,6),1.2,1.2);nb.position.set(1.4,0.015,1.4);cset.add(nb);
  const R6=rescuerP(r);cset.add(R6);
  const ck=chip2('');const ck2=chip2('Survivors <b>6</b> · Search <b>6 hrs</b>');
  const EM=MK('empty'),CV=MK('cave'),TR=MK('tree'),SE=MK('sea'),CB=MK('crab'),LI=MK('line');const R1=ln(3,'r1'),B5=ln(3,'b_5min'),C5=ln(3,'c_5min'),D5=ln(3,'d_5min');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,300);
  const hand=(p,on)=>{if(!on)return;const a=p.userData.arms[1];a.rotation.set(-1.9,0,-0.3)};
  return t=>{
    const ph=t<CV?0:t<TR?1:t<SE?2:t<CB?3:t<LI?4:5;
    HL.userData.rot.rotation.y=t*30;
    if(ph===0||ph===5){sky('#7fc6ef','#c9eef6','#eafaf8');B.upd(t)}
    if(ph===0){
      C.forEach((p,i)=>{resetP(p);const d=t-0.2-i*0.22;const x0=0.6+i*0.72,z0=1.6+(i%2)*0.5;
        if(d<0){p.position.set(x0,0,z0);p.rotation.y=-0.5}else{p.rotation.y=Math.PI/2;p.position.set(x0+d*4.2,0,z0+d*0.3);walkPose(p,d*12,0.35);p.userData.hip.position.y=0.74;p.userData.head.rotation.y=-0.8}});
      MT.forEach((p,i)=>{resetP(p);p.userData.smile.visible=true;p.position.set(-1.6+(i%5)*0.55,0,2.6+Math.floor(i/5)*0.7);p.rotation.y=Math.PI;squat(p);p.userData.head.rotation.x=0.4});
      R.visible=t>EM-0.2;resetP(R);rface(R,'flat');R.position.set(0.6,0,3.0);R.rotation.y=0.15;MT.forEach(p=>p.visible=t<EM-0.1);
      R.userData.arms[1].rotation.set(-1.45,0,-0.42);R.userData.arms[0].rotation.set(-0.3,0,0.15);
      if(t<EM){cam.position.set(3.2,4.4,12.5);cam.lookAt(3.0,1.6,1.2)}else{const c=ease((t-EM)/0.6);cam.position.set(3.2-c*2.6,3.8-c*0.9,12.5-c*2.5);cam.lookAt(3.0-c*2.4,1.6+c*0.2,1.2+c*1.6)}
      ck.style.opacity=0}
    else if(ph===1){bgEl.style.background='#2b2b35';resetP(P2);P2.position.set(0.4,0,-0.9);P2.rotation.y=Math.PI;P2.userData.arms[0].rotation.set(-2.3,0,0.2);P2.userData.arms[0].rotation.z=Math.sin(t*8)*0.2;
      if(t>B5.t0-0.1)hand(P2,true);lip(P2,t,speak(3,t,'b_'));P2.userData.arms[1].rotation.set(-1.6,0,0.6);
      chipSet(ck,'Search time <b>1 hr</b>');chipPop(ck,t,CV);beam.material.opacity=0.16+Math.sin(t*9)*0.03;
      cam.position.set(100+2.0,2.6,6.2-ease((t-CV)/1.4)*1.2);cam.lookAt(100+0.2,2.0,-1.0)}
    else if(ph===2){bgEl.style.background='linear-gradient(#141a3a,#2a2f5a 55%,#4a3a64)';resetP(P3);const top=pt.userData.top;const wp=new THREE.Vector3();top.getWorldPosition(wp);
      P3.position.set(wp.x-200,wp.y+0.5,wp.z+0.3);P3.rotation.set(-Math.PI/2,0,0);P3.userData.arms.forEach(a=>a.rotation.x=-2.9);armUp(P3,1,1);eyesK(P3,1.1);
      if(t>C5.t0-0.1){P3.userData.arms[0].rotation.set(-1.5,0,-0.4)}lip(P3,t,speak(3,t,'c_'));
      resetP(R3);rface(R3,'flat');R3.position.set(1.4,0,1.2);R3.rotation.y=-0.6;R3.userData.head.rotation.x=-0.6;armUp(R3,1,0.8);
      chipSet(ck,'Search time <b>3 hrs</b>');chipPop(ck,t,TR);
      cam.position.set(200+1.6,wp.y+3.0,7.5);cam.lookAt(200+wp.x-200,wp.y+0.2,0)}
    else if(ph===3){bgEl.style.background='linear-gradient(#2f7fb0,#3f9fc8 55%,#7fd0e8)';resetP(P5);P5.rotation.set(0,0,Math.PI/2);P5.position.set(1.2,2.5,0);P5.userData.legs.forEach((l,k)=>l.rotation.x=Math.sin(t*6+k*3)*0.4);P5.userData.arms[0].rotation.set(-1.4,0,0);P5.userData.arms[1].rotation.set(0,0,-0.6+Math.sin(t*4)*0.3);eyesK(P5,1.2);lip(P5,t,speak(3,t,'d_'));
      const cnt=Math.round(clamp01((t-SE)/(CB-SE-0.2))*400)+847;setBubble(fc,`Fish #${cnt.toLocaleString()}`,{bg:'#efe6ff',fg:'#4a2f86',fs:66,size:0.0026});scaleBubble(fc,pop((t-SE-0.2)/0.25));
      fishes.forEach(q=>{q.f.position.set(((t*q.sp+q.ph)%10)-5,q.y,q.z);q.f.rotation.y=0});
      bubs.forEach(q=>{const lt=(t*0.7+q.ph)%1;q.b.position.set(0.3+Math.sin(lt*9)*0.1,2.7+lt*3,0.3);q.b.scale.setScalar(0.5+lt)});
      chipSet(ck,'Search time <b>5 hrs</b>');chipPop(ck,t,SE);
      cam.position.set(300+0.4,2.6,6.4);cam.lookAt(300,2.4,0)}
    else if(ph===4){sky('#ffb38a','#ffd6b0','#fff0d6');resetP(P6);P6.rotation.set(Math.PI/2,0,0);P6.position.set(0.2,0.16,-0.4);P6.userData.arms.forEach(a=>a.rotation.x=-0.5);P6.userData.head.rotation.x=-0.5;eyesK(P6,1.3);
      crs.forEach((c,k)=>{const d=t-CB-0.3-k*0.4;c.visible=d>0;c.position.set(-0.6+k*1.6+Math.sin(d*6)*0.3,0.05+Math.max(0,Math.sin(d*14))*0.03,1.8+(k?0.3:0));c.rotation.y=Math.sin(d*3)*0.6});
      resetP(R6);rface(R6,'flat');R6.position.set(2.4,0,0.4);R6.rotation.y=-0.9;crossArms(R6,1);R6.userData.hip.rotation.x=0.1;
      chipSet(ck,'Search time <b>6 hrs</b>');chipPop(ck,t,CB);
      cam.position.set(400+0.6,3.2,5.4);cam.lookAt(400+0.3,0.3,1.0)}
    else{ // 줄줄이 헬기로
      ck.style.opacity=0;MT.forEach(p=>p.visible=false);
      C.forEach((p,i)=>{resetP(p);const d=t-LI;const x=3.2-i*0.75-d*1.3,z=2.2-i*0.12;p.position.set(x,0,z);p.rotation.y=-Math.PI/2+0.25;walkPose(p,d*8+i,0.35);eyesK(p,0.5);
        if(i===3){p.userData.arms[1].rotation.set(-0.9,0,0)}});
      R.visible=true;resetP(R);rface(R,'flat');R.position.set(3.2-(-1)*0.75-(t-LI)*1.3+0.2,0,2.35);R.rotation.y=-Math.PI/2;walkPose(R,(t-LI)*8,0.4);R.userData.arms[0].rotation.set(-1.4,0,0);
      chipPop(ck2,t,LI+0.3);
      cam.position.set(0.6,3.8,11.5);cam.lookAt(0.4,1.6,1.0)}
    if(ph!==5)ck2.style.opacity=0;
    R.visible=ph===0||ph===5?R.visible:false;
    caption(3,t);renderer.render(scene,cam);
  };
};

// ===== S4 헬기 안 → 사흘? → 회상 → 체감 3일 → 그 불 왜 붙었지? → 고개 돌림 → 엔딩 =====
S[4]=()=>{
  const scene=IS();const r=rng(5141);
  // 아래 바다 + 멀어지는 섬
  const sea2=new THREE.Mesh(new THREE.PlaneGeometry(800,800),lamb(SEA));sea2.rotation.x=-Math.PI/2;scene.add(sea2);
  const isl=new THREE.Group();scene.add(isl);const ib=new THREE.Mesh(new THREE.CircleGeometry(4,24),lamb(SAND));ib.rotation.x=-Math.PI/2;ib.position.y=0.02;isl.add(ib);
  const iF=decal(formulaTex(902,1024,1024,30,'rgba(120,85,45,0.95)'),6,6);iF.position.y=0.04;isl.add(iF);palm(isl,-2,-1,1.8,0.3,0);palm(isl,2.2,0.6,1.7,-0.3,1);
  const smk=new THREE.Mesh(new THREE.ConeGeometry(0.3,3,8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0}));isl.add(smk);
  const cl=[cloud(scene,-12,26,-30,2),cloud(scene,14,22,-40,2.4),cloud(scene,4,30,-60,2)];
  // 헬기(옆면 열린 기내) y=30
  const HC=heliOpen();HC.scale.setScalar(2.0);HC.position.set(0,30,0);scene.add(HC);
  const C=CAST.map((_,i)=>intp(i));const bl=C.map(p=>blanket(p));
  const R=rescuerP(r);
  C.forEach(p=>HC.add(p));HC.add(R);
  const q3=bubI(C[2],'?',{y:1.9,size:0.0034});q3.material.depthTest=false;q3.renderOrder=10;const qs=C.map(p=>bubI(p,'?',{y:2.2,size:0.0026}));const rq=bub(R,'…?',{y:1.95,bg:'#fff3c2',fg:'#7a4a00',fs:66,size:0.0032});rq.material.depthTest=false;rq.renderOrder=10;
  // 회상 세트(x=200): 바위에 날짜 줄 3개 + 수식 낙서
  const fb=new THREE.Group();fb.position.set(200,0,0);scene.add(fb);
  const fsand=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(SAND));fsand.rotation.x=-Math.PI/2;fb.add(fsand);
  const rk=new THREE.Mesh(new THREE.BoxGeometry(5,3.2,1),lamb(0x9aa0a6));rk.position.set(0,1.6,-0.5);fb.add(rk);
  const tallyC=document.createElement('canvas');tallyC.width=1000;tallyC.height=640;const tallyT=new THREE.CanvasTexture(tallyC);tallyT.colorSpace=THREE.SRGBColorSpace;
  const tp=new THREE.Mesh(new THREE.PlaneGeometry(4.6,2.95),new THREE.MeshBasicMaterial({map:tallyT,transparent:true}));tp.position.set(0,1.6,0.02);fb.add(tp);
  const drawTally=(n,k)=>{const x=tallyC.getContext('2d');x.clearRect(0,0,1000,640);x.strokeStyle='#3a3a44';x.lineWidth=22;x.lineCap='round';
    for(let i=0;i<n;i++){x.beginPath();x.moveTo(90+i*80,140);x.lineTo(100+i*80,470);x.stroke()}
    if(k>0){const fr=rng(55);x.fillStyle='#3a3a44';x.save();x.beginPath();x.rect(330,0,670*k,640);x.clip();for(let i=0;i<14;i++){x.font=`900 ${40+fr()*34}px "Noto Sans CJK KR"`;x.fillText(pick(fr,FORM),340+fr()*560,90+fr()*500)}x.restore()}
    tallyT.needsUpdate=true};
  const dim=document.createElement('div');dim.className='fl';dim.style.background='rgba(20,15,35,1)';ui.appendChild(dim);
  const e1=document.createElement('div');e1.className='end1 out';e1.textContent='Which type is next?';ui.appendChild(e1);
  const e2=document.createElement('div');e2.className='end2 out';e2.textContent='Tell us in the comments';ui.appendChild(e2);
  const memo=chip2('Flashback');const ck=chip2('Real <b>31 days</b> · INTP felt <b>3 days</b>');const ck3=chip2('Unsolved mysteries <b>1</b>');
  const canvasEl=document.getElementById('c');
  const HU=MK('huh'),FL=MK('flash'),BK=MK('back'),TU=MK('h_turn'),CH=MK('h_chip'),CD=MK('card');const R2=ln(4,'r2'),C3=ln(4,'c_3days'),DE=ln(4,'d_end');
  const seat=[-1.25,-0.85,-0.45,0.45,0.85,1.25];
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,900);let lastT=-1;
  return t=>{
    const isF=t>=FL&&t<BK;canvasEl.style.filter=isF?'sepia(0.75) saturate(0.8) brightness(1.05)':'none';bgEl.style.filter=isF?'sepia(0.75)':'none';
    memo.style.opacity=isF?1:0;if(isF)chipPop(memo,t,FL);
    if(!isF){sky('#7fc6ef','#c9eef6','#eafaf8');
      HC.userData.rot.rotation.y=t*36;HC.position.y=30+Math.sin(t*2)*0.1;
      isl.position.set(-6-t*0.9,0,-18-t*1.6);
      C.forEach((p,i)=>{resetP(p);sitPose(p);p.scale.setScalar(0.62);p.position.set(seat[i],-0.6,-0.15);p.rotation.y=0;p.userData.legs.forEach(l=>l.rotation.x=-1.4);p.userData.arms.forEach(a=>a.rotation.x=-0.6);});
      resetP(R);sitPose(R);R.scale.setScalar(0.66);R.position.set(0,-0.6,0.05);R.rotation.y=0;R.userData.legs.forEach(l=>l.rotation.x=-1.4);rface(R,t>R2.t0&&t<R2.t1&&Math.sin(t*18)>0?'open':'smile');
      if(t>C3.t0-0.1&&t<FL){const u=C[2].userData;u.head.rotation.z=0.3;eyesK(C[2],1.0);showB(q3,t,C3.t0,FL)}else scaleBubble(q3,0);
      if(t>C3.t1&&t<FL)C.forEach((p,i)=>{if(i!==2)p.userData.head.rotation.y=(seat[i]<seat[2]?0.5:-0.5)});
      if(t>BK&&t<DE.t0)C.forEach((p,i)=>{p.userData.head.rotation.y=Math.sin(t*1.5+i)*0.3});
      // INTP4가 창밖(뒤쪽 아래)을 봄 → 다 같이 천천히 고개 돌림
      if(t>DE.t0-0.4){const u=C[3].userData;u.head.rotation.y=-1.2;u.head.rotation.x=0.3}
      lip(C[2],t,speak(4,t,'c_'),2);lip(C[3],t,speak(4,t,'d_'),3);
      if(t>TU){C.forEach((p,i)=>{if(i===3)return;const k=ease((t-TU-i*0.12)/0.9);p.userData.head.rotation.y=-1.2*k;p.userData.head.rotation.x=0.3*k});scaleBubble(rq,pop((t-TU-0.6)/0.25));R.userData.head.rotation.y=-0.4}else scaleBubble(rq,0);
      if(t>TU+0.8){smk.material.opacity=0}
      chipPop(ck,t,BK-1.0);if(t<FL+1.2)ck.style.opacity=0;if(t>TU)ck.style.opacity=0;
      chipPop(ck3,t,CH);if(t<CH)ck3.style.opacity=0;
      if(t<DE.t0-0.4){cam.position.set(0.5,30+0.6,11.8);cam.lookAt(0.1,30+0.1,0)}
      else{const c=ease((t-DE.t0+0.4)/1.6);cam.position.set(0.5+c*2.0,30+0.6+c*1.0,11.8+c*2.6);cam.lookAt(0.1-c*2.0,30+0.1-c*3.2,-c*3.5)}
    }else{
      const k=(t-FL)/(BK-FL);const n=Math.min(3,Math.floor((t-FL-0.4)/0.28)+1);const fk=clamp01((t-FL-1.3)/0.7);
      if(Math.abs(t-lastT)>0.001){drawTally(Math.max(0,n),fk);lastT=t}
      bgEl.style.background='linear-gradient(#7fc6ef,#c9eef6 55%,#eafaf8)';
      chipPop(ck,t,FL+1.2);
      cam.position.set(200,1.7,9.2-ease(k)*0.8);cam.lookAt(200,1.6,0)}
    const ek=clamp01((t-CD)/0.3);dim.style.opacity=ek*0.78;
    e1.style.opacity=ek;e1.style.transform=`scale(${pop((t-CD)/0.35)})`;e2.style.opacity=clamp01((t-CD-0.3)/0.2);e2.style.transform=`scale(${pop((t-CD-0.3)/0.35)})`;
    if(t>CD){ck3.style.opacity=0;ck.style.opacity=0}
    caption(4,t,CD);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';document.getElementById('c').style.filter='none';bgEl.style.filter='none';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
