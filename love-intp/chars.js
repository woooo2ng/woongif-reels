// ---------- 등장인물: INTP 남자 + 좋아하는 여자(노란 가디건) + 친구 + 머릿속 연구실 ----------
function mkN(o={}){ // INTP 남자: 매끈한 짙은 갈색 머리 + 동그란 안경 + 연보라 후드티, 반쯤 감긴 눈. lab=흰 가운
  const vv='N',D={shirt:o.lab?0xffffff:0xb7a2ec,pants:0x4a4a5e,hair:0x4a3630};const p=makePerson(rng(42),{shirt:D.shirt,pants:D.pants});const u=p.userData,h=u.head;h.children[0].material=skinMat(0xffdcc0);u.arms.forEach(a=>a.children[1].material=lamb(0xffdcc0));h.children[1].visible=false;hideDefaultFace(h);
  const m=smoothM(D.hair);m.side=THREE.DoubleSide;const cap=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.3;h.add(cap);const bk=new THREE.Mesh(new THREE.SphereGeometry(0.26,40,24,Math.PI,Math.PI,0,Math.PI*0.62),m);bk.position.y=0.25;h.add(bk);
  const blob=(x,y,z,r,sx,sy,sz,q=0.1)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(q,28,20),m);s.scale.set(sx,sy,sz);s.position.set(x,y,z);s.rotation.z=r;h.add(s);return s};
  {const tp=new THREE.Mesh(new THREE.SphereGeometry(0.272,44,26,0,Math.PI*2,0,Math.PI*0.44),m);tp.scale.set(1.02,1.1,1.02);tp.position.set(0,0.248,-0.012);tp.rotation.x=-0.4;h.add(tp);cap.rotation.x=-0.48;bk.geometry=new THREE.SphereGeometry(0.266,40,28,Math.PI,Math.PI,0,Math.PI*0.7);
    const gm=smooth(0x3a3346);for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(0.072,0.0095,12,40),gm);r.position.set(s*0.097,0.24,0.27);h.add(r);const tm=new THREE.Mesh(new THREE.CapsuleGeometry(0.007,0.16,6,10),gm);tm.rotation.x=Math.PI/2;tm.rotation.z=s*0.42;tm.position.set(s*0.205,0.25,0.19);h.add(tm)}const bg=new THREE.Mesh(new THREE.CapsuleGeometry(0.0075,0.03,6,10),gm);bg.rotation.z=Math.PI/2;bg.position.set(0,0.246,0.278);h.add(bg);
    u.lids=[-1,1].map(s=>{const g=new THREE.Group();const mt=new THREE.MeshLambertMaterial({color:0xffdcc0,emissive:0x2a1a10});const l=new THREE.Mesh(new THREE.SphereGeometry(0.05,28,18,0,Math.PI*2,0,Math.PI*0.44),mt);l.scale.set(1.02,1.05,0.62);g.add(l);const ln=new THREE.Mesh(new THREE.CapsuleGeometry(0.0055,0.075,6,12),basic(0x2a1c16));ln.rotation.z=Math.PI/2;ln.position.set(0,0.008,0.031);g.add(ln);g.position.set(s*0.095,0.247,0.232);g.material=mt;h.add(g);return g})}
  u.dots=[];u.arcs=[];u.br=[];for(const sx of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.042,20,16),basic(0x2a1c16));e.scale.set(0.92,1.12,0.5);e.position.set(sx*0.095,0.245,0.234);h.add(e);const hl=new THREE.Mesh(new THREE.SphereGeometry(0.014,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.014,0.264,0.254);h.add(hl);u.dots.push(e,hl);
    const a=new THREE.Mesh(new THREE.TorusGeometry(0.037,0.012,8,18,Math.PI),basic(0x2a1c16));a.position.set(sx*0.095,0.235,0.243);h.add(a);u.arcs.push(a);const b=new THREE.Mesh(new THREE.BoxGeometry(0.085,0.018,0.012),basic(vv==='D'?0x23232b:vv==='N'?0x4a3630:vv==='F'?0x9a4a26:vv==='B'?0x3a2a22:vv==='A'?0x6a4326:0x9a6a36));b.position.set(sx*0.1,0.345,0.232);h.add(b);u.br.push(b);{b.geometry=new THREE.CapsuleGeometry(0.0085,0.062,6,14);b.geometry.rotateZ(Math.PI/2);b.position.z=0.237;b.rotation.y=sx*0.35}}
  const T=(w,r,y,flip)=>{const q=new THREE.Mesh(new THREE.TorusGeometry(w,r,8,20,Math.PI),basic(0xa0404a));if(flip)q.rotation.z=Math.PI;q.position.set(0,y,0.247);h.add(q);return q};u.smirk=T(0.042,0.011,0.168,1);u.smirk.position.x=0.03;u.smirk.rotation.z=Math.PI+0.28;u.smile=T(0.042,0.011,0.166,1);u.frown=T(0.034,0.011,0.135,0);
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.06,24,Math.PI,Math.PI),basic(0x9a2f3a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const te=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.014,0.004),basic(0xffffff));te.position.set(0,-0.008,0.002);op.add(te);const fl=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.013,0.012),basic(0xa0404a));fl.position.set(0,0.15,0.248);h.add(fl);u.flat=fl;const om=new THREE.Mesh(new THREE.SphereGeometry(0.03,14,10),basic(0x8a3a4a));om.scale.set(1,1.25,0.4);om.position.set(0,0.148,0.242);h.add(om);u.oh=om;
  u.ck=[-1,1].map(s=>{const c=new THREE.Mesh(new THREE.CircleGeometry(0.046,20),new THREE.MeshBasicMaterial({color:0xff8f8f,transparent:true,opacity:0}));c.position.set(s*0.155,0.175,0.214);c.rotation.y=s*0.35;h.add(c);return c});
  const box=(w,hh,d,x,y,z,col)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),lamb(col));q.position.set(x,y,z);u.hip.add(q);return q};
  if(o.lab){for(const s of[-1,1]){const l=box(0.14,0.2,0.03,s*0.1,0.54,0.168,0xf0f0f6);l.rotation.z=s*0.35}box(0.13,0.34,0.02,0,0.46,0.163,0xb7a2ec);const ct=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.36,0.34,4,1,true),lamb(0xffffff));ct.material.side=THREE.DoubleSide;ct.rotation.y=Math.PI/4;ct.scale.z=0.72;ct.position.y=-0.12;u.hip.add(ct)}
  else{const hd=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.055,14,34),smooth(0xa68fe0));hd.rotation.x=Math.PI/2-0.2;hd.position.set(0,0.62,-0.02);u.hip.add(hd);box(0.32,0.17,0.02,0,0.17,0.168,0xa68fe0);for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CapsuleGeometry(0.009,0.15,6,10),smooth(0xffffff));c.position.set(s*0.06,0.49,0.178);u.hip.add(c)}box(0.54,0.06,0.34,0,0.03,0,0xa68fe0)}
  if(o.bald){cap.visible=bk.visible=false;u.br.forEach(q=>q.position.z=0.238)}
  if(o.mini){p.scale.setScalar(0.62);h.scale.setScalar(2.0);h.position.y=0.58}else{p.scale.setScalar(0.87);h.scale.setScalar(1.28);h.position.y=0.64}
  addShadow(p);pFace(p,'smirk');return p}
// smirk 장난 · grin 활짝 · joy 눈웃음 · smile · oh · flat 정색 · frown
function pFace(p,m,blush=0){const u=p.userData;u.smirk.visible=m==='smirk';u.open.visible=m==='grin'||m==='joy';u.smile.visible=m==='smile';u.oh.visible=m==='oh';u.flat.visible=m==='flat';u.frown.visible=m==='frown';u.arcs.forEach(e=>e.visible=m==='joy');u.dots.forEach(e=>e.visible=m!=='joy');if(u.lids)u.lids.forEach(e=>e.visible=m!=='joy'&&m!=='oh');
  u.br.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=m==='frown'?s*0.25:m==='flat'?0:m==='smirk'?(i?0.18:0.1):m==='oh'?-s*0.12:-s*0.1;b.position.y=m==='oh'?0.352:m==='flat'?0.335:0.342});u.ck.forEach(c=>c.material.opacity=blush*0.8)}
function mkL(o={}){ // 좋아하는 여자: 노란 가디건 + 하늘색 치마, 캐러멜색 긴 머리, MBTI 안 밝힘
  const p=makePerson(rng(31),{shirt:0xffd05c,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(0xa9cdf0));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smoothM(0xa5653c);m.side=THREE.DoubleSide;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.266,44,26,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.46;h.add(cap);
  const tp=new THREE.Mesh(new THREE.SphereGeometry(0.27,44,26,0,Math.PI*2,0,Math.PI*0.44),m);tp.scale.set(1.02,1.07,1.02);tp.position.set(0,0.248,-0.012);tp.rotation.x=-0.4;h.add(tp);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.268,44,28,Math.PI,Math.PI,0,Math.PI*0.76),m);bk.position.y=0.25;h.add(bk);
  for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.036,0.2,8,20),m);s.position.set(sx*0.243,0.2,0.05);s.rotation.z=sx*0.06;h.add(s)}
  const lb=new THREE.Mesh(new THREE.CapsuleGeometry(0.2,0.36,10,30),m);lb.scale.set(1.2,1,0.55);lb.position.set(0,0.02,-0.13);h.add(lb);for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.05,0.4,8,20),m);s.position.set(sx*0.243,0.05,0.03);s.rotation.z=sx*0.05;h.add(s)}const rb=new THREE.Mesh(new THREE.SphereGeometry(0.03,20,14),smooth(0xff7f8f));rb.position.set(0.2,0.36,0.16);h.add(rb);
  const inn=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.6,0.02),lamb(0xfff6e2));inn.position.set(0,0.33,0.165);u.hip.add(inn);
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  if(o.mini){p.scale.setScalar(0.62);h.scale.setScalar(1.9);h.position.y=0.6}addShadow(p);eFace(p,'smile');return p}
function mkG(){ // 친구·동료 여자: 분홍 블라우스 + 흰 치마, 긴 흑갈색 머리 + 앞머리, MBTI 안 밝힘
  const p=makePerson(rng(31),{shirt:0xffb3cb,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(0xffffff));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smoothM(0x3a2c30);m.side=THREE.DoubleSide;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(1.0,0.25,0.42);bang.position.set(0,0.378,0.145);h.add(bang);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,24,Math.PI,Math.PI,0,Math.PI*0.72),m);bk.position.y=0.25;h.add(bk);
  const lb=new THREE.Mesh(new THREE.CapsuleGeometry(0.2,0.34,8,24),m);lb.scale.set(1.2,1,0.6);lb.position.set(0,0.04,-0.13);h.add(lb);for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.055,0.36,6,16),m);s.position.set(sx*0.238,0.1,0.045);s.rotation.z=sx*0.05;h.add(s)}
  for(let i=0;i<2;i++){const c=new THREE.Mesh(new THREE.CapsuleGeometry(0.014,0.07,6,12),smooth(i?0xffffff:0xffd84d));c.rotation.z=1.1;c.position.set(0.175,0.4-i*0.045,0.17);h.add(c)}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  addShadow(p);eFace(p,'smile');return p}
function eFace(p,m){const u=p.userData;u.smile.visible=m==='smile';u.open.visible=m==='grin'||m==='joy'||m==='heart';u.oh.visible=m==='oh';u.frown.visible=m==='frown'||m==='puff';u.pt.visible=m==='flat';
  u.arcs.forEach(e=>e.visible=m==='joy');u.hearts.forEach(e=>e.visible=m==='heart');u.eyes.forEach(e=>e.visible=m!=='joy'&&m!=='heart');u.ck.forEach(c=>c.scale.setScalar(m==='puff'?1.8:m==='heart'||m==='joy'?1.45:1.1))}
function eTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;d.position.set((i?1:-1)*0.12,0.18-((t*1.6+i*0.5)%1)*0.11,0.24)})}
const FC=[[0xf2c45a,0x4a3426],[0x9ad19a,0x2a2220],[0xc9a8ff,0x6b4a2f],[0xff9f7a,0x1d1d24],[0x8ab4e8,0x4a3426],[0xf2a7b8,0x3a2f2a],[0xd8d2c0,0x2a2220],[0x7fd0c4,0x6b4a2f]];
function friend(i){const [s,hr]=FC[i%8];const g=i%2;const p=makePerson(rng(100+i*7),{shirt:s,pants:[0x4a5266,0x6b6257,0x55506a][i%3],hair:hr});const h=p.userData.head;if(g){h.children[1].visible=false;const hm=smoothM(hr);hm.side=THREE.DoubleSide;hairBob(h,hm);h.children.forEach(o=>{if(o.geometry.parameters.width===0.11)o.visible=false})}h.children[0].material=skinMat([0xffdcc0,0xf6cfae,0xffe3cf][i%3]);p.scale.setScalar(0.8+(i%3)*0.03);h.scale.setScalar(1.3);const m=new THREE.Mesh(new THREE.CircleGeometry(0.045,20,Math.PI,Math.PI),basic(0xa8384e));m.position.set(0,0.165,0.249);h.add(m);addShadow(p);return p}
function street(o={}){const R=new THREE.Scene();R.fog=new THREE.Fog(o.fog||0xdff0ff,18,60);addLights(R,{sky:0xffffff,ground:0xb8b0a0,hemi:2.5,dir:1.5,dpos:[4,7,8],sun:o.sun||0xffffff});const r=rng(o.seed||21);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(60,80),lamb(o.ground||0xb7d3a0));g.rotation.x=-Math.PI/2;g.position.z=-20;R.add(g);sidewalk(R,0.4,40,4.6);
  for(let i=0;i<7;i++){const b=makeBuilding(r,3,3+r()*4,3,{lit:o.lit||0.05,win:o.win||'#8fb0cc',wall:pick(r,o.walls||['#f3e3cf','#dfe6ee','#f6d9cf','#e3ecd9'])});b.position.set(-10+i*3.4,b.position.y,-24);R.add(b)}
  for(const [x,z] of[[-2.1,-2.6],[2.1,-2.8],[-3.3,-6],[3.3,-6.4]])tree(R,x,z,1.1,o.leaf||0x7cbf74);return R}



function redden(p,k){const m=p.userData.head.children[0].material;if(!p.userData.sk){p.userData.sk=m.color.clone();p.userData.rd=new THREE.Color(0xff8f80)}m.color.copy(p.userData.sk).lerp(p.userData.rd,k);if(p.userData.lids)p.userData.lids.forEach(l=>l.material.color.copy(m.color))}
function heart3(){const s=new THREE.Shape();s.moveTo(0,-0.16);s.bezierCurveTo(-0.05,-0.1,-0.19,-0.02,-0.19,0.07);s.bezierCurveTo(-0.19,0.17,-0.05,0.19,0,0.09);s.bezierCurveTo(0.05,0.19,0.19,0.17,0.19,0.07);s.bezierCurveTo(0.19,-0.02,0.05,-0.1,0,-0.16);const g=new THREE.ExtrudeGeometry(s,{depth:0.06,bevelEnabled:true,bevelSize:0.035,bevelThickness:0.04,bevelSegments:8,curveSegments:24});g.translate(0,0,-0.03);const m=new THREE.Mesh(g,smooth(0xff4f6e));const h=new THREE.Group();h.add(m);return h}
const beatK=(t,T)=>{let k=0;T.forEach(b=>{const l=t-b;if(l>0&&l<0.6)k=Math.max(k,Math.exp(-l*5)*Math.abs(Math.cos(l*13)))});return k};
function chestHeart(p){const h=heart3();h.position.set(0,0.36,0.18);p.userData.hip.add(h);h.visible=false;return(k,on=1)=>{h.visible=k>0.03&&on;h.position.z=0.17+k*0.5;h.scale.setScalar(0.45+k*1.5)}}
function bench(R){const bn=new THREE.Group();for(const y of[0.46,0.78,0.98]){const m=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.1,y<0.5?0.5:0.08),lamb(0xc98f52));m.position.set(0,y,y<0.5?0:-0.24);bn.add(m)}for(const s of[-0.85,0.85]){const m=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.46,0.4),lamb(0x4a5266));m.position.set(s,0.23,0);bn.add(m)}R.add(bn);return bn}
function chair(col){const g=new THREE.Group();const c=smooth(col);const s=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.08,0.5),c);s.position.y=0.44;g.add(s);const b=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.62,0.07),c);b.position.set(0,0.78,-0.24);g.add(b);for(const x of[-0.23,0.23])for(const z of[-0.2,0.2]){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.028,0.028,0.42,10),smooth(0x8a6a4a));l.position.set(x,0.21,z);g.add(l)}return g}
function openBook(col,flip){const g=new THREE.Group();for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.32,0.03),lamb(col));c.position.set(s*0.115,0,0);c.rotation.y=-s*0.25;g.add(c)}const t=new THREE.Mesh(new THREE.PlaneGeometry(0.2,0.24),new THREE.MeshBasicMaterial({transparent:true,map:canvasTex(200,240,(x,w,h)=>{x.fillStyle='#fff';x.font=`900 78px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('논리',w/2,h/2)})}));t.position.set(0.115,0,0.04);t.rotation.y=-0.25;if(flip)t.rotation.z=Math.PI;g.add(t);return g}
function libraryWall(R,z=-1.7){const r=rng(17),cs=[0xe8858a,0x8ab4e8,0xf2c86a,0x9ad19a,0xc9a8ff,0xffb38a,0x7fd0c4];const bk=new THREE.Mesh(new THREE.BoxGeometry(5.2,3.4,0.06),lamb(0x8a6038));bk.position.set(0,1.7,z);R.add(bk);for(let j=0;j<6;j++){const s=new THREE.Mesh(new THREE.BoxGeometry(5.2,0.06,0.34),lamb(0xb0804c));s.position.set(0,0.12+j*0.62,z+0.17);R.add(s);if(j<5){let x=-2.5;while(x<2.45){const w=0.07+r()*0.06,h=0.34+r()*0.18;if(r()<0.93){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.22),lamb(pick(r,cs)));b.position.set(x+w/2,0.15+j*0.62+h/2,z+0.17);R.add(b)}x+=w+0.008}}}for(const x of[-2.6,-0.87,0.87,2.6]){const v=new THREE.Mesh(new THREE.BoxGeometry(0.08,3.4,0.36),lamb(0x9a6c40));v.position.set(x,1.7,z+0.17);R.add(v)}}
// 머릿속 연구실(도서관): 책장 + 칠판 + 작은 INTP 연구원 셋
function lab(){const M=mindRoom({bg:0xe6dcf6,wall:'#e6dcf6',wains:0x9a6c40});libraryWall(M,-1.35);
  const cv=document.createElement('canvas');cv.width=960;cv.height=460;const x=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;let key='';const fr=new THREE.Mesh(new THREE.BoxGeometry(2.72,1.36,0.08),smooth(0xc99a5c));fr.position.set(0,2.1,-0.86);M.add(fr);const sc=new THREE.Mesh(new THREE.PlaneGeometry(2.56,1.22),new THREE.MeshBasicMaterial({map:tx}));sc.position.set(0,2.1,-0.81);M.add(sc);
  function board(o){const k=JSON.stringify(o);if(k===key)return;key=k;x.fillStyle=o.bg||'#2f5a4c';x.fillRect(0,0,960,460);x.textAlign='center';x.textBaseline='middle';x.fillStyle=o.c1||'#ffe27a';x.font=`900 66px ${FONT}`;x.fillText(o.a||'',480,84);const L=(o.b||'').split('|');let f=L.length>1?100:140;x.font=`900 ${f}px ${FONT}`;while(Math.max(...L.map(s=>x.measureText(s).width))>880){f-=4;x.font=`900 ${f}px ${FONT}`}x.fillStyle=o.c2||'#fff';L.forEach((s,i)=>x.fillText(s,480,(L.length>1?190:270)+i*(f+12)));if(o.st){x.save();x.translate(795,388);x.scale(0.62,0.62);x.rotate(-0.12);x.strokeStyle=x.fillStyle='#ff5a5a';x.lineWidth=12;x.strokeRect(-165,-70,330,140);x.font=`900 104px ${FONT}`;x.fillText(o.st,0,6);x.restore()}tx.needsUpdate=true}
  const X=[-1.4,0,1.4];const P=X.map((q,i)=>{const p=mkN({mini:1,lab:1});p.position.set(q,0,0.45);M.add(p);return p});const nb=P.map(p=>{const b=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.38,0.04),lamb(0xffe08a));holdObj(p,0,b,-0.66,0.12);b.rotation.x=1.3;return b});
  const big=heart3();big.scale.setScalar(3.2);M.add(big);const pb=partyBits(M,46,{seed:9});const pv=M.children.slice(-46);
  const cam=new THREE.PerspectiveCamera(36,916/576,0.1,60);cam.position.set(0,1.62,5.15);cam.lookAt(0,1.5,0);
  return {M,P,draw(pn,t,m,o={}){board(o.s||{});big.visible=m==='heart';if(m==='heart'){const k=1+0.16*Math.abs(Math.sin(t*6));big.scale.setScalar(3.1*k);big.position.set(0,1.5,0.6)}pv.forEach(q=>q.visible=m==='party');if(m==='party')pb(t);nb.forEach(b=>b.visible=m==='study');
    P.forEach((p,i)=>{standPose(p);const u=p.userData;u.head.rotation.set(0,0,0);p.rotation.set(0,0,0);p.position.set(X[i],0,0.45);
      if(m==='study'){pFace(p,'flat');u.arms[0].rotation.set(-1.4,0,0.35);u.arms[1].rotation.set(-1.4+Math.sin(t*16+i)*0.12,0,-0.4);u.head.rotation.set(0.12+Math.sin(t*3+i)*0.08,0,0)}
      else if(m==='stamp'){pFace(p,'flat');if(i===1){p.rotation.y=Math.PI;const k=clamp01((t-o.t0)/0.16);u.arms[1].rotation.set(-2.9+1.0*k,0,0.1);p.position.z=0.2}else{u.head.rotation.x=t>o.t0?Math.abs(Math.sin((t-o.t0)*7))*0.28:0;u.arms.forEach((a,j)=>a.rotation.set(-0.8,0,j?-0.65:0.65))}}
      else if(m==='freeze'){pFace(p,'oh');u.arms.forEach((a,j)=>a.rotation.set(0,0,(j?1:-1)*0.5))}
      else if(m==='heart'){pFace(p,'oh',0.8);p.position.x=X[i]*1.12;u.arms.forEach((a,j)=>a.rotation.set(-2.5,0,j?-0.35:0.35));u.head.rotation.z=Math.sin(t*12+i)*0.06}
      else{pFace(p,'joy',0.8);u.hip.position.y+=Math.abs(Math.sin(t*8+i))*0.11;u.arms.forEach((a,j)=>a.rotation.set(0,0,(j?1:-1)*(2.5+Math.sin(t*12+i)*0.2)))}});pn.draw(M,cam)}}}
