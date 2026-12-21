
// ---------- 궁합편 공용 (한 커플: INTJ 남 · ISFP 여) ----------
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
function mkJ(){ // INTJ 남자 (#015 디자인): 남색 셔츠, 단정한 옆가르마, 얇은 안경, 무표정
  const p=makePerson(rng(77),{shirt:0x4a5aa8,pants:0x2c3040});const u=p.userData,h=u.head;
  h.children[1].visible=false;const m=smooth(0x1d1d26);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.3;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.264,40,24,Math.PI,Math.PI,0,Math.PI*0.6),m);bk.position.y=0.25;h.add(bk);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(0.95,0.24,0.42);bang.position.set(0.05,0.425,0.13);bang.rotation.z=0.22;h.add(bang);
  const gm=lamb(0x22222a);
  for(const sx of[-1,1]){const ring=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.011,8,24),gm);ring.position.set(sx*0.09,0.25,0.258);h.add(ring)}
  const br=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.011,0.011),gm);br.position.set(0,0.26,0.262);h.add(br);
  for(const sx of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.016,0.012),lamb(0x1d1d26));b.position.set(sx*0.09,0.335,0.24);h.add(b)}
  const mo=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.012,0.01),basic(0x8a4a4a));mo.position.set(0,0.15,0.248);h.add(mo);u.mouth=mo;
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.032,0.009,8,16,Math.PI),basic(0x8a4a4a));sm.rotation.z=Math.PI;sm.position.set(0,0.162,0.246);sm.visible=false;h.add(sm);u.smile=sm;
  const col=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.06,0.05),lamb(0xffffff));col.position.set(0,0.62,0.15);u.hip.add(col);
  u.cheeks=h.children.filter(c=>c.material&&c.material.isMeshBasicMaterial&&c.material.color.getHex()===0xf2a3a3);u.cheeks.forEach(c=>c.visible=false);
  addShadow(p);return p}
function jSmile(p,on){p.userData.smile.visible=on;p.userData.mouth.visible=!on}
function jBlush(p,on){p.userData.cheeks.forEach(c=>{c.visible=on;c.scale.set(1.3,1.5,1)})}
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
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${fs}px ${FONT}`;ctx.fillText(text,w/2,h*0.55);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.center.set(0.5,0);s.scale.set(c.width*size,c.height*size,1);s.userData.base=[c.width*size,c.height*size];return s}
const bJ=(txt,o={})=>makeBubble(txt,{...JB,fs:o.fs||64,size:o.size||0.0026});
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
  ui.innerHTML=`<div class="tag">WHAT IF</div><div class="title1 out" style="font-size:132px;top:330px;letter-spacing:-4px"><span style="color:${C_J}">INTJ</span><span style="font-size:90px">♂</span>×<span style="color:${C_W}">ISFP</span><span style="font-size:90px">♀</span></div><div class="title2 out" style="font-size:112px;top:510px;color:#fff">were a couple?</div>`;
  return [ui.querySelector('.tag'),ui.querySelector('.title1'),ui.querySelector('.title2')]}
// ---- 사진 그림 (ISFP가 보낸 사진 · 여행 사진 · 앨범에서 다시 씀) ----
function heartPath(x,cx,cy,s){x.beginPath();x.moveTo(cx,cy+s*0.35);x.bezierCurveTo(cx-s*1.1,cy-s*0.35,cx-s*0.45,cy-s*1.05,cx,cy-s*0.45);x.bezierCurveTo(cx+s*0.45,cy-s*1.05,cx+s*1.1,cy-s*0.35,cx,cy+s*0.35);x.closePath()}
function drawPic(kind,x,w,h){
  const g=(a,b)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);x.fillStyle=gr;x.fillRect(0,0,w,h)};
  const circ=(cx,cy,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()};
  if(kind==='cloud'){g('#6fb3f2','#cfe8ff');x.fillStyle='#fff';x.shadowColor='rgba(255,255,255,.8)';x.shadowBlur=w*0.05;heartPath(x,w*0.5,h*0.55,w*0.36);x.fill();x.shadowBlur=0;
    circ(w*0.18,h*0.86,w*0.1,'#fff');circ(w*0.3,h*0.9,w*0.12,'#fff');circ(w*0.82,h*0.88,w*0.11,'#fff')}
  else if(kind==='cat'){g('#f6e6cf','#e9d3b4');x.fillStyle='#c9a77a';x.fillRect(0,h*0.78,w,h);
    x.fillStyle='#f2a65a';x.beginPath();x.moveTo(w*0.28,h*0.32);x.lineTo(w*0.34,h*0.12);x.lineTo(w*0.44,h*0.28);x.fill();x.beginPath();x.moveTo(w*0.72,h*0.32);x.lineTo(w*0.66,h*0.12);x.lineTo(w*0.56,h*0.28);x.fill();
    circ(w*0.5,h*0.45,w*0.25,'#f2a65a');circ(w*0.5,h*0.53,w*0.11,'#fff4e6');circ(w*0.41,h*0.42,w*0.03,'#222');circ(w*0.59,h*0.42,w*0.03,'#222');circ(w*0.5,h*0.5,w*0.018,'#e58aa0');
    x.strokeStyle='#5a3a2a';x.lineWidth=w*0.008;for(const s of[-1,1])for(const d of[-0.03,0.02]){x.beginPath();x.moveTo(w*(0.5+s*0.08),h*(0.52+d));x.lineTo(w*(0.5+s*0.24),h*(0.5+d*2));x.stroke()}
    circ(w*0.5,h*0.9,w*0.2,'#f2a65a')}
  else if(kind==='cup'){g('#ffe3ec','#ffd0de');x.fillStyle='#fff';x.fillRect(0,h*0.72,w,h);x.fillStyle='#9df2c8';x.beginPath();x.moveTo(w*0.3,h*0.32);x.lineTo(w*0.7,h*0.32);x.lineTo(w*0.65,h*0.74);x.lineTo(w*0.35,h*0.74);x.fill();
    x.strokeStyle='#9df2c8';x.lineWidth=w*0.04;x.beginPath();x.arc(w*0.72,h*0.5,w*0.08,-1.3,1.3);x.stroke();
    for(let i=0;i<5;i++){const a=i/5*Math.PI*2;circ(w*0.5+Math.cos(a)*w*0.05,h*0.5+Math.sin(a)*w*0.05,w*0.035,'#fff')}circ(w*0.5,h*0.5,w*0.025,'#ffd84d')}
  else if(kind==='leaf'){g('#fff4c9','#ffe39a');x.fillStyle='#e8503a';x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?w*0.14:w*0.32;x.lineTo(w*0.5+Math.cos(a)*r,h*0.46+Math.sin(a)*r)}x.closePath();x.fill();
    x.strokeStyle='#a8322a';x.lineWidth=w*0.02;x.beginPath();x.moveTo(w*0.5,h*0.46);x.lineTo(w*0.5,h*0.85);x.stroke()}
  else if(kind==='bung'){g('#fff3dc','#ffe6bd');x.fillStyle='#fff';circ(w*0.5,h*0.6,w*0.38,'#ffffff');
    x.fillStyle='#d9962f';x.beginPath();x.ellipse(w*0.46,h*0.55,w*0.3,h*0.16,0,0,7);x.fill();x.beginPath();x.moveTo(w*0.72,h*0.55);x.lineTo(w*0.92,h*0.4);x.lineTo(w*0.92,h*0.7);x.fill();
    circ(w*0.26,h*0.5,w*0.03,'#5a3a1a');x.strokeStyle='#b8761f';x.lineWidth=w*0.015;for(let i=0;i<4;i++){x.beginPath();x.arc(w*(0.4+i*0.08),h*0.55,w*0.06,-1,1);x.stroke()}}
  else if(kind==='sea'){g('#8fd0ff','#e8f6ff');circ(w*0.75,h*0.25,w*0.09,'#fff1a8');x.fillStyle='#3d8fd6';x.fillRect(0,h*0.5,w,h*0.3);x.fillStyle='#6ab6f0';for(let i=0;i<4;i++)x.fillRect(0,h*(0.55+i*0.06),w,h*0.015);x.fillStyle='#f2dfb0';x.fillRect(0,h*0.8,w,h)}
  else if(kind==='intj'){g('#ffe9c9','#ffd6a8');x.fillStyle='#4a5aa8';x.fillRect(w*0.2,h*0.78,w*0.6,h);circ(w*0.5,h*0.48,w*0.25,'#f3cfae');
    x.fillStyle='#1d1d26';x.beginPath();x.arc(w*0.5,h*0.44,w*0.26,Math.PI*1.05,Math.PI*1.95);x.fill();
    x.strokeStyle='#22222a';x.lineWidth=w*0.012;for(const s of[-1,1]){x.beginPath();x.arc(w*(0.5+s*0.09),h*0.48,w*0.055,0,7);x.stroke()}
    x.strokeStyle='#8a4a4a';x.lineWidth=w*0.018;x.beginPath();x.arc(w*0.5,h*0.56,w*0.06,0.3,Math.PI-0.3);x.stroke();
    x.fillStyle='rgba(255,150,170,.6)';circ(w*0.36,h*0.56,w*0.035,'rgba(255,150,170,.6)');circ(w*0.64,h*0.56,w*0.035,'rgba(255,150,170,.6)')}
  else if(kind==='food'){g('#e8f7ee','#d0efdc');circ(w*0.5,h*0.55,w*0.36,'#fff');circ(w*0.5,h*0.55,w*0.27,'#ffcf6b');circ(w*0.43,h*0.5,w*0.06,'#e8503a');circ(w*0.58,h*0.6,w*0.06,'#7fbf5a')}
  else if(kind==='cuthead'||kind==='cutfeet'||kind==='idphoto'||kind==='sunset'){
    const girl=(cx,top,sc,sil,v)=>{const c=sil?'#3a2a3a':null;
      x.fillStyle=c||'#a9c8ea';x.beginPath();x.moveTo(cx-sc*0.42,top+sc*1.55);x.lineTo(cx+sc*0.42,top+sc*1.55);x.lineTo(cx+sc*0.3,top+sc*1.15);x.lineTo(cx-sc*0.3,top+sc*1.15);x.fill();
      x.fillStyle=c||'#ffe3cf';x.fillRect(cx-sc*0.22,top+sc*1.55,sc*0.12,sc*0.6);x.fillRect(cx+sc*0.1,top+sc*1.55,sc*0.12,sc*0.6);
      x.fillStyle=c||'#9df2c8';x.fillRect(cx-sc*0.32,top+sc*0.62,sc*0.64,sc*0.56);x.fillStyle=c||'#ffffff';if(!sil)x.fillRect(cx-sc*0.07,top+sc*0.62,sc*0.14,sc*0.56);
      if(v){x.fillStyle=c||'#9df2c8';x.save();x.translate(cx+sc*0.3,top+sc*0.68);x.rotate(-0.5);x.fillRect(0,-sc*0.5,sc*0.13,sc*0.5);x.restore();
        x.fillStyle=c||'#ffe3cf';x.beginPath();x.arc(cx+sc*0.55,top+sc*0.22,sc*0.07,0,7);x.fill()}
      x.fillStyle=c||'#ffe3cf';x.beginPath();x.arc(cx,top+sc*0.32,sc*0.3,0,7);x.fill();
      x.fillStyle=c||'#1e1a1c';x.beginPath();x.arc(cx,top+sc*0.27,sc*0.32,Math.PI*0.95,Math.PI*2.05);x.fill();x.fillRect(cx-sc*0.33,top+sc*0.25,sc*0.1,sc*0.28);x.fillRect(cx+sc*0.23,top+sc*0.25,sc*0.1,sc*0.28);
      if(!sil){circ(cx-sc*0.1,top+sc*0.36,sc*0.035,'#2a1a14');circ(cx+sc*0.1,top+sc*0.36,sc*0.035,'#2a1a14');circ(cx-sc*0.17,top+sc*0.44,sc*0.045,'rgba(255,150,170,.7)');circ(cx+sc*0.17,top+sc*0.44,sc*0.045,'rgba(255,150,170,.7)');
        x.strokeStyle='#d8506e';x.lineWidth=sc*0.025;x.beginPath();x.arc(cx,top+sc*0.45,sc*0.05,0.2,Math.PI-0.2);x.stroke()}};
    if(kind==='cuthead'){g('#fff3e6','#ffe0ea');circ(w*0.3,h*0.5,w*0.25,'#c9e8ff');girl(w*0.52,-h*0.38,w*0.62,false,true)}
    else if(kind==='cutfeet'){x.save();x.translate(w/2,h/2);x.rotate(0.22);x.translate(-w/2,-h/2);g('#fff3e6','#d9f7e6');girl(w*0.5,h*0.05,w*0.95,false,true);x.restore()}
    else if(kind==='idphoto'){g('#dce9f7','#dce9f7');girl(w*0.5,h*0.16,w*0.68,false,false)}
    else{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ff8a7a');gr.addColorStop(0.55,'#ffc07a');gr.addColorStop(0.62,'#ffd9a0');gr.addColorStop(1,'#6a7fc0');x.fillStyle=gr;x.fillRect(0,0,w,h);
      circ(w*0.62,h*0.6,w*0.13,'#fff2b8');const gl=x.createRadialGradient(w*0.62,h*0.6,0,w*0.62,h*0.6,w*0.5);gl.addColorStop(0,'rgba(255,240,190,.8)');gl.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=gl;x.fillRect(0,0,w,h);
      x.fillStyle='#e8a070';x.fillRect(0,h*0.9,w,h);girl(w*0.42,h*0.12,w*0.62,true,true);
      x.fillStyle='rgba(255,255,255,.35)';[[0.75,0.45,0.04],[0.85,0.35,0.025],[0.95,0.25,0.015]].forEach(([a,b2,rr2])=>{x.beginPath();x.arc(w*a,h*b2,w*rr2,0,7);x.fill()})}
  }
}
function picCanvas(kind,w=300,h=220){const c=document.createElement('canvas');c.width=w;c.height=h;drawPic(kind,c.getContext('2d'),w,h);return c}

// ---------- S0: 첫 데이트 카페 창가 — "5년 뒤에 뭐 하고 싶어요?" / '(…what for dinner?)' / 고양이한테 짐 ----------
S[0]=()=>{
  const r=rng(2001);
  bgEl.style.background='linear-gradient(#8fc8f5,#d6ecff 60%,#f2f8ff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.55,dir:1.2,dpos:[3,9,7]});
  // 바닥(나무)
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,8),texMat(plankTex('#c89c74','rgba(90,55,30,0.35)','p0'),8,3));fl.rotation.x=-Math.PI/2;fl.position.z=2.4;scene.add(fl);
  // 창 뚫린 벽 (z=-1.6), 창: x -2~2, y 0.9~2.7
  const wm=new THREE.MeshLambertMaterial({color:0xf6e3cc});const WZ=-1.6;
  const wp=(x,y,w,h)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.2),wm);m.position.set(x,y,WZ);scene.add(m)};
  wp(-4.5,2.5,5,5);wp(4.5,2.5,5,5);wp(0,0.45,4,0.9);wp(0,3.85,4,2.3);
  const wa=new THREE.Mesh(new THREE.BoxGeometry(20,0.9,0.05),lamb(0xb9d8c8));wa.position.set(0,0.45,WZ+0.12);scene.add(wa);
  const fr=lamb(0xffffff);[[0,0.9,4.2,0.1],[0,2.7,4.2,0.1],[-2.05,1.8,0.1,1.9],[2.05,1.8,0.1,1.9],[0,1.8,0.06,1.8]].forEach(([x,y,w,h])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.16),fr);m.position.set(x,y,WZ);scene.add(m)});
  const sill=new THREE.Mesh(new THREE.BoxGeometry(4.3,0.08,0.5),lamb(0xffffff));sill.position.set(0,0.88,WZ-0.3);scene.add(sill);
  // 창밖: 바깥 창턱(고양이 길) + 거리
  const ledge=new THREE.Mesh(new THREE.BoxGeometry(14,0.1,0.45),lamb(0xd9cfc0));ledge.position.set(0,0.86,WZ-0.45);scene.add(ledge);
  const og=new THREE.Mesh(new THREE.PlaneGeometry(60,30),lamb(0xa9c49a));og.rotation.x=-Math.PI/2;og.position.set(0,-0.6,-14);scene.add(og);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(60,3),lamb(0x8a8f98));road.rotation.x=-Math.PI/2;road.position.set(0,-0.58,-6);scene.add(road);
  for(let i=0;i<5;i++){const b=makeBuilding(r,3,5+r()*4,3,{lit:0});b.position.set(-8+i*4,b.position.y-0.6,-10);scene.add(b)}
  for(const x of[-3.5,0.5,4]){tree(scene,x,-4.5,1.1)}
  // 실내 소품
  pendant(scene,0,2.95,-0.5);pottedPlant(scene,-1.8,-1.2,1.1);pottedPlant(scene,1.9,-1.25,0.9,0xe8c86a);
  wallFrame(scene,-3.2,2.1,WZ+0.11,0.7,0.9,artSun);wallFrame(scene,3.2,2.1,WZ+0.11,0.7,0.9,artWave);
  table(scene,0,-0.55,1.0,0.8,0.78,0xffffff);
  const m1=mug(0xffffff);m1.position.set(-0.22,0.81,-0.5);scene.add(m1);const m2=mug(0x9df2c8);m2.position.set(0.22,0.81,-0.6);scene.add(m2);
  const stA=steamPuffs(scene,-0.22,0.98,-0.5,3),stB=steamPuffs(scene,0.22,0.98,-0.6,3);
  stool(scene,-0.85,-0.55,0x5a5f88,0.5);stool(scene,0.85,-0.55,0x7fc9a8,0.42);
  const J=mkJ();J.position.set(-0.85,0,-0.55);J.rotation.y=Math.PI/2;sitPose(J);scene.add(J);
  const Wm=mkW();Wm.position.set(0.85,0,-0.55);Wm.rotation.y=-Math.PI/2;sitPose(Wm);Wm.userData.hip.position.y=0.56;scene.add(Wm);
  const cat=mkCat();cat.scale.setScalar(1.15);scene.add(cat);
  const q=bJ('Your 5-year plan?',{size:0.0022});q.position.set(-0.45,2.0,-0.55);scene.add(q);
  const map=labelSprite('1 yr → 3 yrs → 5 yrs ★',{bg:'#26307a',fg:'#ffffff',fs:56,size:0.0022});map.center.set(0.5,0);map.position.set(-0.45,2.32,-0.55);scene.add(map);
  const th=cloudSprite('(…what for dinner?)',WB.bg,0.0026,WB.fg);th.position.set(0.45,1.62,-0.55);scene.add(th);
  const oh=bW('Ooh, a cat!!',{fs:72,size:0.0026});scene.add(oh);
  const zz=bJ('…',{fs:72,size:0.003});scene.add(zz);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const [tag,t1,t2]=titleUI();
  const ch=chip('1 five-year question · lost to a cat in 3 sec',230);ch.style.fontSize='46px';
  const Q=capAt(0,1)+0.1,TH=capAt(0,2)+0.2,C3=capAt(0,3),CAT=C3-0.6,OH=C3+0.55,YAWN=C3+1.6,SM=C3+2.05,CH=C3+1.1;
  ev(0,0.0,'pop',0.5);ev(0,Q,'pop');ev(0,Q+0.5,'ping',0.6);ev(0,TH,'boing',0.8);ev(0,CAT,'meow',0.9);ev(0,OH,'gasp');ev(0,OH+0.1,'steps',0.6);ev(0,CH,'ping');ev(0,YAWN,'meow2',0.8);ev(0,SM,'sparkle',0.6);
  return t=>{
    stA(t);stB(t);
    const tout=clamp01((t-(Q-0.4))/0.25);
    tag.style.transform=`translateX(-50%) scale(${pop(t/0.3)})`;tag.style.opacity=1-tout;
    t1.style.transform=`scale(${pop((t-0.1)/0.35)})`;t1.style.opacity=clamp01((t-0.1)/0.1)*(1-tout);
    t2.style.transform=`scale(${pop((t-0.35)/0.4)})`;t2.style.opacity=clamp01((t-0.35)/0.1)*(1-tout);
    const ju=J.userData,wu=Wm.userData;
    // INTJ: 진지하게 질문(손 깍지) → 고양이 쪽으로 고개
    ju.arms.forEach(a=>a.rotation.x=-1.25);ju.arms[0].rotation.z=0.25;ju.arms[1].rotation.z=-0.25;
    scaleBubble(q,t<TH?pop((t-Q)/0.25):0);scaleBubble(map,t<TH+0.2?pop((t-Q-0.5)/0.25):0);
    // ISFP: 대답 대신 생각 구름
    wu.head.rotation.z=t>TH&&t<OH?Math.sin((t-TH)*3)*0.12:0;wFace(Wm,t>TH&&t<OH?'frown':'smile');
    scaleBubble(th,t>TH&&t<OH?pop((t-TH)/0.3):0);
    // 고양이: 바깥 창턱을 걸어옴 → 멈춤 → 하품
    const ck=clamp01((t-CAT)/1.3);cat.position.set(-3.2+ease(ck)*3.2,0.91,WZ-0.45);cat.rotation.y=0;
    if(t>CAT&&ck<1)catWalk(cat,t*9);else catStill(cat);
    cat.userData.head.rotation.y=t>YAWN-0.6?-0.9:0;
    const yk=t>YAWN?Math.sin(clamp01((t-YAWN)/0.9)*Math.PI):0;cat.userData.mouth.scale.set(0.4+yk*0.6,0.1+yk*1.3,1);cat.userData.head.rotation.z=yk*0.25;
    if(t>OH){const k=ease((t-OH)/0.5);Wm.position.set(0.85-0.5*k,0,-0.55-0.55*k);Wm.rotation.y=-Math.PI/2-k*Math.PI/2;
      if(k<1){standPose(Wm);walkPose(Wm,t*10,0.3)}else{standPose(Wm);armUp(Wm,0,0.6);armUp(Wm,1,0.6);wu.arms[0].rotation.x=-2.0;wu.arms[1].rotation.x=-2.0}
      wu.hip.position.y=0.8+hop(t,OH+0.5,OH+0.8,0.06);wFace(Wm,'oh');
      oh.position.set(Math.min(0.5,Wm.position.x),1.72,Wm.position.z+0.15);scaleBubble(oh,t<C3+1.9?pop((t-OH)/0.25):0);
      ju.head.rotation.y=-ease((t-OH-0.2)/0.4)*1.1;ju.head.rotation.x=0}else{sitPose(Wm);wu.hip.position.y=0.56;scaleBubble(oh,0)}
    jSmile(J,t>SM);jBlush(J,t>SM);
    scaleBubble(zz,0);
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    // 카메라: 정면에서 살짝 밀고 들어감 → 고양이 등장 때 창 쪽으로
    const ck2=ease((t-OH)/0.8);
    cam.position.set(0.0,1.6,5.4-t*0.05-ck2*0.4);cam.lookAt(0,1.62,-0.9);
    caption(0,t);renderer.render(scene,cam);
  };
};

// ---------- S1: "나 찍어 줘!" → INTJ가 찍은 사진: 머리 잘림 / 발 잘림 / 증명사진 → 볼 빵빵 ----------
S[1]=()=>{
  const r=rng(2111);
  bgEl.style.background='linear-gradient(#a8d8ff,#dff0ff 60%,#f4faff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.55,dir:1.15,dpos:[4,9,7]});
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(40,20),lamb(0xd8cdb8));gr.rotation.x=-Math.PI/2;scene.add(gr);
  sidewalk(scene,0.2,40,3);
  // 벽화 골목 포토존
  const mural=new THREE.Mesh(new THREE.PlaneGeometry(7,3.4),new THREE.MeshLambertMaterial({map:canvasTex(1400,680,(x,w,h)=>{x.fillStyle='#fff3e6';x.fillRect(0,0,w,h);
    [['#ffc9d9',0.15,0.45,0.22],['#c9e8ff',0.42,0.3,0.25],['#d9f7e6',0.7,0.55,0.24],['#fff0a8',0.92,0.3,0.18]].forEach(([c,a,b2,rr2])=>{x.fillStyle=c;x.beginPath();x.arc(w*a,h*b2,h*rr2*1.6,0,7);x.fill()});
    x.strokeStyle='#ffffff';x.lineWidth=18;x.beginPath();x.moveTo(w*0.62,h*0.15);for(let i=0;i<8;i++){x.lineTo(w*(0.38+0.24*(i%2)),h*(0.15+i*0.1))}x.stroke();
    x.fillStyle='#ff8fb3';[[0.5,0.32],[0.46,0.4],[0.54,0.4],[0.5,0.48]].forEach(([a,b2])=>{x.beginPath();x.arc(w*a,h*b2,h*0.07,0,7);x.fill()});
    x.fillStyle='#ff6b8a';heartPath(x,w*0.5,h*0.42,h*0.16);x.fill();
    x.fillStyle='#ffffff';x.font=`900 ${h*0.12}px ${FONT}`;x.textAlign='center';x.fillText('photo zone',w*0.5,h*0.86)})}));
  mural.position.set(0,1.7,-1.6);scene.add(mural);
  const wallL=new THREE.Mesh(new THREE.BoxGeometry(14,3.6,0.2),lamb(0xe8ddd0));wallL.position.set(0,1.8,-1.72);scene.add(wallL);
  pottedPlant(scene,-1.7,-1.25,1.1);pottedPlant(scene,1.75,-1.2,1.0,0xe8c86a);pottedPlant(scene,2.4,-1.3,0.8);
  shopSign(scene,'SPRING FLORIST',-2.6,2.9,-1.55,1.6,'#9df2c8','#1f6b4a');
  const Wm=mkW();Wm.position.set(0.15,0,-0.6);scene.add(Wm);
  const J=mkJ();J.position.set(-1.0,0,0.45);J.rotation.y=Math.PI*0.82;scene.add(J);
  const ph=phoneMesh();holdObj(J,1,ph,-0.62,0.08);
  const say=bW('Take my photo!',{fs:70,size:0.0026});say.position.set(0.15,1.75,-0.6);scene.add(say);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  const K=[['cuthead','Head cut off'],['cutfeet','Feet cut off'],['idphoto','ID photo']];
  const cards=K.map(([k,cap],i)=>{const d=el(`<div class="photo" style="width:440px;height:540px;padding:20px 20px 0;top:${330+i*30}px;left:${120+i*140}px"><div class="pc">${cap}</div></div>`);
    const c=picCanvas(k,400,400);c.style.width='400px';c.style.height='400px';d.insertBefore(c,d.firstChild);return d});
  const ch=chip('Photos taken: 30 · Keepers: 0',230);ch.style.fontSize='48px';
  const SH=[0.75,1.35,1.95],PUFF=2.55,CH=2.75;
  ev(1,0.25,'pop');SH.forEach(t=>{ev(1,t,'shutter',1.0);ev(1,t+0.08,'swoosh',0.35)});ev(1,PUFF,'boing',0.8);ev(1,CH,'ping');
  return t=>{
    const wu=Wm.userData,ju=J.userData;
    // ISFP 브이 포즈 → 볼 빵빵
    if(t<PUFF){standPose(Wm);armUp(Wm,1,0.75);wu.arms[1].rotation.z=-0.35;wu.arms[0].rotation.z=0.5;wu.head.rotation.z=0.12;wFace(Wm,'smile')}
    else{standPose(Wm);wu.arms.forEach(a=>a.rotation.x=-0.4);wu.head.rotation.z=0;wFace(Wm,'puff');wu.ck.forEach(c=>c.scale.setScalar(1.8+Math.sin(t*9)*0.15));wu.hip.position.y=0.8+hop(t,PUFF,PUFF+0.25,0.05)}
    scaleBubble(say,t<SH[0]?pop((t-0.25)/0.22):0);
    // INTJ 정자세로 촬영
    ju.arms[1].rotation.x=-1.45;ju.arms[0].rotation.x=-1.3;ju.arms[0].rotation.z=-0.3;
    cards.forEach((d,i)=>{const s=SH[i]+0.1;d.style.display=t>s?'block':'none';d.style.zIndex=10+i;d.style.transform=`rotate(${[-6,4,-2][i]}deg) scale(${pop((t-s)/0.25)})`});
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    cam.position.set(-0.1,1.6,4.6);cam.lookAt(-0.2,1.85,-0.3);
    caption(1,t);renderer.render(scene,cam);
  };
};

// ---------- S2: 첫 찌개 — 머릿속 피드백 팝업 → 반짝이는 눈 → 백스페이스로 전부 삭제 → "…맛있어." → 밤에 물 3L ----------
S[2]=()=>{
  const r=rng(2201);
  const scene=new THREE.Scene();addLights(scene,{hemi:1.5,dir:1.1,dpos:[3,9,7]});
  niceRoom(scene,{wall:'#fff1dc',wacc:'rgba(255,200,150,0.35)',pat:'stripe',floor:'#cfa57c',wz:-1.8,wains:0xffe2c4});
  pendant(scene,0,2.7,-0.6,0x9df2c8);shelfWithStuff(scene,-1.4,1.9,-1.72,1.4);wallFrame(scene,1.3,1.9,-1.75,0.6,0.75,artBlob);pottedPlant(scene,2.0,-1.3,1.0);
  table(scene,0,-0.6,1.4,0.85,0.78,0xffffff);
  const pot=new THREE.Group();const pb=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.18,0.18,20),lamb(0x3a3a40));pb.position.y=0.09;pot.add(pb);
  const soup=new THREE.Mesh(new THREE.CircleGeometry(0.2,20),lamb(0xe2452e));soup.rotation.x=-Math.PI/2;soup.position.y=0.175;pot.add(soup);
  for(let i=0;i<5;i++){const tf=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.04,0.06),lamb(0xfffbef));tf.position.set((r()-0.5)*0.24,0.185,(r()-0.5)*0.24);tf.rotation.y=r()*3;pot.add(tf)}
  pot.position.set(0.2,0.81,-0.55);scene.add(pot);const st=steamPuffs(scene,0.2,1.0,-0.55,4);
  const bowl=new THREE.Group();const bw=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.07,0.08,16),lamb(0xffffff));bw.position.y=0.04;bowl.add(bw);const bs=new THREE.Mesh(new THREE.CircleGeometry(0.1,16),lamb(0xe2452e));bs.rotation.x=-Math.PI/2;bs.position.y=0.075;bowl.add(bs);
  bowl.position.set(-0.3,0.81,-0.8);scene.add(bowl);
  stool(scene,-0.3,-1.2,0x5a5f88,0.5);
  const J=mkJ();J.position.set(-0.3,0,-1.2);J.rotation.y=0;sitPose(J);scene.add(J);
  const spoon=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.02,0.22),lamb(0xd0d0d8));holdObj(J,1,spoon,-0.62,0.12);
  const Wm=mkW();Wm.position.set(0.85,0,-0.55);Wm.rotation.y=-Math.PI/2+0.45;scene.add(Wm);
  const apron=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.5,0.02),lamb(0xfff4b8));apron.position.set(0,0.2,0.17);Wm.userData.hip.add(apron);
  const sp=[0,1,2,3].map(()=>{const s=textSprite('✦',80,'#ffe066',0.0012);scene.add(s);return s});
  const q=bW('Well?',{fs:60,size:0.0026});scene.add(q);
  const ok=bJ('…Delicious.',{fs:72,size:0.0026});scene.add(ok);
  const more=labelSprite('Seconds',{bg:'#ffd84d',fg:'#5a3a00',fs:60,size:0.0026});scene.add(more);
  const sweat=drop();scene.add(sweat);
  const hs=sprinkleHearts(scene,6,r,{x:0.85,w:0.8,z:-0.5,size:0.0022});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  const pp=el(`<div class="popup"><div class="bar"><i style="background:#ff6b6b"></i><i style="background:#ffd84d"></i><i style="background:#5cd67a"></i>INTJ brain · feedback.txt</div><div class="bd"></div></div>`);
  const bd=pp.querySelector('.bd');
  const LINES=['Salt: <b>2.3x</b> the limit','Tofu: structural collapse','Fixes: 3 ▼'];
  const plain=LINES.map(s=>s.replace(/<[^>]+>/g,''));const TOT=plain.reduce((a,b)=>a+b.length,0);
  // 밤: 정수기 앞
  const sN=new THREE.Scene();addLights(sN,{sky:0xb8c4ff,ground:0x40405a,hemi:1.1,dir:0.6,sun:0xd0d8ff});
  niceRoom(sN,{wall:'#c9d2ec',wacc:'rgba(255,255,255,0.15)',pat:'stripe',floor:'#9c8a7a',wz:-1.6});
  const cnt=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.95,0.6),lamb(0xeeeeee));cnt.position.set(0,0.47,-1.25);sN.add(cnt);
  const pur=new THREE.Group();const pu=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.6,0.4),lamb(0xffffff));pu.position.y=0.3;pur.add(pu);const tap=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.06,0.12),lamb(0x8ab4e8));tap.position.set(0,0.4,0.24);pur.add(tap);
  const led=new THREE.Mesh(new THREE.CircleGeometry(0.03,10),basic(0x5cd6ff));led.position.set(0.1,0.5,0.205);pur.add(led);pur.position.set(0.4,0.95,-1.3);sN.add(pur);
  const cups=[];for(let i=0;i<10;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.04,0.13,12),new THREE.MeshLambertMaterial({color:0xcfeaff,transparent:true,opacity:0.75}));c.position.set(-0.95+(i%5)*0.13,1.01,-1.15-Math.floor(i/5)*0.13);sN.add(c);cups.push(c)}
  const moonW=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.9),basic(0x1c2350));moonW.position.set(-1.6,2.0,-1.58);sN.add(moonW);const mo=new THREE.Mesh(new THREE.CircleGeometry(0.12,16),basic(0xfff0c0));mo.position.set(-1.45,2.15,-1.57);sN.add(mo);
  const J2=mkJ();J2.position.set(0.0,0,-0.45);J2.rotation.y=0.35;sN.add(J2);
  const glass=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.04,0.13,12),new THREE.MeshLambertMaterial({color:0xcfeaff,transparent:true,opacity:0.8}));holdObj(J2,1,glass,-0.62,0.1);
  const camN=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  const ch=chip('Honesty deleted: 1 · Water drunk: 3L',230);ch.style.fontSize='50px';
  const C1=capAt(2,1),C2=capAt(2,2),EAT=1.05,POP=C1+0.35,EYES=C2-0.15,DEL=EYES+0.85,DELE=DEL+0.9,OK=DELE+0.15,MORE=OK+0.55,NIGHT=vEnd(2)-1.35;
  ev(2,0.35,'pop');ev(2,EAT,'slurp');ev(2,C1+0.05,'gulp',0.8);ev(2,POP,'popup');for(let i=0;i<10;i++)ev(2,POP+0.2+i*0.12,'key',0.35);
  ev(2,EYES,'sparkle');for(let i=0;i<12;i++)ev(2,DEL+i*0.075,'key',0.4);ev(2,OK,'pop');ev(2,MORE,'ping');ev(2,NIGHT,'swoosh',0.5);ev(2,NIGHT+0.25,'pour',0.8);ev(2,NIGHT+0.85,'ping',0.8);
  return t=>{
    st(t);
    const ju=J.userData,wu=Wm.userData;
    if(t>=NIGHT){ // 밤 정수기
      pp.style.display='none';bgEl.style.background='linear-gradient(#1c2350,#2c3570)';const lt=t-NIGHT;
      const n=Math.min(10,Math.floor(lt*9));cups.forEach((c,i)=>c.visible=i<n);
      const u2=J2.userData;u2.arms[1].rotation.x=-1.2-Math.max(0,Math.sin(lt*4))*1.3;u2.head.rotation.x=-Math.max(0,Math.sin(lt*4))*0.35;
      chipPop(ch,t,NIGHT+0.85);caption(2,t);camN.position.set(0.3,1.6,2.6-lt*0.1);camN.lookAt(0.1,1.6,-0.8);renderer.render(sN,camN);return}
    ch.style.opacity=0;bgEl.style.background='linear-gradient(#ffe9d6,#fff4e8 60%,#fffaf3)';
    // 숟가락: 한 입
    const eat=t>EAT-0.4&&t<EAT+0.4;ju.arms[1].rotation.x=eat?-1.9:-0.9;ju.arms[0].rotation.x=-0.9;spoon.rotation.x=eat?-0.6:0;
    ju.head.rotation.x=0;
    // ISFP: 기대 반짝
    wFace(Wm,'smile');wu.hip.rotation.x=0.18;wu.arms.forEach(a=>a.rotation.x=-0.9);wu.arms[0].rotation.z=0.35;wu.arms[1].rotation.z=-0.35;
    q.position.set(0.75,1.72,-0.5);scaleBubble(q,t<C1?pop((t-0.35)/0.25):0);
    const spk=t>0.4&&t<POP||t>EYES&&t<DEL;sp.forEach((s,i)=>{s.visible=spk;const a=t*4+i*1.6;s.position.set(0.85+Math.sin(Wm.rotation.y)*0.35+Math.cos(a)*0.3,1.42+Math.sin(a)*0.2,-0.55+Math.cos(Wm.rotation.y)*0.35);const k=0.7+0.4*Math.sin(t*12+i);s.scale.set(s.userData.base[0]*k,s.userData.base[1]*k,1)});
    // 짠맛: 땀
    sweat.visible=t>C1&&t<OK;sweat.position.set(-0.12,1.62-((t*1.2)%1)*0.25,-1.0);
    // 팝업
    const showP=t>POP&&t<DELE+0.25&&!(t>EYES&&t<DEL);pp.style.display=showP?'block':'none';
    if(showP){popEl(pp,t,POP);let n;if(t<DEL)n=Math.min(TOT,Math.floor((t-POP-0.15)*32));else n=Math.max(0,Math.round(TOT*(1-(t-DEL)/0.9)));
      let rem=n,html='';LINES.forEach((L,i)=>{const p=plain[i];const k=Math.max(0,Math.min(p.length,rem));rem-=k;if(k>0){html+=(k===p.length?L:p.slice(0,k))+'<br>'}});
      bd.innerHTML=html+'<span class="cur" style="opacity:'+(Math.floor(t*4)%2?1:0.2)+'"></span>';
      if(t>DELE)pp.style.transform=`scale(${1-ease((t-DELE)/0.25)})`}
    scaleBubble(ok,t>OK?pop((t-OK)/0.25):0);ok.position.set(-0.3,1.95,-1.2);
    more.position.set(-0.3,2.3,-1.2);scaleBubble(more,t>MORE?pop((t-MORE)/0.25):0);
    if(t>MORE){ju.arms[0].rotation.x=-2.2;bowl.position.set(-0.6,1.75+0.03*Math.sin(t*8),-1.05)}else bowl.position.set(-0.3,0.81,-0.8);
    updHearts(hs,t,OK+0.3,1.45,1.0);hs.forEach(qq=>{if(t<OK+0.3)qq.h.visible=false});
    // 카메라
    if(t>EYES&&t<DEL){const lt=t-EYES,th=Wm.rotation.y,dx=Math.sin(th),dz=Math.cos(th);cam.position.set(0.85+dx*2.0,1.42,-0.55+dz*2.0-lt*0.05);cam.lookAt(0.85,1.33,-0.55)}
    else if(t>POP&&t<EYES){cam.position.set(-0.3,1.6,1.4);cam.lookAt(-0.3,1.75,-1.2)}
    else{cam.position.set(0.15,1.75,3.0-t*0.04);cam.lookAt(0.15,1.55,-0.7)}
    caption(2,t);renderer.render(scene,cam);
  };
};

// ---------- S3: 여행 — 위아래 분할(캐리어 2개 체크리스트 47 vs 에코백) → 여행지에서 우산·약·충전기 → 필카 사진 ----------
S[3]=()=>{
  const r=rng(2301);
  const C1=capAt(3,1),C2=capAt(3,2);
  // A 위: INTJ 짐 싸기
  const sT=new THREE.Scene();sT.background=new THREE.Color(0xdfe4fb);addLights(sT,{hemi:1.5,dir:1.0});
  niceRoom(sT,{wall:'#e4e8fb',wacc:'rgba(122,140,255,0.18)',pat:'stripe',floor:'#bfa58a',wz:-1.4});
  const ocA=openCase(0x4a5aa8);ocA.position.set(-0.75,0,-0.3);sT.add(ocA);const ocB=openCase(0x4a5aa8);ocB.position.set(0.2,0,-0.3);sT.add(ocB);
  ocA.userData.lid.rotation.x=-1.9;ocB.userData.lid.rotation.x=-1.9;
  const items=[];const ICOL=[0xffffff,0xffd84d,0x8ab4e8,0x9ad19a,0xe8858a,0xc9a8ff,0x4a4a55,0xf2c86a];
  for(let i=0;i<16;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.05,0.12),lamb(ICOL[i%8]));const oc=i<8?ocA:ocB;b.position.set(-0.25+(i%4)*0.165,0.2+Math.floor((i%8)/4)*0.055,-0.12+((i%2)*0.2));oc.add(b);items.push(b)}
  const J=mkJ();J.position.set(-1.05,0,0.0);J.rotation.y=0.6;sT.add(J);
  const camT=new THREE.PerspectiveCamera(42,W/(H/2),0.1,100);
  // A 아래: ISFP 에코백
  const sB=new THREE.Scene();sB.background=new THREE.Color(0xdff7ea);addLights(sB,{hemi:1.5,dir:1.0});
  niceRoom(sB,{wall:'#e8f6ef',wacc:'rgba(157,242,200,0.45)',pat:'dot',floor:'#d9b892',wz:-1.4});
  const bag=ecoBag();bag.position.set(0.3,0,-0.3);bag.scale.setScalar(1.3);sB.add(bag);
  const fc=filmCam();sB.add(fc);const snack=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.22,0.06),lamb(0xff9f6b));sB.add(snack);
  const Wb=mkW();Wb.position.set(-0.45,0,0.1);Wb.rotation.y=0.6;sB.add(Wb);
  const camB=new THREE.PerspectiveCamera(42,W/(H/2),0.1,100);
  const div=el(`<div class="split"></div>`);
  const lT=el(`<div class="slab" style="top:150px;color:#26307a">INTJ's bag</div>`),lB=el(`<div class="slab" style="top:1000px;color:#1f6b4a">ISFP's bag</div>`);
  const ckl=el(`<div class="check"><div class="ct">Packing list<span id="cn">0/47</span></div></div>`);const cn=ckl.querySelector('#cn');
  const CK=['Passport','Charger','Power bank','Meds','Umbrella','Power strip','Wet wipes','…'];const ckr=CK.map(s=>{const d=document.createElement('div');d.className='ln';d.innerHTML=`<span class="bx"></span>${s}`;ckl.appendChild(d);return d});
  const bLab=el(`<div class="check" style="top:1080px;left:560px;width:430px"><div class="ct" style="color:#1f6b4a">Packing<span>2 items</span></div><div class="ln"><span class="bx on" style="border-color:#5fc79a;background:#5fc79a"></span>Film camera</div><div class="ln"><span class="bx on" style="border-color:#5fc79a;background:#5fc79a"></span>Snacks</div></div>`);
  // B: 여행지 (바닷가 마을)
  const sC=new THREE.Scene();addLights(sC,{hemi:1.5,dir:1.1,dpos:[4,10,6]});
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(0xd8cdb8));gr.rotation.x=-Math.PI/2;sC.add(gr);
  sidewalk(sC,0.4,60,3);const sea=new THREE.Mesh(new THREE.PlaneGeometry(60,30),lamb(0x5aa6e0));sea.rotation.x=-Math.PI/2;sea.position.set(0,0.01,-20);sC.add(sea);
  for(let i=0;i<6;i++){const h=makeHouse(r,{w:1.8,h:1.8,wall:pick(r,[0xffffff,0xf6e3cc,0xd6ecff,0xffe0ea]),roof:pick(r,[0x5a8ad6,0xe2705a,0x5ac0a8])});h.position.set(-6+i*2.4,0,-4.5);sC.add(h)}
  streetLamp(sC,-2.2,-1.2);streetLamp(sC,2.4,-1.2);
  const Jc=mkJ();Jc.position.set(-0.55,0,0.3);sC.add(Jc);const Wc=mkW();Wc.position.set(0.45,0,0.35);Wc.rotation.y=-0.2;sC.add(Wc);
  const cs=suitcase(0x4a5aa8,1.0);cs.position.set(-1.15,0,0.3);sC.add(cs);const lidC=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.04,0.3),lamb(0x3a4888));lidC.position.set(-1.15,0.81,0.3);sC.add(lidC);
  const bag2=ecoBag();Wc.userData.arms[0].add(bag2);bag2.position.set(0,-0.85,0.05);bag2.scale.setScalar(0.9);
  const umb=new THREE.Group();const can=new THREE.Mesh(new THREE.ConeGeometry(1.25,0.45,10,1,true),new THREE.MeshLambertMaterial({color:0x7a8cff,side:THREE.DoubleSide}));can.position.y=0.22;umb.add(can);
  const shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,1.3,6),lamb(0x333333));shaft.position.y=-0.4;umb.add(shaft);sC.add(umb);
  const pill=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.1,0.06),lamb(0xffffff));const pc=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.02,0.062),basic(0xe2455a));pill.add(pc);sC.add(pill);
  const chg=new THREE.Group();const cb=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.1,0.06),lamb(0xffffff));chg.add(cb);const cable=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.012,6,16),lamb(0xffffff));cable.position.y=-0.12;chg.add(cable);sC.add(chg);
  const L1=labelSprite('Umbrella',{bg:'#fff',fg:'#26307a',fs:56,size:0.0026}),L2=labelSprite('Meds',{bg:'#fff',fg:'#26307a',fs:56,size:0.0026}),L3=labelSprite('Charger',{bg:'#fff',fg:'#26307a',fs:56,size:0.0026});[L1,L2,L3].forEach(l=>{l.center.set(0.5,0);sC.add(l)});
  const bat=labelSprite('Battery 1%',{bg:'#ff5a6a',fg:'#fff',fs:52,size:0.0026});bat.center.set(0.5,0);sC.add(bat);
  const ow=bW('Tummy ache…',{fs:64,size:0.0026});sC.add(ow);
  const rain=[];for(let i=0;i<120;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.25,0.012),new THREE.MeshBasicMaterial({color:0xa8c8f0,transparent:true,opacity:0.7}));d.userData={x:(r()-0.5)*7,z:-3+r()*5,ph:r()};sC.add(d);rain.push(d)}
  const camC=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  // C: 집 소파 + 필카 사진
  const sD=new THREE.Scene();addLights(sD,{hemi:1.5,dir:1.0});niceRoom(sD,{wall:'#fff1dc',wacc:'rgba(255,200,150,0.35)',pat:'stripe',floor:'#cfa57c',wz:-1.6});
  sofa(sD,0,-0.9,0xa8c8e8,2.4);floorLamp(sD,1.6,-1.2,true);rug(sD,0,0.1,2.6,1.4,'#f6e6cf','#e0b98a');
  const Jd=mkJ();Jd.position.set(-0.45,0,-0.75);sitPose(Jd);Jd.userData.hip.position.y=0.62;sD.add(Jd);
  const Wd=mkW();Wd.position.set(0.4,0,-0.72);sitPose(Wd);Wd.userData.hip.position.y=0.66;Wd.rotation.y=-0.3;sD.add(Wd);
  const fc2=filmCam();holdObj(Wd,0,fc2,-0.6,0.12);
  const camD=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  const PH=[['sea','The sea'],['food','First meal'],['intj','Smiling INTJ (rare)'],['cat','Stray cat we met']].map(([k,cap],i)=>{const d=el(`<div class="photo"><div class="pc">${cap}</div></div>`);const c=picCanvas(k,508,508);d.insertBefore(c,d.firstChild);d.style.display='none';return d});
  const ch=chip('',230);ch.style.fontSize='50px';
  const A_END=C1-0.05,B1=C1+0.1,B2=B1+1.15,B3=B2+1.15,PHS=C2+0.15;
  for(let i=0;i<8;i++)ev(3,0.4+i*0.42,'tick',0.45);ev(3,0.6,'pop',0.5);ev(3,1.6,'pop',0.5);ev(3,3.1,'ping');
  ev(3,A_END,'swoosh',0.5);ev(3,B1,'rain',0.6);ev(3,B1+0.25,'clack');ev(3,B1+0.45,'whoosh_up',0.7);ev(3,B2,'groan',0.6);ev(3,B2+0.35,'clack');ev(3,B2+0.5,'swoosh',0.6);ev(3,B3,'beep',0.6);ev(3,B3+0.3,'clack');ev(3,B3+0.45,'swoosh',0.6);
  ev(3,C2-0.05,'swoosh',0.5);PH.forEach((_,i)=>ev(3,PHS+i*0.75,'shutter',0.8));ev(3,PHS+3.0,'ping');
  return t=>{
    const inA=t<A_END,inC=t>=A_END&&t<C2-0.05,inD=t>=C2-0.05;
    div.style.display=inA?'block':'none';lT.style.display=lB.style.display=ckl.style.display=bLab.style.display=inA?'block':'none';
    PH.forEach(d=>d.style.display='none');
    if(inA){bgEl.style.background='#fff';renderer.clear();
      // 체크리스트 0→47
      const n=Math.min(47,Math.round(47*ease((t-0.4)/3.2)));cn.textContent=`${n}/47`;popEl(ckl,t,0.2);
      ckr.forEach((d,i)=>{const on=t>0.4+i*0.42;d.querySelector('.bx').className='bx'+(on?' on':'')});
      items.forEach((b,i)=>{const k=pop((t-0.3-i*0.19)/0.2);b.scale.setScalar(Math.max(0.001,k))});
      const ju=J.userData;ju.arms[1].rotation.x=-0.8-Math.abs(Math.sin(t*5))*0.6;ju.head.rotation.x=0.3;
      // ISFP: 카메라 넣고, 과자 넣고 끝
      const wu=Wb.userData;wFace(Wb,'smile');
      const put=(obj,t0,dx)=>{const k=ease((t-t0)/0.4);obj.visible=t<t0+0.45;obj.position.set(-0.2+dx+k*0.5,1.1-k*0.6,0.2-k*0.4)};
      put(fc,0.6,0);put(snack,1.6,0.05);wu.arms[1].rotation.x=(t>0.6&&t<1.0)||(t>1.6&&t<2.0)?-1.3:-0.2;
      if(t>2.2){wu.arms.forEach(a=>a.rotation.x=-0.3);wu.hip.position.y=0.8+hop(t,2.2,2.5,0.05)}
      popEl(bLab,t,2.3);popEl(lT,t,0.1,'');popEl(lB,t,0.1,'');
      if(t>3.1){ch.textContent='47 items vs 2 items';ch.style.top='920px';chipPop(ch,t,3.1)}else ch.style.opacity=0;
      camT.position.set(-0.2,1.9,3.3);camT.lookAt(-0.45,0.95,-0.3);camB.position.set(0.1,1.55,3.0);camB.lookAt(0.0,0.75,-0.2);
      renderSplit(sT,camT,sB,camB);caption(3,t);return}
    if(inC){bgEl.style.background='linear-gradient(#9fb6cf,#c9d6e2 60%,#e2e8ee)';ch.style.opacity=0;const lt=t;
      const raining=t>B1;rain.forEach(d=>{d.visible=raining;const k=(t*1.6+d.userData.ph)%1;d.position.set(d.userData.x,3.6-k*3.6,d.userData.z)});
      // 우산
      const uk=ease((t-B1-0.45)/0.4);umb.visible=t>B1+0.45;umb.position.set(-1.15+uk*1.2,0.9+uk*1.4,0.3);umb.scale.setScalar(0.3+uk*0.7);
      L1.position.set(-0.4,2.75,0.3);scaleBubble(L1,t>B1+0.6&&t<B2?pop((t-B1-0.6)/0.25):0);
      // 캐리어 뚜껑 '착'
      const opn=[B1+0.25,B2+0.35,B3+0.3].some(x=>t>x&&t<x+0.5);lidC.rotation.x=opn?-1.0:0;lidC.position.set(-1.15,opn?0.9:0.81,opn?0.18:0.3);
      // 약
      const wu=Wc.userData,ju=Jc.userData;
      const ill=t>B2&&t<B3;wu.arms.forEach(a=>a.rotation.x=ill?-0.7:0);wu.hip.rotation.x=ill?0.25:0;wFace(Wc,ill?'frown':'smile');
      ow.position.set(0.45,1.62,0.4);scaleBubble(ow,ill&&t<B2+0.9?pop((t-B2)/0.2):0);
      const pk=ease((t-B2-0.5)/0.4);pill.visible=t>B2+0.45&&t<B3+0.3;pill.position.set(-1.15+pk*1.5,0.9+Math.sin(pk*Math.PI)*0.6+pk*0.1,0.3+pk*0.25);
      L2.position.set(0.3,2.75,0.3);scaleBubble(L2,t>B2+0.7&&t<B3?pop((t-B2-0.7)/0.25):0);
      // 충전기
      bat.position.set(0.45,2.15,0.4);scaleBubble(bat,t>B3&&t<B3+0.9?pop((t-B3)/0.2):0);
      if(t>B3)wu.arms[1].rotation.x=-1.3;
      const qk=ease((t-B3-0.45)/0.4);chg.visible=t>B3+0.4;chg.position.set(-1.15+qk*1.55,0.9+Math.sin(qk*Math.PI)*0.6,0.3+qk*0.3);
      L3.position.set(0.3,2.75,0.3);scaleBubble(L3,t>B3+0.6?pop((t-B3-0.6)/0.25):0);
      ju.arms[1].rotation.x=opn?-1.1:-0.2;ju.head.rotation.y=-0.3;
      camC.position.set(-0.3,1.6,5.6);camC.lookAt(-0.25,1.75,0.2);
      caption(3,t);renderer.render(sC,camC);return}
    // 사진 넘겨 보기
    bgEl.style.background='linear-gradient(#ffe9d6,#fff4e8 60%,#fffaf3)';
    const lt=t-PHS;PH.forEach((d,i)=>{const s=i*0.75;if(lt>s){d.style.display='block';const k=pop((lt-s)/0.3);const out=lt>s+0.75&&i<PH.length-1?ease((lt-s-0.75)/0.25):0;
      d.style.transform=`translateX(${-out*700}px) rotate(${(i%2?3:-3)-out*10}deg) scale(${k})`;d.style.zIndex=10+i}});
    jSmile(Jd,lt>1.5&&lt<2.4);jBlush(Jd,lt>1.5&&lt<2.4);wFace(Wd,'smile');
    if(lt>3.0){ch.textContent='47 items packed · 300 photos kept';ch.style.top='230px';chipPop(ch,t,PHS+3.0)}else ch.style.opacity=0;
    camD.position.set(0,1.0,3.0);camD.lookAt(0,1.9,-0.8);
    caption(3,t);renderer.render(sD,camD);
  };
};

// ---------- S4: 냉전 — 위아래 분할(INTJ 책상 / ISFP 침대) 1일→3일 → 'Typing…' → 동시에 "미안" ----------
S[4]=()=>{
  const r=rng(2401);
  const C1=capAt(4,1),C2=capAt(4,2);
  const sT=new THREE.Scene();addLights(sT,{hemi:1.3,dir:0.9});niceRoom(sT,{wall:'#d8def5',wacc:'rgba(122,140,255,0.15)',pat:'stripe',floor:'#a8927c',wz:-2.0});
  const desk=table(sT,0,-0.85,1.6,0.7,0.85,0xc9a27a);const lap=new THREE.Group();const lb=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.03,0.35),lamb(0x8a8f9a));lap.add(lb);
  const ls=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.34,0.02),lamb(0x8a8f9a));ls.position.set(0,0.17,-0.17);lap.add(ls);const lsc=new THREE.Mesh(new THREE.PlaneGeometry(0.44,0.28),basic(0xbfe0ff));lsc.position.set(0,0.17,-0.158);lap.add(lsc);lap.position.set(0.15,0.88,-0.75);lap.rotation.y=Math.PI;sT.add(lap);
  const winT=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.0),new THREE.MeshBasicMaterial({color:0x9fd0ff}));winT.position.set(-1.3,1.9,-1.98);sT.add(winT);
  stool(sT,0.15,-1.3,0x5a5f88,0.5);const J=mkJ();J.position.set(0.15,0,-1.3);J.rotation.y=0;sitPose(J);sT.add(J);
  const phJ=phoneMesh();phJ.position.set(-0.45,0.9,-0.7);phJ.rotation.x=-Math.PI/2;sT.add(phJ);
  const camT=new THREE.PerspectiveCamera(44,W/(H/2),0.1,100);
  const sB=new THREE.Scene();addLights(sB,{hemi:1.3,dir:0.9});niceRoom(sB,{wall:'#e8f6ef',wacc:'rgba(157,242,200,0.45)',pat:'dot',floor:'#d9b892',wz:-1.8});
  bed(sB,0,-0.6,0x9df2c8);const winB=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.0),new THREE.MeshBasicMaterial({color:0x9fd0ff}));winB.position.set(1.5,1.9,-1.78);sB.add(winB);
  const Wm=mkW();Wm.position.set(0,0.48,-0.4);sitPose(Wm);Wm.userData.hip.position.y=0.56;sB.add(Wm);const phW=phoneMesh();holdObj(Wm,1,phW,-0.62,0.12);
  const camB=new THREE.PerspectiveCamera(44,W/(H/2),0.1,100);
  const tJ=cloudSprite('(Give them space to think)',JB.bg,0.0023,JB.fg);tJ.position.set(0.15,1.75,-1.3);sT.add(tJ);
  const tW=cloudSprite('(They\'d be annoyed if I texted first…)',WB.bg,0.0019,WB.fg);tW.position.set(0.55,1.72,-0.4);sB.add(tW);
  const tyJ=bJ('Typing…',{fs:60,size:0.0024});tyJ.position.set(0.15,1.78,-1.3);sT.add(tyJ);
  const tyW=bW('Typing…',{fs:60,size:0.0024});tyW.position.set(0.55,1.72,-0.4);sB.add(tyW);
  const mJ=bJ('Sorry',{fs:90,size:0.003});mJ.position.set(0.15,1.78,-1.3);sT.add(mJ);
  const mW=bW('Sorry',{fs:90,size:0.003});mW.position.set(0.5,1.72,-0.4);sB.add(mW);
  [tW,tyW,mW,tJ,tyJ,mJ].forEach(s=>{s.material.depthTest=false;s.renderOrder=5});
  const hT=sprinkleHearts(sT,5,r,{x:0.15,w:0.9,z:-1.1,size:0.002}),hB=sprinkleHearts(sB,5,r,{x:0,w:0.9,z:-0.2,size:0.002});
  const div=el(`<div class="split"></div>`);
  const ch=chip('',200);ch.style.fontSize='54px';
  const D2=C1-0.2,D3=C1+1.3,TJ=C1+0.15,TW=C1+0.9,TY=C2+0.1,SEND=C2+2.33,CH2=SEND+0.55;
  ev(4,0.2,'ping',0.6);ev(4,D2,'ping',0.6);ev(4,D3,'ping',0.6);ev(4,TJ,'boing',0.6);ev(4,TW,'boing',0.6);for(let i=0;i<6;i++)ev(4,TY+i*0.3,'key',0.35);ev(4,SEND,'msg2');ev(4,SEND+0.02,'msg2',0.8);ev(4,CH2,'ping');ev(4,SEND+0.2,'sparkle',0.6);
  return t=>{
    bgEl.style.background='#fff';renderer.clear();
    // 하루 순환: 낮 ↔ 밤
    const day=t<D2?1:t<D3?2:3;const cyc=(t*0.9)%1;const nite=0.5+0.5*Math.cos(cyc*Math.PI*2);
    const sky=new THREE.Color(0x9fd0ff).lerp(new THREE.Color(0x1c2350),t<SEND?nite:1);winT.material.color.copy(sky);winB.material.color.copy(sky);
    sT.background=new THREE.Color(0xdfe4fb).lerp(new THREE.Color(0x6a72a8),t<SEND?nite*0.6:0.6);sB.background=new THREE.Color(0xdff7ea).lerp(new THREE.Color(0x5a8a7a),t<SEND?nite*0.6:0.6);
    if(t<CH2){ch.textContent=`No contact: day ${day}`;ch.style.top='200px';chipPop(ch,t,0.2);ch.style.transform=`translateX(-50%) scale(${1+0.15*Math.max(0,1-Math.min(Math.abs(t-D2),Math.abs(t-D3))*5)})`}
    else{ch.textContent='Cold war 72 hrs · apologies 0.1 sec apart';ch.style.top='200px';ch.style.fontSize='48px';chipPop(ch,t,CH2)}
    const ju=J.userData,wu=Wm.userData;
    ju.arms.forEach(a=>a.rotation.x=-1.2);ju.head.rotation.y=Math.sin(t*0.8)*0.15+(t>TY?0.4:0);
    wu.arms.forEach(a=>a.rotation.x=-1.0);wFace(Wm,t>SEND?'smile':'frown');
    scaleBubble(tJ,t>TJ&&t<TY?pop((t-TJ)/0.3):0);scaleBubble(tW,t>TW&&t<TY?pop((t-TW)/0.3):0);
    const typing=t>TY&&t<SEND;const blinkJ=typing&&((t-TY)%1.0)<0.65,blinkW=typing&&((t-TY+0.4)%1.0)<0.65;
    scaleBubble(tyJ,blinkJ?1:0);scaleBubble(tyW,blinkW?1:0);
    if(t>TY){phJ.position.set(0.15,1.2,-1.0);phJ.rotation.set(0.3,Math.PI,0)}
    scaleBubble(mJ,t>SEND?pop((t-SEND)/0.25):0);scaleBubble(mW,t>SEND+0.03?pop((t-SEND-0.03)/0.25):0);
    if(t>SEND){jBlush(J,true);wu.hip.position.y=0.56+hop(t,SEND+0.2,SEND+0.5,0.06)}
    updHearts(hT,t,SEND+0.25,1.5,1.0);updHearts(hB,t,SEND+0.25,1.55,0.6);
    camT.position.set(0.15,1.6,1.9);camT.lookAt(0.15,1.78,-1.3);camB.position.set(0,1.6,2.6);camB.lookAt(0,2.22,-0.4);
    renderSplit(sT,camT,sB,camB);caption(4,t);
  };
};

// ---------- S5: 1주년 여행 노을 바닷가 — INTJ 무릎 꿇고 로우앵글 → 인생샷 → 검색 기록 47번 ----------
S[5]=()=>{
  const r=rng(2511);
  const C1=capAt(5,1),SHOT=1.55,RES=SHOT+0.35,WOW=RES+0.45,SRCH=C1-0.1,CH=SRCH+1.6;
  bgEl.style.background='linear-gradient(#ff9a6b,#ffc48a 45%,#ffe2b8)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffc8a0,14,40);addLights(scene,{sky:0xffd2a8,ground:0x8a6a5a,hemi:1.45,dir:1.0,sun:0xffb070,dpos:[-4,3,-8]});
  const sand=new THREE.Mesh(new THREE.PlaneGeometry(60,14),lamb(0xe8cfa0));sand.rotation.x=-Math.PI/2;sand.position.z=2;scene.add(sand);
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(80,60),lamb(0x6a7fc0));sea.rotation.x=-Math.PI/2;sea.position.set(0,-0.02,-34);scene.add(sea);
  const sun=new THREE.Mesh(new THREE.CircleGeometry(1.6,32),basic(0xfff0b0));sun.position.set(1.5,1.6,-30);scene.add(sun);const sg=glowSprite('rgba(255,220,150,1)',12);sg.position.copy(sun.position);scene.add(sg);
  const refl=new THREE.Mesh(new THREE.PlaneGeometry(1.4,24),new THREE.MeshBasicMaterial({color:0xffe0a0,transparent:true,opacity:0.5}));refl.rotation.x=-Math.PI/2;refl.position.set(1.4,0.0,-16);scene.add(refl);
  const foam=[];for(let i=0;i<3;i++){const f=new THREE.Mesh(new THREE.PlaneGeometry(80,0.12),new THREE.MeshBasicMaterial({color:0xfff4e0,transparent:true}));f.rotation.x=-Math.PI/2;scene.add(f);foam.push(f)}
  const Wm=mkW();Wm.position.set(0.45,0,-0.6);Wm.rotation.y=-0.25;scene.add(Wm);
  const J=mkJ();J.position.set(-0.7,0,0.15);J.rotation.y=Math.PI*0.78;scene.add(J);
  const ph=phoneMesh();holdObj(J,1,ph,-0.62,0.08);
  const flash=glowSprite('rgba(255,255,255,1)',2.2);scene.add(flash);
  const wow=bW('…!!',{fs:84,size:0.003});wow.position.set(0.45,1.72,-0.6);scene.add(wow);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('DAY 365 · Anniversary trip',170);ch.style.fontSize='54px';
  const res=el(`<div class="photo" style="width:600px;height:720px;left:240px;top:320px"><div class="pc">Perfect shot (by INTJ)</div></div>`);
  const rc=picCanvas('sunset',548,548);rc.style.width='548px';rc.style.height='548px';res.insertBefore(rc,res.firstChild);
  const sp=el(`<div class="kphone" style="top:300px;height:900px"><div class="kscr" style="background:#fff"><div class="khd" style="background:#f3f4f8;border-bottom:2px solid #e6e6ee">Search history</div><div class="srch" style="position:absolute;left:0;right:0;top:96px;bottom:0;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end"></div></div></div>`);
  const sl=sp.querySelector('.srch');
  const Q=['how to take girlfriend photos','best photo composition','make legs look longer','what is low angle','backlight photo settings','bad at photographing gf','rule of thirds','sunset photo time','phone camera grid','how to take girlfriend photos','best photo composition','how to photograph the sea'];
  const rows=[];for(let i=0;i<24;i++){const d=document.createElement('div');d.style.cssText='display:flex;align-items:center;gap:20px;padding:0 40px;height:82px;border-bottom:2px solid #f0f0f4;font-size:38px;font-weight:700;color:#333;flex:none';
    d.innerHTML=`<span style="font-size:34px;color:#9aa">⌕</span><span style="flex:1">${Q[i%Q.length]}</span><span style="font-size:28px;color:#aaa">${['Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb'][Math.floor(i/2)]}</span>`;sl.appendChild(d);rows.push(d)}
  ev(5,0.2,'ping');ev(5,0.3,'waves',1);ev(5,0.6,'steps',0.5);ev(5,SHOT,'shutter',1.2);ev(5,SHOT+0.02,'sparkle',0.6);ev(5,RES,'swoosh',0.5);ev(5,WOW,'gasp');ev(5,SRCH,'swoosh',0.5);for(let i=0;i<10;i++)ev(5,SRCH+0.2+i*0.12,'key',0.35);ev(5,CH,'ping');
  return t=>{
    foam.forEach((f,i)=>{const k=((t*0.25+i/3)%1);f.position.set(0,0.01,-1.6-k*5);f.material.opacity=1-k});
    const wu=Wm.userData,ju=J.userData;
    // ISFP 포즈, INTJ 무릎 꿇고 로우앵글
    standPose(Wm);armUp(Wm,1,0.5);wu.arms[1].rotation.z=-0.6;wu.head.rotation.z=0.1;wFace(Wm,t>WOW?'oh':'smile');
    const kn=ease((t-0.5)/0.6);standPose(J);ju.hip.position.y=0.8-kn*0.42;ju.legs[0].rotation.x=-kn*1.5;ju.legs[1].rotation.x=-kn*1.5;ju.hip.rotation.x=kn*0.15;ju.head.rotation.x=-kn*0.3;
    ju.arms[1].rotation.x=-1.5-kn*0.5;ju.arms[0].rotation.x=-1.4-kn*0.5;
    flash.visible=t>SHOT&&t<SHOT+0.15;flash.position.set(J.position.x+0.2,1.1,J.position.z-0.35);
    jBlush(J,t>RES);
    const inRes=t>RES&&t<SRCH,inS=t>=SRCH;
    res.style.display=inRes?'block':'none';if(inRes)res.style.transform=`rotate(-2deg) scale(${pop((t-RES)/0.3)})`;
    scaleBubble(wow,t>WOW&&t<SRCH?pop((t-WOW)/0.22):0);
    sp.style.display=inS?'block':'none';
    if(inS){renderer.clear();bgEl.style.background='linear-gradient(#ffd9c4,#ffe9dc 60%,#fff4ee)';popEl(sp,t,SRCH);
      rows.forEach((d,i)=>{const s=SRCH+0.2+i*0.06;d.style.display=t>s?'flex':'none'});
      if(t>CH){ch.textContent='Keepers: 0 → 1 perfect shot';ch.style.fontSize='50px';chipPop(ch,t,CH)}else{const n=Math.min(47,Math.round(47*ease((t-SRCH-0.2)/1.3)));ch.textContent=`Same search: ${n}x`;ch.style.fontSize='54px';ch.style.opacity=1;ch.style.transform='translateX(-50%)'}
      caption(5,t);return}
    bgEl.style.background='linear-gradient(#ff9a6b,#ffc48a 45%,#ffe2b8)';
    chipPop(ch,t,0.2);ch.textContent='DAY 365 · Anniversary trip';
    cam.position.set(0.5,1.25,4.6-t*0.08);cam.lookAt(-0.05,1.45,-0.5);
    caption(5,t);renderer.render(scene,cam);
  };
};

// ---------- S6: 질문 — 밤 공원 벤치, 둘이 손 흔들고 발밑에 1번 고양이 ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#121735,#28306a 60%,#3e3f7a)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a3068,14,40);addLights(scene,{sky:0x9aa8ff,ground:0x202040,hemi:1.2,dir:0.6,sun:0xd0d8ff});
  const r=rng(2601);stars(scene,220,r,{y0:5,h:22,z:-24,w:60});
  const moon=new THREE.Mesh(new THREE.CircleGeometry(1.0,24),basic(0xfff0c0));moon.position.set(3.0,8.5,-22);scene.add(moon);const mg=glowSprite('rgba(255,240,190,1)',6);mg.position.copy(moon.position);scene.add(mg);
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(80,40),lamb(0x3f5a4a));gr.rotation.x=-Math.PI/2;scene.add(gr);
  const path=new THREE.Mesh(new THREE.PlaneGeometry(80,1.8),lamb(0x8a8070));path.rotation.x=-Math.PI/2;path.position.set(0,0.01,0.6);scene.add(path);
  for(const x of[-4,-1.8,2.4,4.6])tree(scene,x,-3.5-r()*2,1.3,0x3f7a54);streetLamp(scene,-1.8,-0.5);const lg=glowSprite('rgba(255,230,170,1)',2.4);lg.position.set(-1.8,3.25,-0.5);scene.add(lg);
  const bench=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.08,0.45),lamb(0xa8784a));seat.position.y=0.45;bench.add(seat);const back=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.45,0.06),lamb(0xa8784a));back.position.set(0,0.75,-0.2);bench.add(back);
  for(const sx of[-0.8,0.8]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.45,0.4),lamb(0x3a3a40));l.position.set(sx,0.22,0);bench.add(l)}bench.position.set(0,0,-0.5);scene.add(bench);
  const J=mkJ();J.position.set(-0.5,0,0.2);J.rotation.y=0.15;scene.add(J);
  const Wm=mkW();Wm.position.set(0.45,0,0.25);Wm.rotation.y=-0.15;scene.add(Wm);
  const cat=mkCat();cat.position.set(0.0,0,0.75);cat.rotation.y=-Math.PI/2;scene.add(cat);
  const hb=makeBubble('♥',{bg:'#ffe0f0',fg:'#e2557a',fs:80,size:0.0036});hb.position.set(0,1.75,0.3);scene.add(hb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:96px">Do you know any<br><span style="color:${C_J}">INTJ</span>×<span style="color:${C_W}">ISFP</span><br>couples?</div><div class="end2 out" style="top:850px">Tag them in the comments!</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');
  const T2=capAt(6,1);
  ev(6,0.1,'pop',0.6);ev(6,0.45,'sparkle',0.5);ev(6,T2,'pop',0.6);ev(6,1.6,'meow',0.6);
  return t=>{
    armUp(Wm,1,1);Wm.userData.arms[1].rotation.z=2.6+Math.sin(t*9)*0.35;Wm.userData.hip.position.y=0.8+Math.abs(Math.sin(t*6))*0.05;wFace(Wm,'smile');
    armUp(J,1,1);J.userData.arms[1].rotation.z=2.5-Math.sin(t*5)*0.25;jBlush(J,true);jSmile(J,true);
    cat.userData.tail.rotation.z=0.5+Math.sin(t*3)*0.3;cat.userData.head.rotation.y=Math.sin(t*1.5)*0.3;
    scaleBubble(hb,pop((t-0.4)/0.25));
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-T2)/0.3)})`;e2.style.opacity=clamp01((t-T2)/0.1);
    cam.position.set(0,1.5,5.6-t*0.15);cam.lookAt(0,2.3,0);
    renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
