// ================= 조선시대편 전용 부품 =================
const BLACK=0x1f1d24,GOLD=0xe8c050;
function mouth(p,si,names,t){let k=0;for(const nm of names){const L=TM[si].lines[nm];if(!L)continue;const t0=LEAD+L[0];if(t>=t0&&t<t0+L[1]){const e=TM[si].env[nm]||[];k=e[Math.min(e.length-1,Math.floor((t-t0)*30))]||0}}
  const u=p.userData;if(!u.mo){const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,12),basic(0x6a1f2a));m.position.set(0,0.155,0.235);u.head.add(m);u.mo=m}
  u.mo.visible=k>0.06;u.mo.scale.set(1,0.25+k*1.15,0.4);if(k>0.06){u.smile.visible=false;u.flat.visible=false}}
function eyeSet(p,open=1,dx=0,dy=0){const [a,b]=eyes(p);[a,b].forEach((e,i)=>{e.scale.y=Math.max(0.16,open);e.position.x=(i?1:-1)*0.09+dx;e.position.y=0.25+dy-(open<0.3?0.012:0)})}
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
  const p=addFace(makePerson(r,{shirt:col,pants:k==='reb'||k==='lead'?0x2f3040:0xf0ece0}));const u=p.userData,h=u.head;
  h.children[1].material=smooth(BLACK);h.children[1].scale.setScalar(0.975);h.children[1].rotation.x=-0.85;if(o.skin!=null){h.children[0].material=smooth(o.skin);u.arms.forEach(a=>a.children[1].material=lamb(o.skin))}
  u.arms.forEach(a=>{a.children[0].scale.set(1.35,1,1.35);a.children[1].scale.setScalar(1.15)});
  if(k==='king')crownK(h);else if(k==='off')samo(h);else jeonrip(h,k==='lead');
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(0.27,k==='king'||k==='off'?0.46:0.38,k==='king'||k==='off'?0.74:0.42,14,1),lamb(col));sk.scale.z=0.8;sk.position.y=k==='king'||k==='off'?-0.34:-0.17;u.hip.add(sk);u.skirt=sk;
  const belt=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.08,0.36),lamb(k==='king'?GOLD:k==='off'?0x2a2430:0xb23a3a));belt.position.y=0.1;u.hip.add(belt);
  const col2=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.03,8,24),lamb(0xffffff));col2.rotation.x=Math.PI/2;col2.position.y=0.645;u.hip.add(col2);
  if(k==='king'||k==='off'){const e=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.3),new THREE.MeshBasicMaterial({map:k==='king'?EMB:HB,transparent:true}));e.position.set(0,0.38,0.168);u.hip.add(e)}
  else{for(let j=0;j<3;j++)for(let i=0;i<4;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.1,0.02),lamb(k==='lead'?0xc9a64a:0x7a8098));d.position.set(-0.18+i*0.12,0.24+j*0.13,0.165);u.hip.add(d)}}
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
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#9df2c8;color:#134a36">ISFP × JOSEON</div><div class="title1 out" style="font-size:104px">What if everyone</div><div class="title2 out" style="color:${C_P}">was ISFP</div><div class="title3 out">in Joseon Korea?</div>`);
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
