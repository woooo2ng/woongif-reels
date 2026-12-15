
// ---------- [JP] 장소 퀄리티 업(지웅 요청 2026-12-02): 나무 바닥·벽지·걸레받이·조명·소품·접지 그림자 ----------
const texC={};
function plankTex(base,lines,key){return texC[key]||(texC[key]=(()=>{const t=canvasTex(512,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);
  const r=rng(9);for(let i=0;i<8;i++){const y=i*64;x.fillStyle=`rgba(0,0,0,${0.03+r()*0.05})`;x.fillRect(0,y,w,64);x.fillStyle=lines;x.fillRect(0,y,w,3);
    const o=(i%2)*256+r()*80;x.fillRect(o,y,3,64);x.fillRect((o+256)%512,y,3,64);
    x.strokeStyle='rgba(0,0,0,0.05)';x.lineWidth=2;for(let k=0;k<3;k++){x.beginPath();const yy=y+12+k*16;x.moveTo(0,yy);x.bezierCurveTo(150,yy+6,350,yy-6,512,yy);x.stroke()}}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})())}
function wallTex(base,accent,kind,key){return texC[key]||(texC[key]=(()=>{const t=canvasTex(512,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.fillStyle=accent;
  if(kind==='stripe'){for(let i=0;i<w;i+=64)x.fillRect(i,0,22,h)}else{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.beginPath();x.arc(i*64+(j%2)*32+16,j*64+32,5,0,7);x.fill()}}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})())}
function texMat(t,rx,ry){const tt=t.clone();tt.needsUpdate=true;tt.repeat.set(rx,ry);return new THREE.MeshLambertMaterial({map:tt})}
function niceRoom(scene,o={}){ // room() 대신: 나무 바닥 + 벽지 + 걸레받이(+ 몰딩)
  const wz=o.wz??-1.6;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),texMat(plankTex(o.floor||'#c89c74',o.fline||'rgba(90,55,30,0.35)','p'+(o.floor||'')),10,10));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(20,7),texMat(wallTex(o.wall||'#f6e3cc',o.wacc||'rgba(255,255,255,0.35)',o.pat||'stripe','w'+(o.wall||'')+(o.pat||'')),10,3.5));wall.position.set(0,3.5,wz);scene.add(wall);
  const bb=new THREE.Mesh(new THREE.BoxGeometry(20,0.16,0.06),lamb(o.base||0xffffff));bb.position.set(0,0.08,wz+0.03);scene.add(bb);
  if(o.wains){const wa=new THREE.Mesh(new THREE.BoxGeometry(20,1.1,0.04),lamb(o.wains));wa.position.set(0,0.55,wz+0.02);scene.add(wa);const rl=new THREE.Mesh(new THREE.BoxGeometry(20,0.06,0.07),lamb(0xffffff));rl.position.set(0,1.12,wz+0.04);scene.add(rl)}
  return wall}
const shMat=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.14,depthWrite:false});
function contact(scene,x,z,rx,rz=rx,y=0.012){const s=new THREE.Mesh(new THREE.CircleGeometry(1,24),shMat);s.rotation.x=-Math.PI/2;s.scale.set(rx,rz,1);s.position.set(x,y,z);scene.add(s);return s}
function pottedPlant(scene,x,z,s=1,pot=0xd98c6a){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.17,0.4,14),lamb(pot));p.position.y=0.2;g.add(p);
  const soil=new THREE.Mesh(new THREE.CircleGeometry(0.2,14),lamb(0x5a3e2a));soil.rotation.x=-Math.PI/2;soil.position.y=0.401;g.add(soil);
  const r=rng(Math.round(x*100+z*10));for(let i=0;i<7;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,8),lamb([0x6fae6a,0x7cbf74,0x5f9c5c][i%3]));l.scale.set(0.7,1.3,0.35);
    const a=i/7*Math.PI*2;l.position.set(Math.cos(a)*0.12,0.62+r()*0.25,Math.sin(a)*0.12);l.rotation.set(Math.sin(a)*0.5,a,Math.cos(a)*0.5);g.add(l)}
  g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);contact(scene,x,z,0.28*s);return g}
function pendant(scene,x,y,z,col=0xf2b65a){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,1.6,4),lamb(0x333333));c.position.y=0.8;g.add(c);
  const sh=new THREE.Mesh(new THREE.ConeGeometry(0.24,0.26,18,1,true),new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));g.add(sh);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),basic(0xfff3c4));b.position.y=-0.1;g.add(b);
  const gl=glowSprite('rgba(255,214,140,1)',1.3);gl.position.y=-0.15;gl.material.opacity=0.8;g.add(gl);g.position.set(x,y,z);scene.add(g);return g}
function wallFrame(scene,x,y,z,w,h,draw,col=0xffffff){const g=new THREE.Group();const fr=new THREE.Mesh(new THREE.BoxGeometry(w+0.08,h+0.08,0.04),lamb(col));g.add(fr);
  const pic=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:canvasTex(Math.round(w*300),Math.round(h*300),draw)}));pic.position.z=0.025;g.add(pic);g.position.set(x,y,z);scene.add(g);return g}
const artSun=(x,w,h)=>{x.fillStyle='#ffe8c8';x.fillRect(0,0,w,h);x.fillStyle='#ff9e6e';x.beginPath();x.arc(w*0.5,h*0.55,w*0.22,0,7);x.fill();x.fillStyle='#8fc7a8';x.fillRect(0,h*0.72,w,h)};
const artWave=(x,w,h)=>{x.fillStyle='#dff0ff';x.fillRect(0,0,w,h);x.strokeStyle='#7aa8e8';x.lineWidth=h*0.06;for(let k=0;k<3;k++){x.beginPath();x.moveTo(0,h*(0.4+k*0.18));for(let i=0;i<=8;i++)x.quadraticCurveTo(w*(i+0.5)/8,h*(0.33+k*0.18),w*(i+1)/8,h*(0.4+k*0.18));x.stroke()}};
const artBlob=(x,w,h)=>{x.fillStyle='#f6e8ff';x.fillRect(0,0,w,h);[['#c9a8ff',0.35,0.4,0.22],['#ffc04d',0.65,0.6,0.18],['#ff9fb8',0.45,0.75,0.12]].forEach(([c,a,b,r])=>{x.fillStyle=c;x.beginPath();x.arc(w*a,h*b,w*r,0,7);x.fill()})};
function rug(scene,x,z,w,d,c1,c2,round=false){const t=canvasTex(256,256,(g,W2,H2)=>{g.fillStyle=c1;g.fillRect(0,0,W2,H2);g.strokeStyle=c2;g.lineWidth=14;g.strokeRect(18,18,W2-36,H2-36);g.lineWidth=5;g.strokeRect(40,40,W2-80,H2-80)});
  const m=new THREE.Mesh(round?new THREE.CircleGeometry(0.5,36):new THREE.PlaneGeometry(1,1),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.scale.set(w,d,1);m.position.set(x,0.008,z);scene.add(m);return m}
function curtains(scene,x,y,z,w,h,col=0xf7c9d6){for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(w*0.22,h,0.06),lamb(col));c.position.set(x+s*(w/2-w*0.06),y,z);scene.add(c);
  for(let i=0;i<3;i++){const f=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,h,6),lamb(new THREE.Color(col).multiplyScalar(0.9).getHex()));f.position.set(x+s*(w/2-w*0.02-i*w*0.06),y,z+0.04);scene.add(f)}}
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,w+0.4,8),lamb(0x8a6a4a));rod.rotation.z=Math.PI/2;rod.position.set(x,y+h/2+0.05,z+0.02);scene.add(rod)}
function floorLamp(scene,x,z,on=true){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1.6,6),lamb(0x444444));p.position.y=0.8;g.add(p);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.18,0.04,14),lamb(0x444444));b.position.y=0.02;g.add(b);
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.26,0.3,16,1,true),new THREE.MeshLambertMaterial({color:0xfff1d6,side:THREE.DoubleSide,emissive:on?0x6a5030:0}));sh.position.y=1.65;g.add(sh);
  if(on){const gl=glowSprite('rgba(255,220,160,1)',1.6);gl.position.y=1.6;g.add(gl)}g.position.set(x,0,z);scene.add(g);contact(scene,x,z,0.22);return g}
function shelfWithStuff(scene,x,y,z,w=1.4){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.BoxGeometry(w,0.06,0.28),lamb(0xffffff));g.add(s);
  const r=rng(Math.round(x*77));let cx=-w/2+0.1;while(cx<w/2-0.12){const k=r();if(k<0.55){const bh=0.22+r()*0.12;const b=new THREE.Mesh(new THREE.BoxGeometry(0.06,bh,0.2),lamb(pick(r,[0xe8858a,0x8ab4e8,0xf2c86a,0x9ad19a,0xc9a8ff])));b.position.set(cx,0.03+bh/2,0);b.rotation.z=(r()-0.5)*0.15;g.add(b);cx+=0.075}
    else{const c=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.05,0.12,10),lamb(pick(r,[0xffffff,0xffd1e3,0xd8f0ff])));c.position.set(cx+0.05,0.09,0);g.add(c);cx+=0.17}}
  g.position.set(x,y,z);scene.add(g);return g}
function fairyLights(scene,x0,x1,y,z,n=12){const pts=[];for(let i=0;i<n;i++){const k=i/(n-1);const b=glowSprite(['rgba(255,220,140,1)','rgba(255,180,200,1)','rgba(200,220,255,1)'][i%3],0.32);b.position.set(x0+(x1-x0)*k,y-Math.sin(k*Math.PI)*0.25,z);scene.add(b);
  const d=new THREE.Mesh(new THREE.SphereGeometry(0.025,6,5),basic(0xfff4d0));d.position.copy(b.position);scene.add(d);pts.push(b)}return pts}
function vending(scene,x,z,ry=0){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.9,1.8,0.7),lamb(0xe23b3b));b.position.y=0.9;g.add(b);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.8),new THREE.MeshBasicMaterial({map:canvasTex(140,160,(x,w,h)=>{x.fillStyle='#eef6ff';x.fillRect(0,0,w,h);const cs=['#ff6b6b','#ffd84d','#6bc5ff','#7be38a','#c58bff'];
    for(let j=0;j<3;j++)for(let i=0;i<5;i++){x.fillStyle=cs[(i+j)%5];x.fillRect(8+i*26,10+j*50,16,32);x.fillStyle='#333';x.fillRect(8+i*26,46+j*50,16,4)}})}));f.position.set(0,1.25,0.351);g.add(f);
  const sl=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.14,0.02),lamb(0x222222));sl.position.set(0,0.35,0.36);g.add(sl);g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);contact(scene,x,z,0.55,0.4);return g}
function shopSign(scene,text,x,y,z,w,bg,fg){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,0.38),new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),92,(c,W2,H2)=>{c.fillStyle=bg;rr(c,0,0,W2,H2,18);c.fill();c.fillStyle=fg;c.font=`900 60px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W2/2,H2/2+3)})}));m.position.set(x,y,z);scene.add(m);return m}
function streetLamp(scene,x,z){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.06,3.2,8),lamb(0x3a3f4a));p.position.y=1.6;g.add(p);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.16,12,10),basic(0xfff4d0));h.position.y=3.25;g.add(h);g.position.set(x,0,z);scene.add(g);return g}
function sidewalk(scene,z,w=80,d=3){const t=canvasTex(256,256,(x,W2,H2)=>{x.fillStyle='#e4ddd0';x.fillRect(0,0,W2,H2);x.strokeStyle='rgba(120,100,80,0.25)';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,H2);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(W2,i*64);x.stroke()}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/1.6,d/1.6);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set(0,0.006,z);scene.add(m);
  const curb=new THREE.Mesh(new THREE.BoxGeometry(w,0.08,0.18),lamb(0xbdb6aa));curb.position.set(0,0.04,z+d/2);scene.add(curb)}
function chochin(scene,x,y,z,text){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(0.2,16,12),new THREE.MeshLambertMaterial({color:0xe8423a,emissive:0x5a1010}));b.scale.y=1.35;g.add(b);
  for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.05,12),lamb(0x222222));c.position.y=s*0.27;g.add(c)}
  if(text){const t=textSprite(text,64,'#fff',0.0022);t.position.z=0.21;g.add(t)}
  const gl=glowSprite('rgba(255,140,90,1)',0.9);g.add(gl);g.position.set(x,y,z);scene.add(g);return g}
function menuStrips(scene,x,y,z,items){items.forEach((s,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(0.16,0.62),new THREE.MeshLambertMaterial({map:canvasTex(64,250,(c,w,h)=>{c.fillStyle='#fff6e0';c.fillRect(0,0,w,h);c.fillStyle='#3a2a1a';c.font=`900 40px ${FONT}`;c.textAlign='center';[...s].forEach((ch,k)=>c.fillText(ch,w/2,46+k*46))})}));m.position.set(x+i*0.2,y,z);scene.add(m)})}
