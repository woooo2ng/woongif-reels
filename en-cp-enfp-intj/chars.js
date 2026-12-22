// ---------- ENFP 남자 · INTJ 여자 (이 편 새 디자인) ----------
function mkW(){ // INTJ 여자: 검정 긴 생머리 낮게 묶음, 얇은 남색 안경, 남색 니트 + 짙은 회색 슬랙스, 무표정(설렐 때만 볼 홍조)
  const p=makePerson(rng(77),{shirt:0x4b58a8,pants:0x3a3d48});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(SKIN_P);u.arms.forEach(a=>a.children[1].material=lamb(SKIN_P));
  h.children[1].visible=false;hideDefaultFace(h);u.hip.children[0].scale.x=0.9;
  const hm=smoothM(0x16141a);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),hm);cap.position.y=0.25;cap.rotation.x=-0.18;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.268,40,24,Math.PI*0.75,Math.PI*1.5,0,Math.PI*0.7),hm);bk.position.y=0.25;h.add(bk);
  // 가르마 앞머리: 옆으로 넘긴 두 갈래
  for(const sx of[-1,1]){const b=new THREE.Mesh(new THREE.SphereGeometry(0.16,28,14),hm);b.scale.set(0.9,0.28,0.5);b.position.set(sx*0.1,0.41,0.15);b.rotation.z=sx*0.45;h.add(b);
    const sd=new THREE.Mesh(new THREE.CapsuleGeometry(0.05,0.26,6,14),hm);sd.position.set(sx*0.235,0.16,0.07);sd.rotation.z=sx*0.06;h.add(sd)}
  // 낮게 묶은 머리: 고무줄 + 꼬리
  const tie=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.018,8,16),smoothM(0x7a8cff));tie.position.set(0,0.06,-0.24);h.add(tie);
  const tail=new THREE.Mesh(new THREE.CapsuleGeometry(0.075,0.32,8,16),hm);tail.position.set(0,-0.15,-0.27);tail.rotation.x=0.12;h.add(tail);u.tail=tail;
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.042,20,16),basic(0x1a1420));e.scale.set(1.0,0.95,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.012,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.014,0.265,0.252);h.add(hl);u.eyes.push(hl);
    const br=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.012),basic(0x1a1420));br.position.set(sx*0.1,0.33,0.236);br.rotation.z=sx*0.08;h.add(br);u['br'+sx]=br;
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.048,20),new THREE.MeshBasicMaterial({color:0xff8fa8,transparent:true,opacity:0}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck);
    // 얇은 안경
    const rim=new THREE.Mesh(new THREE.TorusGeometry(0.062,0.008,8,28),basic(0x26307a));rim.scale.set(1.15,0.85,1);rim.position.set(sx*0.095,0.25,0.262);h.add(rim);
    const arm=new THREE.Mesh(new THREE.BoxGeometry(0.008,0.008,0.2),basic(0x26307a));arm.position.set(sx*0.165,0.255,0.17);h.add(arm)}
  const brg=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.008,0.008),basic(0x26307a));brg.position.set(0,0.255,0.265);h.add(brg);
  const gl=[-1,1].map(sx=>{const s=glowSprite('rgba(255,255,255,1)',0.13);s.position.set(sx*0.095+0.03,0.27,0.28);s.visible=false;h.add(s);return s});u.glint=gl;
  const flat=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.012,0.01),basic(0xa83a50));flat.position.set(0,0.165,0.247);h.add(flat);u.flat=flat;
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.01,8,16,Math.PI),basic(0xc83a5a));sm.rotation.z=Math.PI;sm.position.set(0,0.172,0.245);sm.visible=false;h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.032,0.01,8,16,Math.PI),basic(0xa83a50));fr.position.set(0,0.14,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.026,12,10),basic(0x8a2a40));om.scale.set(1,1.2,0.4);om.position.set(0,0.155,0.24);om.visible=false;h.add(om);u.oh=om;
  // 니트 디테일: 목 리브 + 밑단
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.03,8,20),lamb(0x3a4690));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  const hem=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.07,0.33),lamb(0x3a4690));hem.position.y=0.03;u.hip.add(hem);
  u.tears=[];for(const sx of[-1,1]){const d=new THREE.Mesh(new THREE.SphereGeometry(0.026,10,8),new THREE.MeshBasicMaterial({color:0x8fd3ff}));d.scale.set(0.8,1.3,0.6);d.visible=false;d.position.set(sx*0.1,0.2,0.24);h.add(d);u.tears.push(d)}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;addShadow(p);
  return p}
// mode: flat(기본 무표정) · smile · blush(무표정+홍조) · smileblush · frown · oh · sad
function wFace(p,mode,t=0){const u=p.userData;const m=mode||'flat';
  u.flat.visible=m==='flat'||m==='blush'||m==='cold';u.smile.visible=m==='smile'||m==='smileblush';u.frown.visible=m==='frown'||m==='sad';u.oh.visible=m==='oh';
  const bl=(m==='blush'||m==='smileblush')?0.85:0;u.ck.forEach(c=>{c.material.opacity=bl;c.scale.setScalar(1.2)});
  const sad=m==='sad';u['br-1'].rotation.z=sad?-0.35:(m==='cold'?0.3:-0.08);u['br1'].rotation.z=sad?0.35:(m==='cold'?-0.3:0.08)}
function wGlint(p,on){p.userData.glint.forEach(g=>g.visible=on)}
function wTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;if(on){const k=((t*0.9)+i*0.5)%1;d.position.y=0.21-k*0.16}})}

function mkE(){ // ENFP 남자: 분홍 맨투맨, 거꾸로 쓴 남색 볼캡, 부스스한 갈색 곱슬, 크게 웃는 입
  const p=makePerson(rng(91),{shirt:0xf7a3c9,pants:0x5a6f9a});const u=p.userData,h=u.head;
  h.children[1].visible=false;const m=smooth(0x6b4428);
  const capH=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);capH.position.y=0.25;capH.rotation.x=-0.3;h.add(capH);
  const r=rng(5);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const c=new THREE.Mesh(new THREE.SphereGeometry(0.065+r()*0.02,16,12),m);
    const fy=Math.sin(a)>0?1:0;c.position.set(Math.cos(a)*0.24,0.33+r()*0.05+(fy?0.04:-0.02),Math.sin(a)*0.22);h.add(c)}
  // 거꾸로 쓴 볼캡
  const cm=smoothM(0x2c3566);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.255,40,20,0,Math.PI*2,0,Math.PI*0.42),cm);cap.position.y=0.31;cap.scale.set(1.02,1,1.02);h.add(cap);
  const brim=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.02,24,1,false,0,Math.PI),cm);brim.position.set(0,0.33,-0.25);brim.rotation.y=Math.PI/2;brim.scale.set(1,1,1.25);h.add(brim);
  const strap=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.05,0.02),smoothM(0xffd84d));strap.position.set(0,0.37,0.245);h.add(strap);
  const btn=new THREE.Mesh(new THREE.SphereGeometry(0.025,10,8),cm);btn.position.set(0,0.565,0);h.add(btn);
  for(const sx of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.018,0.012),lamb(0x4a2e1e));b.position.set(sx*0.09,0.32,0.24);b.rotation.z=sx*0.22;h.add(b);u['br'+sx]=b}
  // 큰 눈 하이라이트
  hideDefaultFace(h);u.eyes=[];
  for(const sx of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x1a1210));e.scale.set(0.9,1.15,0.5);e.position.set(sx*0.09,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,10,8),basic(0xffffff));hl.position.set(sx*0.09+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,18),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.7}));ck.position.set(sx*0.145,0.175,0.218);ck.rotation.y=sx*0.35;h.add(ck);(u.ck=u.ck||[]).push(ck)}
  // 입: 활짝(D) · 작은 웃음 · 놀람 · 삐죽
  const open=new THREE.Mesh(new THREE.CircleGeometry(0.06,20,Math.PI,Math.PI),basic(0x8a1f3a));open.position.set(0,0.175,0.247);h.add(open);u.open=open;
  const tg=new THREE.Mesh(new THREE.CircleGeometry(0.03,14,Math.PI,Math.PI),basic(0xff7f9a));tg.position.set(0,0.13,0.249);open.add(tg);tg.position.set(0,-0.03,0.001);
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.012,8,16,Math.PI),basic(0xb8405a));sm.rotation.z=Math.PI;sm.position.set(0,0.17,0.245);sm.visible=false;h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xb8405a));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.034,12,10),basic(0x8a2a40));om.scale.set(1,1.25,0.4);om.position.set(0,0.155,0.242);om.visible=false;h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.045,0.014,0.01),basic(0xb8405a));pt.position.set(0,0.16,0.247);pt.visible=false;h.add(pt);u.pout=pt;
  // 입 테이프 X
  const tp=new THREE.Group();for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.045,0.012),lamb(0xf4f0e2));b.rotation.z=s*0.55;tp.add(b)}tp.position.set(0,0.16,0.255);tp.visible=false;h.add(tp);u.tape=tp;
  // 하트 눈
  u.heyes=[-1,1].map(sx=>{const s=textSprite('♥',90,'#ff4f8b',0.0016);s.position.set(sx*0.09,0.26,0.27);s.visible=false;h.add(s);return s});
  // 맨투맨 디테일: 목 리브 + 가슴 로고
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.14,0.03,8,20),lamb(0xe98ab4));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  const logo=new THREE.Mesh(new THREE.CircleGeometry(0.07,18),basic(0xffd84d));logo.position.set(0,0.4,0.162);u.hip.add(logo);
  const st=new THREE.Mesh(new THREE.CircleGeometry(0.035,5),basic(0xff6fa8));st.position.set(0,0.4,0.164);u.hip.add(st);
  u.tears=[];for(const sx of[-1,1]){const d=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),new THREE.MeshBasicMaterial({color:0x8fd3ff}));d.scale.set(0.8,1.3,0.6);d.visible=false;d.position.set(sx*0.1,0.2,0.24);h.add(d);u.tears.push(d)}
  addShadow(p);return p}
// mode: grin(활짝) · smile · oh · frown · pout(삐짐: 볼 빵빵) · tape(입 테이프) · heart
function eFace(p,mode){const u=p.userData;const m=mode||'grin';
  u.open.visible=m==='grin'||m==='heart';u.smile.visible=m==='smile';u.oh.visible=m==='oh';u.frown.visible=m==='frown';u.pout.visible=m==='pout';u.tape.visible=m==='tape';
  u.ck.forEach(c=>{c.scale.setScalar(m==='pout'?1.9:1);c.material.opacity=m==='pout'?0.95:0.7});
  const he=m==='heart';u.heyes.forEach(s=>s.visible=he);u.eyes.forEach(e=>e.visible=!he);
  u['br-1'].rotation.z=m==='pout'||m==='frown'?0.35:-0.22;u['br1'].rotation.z=m==='pout'||m==='frown'?-0.35:0.22}
function eTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;if(on){const k=((t*1.3)+i*0.5)%1;d.position.y=0.21-k*0.16}})}
function signOn(p,text='INVISIBLE MODE'){const s=labelSprite(text,{fs:64,bg:'#ffffff',fg:'#b0306e',size:0.0015,r:14});s.center.set(0.5,0);s.position.set(0,0.62,0.05);p.userData.head.add(s);
  const band=new THREE.Mesh(new THREE.TorusGeometry(0.262,0.018,8,32),smoothM(0xff8fc8));band.rotation.x=Math.PI/2-0.25;band.position.y=0.36;p.userData.head.add(band);return s}
// 핫팩(흰 파우치 + 글씨)
function hotpack(){const m=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.02,0.14),new THREE.MeshLambertMaterial({map:canvasTex(200,140,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#ff6b5a';x.fillRect(0,0,w,26);x.fillStyle='#ff6b5a';x.font=`900 44px ${FONT}`;x.textAlign='center';x.fillText('HEAT',w/2,96)})}));return m}
// 말풍선은 소품(파라솔·덕트 등)에 가리지 않게 항상 앞에
{const _mb=makeBubble;makeBubble=function(text,o){const s=_mb(text,o);s.material.depthTest=false;s.renderOrder=20;return s}}
// 말풍선이 화면 위(인스타 UI·칩 영역)나 좌우로 벗어나면 렌더 직전에 화면 안쪽으로 끌어내림 (그 프레임만, 렌더 후 원위치)
{const _r=renderer.render.bind(renderer);const right=new THREE.Vector3(),up=new THREE.Vector3(),wp=new THREE.Vector3(),q=new THREE.Vector3();
 const TOPMIN=640,SIDE=30;
 renderer.render=function(scene,cam){const adj=[];
  if(cam.isPerspectiveCamera){cam.updateMatrixWorld();right.setFromMatrixColumn(cam.matrixWorld,0);up.setFromMatrixColumn(cam.matrixWorld,1);
   for(const o of scene.children){if(!o.isSprite||o.renderOrder!==20||!o.visible||o.scale.y<0.02)continue;
    const p0=o.position.clone();let moved=false;
    for(let i=0;i<80;i++){wp.copy(o.position);
      const top=(1-q.copy(wp).addScaledVector(up,o.scale.y).project(cam).y)/2*H;
      const lx=(q.copy(wp).addScaledVector(right,-o.scale.x/2).project(cam).x+1)/2*W,rx=(q.copy(wp).addScaledVector(right,o.scale.x/2).project(cam).x+1)/2*W;
      const dy=top<TOPMIN?-1:0,dx=lx<SIDE?1:(rx>W-SIDE?-1:0);if(!dy&&!dx)break;moved=true;
      o.position.addScaledVector(up,dy*0.025).addScaledVector(right,dx*0.025)}
    if(moved)adj.push([o,p0])}}
  _r(scene,cam);adj.forEach(([o,p])=>o.position.copy(p))};
 window.bubbleTops=(scene,cam)=>0;}
