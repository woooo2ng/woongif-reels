// ---------- 등장인물: INFJ 여자 + 좋아하는 남자(하늘색 니트) + 친구 + 머릿속 탐정 사무소 ----------
function mkJ(o={}){ // INFJ 여자: 초록 가디건 + 아이보리 치마, 밤색 매끈한 머리 + 어깨 땋은 머리. det=머릿속 탐정(모자·망토)
  const p=makePerson(rng(31),{shirt:0x6fb892,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(0xfff0d2));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smoothM(0x6b3d2a);m.side=THREE.DoubleSide;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.266,44,26,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.46;h.add(cap);
  const tp=new THREE.Mesh(new THREE.SphereGeometry(0.27,44,26,0,Math.PI*2,0,Math.PI*0.44),m);tp.scale.set(1.02,1.07,1.02);tp.position.set(0,0.248,-0.012);tp.rotation.x=-0.4;h.add(tp);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.268,44,28,Math.PI,Math.PI,0,Math.PI*0.76),m);bk.position.y=0.25;h.add(bk);
  for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.036,0.2,8,20),m);s.position.set(sx*0.243,0.2,0.05);s.rotation.z=sx*0.06;h.add(s)}
  if(!o.det){const br=new THREE.Group();[[0.235,0.06,0.03,0.07],[0.25,-0.01,0.09,0.068],[0.25,-0.08,0.13,0.064],[0.243,-0.145,0.15,0.058],[0.236,-0.2,0.16,0.05]].forEach(([x,y,z,r])=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),m);s.scale.set(1,0.82,0.9);s.position.set(x,y,z);br.add(s)});const tie=new THREE.Mesh(new THREE.TorusGeometry(0.036,0.014,10,24),smooth(0xffd36e));tie.rotation.x=Math.PI/2;tie.position.set(0.234,-0.238,0.163);br.add(tie);const tl=new THREE.Mesh(new THREE.SphereGeometry(0.04,24,18),m);tl.scale.set(0.9,1.25,0.8);tl.position.set(0.233,-0.275,0.165);br.add(tl);h.add(br);u.braid=br}
  const inn=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.6,0.02),lamb(0xfff6e2));inn.position.set(0,0.33,0.165);u.hip.add(inn);
  if(o.det){const hm=smooth(0xb98a56),h2=smooth(0x8e6438);const ht=new THREE.Mesh(new THREE.SphereGeometry(0.29,40,24,0,Math.PI*2,0,Math.PI*0.5),hm);ht.scale.set(1,0.95,1);ht.position.set(0,0.32,-0.01);ht.rotation.x=-0.16;h.add(ht);const bd=new THREE.Mesh(new THREE.TorusGeometry(0.283,0.022,12,44),h2);bd.rotation.x=Math.PI/2-0.16;bd.position.set(0,0.33,-0.01);h.add(bd);const bm=new THREE.Mesh(new THREE.SphereGeometry(0.2,36,20),h2);bm.scale.set(1.0,0.12,0.72);bm.position.set(0,0.375,0.25);bm.rotation.x=0.12;h.add(bm);
    const cp=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.42,0.34,28),smooth(0xb98a56));cp.scale.z=0.72;cp.position.y=0.47;u.hip.add(cp);const bt=new THREE.Mesh(new THREE.SphereGeometry(0.025,14,10),smooth(0x5a3c20));bt.position.set(0,0.5,0.27);u.hip.add(bt)}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  if(o.mini){p.scale.setScalar(0.62);h.scale.setScalar(1.9);h.position.y=0.6}addShadow(p);eFace(p,'smile');return p}
function lens(){const g=new THREE.Group();const r=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.022,12,36),smooth(0xffc44d));g.add(r);const gl=new THREE.Mesh(new THREE.CircleGeometry(0.12,32),new THREE.MeshBasicMaterial({color:0xcfeeff,transparent:true,opacity:0.55,side:THREE.DoubleSide}));g.add(gl);const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.022,0.17,6,14),smooth(0x7a4f30));s.position.y=-0.23;g.add(s);return g}
