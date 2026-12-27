// ================= 조선시대편 전용 부품 =================
const BLACK=0x1f1d24,GOLD=0xe8c050;
function mouth(p,si,names,t){let k=0;for(const nm of names){const L=TM[si].lines[nm];if(!L)continue;const t0=LEAD+L[0];if(t>=t0&&t<t0+L[1]){const e=TM[si].env[nm]||[];k=e[Math.min(e.length-1,Math.floor((t-t0)*30))]||0}}
  const u=p.userData;if(!u.mo){const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,12),basic(0x6a1f2a));m.position.set(0,0.155,0.235);u.head.add(m);u.mo=m}
  u.mo.visible=k>0.06;u.mo.scale.set(1,0.25+k*1.15,0.4);if(k>0.06){u.smile.visible=false;u.flat.visible=false}}
function eyeSet(p,open=1,dx=0,dy=0){const [a,b]=eyes(p);[a,b].forEach((e,i)=>{e.scale.y=Math.max(0.16,open);e.position.x=(i?1:-1)*0.09+dx;e.position.y=0.25+dy-(open<0.3?0.012:0)})}
function ball(sx,sy,sz,col){const m=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),smooth(col));m.scale.set(sx,sy,sz);return m}
function samo(h,col=0x8a2f4a){ // noble's velvet beret + feather
  const c=ball(0.35,0.12,0.33,col);c.position.set(0.03,0.47,-0.02);c.rotation.z=-0.16;h.add(c);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(0.262,0.27,0.075,36),smooth(col));b.position.y=0.405;h.add(b);
  const br=ball(0.035,0.035,0.02,GOLD);br.position.set(-0.13,0.42,0.235);h.add(br);
  const f=ball(0.045,0.2,0.02,0xfdf6e4);f.position.set(-0.27,0.6,0.08);f.rotation.z=0.75;h.add(f)}
function crownK(h){ // gold crown
  const g=smooth(GOLD),pts=[];const b=new THREE.Mesh(new THREE.CylinderGeometry(0.285,0.265,0.13,40,1,true),new THREE.MeshLambertMaterial({color:GOLD,side:THREE.DoubleSide}));b.position.y=0.45;h.add(b);
  const v=ball(0.25,0.13,0.25,0xa8242f);v.position.y=0.49;h.add(v);
  const rm=new THREE.Mesh(new THREE.TorusGeometry(0.268,0.022,8,40),g);rm.rotation.x=Math.PI/2;rm.position.y=0.39;h.add(rm);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const s=new THREE.Mesh(new THREE.ConeGeometry(0.075,0.17,4),g);s.position.set(Math.sin(a)*0.28,0.58,Math.cos(a)*0.28);s.scale.z=0.5;s.rotation.y=a;h.add(s);
    const k=new THREE.Mesh(new THREE.SphereGeometry(0.032,12,10),g);k.position.set(Math.sin(a)*0.28,0.675,Math.cos(a)*0.28);h.add(k)}
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const j=ball(0.032,0.032,0.018,i%2?0x3f8fd8:0xe2382f);j.position.set(Math.sin(a)*0.278,0.45,Math.cos(a)*0.278);j.rotation.y=a;h.add(j)}}
function jeonrip(h,lead){ // knight's helmet + plume
  const m=smooth(lead?0xb9c4d4:0x929cad);const c=new THREE.Mesh(new THREE.SphereGeometry(0.292,40,20,0,Math.PI*2,0,Math.PI*0.5),m);c.position.y=0.31;c.scale.y=1.05;h.add(c);
  const bd=new THREE.Mesh(new THREE.TorusGeometry(0.29,0.024,8,40),smooth(lead?GOLD:0x6c7688));bd.rotation.x=Math.PI/2;bd.position.y=0.36;h.add(bd);
  const ns=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.12,0.03),m);ns.position.set(0,0.3,0.275);h.add(ns);
  for(const s of[-1,1]){const k=ball(0.03,0.15,0.13,lead?0xb9c4d4:0x929cad);k.position.set(s*0.268,0.21,-0.02);h.add(k)}
  const P=lead?5:3;for(let i=0;i<P;i++){const f=ball(0.05,lead?0.17:0.1,0.09,i%2?0xe8504a:0xc8281e);f.position.set(0,(lead?0.72:0.66)-i*0.02,0.06-i*0.1);f.rotation.x=-0.35-i*0.28;h.add(f)}}
const EMB=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#e8c050';x.beginPath();x.arc(64,64,60,0,7);x.fill();x.strokeStyle='#8f1f2a';x.lineWidth=6;x.beginPath();x.arc(64,64,50,0,7);x.stroke();x.fillStyle='#8f1f2a';x.beginPath();x.moveTo(34,86);x.lineTo(30,46);x.lineTo(48,62);x.lineTo(64,36);x.lineTo(80,62);x.lineTo(98,46);x.lineTo(94,86);x.closePath();x.fill();for(const [a,b] of[[30,42],[64,32],[98,42]]){x.beginPath();x.arc(a,b,6,0,7);x.fill()}});
const HB=canvasTex(128,128,(x,w,h)=>{x.lineWidth=11;x.strokeStyle='#e8c050';x.beginPath();x.moveTo(10,4);x.quadraticCurveTo(64,110,118,4);x.stroke();x.fillStyle='#e8c050';x.beginPath();x.arc(64,76,26,0,7);x.fill();x.fillStyle='#c8372f';x.beginPath();x.arc(64,76,13,0,7);x.fill()});
const TAB=canvasTex(160,200,(x,w,h)=>{x.fillStyle='#a8242f';x.fillRect(0,0,w,h);x.fillStyle='#f0e6cc';x.fillRect(0,0,w/2,h/2);x.fillRect(w/2,h/2,w/2,h/2);x.strokeStyle='#e8c050';x.lineWidth=10;x.strokeRect(0,0,w,h)});
const HAIRS=[0x6b3f22,0x8a5a2c,0x3a2620,0xc08a3e,0x5a3420];
const ROBE=[0x3f67a8,0x3f8a72,0x7a4a9a,0x9a4a6a,0xb8743a];
function person(r,o={}){ // o.kind: king/off/reb/lead
  const k=o.kind,col=o.col??(k==='king'?0xc8372f:k==='off'?pick(r,ROBE):k==='lead'?0x9aa6b8:0x7c8698);
  const p=addFace(makePerson(r,{shirt:col,pants:k==='reb'||k==='lead'?0x2f3040:0xf0ece0}));const u=p.userData,h=u.head;
  h.children[1].material=smooth(k==='king'?0x8a5a2c:pick(r,HAIRS));h.children[1].scale.setScalar(0.975);h.children[1].rotation.x=-0.85;if(o.skin!=null){h.children[0].material=smooth(o.skin);u.arms.forEach(a=>a.children[1].material=lamb(o.skin))}
  u.arms.forEach(a=>{a.children[0].scale.set(1.35,1,1.35);a.children[1].scale.setScalar(1.15)});
  if(k==='king')crownK(h);else if(k==='off')samo(h,new THREE.Color(col).multiplyScalar(0.62).getHex());else jeonrip(h,k==='lead');
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(0.27,k==='king'||k==='off'?0.46:0.38,k==='king'||k==='off'?0.74:0.42,14,1),lamb(col));sk.scale.z=0.8;sk.position.y=k==='king'||k==='off'?-0.34:-0.17;u.hip.add(sk);u.skirt=sk;
  const belt=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.08,0.36),lamb(k==='king'?GOLD:0x5a3a24));belt.position.y=0.1;u.hip.add(belt);
  const col2=new THREE.Mesh(new THREE.TorusGeometry(k==='king'?0.2:0.15,k==='king'?0.085:0.035,10,28),smooth(k==='reb'||k==='lead'?0x5f697a:0xfdf8ec));col2.rotation.x=Math.PI/2;col2.position.y=k==='king'?0.61:0.645;u.hip.add(col2);if(k==='king')for(let i=0;i<10;i++){const a=i*0.628+0.3,d=ball(0.014,0.03,0.014,0x2a2226);d.position.set(Math.sin(a)*0.265,0.655,Math.cos(a)*0.265);u.hip.add(d)}
  if(k==='king'||k==='off'){const e=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.3),new THREE.MeshBasicMaterial({map:k==='king'?EMB:HB,transparent:true}));e.position.set(0,0.38,0.168);u.hip.add(e)}
  else{const d=new THREE.Mesh(new THREE.PlaneGeometry(0.36,0.44),new THREE.MeshLambertMaterial({map:TAB}));d.position.set(0,0.37,0.168);u.hip.add(d);for(const s of[-1,1]){const e=ball(0.13,0.085,0.15,0xb9c4d4);e.position.set(s*0.32,0.61,0);u.hip.add(e)}}
  if(k==='lead'){for(const s of[-1,1]){const ep=ball(0.16,0.05,0.18,GOLD);ep.position.set(s*0.33,0.665,0);u.hip.add(ep)}
    const bd=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.17,12),smooth(0x5a3420));bd.rotation.x=Math.PI;bd.position.set(0,0.0,0.2);h.add(bd);
    for(const s of[-1,1]){const m=ball(0.06,0.018,0.014,0x5a3420);m.position.set(s*0.055,0.2,0.247);m.rotation.z=-s*0.35;h.add(m)}}
  u.br=[];for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.02,0.015),basic(0x1a1a1a));b.position.set(s*0.095,0.32,0.232);h.add(b);u.br.push(b)}
  if(k==='off'||k==='king'){const m=h.children[1].material;const bk=ball(0.275,0.25,0.2,0);bk.material=m;bk.position.set(0,0.27,-0.1);h.add(bk);for(const s of[-1,1]){const sd=ball(0.05,0.15,0.13,0);sd.material=m;sd.position.set(s*0.255,0.28,0.04);h.add(sd)}}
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
  const pil=rbox(1.02,0.24,0.56,0.14,0xfdfaf2);pil.position.set(0,0.22,-0.84);g.add(pil);const hb=rbox(1.5,0.62,0.12,0.05,o.kind==='king'?GOLD:0x7a4a2c);hb.position.set(0,0.3,-1.24);g.add(hb);
  for(const s of[-1,1]){const e=ball(0.09,0.09,0.09,o.kind==='king'?0xf6d870:0x5a3420);e.position.set(s*0.7,0.64,-1.24);g.add(e)}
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
function sword(){const g=new THREE.Group();const s=new THREE.Shape();s.moveTo(0,-0.05);s.lineTo(1.05,-0.04);s.lineTo(1.22,0);s.lineTo(1.05,0.04);s.lineTo(0,0.05);
  const geo=new THREE.ShapeGeometry(s);const P=geo.attributes.position,U=geo.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,P.getX(i)/1.2,(P.getY(i)+0.05)/0.1);
  const b=new THREE.Mesh(geo,STEEL);b.rotation.y=-Math.PI/2;b.position.z=0.12;g.add(b);
  const gd=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.36,0.05),smooth(GOLD));gd.position.z=0.11;g.add(gd);
  const h=new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.032,0.26,10),lamb(0x5a3420));h.rotation.x=Math.PI/2;h.position.z=-0.03;g.add(h);const pm=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,10),smooth(GOLD));pm.position.z=-0.18;g.add(pm);return g}
function holdSword(p,side=1){const s=sword();const a=p.userData.arms[side];s.position.set(0,-0.62,0.03);a.add(s);p.userData.sw=s;return s}
function torch(scene,x,y,z,L=true,s=1){const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.05,1.1,8),lamb(0x5a3a24));st.position.y=-0.55;g.add(st);
  const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.08,0.18,10),lamb(0x3a2a22));g.add(cup);
  const f1=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.42,10),basic(0xff9a3a));f1.position.y=0.28;g.add(f1);const f2=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.27,10),basic(0xffe9a0));f2.position.y=0.23;f2.position.z=0.05;g.add(f2);
  const gl=glowSprite('rgba(255,170,80,1)',2.2);gl.position.y=0.25;gl.material.opacity=0.6;g.add(gl);let l=null;if(L){l=new THREE.PointLight(0xffa552,7,9,1.4);l.position.y=0.35;g.add(l)}
  g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);g.userData={f1,f2,gl,l,ph:x*3+z};return g}
function flick(q,t){const u=q.userData,k=Math.sin(t*13+u.ph)*0.5+Math.sin(t*21+u.ph*2)*0.5;u.f1.scale.set(1+k*0.08,1+k*0.16,1);u.f2.scale.y=1-k*0.14;u.gl.material.opacity=0.55+k*0.09;if(u.l)u.l.intensity=7+k*1.0}
// ---------- 건물 ----------
function stoneTex(a,b,c){return canvasTex(512,512,(x,w,h)=>{const R=rng(31);x.fillStyle=c;x.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){x.fillStyle=R()<0.5?a:b;rr(x,i*128+(j%2)*64+4,j*64+4,120,56,9);x.fill()}})}
const STONE=stoneTex('#a39a90','#aea598','#877f78'),FLAG=stoneTex('#8f8a88','#999390','#75706f');
function stoneMat(w,h,T=STONE){const t=T.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/5,h/5);return new THREE.MeshLambertMaterial({map:t})}
const GLASS=canvasTex(1024,640,(x,w,h)=>{x.clearRect(0,0,w,h);const C=['#e2483a','#3f7fd0','#f2c04a','#4aa86a','#8b5fc0','#f08a4a','#5ab8d8'];const R=rng(12);
  [[190,250,110,330],[512,300,160,300],[834,250,110,330]].forEach(([cx,top,hw,y0],k)=>{const T0=k===1?40:110,B=h-30;const path=()=>{x.beginPath();x.moveTo(cx-hw,B);x.lineTo(cx-hw,T0+hw*1.2);x.quadraticCurveTo(cx-hw,T0+hw*0.35,cx,T0);x.quadraticCurveTo(cx+hw,T0+hw*0.35,cx+hw,T0+hw*1.2);x.lineTo(cx+hw,B);x.closePath()};
    x.save();path();x.clip();const s=hw/2.5;for(let yy=T0-20,j=0;yy<B;yy+=s,j++)for(let i=0;i<6;i++){x.fillStyle=C[Math.floor(R()*C.length)];x.beginPath();const X=cx-hw+i*s;if((i+j)%2){x.moveTo(X,yy);x.lineTo(X+s,yy);x.lineTo(X,yy+s)}else{x.moveTo(X,yy);x.lineTo(X+s,yy);x.lineTo(X+s,yy+s);x.lineTo(X,yy+s)}x.fill()}
    x.strokeStyle='#3a3238';x.lineWidth=5;for(let yy=T0-20;yy<B;yy+=s){x.beginPath();x.moveTo(cx-hw,yy);x.lineTo(cx+hw,yy);x.stroke()}for(let i=0;i<6;i++){x.beginPath();x.moveTo(cx-hw+i*s,0);x.lineTo(cx-hw+i*s,h);x.stroke()}
    const cy=T0+hw*1.25,rr0=hw*0.62;x.fillStyle='#fff3cf';x.beginPath();x.arc(cx,cy,rr0,0,7);x.fill();x.stroke();x.fillStyle=k===1?'#c8281e':'#3f7fd0';for(let i=0;i<6;i++){x.beginPath();x.ellipse(cx+Math.cos(i*1.047)*rr0*0.55,cy+Math.sin(i*1.047)*rr0*0.55,rr0*0.34,rr0*0.17,i*1.047,0,7);x.fill()}x.fillStyle='#f2c04a';x.beginPath();x.arc(cx,cy,rr0*0.22,0,7);x.fill();x.restore();
    path();x.strokeStyle='#d9d0c0';x.lineWidth=20;x.stroke();path();x.strokeStyle='#6a625c';x.lineWidth=5;x.stroke()})});
const BAN=canvasTex(200,420,(x,w,h)=>{x.clearRect(0,0,w,h);const p=()=>{x.beginPath();x.moveTo(6,0);x.lineTo(w-6,0);x.lineTo(w-6,h-70);x.lineTo(w/2,h-6);x.lineTo(6,h-70);x.closePath()};p();x.fillStyle='#a8242f';x.fill();p();x.strokeStyle='#e8c050';x.lineWidth=12;x.stroke();x.fillStyle='#e8c050';x.beginPath();x.moveTo(52,210);x.lineTo(44,130);x.lineTo(76,164);x.lineTo(100,112);x.lineTo(124,164);x.lineTo(156,130);x.lineTo(148,210);x.closePath();x.fill();for(const [a,b] of[[44,124],[100,104],[156,124]]){x.beginPath();x.arc(a,b,10,0,7);x.fill()}});
function banner(scene,x,y,z,ry=0,s=1){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.1*s,2.3*s),new THREE.MeshLambertMaterial({map:BAN,transparent:true,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);return m}
function tower(scene,x,y,z,r=1.4,h=6,cone=0x9a3f34){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.06,h,28),stoneMat(r*6,h));b.position.y=h/2;g.add(b);const l=new THREE.Mesh(new THREE.CylinderGeometry(r*1.16,r*1.0,0.45,28),lamb(0xb9b0a4));l.position.y=h;g.add(l);const c=new THREE.Mesh(new THREE.ConeGeometry(r*1.3,r*2.1,28),smooth(cone));c.position.y=h+0.2+r*1.05;g.add(c);
  const w=new THREE.Mesh(new THREE.PlaneGeometry(r*0.36,r*0.75),basic(0xffd890));w.position.set(0,h*0.72,r*1.05);g.add(w);const p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.9,6),lamb(0x5a3a24));p.position.y=h+r*2.3+0.4;g.add(p);const f=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.38),new THREE.MeshBasicMaterial({color:0xe2483a,side:THREE.DoubleSide}));f.position.set(0.36,h+r*2.3+0.62,0);g.add(f);g.position.set(x,y,z);scene.add(g);return g}
function battle(scene,x,y,z,w,d=0.6){const n=Math.round(w/1.0);for(let i=0;i<n;i+=1){if(i%2)continue;const m=new THREE.Mesh(new THREE.BoxGeometry(w/n*1.05,0.6,d),lamb(0xb0a79b));m.position.set(x-w/2+(i+0.5)*w/n,y,z);scene.add(m)}}
function planks(c1,c2){return canvasTex(512,512,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?c1:c2;x.fillRect(0,i*64,w,64);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,i*64,w,3);x.fillRect((i*197)%512,i*64,3,64)}})}
function floorP(scene,w,d,c1,c2,rx,ry){const T=planks(c1,c2);T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set(rx,ry);const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:T}));f.rotation.x=-Math.PI/2;scene.add(f);return f}

function beam(scene,x,y,z,len,ry=0,h=0.5){const b=new THREE.Mesh(new THREE.BoxGeometry(len,h*0.8,h),lamb(0x6a4630));b.position.set(x,y,z);b.rotation.y=ry;scene.add(b);const g=new THREE.Mesh(new THREE.BoxGeometry(len,0.07,h+0.04),lamb(0xc99a4a));g.position.set(x,y-h*0.3,z);g.rotation.y=ry;scene.add(g)}
function hall(scene,o={}){const hw=o.hw||3.6;{const f=new THREE.Mesh(new THREE.PlaneGeometry(hw*2+6,40),stoneMat(hw*2+6,40,FLAG));f.rotation.x=-Math.PI/2;scene.add(f)}
  const cp=new THREE.Mesh(new THREE.PlaneGeometry(1.5,30),lamb(0xa8242f));cp.rotation.x=-Math.PI/2;cp.position.set(0,0.012,11.6);if(hw<5)scene.add(cp);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.PlaneGeometry(0.09,30),lamb(GOLD));e.rotation.x=-Math.PI/2;e.position.set(s*0.68,0.02,11.6);if(hw<5)scene.add(e)}
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(hw*2+8,12),stoneMat(hw*2+8,12));bw.position.set(0,6,-7);scene.add(bw);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(6.0,3.75),new THREE.MeshBasicMaterial({map:GLASS,transparent:true}));sc.position.set(0,3.5,-6.9);scene.add(sc);
  if(hw>5)for(const s of[-1,1]){banner(scene,s*4.6,3.6,-6.85,0,1.2);banner(scene,s*6.4,3.6,-6.85,0,1.2)}
  for(const s of[-1,1]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(40,12),stoneMat(40,12));sw.rotation.y=-s*Math.PI/2;sw.position.set(s*(hw+1.6),6,6);scene.add(sw);
    for(let z=-5.6;z<13;z+=3.6){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.29,7,20),lamb(0xc2b9ac));c.position.set(s*hw,3.5,z);scene.add(c);for(const [y,q] of[[0.16,0.44],[5.8,0.42]]){const st=new THREE.Mesh(new THREE.CylinderGeometry(q,q*1.05,0.3,20),lamb(0xd0c8ba));st.position.set(s*hw,y,z);scene.add(st)}
      banner(scene,s*(hw+1.5),3.6,z+1.8,-s*Math.PI/2)}
    beam(scene,s*hw,6.2,4,24,Math.PI/2)}
  beam(scene,0,6.2,-6.3,hw*2);beam(scene,0,6.6,-2.2,hw*2+1);
  for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(5.6-i*0.7,0.24,3.4-i*0.6),lamb([0xa39a90,0xb0a79b,0xa8242f][i]));s.position.set(0,0.12+i*0.24,-5.1-i*0.1);scene.add(s)}
  const T=new THREE.Group();const red=smooth(0xa8242f),gd=smooth(GOLD);const seat=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.5,0.9),gd);seat.position.y=0.25;T.add(seat);const cu=rbox(1.35,0.16,0.8,0.08,0xa8242f);cu.position.y=0.56;T.add(cu);
  const S1=new THREE.Shape();S1.moveTo(-0.78,0);S1.lineTo(-0.78,1.5);S1.quadraticCurveTo(-0.6,2.0,0,2.45);S1.quadraticCurveTo(0.6,2.0,0.78,1.5);S1.lineTo(0.78,0);const bk=new THREE.Mesh(new THREE.ExtrudeGeometry(S1,{depth:0.1,bevelEnabled:false}),gd);bk.position.set(0,0.35,-0.5);T.add(bk);const bg=new THREE.Mesh(new THREE.ExtrudeGeometry(S1,{depth:0.05,bevelEnabled:false}),red);bg.scale.set(0.82,0.86,1);bg.position.set(0,0.45,-0.4);T.add(bg);
  for(const s of[-1,1]){const ar=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.42,0.85),gd);ar.position.set(s*0.72,0.75,0);T.add(ar);const kb=new THREE.Mesh(new THREE.SphereGeometry(0.12,16,12),gd);kb.position.set(s*0.72,1.0,0.42);T.add(kb);const kb2=kb.clone();kb2.position.set(s*0.78,1.98,-0.45);T.add(kb2)}
  const tk=new THREE.Mesh(new THREE.SphereGeometry(0.13,16,12),gd);tk.position.set(0,2.88,-0.45);T.add(tk);
  T.position.set(0,0.72,-5.6);scene.add(T)}
const DOOR_T=canvasTex(256,512,(x,w,h)=>{for(let i=0;i<5;i++){x.fillStyle=i%2?'#8a5a34':'#7c4f2c';x.fillRect(i*w/5,0,w/5,h);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(i*w/5-2,0,4,h)}x.fillStyle='#3a3a44';for(const y of[70,240,410]){x.fillRect(0,y,w,34);x.fillStyle='#8a8f9c';for(let i=0;i<6;i++){x.beginPath();x.arc(24+i*42,y+17,7,0,7);x.fill()}x.fillStyle='#3a3a44'}x.strokeStyle='#4a2e1a';x.lineWidth=16;x.strokeRect(0,0,w,h)});
function doorP(w=1.25,h=2.9){const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({map:DOOR_T,emissive:0xffffff,emissiveMap:DOOR_T,emissiveIntensity:0.12});const s=lamb(0x7a4a2c);const d=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.07),[s,s,s,s,m,m]);d.position.y=h/2;g.add(d);g.userData.m=m;return g}
const BYEONG=['#a8242f','#2f5f8a','#3f7a5a','#8a5a9a'].map((c,i)=>canvasTex(200,400,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.strokeStyle='#e8c050';x.lineWidth=16;x.strokeRect(8,8,w-16,h-16);x.fillStyle='#e8c050';for(let k=0;k<3;k++){x.save();x.translate(100,90+k*110);x.rotate(Math.PI/4);x.fillRect(-24,-24,48,48);x.restore()}}));
function bedroom(scene,o={}){const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(o.floor??0xd8b066));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const W=stoneMat(5,9),wd=lamb(0x7a4a2c);const z=-3;
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(4,9),W);w.position.set(s*4.55,4.5,z);scene.add(w);const c=new THREE.Mesh(new THREE.BoxGeometry(0.22,5,0.22),wd);c.position.set(s*2.62,2.5,z);scene.add(c);
    const sw=new THREE.Mesh(new THREE.PlaneGeometry(14,9),W);sw.rotation.y=-s*Math.PI/2;sw.position.set(s*3.7,4.5,2);scene.add(sw)}
  const top=new THREE.Mesh(new THREE.PlaneGeometry(5.4,6),stoneMat(5.4,6));top.position.set(0,6.0,z);scene.add(top);const bm=new THREE.Mesh(new THREE.BoxGeometry(8,0.22,0.24),wd);bm.position.set(0,3.05,z);scene.add(bm);
  const ds=[];for(let i=0;i<4;i++){let d;if(i===1||i===2)d=doorP(1.27,2.94);else{d=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(1.34,2.95,0.16),stoneMat(1.34,2.95));m.position.y=1.47;d.add(m);banner(d,0,1.75,0.1,0,0.75)}d.position.set(-1.92+i*1.28,0,z);scene.add(d);ds.push(d)}
  for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.8,1.7,0.04),[wd,wd,wd,wd,new THREE.MeshLambertMaterial({map:BYEONG[i]}),wd]);b.position.set(-3.0+0.0*i,0.85,-1.9+i*0.72);b.rotation.y=Math.PI/2+(i%2?0.35:-0.35);scene.add(b)}
  const tb=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.08,0.5),wd);tb.position.set(2.5,0.42,-1.6);scene.add(tb);for(const [a,b] of[[-0.38,-0.18],[0.38,-0.18],[-0.38,0.18],[0.38,0.18]]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.4,0.07),wd);l.position.set(2.5+a,0.2,-1.6+b);scene.add(l)}
  const cd=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.3,12),smooth(0xfff4dc));cd.position.set(2.5,0.61,-1.6);scene.add(cd);const fm=new THREE.Mesh(new THREE.ConeGeometry(0.04,0.13,10),basic(0xffc860));fm.position.set(2.5,0.83,-1.6);scene.add(fm);
  const gl=glowSprite('rgba(255,200,110,1)',1.8);gl.position.set(2.5,0.85,-1.55);gl.material.opacity=0.55;scene.add(gl);if(o.candle!==false){const L=new THREE.PointLight(0xffc070,5,8,1.3);L.position.set(2.2,1.3,-1.2);scene.add(L)}
  return ds}
function roof(scene,x,y,z,w,d){const g=new THREE.Group();const T=canvasTex(512,256,(c,W2,H2)=>{c.fillStyle='#8f3f32';c.fillRect(0,0,W2,H2);for(let j=0;j<5;j++)for(let i=-1;i<13;i++){c.fillStyle=['#b85a46','#a84f3d','#c26650'][(i*2+j+3)%3];c.beginPath();c.arc(i*42+(j%2)*21+21,j*52+22,20,0,Math.PI);c.lineTo(i*42+(j%2)*21+1,j*52-6);c.lineTo(i*42+(j%2)*21+41,j*52-6);c.fill()}});T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set(w/5,d/4);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:T,side:THREE.DoubleSide}));m.rotation.x=-0.85;g.add(m);
  const rg=new THREE.Mesh(new THREE.BoxGeometry(w*1.0,0.24,0.35),lamb(0x7a3428));rg.position.set(0,d*0.375+0.1,-d*0.33);g.add(rg);g.position.set(x,y,z);scene.add(g);return g}
// ---------- 음식 ----------
function soban(){const g=new THREE.Group();const w=smooth(0x8a4a2a);const t=new THREE.Mesh(new THREE.CylinderGeometry(0.58,0.55,0.07,40),w);t.position.y=0.32;g.add(t);const rm=new THREE.Mesh(new THREE.TorusGeometry(0.56,0.028,8,40),smooth(0xc99a5a));rm.rotation.x=Math.PI/2;rm.rotation.z=Math.PI/8;rm.position.y=0.37;g.add(rm);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.32,0.08),w);l.position.set(Math.cos(a)*0.36,0.15,Math.sin(a)*0.36);g.add(l)}return g}
function bowl(c=0xf4f6f4,r=0.32){const pts=[[0.12,0],[0.16,0.02],[0.26,0.1],[r,0.24],[r-0.02,0.24],[0.24,0.12],[0,0.08]].map(a=>new THREE.Vector2(...a));const m=new THREE.Mesh(new THREE.LatheGeometry(pts,36),new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));return m}
function disc(r,c,y=0.2){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.02,36),smooth(c));m.position.y=y;return m}
function bits(g,r,n,rad,y,cols,f){for(let i=0;i<n;i++){const a=r()*6.28,d=Math.sqrt(r())*rad;const m=f(cols[i%cols.length]);m.position.set(Math.cos(a)*d,y+r()*0.03,Math.sin(a)*d);m.rotation.set(r(),r()*3,r());g.add(m)}}
const cub=(x,y,z)=>c=>new THREE.Mesh(new THREE.BoxGeometry(x,y,z),lamb(c));
const plateD=(g,c=0xc9ced8)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.46,0.4,0.05,36),smooth(c));p.position.y=0.03;g.add(p)};
const DISH={
 'Stew':(g,r)=>{g.add(bowl(0x7a4e30,0.36));g.add(disc(0.3,0x9a4f2a));bits(g,r,9,0.2,0.22,[0x7a3e24,0x8a4a2c],cub(0.13,0.05,0.1));bits(g,r,7,0.22,0.235,[0xf28a3a,0xf2d9a0],c=>ball(0.05,0.03,0.05,c));bits(g,r,8,0.24,0.25,[0x5fae5a],cub(0.04,0.01,0.04))},
 'Roast chicken':(g,r)=>{plateD(g);const b=ball(0.25,0.18,0.28,0xc97a34);b.position.y=0.2;g.add(b);for(const s of[-1,1]){const l=ball(0.075,0.07,0.17,0xb86a2a);l.position.set(s*0.2,0.22,0.16);l.rotation.y=s*0.35;g.add(l);const k=ball(0.035,0.035,0.05,0xfff4e0);k.position.set(s*0.27,0.23,0.34);g.add(k)}bits(g,r,9,0.38,0.08,[0x5fae5a,0xf2c04a],c=>ball(0.05,0.03,0.05,c))},
 'Meat pie':(g,r)=>{plateD(g);const m=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.3,0.16,30),smooth(0xc98a42));m.position.y=0.13;g.add(m);const t=ball(0.34,0.07,0.34,0xe8b060);t.position.y=0.21;g.add(t);for(let i=0;i<18;i++){const a=i*0.349;const c=ball(0.055,0.035,0.055,0xd89a4a);c.position.set(Math.cos(a)*0.35,0.215,Math.sin(a)*0.35);g.add(c)}for(let i=0;i<4;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.16),lamb(0x7a3e1c));const a=i*Math.PI/2+0.78;l.position.set(Math.sin(a)*0.14,0.276,Math.cos(a)*0.14);l.rotation.y=a;g.add(l)}},
 'Grilled fish':(g,r)=>{plateD(g);const m=ball(0.3,0.07,0.12,0xc98a4a);m.position.y=0.1;g.add(m);const t=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.14,3),smooth(0xa86c34));t.rotation.z=Math.PI/2;t.position.set(0.34,0.1,0);g.add(t);for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.01,0.17),lamb(0x6a3a1c));l.position.set(-0.1+i*0.1,0.168,0);g.add(l)}},
 'Cheese':(g,r)=>{plateD(g,0x9a6a3a);const m=new THREE.Mesh(new THREE.CylinderGeometry(0.33,0.33,0.2,36,1,false,0.6,5.2),new THREE.MeshLambertMaterial({color:0xf5c542,side:THREE.DoubleSide}));m.position.y=0.15;g.add(m);bits(g,r,7,0.24,0.248,[0xd99e24],c=>ball(0.04,0.012,0.04,c))},
 'Fresh bread':(g,r)=>{plateD(g,0x9a6a3a);for(const [x,z,a] of[[-0.12,-0.12,0.3],[0.1,0.03,0.2],[-0.08,0.2,0.4]]){const m=ball(0.27,0.1,0.095,0xd08a42);m.position.set(x,0.14,z);m.rotation.y=a;g.add(m);for(let i=0;i<3;i++){const l=ball(0.018,0.012,0.06,0xf6dca8);l.position.set(x+(i-1)*0.11*Math.cos(a),0.237,z-(i-1)*0.11*Math.sin(a));l.rotation.y=a+0.5;g.add(l)}}},
 'Sausages':(g,r)=>{plateD(g);for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.CapsuleGeometry(0.055,0.38,8,14),smooth(i%2?0xb8502f:0xa8442a));m.rotation.x=Math.PI/2;m.rotation.z=0.15;m.position.set((i-2)*0.13,0.11,0);g.add(m)}},
 'Pumpkin soup':(g,r)=>{g.add(bowl());g.add(disc(0.29,0xf5a83a,0.21));bits(g,r,5,0.15,0.23,[0xffffff],c=>ball(0.035,0.03,0.035,c))},
 'Ham':(g,r)=>{plateD(g);const m=ball(0.3,0.17,0.22,0xe07a6a);m.position.set(-0.05,0.18,0);g.add(m);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.26,12),smooth(0xfff4e0));b.rotation.z=Math.PI/2;b.position.set(0.34,0.18,0);g.add(b);for(const s of[-1,1]){const k=ball(0.05,0.05,0.045,0xfff4e0);k.position.set(0.47,0.18,s*0.035);g.add(k)}for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.TorusGeometry(0.17,0.012,6,24,Math.PI),lamb(0xb84a3a));l.rotation.y=Math.PI/2;l.position.set(-0.2+i*0.12,0.18,0);l.scale.set(1.2,1,1);g.add(l)}},
 'Salad':(g,r)=>{g.add(bowl(0x9a6a3a,0.38));bits(g,r,26,0.25,0.22,[0x5fae5a,0x86c86a,0x4a9a4a],c=>ball(0.09,0.025,0.06,c));bits(g,r,6,0.22,0.27,[0xe2382f],c=>ball(0.045,0.045,0.045,c))},
 'Grapes':(g,r)=>{plateD(g);for(let j=0;j<4;j++)for(let i=0;i<=4-j;i++)for(let k=0;k<2;k++){const m=ball(0.075,0.075,0.075,(i+j+k)%2?0x7a4aa8:0x8f5cc0);m.position.set((i-(4-j)/2)*0.13,0.1+k*0.1,(j-1.5)*0.13);g.add(m)}const l=ball(0.1,0.02,0.08,0x5fae5a);l.position.set(0.05,0.2,-0.32);g.add(l)},
 'Honey cake':(g,r)=>{plateD(g);const m=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.2,36),smooth(0xd89a42));m.position.y=0.15;g.add(m);g.add(disc(0.31,0xffc84a,0.26));for(let i=0;i<9;i++){const a=i*0.7,d=ball(0.04,0.06+0.03*(i%3),0.03,0xffc84a);d.position.set(Math.cos(a)*0.295,0.2,Math.sin(a)*0.295);g.add(d)}const c=ball(0.05,0.05,0.05,0xe2382f);c.position.y=0.3;g.add(c)},
};
function meal(name,r){const g=soban();const d=new THREE.Group();DISH[name](d,r);d.position.y=0.36;d.scale.setScalar(1.12);g.add(d);g.userData.d=d;return g}
function steam(scene,n=5){const a=[];for(let i=0;i<n;i++){const s=glowSprite('rgba(255,255,255,1)',0.4);s.material.blending=THREE.NormalBlending;scene.add(s);a.push(s)}return a}
function updSteam(a,t,x,y,z,on){a.forEach((s,i)=>{const lt=(t*0.7+i/a.length)%1;s.visible=on;s.position.set(x+Math.sin(t*2+i*2)*0.08+(i%3-1)*0.1,y+lt*0.7,z-lt*0.1);s.material.opacity=0.45*Math.sin(lt*Math.PI);const k=0.25+lt*0.35;s.scale.set(k,k,1)})}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#9df2c8;color:#134a36">ISFP × MIDDLE AGES</div><div class="title1 out" style="font-size:104px">What if everyone</div><div class="title2 out" style="color:${C_P}">was ISFP</div><div class="title3 out">in the Middle Ages?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
{const st=document.createElement('style');st.textContent=`
.clock.sm{font-size:50px}
.memo{position:absolute;left:640px;top:70px;width:380px;height:380px;border-radius:50%;border:14px solid #fff;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.4)}
.memo img{width:100%;height:100%;object-fit:cover}
.dot{position:absolute;background:#fff;border-radius:50%;box-shadow:0 6px 16px rgba(0,0,0,.3)}
.dish{position:absolute;left:50%;top:700px;transform:translateX(-50%);background:#fff;color:#3a2a22;font-weight:900;font-size:72px;padding:8px 44px;border-radius:26px;white-space:nowrap;box-shadow:0 10px 26px rgba(0,0,0,.28)}
.nope{position:absolute;color:#ff3b3b;font-weight:900;font-size:300px;line-height:1;left:0;right:0;text-align:center;top:920px;-webkit-text-stroke:14px #fff;paint-order:stroke fill}
.blk{position:absolute;inset:0;background:#000;pointer-events:none}
.cover .tag{top:170px}.cover .title1{top:240px}.cover .title2{top:380px;font-size:200px}.cover .title3{top:610px;font-size:112px}.title3{word-spacing:10px;font-size:100px!important}.tag{white-space:nowrap}
`;document.head.appendChild(st)}
