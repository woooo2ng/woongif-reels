// ---------- 등장인물: INTJ 남자(궁합편 디자인) + 좋아하는 여자(노란 블라우스·긴 밤색 머리) + 보안실 경비원 ----------
function mkG(){ // ENFP 여자 (이방인편 디자인 그대로): 양갈래 번, 큰 눈, 웃는 입, 분홍 티 + 노란 치마, 매끈한 얼굴
  const p=makePerson(rng(31),{shirt:0xffdf8a,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(0xc99a7a));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smooth(0xa5673a);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(0.85,0.22,0.42);bang.position.set(0,0.39,0.14);h.add(bang);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.72),m);bk.position.y=0.25;h.add(bk);
  const lb=new THREE.Mesh(new THREE.CapsuleGeometry(0.2,0.26,8,24),m);lb.scale.set(1.15,1,0.62);lb.position.set(0,0.08,-0.13);h.add(lb);
  for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.052,0.3,6,16),m);s.position.set(sx*0.235,0.13,0.05);s.rotation.z=sx*0.05;h.add(s)}
  const rb=new THREE.Mesh(new THREE.TorusGeometry(0.268,0.017,8,40,Math.PI),smooth(0xff8f7a));rb.position.set(0,0.26,-0.02);rb.rotation.x=-0.25;h.add(rb);
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  addShadow(p);eFace(p,'smile');return p}
// grin 활짝 · joy 눈웃음+활짝 · smile · oh · frown · puff · flat · heart
function eFace(p,m){const u=p.userData;u.smile.visible=m==='smile';u.open.visible=m==='grin'||m==='joy'||m==='heart';u.oh.visible=m==='oh';u.frown.visible=m==='frown'||m==='puff';u.pt.visible=m==='flat';
  u.arcs.forEach(e=>e.visible=m==='joy');u.hearts.forEach(e=>e.visible=m==='heart');u.eyes.forEach(e=>e.visible=m!=='joy'&&m!=='heart');u.ck.forEach(c=>c.scale.setScalar(m==='puff'?1.8:m==='heart'||m==='joy'?1.45:1.1))}
function eTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;d.position.set((i?1:-1)*0.12,0.18-((t*1.6+i*0.5)%1)*0.11,0.24)})}
function mkJ(o={}){ // INTJ 남자 (#015 디자인): 남색 셔츠, 단정한 옆가르마, 얇은 안경, 무표정
  const p=makePerson(rng(77),{shirt:o.shirt||0x4a5aa8,pants:o.pants||0x2c3040});const u=p.userData,h=u.head;h.children[0].material=skinMat(0xffdcc0);u.arms.forEach(a=>a.children[1].material=lamb(0xffdcc0));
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
    const fr=new THREE.Mesh(new THREE.TorusGeometry(0.03,0.01,8,16,Math.PI),basic(0x8a4a4a));fr.position.set(0,0.13,0.247);h.add(fr);u.frown=fr;const om=new THREE.Mesh(new THREE.SphereGeometry(0.028,14,10),basic(0x8a3a4a));om.scale.set(1,1.2,0.4);om.position.set(0,0.148,0.242);h.add(om);u.oh=om;
  u.ears=[-1,1].map(s=>{const m2=new THREE.MeshLambertMaterial({color:0xffd3b4,emissive:0x2a1a10});const q=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,14),m2);q.scale.set(0.55,1,0.8);q.position.set(s*0.258,0.215,0.0);h.add(q);return q});
  u.ck=[-1,1].map(s=>{const c=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff8f9f,transparent:true,opacity:0}));c.position.set(s*0.155,0.17,0.214);c.rotation.y=s*0.35;h.add(c);return c});
  if(!o.mini){p.scale.setScalar(0.88);h.scale.setScalar(1.28);h.position.y=0.64}
  addShadow(p);jFace(p,'flat');return p}
function jFace(p,m,blush=0){const u=p.userData;u.mouth.visible=m==='flat';u.smile.visible=m==='smile';u.frown.visible=m==='frown';u.oh.visible=m==='oh';u.ck.forEach(c=>c.material.opacity=blush*0.85)}
function earRed(p,k){p.userData.ears.forEach(e=>{e.material.color.setRGB(1,0.83-0.68*k,0.71-0.55*k);e.material.emissive.setRGB(0.16+0.75*k,0.1-0.08*k,0.06);e.scale.set(0.55+0.45*k,1+0.65*k,0.8+0.3*k)})}
function guard(role){const p=mkJ({mini:1,shirt:0x39435f,pants:0x2b3040});const u=p.userData,h=u.head;p.scale.setScalar(0.62);h.scale.setScalar(2.0);h.position.y=0.58;
  const cm=smooth(role==='chief'?0x8a2f3f:0x26304f);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.262,0.13,36),cm);c.position.set(0,0.47,-0.02);c.rotation.x=-0.12;h.add(c);const br=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.02,30,1,false,-Math.PI/2,Math.PI),cm);br.scale.set(1.15,1,0.95);br.position.set(0,0.41,0.13);br.rotation.x=0.12;h.add(br);
  const bd=new THREE.Mesh(new THREE.CircleGeometry(0.045,6),basic(0xffd84d));bd.position.set(0,0.485,0.27);bd.rotation.x=-0.12;h.add(bd);const bg=new THREE.Mesh(new THREE.CircleGeometry(0.06,6),basic(0xffd84d));bg.position.set(0.13,0.45,0.163);u.hip.add(bg);const bt=new THREE.Mesh(new THREE.BoxGeometry(0.54,0.08,0.34),lamb(0x1c2030));bt.position.y=0.05;u.hip.add(bt);return p}
// 머릿속 보안실: 큰 화면 + 잠긴 금고문. boards=[작은 줄, 큰 줄, 배경색]
function security(boards,o={}){const M=mindRoom({bg:o.bg||0xb9c4dc,wall:o.wall||'#b9c4dc',wains:o.wains||0x71809f});
  const bd=boards.map(([a,b,c])=>{const m=boardMesh(1.75,0.8,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffe27a';x.font=`900 72px ${FONT}`;x.fillText(a,w/2,h*0.25);x.fillStyle='#fff';let f=118;x.font=`900 ${f}px ${FONT}`;while(x.measureText(b).width>w-50){f-=4;x.font=`900 ${f}px ${FONT}`}x.fillText(b,w/2,h*0.65)},0x3a4258);m.position.set(-0.62,1.92,-1.3);M.add(m);return m});
  const D=new THREE.Group();D.position.set(1.22,0.0,-1.25);M.add(D);const fr=new THREE.Mesh(new THREE.BoxGeometry(1.16,1.9,0.1),lamb(0x4a536b));fr.position.y=0.95;D.add(fr);const ins=new THREE.Mesh(new THREE.PlaneGeometry(0.94,1.72),basic(0xfff3c4));ins.position.set(0,0.88,0.052);D.add(ins);const ht=textSprite('♥',150,'#ff6f9a',0.0032);ht.position.set(0,0.95,0.12);D.add(ht);
  const hg=new THREE.Group();hg.position.set(0.47,0,0.07);D.add(hg);const dr=new THREE.Mesh(new THREE.BoxGeometry(0.94,1.72,0.09),lamb(0x8e9ab4));dr.position.set(-0.47,0.88,0);hg.add(dr);const wh=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.03,10,28),lamb(0xdfe5f0));wh.position.set(-0.47,0.85,0.09);hg.add(wh);for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.03,0.03),lamb(0xdfe5f0));s.position.set(-0.47,0.85,0.09);s.rotation.z=i*Math.PI/3;hg.add(s)}
  const sg=boardMesh(0.62,0.2,(x,w,h)=>{x.fillStyle='#d8384c';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`900 48px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('출입 금지',w/2,h/2)});sg.position.set(-0.47,1.42,0.07);hg.add(sg);
  const G=['chief','a','b'].map((r,i)=>{const p=guard(r);p.position.set([-0.15,-1.15,0.72][i],0,[0.45,0.2,0.25][i]);M.add(p);return p});const si=siren(M,-1.72,2.25,-1.0);
  const cam=new THREE.PerspectiveCamera(36,916/576,0.1,60);cam.position.set(0,1.45,4.6);cam.lookAt(0,1.2,0);
  return {M,cam,G,hg,si,show:i=>bd.forEach((b,k)=>b.visible=k===i),door:k=>{hg.rotation.y=k*2.0;ht.visible=k>0.2;const s=1+0.12*Math.sin(k*20);ht.scale.set(ht.userData.base[0]*s,ht.userData.base[1]*s,1);wh.rotation.z=k*4},
    alert:t=>{si(t);G.forEach((p,i)=>{standPose(p);jFace(p,'oh');const u=p.userData,x0=[-0.15,-1.15,0.72][i];p.position.x=x0+Math.sin(t*5+i*2)*0.18;walkPose(p,t*16+i,0.6);p.rotation.y=Math.cos(t*5+i*2)*0.5;u.arms[1].rotation.set(0,0,i===0?2.6:0.9);u.arms[0].rotation.set(0,0,i===0?-2.6:-0.9)})},
    calm:(t,m='flat')=>G.forEach((p,i)=>{standPose(p);jFace(p,m);p.rotation.y=0;p.userData.head.rotation.set(0,0,Math.sin(t*3+i)*0.03);p.userData.arms.forEach((a,j)=>a.rotation.set(0.4,0,j?-0.12:0.12))}),
    cry:t=>G.forEach((p,i)=>{standPose(p);jFace(p,'smile',1);p.rotation.y=i?(i===1?0.3:-0.2):0.35;p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*7+i))*0.07;p.userData.arms.forEach((a,j)=>a.rotation.set(0,0,(j?1:-1)*(2.5+Math.sin(t*11+i)*0.2)))})}}
const FC=[[0xf2c45a,0x4a3426],[0x9ad19a,0x2a2220],[0xc9a8ff,0x6b4a2f],[0xff9f7a,0x1d1d24],[0x8ab4e8,0x4a3426],[0xf2a7b8,0x3a2f2a],[0xd8d2c0,0x2a2220],[0x7fd0c4,0x6b4a2f]];
function friend(i){const [s,hr]=FC[i%8];const g=i%2;const p=makePerson(rng(100+i*7),{shirt:s,pants:[0x4a5266,0x6b6257,0x55506a][i%3],hair:hr});const h=p.userData.head;if(g){h.children[1].visible=false;hairBob(h,smoothM(hr));h.children.forEach(o=>{if(o.geometry.parameters.width===0.11)o.visible=false})}h.children[0].material=skinMat([0xffdcc0,0xf6cfae,0xffe3cf][i%3]);p.scale.setScalar(0.8+(i%3)*0.03);h.scale.setScalar(1.3);const m=new THREE.Mesh(new THREE.CircleGeometry(0.045,20,Math.PI,Math.PI),basic(0xa8384e));m.position.set(0,0.165,0.249);h.add(m);addShadow(p);return p}
function street(o={}){const R=new THREE.Scene();R.fog=new THREE.Fog(o.fog||0xdff0ff,18,60);addLights(R,{sky:0xffffff,ground:0xb8b0a0,hemi:2.5,dir:1.5,dpos:[4,7,8],sun:o.sun||0xffffff});const r=rng(o.seed||21);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(60,80),lamb(o.ground||0xb7d3a0));g.rotation.x=-Math.PI/2;g.position.z=-20;R.add(g);sidewalk(R,0.4,40,4.6);
  for(let i=0;i<7;i++){const b=makeBuilding(r,3,3+r()*4,3,{lit:o.lit||0.05,win:o.win||'#8fb0cc',wall:pick(r,o.walls||['#f3e3cf','#dfe6ee','#f6d9cf','#e3ecd9'])});b.position.set(-10+i*3.4,b.position.y,-24);R.add(b)}
  for(const [x,z] of[[-2.1,-2.6],[2.1,-2.8],[-3.3,-6],[3.3,-6.4]])tree(R,x,z,1.1,o.leaf||0x7cbf74);return R}
