// ================= 조선시대편 전용 부품 =================
const BLACK=0x1f1d24,GOLD=0xe8c050;
function mouth(p,si,names,t){let k=0;for(const nm of names){const L=TM[si].lines[nm];if(!L)continue;const t0=LEAD+L[0];if(t>=t0&&t<t0+L[1]){const e=TM[si].env[nm]||[];k=e[Math.min(e.length-1,Math.floor((t-t0)*30))]||0}}
  const u=p.userData;if(!u.mo){const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,12),basic(0x6a1f2a));m.position.set(0,0.155,0.235);u.head.add(m);u.mo=m}
  u.mo.visible=k>0.06;u.mo.scale.set(1,0.25+k*1.15,0.4);if(k>0.06){u.smile.visible=false;u.flat.visible=false}}
function eyeSet(p,open=1,dx=0,dy=0){const [a,b]=eyes(p);[a,b].forEach((e,i)=>{e.scale.y=Math.max(0.16,open);e.position.x=(i?1:-1)*0.09+dx;e.position.y=0.25+dy-(open<0.3?0.012:0)});if(p.userData.hl)p.userData.hl.forEach(d=>d.visible=p.userData.gl!==false&&open>0.3)}
function ball(sx,sy,sz,col){const m=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),smooth(col));m.scale.set(sx,sy,sz);return m}
function samo(h){ // 사모: 양옆 날개
  const c=new THREE.Mesh(new THREE.SphereGeometry(0.283,40,20,0,Math.PI*2,0,Math.PI*0.5),smooth(BLACK));c.position.y=0.29;c.rotation.x=-0.08;c.scale.y=0.85;h.add(c);
  const u=ball(0.2,0.24,0.16,BLACK);u.position.set(0,0.56,-0.05);h.add(u);
  for(const s of[-1,1]){const w=ball(0.17,0.062,0.018,0x2b2932);w.position.set(s*0.41,0.36,-0.1);w.rotation.z=s*0.06;h.add(w)}}
function crownK(h){ // 임금 익선관: 위로 선 날개 + 금띠
  const c=new THREE.Mesh(new THREE.SphereGeometry(0.285,40,20,0,Math.PI*2,0,Math.PI*0.5),smooth(0x35202c));c.position.y=0.29;c.rotation.x=-0.08;c.scale.y=0.85;h.add(c);
  const u=ball(0.2,0.22,0.16,0x35202c);u.position.set(0,0.54,-0.06);h.add(u);
  const b=new THREE.Mesh(new THREE.TorusGeometry(0.284,0.018,10,48),smooth(GOLD));b.rotation.x=Math.PI/2-0.08;b.position.y=0.3;h.add(b);
  for(const s of[-1,1]){const w=ball(0.075,0.18,0.02,GOLD);w.position.set(s*0.13,0.75,-0.16);w.rotation.z=-s*0.22;h.add(w)}
  const g=new THREE.Mesh(new THREE.SphereGeometry(0.035,14,10),smooth(0xe8504a));g.position.set(0,0.44,0.225);h.add(g)}
function jeonrip(h,lead){ // 전립: 챙 + 붉은 술
  const c=new THREE.Mesh(new THREE.SphereGeometry(0.28,40,20,0,Math.PI*2,0,Math.PI*0.5),smooth(BLACK));c.position.y=0.32;h.add(c);
  const br=new THREE.Mesh(new THREE.CylinderGeometry(0.46,0.47,0.03,44),smooth(BLACK));br.position.y=0.34;h.add(br);
  const bd=new THREE.Mesh(new THREE.TorusGeometry(0.283,0.02,8,40),smooth(lead?GOLD:0xb23a3a));bd.rotation.x=Math.PI/2;bd.position.y=0.37;h.add(bd);
  const t=ball(0.07,0.13,0.07,0xd8382f);t.position.set(0,0.67,0);h.add(t);
  if(lead)for(const s of[-1,1]){const f=ball(0.03,0.2,0.06,0xd8382f);f.position.set(s*0.12,0.72,-0.04);f.rotation.z=-s*0.5;h.add(f)}}
const EMB=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#e8c050';x.beginPath();x.arc(64,64,60,0,7);x.fill();x.strokeStyle='#a8342c';x.lineWidth=7;x.lineCap='round';x.beginPath();x.arc(64,64,49,0,7);x.stroke();for(let i=0;i<4;i++){const a=i*Math.PI/2+0.4;x.beginPath();x.arc(64+Math.cos(a)*24,64+Math.sin(a)*24,12,a,a+4.4);x.stroke()}});
const HB=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#27406e';x.fillRect(0,0,w,h);x.strokeStyle='#e8c050';x.lineWidth=9;x.strokeRect(6,6,116,116);x.fillStyle='#fff';x.beginPath();x.ellipse(60,60,28,13,-0.5,0,7);x.fill();x.beginPath();x.ellipse(78,42,9,8,0,0,7);x.fill();x.strokeStyle='#9fd6c0';x.lineWidth=6;for(let i=0;i<3;i++){x.beginPath();x.arc(34+i*30,104,13,Math.PI,0);x.stroke()}});
const ROBE=[0x3f67a8,0x3f8a72,0x3f67a8,0x9a4a6a,0x4a7f9a];
function person(r,o={}){ // o.kind: king/off/reb/lead
  const k=o.kind,col=o.col??(k==='king'?0xc8372f:k==='off'?pick(r,ROBE):k==='lead'?0x2c3350:0x4a4f63);
  const p=addFace(makePerson(r,{shirt:col,pants:o.pants??(k==='reb'||k==='lead'?0x2f3040:0xf0ece0)}));const u=p.userData,h=u.head;
  h.children[1].material=smooth(BLACK);h.children[1].scale.setScalar(0.975);h.children[1].rotation.x=-0.85;if(o.skin!=null){h.children[0].material=smooth(o.skin);u.arms.forEach(a=>a.children[1].material=lamb(o.skin))}
  u.arms.forEach(a=>{a.children[0].scale.set(1.35,1,1.35);a.children[1].scale.setScalar(1.15)});
  if(k==='king')crownK(h);else if(k==='off')samo(h);else if(k==='pr'||k==='cv')topknot(h,o);else if(k==='gr')granHair(h);else if(k==='gat')gat(h);else if(k==='jag')jagHead(p);else jeonrip(h,k==='lead'||k==='sat'||k==='pag');
  const LONG=['king','off','sat','gr','gat'].includes(k);const sk=new THREE.Mesh(new THREE.CylinderGeometry(0.27,LONG?0.46:0.38,LONG?0.74:0.34,14,1),lamb(o.skirt??col));sk.scale.z=0.8;sk.position.y=LONG?-0.34:-0.14;u.hip.add(sk);u.skirt=sk;
  const belt=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.08,0.36),lamb(k==='king'?GOLD:k==='off'||k==='sat'?0x2a2430:k==='pr'?0xe2dccb:o.belt??0xb23a3a));belt.position.y=0.1;u.hip.add(belt);
  const col2=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.03,8,24),lamb(k==='jag'?0x363c60:0xffffff));col2.rotation.x=Math.PI/2;col2.position.y=0.645;u.hip.add(col2);
  if(k==='king'||k==='off'||k==='sat'){const e=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.3),new THREE.MeshBasicMaterial({map:k==='king'?EMB:HB,transparent:true}));e.position.set(0,0.38,0.168);u.hip.add(e)}
  else if(k==='reb'||k==='lead'){for(let j=0;j<3;j++)for(let i=0;i<4;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.1,0.02),lamb(k==='lead'?0xc9a64a:0x7a8098));d.position.set(-0.18+i*0.12,0.24+j*0.13,0.165);u.hip.add(d)}}
  if(k==='pj'){for(const s of[-1,1]){const v=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.66,0.345),lamb(0x27324e));v.position.set(s*0.17,0.33,0);u.hip.add(v)}}
  if(k==='sat'||k==='pag')beard(h);
  if(k==='lead'){for(const s of[-1,1]){const ep=ball(0.15,0.07,0.17,GOLD);ep.position.set(s*0.33,0.62,0);u.hip.add(ep)}
    const bd=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.17,12),smooth(BLACK));bd.rotation.x=Math.PI;bd.position.set(0,0.0,0.2);h.add(bd);
    for(const s of[-1,1]){const m=ball(0.055,0.014,0.012,BLACK);m.position.set(s*0.055,0.2,0.247);m.rotation.z=-s*0.35;h.add(m)}}
  u.br=[];for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.02,0.015),basic(0x1a1a1a));b.position.set(s*0.095,0.32,0.232);h.add(b);u.br.push(b)}
  brow(p,0);return p}
function brow(p,k){p.userData.br.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=s*k*0.5;b.position.y=0.322-Math.abs(k)*0.006*(k>0?1:0)+(k<0?0.012:0)})} // k>0 화남, k<0 걱정
function kneel(p,b=0){const u=p.userData;u.hip.position.y=0.3;u.hip.position.z=0;u.hip.rotation.x=0.1+1.05*b;u.legs.forEach(l=>l.rotation.x=1.45-1.05*b);u.arms.forEach((a,i)=>{a.rotation.x=-0.75-1.35*b;a.rotation.z=(i?-1:1)*0.22});u.head.rotation.x=-0.1+0.2*b;u.skirt.scale.y=0.6;u.skirt.position.y=-0.16}
// ---------- 소품 ----------
function rbox(w,h,d,rad,col,mat){const s=new THREE.Shape(),a=w/2-rad,b=d/2-rad;s.moveTo(-a,-b-rad);s.lineTo(a,-b-rad);s.quadraticCurveTo(a+rad,-b-rad,a+rad,-b);s.lineTo(a+rad,b);s.quadraticCurveTo(a+rad,b+rad,a,b+rad);s.lineTo(-a,b+rad);s.quadraticCurveTo(-a-rad,b+rad,-a-rad,b);s.lineTo(-a-rad,-b);s.quadraticCurveTo(-a-rad,-b-rad,-a,-b-rad);
  const bv=Math.min(h*0.42,0.12);const g=new THREE.ExtrudeGeometry(s,{depth:h-bv*2,bevelEnabled:true,bevelThickness:bv,bevelSize:bv*0.9,bevelOffset:-bv*0.9,bevelSegments:4,curveSegments:6});g.rotateX(-Math.PI/2);g.translate(0,bv-h/2,0);
  return new THREE.Mesh(g,mat||smooth(col))}
const QC=[[0x4f7fc4,0xf6d86a],[0xe07f96,0xbfe3c8],[0x5fae90,0xf7c7b0],[0x8b74c0,0xf6d86a],[0xe0a24a,0x8fc3e6]];
function sleeper(r,o={}){ // 머리 -z, 얼굴 위
  const g=new THREE.Group();const p=o.p||person(r,{kind:o.kind||'off',skin:o.skin});
  p.rotation.x=-Math.PI/2;p.position.set(0,0.34,0.9);p.userData.legs.forEach(l=>l.visible=false);p.userData.skirt.visible=false;p.userData.arms.forEach(a=>a.visible=false);g.add(p);
  const pad=rbox(1.42,0.14,2.55,0.12,0xf7f2e6);pad.position.set(0,0.08,0.12);g.add(pad);
  const pil=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.8,20),smooth(0xfdfaf2));pil.rotation.z=Math.PI/2;pil.position.set(0,0.24,-0.86);g.add(pil);
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.CylinderGeometry(0.152,0.152,0.05,20),smooth(o.kind==='king'?0xc8372f:0x4f7fc4));e.rotation.z=Math.PI/2;e.position.set(s*0.4,0.24,-0.86);g.add(e)}
  const c=o.q||QC[0];const Q=new THREE.Group();const q=rbox(1.4,0.44,1.62,0.16,c[0]);q.position.set(0,0.4,0.52);Q.add(q);
  const cl=rbox(1.43,0.47,0.3,0.1,0xffffff);cl.position.set(0,0.4,-0.2);Q.add(cl);const b2=rbox(1.42,0.455,0.12,0.05,c[1]);b2.position.set(0,0.4,0.05);Q.add(b2);
  if(o.kind==='king')for(const [x,z] of[[0,0.62],[-0.42,0.28],[0.42,0.28],[-0.42,0.98],[0.42,0.98]]){const e=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.34),new THREE.MeshBasicMaterial({map:EMB,transparent:true}));e.rotation.x=-Math.PI/2;e.position.set(x,0.626,z);Q.add(e)}
  g.add(Q);const hs=[];for(const s of[-1,1]){const h=rbox(0.17,0.12,0.17,0.05,0xffffff,p.userData.arms[0].children[1].material);h.position.set(s*0.3,0.66,-0.27);Q.add(h);hs.push(h)}
  g.userData={p,Q,hs};return g}
function breathe(g,t,ph=0){const k=Math.sin(t*2.1+ph);g.userData.Q.scale.y=1+0.035*k}
function inst(scene,tpl,poses){tpl.updateMatrixWorld(true);const n=poses.length;const M=poses.map(([x,z,ry=0,s=1,y=0])=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),ry),new THREE.Vector3(s,s,s)));
  const T=new THREE.Matrix4();const walk=o=>{if(!o.visible)return;if(o.isMesh){const im=new THREE.InstancedMesh(o.geometry,o.material,n);M.forEach((m,i)=>im.setMatrixAt(i,T.multiplyMatrices(m,o.matrixWorld)));im.frustumCulled=false;scene.add(im)}o.children.forEach(walk)};walk(tpl)}
function zzz(sc,n=3,col='#dff0ff',size=0.005){const a=[];for(let i=0;i<n;i++){const s=textSprite('Z',80,col,size);s.material.depthTest=false;s.renderOrder=9;sc.add(s);a.push(s)}return a}
function updZ(a,t,x,y,z,on=true,sc=1){a.forEach((s,i)=>{const lt=((t*0.45+i/a.length)%1);s.visible=on;s.position.set(x+0.1+lt*0.45*sc,y+0.1+lt*0.5*sc,z-lt*0.55*sc);const k=Math.sin(lt*Math.PI)*sc*(0.6+lt*0.6);s.scale.set(s.userData.base[0]*k,s.userData.base[1]*k,1)})}
function steelTex(){return canvasTex(256,32,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9fb0c4');g.addColorStop(0.45,'#ffffff');g.addColorStop(0.5,'#8697ad');g.addColorStop(1,'#eaf4ff');x.fillStyle=g;x.fillRect(0,0,w,h)})}
const STEEL=new THREE.MeshBasicMaterial({map:steelTex(),side:THREE.DoubleSide});
function sword(){const g=new THREE.Group();const s=new THREE.Shape();s.moveTo(0,-0.045);s.quadraticCurveTo(0.6,-0.05,1.2,0.07);s.quadraticCurveTo(0.6,0.045,0,0.045);
  const geo=new THREE.ShapeGeometry(s,12);const P=geo.attributes.position,U=geo.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,P.getX(i)/1.2,(P.getY(i)+0.05)/0.12);
  const b=new THREE.Mesh(geo,STEEL);b.rotation.y=-Math.PI/2;b.position.z=0.12;g.add(b); // 칼날은 +z 방향
  const gd=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.025,16),smooth(GOLD));gd.rotation.x=Math.PI/2;gd.position.z=0.11;g.add(gd);
  const h=new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.032,0.3,10),lamb(0x7a2a2a));h.rotation.x=Math.PI/2;h.position.z=-0.04;g.add(h);return g}
function holdSword(p,side=1){const s=sword();const a=p.userData.arms[side];s.position.set(0,-0.62,0.03);a.add(s);p.userData.sw=s;return s}
function torch(scene,x,y,z,L=true,s=1){const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.05,1.1,8),lamb(0x5a3a24));st.position.y=-0.55;g.add(st);
  const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.08,0.18,10),lamb(0x3a2a22));g.add(cup);
  const f1=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.42,10),basic(0xff9a3a));f1.position.y=0.28;g.add(f1);const f2=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.27,10),basic(0xffe9a0));f2.position.y=0.23;f2.position.z=0.05;g.add(f2);
  const gl=glowSprite('rgba(255,170,80,1)',2.2);gl.position.y=0.25;gl.material.opacity=0.6;g.add(gl);let l=null;if(L){l=new THREE.PointLight(0xffa552,7,9,1.4);l.position.y=0.35;g.add(l)}
  g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);g.userData={f1,f2,gl,l,ph:x*3+z};return g}
function flick(q,t){const u=q.userData,k=Math.sin(t*13+u.ph)*0.5+Math.sin(t*21+u.ph*2)*0.5;u.f1.scale.set(1+k*0.08,1+k*0.16,1);u.f2.scale.y=1-k*0.14;u.gl.material.opacity=0.55+k*0.09;if(u.l)u.l.intensity=7+k*1.0}
// ---------- 건물 ----------
const OBONG=canvasTex(1024,640,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2f5f9e');g.addColorStop(1,'#7fb7d8');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#e2483a';x.beginPath();x.arc(790,120,58,0,7);x.fill();x.fillStyle='#fbf6e2';x.beginPath();x.arc(234,120,58,0,7);x.fill();
  const mt=(cx,b,wd,ht,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(cx-wd,b);x.quadraticCurveTo(cx-wd*0.35,b-ht*0.6,cx-wd*0.16,b-ht);x.quadraticCurveTo(cx,b-ht*1.08,cx+wd*0.16,b-ht);x.quadraticCurveTo(cx+wd*0.35,b-ht*0.6,cx+wd,b);x.fill();x.strokeStyle='#e8c878';x.lineWidth=6;x.stroke()};
  mt(120,480,190,250,'#3f8f78');mt(904,480,190,250,'#3f8f78');mt(310,490,190,320,'#2f7f8e');mt(714,490,190,320,'#2f7f8e');mt(512,500,230,410,'#2c6a92');
  x.fillStyle='#2a4f86';x.fillRect(0,480,w,160);x.strokeStyle='#cfe6f2';x.lineWidth=6;for(let j=0;j<4;j++)for(let i=0;i<18;i++){x.beginPath();x.arc(i*60+(j%2)*30,520+j*34,26,Math.PI,0);x.stroke()}
  for(const s of[60,964]){x.fillStyle='#8a3a2a';x.fillRect(s-10,250,20,240);x.fillStyle='#2f7a4a';for(let k=0;k<4;k++){x.beginPath();x.ellipse(s,250+k*52,72-k*4,26,0,0,7);x.fill()}}
  x.strokeStyle='#8a2f28';x.lineWidth=26;x.strokeRect(0,0,w,h)});
function planks(c1,c2){return canvasTex(512,512,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?c1:c2;x.fillRect(0,i*64,w,64);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,i*64,w,3);x.fillRect((i*197)%512,i*64,3,64)}})}
function floorP(scene,w,d,c1,c2,rx,ry){const T=planks(c1,c2);T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set(rx,ry);const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:T}));f.rotation.x=-Math.PI/2;scene.add(f);return f}
const DAN=canvasTex(512,64,(x,w,h)=>{x.fillStyle='#2f8a6e';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){const X=i*64+32;for(const [r,c] of[[27,'#f4f0e0'],[23,'#d8483a'],[16,'#f2b84a'],[9,'#3f6fb8']]){x.fillStyle=c;x.beginPath();x.arc(X,32,r,0,7);x.fill()}}x.fillStyle='#e8a04a';x.fillRect(0,0,w,4);x.fillRect(0,60,w,4)});
function beam(scene,x,y,z,len,ry=0,h=0.5){const T=DAN.clone();T.needsUpdate=true;T.wrapS=THREE.RepeatWrapping;T.repeat.set(len/4,1);const m=new THREE.MeshLambertMaterial({map:T});const b=new THREE.Mesh(new THREE.BoxGeometry(len,h,h),[lamb(0x2f8a6e),lamb(0x2f8a6e),lamb(0x2f8a6e),lamb(0x2f8a6e),m,m]);b.position.set(x,y,z);b.rotation.y=ry;scene.add(b)}
function hall(scene,o={}){const hw=o.hw||3.6;floorP(scene,hw*2+6,40,'#7a4a34','#6c402d',(hw*2+6)/5,8);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(hw*2+8,12),lamb(o.wall??0x8a3a30));bw.position.set(0,6,-7);scene.add(bw);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(5.6,3.5),new THREE.MeshLambertMaterial({map:OBONG}));sc.position.set(0,3.0,-6.6);scene.add(sc);
  for(const s of[-1,1]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(40,12),lamb(o.side??0x7a4436));sw.rotation.y=-s*Math.PI/2;sw.position.set(s*(hw+1.6),6,6);scene.add(sw);
    for(let z=-5.6;z<13;z+=3.6){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.28,7,16),smooth(0xb8382c));c.position.set(s*hw,3.5,z);scene.add(c);const st=new THREE.Mesh(new THREE.CylinderGeometry(0.38,0.42,0.22,16),lamb(0xb9b2a6));st.position.set(s*hw,0.11,z);scene.add(st)}
    beam(scene,s*hw,6.2,4,24,Math.PI/2)}
  beam(scene,0,6.2,-6.3,hw*2);beam(scene,0,6.6,-2.2,hw*2+1);
  for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(5.6-i*0.7,0.24,3.4-i*0.6),lamb([0x9a4a38,0xa85644,0xb8604a][i]));s.position.set(0,0.12+i*0.24,-5.1-i*0.1);scene.add(s)}
  // 용상
  const T=new THREE.Group();const red=smooth(0xc43a2e),gd=smooth(GOLD);const seat=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.5,0.9),red);seat.position.y=0.25;T.add(seat);const cu=rbox(1.35,0.16,0.8,0.08,0xe8a83a);cu.position.y=0.56;T.add(cu);
  const bk=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.5,0.12),red);bk.position.set(0,1.1,-0.42);T.add(bk);const bg=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.15,0.04),gd);bg.position.set(0,1.12,-0.35);T.add(bg);
  for(const s of[-1,1]){const ar=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.42,0.85),red);ar.position.set(s*0.72,0.75,0);T.add(ar);const kb=new THREE.Mesh(new THREE.SphereGeometry(0.12,16,12),gd);kb.position.set(s*0.72,1.0,0.42);T.add(kb);const kb2=kb.clone();kb2.position.set(s*0.72,1.92,-0.42);T.add(kb2)}
  T.position.set(0,0.72,-5.6);scene.add(T)}
const DOOR_T=canvasTex(256,512,(x,w,h)=>{x.fillStyle='#f6e9c6';x.fillRect(0,0,w,h);x.fillStyle='#7a4a2c';x.fillRect(0,0,w,18);x.fillRect(0,h-18,w,18);x.fillRect(0,0,18,h);x.fillRect(w-18,0,18,h);x.fillRect(0,372,w,14);x.fillStyle='#8f5a36';x.fillRect(18,386,w-36,h-404);x.fillStyle='#a86c42';x.fillRect(40,408,w-80,h-446);x.fillStyle='#7a4a2c';for(let i=1;i<5;i++)x.fillRect(18+i*44-3,18,6,356);for(let j=1;j<8;j++)x.fillRect(18,18+j*44-3,w-36,6)});
function doorP(w=1.25,h=2.9){const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({map:DOOR_T,emissive:0xffffff,emissiveMap:DOOR_T,emissiveIntensity:0.12});const s=lamb(0x7a4a2c);const d=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.07),[s,s,s,s,m,m]);d.position.y=h/2;g.add(d);g.userData.m=m;return g}
const BYEONG=['#cfe3d0','#f0dcc0','#d6d9ea','#eed2d2'].map((c,i)=>canvasTex(200,400,(x,w,h)=>{x.fillStyle='#8a5a3a';x.fillRect(0,0,w,h);x.fillStyle=c;x.fillRect(12,12,w-24,h-24);x.fillStyle='rgba(70,100,110,.55)';x.beginPath();x.moveTo(12,300);x.lineTo(60,170+i*12);x.lineTo(100,240);x.lineTo(145,140+i*18);x.lineTo(188,270);x.lineTo(188,330);x.lineTo(12,330);x.fill();x.strokeStyle='#6a4a3a';x.lineWidth=6;x.beginPath();x.moveTo(40,380);x.quadraticCurveTo(70,300,120-i*8,250);x.stroke();x.fillStyle='#e2607a';for(let k=0;k<6;k++){x.beginPath();x.arc(60+k*14+(k*37%20),345-k*17,8,0,7);x.fill()}}));
function bedroom(scene,o={}){const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(o.floor??0xd8b066));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const W=lamb(o.wall??0xe9d6b0),wd=lamb(0x7a4a2c);const z=-3;
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(4,9),W);w.position.set(s*4.55,4.5,z);scene.add(w);const c=new THREE.Mesh(new THREE.BoxGeometry(0.22,5,0.22),wd);c.position.set(s*2.62,2.5,z);scene.add(c);
    const sw=new THREE.Mesh(new THREE.PlaneGeometry(14,9),W);sw.rotation.y=-s*Math.PI/2;sw.position.set(s*3.7,4.5,2);scene.add(sw)}
  const top=new THREE.Mesh(new THREE.PlaneGeometry(5.4,6),W);top.position.set(0,6.0,z);scene.add(top);const bm=new THREE.Mesh(new THREE.BoxGeometry(8,0.22,0.24),wd);bm.position.set(0,3.05,z);scene.add(bm);
  const ds=[];for(let i=0;i<4;i++){const d=doorP();d.position.set(-1.92+i*1.28,0,z);scene.add(d);ds.push(d)}
  for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.8,1.7,0.04),[wd,wd,wd,wd,new THREE.MeshLambertMaterial({map:BYEONG[i]}),wd]);b.position.set(-3.0+0.0*i,0.85,-1.9+i*0.72);b.rotation.y=Math.PI/2+(i%2?0.35:-0.35);scene.add(b)}
  const tb=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.08,0.5),wd);tb.position.set(2.5,0.42,-1.6);scene.add(tb);for(const [a,b] of[[-0.38,-0.18],[0.38,-0.18],[-0.38,0.18],[0.38,0.18]]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.4,0.07),wd);l.position.set(2.5+a,0.2,-1.6+b);scene.add(l)}
  const cd=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.3,12),smooth(0xfff4dc));cd.position.set(2.5,0.61,-1.6);scene.add(cd);const fm=new THREE.Mesh(new THREE.ConeGeometry(0.04,0.13,10),basic(0xffc860));fm.position.set(2.5,0.83,-1.6);scene.add(fm);
  const gl=glowSprite('rgba(255,200,110,1)',1.8);gl.position.set(2.5,0.85,-1.55);gl.material.opacity=0.55;scene.add(gl);if(o.candle!==false){const L=new THREE.PointLight(0xffc070,5,8,1.3);L.position.set(2.2,1.3,-1.2);scene.add(L)}
  return ds}
function roof(scene,x,y,z,w,d,col=0x3d4350){const g=new THREE.Group();const T=canvasTex(512,256,(c,W2,H2)=>{c.fillStyle='#454c5c';c.fillRect(0,0,W2,H2);for(let i=0;i<16;i++){c.fillStyle='#5a6274';c.fillRect(i*32+4,0,14,H2);c.fillStyle='#2f3442';c.fillRect(i*32+24,0,8,H2)}});T.wrapS=THREE.RepeatWrapping;T.repeat.set(w/5,1);
  const G=new THREE.PlaneGeometry(w,d,24,8);const P=G.attributes.position;for(let i=0;i<P.count;i++){const px=P.getX(i)/(w/2),v=P.getY(i)/d+0.5;P.setZ(i,-Math.sin(v*Math.PI)*0.28+Math.pow(Math.abs(px),4)*0.45*(1-v))}G.computeVertexNormals();
  const m=new THREE.Mesh(G,new THREE.MeshLambertMaterial({map:T,side:THREE.DoubleSide}));m.rotation.x=-0.85;g.add(m);
  const rg=new THREE.Mesh(new THREE.BoxGeometry(w*0.98,0.3,0.35),lamb(0xd9d4c6));rg.position.set(0,d*0.375+0.12,-d*0.33);g.add(rg);const rg2=new THREE.Mesh(new THREE.BoxGeometry(w,0.14,0.42),lamb(0x3a404e));rg2.position.set(0,d*0.375+0.33,-d*0.33);g.add(rg2);
  g.position.set(x,y,z);scene.add(g);return g}
// ---------- 음식 ----------
function soban(){const g=new THREE.Group();const w=smooth(0x8a4a2a);const t=new THREE.Mesh(new THREE.CylinderGeometry(0.56,0.52,0.07,8),w);t.position.y=0.32;g.add(t);const rm=new THREE.Mesh(new THREE.TorusGeometry(0.545,0.03,8,8),w);rm.rotation.x=Math.PI/2;rm.rotation.z=Math.PI/8;rm.position.y=0.37;g.add(rm);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.32,0.08),w);l.position.set(Math.cos(a)*0.36,0.15,Math.sin(a)*0.36);g.add(l)}return g}
function bowl(c=0xf4f6f4,r=0.32){const pts=[[0.12,0],[0.16,0.02],[0.26,0.1],[r,0.24],[r-0.02,0.24],[0.24,0.12],[0,0.08]].map(a=>new THREE.Vector2(...a));const m=new THREE.Mesh(new THREE.LatheGeometry(pts,36),new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));return m}
function disc(r,c,y=0.2){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.02,36),smooth(c));m.position.y=y;return m}
function bits(g,r,n,rad,y,cols,f){for(let i=0;i<n;i++){const a=r()*6.28,d=Math.sqrt(r())*rad;const m=f(cols[i%cols.length]);m.position.set(Math.cos(a)*d,y+r()*0.03,Math.sin(a)*d);m.rotation.set(r(),r()*3,r());g.add(m)}}
const cub=(x,y,z)=>c=>new THREE.Mesh(new THREE.BoxGeometry(x,y,z),lamb(c));
const DISH={
 '국밥':(g,r)=>{g.add(bowl(0x5a4238,0.36));g.add(disc(0.3,0xf0dcc0));bits(g,r,9,0.2,0.22,[0xa8684a,0x96583c],cub(0.13,0.03,0.08));bits(g,r,16,0.24,0.235,[0x5fae5a,0x86c86a],c=>new THREE.Mesh(new THREE.TorusGeometry(0.025,0.01,6,10),lamb(c)));const k=ball(0.05,0.03,0.05,0xd8382f);k.position.set(0.05,0.25,-0.02);g.add(k)},
 '냉면':(g,r)=>{g.add(bowl(0xd8dde4));g.add(disc(0.28,0xc9a27a));for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(0.05+i*0.022,0.016,6,24),lamb(0x8a7a6a));m.rotation.x=Math.PI/2;m.position.y=0.27-i*0.01;g.add(m)}const e=ball(0.08,0.05,0.1,0xffffff);e.position.set(0,0.3,0);g.add(e);const y=ball(0.045,0.035,0.05,0xffc23a);y.position.set(0,0.325,0);g.add(y)},
 '비빔밥':(g,r)=>{g.add(bowl());const C=[0x5fae5a,0xf28a3a,0xf6e6b0,0x8a5a3a,0xe8504a,0xf2d24a];C.forEach((c,i)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.05,8,1,false,i*Math.PI/3,Math.PI/3),smooth(c));m.position.y=0.23;g.add(m)});const e=ball(0.1,0.03,0.1,0xffffff);e.position.y=0.27;g.add(e);const y=ball(0.05,0.03,0.05,0xffb52e);y.position.y=0.295;g.add(y)},
 '파전':(g,r)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.4,0.05,30),smooth(0xf4f6f4));p.position.y=0.03;g.add(p);const m=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.37,0.06,24),smooth(0xe8b04a));m.position.y=0.08;g.add(m);bits(g,r,12,0.28,0.115,[0x5f9e4a,0x5f9e4a,0xf28a6a],cub(0.24,0.012,0.03))},
 '떡':(g,r)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.4,0.05,30),smooth(0x3a2a26));p.position.y=0.03;g.add(p);[0xffffff,0xf7b8c8,0xbfe0a8,0xf6e08a,0xffffff,0xf7b8c8,0xbfe0a8].forEach((c,i)=>{const a=i*1.047,d=i===6?0:0.24;const m=ball(0.12,0.08,0.12,c);m.position.set(Math.cos(a)*d,0.13+(i===6?0.05:0),Math.sin(a)*d);g.add(m)})},
 '불고기':(g,r)=>{g.add(bowl(0x3a3230,0.38));g.add(disc(0.31,0x6a3a24));bits(g,r,26,0.26,0.22,[0x8a4a2c,0x7a3e26,0x9a5a38],cub(0.16,0.03,0.09));bits(g,r,8,0.24,0.26,[0x5fae5a,0xf28a3a],cub(0.1,0.02,0.025))},
 '만두':(g,r)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.42,0.12,30),smooth(0xc99a5a));p.position.y=0.06;g.add(p);for(let i=0;i<6;i++){const a=i*1.047;const m=ball(0.13,0.09,0.09,0xfbf3e2);m.position.set(Math.cos(a)*0.25,0.17,Math.sin(a)*0.25);m.rotation.y=-a;g.add(m)}},
 '생선구이':(g,r)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.46,0.42,0.05,30),smooth(0xe8f0f4));p.position.y=0.03;g.add(p);const m=ball(0.3,0.07,0.12,0xc98a4a);m.position.y=0.1;g.add(m);const t=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.14,3),smooth(0xa86c34));t.rotation.z=Math.PI/2;t.position.set(0.34,0.1,0);g.add(t);for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.01,0.17),lamb(0x6a3a1c));l.position.set(-0.1+i*0.1,0.168,0);g.add(l)}},
 '호박죽':(g,r)=>{g.add(bowl());g.add(disc(0.29,0xf5a83a,0.21));bits(g,r,5,0.15,0.23,[0xffffff],c=>ball(0.035,0.03,0.035,c))},
 '잡채':(g,r)=>{g.add(bowl(0xeef2ee,0.38));bits(g,r,34,0.24,0.2,[0xb98a52,0xc99a62,0x5fae5a,0xf28a3a,0x3a2a26],c=>new THREE.Mesh(new THREE.TorusGeometry(0.09,0.014,5,14,4),lamb(c)))},
 '약과':(g,r)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.4,0.05,30),smooth(0xf4f6f4));p.position.y=0.03;g.add(p);for(let i=0;i<7;i++){const a=i*1.047,d=i===6?0:0.24;const m=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,0.07,8),smooth(0xa85e24));m.position.set(Math.cos(a)*d,0.1+(i===6?0.06:0),Math.sin(a)*d);g.add(m)}},
 '삼계탕':(g,r)=>{g.add(bowl(0x4a3a34,0.38));g.add(disc(0.31,0xf6ecd0));const b=ball(0.17,0.12,0.2,0xf0c898);b.position.y=0.26;g.add(b);for(const s of[-1,1]){const l=ball(0.055,0.05,0.13,0xe8b880);l.position.set(s*0.13,0.29,0.1);l.rotation.y=s*0.3;g.add(l)}bits(g,r,8,0.26,0.23,[0x5fae5a,0xb8322a],c=>ball(0.03,0.02,0.03,c))},
};
function meal(name,r){const g=soban();const d=new THREE.Group();DISH[name](d,r);d.position.y=0.36;d.scale.setScalar(1.12);g.add(d);g.userData.d=d;return g}
function steam(scene,n=5){const a=[];for(let i=0;i<n;i++){const s=glowSprite('rgba(255,255,255,1)',0.4);s.material.blending=THREE.NormalBlending;scene.add(s);a.push(s)}return a}
function updSteam(a,t,x,y,z,on){a.forEach((s,i)=>{const lt=(t*0.7+i/a.length)%1;s.visible=on;s.position.set(x+Math.sin(t*2+i*2)*0.08+(i%3-1)*0.1,y+lt*0.7,z-lt*0.1);s.material.opacity=0.45*Math.sin(lt*Math.PI);const k=0.25+lt*0.35;s.scale.set(k,k,1)})}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#ffd9ec;color:#6a1240">ENFP × BOOT CAMP</div><div class="title1 out">What if everyone was</div><div class="title2 out" style="color:${C_P}">ENFP</div><div class="title3 out" style="font-size:88px;top:655px">and went to boot camp?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
{const st=document.createElement('style');st.textContent=`
.clock.sm{font-size:50px}
.memo{position:absolute;left:640px;top:70px;width:380px;height:380px;border-radius:50%;border:14px solid #fff;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.4)}
.memo img{width:100%;height:100%;object-fit:cover}
.dot{position:absolute;background:#fff;border-radius:50%;box-shadow:0 6px 16px rgba(0,0,0,.3)}
.dish{position:absolute;left:50%;top:700px;transform:translateX(-50%);background:#fff;color:#3a2a22;font-weight:900;font-size:72px;padding:8px 44px;border-radius:26px;white-space:nowrap;box-shadow:0 10px 26px rgba(0,0,0,.28)}
.nope{position:absolute;color:#ff3b3b;font-weight:900;font-size:300px;line-height:1;left:0;right:0;text-align:center;top:920px;-webkit-text-stroke:14px #fff;paint-order:stroke fill}
.blk{position:absolute;inset:0;background:#000;pointer-events:none}
.cover .tag{top:170px}.cover .title1{top:240px}.cover .title2{top:380px;font-size:200px}.cover .title3{top:610px;font-size:140px}
`;document.head.appendChild(st)}

// ================= 곤장편 부품 =================
function topknot(h,o={}){const hc=o.hair??BLACK;const c=new THREE.Mesh(new THREE.SphereGeometry(0.268,40,20,0,Math.PI*2,0,Math.PI*0.5),smooth(hc));c.position.y=0.27;c.rotation.x=-0.35;h.add(c);
  const k=ball(0.075,0.11,0.075,hc);k.position.set(0,0.58,-0.05);h.add(k);const b=new THREE.Mesh(new THREE.TorusGeometry(0.262,0.022,8,40),smooth(o.band??0xf4f0e4));b.rotation.x=Math.PI/2-0.12;b.position.y=0.34;h.add(b)}
function granHair(h){const g=0xc9c6cc;const c=new THREE.Mesh(new THREE.SphereGeometry(0.27,40,20,0,Math.PI*2,0,Math.PI*0.5),smooth(g));c.position.y=0.27;c.rotation.x=-0.4;h.add(c);const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,20,Math.PI,Math.PI),smooth(g));bk.position.y=0.24;h.add(bk);
  const b=ball(0.13,0.11,0.1,g);b.position.set(0,0.2,-0.29);h.add(b);const p=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.46,10),smooth(0x5fae90));p.rotation.z=Math.PI/2;p.position.set(0,0.21,-0.31);h.add(p);for(const s of[-1,1]){const q=ball(0.035,0.035,0.035,0x5fae90);q.position.set(s*0.23,0.21,-0.31);h.add(q)}
  for(const s of[-1,1])for(let i=0;i<2;i++){const w=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.008,0.01),basic(0xb98a70));w.position.set(s*0.175,0.285-i*0.028,0.19);w.rotation.z=s*0.35;w.rotation.y=s*0.6;h.add(w)}}
function gat(h){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.2,0.3,32),smooth(BLACK));c.position.y=0.56;h.add(c);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.52,0.53,0.02,44),smooth(BLACK));b.position.y=0.41;h.add(b);const hc=new THREE.Mesh(new THREE.SphereGeometry(0.268,40,20,0,Math.PI*2,0,Math.PI*0.5),smooth(BLACK));hc.position.y=0.26;hc.rotation.x=-0.3;h.add(hc)}
function beard(h){const bd=new THREE.Mesh(new THREE.ConeGeometry(0.075,0.2,14),smooth(BLACK));bd.rotation.x=Math.PI;bd.position.set(0,-0.01,0.19);h.add(bd);for(const s of[-1,1]){const m=ball(0.06,0.015,0.012,BLACK);m.position.set(s*0.058,0.198,0.247);m.rotation.z=-s*0.4;h.add(m)}}
// 눈물 그렁그렁(눈동자 하이라이트) + 뚝뚝 눈물
function glossy(p,on=true){const u=p.userData;if(!u.hl){u.hl=[];eyes(p).forEach(e=>{for(const [x,y,s] of[[0.01,0.018,0.018],[-0.01,-0.018,0.011]]){const d=new THREE.Mesh(new THREE.BoxGeometry(s,s,0.004),basic(0xffffff));d.position.set(x,y,0.012);e.add(d);u.hl.push(d)}})}u.gl=on;u.hl.forEach(d=>d.visible=on)}
function tears(p,t,k=1){const u=p.userData;if(!u.tr){u.tr=[];for(const s of[-1,1])for(let i=0;i<4;i++){const d=ball(0.026,0.036,0.02,0x8fd4ff);d.material=basic(0x9fdcff);u.head.add(d);u.tr.push({d,s,i})}}
  u.tr.forEach(q=>{const lt=(t*1.7+q.i/4+(q.s>0?0.1:0))%1;q.d.visible=k>0;q.d.position.set(q.s*(0.1+lt*0.05),0.2-lt*0.24,0.245+Math.sin(lt*Math.PI)*0.03-lt*0.03);const z=(0.5+Math.sin(lt*Math.PI)*0.6)*k;q.d.scale.set(0.026*z,0.04*z,0.02*z)})}
function sweat(p,t,k=1){const u=p.userData;if(!u.sw2){u.sw2=[];for(const s of[-1,1]){const d=ball(0.022,0.034,0.016,0xa8e0ff);d.material=basic(0xb4e6ff);u.head.add(d);u.sw2.push([d,s])}}u.sw2.forEach(([d,s],i)=>{const lt=(t*0.7+i*0.5)%1;d.visible=k>0;d.position.set(s*0.2,0.4-lt*0.2,0.15+lt*0.02)})}
// 곤장: 팔 회전축(어깨)에 같이 도는 그룹
function club(){const g=new THREE.Group();const w=canvasTex(128,512,(x,W2,H2)=>{x.fillStyle='#c98b4e';x.fillRect(0,0,W2,H2);x.strokeStyle='rgba(110,60,25,.4)';x.lineWidth=4;for(let i=0;i<6;i++){x.beginPath();x.moveTo(12+i*21,0);x.bezierCurveTo(4+i*23,170,26+i*19,330,12+i*21,512);x.stroke()}});
  const hd=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.6,14),smooth(0x8a5426));hd.position.y=-0.66;g.add(hd);for(let i=0;i<3;i++){const r1=new THREE.Mesh(new THREE.TorusGeometry(0.047,0.012,6,18),smooth(0xb23a3a));r1.rotation.x=Math.PI/2;r1.position.y=-0.5-i*0.12;g.add(r1)}
  const s=new THREE.Shape();s.moveTo(-0.06,0);s.quadraticCurveTo(-0.15,-0.15,-0.15,-0.35);s.lineTo(-0.17,-1.25);s.quadraticCurveTo(-0.16,-1.42,0,-1.42);s.quadraticCurveTo(0.16,-1.42,0.17,-1.25);s.lineTo(0.15,-0.35);s.quadraticCurveTo(0.15,-0.15,0.06,0);
  const G=new THREE.ExtrudeGeometry(s,{depth:0.05,bevelEnabled:true,bevelThickness:0.015,bevelSize:0.015,bevelSegments:2,curveSegments:10});const U=G.attributes.uv,P=G.attributes.position;for(let i=0;i<P.count;i++)U.setXY(i,P.getX(i)/0.36+0.5,-P.getY(i)/1.45);
  const m=new THREE.Mesh(G,new THREE.MeshLambertMaterial({map:w}));m.position.set(0,-0.88,-0.025);g.add(m);return g}
function giveClub(p){const c=club();c.position.set(0,0.6,0);p.userData.hip.add(c);p.userData.club=c;return c}
function swing(p,a,vis1=true){const u=p.userData;u.arms[0].rotation.set(a,0,0.5);u.arms[1].rotation.set(a,0,-0.5);if(u.club){u.club.rotation.x=a;u.club.visible=vis1}}
const HIT=-1.42,UP=-3.35;
// 형틀 + 엎드린 사람(얼굴 +z)
function bench(scene,o={}){const g=new THREE.Group();const w=lamb(0x9a6538),w2=lamb(0x7a4a28);const pl=new THREE.Mesh(new THREE.BoxGeometry(0.66,0.09,2.15),w);pl.position.set(0,0.42,-0.02);g.add(pl);for(const x of[-0.11,0.11]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.004,2.15),w2);l.position.set(x,0.467,-0.02);g.add(l)}
  for(const [x,z] of[[-0.26,-0.9],[0.26,-0.9],[-0.26,0.86],[0.26,0.86]]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.42,0.1),w2);l.position.set(x,0.2,z);g.add(l)}for(const z of[-0.9,0.86]){const c=new THREE.Mesh(new THREE.BoxGeometry(0.84,0.08,0.13),w2);c.position.set(0,0.35,z);g.add(c)}scene.add(g);return g}
function prone(p,y=0){p.rotation.x=Math.PI/2;p.position.set(0,0.63+y,-0.98);const u=p.userData;u.hip.position.y=0.8;u.arms[0].rotation.set(-1.95,0,-0.25);u.arms[1].rotation.set(-1.95,0,0.25);u.head.rotation.set(-1.38,0,0);u.legs.forEach(l=>l.rotation.x=0);
  if(!u.butt){const b=ball(0.29,0.24,0.17,0xffffff);b.material=u.skirt.material;b.position.set(0,-0.04,-0.12);u.hip.add(b);u.butt=b}}
function cushion(col=0xd8483a,c2=0xf6d86a){const g=new THREE.Group();const b=rbox(0.86,0.17,0.72,0.12,col);g.add(b);for(const [x,z] of[[-0.4,-0.33],[0.4,-0.33],[-0.4,0.33],[0.4,0.33]]){const t=ball(0.05,0.05,0.05,c2);t.position.set(x,0,z);g.add(t)}const d=ball(0.07,0.02,0.07,c2);d.position.y=0.09;g.add(d);return g}
// 관아 마당
function signTex(txt,c1='#2a2024',c2='#f6e2a8'){return canvasTex(768,300,(x,w,h)=>{x.fillStyle=c1;x.fillRect(0,0,w,h);x.strokeStyle='#d8a840';x.lineWidth=18;x.strokeRect(12,12,w-24,h-24);x.fillStyle=c2;x.textAlign='center';x.textBaseline='middle';x.font=`900 ${txt.length>2?190:200}px ${FONT}`;x.fillText(txt,w/2,h/2+10)})}
function yard(scene,o={}){const day=o.day;const g=new THREE.Mesh(new THREE.PlaneGeometry(90,90),lamb(day?0xe6d2a6:0xb89a78));g.rotation.x=-Math.PI/2;scene.add(g);
  const R=rng(31);for(let i=0;i<40;i++){const s=ball(0.05+R()*0.06,0.03,0.05+R()*0.05,day?0xcdb888:0x9c8064);s.position.set((R()-0.5)*14,0.01,R()*13-4);scene.add(s)}
  const Z=-6.2;for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(10.6-i*0.3,0.3,3.6-i*0.55),lamb([0xb4aca4,0xc2bab2,0xcfc8c0][i]));s.position.set(0,0.15+i*0.3,Z-i*0.27);scene.add(s)}
  const wl=new THREE.Mesh(new THREE.PlaneGeometry(10.4,4),lamb(day?0xf2e2c0:0xd8c2a0));wl.position.set(0,2.6,Z-1.6);scene.add(wl);for(let i=0;i<6;i++){const d=doorP(1.25,2.55);d.position.set(-3.2+i*1.28,0.9,Z-1.55);if(!day){d.userData.m.emissive.set(0xffd890);d.userData.m.emissiveIntensity=0.45}scene.add(d)}
  for(const x of[-4.8,-2.3,2.3,4.8]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.19,3.6,14),smooth(0xb8382c));c.position.set(x,2.65,Z+0.3);scene.add(c)}
  beam(scene,0,4.3,Z+0.35,10.6,0,0.42);roof(scene,0,4.5,Z+0.1,13.5,5.2);
  const sg=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.74,0.1),[lamb(0x2a2024),lamb(0x2a2024),lamb(0x2a2024),lamb(0x2a2024),new THREE.MeshBasicMaterial({map:signTex(o.sign||'관아')}),lamb(0x2a2024)]);sg.position.set(0,3.4,Z+1.6);scene.add(sg);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(0.5,1.7,24),lamb(day?0xf0e4cc:0xc8b49a));w.position.set(s*7.2,0.85,4);scene.add(w);const b=new THREE.Mesh(new THREE.BoxGeometry(0.54,0.5,24),lamb(0x9c948c));b.position.set(s*7.2,0.25,4);scene.add(b);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,24,3),lamb(0x3d4350));c.rotation.x=Math.PI/2;c.rotation.y=0;c.position.set(s*7.2,1.86,4);scene.add(c)}
  if(o.trees!==false)for(const [x,z,s,c] of[[-9.5,-4,2.2,day?0xf2a9bd:0x5a6a58],[9.6,-5,2.5,day?0x8fbf74:0x4f6050],[-9.2,5,2,day?0x8fbf74:0x5a6a58],[9.4,4,2.1,day?0xf2a9bd:0x4f6050]])tree(scene,x,z,s,c);
  return {sg,Z}}
function dusk(scene,k=1){scene.add(new THREE.HemisphereLight(0xffe2d2,0x8a6a70,1.45*k));const d=new THREE.DirectionalLight(0xffd0a0,1.5*k);d.position.set(4,7,8);scene.add(d)}
const DK=['#33265e','#f08a5e'];
const SATT={kind:'sat',col:0x2f5fa8,skin:0xf3cfae},POJ={kind:'pj',col:0xf0ece0,skin:0xf3cfae,pants:0xf0ece0},PRI={kind:'pr',col:0xf7f3e8,skin:0xf3cfae};

// ================= 자객편 부품 =================
const NAVY=0x2a2f4c;
function jagHead(p){const h=p.userData.head;const c=new THREE.Mesh(new THREE.SphereGeometry(0.281,44,24,0,Math.PI*2,0,Math.PI*0.52),smooth(NAVY));c.position.y=0.285;c.rotation.x=-0.16;h.add(c);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.272,44,24,Math.PI,Math.PI),smooth(NAVY));bk.position.y=0.24;h.add(bk);
  const b=new THREE.Mesh(new THREE.TorusGeometry(0.281,0.022,8,44),smooth(0xc8372f));b.rotation.x=Math.PI/2-0.16;b.position.y=0.3;h.add(b);
  const kn=ball(0.05,0.05,0.04,0xc8372f);kn.position.set(0.05,0.27,-0.29);h.add(kn);for(const s of[0,1]){const t=ball(0.035,0.14,0.012,0xc8372f);t.position.set(0.07+s*0.08,0.15,-0.31);t.rotation.z=0.3+s*0.35;h.add(t)}
  const m=new THREE.Mesh(new THREE.SphereGeometry(0.264,48,24,0,Math.PI*2,Math.PI*0.575,Math.PI*0.425),new THREE.MeshLambertMaterial({color:0x363c60,side:THREE.DoubleSide}));m.position.y=0.24;h.add(m);
  const d=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.062,12,32),smooth(0x363c60));d.rotation.x=Math.PI/2+0.18;d.position.set(0,0.015,0.025);h.add(d);p.userData.mask=m;p.userData.scarf=d;d.visible=false}
function mask(p,on){[3,5].forEach(i=>p.userData.head.children[i].visible=!on);if(on){p.userData.flat.scale.setScalar(0.001);p.userData.smile.scale.setScalar(0.001);if(p.userData.mo)p.userData.mo.visible=false}else{p.userData.flat.scale.setScalar(1);p.userData.smile.scale.setScalar(1)}p.userData.mask.visible=on;p.userData.scarf.visible=!on}
const KING={kind:'king',skin:0xf3cfae},JAG={kind:'jag',col:NAVY,pants:0x1d2036,skin:0xebb995,belt:0xc8372f},JP={kind:'cv',col:0xbfe0d4,pants:0xbfe0d4,skin:0xebb995,belt:0x8fc4b4},DAE={kind:'off',col:0x7a4a9a,skin:0xf3cfae};
function frown(p){const f=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.013,6,14,Math.PI),basic(0x5a2a2a));f.position.set(0,0.12,0.247);p.userData.head.add(f);p.userData.fr=f;f.visible=false}
function circles(p){for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CircleGeometry(0.052,20),new THREE.MeshBasicMaterial({color:0x7a5a8a,transparent:true,opacity:0.55}));c.scale.y=0.5;c.position.set(s*0.092,0.2,0.2465);c.rotation.y=s*0.32;p.userData.head.add(c)}}
function sitBed(p,x,y=0.12){kneel(p,0);p.userData.hip.position.y=0.36;p.position.x=x;p.position.y=y}
function goguma(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.25,0.16,20),smooth(0xc99a5a));g.add(b);for(let i=0;i<5;i++){const m=ball(0.09,0.075,0.19,0x8a3a4e);m.position.set(-0.17+i*0.085,0.12+(i%2)*0.06,(i%2)*0.07-0.03);m.rotation.y=0.3*(i-2);g.add(m)}const c=ball(0.07,0.05,0.06,0xffc23a);c.position.set(0,0.2,0.16);g.add(c);return g}
function bundle(){const g=new THREE.Group();const b=ball(0.36,0.3,0.32,0xf0a0b8);g.add(b);const k=ball(0.09,0.08,0.09,0xd8708e);k.position.y=0.31;g.add(k);for(const s of[-1,1]){const e=ball(0.16,0.05,0.07,0xd8708e);e.position.set(s*0.16,0.38,0);e.rotation.z=s*0.5;g.add(e)}for(let i=0;i<7;i++){const d=ball(0.03,0.03,0.01,0xffffff);const a=(i-3)*0.32;d.position.set(Math.sin(a)*0.3,0.02+(i%2)*0.12-0.04,Math.cos(a)*0.3);g.add(d)}return g}
function pillow(c=0x5fae90){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.17,0.8,22),smooth(0xfdfaf2));p.rotation.z=Math.PI/2;g.add(p);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.CylinderGeometry(0.173,0.173,0.06,22),smooth(c));e.rotation.z=Math.PI/2;e.position.x=s*0.39;g.add(e)}return g}
function hug(p,k=1){const a=p.userData.arms;a[0].rotation.set(-1.15*k,0,0.35*k);a[1].rotation.set(-1.15*k,0,-0.35*k)}
function nightRoom(scene,o={}){const hm=new THREE.HemisphereLight(0xd6d4f8,0xa88a88,(o.h??1.0)*1.12);scene.add(hm);const d=new THREE.DirectionalLight(o.dc??0xffe4d0,(o.d??0.9)*1.35);d.position.set(-3,7,6);scene.add(d);const ds=bedroom(scene,{candle:o.candle});ds.forEach(q=>{q.userData.m.emissive.set(o.moon??0x9fb4ff);q.userData.m.emissiveIntensity=o.mi??0.34});return {ds,hm,d}}
function outside(scene,day){const y=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(day?0xd9cdb4:0x565a78));y.rotation.x=-Math.PI/2;y.position.set(0,-0.04,-23.1);scene.add(y);roof(scene,0,-0.2,-19,24,5);const w=new THREE.Mesh(new THREE.PlaneGeometry(16,4),lamb(day?0xe9dcc0:0x7a6a78));w.position.set(0,-1.6,-18);scene.add(w);const m=new THREE.Mesh(new THREE.CircleGeometry(1.1,40),basic(0xfff3cf));m.position.set(0,7,-30);m.visible=!day;scene.add(m);return m}
function openDoors(ds,o){ds[1].position.x=-0.64-1.22*o;ds[2].position.x=0.64+1.22*o;ds[1].position.z=ds[2].position.z=-2.92}

// ================= 유배편 부품 =================
{const st=document.createElement('style');st.textContent=`
.yb{position:absolute;left:50%;top:800px;font-size:270px;line-height:1.12;font-weight:900;color:#e0261c;border:24px solid #e0261c;border-radius:44px;padding:0 50px 12px;background:rgba(255,246,236,.92);white-space:nowrap;letter-spacing:6px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
.pan{position:absolute;left:50px;right:50px;top:185px;height:300px;display:flex;background:#fff;border-radius:50px;box-shadow:0 16px 44px rgba(0,0,0,.32);overflow:hidden}
.pan div{display:flex;flex-direction:column;align-items:center;justify-content:center;white-space:nowrap}
.pan .l{flex:0.8;background:#e9e7ee;color:#77727f}.pan .r{flex:1.2;background:#ff6b5a;color:#fff}
.pan small{font-size:66px;font-weight:900;line-height:1.15;letter-spacing:-2px}.pan b{font-size:158px;font-weight:900;line-height:1.05;letter-spacing:-5px}
`;document.head.appendChild(st)}
function stampUI(){const d=div('yb','유배');vis(d,false);return d}
function updStamp(d,t,t0,t1){const on=t>=t0&&t<t1;vis(d,on);if(on){const k=clamp01((t-t0)/0.11);const s=2.3-1.3*k*k;const j=t-t0<0.3&&k>=1?Math.sin((t-t0)*90)*5*(1-(t-t0)/0.3):0;d.style.opacity=clamp01((t-t0)/0.05);d.style.transform=`translate(calc(-50% + ${j}px),0) rotate(-10deg) scale(${s})`}}
function panel(){const d=div('pan','<div class="l"><small>반성</small><b>3초</b></div><div class="r"><small>사업 구상</small><b>0개</b></div>');vis(d,false);d.L=d.querySelector('.l b');d.R=d.querySelector('.r b');return d}
const KNG={kind:'king',skin:0xf3cfae},PRS={kind:'pr',col:0xf7f3e8,skin:0xf3cfae},SOL={kind:'pj',col:0xf0ece0,skin:0xebb995,pants:0xf0ece0};
function oldKing(r){const p=person(r,KNG);beard(p.userData.head);glossy(p,false);return p}
function ropes(p){const a=[];for(const y of[0.2,0.33,0.46]){const m=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.028,8,30),smooth(0xb98a4a));m.rotation.x=Math.PI/2;m.scale.y=0.62;m.position.y=y;p.userData.hip.add(m);a.push(m)}return a}
function tied(p,b=0){kneel(p,b);p.userData.arms[0].rotation.set(0.25,0,-0.06);p.userData.arms[1].rotation.set(0.25,0,0.06)}
function gateBack(scene,z=9.5){const g=new THREE.Group();const w=new THREE.Mesh(new THREE.BoxGeometry(16,2.6,0.5),lamb(0xf0e4cc));w.position.y=1.3;g.add(w);const b=new THREE.Mesh(new THREE.BoxGeometry(16,0.7,0.6),lamb(0x9c948c));b.position.y=0.35;g.add(b);
  const d=new THREE.Mesh(new THREE.BoxGeometry(3.2,3.4,0.7),lamb(0x7a3a2c));d.position.y=1.7;g.add(d);for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.22,3.8,14),smooth(0xb8382c));c.position.set(s*1.8,1.9,0.4);g.add(c);const n=ball(0.12,0.12,0.06,GOLD);n.position.set(s*0.35,1.6,0.37);g.add(n)}
  roof(g,0,3.7,0,6.4,3);roof(g,-5.6,2.4,0,6,1.6);roof(g,5.6,2.4,0,6,1.6);g.position.z=z;g.rotation.y=Math.PI;scene.add(g);return g}
function court(scene,r,o={}){morning(scene,o.k??1);const Y=yard(scene,{day:true,sign:'대궐'});gateBack(scene);
  const off=[];if(o.off!==false)for(let i=0;i<6;i++)for(const s of[-1,1]){const p=person(r,{kind:'off'});p.position.set(s*2.35,0,-3.0+i*1.15);p.rotation.y=-s*Math.PI/2;scene.add(p);off.push({p,s,i})}
  return {Y,off}}
function morning(scene,k=1){scene.add(new THREE.HemisphereLight(0xfff6ea,0xa08878,1.7*k));const d=new THREE.DirectionalLight(0xfff0d8,1.3*k);d.position.set(4,10,7);scene.add(d);const e=new THREE.DirectionalLight(0xfff0e0,0.95*k);e.position.set(-3,5,-8);scene.add(e)}
function flashCut(el,t,ts,a=0.6){el.style.background=`rgba(255,255,255,${a*clamp01(1-(t-ts)/0.14)*(t>=ts?1:0)})`}
function blink(t,ph=0){return ((t*0.55+ph)%1)<0.05?0.1:1}
function sea(scene,c1,c2,o={}){const w=new THREE.Mesh(new THREE.PlaneGeometry(400,400),lamb(c1));w.rotation.x=-Math.PI/2;scene.add(w);const L=[];const R=rng(77);for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1+R()*2.6,0.07+R()*0.05),new THREE.MeshBasicMaterial({color:c2,transparent:true,opacity:0.55}));m.rotation.x=-Math.PI/2;const a=R()*6.28,d=8.5+R()*28;m.position.set(Math.cos(a)*d,0.03,Math.sin(a)*d-2);scene.add(m);L.push({m,x:m.position.x,ph:R()*6})}return L}
function updSea(L,t){L.forEach(q=>{q.m.position.x=q.x+Math.sin(t*1.1+q.ph)*0.5;q.m.scale.x=0.75+0.25*Math.sin(t*1.7+q.ph)})}
const GY=0.4,GR=6.6,GZ=-1.6; // 섬 높이/반지름/중심
function islandG(scene,o={}){const s=new THREE.Mesh(new THREE.CylinderGeometry(GR,GR+1.3,GY*2,48),lamb(o.sand??0xf2dcaa));s.position.set(0,0,GZ);scene.add(s);const f=new THREE.Mesh(new THREE.CylinderGeometry(GR+1.5,GR+1.7,0.06,48),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.45}));f.position.set(0,0.03,GZ);scene.add(f);
  const g=new THREE.Mesh(new THREE.CylinderGeometry(GR-1.7,GR-1.2,0.12,40),lamb(o.grass??0xa9c47a));g.position.set(0,GY+0.02,GZ-0.8);scene.add(g);return {s,f,g}}
function hut(o={}){const g=new THREE.Group();const w=new THREE.Mesh(new THREE.BoxGeometry(2.1,1.15,1.6),lamb(0xcfa878));w.position.y=0.57;g.add(w);const d=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.95,0.06),lamb(0x6a4a34));d.position.set(0.1,0.5,0.82);d.rotation.z=0.1;g.add(d);
  const r=new THREE.Mesh(new THREE.SphereGeometry(1.5,18,9,0,Math.PI*2,0,Math.PI/2),lamb(0xc9a24e));r.scale.set(1,0.62,0.82);r.position.y=1.08;g.add(r);for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.TorusGeometry(1.48-i*0.02,0.03,6,24,Math.PI),lamb(0x8a6a34));b.scale.set(1,0.63,1);b.position.set(0,1.1,(i-1)*0.45);b.scale.x=i===1?1.01:0.92;g.add(b)}
  const hole=new THREE.Mesh(new THREE.CircleGeometry(0.2,9),basic(0x5a4028));hole.position.set(-0.55,1.62,0.98);hole.rotation.x=-0.5;g.add(hole);const st=new THREE.Mesh(new THREE.BoxGeometry(0.12,1.7,0.12),lamb(0x6a4a34));st.position.set(-1.35,0.75,0.6);st.rotation.z=-0.42;g.add(st);g.rotation.z=o.lean??0.07;return g}
function boat(){const g=new THREE.Group();const h=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new THREE.MeshLambertMaterial({color:0x8a5a34,flatShading:true,side:THREE.DoubleSide}));h.scale.set(0.95,0.62,2.0);h.position.y=0.42;g.add(h);const f=new THREE.Mesh(new THREE.CylinderGeometry(0.9,0.9,0.04,24),lamb(0xa8744a));f.scale.set(1,1,2.05);f.position.y=0.3;g.add(f);
  const r=new THREE.Mesh(new THREE.TorusGeometry(0.95,0.05,8,36),lamb(0x6a4226));r.rotation.x=Math.PI/2;r.scale.y=2.08;r.position.y=0.43;g.add(r);return g}
const HTEX=canvasTex(512,256,(x,w,h)=>{x.fillStyle='#f3e6c8';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){const X=i*128;x.fillStyle='#fff0b8';x.fillRect(X+22,50,84,170);x.strokeStyle='#7a4a2c';x.lineWidth=7;x.strokeRect(X+22,50,84,170);x.lineWidth=4;for(let k=1;k<4;k++){x.beginPath();x.moveTo(X+22+k*21,50);x.lineTo(X+22+k*21,220);x.stroke()}for(let k=1;k<6;k++){x.beginPath();x.moveTo(X+22,50+k*28);x.lineTo(X+106,50+k*28);x.stroke()}x.fillStyle='#b8382c';x.fillRect(X-7,0,14,h)}x.fillStyle='#b8382c';x.fillRect(w-7,0,7,h);x.fillStyle='#2f8a6e';x.fillRect(0,0,w,26);x.fillStyle='#f2b84a';for(let i=0;i<16;i++){x.beginPath();x.arc(i*32+16,13,8,0,7);x.fill()}x.fillStyle='#9c948c';x.fillRect(0,h-20,w,20)});
const HGL=canvasTex(512,256,(x,w,h)=>{x.fillStyle='#1a120c';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){const X=i*128;const g=x.createRadialGradient(X+64,135,10,X+64,135,120);g.addColorStop(0,'#ffd27a');g.addColorStop(1,'#d8883a');x.fillStyle=g;x.fillRect(X+22,50,84,170);x.strokeStyle='#3a1f10';x.lineWidth=5;for(let k=1;k<4;k++){x.beginPath();x.moveTo(X+22+k*21,50);x.lineTo(X+22+k*21,220);x.stroke()}for(let k=1;k<6;k++){x.beginPath();x.moveTo(X+22,50+k*28);x.lineTo(X+106,50+k*28);x.stroke()}}});
const WD=new THREE.MeshLambertMaterial({map:HTEX}),WN=new THREE.MeshLambertMaterial({map:HTEX,emissive:0xffffff,emissiveMap:HGL,emissiveIntensity:1.05});
function hanok(w,h,d,n=0,two=0){const g=new THREE.Group();const M=n?WN:WD;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M);b.position.y=h/2;g.add(b);roof(g,0,h-0.05,d*0.12,w*1.28,d*1.55);
  if(two){const b2=new THREE.Mesh(new THREE.BoxGeometry(w*0.72,h*0.8,d*0.7),M);b2.position.set(0,h+d*0.5+h*0.3,-d*0.15);g.add(b2);roof(g,0,h*1.7+d*0.5,-d*0.05,w*0.98,d*1.2)}return g}
function tower(n=0){const g=new THREE.Group();for(let i=0;i<4;i++){const s=1-i*0.17;const b=new THREE.Mesh(new THREE.BoxGeometry(1.5*s,1.0,1.4*s),n?WN:WD);b.position.y=0.5+i*1.45;g.add(b);const r=new THREE.Mesh(new THREE.ConeGeometry(1.55*s,0.62,4),lamb(0x4b5468));r.rotation.y=Math.PI/4;r.position.y=1.22+i*1.45;g.add(r)}const t=ball(0.16,0.3,0.16,GOLD);t.position.y=6.1;g.add(t);return g}
function stall(c=0xe8504a,n=0){const g=new THREE.Group();const t=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.55,0.7),lamb(0xa8744a));t.position.y=0.28;g.add(t);for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.6,8),lamb(0x6a4226));p.position.set(s*0.72,0.8,0.3);g.add(p)}for(let i=0;i<6;i++){const a=new THREE.Mesh(new THREE.BoxGeometry(0.29,0.05,1.2),lamb(i%2?0xffffff:c));a.position.set(-0.72+i*0.29,1.62,0.05);a.rotation.x=0.3;g.add(a)}for(let i=0;i<5;i++){const q=ball(0.12,0.11,0.12,[0xf28a3a,0xf6d24a,0x6fbf5a][i%3]);q.position.set(-0.55+i*0.28,0.64,0.1);g.add(q)}if(n){const l=ball(0.13,0.16,0.13,0xffa040);l.material=basic(0xffb050);l.position.set(0,1.35,0.5);g.add(l)}return g}
function dock(){const g=new THREE.Group();for(let i=0;i<7;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.09,0.42),lamb(i%2?0xb98452:0xa8744a));p.position.set(0,0,i*0.48);g.add(p)}for(const s of[-1,1])for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,1.1,8),lamb(0x6a4226));p.position.set(s*0.62,-0.1,i*1.35);g.add(p)}return g}
function onsen(){const g=new THREE.Group();const w=new THREE.Mesh(new THREE.CylinderGeometry(0.95,0.95,0.16,24),basic(0x7fd8e0));w.position.y=0.12;g.add(w);for(let i=0;i<13;i++){const a=i/13*6.28;const s=ball(0.24,0.2,0.22,i%2?0x9c948c:0xb4aca4);s.position.set(Math.cos(a)*1.02,0.16,Math.sin(a)*1.02);g.add(s)}return g}
// 섬 사업 7개: [이름, 만들기, x, z, 크기, 이름표 높이]
const BIZ=n=>[['주막',()=>hanok(1.9,1.0,1.2,n),-2.9,1.2,1,2.5],['시장',()=>{const g=new THREE.Group();[0xe8504a,0x4f7fc4].forEach((c,i)=>{const s=stall(c,n);s.position.set(i*1.7-0.85,0,i*0.35);g.add(s)});return g},2.75,1.5,0.95,2.6],['항구',()=>dock(),1.2,4.6,1,1.1],['온천',()=>onsen(),3.3,-1.7,1.05,1.4],['횟집',()=>hanok(1.7,0.95,1.1,n),-3.3,-2.2,1,2.4],['전망대',()=>tower(n),3.0,-5.0,0.95,6.7],['숙소',()=>hanok(3.6,1.25,1.7,n,1),-0.6,-5.2,1.12,5.3]];
function ghostify(g){g.traverse(o=>{if(!o.isMesh)return;const m=Array.isArray(o.material)?o.material[0]:o.material;o.material=new THREE.MeshLambertMaterial({map:m.map||null,color:new THREE.Color(m.map?0xffffff:m.color).lerp(new THREE.Color(0x8fe6ff),m.map?0.45:0.5),emissive:0x2a7fa8,emissiveIntensity:0.55,transparent:true,opacity:0.66,side:THREE.DoubleSide})});return g}
function placeBiz(scene,n,ghost){return BIZ(n).map(([nm,f,x,z,s,ly])=>{const g=f();if(ghost)ghostify(g);g.position.set(x,GY+0.06,z);scene.add(g);const L=labelSprite(nm,{fs:72,size:0.0088,bg:'#ff6b5a',fg:'#fff',r:40});L.material.depthTest=false;L.renderOrder=20;scene.add(L);return {g,L,s,x,z,ly,nm}})}
function popBiz(a,t,t0,dt,lab=true,off=1e9){a.forEach((q,i)=>{const k=t<off?pop((t-t0-i*dt)/0.28):0;const on=t>=t0+i*dt&&t<off;q.g.visible=on;q.g.scale.set(q.s*(0.5+0.5*k),q.s*Math.max(0.01,k),q.s*(0.5+0.5*k));q.L.visible=on&&lab;q.L.position.set(q.x,GY+q.ly*q.s,q.z);const b=q.L.userData.base;q.L.scale.set(b[0]*k,b[1]*k,1)})}
function clerkP(r){const p=person(r,{kind:'cv',col:0xf6c14e,pants:0xd8486a,skirt:0xd8486a,skin:0xf3cfae,belt:0xffffff,hair:0x2a2024,band:0xe8504a});p.userData.skirt.geometry=new THREE.CylinderGeometry(0.27,0.55,0.8,16);p.userData.skirt.position.y=-0.36;const h=p.userData.head;const bk=new THREE.Mesh(new THREE.SphereGeometry(0.27,40,20,Math.PI,Math.PI),smooth(0x2a2024));bk.position.y=0.24;h.add(bk);glossy(p);setFace(p,true);return p}
function lanterns(scene,list,glow=true){const a=[];list.forEach(([x0,y0,z0,x1,y1,z1,n])=>{for(let i=0;i<=n;i++){const k=i/n;const x=x0+(x1-x0)*k,y=y0+(y1-y0)*k-Math.sin(k*Math.PI)*0.7,z=z0+(z1-z0)*k;const l=ball(0.16,0.2,0.16,0xffa040);l.material=basic([0xffb347,0xff7a5a,0xffe08a][i%3]);l.position.set(x,y,z);scene.add(l);if(glow){const s=glowSprite('rgba(255,170,80,1)',1.1);s.material.opacity=0.5;s.position.set(x,y,z);scene.add(s)}a.push(l)}});return a}
function firework(scene,x,y,z,col,t0){const g=new THREE.Group();const D=[];const R=rng(t0*1000|0);for(let i=0;i<46;i++){const a=R()*6.28,b=Math.acos(2*R()-1);const s=glowSprite(col,0.8);g.add(s);D.push([Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)*0.4])}g.position.set(x,y,z);scene.add(g);return {g,D,t0,upd(t){const s=t-t0;g.visible=s>0&&s<1.3;if(!g.visible)return;const r=4.2*(1-Math.pow(1-clamp01(s/0.9),3));g.children.forEach((q,i)=>{q.position.set(D[i][0]*r,D[i][1]*r-s*s*1.1,D[i][2]*r);q.material.opacity=clamp01(1.25-s)})}}}
function city(scene,r){ // 언덕 위 불 켜진 도시(z<0)
  const hill=[[0,-5],[0.9,-9],[2.2,-13],[3.8,-17.5],[5.6,-22.5],[7.4,-28]];hill.forEach(([y,z],j)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(60,2,6),lamb([0x6a5a7a,0x5e5274,0x544a6e,0x4a4266,0x42395c,0x3a3354][j]));m.position.set(0,y-1,z-1);scene.add(m)});
  const T=[hanok(2.6,1.3,1.5,1),hanok(3.4,1.5,1.7,1,1),hanok(2.2,1.1,1.4,1),tower(1)];const P=[[],[],[],[]];hill.forEach(([y,z],j)=>{const n=5+j*2,sp=3.5;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*sp+(j%2)*0.8;if(j===0&&Math.abs(x)<2.6)continue;const c=j&&((i*3+j*5)%7===0)?3:(i+j*2)%3;P[c].push([x,z,0,1+0.08*((i*7)%3),y])}});T.forEach((g,i)=>inst(scene,g,P[i]));
  lanterns(scene,[[-5.2,4.2,-3,5.2,4.4,-3.4,9],[-6.5,5.6,-7,6.5,5.4,-7.5,10],[-9,8,-12,9,8.2,-12,12]]);
  const gl=glowSprite('rgba(255,170,90,1)',34);gl.material.opacity=0.33;gl.position.set(0,6,-34);scene.add(gl)}
function gateCity(scene){const g=new THREE.Group();for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.25,3.9,16),smooth(0xc8382c));c.position.set(s*2.3,1.95,0);g.add(c)}beam(g,0,3.85,0,5.4,0,0.5);roof(g,0,4.1,0,7,2.4);const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,0.92),new THREE.MeshBasicMaterial({map:canvasTex(900,260,(x,w,h)=>{x.fillStyle='#ff6b5a';x.fillRect(0,0,w,h);x.strokeStyle='#ffe08a';x.lineWidth=16;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#fff';x.font=`900 140px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('유배섬 관광',w/2,h/2+8)})}));m.position.set(0,3.15,0.3);g.add(m);scene.add(g);return g}
function nightCity(scene){scene.add(new THREE.HemisphereLight(0xcfc4ff,0x8a6a80,1.35));const d=new THREE.DirectionalLight(0xffdcb0,1.25);d.position.set(2,7,9);scene.add(d)}
const NS=['#1b1550','#7a4a8e'];
function wideLegs(p,k=1){p.userData.legs.forEach((l,i)=>l.rotation.z=(i?1:-1)*0.22*k);p.userData.hip.position.y=0.8-0.03*k}

// ================= 도둑편 부품 =================
const NIGHT=['#0f1436','#3b4680'];
const FLW=(bg,f1,f2)=>canvasTex(256,256,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);const R=rng(5);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const X=i*64+(j%2)*32+16,Y=j*64+32;x.fillStyle=(i+j)%2?f1:f2;for(let k=0;k<5;k++){const a=k*1.257;x.beginPath();x.arc(X+Math.cos(a)*10,Y+Math.sin(a)*10,8,0,7);x.fill()}x.fillStyle='#fff3b0';x.beginPath();x.arc(X,Y,6,0,7);x.fill()}});
const CL={blk:new THREE.MeshLambertMaterial({color:0x26262f,side:THREE.DoubleSide}),pink:new THREE.MeshLambertMaterial({map:FLW('#f58fae','#ffffff','#ffe0ea'),side:THREE.DoubleSide}),yel:new THREE.MeshLambertMaterial({map:FLW('#f7c948','#ff7a59','#ffffff'),side:THREE.DoubleSide}),grn:new THREE.MeshLambertMaterial({map:FLW('#5fb58a','#ffffff','#ffe08a'),side:THREE.DoubleSide}),blu:new THREE.MeshLambertMaterial({map:FLW('#6a9be8','#ffffff','#ffd0e0'),side:THREE.DoubleSide}),pur:new THREE.MeshLambertMaterial({map:FLW('#a586e0','#ffffff','#ffe08a'),side:THREE.DoubleSide})};
// 복면(보자기): 아래 얼굴 가리개 + 머리 두건 + 뒤 매듭
function bok(p,m,cap=true){const h=p.userData.head,g=new THREE.Group();h.add(g);const M=CL[m];
  const lo=new THREE.Mesh(new THREE.SphereGeometry(0.266,48,24,0,Math.PI*2,Math.PI*0.56,Math.PI*0.44),M);lo.position.y=0.24;g.add(lo);
  if(cap){const c=new THREE.Mesh(new THREE.SphereGeometry(0.284,44,24,0,Math.PI*2,0,Math.PI*0.44),M);c.position.y=0.285;c.rotation.x=-0.2;g.add(c);const bk=new THREE.Mesh(new THREE.SphereGeometry(0.274,44,24,Math.PI,Math.PI),M);bk.position.y=0.24;g.add(bk);
    const tk=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),M);tk.scale.set(0.1,0.13,0.1);tk.position.set(0,0.6,-0.06);g.add(tk)}
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(1,18,12),M);e.scale.set(0.11,0.045,0.03);e.position.set(s*0.12+0.02,cap?0.3:0.16,-0.3);e.rotation.z=s*0.5;g.add(e)}
  p.userData.bk=g;p.userData.bl=lo;return g}
function bokOn(p,on){const u=p.userData;if(u.hair)u.hair.forEach(c=>c.visible=!on);u.bk.visible=on;[3,5].forEach(i=>u.head.children[i].visible=!on);if(on){u.flat.visible=u.smile.visible=false;if(u.mo)u.mo.visible=false}}
function bokTalk(p,si,names,t){let e=0;for(const nm of names){const L=TM[si].lines[nm];const q=t-LEAD-L[0];if(q>=0&&q<L[1])e=(TM[si].env[nm]||[])[Math.floor(q*30)]||0}p.userData.bl.scale.set(1+0.03*e,1+0.09*e,1+0.07*e)}
const ROB={kind:'cv',col:0x3c3c4a,pants:0x33333f,skin:0xebb995,belt:0x7a7a8c,band:0x55555f},HOM={kind:'cv',col:0xf3e8d0,pants:0xe8dcc2,skin:0xf3cfae,belt:0xe08aa0},PDJ={kind:'lead',skin:0xf3cfae,col:0x35508a};
function rob(r){const p=person(r,ROB);bok(p,'blk');bokOn(p,true);glossy(p);return p}
function hom(r){const p=person(r,HOM);bok(p,'pink');bokOn(p,false);glossy(p);return p}
function pdj(r){const p=person(r,PDJ);p.userData.hair=p.userData.head.children.filter(c=>c.geometry.type==='ConeGeometry'||(c.geometry.type==='SphereGeometry'&&c.scale.y<0.02));bok(p,'yel',false);p.userData.bk.visible=false;glossy(p,false);return p}
function quiltB(p,c1=0x6fa88a,c2=0xf6d86a){const u=p.userData;[...u.arms,...u.legs].forEach(a=>a.visible=false);u.skirt.visible=false;const g=new THREE.Group();const pts=[[0.0,-0.36],[0.62,-0.36],[0.7,-0.2],[0.66,0.1],[0.52,0.42],[0.36,0.62],[0.24,0.72]].map(a=>new THREE.Vector2(...a));g.add(new THREE.Mesh(new THREE.LatheGeometry(pts,40),new THREE.MeshLambertMaterial({color:c1,side:THREE.DoubleSide})));
  for(const [y,rad,c] of[[0.66,0.3,0xffffff],[-0.3,0.67,0xffffff],[-0.12,0.695,c2]]){const o=new THREE.Mesh(new THREE.TorusGeometry(rad,y>0.5?0.085:0.05,12,44),smooth(c));o.rotation.x=Math.PI/2;o.position.y=y;g.add(o)}
  for(const [a,y,c] of[[0.5,0.1,0xe8a07a],[-0.6,0.22,0x8fb4e0]]){const q=rbox(0.22,0.03,0.2,0.03,c);q.rotation.set(Math.PI/2-0.25,0,-a);q.position.set(Math.sin(a)*0.675,y,Math.cos(a)*0.675);g.add(q)}u.hip.add(g);u.hip.position.y=0.42;return g}
function noFace(p){p.userData.flat.visible=p.userData.smile.visible=false}
// 담장(가로 x축, 윗면 1.9)
const WTOP=1.86;
function dam(L=8){const g=new THREE.Group();const w=new THREE.Mesh(new THREE.BoxGeometry(L,1.5,0.42),lamb(0xe2d3b4));w.position.y=0.75;g.add(w);const R=rng(17);for(let i=0;i<L*5;i++){const s=ball(0.12+R()*0.08,0.08+R()*0.05,0.04,[0xa89c8c,0xbdb2a0,0x978c80][i%3]);s.position.set((R()-0.5)*(L-0.3),0.12+R()*1.2,(i%2?1:-1)*0.215);g.add(s)}
  const c=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,L+0.1,3),lamb(0x3d4350));c.rotation.set(0,0,Math.PI/2);c.rotation.order='ZXY';c.position.y=1.62;const cg=new THREE.Group();const P=[[-0.46,1.46],[0,1.8],[0.46,1.46]];const sh=new THREE.Shape();sh.moveTo(...P[0]);sh.lineTo(...P[1]);sh.lineTo(...P[2]);sh.closePath();const e=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:L+0.1,bevelEnabled:false}),lamb(0x4a5266));e.rotation.y=Math.PI/2;e.position.x=-(L+0.1)/2;cg.add(e);
  const n=Math.round(L/0.3);for(let i=0;i<=n;i++)for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.58,8),smooth(0x59627a));r.position.set(-L/2+i*L/n,1.65,s*0.24);r.rotation.x=s*0.935+(s>0?0:0);cg.add(r)}const rd=new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.075,L+0.14,10),smooth(0x3a4152));rd.rotation.z=Math.PI/2;rd.position.y=1.82;cg.add(rd);g.add(cg);return g}
function choga(){const g=new THREE.Group();const w=new THREE.Mesh(new THREE.BoxGeometry(5.2,2.1,2.2),lamb(0xcba676));w.position.y=1.35;g.add(w);const m=new THREE.Mesh(new THREE.BoxGeometry(5.4,0.34,3.5),lamb(0x9a6a40));m.position.set(0,0.17,0.65);g.add(m);
  for(const x of[-2.55,-0.85,0.85,2.55]){const c=new THREE.Mesh(new THREE.BoxGeometry(0.17,2.2,0.17),lamb(0x6a4a30));c.position.set(x,1.4,1.13);g.add(c)}const ds=[];for(const x of[-1.7,0,1.7]){const d=doorP(1.15,1.75);d.position.set(x,0.36,1.13);d.userData.m.emissive.set(0xffc870);d.userData.m.emissiveIntensity=0.75;g.add(d);ds.push(d)}
  const r=new THREE.Mesh(new THREE.SphereGeometry(1,28,12,0,Math.PI*2,0,Math.PI/2),lamb(0xc9a24e));r.scale.set(3.5,1.35,2.35);r.position.set(0,2.25,0.1);g.add(r);const e=new THREE.Mesh(new THREE.TorusGeometry(1,0.07,8,40),lamb(0xa8843c));e.rotation.x=Math.PI/2;e.scale.set(3.45,2.3,2.4);e.position.set(0,2.27,0.1);g.add(e);
  for(const x of[-1.6,0,1.6]){const b=new THREE.Mesh(new THREE.TorusGeometry(1,0.018,6,28,Math.PI),lamb(0x8a6a34));b.rotation.y=Math.PI/2;const k=Math.sqrt(1-(x/3.5)**2);b.scale.set(2.37*k,1.37*k,1);b.position.set(x,2.25,0.1);g.add(b)}g.userData={ds};return g}
function moonS(scene,x,y,z,s=1){const m=new THREE.Mesh(new THREE.CircleGeometry(s,44),basic(0xfff3cf));m.material.fog=false;m.position.set(x,y,z);scene.add(m);const g=glowSprite('rgba(255,240,190,1)',s*5);g.material.opacity=0.4;g.position.set(x,y,z+0.1);scene.add(g);return m}
function nightL(scene,k=1){scene.add(new THREE.HemisphereLight(0xc8d0ff,0x7a7090,1.45*k));const d=new THREE.DirectionalLight(0xfff0d8,1.35*k);d.position.set(3,7,8);scene.add(d);const b=new THREE.DirectionalLight(0x9fb4ff,0.9*k);b.position.set(-4,6,-7);scene.add(b)}
function gnd(scene,c=0x7f7a96){const g=new THREE.Mesh(new THREE.PlaneGeometry(160,160),lamb(c));g.rotation.x=-Math.PI/2;scene.add(g);return g}
function boja(m='pink'){const g=new THREE.Group();const M=CL[m];const b=new THREE.Mesh(new THREE.SphereGeometry(1,30,20),M);b.scale.set(0.4,0.34,0.36);g.add(b);const k=new THREE.Mesh(new THREE.SphereGeometry(0.1,16,12),M);k.position.y=0.36;g.add(k);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(1,18,12),M);e.scale.set(0.19,0.06,0.08);e.position.set(s*0.18,0.44,0);e.rotation.z=s*0.55;g.add(e)}return g}
const SSAL=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.fillStyle='#c0392b';x.font=`900 170px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('쌀',w/2,h/2+10)});
function sack(lab=true){const g=new THREE.Group();const b=rbox(0.72,0.95,0.55,0.2,0xe3c98e);b.position.y=0.48;g.add(b);for(const y of[0.2,0.76]){const t=rbox(0.76,0.07,0.59,0.2,0xb08a4a);t.position.y=y;g.add(t)}const k=ball(0.2,0.1,0.16,0xd8bb7c);k.position.y=0.99;g.add(k);if(lab){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.4),new THREE.MeshBasicMaterial({map:SSAL}));m.position.set(0,0.48,0.285);g.add(m)}return g}
function axe(){const g=new THREE.Group();const h=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.04,1.1,12),smooth(0xa86f3c));h.position.y=-0.95;g.add(h);const b=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.2,0.36),lamb(0xb8c4d2));b.position.set(0,-1.42,0.1);g.add(b);const e=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.24,0.07),lamb(0xf0f6ff));e.position.set(0,-1.42,0.3);g.add(e);return g}
function giveAxe(p){const c=axe();c.position.set(0,0.6,0);p.userData.hip.add(c);p.userData.club=c}
function logM(){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.62,12),[lamb(0x9a6a3e),basic(0xf0d29a),basic(0xf0d29a)]);s.rotation.x=Math.PI/2;g.add(s);return g}
function puff(scene,n=4){return steam(scene,n)}
function updPuff(a,t,h,on){a.forEach((s,i)=>{const lt=(t*0.9+i/a.length)%1;s.visible=on;s.position.set(h.x+0.2+lt*0.34*(i%2?1:0.6),h.y+0.04+lt*0.26,h.z+0.24+lt*0.1);s.material.opacity=0.6*Math.sin(lt*Math.PI);const k=0.1+lt*0.22;s.scale.set(k,k,1)})}
// 담에 매달린 자세(얼굴 +z 쪽으로 담 너머를 봄)
function hang(p,k=0,ph=0){const u=p.userData;u.hip.position.y=0.8;u.arms[0].rotation.set(-1.75,0,-0.22);u.arms[1].rotation.set(-1.75,0,0.22);u.legs.forEach((l,i)=>l.rotation.x=0.35*Math.sin(ph+i*Math.PI)*k+0.1);u.hip.rotation.x=0.05;p.position.y=0.62+0.05*Math.sin(ph*0.5)*k}
function goBasket(){const g=goguma();g.scale.setScalar(1.05);return g}
