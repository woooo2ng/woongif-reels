// INTJ 남자(love-intj에서 가져옴)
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
