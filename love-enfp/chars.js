// ---------- 등장인물: ENFP 여자(이방인편 디자인) + 좋아하는 남자(하늘색 니트·검은 머리) ----------
function mkE(){ // ENFP 여자 (이방인편 디자인 그대로): 양갈래 번, 큰 눈, 웃는 입, 분홍 티 + 노란 치마, 매끈한 얼굴
  const p=makePerson(rng(31),{shirt:0xff9fcf,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(0xfff0a8));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smooth(0x7a4a32);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(0.85,0.22,0.42);bang.position.set(0,0.39,0.14);h.add(bang);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.72),m);bk.position.y=0.25;h.add(bk);
  for(const sx of[-1,1]){const bun=new THREE.Mesh(new THREE.SphereGeometry(0.1,24,18),m);bun.position.set(sx*0.17,0.47,-0.06);h.add(bun);
    const tie=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.018,8,16),smooth(0xff4d8d));tie.position.set(sx*0.15,0.42,-0.05);tie.rotation.set(0.3,0,sx*0.75);h.add(tie)}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  addShadow(p);eFace(p,'grin');return p}
// grin 활짝 · joy 눈웃음+활짝 · smile · oh · frown · puff · flat · heart
function eFace(p,m){const u=p.userData;u.smile.visible=m==='smile';u.open.visible=m==='grin'||m==='joy'||m==='heart';u.oh.visible=m==='oh';u.frown.visible=m==='frown'||m==='puff';u.pt.visible=m==='flat';
  u.arcs.forEach(e=>e.visible=m==='joy');u.hearts.forEach(e=>e.visible=m==='heart');u.eyes.forEach(e=>e.visible=m!=='joy'&&m!=='heart');u.ck.forEach(c=>c.scale.setScalar(m==='puff'?1.8:m==='heart'||m==='joy'?1.45:1.1))}
function eTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;d.position.set((i?1:-1)*0.12,0.18-((t*1.6+i*0.5)%1)*0.11,0.24)})}
function mkCrush(){ // 좋아하는 남자: 크림 니트 + 밝은 갈색 머리 + 웃는 입, MBTI 안 밝힘
  const p=makePerson(rng(58),{shirt:0xbfe0f5,pants:0x4a5266});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(0xffdcc0);u.arms.forEach(a=>a.children[1].material=lamb(0xffdcc0));h.children[1].visible=false;hideDefaultFace(h);
  const m=smooth(0x2e2724);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.264,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.25;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.64),m);bk.position.y=0.25;h.add(bk);
  for(const [x,rz] of [[-0.1,0.3],[0.09,-0.35]]){const b=new THREE.Mesh(new THREE.SphereGeometry(0.13,32,16),m);b.scale.set(1.05,0.42,0.5);b.position.set(x,0.415,0.15);b.rotation.z=rz;h.add(b)}
  u.arcs=[];u.dots=[];u.ck=[];for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.TorusGeometry(0.036,0.012,8,18,Math.PI),basic(0x3a2418));e.position.set(sx*0.095,0.24,0.242);h.add(e);u.arcs.push(e);
    const o=new THREE.Mesh(new THREE.SphereGeometry(0.04,20,16),basic(0x3a2418));o.scale.set(0.85,1.15,0.5);o.position.set(sx*0.095,0.25,0.234);h.add(o);const hl=new THREE.Mesh(new THREE.SphereGeometry(0.013,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.013,0.268,0.254);h.add(hl);u.dots.push(o,hl);
    const br=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.012),basic(0x2e2724));br.position.set(sx*0.1,0.327,0.235);br.rotation.z=-sx*0.35;h.add(br);u.dots.push(br);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.042,20),new THREE.MeshBasicMaterial({color:0xffa9a0,transparent:true,opacity:0.7}));ck.position.set(sx*0.155,0.18,0.214);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const mo=new THREE.Mesh(new THREE.CircleGeometry(0.05,24,Math.PI,Math.PI),basic(0xa8384e));mo.position.set(0,0.178,0.253);h.add(mo);u.mo=mo;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.033,0.011,8,16,Math.PI),basic(0xa8384e));fr.position.set(0,0.135,0.247);h.add(fr);u.fr=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.03,14,10),basic(0x9a3048));om.scale.set(1,1.2,0.4);om.position.set(0,0.15,0.242);h.add(om);u.om=om;
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.035,8,20),lamb(0x94c3e2));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  const hem=new THREE.Mesh(new THREE.BoxGeometry(0.54,0.08,0.34),lamb(0x94c3e2));hem.position.y=0.04;u.hip.add(hem);
  const kn=new THREE.MeshLambertMaterial({color:0xc4e4f8,emissive:0x10202a,flatShading:true});p.traverse(o=>{if(o.isMesh&&o.material===lamb(0xbfe0f5))o.material=kn});
  p.scale.setScalar(0.86);h.scale.setScalar(1.28);h.position.y=0.64;addShadow(p);cFace(p,'happy');return p}
function cFace(p,m){const u=p.userData;u.arcs.forEach(e=>e.visible=m==='happy');u.dots.forEach(e=>e.visible=m!=='happy');u.mo.visible=m==='happy';u.fr.visible=m==='sad';u.om.visible=m==='oh'}
function mini(role){const p=mkE();const u=p.userData,h=u.head;p.scale.setScalar(0.62);h.scale.setScalar(2.0);h.position.y=0.58;
  if(role==='anchor'){const j=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.62,0.34),lamb(0x3c4a86));j.position.y=0.33;u.hip.add(j);const s=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.6,0.02),lamb(0xffffff));s.position.set(0,0.33,0.172);u.hip.add(s);const t=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.34,0.02),lamb(0xff4d6a));t.position.set(0,0.36,0.184);u.hip.add(t);u.arms.forEach(a=>a.children[0].material=lamb(0x3c4a86))}
  if(role==='cam'||role==='pd'){const b=new THREE.Mesh(new THREE.TorusGeometry(0.275,0.02,8,30,Math.PI),basic(0x33343f));b.position.set(0,0.27,0);h.add(b);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.075,0.05,20),basic(0x33343f));e.rotation.z=Math.PI/2;e.position.set(s*0.275,0.24,0);h.add(e)}}
  if(role==='pd'){const n=boardMesh(0.42,0.3,(x,w,hh)=>{x.fillStyle='#fff';x.fillRect(0,0,w,hh);x.fillStyle='#e2455a';x.font=`900 74px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('큐!',w/2,hh/2)},0x33343f);n.position.set(0,0.24,0.46);u.hip.add(n)}
  return p}
function tvCam(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.24,0.42),lamb(0x3a3f4a));b.position.y=0.86;g.add(b);const l=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.16,20),lamb(0x22242c));l.rotation.x=Math.PI/2;l.position.set(0,0.86,-0.28);g.add(l);const r=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),basic(0xff3b4e));r.position.set(0.09,1.0,0.1);g.add(r);for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.02,0.78,6),lamb(0x55585f));s.position.set(Math.cos(i*2.1)*0.12,0.38,Math.sin(i*2.1)*0.12);g.add(s)}return g}
// 머릿속 생방송 방송국. texts: 뒤 화면 문구 [작은 줄, 큰 줄, 배경색]
function newsroom(texts,o={}){const M=mindRoom({bg:o.bg||0xcfdcff,wall:o.wall||'#cfdcff',wains:o.wains||0x8ea6ec});
  const bd=texts.map(([a,b,c])=>{const m=boardMesh(2.5,0.82,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffe27a';x.font=`900 88px ${FONT}`;x.fillText(a,w/2,h*0.25);x.fillStyle='#fff';let f=138;x.font=`900 ${f}px ${FONT}`;while(x.measureText(b).width>w-50){f-=4;x.font=`900 ${f}px ${FONT}`}x.fillText(b,w/2,h*0.66)});m.position.set(0,1.98,-1.3);M.add(m);return m});
  const on=boardMesh(0.62,0.2,(x,w,h)=>{x.fillStyle='#e2283f';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`900 52px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('ON AIR',w/2,h/2)}),off=boardMesh(0.62,0.2,(x,w,h)=>{x.fillStyle='#6b7080';x.fillRect(0,0,w,h);x.fillStyle='#b9bdc9';x.font=`900 52px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('ON AIR',w/2,h/2)});[on,off].forEach(m=>{m.position.set(-1.62,2.15,-1.28);M.add(m)});
  const A=mini('anchor');A.position.set(0,0.02,-0.05);M.add(A);table(M,0,0.45,1.5,0.5,0.5,0xffffff);const C=mini('cam');C.position.set(-1.22,0,0.35);C.rotation.y=0.9;M.add(C);const tc=tvCam();tc.position.set(-0.86,0,0.62);tc.scale.setScalar(0.72);tc.rotation.y=2.4+Math.PI;M.add(tc);const D=mini('pd');D.position.set(1.22,0,0.3);D.rotation.y=-0.35;M.add(D);
  const cam=new THREE.PerspectiveCamera(36,916/576,0.1,60);cam.position.set(0,1.45,4.6);cam.lookAt(0,1.2,0);
  return {M,cam,A,C,D,show:(i,live=true)=>{bd.forEach((b,k)=>b.visible=k===i);on.visible=live;off.visible=!live},
    party:t=>{[A,C,D].forEach((p,i)=>{standPose(p);eFace(p,'joy');const u=p.userData;u.hip.position.y=0.8+Math.abs(Math.sin(t*8+i))*0.12;if(i!==2){u.arms[0].rotation.set(0,0,-2.5+Math.sin(t*14+i)*0.3);u.arms[1].rotation.set(0,0,2.5-Math.sin(t*14+i)*0.3)}else u.arms.forEach((a,j)=>a.rotation.set(-1,0,j?-0.1:0.1));u.head.rotation.z=Math.sin(t*7+i)*0.1})},
    panic:t=>{[A,C,D].forEach((p,i)=>{standPose(p);eFace(p,i===1?'frown':'oh');const u=p.userData;eTears(p,t,i!==1);u.arms.forEach((a,j)=>a.rotation.set(i===2?-1:-2.7,0,(j?1:-1)*(i===2?-0.1:0.12)));u.head.rotation.z=Math.sin(t*19+i)*0.1;p.position.x=[0,-1.22,1.22][i]+Math.sin(t*23+i*2)*0.025})},
    hush:t=>{[A,C,D].forEach((p,i)=>{standPose(p);eFace(p,'flat');const u=p.userData;u.arms.forEach((a,j)=>a.rotation.set(-1.0,0,j?-0.45:0.45));u.head.rotation.set(0.05,0,0)})}}}
const FC=[[0xf2c45a,0x4a3426],[0x9ad19a,0x2a2220],[0xc9a8ff,0x6b4a2f],[0xff9f7a,0x1d1d24],[0x8ab4e8,0x4a3426],[0xf2a7b8,0x3a2f2a],[0xd8d2c0,0x2a2220],[0x7fd0c4,0x6b4a2f]];
function friend(i){const [s,hr]=FC[i%8];const g=i%2;const p=makePerson(rng(100+i*7),{shirt:s,pants:[0x4a5266,0x6b6257,0x55506a][i%3],hair:hr});const h=p.userData.head;if(g){h.children[1].visible=false;hairBob(h,smoothM(hr));h.children.forEach(o=>{if(o.geometry.parameters.width===0.11)o.visible=false})}h.children[0].material=skinMat([0xffdcc0,0xf6cfae,0xffe3cf][i%3]);p.scale.setScalar(0.8+(i%3)*0.03);h.scale.setScalar(1.3);const m=new THREE.Mesh(new THREE.CircleGeometry(0.045,20,Math.PI,Math.PI),basic(0xa8384e));m.position.set(0,0.165,0.249);h.add(m);addShadow(p);return p}
function dance(p,t,ph=0){const u=p.userData,b=t*7+ph;u.hip.position.y=0.8+Math.abs(Math.sin(b))*0.09;u.hip.rotation.z=Math.sin(b)*0.13;u.legs[0].rotation.set(Math.max(0,Math.sin(b))*-0.7,0,-0.06);u.legs[1].rotation.set(Math.max(0,-Math.sin(b))*-0.7,0,0.06);const s=Math.sin(b);u.arms[0].rotation.set(0,0,-1.7-s*0.95);u.arms[1].rotation.set(0,0,1.7-s*0.95);u.head.rotation.z=-Math.sin(b)*0.14}
function street(o={}){const R=new THREE.Scene();R.fog=new THREE.Fog(o.fog||0xdff0ff,18,60);addLights(R,{sky:0xffffff,ground:0xb8b0a0,hemi:2.5,dir:1.5,dpos:[4,7,8],sun:o.sun||0xffffff});const r=rng(o.seed||21);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(60,80),lamb(o.ground||0xb7d3a0));g.rotation.x=-Math.PI/2;g.position.z=-20;R.add(g);sidewalk(R,0.4,40,4.6);
  for(let i=0;i<7;i++){const b=makeBuilding(r,3,3+r()*4,3,{lit:o.lit||0.05,win:o.win||'#8fb0cc',wall:pick(r,o.walls||['#f3e3cf','#dfe6ee','#f6d9cf','#e3ecd9'])});b.position.set(-10+i*3.4,b.position.y,-24);R.add(b)}
  for(const [x,z] of[[-2.1,-2.6],[2.1,-2.8],[-3.3,-6],[3.3,-6.4]])tree(R,x,z,1.1,o.leaf||0x7cbf74);return R}
