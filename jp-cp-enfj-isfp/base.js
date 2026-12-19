
// ---------- 궁합편 공용 (한 커플: ENFJ 남 · ISFP 여) ----------
const S=[];
const skinMat=(c)=>new THREE.MeshLambertMaterial({color:c,emissive:0x2a1a10});
const smoothM=(c)=>new THREE.MeshLambertMaterial({color:c});
const SKIN_P=0xffe3cf;
function hideDefaultFace(h){h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;
  if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false})}
function hairBob(h,m){
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(0.95,0.2,0.42);bang.position.set(0,0.385,0.145);h.add(bang);
  const bob=new THREE.Mesh(new THREE.SphereGeometry(0.268,40,24,Math.PI*0.82,Math.PI*1.36,0,Math.PI*0.78),m);bob.position.y=0.25;bob.scale.set(1.06,1,1.02);h.add(bob);
  for(const [i,c] of [0x7fe3b4,0xffffff].entries()){const b=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.025,0.025),smoothM(c));b.position.set(0.13+i*0.02,0.43-i*0.045,0.18);b.rotation.z=-0.5;h.add(b)}}
function cardigan(u,inner){const f=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.6,0.02),lamb(inner));f.position.set(0,0.32,0.165);u.hip.add(f);
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.018,8,6),lamb(0xffffff));b.position.set(0.1,0.5-i*0.15,0.168);u.hip.add(b)}}
function addShadow(p){const s=new THREE.Mesh(new THREE.CircleGeometry(0.36,24),shMat);s.rotation.x=-Math.PI/2;s.position.y=0.012;p.add(s);p.userData.sh=s}
function mkW(){ // ISFP 여자: 검정 턱선 단발 + 민트/흰 핀, 흰 티 + 민트 가디건 + 연청 치마 (ISFP×ISFP편 디자인)
  const p=makePerson(rng(31),{shirt:0x9df2c8,pants:SKIN_P});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(SKIN_P);u.arms.forEach(a=>a.children[1].material=lamb(SKIN_P));
  h.children[1].visible=false;hideDefaultFace(h);u.hip.children[0].scale.x=0.9;
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.03,12,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.155,0.24);om.visible=false;h.add(om);u.oh=om;
  hairBob(h,smoothM(0x1e1a1c));
  cardigan(u,0xffffff);
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(0xa9c8ea));skirt.position.y=-0.14;u.hip.add(skirt);
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;addShadow(p);
  return p}
function wFace(p,mode){const u=p.userData;u.smile.visible=mode==='smile';u.frown.visible=mode==='frown'||mode==='puff';u.oh.visible=mode==='oh';
  u.ck.forEach(c=>{c.scale.setScalar(mode==='puff'?1.8:1);c.material.opacity=mode==='puff'?0.95:0.75})}
function mkCat(col=0xf2a65a){ // 고양이(+x를 봄)
  const g=new THREE.Group();const sm=smoothM(col),wh=smoothM(0xfff4e6);
  const body=new THREE.Mesh(new THREE.SphereGeometry(0.2,24,16),sm);body.scale.set(1.55,0.95,0.95);body.position.y=0.3;g.add(body);
  const belly=new THREE.Mesh(new THREE.SphereGeometry(0.15,16,12),wh);belly.scale.set(1.5,0.7,0.9);belly.position.set(0.05,0.22,0);g.add(belly);
  const head=new THREE.Group();head.position.set(0.3,0.48,0);g.add(head);
  const hm=new THREE.Mesh(new THREE.SphereGeometry(0.155,28,20),sm);head.add(hm);
  const mz=new THREE.Mesh(new THREE.SphereGeometry(0.07,16,12),wh);mz.scale.set(0.6,0.7,1.2);mz.position.set(0.12,-0.05,0);head.add(mz);
  for(const sz of[-1,1]){const e=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.12,4),lamb(col));e.position.set(0,0.14,sz*0.08);e.rotation.x=sz*0.25;head.add(e);
    const ey=new THREE.Mesh(new THREE.SphereGeometry(0.022,10,8),basic(0x1a1a1a));ey.scale.set(0.5,1.2,1);ey.position.set(0.135,0.03,sz*0.06);head.add(ey)}
  const ns=new THREE.Mesh(new THREE.SphereGeometry(0.014,8,6),basic(0xe58aa0));ns.position.set(0.16,-0.02,0);head.add(ns);
  const mo=new THREE.Mesh(new THREE.SphereGeometry(0.03,12,10),basic(0x7a2a3a));mo.scale.set(0.4,0.1,1);mo.position.set(0.15,-0.07,0);head.add(mo);
  const legs=[];for(const [x,z] of [[0.18,0.09],[0.18,-0.09],[-0.18,0.09],[-0.18,-0.09]]){const l=new THREE.Group();l.position.set(x,0.22,z);const lm=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.22,8),sm);lm.position.y=-0.11;l.add(lm);g.add(l);legs.push(l)}
  const tail=new THREE.Group();tail.position.set(-0.28,0.36,0);g.add(tail);const tm=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.025,0.4,8),sm);tm.position.y=0.18;tail.add(tm);tail.rotation.z=0.5;
  g.userData={head,legs,tail,mouth:mo};return g}
function catWalk(c,ph){c.userData.legs.forEach((l,i)=>l.rotation.z=Math.sin(ph+(i%2?Math.PI:0)+(i>1?Math.PI:0))*0.5);c.userData.tail.rotation.z=0.5+Math.sin(ph*0.5)*0.25}
function catStill(c){c.userData.legs.forEach(l=>l.rotation.z=0)}
function cloudSprite(text,tint,size,fg='#4a4a5a'){
  const fs=60;const c=document.createElement('canvas'),ctx=c.getContext('2d');ctx.font=`900 ${fs}px ${FONT}`;
  const tw=ctx.measureText(text).width;const w=Math.max(280,tw+130),h=210;c.width=w+20;c.height=h+20;ctx.translate(10,10);
  const puffs=[[0.15,0.6,0.34],[0.32,0.38,0.4],[0.5,0.34,0.42],[0.68,0.36,0.42],[0.86,0.58,0.34],[0.5,0.66,0.38],[0.28,0.7,0.3],[0.72,0.72,0.3]];
  ctx.fillStyle='rgba(0,0,0,0.18)';for(const[a,b,r2]of puffs){ctx.beginPath();ctx.arc(a*w,b*h+6,r2*h,0,7);ctx.fill()}
  ctx.fillStyle=tint;for(const[a,b,r2]of puffs){ctx.beginPath();ctx.arc(a*w,b*h,r2*h,0,7);ctx.fill()}
  ctx.fillStyle=tint;ctx.beginPath();ctx.roundRect(w*0.05,h*0.33,w*0.9,h*0.5,40);ctx.fill();
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${fs}px ${FONT}`;ctx.fillText(text,w/2,h*0.58);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.center.set(0.5,0);s.scale.set(c.width*size,c.height*size,1);s.userData.base=[c.width*size,c.height*size];return s}
const bW=(txt,o={})=>makeBubble(txt,{...WB,fs:o.fs||64,size:o.size||0.0026});
function el(html){const d=document.createElement('div');d.innerHTML=html;const n=d.firstElementChild;ui.appendChild(n);return n}
function popEl(e,t,t0,base=''){e.style.transform=`${base}scale(${pop((t-t0)/0.3)})`;e.style.opacity=clamp01((t-t0)/0.08)}
function hop(t,a,b,h){const k=clamp01((t-a)/(b-a));return Math.sin(k*Math.PI)*h}
function holdObj(p,side,obj,y=-0.62,z=0.12){obj.position.set(0,y,z);p.userData.arms[side].add(obj);return obj}
function phoneMesh(){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(0.16,0.3,0.03),lamb(0x2a2a33)));const s=new THREE.Mesh(new THREE.PlaneGeometry(0.13,0.26),basic(0xbfe8ff));s.position.z=0.017;g.add(s);return g}
function drop(){const d=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),new THREE.MeshBasicMaterial({color:0x8fd3ff}));d.scale.set(0.8,1.3,0.8);return d}
function stool(scene,x,z,col=0x8a6a4a,hh=0.5){const s=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,0.5),lamb(col));s.position.set(x,hh,z);scene.add(s);
  const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,hh,0.08),lamb(0x55555f));l.position.set(x,hh/2,z);scene.add(l);return s}
function sofa(scene,x,z,col=0xa8c8e8,w=2.6){const g=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(w,0.45,0.85),lamb(col));seat.position.y=0.3;g.add(seat);
  const sb=new THREE.Mesh(new THREE.BoxGeometry(w,0.7,0.2),lamb(new THREE.Color(col).multiplyScalar(0.9).getHex()));sb.position.set(0,0.85,-0.34);g.add(sb);
  for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.6,0.85),lamb(new THREE.Color(col).multiplyScalar(0.9).getHex()));a.position.set(s*(w/2-0.1),0.5,0);g.add(a)}
  g.position.set(x,0,z);scene.add(g);contact(scene,x,z,w*0.55,0.6);return g}
function bed(scene,x,z,col=0x9df2c8,w=1.9){const g=new THREE.Group();const fr=new THREE.Mesh(new THREE.BoxGeometry(w,0.4,2.3),lamb(0xb08a62));fr.position.y=0.2;g.add(fr);
  const mat=new THREE.Mesh(new THREE.BoxGeometry(w-0.06,0.18,2.2),lamb(0xfffaf2));mat.position.y=0.49;g.add(mat);
  const bl=new THREE.Mesh(new THREE.BoxGeometry(w-0.02,0.1,1.2),lamb(col));bl.position.set(0,0.6,0.5);g.add(bl);
  for(const sx of[-0.45,0.45]){const pil=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.14,0.4),lamb(0xffffff));pil.position.set(sx*w/1.9,0.65,-0.85);g.add(pil)}
  const hb=new THREE.Mesh(new THREE.BoxGeometry(w,1.0,0.12),lamb(0x9a7552));hb.position.set(0,0.7,-1.15);g.add(hb);
  g.position.set(x,0,z);scene.add(g);contact(scene,x,z,1.2,1.4);return g}
function table(scene,x,z,w=1.3,d=0.9,hh=0.78,col=0xffffff){const g=new THREE.Group();const top=new THREE.Mesh(new THREE.BoxGeometry(w,0.06,d),lamb(col));top.position.y=hh;g.add(top);
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,hh,0.06),lamb(0x8a6a4a));l.position.set(sx*(w/2-0.06),hh/2,sz*(d/2-0.06));g.add(l)}
  g.position.set(x,0,z);scene.add(g);contact(scene,x,z,w*0.6,d*0.6);return g}
function mug(col=0xffffff){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.13,14),lamb(col));c.position.y=0.065;g.add(c);
  const cf=new THREE.Mesh(new THREE.CircleGeometry(0.062,14),lamb(0x7a4a2a));cf.rotation.x=-Math.PI/2;cf.position.y=0.125;g.add(cf);
  const hd=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.012,6,12),lamb(col));hd.position.set(0.08,0.07,0);g.add(hd);return g}
function suitcase(col=0x4a5aa8,s=1){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.75,0.3),lamb(col));b.position.y=0.42;g.add(b);
  for(const sx of[-1,1]){const r=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.75,0.31),lamb(new THREE.Color(col).multiplyScalar(0.75).getHex()));r.position.set(sx*0.15,0.42,0);g.add(r)}
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.04,0.04),lamb(0x222222));hd.position.set(0,0.82,0);g.add(hd);
  for(const sx of[-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.04,10),lamb(0x222222));w.rotation.x=Math.PI/2;w.position.set(sx*0.2,0.035,0);g.add(w)}
  g.scale.setScalar(s);return g}
function openCase(col=0x4a5aa8){ // 바닥에 펼친 캐리어(뚜껑 힌지 그룹)
  const g=new THREE.Group();const dk=new THREE.Color(col).multiplyScalar(0.8).getHex();
  const base=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.18,0.55),lamb(col));base.position.y=0.09;g.add(base);
  const inn=new THREE.Mesh(new THREE.BoxGeometry(0.68,0.02,0.48),lamb(0xdfe4f5));inn.position.y=0.175;g.add(inn);
  const lid=new THREE.Group();lid.position.set(0,0.18,-0.275);g.add(lid);const lm=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.06,0.55),lamb(dk));lm.position.set(0,0.03,0.275);lid.add(lm);
  g.userData.lid=lid;return g}
function ecoBag(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.46,0.12),lamb(0xf2ead8));b.position.y=0.23;g.add(b);
  const pr=new THREE.Mesh(new THREE.CircleGeometry(0.08,16),basic(0x7fe3b4));pr.position.set(0,0.24,0.061);g.add(pr);
  for(const sx of[-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.012,6,14,Math.PI),lamb(0xd8ccb2));h.position.set(sx*0.1,0.46,0);g.add(h)}return g}
function filmCam(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.12,0.07),lamb(0xf4f0e6));g.add(b);const t=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.04,0.075),lamb(0x3a3a40));t.position.y=0.04;g.add(t);
  const l=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.05,14),lamb(0x22222a));l.rotation.x=Math.PI/2;l.position.set(0.02,-0.01,0.05);g.add(l);return g}
function steamPuffs(scene,x,y,z,n=3){const a=[];for(let i=0;i<n;i++){const s=glowSprite('rgba(255,255,255,1)',0.25);s.material.opacity=0.5;scene.add(s);a.push({s,ph:i/n})}
  return t=>a.forEach(q=>{const k=(t*0.5+q.ph)%1;q.s.position.set(x+Math.sin(k*6+q.ph*9)*0.05,y+k*0.5,z);q.s.material.opacity=0.55*(1-k);q.s.scale.setScalar(0.2+k*0.25)})}
function renderSplit(sT,camT,sB,camB){const hd=H/2;renderer.setScissorTest(true);
  renderer.setViewport(0,hd,W,hd);renderer.setScissor(0,hd,W,hd);renderer.render(sT,camT);
  renderer.setViewport(0,0,W,hd);renderer.setScissor(0,0,W,hd);renderer.render(sB,camB);
  renderer.setScissorTest(false);renderer.setViewport(0,0,W,H)}
function titleUI(){
  ui.innerHTML=`<div class="tag">相性編</div><div class="title1 out" style="font-size:118px;top:285px;letter-spacing:-2px"><span style="color:${C_E}">ENFJ</span><span style="font-size:76px">彼氏</span>×<span style="color:${C_W}">ISFP</span><span style="font-size:76px">彼女</span></div><div class="title2 out" style="font-size:124px;top:415px;color:#fff">カップルなら？</div>`;
  return [ui.querySelector('.tag'),ui.querySelector('.title1'),ui.querySelector('.title2')]}
// ---- 사진 그림 (ISFP가 보낸 사진 · 여행 사진 · 앨범에서 다시 씀) ----
