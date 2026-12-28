// ---------- 등장인물 ----------
function faceKit(p){ // 무표정(…) 입 추가: 겉으로는 새침한 ISFP
  const h=p.userData.head;const fl=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.013,0.012),basic(0xb8506a));fl.position.set(0,0.15,0.248);fl.visible=false;h.add(fl);p.userData.flat=fl;p.userData.lash=h.children.filter(o=>o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===0.03&&o.geometry.parameters.height===0.012);
  p.userData.lids=[-1,1].map(s=>{const l=new THREE.Mesh(new THREE.BoxGeometry(0.085,0.012,0.014),basic(0x2a1a14));l.position.set(s*0.097,0.279,0.25);l.rotation.set(0,s*0.3,-s*0.12);l.visible=false;h.add(l);return l});return p}
function isfp(){return faceKit(mkW())}
function face(p,m){wFace(p,m);const u=p.userData;u.flat.visible=m==='flat'||m==='shy';u.lids.forEach(l=>l.visible=m==='flat');u.lash.forEach(l=>l.visible=m!=='flat');u.eyes.forEach((e,i)=>{if(i%2===0){e.scale.y=m==='flat'?0.72:1.2;e.position.y=m==='flat'?0.247:0.25}else e.position.y=m==='flat'?0.258:0.27})}
function mkCrush(){ // 좋아하는 남자: 크림 니트 + 밝은 갈색 머리 + 웃는 입, MBTI 안 밝힘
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
  p.scale.setScalar(0.86);h.scale.setScalar(1.28);h.position.y=0.64;addShadow(p);cFace(p,'happy');return p}
function cFace(p,m){const u=p.userData;u.arcs.forEach(e=>e.visible=m==='happy');u.dots.forEach(e=>e.visible=m!=='happy');u.mo.visible=m==='happy';u.fr.visible=m==='sad';u.om.visible=m==='oh'}
function mini(role){ // 머릿속 작은 ISFP
  const p=isfp();const u=p.userData,h=u.head;p.scale.setScalar(0.62);h.scale.setScalar(2.0);h.position.y=0.58;
  if(role==='alarm'){const y=smooth(0xffcf3a);const c=new THREE.Mesh(new THREE.SphereGeometry(0.285,40,20,0,Math.PI*2,0,Math.PI*0.42),y);c.position.y=0.285;h.add(c);
    const br=new THREE.Mesh(new THREE.CylinderGeometry(0.31,0.31,0.025,36),y);br.position.set(0,0.355,0.02);h.add(br);
    const rd=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.03,0.5),y);rd.position.set(0,0.555,0);h.add(rd)}
  if(role==='boss'){const g=basic(0x33343f);for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.01,8,28),g);r.position.set(s*0.097,0.25,0.262);h.add(r)}
    const b=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.012,0.012),g);b.position.set(0,0.26,0.27);h.add(b);const n=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.4),new THREE.MeshBasicMaterial({map:canvasTex(310,200,(x,w,h2)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h2);x.strokeStyle='#33343f';x.lineWidth=12;x.strokeRect(6,6,w-12,h2-12);x.fillStyle='#d8405a';x.font=`900 78px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('반성회',w/2,h2/2+4)})}));n.position.set(0,0.2,0.46);u.hip.add(n)}
  if(role==='sad'){for(const s of[-1,1]){const d=new THREE.Mesh(new THREE.SphereGeometry(0.03,12,10),new THREE.MeshBasicMaterial({color:0x7cc8ff}));d.scale.set(0.8,1.5,0.6);d.position.set(s*0.12,0.155,0.24);h.add(d)}
    const t=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.2,0.24),lamb(0xff8fa8));t.position.set(0,0.2,0.4);u.hip.add(t);const ti=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.18,5),lamb(0xffffff));ti.position.set(0,0.37,0.4);u.hip.add(ti)}
  return p}
