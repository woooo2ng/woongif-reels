// ---------- 등장인물: INFP 여자(라벤더·포니테일) + 좋아하는 남자(초록 니트) + 머릿속 영화관 ----------
function mkF(o={}){ // INFP 여자: 라벤더 옷 + 높은 포니테일(분홍 머리끈), 앞머리
  const p=makePerson(rng(31),{shirt:o.bride?0xffffff:0xd3bcff,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(o.bride?0xffffff:0x8d7cc4));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smooth(0x4a3230);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(1.0,0.26,0.42);bang.position.set(0,0.375,0.145);h.add(bang);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.7),m);bk.position.y=0.25;h.add(bk);
  for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.03,0.17,6,16),m);s.position.set(sx*0.24,0.21,0.075);s.rotation.z=sx*0.08;h.add(s)}
  const pt0=new THREE.Group();pt0.position.set(0.1,0.485,-0.13);h.add(pt0);u.pony=pt0;
  const tie=new THREE.Mesh(new THREE.TorusGeometry(0.055,0.026,10,24),smooth(0xff8fbf));tie.rotation.set(Math.PI/2-0.4,0.5,0);pt0.add(tie);
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0.1,0.09,-0.05),new THREE.Vector3(0.215,0.02,-0.08),new THREE.Vector3(0.26,-0.17,-0.07),new THREE.Vector3(0.24,-0.36,-0.04)]);
  {const n=44,sg=28,rad=k=>Math.max(0.012,(0.045+0.055*Math.sin(Math.min(1,k*1.6)*Math.PI/2))*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(k-0.45)/0.55),2.2))));const tg=new THREE.TubeGeometry(curve,n,1,sg,false),ps=tg.attributes.position,v=new THREE.Vector3();for(let i=0;i<=n;i++){const q=curve.getPointAt(i/n),r=rad(i/n);for(let j=0;j<=sg;j++){const d=i*(sg+1)+j;v.fromBufferAttribute(ps,d).sub(q).multiplyScalar(r).add(q);ps.setXYZ(d,v.x,v.y,v.z)}}tg.computeVertexNormals();pt0.add(new THREE.Mesh(tg,new THREE.MeshLambertMaterial({color:0x4a3230,side:THREE.DoubleSide})))}
  if(o.bride){const vm=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:0.62,side:THREE.DoubleSide});const v=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.46,0.85,32,1,true,Math.PI*0.62,Math.PI*0.76),vm);v.position.set(0,0.02,-0.02);h.add(v);for(let i=0;i<7;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.04,14,10),smooth([0xffb3cc,0xffffff,0xffd9e6][i%3]));const q=(i-3)*0.36;f.position.set(Math.sin(q)*0.25,0.47-Math.abs(q)*0.05,0.1+Math.cos(q)*0.05);h.add(f)}
    const dr=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.56,0.86,24),lamb(0xffffff));dr.position.y=-0.36;u.hip.add(dr);const bq=new THREE.Group();for(let i=0;i<8;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.06,14,10),smooth([0xff9fb8,0xffd9e6,0xffffff][i%3]));f.position.set(Math.cos(i*2.4)*0.075*(i>0),Math.sin(i*2.4)*0.075*(i>0),i?0:0.04);bq.add(f)}bq.position.set(0,0.2,0.36);u.hip.add(bq)}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  addShadow(p);eFace(p,'smile');return p}
