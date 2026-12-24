// ---------- ENFJ 남자 + 소품 ----------
function mkE_old(){ // ENFJ 남자: 코랄 니트, 따뜻한 갈색 옆으로 넘긴 머리, 늘 웃는 입, 분홍 볼
  const p=makePerson(rng(58),{shirt:0xf29a8a,pants:0x3a4058});const u=p.userData,h=u.head;
  h.children[1].visible=false;const m=smooth(0x5a3a26);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.28;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.265,40,24,Math.PI,Math.PI,0,Math.PI*0.62),m);bk.position.y=0.25;h.add(bk);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(1.0,0.26,0.44);bang.position.set(-0.05,0.43,0.12);bang.rotation.z=-0.3;h.add(bang);
  for(const sx of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.016,0.012),lamb(0x4a2e1e));b.position.set(sx*0.09,0.34,0.238);b.rotation.z=sx*-0.18;h.add(b)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.012,8,16,Math.PI),basic(0xb8405a));sm.rotation.z=Math.PI;sm.position.set(0,0.17,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xb8405a));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,12,10),basic(0x8a2a40));om.scale.set(1,1.2,0.4);om.position.set(0,0.155,0.242);om.visible=false;h.add(om);u.oh=om;
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.035,8,20),lamb(0xe8857a));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  u.tears=[];for(const sx of[-1,1]){const d=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),new THREE.MeshBasicMaterial({color:0x8fd3ff}));d.scale.set(0.8,1.3,0.6);d.visible=false;d.position.set(sx*0.1,0.2,0.24);h.add(d);u.tears.push(d)}
  addShadow(p);return p}
function eFace_old(p,mode){const u=p.userData;u.smile.visible=mode==='smile'||mode==='cry';u.frown.visible=mode==='frown';u.oh.visible=mode==='oh'}
function eTears_old(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;if(on){const k=((t*1.3)+i*0.5)%1;d.position.y=0.21-k*0.16;d.material.opacity=1}})}
const bE=(txt,o={})=>makeBubble(txt,{...EB,fs:o.fs||64,size:o.size||0.0026});
function clapPose(p,t,ph=0){const u=p.userData,k=0.25+0.22*Math.abs(Math.sin(t*9+ph));u.arms.forEach(a=>a.rotation.x=-1.25);u.arms[0].rotation.z=k;u.arms[1].rotation.z=-k}
function guitar(){const g=new THREE.Group();const bm=lamb(0xd99a5a);
  const b1=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.09,20),bm);b1.rotation.x=Math.PI/2;g.add(b1);
  const b2=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.09,20),bm);b2.rotation.x=Math.PI/2;b2.position.x=0.22;g.add(b2);
  const hole=new THREE.Mesh(new THREE.CircleGeometry(0.06,16),basic(0x3a2010));hole.position.set(0.08,0,0.047);g.add(hole);
  const nk=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.05,0.04),lamb(0x6a4020));nk.position.set(0.6,0,0);g.add(nk);
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.08,0.04),lamb(0x4a2a14));hd.position.set(0.9,0,0);g.add(hd);return g}
function candle(){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.14,10),lamb(0xfff6e0));g.add(c);
  const f=new THREE.Mesh(new THREE.SphereGeometry(0.022,8,6),basic(0xffd27a));f.scale.y=1.6;f.position.y=0.1;g.add(f);
  const gl=glowSprite('rgba(255,200,120,1)',0.55);gl.position.y=0.1;g.add(gl);g.userData.f=f;g.userData.gl=gl;return g}
function balloon(scene,x,y,z,col){const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,20,16),smooth(col));b.scale.y=1.18;b.position.set(x,y,z);scene.add(b);
  const s=new THREE.Mesh(new THREE.CylinderGeometry(0.004,0.004,0.9,4),lamb(0xffffff));s.position.set(x,y-0.7,z);scene.add(s);return b}
function cake(n=3){const g=new THREE.Group();const a=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.16,24),lamb(0xfff3e8));a.position.y=0.08;g.add(a);
  const cr=new THREE.Mesh(new THREE.TorusGeometry(0.21,0.025,8,24),lamb(0xff9fb8));cr.rotation.x=Math.PI/2;cr.position.y=0.16;g.add(cr);
  const st=new THREE.Mesh(new THREE.CylinderGeometry(0.215,0.215,0.012,24),lamb(0xff8fa8));st.position.y=0.165;g.add(st);
  const fl=[];for(let i=0;i<n;i++){const c=candle();c.scale.setScalar(0.7);const a2=i/n*Math.PI*2;c.position.set(Math.cos(a2)*0.1,0.21,Math.sin(a2)*0.1);g.add(c);fl.push(c)}
  g.userData.fl=fl;return g}
function bannerMesh(text,w,h,bg,fg){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({transparent:true,map:canvasTex(Math.round(w*300),Math.round(h*300),(x,W2,H2)=>{
  const n=9;for(let i=0;i<n;i++){x.fillStyle=i%2?bg:'#ffffff';x.beginPath();x.moveTo(i*W2/n,0);x.lineTo((i+1)*W2/n,0);x.lineTo((i+0.5)*W2/n,H2*0.95);x.closePath();x.fill()}
  x.fillStyle=fg;x.font=`900 ${H2*0.42}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=H2*0.08;x.strokeStyle='#ffffff';x.strokeText(text,W2/2,H2*0.36);x.fillText(text,W2/2,H2*0.36)})}))}
function bulbs(scene,x0,x1,y,z,sag=0.25){const a=[];for(let i=0;i<=14;i++){const k=i/14;const b=glowSprite(['rgba(255,220,140,1)','rgba(255,170,190,1)','rgba(170,230,200,1)'][i%3],0.32);b.position.set(x0+(x1-x0)*k,y-Math.sin(k*Math.PI)*sag,z);scene.add(b);a.push(b)}return a}
function tableCloth(scene,x,z,w,d,hh,col=0xffffff,top=0xffd6e0){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),lamb(col));b.position.y=hh/2;g.add(b);
  const t=new THREE.Mesh(new THREE.BoxGeometry(w+0.04,0.03,d+0.04),lamb(top));t.position.y=hh+0.01;g.add(t);
  const hem=new THREE.Mesh(new THREE.BoxGeometry(w+0.02,0.1,d+0.02),lamb(top));hem.position.y=0.05;g.add(hem);g.position.set(x,0,z);scene.add(g);contact(scene,x,z,w*0.6,d*0.6);return g}
function bagMesh(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.3,0.16),lamb(0xf2e2c4));b.position.y=-0.1;g.add(b);
  [[-0.09,0.17,0.45],[0.03,0.21,-0.15],[0.11,0.15,0.3]].forEach(([x,y,rz])=>{const f=bungeo();f.scale.setScalar(1.25);f.rotation.set(0,0,Math.PI/2+rz);f.position.set(x,y,0.03);g.add(f)});
  const st=[0,1,2].map(i=>{const s=glowSprite('rgba(255,255,255,1)',0.2);s.material.opacity=0.5;g.add(s);return s});g.userData.steam=st;
  const l=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.1),new THREE.MeshBasicMaterial({map:canvasTex(140,100,(x,w,h)=>{x.fillStyle='#fff5e0';x.fillRect(0,0,w,h);x.fillStyle='#b8541a';x.font=`900 34px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('たい焼き',w/2,h/2)})}));l.scale.setScalar(1.7);l.position.set(0,-0.1,0.082);g.add(l);return g}
function steamBag(bg,t){bg.userData.steam.forEach((s,i)=>{const k=(t*0.6+i/3)%1;s.position.set(-0.08+i*0.08+Math.sin(k*6+i)*0.02,0.2+k*0.3,0.02);s.material.opacity=0.55*(1-k);s.scale.setScalar(0.12+k*0.15)})}
function bungeo(){const g=new THREE.Group();const m=lamb(0xd9963a),d=lamb(0xb8762a);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.1,16,12),m);b.scale.set(1.45,0.85,0.4);g.add(b);
  const tl=new THREE.Mesh(new THREE.ConeGeometry(0.075,0.11,4),m);tl.rotation.z=Math.PI/2;tl.position.x=-0.17;tl.scale.z=0.4;g.add(tl);
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.006,4,8,Math.PI),d);l.position.set(-0.03+i*0.045,0,0.04);l.rotation.z=-Math.PI/2;g.add(l)}
  const e=new THREE.Mesh(new THREE.SphereGeometry(0.013,8,6),basic(0x3a2010));e.position.set(0.1,0.02,0.04);g.add(e);return g}
function confetti(scene,n,r,o={}){const a=[];const cols=[0xff8fa8,0x9df2c8,0xffd84d,0x9cc9ff,0xc9a8ff];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.07,0.04),new THREE.MeshBasicMaterial({color:cols[i%5],side:THREE.DoubleSide}));
  scene.add(m);a.push({m,x:(r()-0.5)*(o.w||4),z:(o.z||0)+(r()-0.5)*2,v:0.4+r()*0.6,ph:r()*6,y0:(o.y||3.2)+r()*0.8})}
  return (t,t0)=>a.forEach(q=>{const lt=t-t0;q.m.visible=lt>0;if(lt<=0)return;q.m.position.set(q.x+Math.sin(lt*2+q.ph)*0.15,q.y0-lt*q.v,q.z);q.m.rotation.set(lt*5+q.ph,lt*3,q.ph)})}
function guestPerson(r,i){const p=makePerson(r,{});if(i%2){const h=p.userData.head;h.children[1].visible=false;hairBob(h,smoothM(pick(r,[0x2a2220,0x6b4a2f,0x4a3426])));p.userData.hip.children[0].scale.x=0.9}addShadow(p);return p}
function titleOut(tag,t1,t2,t,T0){const tout=clamp01((t-T0)/0.25);
  tag.style.transform=`translateX(-50%) scale(${pop(t/0.3)})`;tag.style.opacity=1-tout;
  t1.style.transform=`scale(${pop((t-0.1)/0.35)})`;t1.style.opacity=clamp01((t-0.1)/0.1)*(1-tout);
  t2.style.transform=`scale(${pop((t-0.35)/0.4)})`;t2.style.opacity=clamp01((t-0.35)/0.1)*(1-tout)}

