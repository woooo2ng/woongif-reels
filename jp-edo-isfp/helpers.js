// ================= 조선시대편 전용 부품 =================
const BLACK=0x1f1d24,GOLD=0xe8c050;
function mouth(p,si,names,t){let k=0;for(const nm of names){const L=TM[si].lines[nm];if(!L)continue;const t0=LEAD+L[0];if(t>=t0&&t<t0+L[1]){const e=TM[si].env[nm]||[];k=e[Math.min(e.length-1,Math.floor((t-t0)*30))]||0}}
  const u=p.userData;if(!u.mo){const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,12),basic(0x6a1f2a));m.position.set(0,0.155,0.235);u.head.add(m);u.mo=m}
  u.mo.visible=k>0.06;u.mo.scale.set(1,0.25+k*1.15,0.4);if(k>0.06){u.smile.visible=false;u.flat.visible=false}}
function eyeSet(p,open=1,dx=0,dy=0){const [a,b]=eyes(p);[a,b].forEach((e,i)=>{e.scale.y=Math.max(0.16,open);e.position.x=(i?1:-1)*0.09+dx;e.position.y=0.25+dy-(open<0.3?0.012:0)})}
function ball(sx,sy,sz,col){const m=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),smooth(col));m.scale.set(sx,sy,sz);return m}
function brow(p,k){p.userData.br.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=s*k*0.5;b.position.y=0.322-Math.abs(k)*0.006*(k>0?1:0)+(k<0?0.012:0)})} // k>0 화남, k<0 걱정
function kneel(p,b=0){const u=p.userData;u.hip.position.y=0.3;u.hip.position.z=0;u.hip.rotation.x=0.1+1.05*b;u.legs.forEach(l=>l.rotation.x=1.45-1.05*b);u.arms.forEach((a,i)=>{a.rotation.x=-0.75-1.35*b;a.rotation.z=(i?-1:1)*0.22});u.head.rotation.x=-0.1+0.2*b;u.skirt.scale.y=0.6;u.skirt.position.y=-0.16}
// ---------- 소품 ----------
function rbox(w,h,d,rad,col,mat){const s=new THREE.Shape(),a=w/2-rad,b=d/2-rad;s.moveTo(-a,-b-rad);s.lineTo(a,-b-rad);s.quadraticCurveTo(a+rad,-b-rad,a+rad,-b);s.lineTo(a+rad,b);s.quadraticCurveTo(a+rad,b+rad,a,b+rad);s.lineTo(-a,b+rad);s.quadraticCurveTo(-a-rad,b+rad,-a-rad,b);s.lineTo(-a-rad,-b);s.quadraticCurveTo(-a-rad,-b-rad,-a,-b-rad);
  const bv=Math.min(h*0.42,0.12);const g=new THREE.ExtrudeGeometry(s,{depth:h-bv*2,bevelEnabled:true,bevelThickness:bv,bevelSize:bv*0.9,bevelOffset:-bv*0.9,bevelSegments:4,curveSegments:6});g.rotateX(-Math.PI/2);g.translate(0,bv-h/2,0);
  return new THREE.Mesh(g,mat||smooth(col))}
const QC=[[0x4f7fc4,0xf6d86a],[0xe07f96,0xbfe3c8],[0x5fae90,0xf7c7b0],[0x8b74c0,0xf6d86a],[0xe0a24a,0x8fc3e6]];
function sleeper(r,o={}){ // 머리 -z, 얼굴 위
  const g=new THREE.Group();const p=o.p||person(r,{kind:o.kind||'off',skin:o.skin,sleep:true});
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
  const h=new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.032,0.3,10),lamb(0x2a2f4a));h.rotation.x=Math.PI/2;h.position.z=-0.04;g.add(h);return g}
function holdSword(p,side=1){const s=sword();const a=p.userData.arms[side];s.position.set(0,-0.62,0.03);a.add(s);p.userData.sw=s;return s}
function torch(scene,x,y,z,L=true,s=1){const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.05,1.1,8),lamb(0x5a3a24));st.position.y=-0.55;g.add(st);
  const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.08,0.18,10),lamb(0x3a2a22));g.add(cup);
  const f1=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.42,10),basic(0xff9a3a));f1.position.y=0.28;g.add(f1);const f2=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.27,10),basic(0xffe9a0));f2.position.y=0.23;f2.position.z=0.05;g.add(f2);
  const gl=glowSprite('rgba(255,170,80,1)',2.2);gl.position.y=0.25;gl.material.opacity=0.6;g.add(gl);let l=null;if(L){l=new THREE.PointLight(0xffa552,7,9,1.4);l.position.y=0.35;g.add(l)}
  g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);g.userData={f1,f2,gl,l,ph:x*3+z};return g}
function flick(q,t){const u=q.userData,k=Math.sin(t*13+u.ph)*0.5+Math.sin(t*21+u.ph*2)*0.5;u.f1.scale.set(1+k*0.08,1+k*0.16,1);u.f2.scale.y=1-k*0.14;u.gl.material.opacity=0.55+k*0.09;if(u.l)u.l.intensity=7+k*1.0}
// ---------- 건물 ----------
function planks(c1,c2){return canvasTex(512,512,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?c1:c2;x.fillRect(0,i*64,w,64);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,i*64,w,3);x.fillRect((i*197)%512,i*64,3,64)}})}
function floorP(scene,w,d,c1,c2,rx,ry){const T=planks(c1,c2);T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set(rx,ry);const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:T}));f.rotation.x=-Math.PI/2;scene.add(f);return f}
const DOOR_T=canvasTex(256,512,(x,w,h)=>{x.fillStyle='#f6e9c6';x.fillRect(0,0,w,h);x.fillStyle='#7a4a2c';x.fillRect(0,0,w,18);x.fillRect(0,h-18,w,18);x.fillRect(0,0,18,h);x.fillRect(w-18,0,18,h);x.fillRect(0,372,w,14);x.fillStyle='#8f5a36';x.fillRect(18,386,w-36,h-404);x.fillStyle='#a86c42';x.fillRect(40,408,w-80,h-446);x.fillStyle='#7a4a2c';for(let i=1;i<5;i++)x.fillRect(18+i*44-3,18,6,356);for(let j=1;j<8;j++)x.fillRect(18,18+j*44-3,w-36,6)});
function doorP(w=1.25,h=2.9){const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({map:DOOR_T,emissive:0xffffff,emissiveMap:DOOR_T,emissiveIntensity:0.12});const s=lamb(0x7a4a2c);const d=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.07),[s,s,s,s,m,m]);d.position.y=h/2;g.add(d);g.userData.m=m;return g}
function roof(scene,x,y,z,w,d,col=0x3d4350){const g=new THREE.Group();const T=canvasTex(512,256,(c,W2,H2)=>{c.fillStyle='#454c5c';c.fillRect(0,0,W2,H2);for(let i=0;i<16;i++){c.fillStyle='#5a6274';c.fillRect(i*32+4,0,14,H2);c.fillStyle='#2f3442';c.fillRect(i*32+24,0,8,H2)}});T.wrapS=THREE.RepeatWrapping;T.repeat.set(w/5,1);
  const G=new THREE.PlaneGeometry(w,d,24,8);const P=G.attributes.position;for(let i=0;i<P.count;i++){const px=P.getX(i)/(w/2),v=P.getY(i)/d+0.5;P.setZ(i,-Math.sin(v*Math.PI)*0.28+Math.pow(Math.abs(px),4)*0.1*(1-v))}G.computeVertexNormals();
  const m=new THREE.Mesh(G,new THREE.MeshLambertMaterial({map:T,side:THREE.DoubleSide}));m.rotation.x=-0.85;g.add(m);
  const rg=new THREE.Mesh(new THREE.BoxGeometry(w*0.98,0.6,0.35),lamb(0x565e70));rg.position.set(0,d*0.375-0.03,-d*0.33);g.add(rg);const rg2=new THREE.Mesh(new THREE.BoxGeometry(w,0.14,0.42),lamb(0x3a404e));rg2.position.set(0,d*0.375+0.33,-d*0.33);g.add(rg2);
  g.position.set(x,y,z);scene.add(g);return g}
// ---------- 음식 ----------
function bowl(c=0xf4f6f4,r=0.32){const pts=[[0.12,0],[0.16,0.02],[0.26,0.1],[r,0.24],[r-0.02,0.24],[0.24,0.12],[0,0.08]].map(a=>new THREE.Vector2(...a));const m=new THREE.Mesh(new THREE.LatheGeometry(pts,36),new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));return m}
function disc(r,c,y=0.2){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.02,36),smooth(c));m.position.y=y;return m}
function bits(g,r,n,rad,y,cols,f){for(let i=0;i<n;i++){const a=r()*6.28,d=Math.sqrt(r())*rad;const m=f(cols[i%cols.length]);m.position.set(Math.cos(a)*d,y+r()*0.03,Math.sin(a)*d);m.rotation.set(r(),r()*3,r());g.add(m)}}
const cub=(x,y,z)=>c=>new THREE.Mesh(new THREE.BoxGeometry(x,y,z),lamb(c));
function steam(scene,n=5){const a=[];for(let i=0;i<n;i++){const s=glowSprite('rgba(255,255,255,1)',0.4);s.material.blending=THREE.NormalBlending;scene.add(s);a.push(s)}return a}
function updSteam(a,t,x,y,z,on){a.forEach((s,i)=>{const lt=(t*0.7+i/a.length)%1;s.visible=on;s.position.set(x+Math.sin(t*2+i*2)*0.08+(i%3-1)*0.1,y+lt*0.7,z-lt*0.1);s.material.opacity=0.45*Math.sin(lt*Math.PI);const k=0.25+lt*0.35;s.scale.set(k,k,1)})}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#9df2c8;color:#134a36">ISFP × 江戸時代編</div><div class="title1 out">もし世界中が</div><div class="title2 out" style="color:${C_P}">ISFPで、</div><div class="title3 out">江戸時代だったら？</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
{const st=document.createElement('style');st.textContent=`
.clock.sm{font-size:50px}
.memo{position:absolute;left:640px;top:70px;width:380px;height:380px;border-radius:50%;border:14px solid #fff;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.4)}
.memo img{width:100%;height:100%;object-fit:cover}
.dot{position:absolute;background:#fff;border-radius:50%;box-shadow:0 6px 16px rgba(0,0,0,.3)}
.dish{position:absolute;left:50%;top:700px;transform:translateX(-50%);background:#fff;color:#3a2a22;font-weight:900;font-size:72px;padding:8px 44px;border-radius:26px;white-space:nowrap;box-shadow:0 10px 26px rgba(0,0,0,.28)}
.nope{position:absolute;color:#ff3b3b;font-weight:900;font-size:300px;line-height:1;left:0;right:0;text-align:center;top:920px;-webkit-text-stroke:14px #fff;paint-order:stroke fill}
.blk{position:absolute;inset:0;background:#000;pointer-events:none}
.cover .tag{top:170px}.cover .title1{top:240px}.cover .title2{top:380px;font-size:200px}.cover .title3{top:600px;font-size:104px;letter-spacing:-2px;white-space:nowrap}
`;document.head.appendChild(st)}
