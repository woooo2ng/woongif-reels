// ISFP 여자(love-isfp2) + 크림 니트 남자
function faceKit(p){ // 무표정(…) 입 추가: 겉으로는 새침한 ISFP
  const h=p.userData.head;const fl=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.013,0.012),basic(0xb8506a));fl.position.set(0,0.15,0.248);fl.visible=false;h.add(fl);p.userData.flat=fl;p.userData.lash=h.children.filter(o=>o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===0.03&&o.geometry.parameters.height===0.012);
  p.userData.lids=[-1,1].map(s=>{const l=new THREE.Mesh(new THREE.BoxGeometry(0.085,0.012,0.014),basic(0x2a1a14));l.position.set(s*0.097,0.279,0.25);l.rotation.set(0,s*0.3,-s*0.12);l.visible=false;h.add(l);return l});return p}
function isfp(){return faceKit(mkW())}
function face(p,m){wFace(p,m);const u=p.userData;u.flat.visible=m==='flat'||m==='shy';u.lids.forEach(l=>l.visible=m==='flat');u.lash.forEach(l=>l.visible=m!=='flat');u.eyes.forEach((e,i)=>{if(i%2===0){e.scale.y=m==='flat'?0.72:1.2;e.position.y=m==='flat'?0.247:0.25}else e.position.y=m==='flat'?0.258:0.27})}
function mkCream0(){ // 좋아하는 남자: 크림 니트 + 밝은 갈색 머리 + 웃는 입, MBTI 안 밝힘
  const p=makePerson(rng(58),{shirt:0xfff0d2,pants:0x7c8798});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(0xffdcc0);u.arms.forEach(a=>a.children[1].material=lamb(0xffdcc0));h.children[1].visible=false;hideDefaultFace(h);
  const m=smooth(0x9a6238);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.264,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.25;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.64),m);bk.position.y=0.25;h.add(bk);
  for(const [x,rz] of [[-0.1,0.3],[0.09,-0.35]]){const b=new THREE.Mesh(new THREE.SphereGeometry(0.13,32,16),m);b.scale.set(1.05,0.42,0.5);b.position.set(x,0.415,0.15);b.rotation.z=rz;h.add(b)}
  u.arcs=[];u.dots=[];u.ck=[];for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.TorusGeometry(0.036,0.012,8,18,Math.PI),basic(0x3a2418));e.position.set(sx*0.095,0.24,0.242);h.add(e);u.arcs.push(e);
    const o=new THREE.Mesh(new THREE.SphereGeometry(0.04,20,16),basic(0x3a2418));o.scale.set(0.85,1.15,0.5);o.position.set(sx*0.095,0.25,0.234);h.add(o);const hl=new THREE.Mesh(new THREE.SphereGeometry(0.013,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.013,0.268,0.254);h.add(hl);u.dots.push(o,hl);
    const br=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.012),basic(0x7a4a28));br.position.set(sx*0.1,0.327,0.235);br.rotation.z=-sx*0.35;h.add(br);u.dots.push(br);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.042,20),new THREE.MeshBasicMaterial({color:0xffa9a0,transparent:true,opacity:0.7}));ck.position.set(sx*0.155,0.18,0.214);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const mo=new THREE.Mesh(new THREE.CircleGeometry(0.05,24,Math.PI,Math.PI),basic(0xa8384e));mo.position.set(0,0.178,0.253);h.add(mo);u.mo=mo;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.033,0.011,8,16,Math.PI),basic(0xa8384e));fr.position.set(0,0.135,0.247);h.add(fr);u.fr=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.03,14,10),basic(0x9a3048));om.scale.set(1,1.2,0.4);om.position.set(0,0.15,0.242);h.add(om);u.om=om;
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.035,8,20),lamb(0xf0dcb4));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  const hem=new THREE.Mesh(new THREE.BoxGeometry(0.54,0.08,0.34),lamb(0xf0dcb4));hem.position.y=0.04;u.hip.add(hem);
  const kn=new THREE.MeshLambertMaterial({color:0xfff3da,emissive:0x3a3020,flatShading:true});p.traverse(o=>{if(o.isMesh&&o.material===lamb(0xfff0d2))o.material=kn});
  p.scale.setScalar(0.86);h.scale.setScalar(1.28);h.position.y=0.64;addShadow(p);0;return p}
function mkI(){const p=isfp(),u=p.userData,h=u.head;u.arcs2=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});const op=new THREE.Mesh(new THREE.CircleGeometry(0.056,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.op=op;iFace(p,'smile');return p}
function iFace(p,m,bl=1.2){const u=p.userData,j=m==='joy'||m==='sleep';face(p,m==='joy'?'none':m==='sleep'?'flat':m);u.arcs2.forEach(a=>{a.visible=j;a.rotation.z=m==='sleep'?Math.PI:0});u.op.visible=m==='joy';if(j){u.lids.forEach(l=>l.visible=false)}u.eyes.forEach(e=>e.visible=!j);u.ck.forEach(c=>c.scale.setScalar(bl))}
function mkK(){const p=mkCream0(),u=p.userData,h=u.head;const sm=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.011,8,18,Math.PI),basic(0xa8384e));sm.rotation.z=Math.PI;sm.position.set(0,0.168,0.247);h.add(sm);u.sm=sm;const ft=new THREE.Mesh(new THREE.BoxGeometry(0.055,0.012,0.012),basic(0xa8384e));ft.position.set(0,0.152,0.248);h.add(ft);u.ft=ft;kFace(p,'smile');return p}
function kFace(p,m){const u=p.userData,j=m==='happy'||m==='sleep';u.arcs.forEach(e=>{e.visible=j;e.rotation.z=m==='sleep'?Math.PI:0});u.dots.forEach(e=>e.visible=!j);u.mo.visible=m==='happy';u.fr.visible=m==='sad';u.om.visible=m==='oh';u.sm.visible=m==='smile'||m==='sleep';u.ft.visible=m==='flat'}
