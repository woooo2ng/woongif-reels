// ===== 심해 롱폼 공용 모델·환경 =====
const lerp=(a,b,k)=>a+(b-a)*k;
const lerp3=(a,b,k)=>a.map((x,i)=>lerp(x,b[i],k));
function cam(fov=40){return new THREE.PerspectiveCamera(fov,W/H,0.1,800)}
function look(c,p,q){c.position.set(...p);c.lookAt(...q)}
function div(cls,html,parent=ui){const d=document.createElement('div');d.className=cls;if(html!=null)d.innerHTML=html;parent.appendChild(d);return d}
const ADD=THREE.AdditiveBlending;
function beamMat(){return new THREE.ShaderMaterial({uniforms:{k:{value:1},col:{value:new THREE.Color(0xfff0c4)}},transparent:true,depthWrite:false,blending:ADD,side:THREE.DoubleSide,
 vertexShader:'varying float vy;varying vec3 vn;varying vec3 vv;void main(){vy=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vn=normalize(normalMatrix*normal);vv=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform float k;uniform vec3 col;varying float vy;varying vec3 vn;varying vec3 vv;void main(){float e=pow(abs(dot(vn,vv)),1.5);float a=pow(vy,2.0)*e*0.26*k;gl_FragColor=vec4(col*a,a);}'})}
function alphaMat(c,o){return new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:o,flatShading:true,depthWrite:false})}

// ---- 수심별 바다색 ----
// 수심(m) → 배경 그라데이션, 안개색, 주변광
const DEPTHCOL=[[0,'#7fe0f2','#3aa9d6'],[120,'#3f9fd0','#1d5f9c'],[400,'#1b4f86','#0d2a55'],[1000,'#0a1a38','#050b1c'],[3000,'#050a18','#02040b'],[11000,'#020309','#000000']];
function seaAt(d){let i=0;while(i<DEPTHCOL.length-2&&d>DEPTHCOL[i+1][0])i++;const a=DEPTHCOL[i],b=DEPTHCOL[i+1];const k=clamp01((d-a[0])/(b[0]-a[0]));
  const ca=new THREE.Color(a[1]).lerp(new THREE.Color(b[1]),k),cb=new THREE.Color(a[2]).lerp(new THREE.Color(b[2]),k);return [ca,cb]}
function seaBg(d){const [a,b]=seaAt(d);bgEl.style.background=`linear-gradient(#${a.getHexString()},#${b.getHexString()})`;return b}
function sunK(d){return clamp01(1-d/900)} // 햇빛 세기
function seaScene(d,o={}){
  const scene=new THREE.Scene();const fogc=seaBg(d);
  scene.fog=new THREE.Fog(fogc,o.near??4,o.far??(45+50*sunK(d)));
  const k=sunK(d);
  const hemi=new THREE.HemisphereLight(0xbfefff,0x0b2440,0.25+2.2*k);scene.add(hemi);
  const sun=new THREE.DirectionalLight(0xdff8ff,0.1+1.8*k);sun.position.set(3,20,4);scene.add(sun);
  scene.userData={hemi,sun,fog:scene.fog};
  return scene;
}
function setDepth(scene,d){const fogc=seaBg(d);scene.fog.color.copy(fogc);const k=sunK(d);scene.userData.hemi.intensity=0.25+2.2*k;scene.userData.sun.intensity=0.1+1.8*k;scene.fog.far=45+50*k}

// ---- 잠수정 ----
function makeSub(o={}){
  const g=new THREE.Group();const Y=o.color??0xffc93c;
  const hull=new THREE.Mesh(new THREE.CapsuleGeometry(0.9,2.4,6,14),lamb(Y));hull.rotation.z=Math.PI/2;g.add(hull);
  const belly=new THREE.Mesh(new THREE.BoxGeometry(3.0,0.35,1.2),lamb(0xe8a92a));belly.position.y=-0.78;g.add(belly);
  const tower=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.5,0.6,10),lamb(Y));tower.position.set(0.2,0.95,0);g.add(tower);
  const hatch=new THREE.Mesh(new THREE.CylinderGeometry(0.46,0.46,0.08,12),lamb(0xd99a1f));hatch.position.set(0.2,1.27,0);g.add(hatch);g.userData.hatch=hatch;
  // 앞 유리 돔
  const glass=new THREE.Mesh(new THREE.SphereGeometry(0.72,24,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0x8fdcff,emissive:0x1d4a66,transparent:true,opacity:0.85}));
  glass.rotation.z=-Math.PI/2;glass.position.x=1.55;g.add(glass);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(0.72,0.08,8,24),lamb(0xd99a1f));ring.rotation.y=Math.PI/2;ring.position.x=1.55;g.add(ring);
  // 옆 둥근 창
  for(const s of[-1,1])for(const x of[-0.6,0.3]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.06,14),new THREE.MeshLambertMaterial({color:0x9fe4ff,emissive:0x2a6a8a}));w.rotation.x=Math.PI/2;w.position.set(x,0.15,s*0.9);g.add(w)}
  // 스키드
  for(const s of[-1,1]){const sk=new THREE.Mesh(new THREE.BoxGeometry(3.2,0.12,0.14),lamb(0x7a7f8a));sk.position.set(0,-1.2,s*0.55);g.add(sk);
    for(const x of[-0.9,0.9]){const st=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.35,0.1),lamb(0x7a7f8a));st.position.set(x,-1.0,s*0.55);g.add(st)}}
  // 꼬리 프로펠러
  const shroud=new THREE.Mesh(new THREE.TorusGeometry(0.5,0.09,8,18),lamb(0xd99a1f));shroud.rotation.y=Math.PI/2;shroud.position.x=-2.35;g.add(shroud);
  const prop=new THREE.Group();prop.position.x=-2.35;for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.85,0.16),lamb(0x6b6f78));b.rotation.x=i*Math.PI/3*2;prop.add(b)}g.add(prop);g.userData.prop=prop;
  const fin=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.7,0.08),lamb(Y));fin.position.set(-1.9,0.7,0);g.add(fin);
  // 헤드라이트 2개 + 빛기둥
  const beams=[];
  for(const s of[-1,1]){
    const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,8),basic(0xfffbe0));lamp.position.set(1.35,-0.62,s*0.62);g.add(lamp);
    const sp=new THREE.SpotLight(0xfff3d0,o.light??60,40,0.45,0.5,1.2);sp.position.copy(lamp.position);const tg=new THREE.Object3D();tg.position.set(12,-3,s*0.8);g.add(tg);sp.target=tg;g.add(sp);
    const L=o.beamLen??11,cone=new THREE.Mesh(new THREE.CylinderGeometry(0.12,1.9,L,28,8,true),beamMat());
    cone.geometry.translate(0,-L/2,0);cone.rotation.z=Math.PI/2+0.2;cone.position.copy(lamp.position);g.add(cone);
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex('rgba(255,245,210,1)'),blending:ADD,transparent:true,depthWrite:false}));gl.scale.set(1.2,1.2,1);gl.position.copy(lamp.position);gl.position.x+=0.1;g.add(gl);
    beams.push({sp,cone,gl,lamp})}
  g.userData.beams=beams;
  g.userData.setLight=(k)=>{beams.forEach(b=>{b.sp.intensity=(o.light??60)*k;b.cone.material.uniforms.k.value=k;b.gl.material.opacity=k;b.lamp.visible=k>0.05})};
  if(o.lightOff)g.userData.setLight(0);
  return g;
}
function subTick(sub,t){sub.userData.prop.rotation.x=t*9;}

// ---- 입자: 떠다니는 부유물/바다눈 ----
const dotTex=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(0.5,'rgba(255,255,255,0.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);const t=new THREE.CanvasTexture(c);return t})();
function makeSnow(r,n,box,o={}){
  const pos=new Float32Array(n*3),base=[];
  for(let i=0;i<n;i++){const p=[(r()-0.5)*box[0],(r()-0.5)*box[1],(r()-0.5)*box[2]];base.push([...p,r()]);pos.set(p,i*3)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const m=new THREE.PointsMaterial({map:dotTex,size:o.size??0.12,color:o.color??0xdfeeff,transparent:true,opacity:o.opacity??0.7,depthWrite:false,blending:o.add?ADD:THREE.NormalBlending});
  const pts=new THREE.Points(geo,m);pts.userData={base,box,fall:o.fall??0.25};
  pts.userData.tick=t=>{const a=geo.attributes.position.array;for(let i=0;i<n;i++){const b=base[i];let y=b[1]-t*pts.userData.fall*(0.6+b[3]);y=((y+box[1]/2)%box[1]+box[1])%box[1]-box[1]/2;a[i*3]=b[0]+Math.sin(t*0.5+b[3]*9)*0.25;a[i*3+1]=y;a[i*3+2]=b[2]}geo.attributes.position.needsUpdate=true};
  return pts;
}
// ---- 발광 생물 점들 ----
const GLOWC=['rgba(120,220,255,1)','rgba(110,255,210,1)','rgba(160,170,255,1)','rgba(255,150,220,1)'];
function makeGlows(r,n,box,o={}){
  const g=new THREE.Group();const items=[];
  for(let i=0;i<n;i++){const col=o.cols?pick(r,o.cols):pick(r,GLOWC);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(col),blending:ADD,transparent:true,depthWrite:false}));
    const p=[(r()-0.5)*box[0],(r()-0.5)*box[1],(r()-0.5)*box[2]];s.position.set(...p);const sz=(o.size??0.5)*(0.4+r()*1.2);s.scale.set(sz,sz,1);g.add(s);
    items.push({s,p,on:r(),ph:r()*7,sp:0.6+r()*2,sz})}
  g.userData.tick=(t,reveal=1)=>{for(const it of items){const vis=clamp01((reveal-it.on)/0.08);const tw=0.55+0.45*Math.sin(t*it.sp+it.ph);it.s.material.opacity=vis*tw;it.s.position.set(it.p[0]+Math.sin(t*0.3+it.ph)*0.4,it.p[1]+Math.sin(t*0.4+it.ph*2)*0.3,it.p[2])}};
  return g;
}
// ---- 해파리(발광) ----
function makeJelly(col=0x9fd8ff,glow='rgba(140,220,255,1)'){
  const g=new THREE.Group();
  const bell=new THREE.Mesh(new THREE.SphereGeometry(0.6,14,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.55,blending:ADD,depthWrite:false}));g.add(bell);
  const ten=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const tt=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.01,1.6,4),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.5,blending:ADD,depthWrite:false}));tt.geometry.translate(0,-0.8,0);tt.position.set(Math.cos(a)*0.4,0,Math.sin(a)*0.4);g.add(tt);ten.push(tt)}
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(glow),blending:ADD,transparent:true,depthWrite:false,opacity:0.8}));gl.scale.set(2.4,2.4,1);g.add(gl);
  g.userData.tick=t=>{const k=1+0.12*Math.sin(t*2.4);bell.scale.set(k,1/k,k);ten.forEach((tt,i)=>tt.rotation.z=Math.sin(t*2+i)*0.2)};
  return g;
}
// ---- 향유고래 ----
function makeSpermWhale(){
  const g=new THREE.Group();const C=0x6a7890,C2=0x5d6a82;
  const prof=[[0,-9.2],[0.22,-8.8],[0.45,-7.6],[0.8,-6],[1.15,-4],[1.35,-2],[1.45,0],[1.5,2],[1.5,3.6],[1.4,4.6],[1.1,5.2],[0.5,5.45],[0,5.5]].map(([rr,x])=>new THREE.Vector2(rr,x));
  const body=new THREE.Mesh(new THREE.LatheGeometry(prof,12),lamb(C));body.rotation.z=-Math.PI/2;body.scale.set(1,1.15,0.95);g.add(body);
  // 머리를 각지게: 위쪽 정점 살짝 올림
  const bp=body.geometry.attributes.position;for(let i=0;i<bp.count;i++){const y=bp.getY(i),x=bp.getX(i);if(y>0.5&&x>0.3)bp.setX(i,x*1.12)}bp.needsUpdate=true;body.geometry.computeVertexNormals();
  const jaw=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.3,0.6),lamb(0xdfe3ea));jaw.position.set(3.2,-1.45,0);g.add(jaw);
  const tail=new THREE.Group();tail.position.x=-8.6;g.add(tail);
  const fsh=new THREE.Shape();fsh.moveTo(0,0);fsh.quadraticCurveTo(-0.8,1.2,-1.6,2.2);fsh.quadraticCurveTo(-0.9,1.0,-1.2,0);fsh.quadraticCurveTo(-0.9,-1.0,-1.6,-2.2);fsh.quadraticCurveTo(-0.8,-1.2,0,0);
  const fl=new THREE.Mesh(new THREE.ExtrudeGeometry(fsh,{depth:0.12,bevelEnabled:false}),lamb(C2));fl.rotation.x=Math.PI/2;fl.position.y=0.06;tail.add(fl);
  const hump=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.5,5),lamb(C2));hump.position.set(-2.5,1.6,0);g.add(hump);
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.11,8,6),basic(0x111111));e.position.set(2.6,-0.55,s*1.38);g.add(e);
    const fin=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.1,0.7),lamb(C2));fin.position.set(1.2,-1.1,s*1.35);fin.rotation.x=s*0.5;fin.rotation.y=s*0.4;g.add(fin)}
  g.userData.tick=t=>{tail.rotation.z=Math.sin(t*1.6)*0.3};
  return g;
}
// ---- 해저 지형 ----
function makeFloor(r,size,col,o={}){
  const geo=new THREE.PlaneGeometry(size,size,o.seg??60,o.seg??60);geo.rotateX(-Math.PI/2);
  const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,(Math.sin(x*0.15)+Math.cos(z*0.12))*(o.amp??0.5)+(r()-0.5)*(o.jit??0.35))}
  geo.computeVertexNormals();const m=new THREE.Mesh(geo,lamb(col));return m;
}
function makeRock(r,s,col=0x5d6170){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),lamb(col));m.scale.set(1,0.6+r()*0.5,0.8+r()*0.5);m.rotation.set(r(),r()*6,r());return m}
// ---- 타이타닉 뱃머리 ----
function makeBow(r){
  const g=new THREE.Group();
  const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(7,1.6,16,2.6);sh.lineTo(16,-2.6);sh.quadraticCurveTo(7,-1.6,0,0);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:6,bevelEnabled:false,steps:4,curveSegments:16});geo.rotateX(-Math.PI/2);geo.translate(0,-1.5,0);
  {const P=geo.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);const hk=(y+1.5)/6;const fk=Math.max(0,1-x/16);
    P.setX(i,x-hk*1.6*fk);P.setZ(i,z*(0.75+0.35*hk));P.setY(i,y+fk*fk*0.9*hk)}geo.computeVertexNormals()}
  const hull=new THREE.Mesh(geo,[lamb(0x4a3528),lamb(0x34323a)]);g.add(hull);

  
  for(let row=0;row<2;row++)for(let i=0;i<18;i++){const x=2.2+i*0.75;const hk=(3.4-row*0.9+1.5)/6;const fk=Math.max(0,1-x/16);
    const zw=lerp(0,2.6,Math.min(1,Math.pow(x/16,0.62)))*(0.75+0.35*hk);for(const sd of[-1,1]){const ph=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.05,8),new THREE.MeshLambertMaterial({color:0x2a2a2a,emissive:0x111111}));ph.rotation.x=Math.PI/2;ph.position.set(x-hk*1.6*fk,3.4-row*0.9+fk*fk*0.9*hk,sd*(zw+0.03));g.add(ph)}}
  // 갑판 난간
  for(let i=0;i<22;i++){const k=i/21;const x=0.5+k*15;const zw=lerp(0.2,2.5,Math.pow(k,0.7));for(const s of[-1,1]){const post=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.6,0.06),lamb(0x8a5a3a));post.position.set(x,4.8,s*zw);g.add(post)}}
  const rail=new THREE.Mesh(new THREE.BoxGeometry(15,0.06,0.06),lamb(0x8a5a3a));
  // 닻 크레인·윈치
  const winch=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.4,1.4,10),lamb(0x6b3a26));winch.rotation.x=Math.PI/2;winch.position.set(4,4.8,0);g.add(winch);
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.2,9,8),lamb(0x6b3a26));mast.position.set(10,8,0);mast.rotation.z=0.35;g.add(mast);
  // 러스티클(녹 고드름)
  for(let i=0;i<70;i++){const k=r();const x=0.6+k*15;const zw=lerp(0.2,2.6,Math.pow(k,0.7))*(r()<0.5?-1:1);const L=0.3+r()*1.1;
    const c=new THREE.Mesh(new THREE.ConeGeometry(0.07+r()*0.08,L,5),lamb(pick(r,[0xb5562a,0xa04a24,0xc8693a,0x8c3f20])));c.rotation.x=Math.PI;c.position.set(x,4.5-r()*5.2-L/2,zw*1.02);g.add(c)}
  return g;
}
// ---- 고래 뼈(고래 낙하) ----
function makeWhaleFall(r,o={}){
  const g=new THREE.Group();const B=0xe9e1cc;
  for(let i=0;i<16;i++){const v=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.4,0.45),lamb(B));v.position.set(-6+i*0.75,0.25,0);v.rotation.y=(r()-0.5)*0.2;g.add(v)}
  const skull=new THREE.Mesh(new THREE.BoxGeometry(3.4,1.1,2.0),lamb(0xddd4bc));skull.position.set(7.2,0.5,0.2);skull.rotation.y=0.1;g.add(skull);
  for(let i=0;i<10;i++){const rad=1.6-Math.abs(i-4)*0.09;const rib=new THREE.Mesh(new THREE.TorusGeometry(rad,0.09,5,14,Math.PI*0.85),lamb(B));rib.position.set(-3.5+i*0.85,0.3,0);rib.rotation.y=Math.PI/2;rib.rotation.z=0;rib.rotation.x=Math.PI/2+ (i%2?0.05:-0.05);
    rib.rotation.set(0,Math.PI/2,Math.PI*0.08);g.add(rib)}
  // 주변 생물: 게·벌레·작은 물고기
  const crit=[];
  for(let i=0;i<34;i++){const t=r();let m;
    if(t<0.4){m=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.12,0.22),lamb(pick(r,[0xe86b4f,0xf08a5d,0xd9534f])));}
    else if(t<0.75){m=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.04,0.45,5),lamb(pick(r,[0xff8fb0,0xff6f91,0xf7a8c4])));m.geometry.translate(0,0.22,0)}
    else{m=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.5,5),lamb(0xa9b8c9));m.rotation.z=Math.PI/2}
    m.position.set(-6.5+r()*14,0.05+(t>0.75?0.6+r()*1.5:0.4*r()),(r()-0.5)*4);g.add(m);crit.push({m,ph:r()*6,t})}
  g.userData.tick=t=>{crit.forEach(c=>{if(c.t<0.4)c.m.position.x+=Math.sin(t*2+c.ph)*0.004;else if(c.t<0.75)c.m.rotation.z=Math.sin(t*3+c.ph)*0.3;else c.m.position.z+=Math.sin(t+c.ph)*0.01})};
  return g;
}
// ---- 꼼치(스네일피시) ----
function makeSnailfish(){
  const g=new THREE.Group();const M=new THREE.MeshLambertMaterial({color:0xffd6e4,transparent:true,opacity:0.8,emissive:0x8a4a60});
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.55,20,14),M);head.scale.set(1.15,0.9,0.85);g.add(head);
  const body=new THREE.Mesh(new THREE.ConeGeometry(0.42,2.4,14),M);body.rotation.z=Math.PI/2;body.position.x=-1.45;g.add(body);
  const fin=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.5,0.04),new THREE.MeshLambertMaterial({color:0xffe2ec,transparent:true,opacity:0.45}));fin.position.set(-1.4,0.05,0);g.add(fin);
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),basic(0x2a1a22));e.position.set(0.45,0.12,s*0.36);g.add(e);
    const pf=new THREE.Mesh(new THREE.CircleGeometry(0.35,12),new THREE.MeshLambertMaterial({color:0xffd9e6,transparent:true,opacity:0.6,side:THREE.DoubleSide}));pf.position.set(-0.1,-0.2,s*0.45);pf.rotation.y=s*0.4;g.add(pf)}
  g.userData.tick=t=>{body.rotation.y=Math.sin(t*3)*0.25;fin.rotation.y=Math.sin(t*3)*0.25};
  return g;
}
// ---- 옆새우(앰피포드) ----
function makeAmphipod(r){
  const g=new THREE.Group();const C=pick(r,[0xf4d9c6,0xf0c8b8,0xe9dccd]);
  for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.14,0.16),lamb(C));const a=i/5*1.6-0.8;s.position.set(Math.sin(a)*0.35,Math.cos(a)*0.35-0.3,0);s.rotation.z=-a;g.add(s)}
  g.scale.setScalar(0.8);return g;
}
// ---- 비닐봉지 ----
function makeBag(r){
  const geo=new THREE.PlaneGeometry(2.2,2.6,14,16);const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin(x*3+y*2)*0.18+Math.cos(y*4)*0.1+(r()-0.5)*0.12)}geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x3a3f48,transparent:true,opacity:0.92,side:THREE.DoubleSide,flatShading:true}));
  const g=new THREE.Group();g.add(m);
  for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.09,6,14,Math.PI),m.material);h.position.set(s*0.55,1.28,0);g.add(h)}
  g.userData.base=Float32Array.from(p.array);g.userData.mesh=m;
  g.userData.tick=t=>{const a=p.array,b=g.userData.base;for(let i=0;i<p.count;i++){a[i*3+2]=b[i*3+2]+Math.sin(t*1.3+b[i*3]*2+b[i*3+1])*0.08*(b[i*3+1]+1.3)}p.needsUpdate=true};
  return g;
}
// ---- 트리에스테(1960) ----
function makeTrieste(){
  const g=new THREE.Group();const G=0x9aa0a6;
  const fl=new THREE.Mesh(new THREE.CapsuleGeometry(1.4,9,6,16),lamb(G));fl.rotation.z=Math.PI/2;g.add(fl);
  const deck=new THREE.Mesh(new THREE.BoxGeometry(6,0.15,1.2),lamb(0x7d8288));deck.position.y=1.45;g.add(deck);
  const tw=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.2,1.0),lamb(0x8b9096));tw.position.set(0.5,2.0,0);g.add(tw);
  const shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,1.2,10),lamb(0x7d8288));shaft.position.set(0.5,-1.8,0);g.add(shaft);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(1.0,20,14),lamb(0x6f747a));ball.position.set(0.5,-2.8,0);g.add(ball);
  const win=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.08,12),new THREE.MeshBasicMaterial({color:0xffe9a8}));win.rotation.z=Math.PI/2;win.position.set(1.5,-2.85,0);g.add(win);
  g.userData.win=win;return g;
}
// ---- 수심계 HUD ----
function hud(depth,o={}){
  let el=ui.querySelector('.hud');
  if(!el){el=div('hud','<div class="hl">수심</div><div class="hv"></div><div class="hp"></div><div class="bar"><div class="mk"></div></div>')}
  const d=Math.round(depth);el.querySelector('.hv').textContent=d.toLocaleString('en-US')+' m';
  el.querySelector('.hp').textContent='수압 약 '+Math.max(1,Math.round(1+d/10)).toLocaleString('en-US')+'기압';
  el.querySelector('.mk').style.top=(clamp01(d/11000)*100)+'%';el.style.opacity=o.op??1;
}
// ---- 아귀(초롱아귀) ----
function makeAngler(){
  const g=new THREE.Group();const C=0x3a3040;
  const body=new THREE.Mesh(new THREE.SphereGeometry(0.8,12,10),lamb(C));body.scale.set(1.2,1,0.9);g.add(body);
  const jaw=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.25,1.1),lamb(0x2a2230));jaw.position.set(0.7,-0.35,0);g.add(jaw);
  for(let i=0;i<7;i++){const tth=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.25,4),basic(0xf2f0e6));tth.position.set(0.95,-0.15,-0.42+i*0.14);tth.rotation.z=Math.PI;g.add(tth)}
  const tail=new THREE.Mesh(new THREE.ConeGeometry(0.4,0.8,5),lamb(C));tail.rotation.z=Math.PI/2;tail.position.x=-1.2;g.add(tail);
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.4,5),lamb(0x4a4050));rod.position.set(0.6,1.1,0);rod.rotation.z=-0.7;g.add(rod);
  const lure=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex('rgba(170,255,230,1)'),blending:ADD,transparent:true,depthWrite:false}));lure.scale.set(1.4,1.4,1);lure.position.set(1.15,1.6,0);g.add(lure);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,6),basic(0xd8fff2));bulb.position.copy(lure.position);g.add(bulb);
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.08,8,6),basic(0xe8e8e0));e.position.set(0.6,0.35,s*0.5);g.add(e)}
  g.userData.lure=lure;g.userData.tick=t=>{lure.material.opacity=0.6+0.4*Math.sin(t*3);tail.rotation.y=Math.sin(t*2)*0.3};
  return g;
}
// ---- 대왕오징어 ----
function makeSquid(){
  const g=new THREE.Group();const C=0xc0584a;
  const mantle=new THREE.Mesh(new THREE.ConeGeometry(0.9,4.5,10),lamb(C));mantle.rotation.z=-Math.PI/2;mantle.position.x=2.25;g.add(mantle);
  for(const s of[-1,1]){const fin=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.06,1.6),lamb(C));fin.position.set(4.0,0,s*0.6);fin.rotation.y=s*0.5;g.add(fin)}
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.75,10,8),lamb(0xb04c40));head.scale.set(1.1,0.9,0.9);head.position.x=-0.3;g.add(head);
  const eye=new THREE.Mesh(new THREE.SphereGeometry(0.28,10,8),basic(0x101018));eye.position.set(-0.3,0.15,0.62);g.add(eye);
  const arms=[];for(let i=0;i<10;i++){const a=new THREE.Group();a.position.x=-0.9;a.rotation.x=i/10*Math.PI*2;const L=i<2?6:3.2;
    let par=a;for(let j=0;j<6;j++){const seg=new THREE.Mesh(new THREE.CylinderGeometry(0.11*(1-j/7),0.13*(1-j/7),L/6,5),lamb(C));seg.rotation.z=Math.PI/2;seg.position.x=-L/12;const jn=new THREE.Group();jn.position.x=j?-L/6:0;par.add(jn);jn.add(seg);par=jn;arms.push(jn)}
    a.children[0].position.y=0.25;g.add(a)}
  g.userData.tick=t=>{arms.forEach((jn,i)=>{jn.rotation.z=Math.sin(t*1.6+i*0.7)*0.12;jn.rotation.y=Math.cos(t*1.3+i)*0.08})};
  return g;
}
// ---- 잠꾸러기상어(청소부 상어) ----
function makeShark(){
  const g=new THREE.Group();const C=0x5a5a66;
  const body=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),lamb(C));body.scale.set(2.6,0.7,0.7);g.add(body);
  const tail=new THREE.Mesh(new THREE.ConeGeometry(0.5,1.6,4),lamb(C));tail.rotation.z=Math.PI/2;tail.position.x=-3.0;g.add(tail);
  const tf=new THREE.Mesh(new THREE.BoxGeometry(0.5,1.4,0.1),lamb(C));tf.position.x=-3.7;tf.rotation.z=0.3;g.add(tf);
  const df=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.5,0.08),lamb(C));df.position.set(-0.6,0.7,0);g.add(df);
  for(const s of[-1,1]){const pf=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.08,0.7),lamb(C));pf.position.set(0.6,-0.4,s*0.7);pf.rotation.x=s*0.3;g.add(pf);
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.07,8,6),basic(0x9fe0d0));e.position.set(2.2,0.15,s*0.38);g.add(e)}
  g.userData.tick=t=>{tail.rotation.y=Math.sin(t*1.8)*0.3;tf.rotation.y=Math.sin(t*1.8)*0.4};
  return g;
}
// ---- 해삼 ----
function makeCucumber(r){const g=new THREE.Group();const C=pick(r,[0xf2a3b8,0xe98fa8,0xf5b6c6]);
  const b=new THREE.Mesh(new THREE.CapsuleGeometry(0.22,0.8,4,8),lamb(C));b.rotation.z=Math.PI/2;b.position.y=0.22;g.add(b);
  for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.3,4),lamb(C));l.position.set(-0.4+i*0.16,0.4,(i%2?0.1:-0.1));g.add(l)}
  return g}
// ---- 넙치 실루엣 ----
function makeFlatfish(){const g=new THREE.Group();const sh=new THREE.Shape();sh.ellipse(0,0,0.9,0.5,0,Math.PI*2);
  const m=new THREE.Mesh(new THREE.ShapeGeometry(sh,16),lamb(0x6b5a48));m.rotation.x=-Math.PI/2;g.add(m);
  const t=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.5,3),lamb(0x6b5a48));t.rotation.z=Math.PI/2;t.position.x=-1.05;t.scale.z=0.2;g.add(t);return g}
// ---- 해구 벽 ----
function makeWall(r,w,h,col){const geo=new THREE.PlaneGeometry(w,h,30,30);const p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(r()-0.5)*1.6+Math.sin(p.getY(i)*0.2)*1.5);geo.computeVertexNormals();return new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:col,flatShading:true,side:THREE.DoubleSide}))}
// ---- 거품 ----
function makeBubbles(r,n,o={}){const pos=new Float32Array(n*3),base=[];for(let i=0;i<n;i++){base.push([(r()-0.5)*(o.w??2),r()*(o.h??6),(r()-0.5)*(o.w??2),0.5+r()]);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const m=new THREE.PointsMaterial({map:dotTex,size:o.size??0.18,color:0xeaffff,transparent:true,opacity:0.85,depthWrite:false});const pts=new THREE.Points(geo,m);
  pts.userData.tick=(t,k=1)=>{const a=geo.attributes.position.array;for(let i=0;i<n;i++){const b=base[i];const y=(b[1]+t*2.2*b[3])%(o.h??6);a[i*3]=b[0]+Math.sin(t*3+i)*0.08;a[i*3+1]=y;a[i*3+2]=b[2]}geo.attributes.position.needsUpdate=true;m.opacity=0.85*k};return pts}
