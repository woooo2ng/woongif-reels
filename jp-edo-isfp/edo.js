// ================= 江戸時代編 전용 부품 (조선시대편 부품을 대체) =================
// 고증 메모: 가문 문양은 가상(잠자는 고양이) / 옷깃은 右前 / 다다미는 2:1 직사각형·열십자 이음 없음 / 주군만 한 단 높은 上段
const WOOD=0x8a5a38,WOOD2=0x6a4228;
// 月代+髷. lord면 위로 선 茶筅髷 + 금·홍 끈
function mage(h,skin,lord,sleep){
  h.children[1].material=smooth(BLACK);h.children[1].scale.setScalar(1.0);h.children[1].rotation.x=-1.3;
  
  for(const s of[-1,1]){const b=ball(0.045,0.15,0.13,BLACK);b.position.set(s*0.228,0.3,0.0);h.add(b)}
  const bn=ball(0.09,0.1,0.09,BLACK);bn.position.set(0,0.42,-0.215);h.add(bn);
  const MG=new THREE.Group();h.add(MG);if(sleep){MG.position.set(0,lord?-0.03:0.015,lord?0.24:0.13)}
  if(lord){const st=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.055,0.17,14),smooth(BLACK));st.position.set(0,0.58,-0.17);MG.add(st);
    for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(0.054,0.014,8,20),smooth(i===1?GOLD:0xd8483a));r.rotation.x=Math.PI/2;r.position.set(0,0.54+i*0.03,-0.17);MG.add(r)}
    const t=ball(0.1,0.085,0.075,BLACK);t.position.set(0,0.69,-0.17);MG.add(t)}
  else{const m=new THREE.Mesh(new THREE.CapsuleGeometry(0.03,0.32,6,14),smooth(BLACK));m.rotation.x=Math.PI/2-0.12;m.position.set(0,0.545,-0.05);MG.add(m);
    const r=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.014,8,20),smooth(0xffffff));r.position.set(0,0.53,-0.17);MG.add(r)}}
function jingasa(h){const c=new THREE.Mesh(new THREE.ConeGeometry(0.46,0.24,36),smooth(BLACK));c.position.y=0.47;h.add(c);
  const e=new THREE.Mesh(new THREE.TorusGeometry(0.455,0.014,8,44),smooth(0xb23a3a));e.rotation.x=Math.PI/2;e.position.y=0.355;h.add(e);
  const d=new THREE.Mesh(new THREE.CircleGeometry(0.06,24),basic(0xe8c050));d.position.set(0,0.47,0.245);d.rotation.x=-1.08;h.add(d);
  for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.26,0.03),lamb(0xb23a3a));b.position.set(s*0.235,0.22,0.06);b.rotation.z=-s*0.15;h.add(b)}}
function kabuto(h){const N=0x2c3350;const c=new THREE.Mesh(new THREE.SphereGeometry(0.29,40,20,0,Math.PI*2,0,Math.PI*0.5),smooth(N));c.position.y=0.31;c.scale.y=0.95;h.add(c);
  for(let i=0;i<3;i++){const k=new THREE.Mesh(new THREE.CylinderGeometry(0.3+i*0.04,0.34+i*0.04,0.075,36,1,true,Math.PI*0.3,Math.PI*1.4),new THREE.MeshLambertMaterial({color:i%2?0xb23a3a:N,side:THREE.DoubleSide}));k.position.set(0,0.3-i*0.065,-0.01);h.add(k)}
  const v=new THREE.Mesh(new THREE.TorusGeometry(0.292,0.022,10,40),smooth(GOLD));v.rotation.x=Math.PI/2;v.position.y=0.325;h.add(v);
  const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(0.2,0.08,0.2,0.42);s.quadraticCurveTo(0.25,0.36,0.3,0.4);s.quadraticCurveTo(0.3,0.02,0,-0.07);
  for(const q of[-1,1]){const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.02,bevelEnabled:false}),new THREE.MeshLambertMaterial({color:GOLD,side:THREE.DoubleSide}));m.scale.x=q;m.position.set(0,0.44,0.27);m.rotation.x=-0.12;h.add(m)}
  const b=ball(0.05,0.05,0.03,0xd8483a);b.position.set(0,0.43,0.29);h.add(b);
  const tp=ball(0.035,0.035,0.035,GOLD);tp.position.set(0,0.6,0);h.add(tp)}
// 가상 문양: 丸に眠り猫
const EMB=canvasTex(160,160,(x,w,h)=>{x.fillStyle='#e8c050';x.beginPath();x.arc(80,80,76,0,7);x.fill();x.strokeStyle='#7a2a24';x.lineWidth=7;x.beginPath();x.arc(80,80,64,0,7);x.stroke();
  x.fillStyle='#7a2a24';x.beginPath();x.ellipse(80,90,40,31,0,0,7);x.fill();for(const s of[-1,1]){x.beginPath();x.moveTo(80+s*38,86);x.lineTo(80+s*34,40);x.lineTo(80+s*8,64);x.fill()}
  x.strokeStyle='#e8c050';x.lineWidth=5;x.lineCap='round';for(const s of[-1,1]){x.beginPath();x.arc(80+s*17,86,8,0.2,Math.PI-0.2);x.stroke()}x.beginPath();x.arc(75,102,5,0,Math.PI);x.stroke();x.beginPath();x.arc(85,102,5,0,Math.PI);x.stroke()});
const ROBE=[0x3f67a8,0x3f8a72,0x4a5f9a,0x9a4a6a,0x4a7f9a];
const UNDER=[0xdfe6f2,0xe2efe6,0xe6e2f2,0xf4e2e8,0xe0eef2];
function bar(ax,ay,bx,by,w,z,c){const l=Math.hypot(bx-ax,by-ay);const m=new THREE.Mesh(new THREE.BoxGeometry(w,l,0.02),lamb(c));m.position.set((ax+bx)/2,(ay+by)/2,z);m.rotation.z=Math.atan2(by-ay,bx-ax)-Math.PI/2;return m}
// 옷깃 右前: 입은 사람의 왼쪽(+x) 깃이 위에 덮임 → 정면에서 y자
function eri(u,c,skin){const g=new THREE.Group();const s=new THREE.Shape();s.moveTo(-0.12,0.645);s.lineTo(0.12,0.645);s.lineTo(0,0.45);const k=new THREE.Mesh(new THREE.ShapeGeometry(s),lamb(skin));k.position.z=0.164;g.add(k);
  g.add(bar(-0.14,0.66,0.03,0.4,0.065,0.168,c));g.add(bar(0.14,0.66,-0.12,0.24,0.065,0.18,c));
  const n=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.03,8,24,Math.PI),lamb(c));n.rotation.x=-Math.PI/2;n.position.y=0.645;g.add(n);u.hip.add(g);return g}
function person(r,o={}){ // o.kind: king/off/reb/lead, o.sleep: 잠옷
  const k=o.kind,ri=Math.floor(r()*5),arm=k==='reb'||k==='lead';const skin=o.skin??0xebb995;
  const main=o.col??(k==='king'?0xc8372f:k==='off'?ROBE[ri]:k==='lead'?0x2c3350:0x4a4f63);
  const cloth=k==='off'?(o.sleep?ROBE[ri]:UNDER[ri]):main;
  const p=addFace(makePerson(r,{shirt:cloth,pants:arm?0x2f3040:main}));const u=p.userData,h=u.head;
  h.children[0].material=smooth(skin);u.arms.forEach(a=>{a.children[1].material=lamb(skin);a.children[0].scale.set(1.5,1,1.4);a.children[1].scale.setScalar(1.15)});
  if(!arm)u.legs.forEach(l=>l.children[1].material=lamb(0xfaf8f2)); // 白足袋
  if(arm){h.children[1].material=smooth(BLACK);h.children[1].rotation.x=-0.85;if(k==='lead')kabuto(h);else jingasa(h)}else mage(h,skin,k==='king',o.sleep);
  const hk=k==='king'?0x39406a:main; // 袴
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(0.27,arm?0.38:0.44,arm?0.42:0.74,14,1),lamb(arm?main:hk));sk.scale.z=0.8;sk.position.y=arm?-0.17:-0.34;u.hip.add(sk);u.skirt=sk;
  if(!arm&&!o.sleep){for(const x of[-0.2,-0.07,0.07,0.2]){const f=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.62,0.01),lamb(k==='king'?0x2b3052:new THREE.Color(main).multiplyScalar(0.72).getHex()));f.position.set(x,-0.34,0.292);f.rotation.x=-0.18;u.hip.add(f)}}
  const belt=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.08,0.36),lamb(k==='king'?GOLD:k==='off'?new THREE.Color(main).multiplyScalar(0.7).getHex():0xb23a3a));belt.position.y=0.1;u.hip.add(belt);
  eri(u,o.sleep?(k==='king'?GOLD:0xf6e3b0):arm?0xb23a3a:k==='king'?0xf6e3b0:0xffffff,skin);
  if(k==='king'&&!o.sleep){ // 羽織(앞섶) + 문양 둘
    for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.72,0.03),lamb(0xb02e28));f.position.set(s*0.2,0.3,0.178);u.hip.add(f);const e=new THREE.Mesh(new THREE.PlaneGeometry(0.15,0.15),new THREE.MeshBasicMaterial({map:EMB,transparent:true}));e.position.set(s*0.2,0.5,0.196);u.hip.add(e)}
    const hm=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.022,0.02),lamb(0xfaf0dc));hm.position.set(0,0.3,0.2);u.hip.add(hm);const kn=ball(0.032,0.032,0.025,0xfaf0dc);kn.position.set(0,0.3,0.21);u.hip.add(kn);for(const q of[-1,1])u.hip.add(bar(0,0.3,q*0.035,0.17,0.018,0.205,0xfaf0dc))}
  if(k==='off'&&!o.sleep){ // 裃(肩衣)
    const mk=v=>{const s=new THREE.Shape();s.moveTo(-0.52,0.64);s.lineTo(-0.14,0.7);if(v)s.lineTo(0,0.12);s.lineTo(0.14,0.7);s.lineTo(0.52,0.64);s.lineTo(0.27,0.1);s.lineTo(-0.27,0.1);return new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.02,bevelEnabled:false}),lamb(main))};
    const f=mk(1);f.position.z=0.185;u.hip.add(f);const b=mk(0);b.position.z=-0.21;u.hip.add(b);
    for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.02,0.4),lamb(main));t.position.set(s*0.33,0.672,0);t.rotation.z=-s*0.15;u.hip.add(t);const e=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),basic(0xffffff));e.position.set(s*0.24,0.5,0.208);u.hip.add(e)}}
  if(arm){const A=k==='lead'?0x39426a:0x5a6078,B=k==='lead'?0xc9a64a:0x7f869e; // 胴·草摺·袖
    for(let j=0;j<4;j++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.09,0.42),lamb(j%2?A:B));d.position.set(0,0.18+j*0.095,0);u.hip.add(d)}
    for(let i=0;i<4;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.24,0.03),lamb(i%2?A:B));d.position.set(-0.24+i*0.16,-0.08,0.26);d.rotation.x=-0.15;u.hip.add(d)}
    u.arms.forEach((a,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.3,0.27),lamb(B));m.position.set((i?1:-1)*0.13,-0.14,0);a.add(m);const n=new THREE.Mesh(new THREE.BoxGeometry(0.065,0.05,0.275),lamb(0xb23a3a));n.position.set((i?1:-1)*0.13,-0.14,0);a.add(n)})}
  if(k==='lead'){const bd=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.17,12),smooth(BLACK));bd.rotation.x=Math.PI;bd.position.set(0,0.0,0.2);h.add(bd);
    for(const s of[-1,1]){const m=ball(0.055,0.014,0.012,BLACK);m.position.set(s*0.055,0.2,0.247);m.rotation.z=-s*0.35;h.add(m)}}
  u.br=[];for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.02,0.015),basic(0x1a1a1a));b.position.set(s*0.095,0.32,0.232);h.add(b);u.br.push(b)}
  brow(p,0);return p}
// ---------- 燭台·行灯 ----------
function stand(scene,x,y,z,L=true,s=1){const g=new THREE.Group();const k=lamb(0x2c2430);const p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,y,10),k);p.position.y=-y/2;g.add(p);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.24,0.06,20),k);b.position.y=-y+0.03;g.add(b);const d=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.09,0.05,20),smooth(GOLD));g.add(d);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.04,0.26,14),smooth(0xfff6e2));c.position.y=0.15;g.add(c);
  const f1=new THREE.Mesh(new THREE.ConeGeometry(0.055,0.2,10),basic(0xff9a3a));f1.position.y=0.38;g.add(f1);const f2=new THREE.Mesh(new THREE.ConeGeometry(0.032,0.13,10),basic(0xffe9a0));f2.position.set(0,0.36,0.03);g.add(f2);
  const gl=glowSprite('rgba(255,180,90,1)',1.7);gl.position.y=0.38;gl.material.opacity=0.6;g.add(gl);let l=null;if(L){l=new THREE.PointLight(0xffa552,7,9,1.4);l.position.y=0.5;g.add(l)}
  g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);g.userData={f1,f2,gl,l,ph:x*3+z};return g}
function andon(scene,x,y,z,s=1){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.62,0.4),basic(0xffe2a6));p.position.y=0.42;g.add(p);const w=lamb(0x4a2e22);for(const a of[-1,1])for(const b of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.045,0.85,0.045),w);l.position.set(a*0.21,0.42,b*0.21);g.add(l)}
  for(const q of[0.1,0.42,0.74])for(const a of[-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.025,0.03),w);m.position.set(0,q,a*0.21);g.add(m);const n=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.025,0.42),w);n.position.set(a*0.21,q,0);g.add(n)}
  g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);return g}
// ---------- 다다미(2:1, 줄마다 반 칸 어긋나 열십자 이음 없음) ----------
const TATA=canvasTex(1024,1024,(x,w,h)=>{x.fillStyle='#cfc48a';x.fillRect(0,0,w,h);for(let i=0;i<256;i++){x.fillStyle=i%2?'rgba(120,120,50,.10)':'rgba(255,250,200,.12)';x.fillRect(0,i*4,w,2)}
  x.fillStyle='rgba(190,200,120,.25)';x.fillRect(0,512,512,512);x.fillStyle='rgba(150,130,60,.35)';x.fillRect(0,0,6,512);x.fillRect(w-6,0,6,512);x.fillRect(506,512,12,512);
  x.fillStyle='#3d5a4a';for(const y of[0,488,512,1000])x.fillRect(0,y,w,24);x.fillStyle='#c9b25a';for(const y of[11,499,523,1011])for(let i=0;i<32;i++)x.fillRect(i*32+12,y,8,3)});
function tatami(scene,w,d,y=0,z=0,x=0){const T=TATA.clone();T.needsUpdate=true;T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set(w/2.2,d/2.2);T.anisotropy=8;const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:T}));f.rotation.x=-Math.PI/2;f.position.set(x,y,z);scene.add(f);return f}
// ---------- 大広間 ----------
function gold(x,w,h){x.fillStyle='#e6bd58';x.fillRect(0,0,w,h);for(let i=0;i<w/64;i++)for(let j=0;j<h/64;j++){x.fillStyle=`rgba(${(i*7+j*13)%3?'255,235,160':'190,130,40'},${0.05+((i*31+j*17)%5)*0.025})`;x.fillRect(i*64,j*64,63,63)}}
function pine(x,cx,cy,s){x.fillStyle='#2f6a4a';for(const [a,b,r] of[[-60,12,46],[0,-14,60],[62,10,48],[-24,16,52],[30,18,50]]){x.beginPath();x.ellipse(cx+a*s,cy+b*s,r*s,r*0.5*s,0,0,7);x.fill()}x.fillStyle='#4f9468';for(const [a,b,r] of[[-60,2,36],[0,-26,46],[60,0,36]]){x.beginPath();x.ellipse(cx+a*s,cy+b*s,r*s,r*0.34*s,0,0,7);x.fill()}}
const MATSU=canvasTex(1600,900,(x,w,h)=>{gold(x,w,h);x.strokeStyle='#6a4632';x.lineCap='round';x.lineJoin='round';const L=(p,q)=>{x.lineWidth=q;x.beginPath();x.moveTo(...p[0]);for(let i=1;i<p.length;i++)x.quadraticCurveTo(...p[i]);x.stroke()};
  L([[760,900],[700,720,800,600],[900,500,820,340]],74);L([[790,620],[600,560,430,470]],40);L([[840,520],[1050,500,1210,390]],38);L([[830,420],[700,330,640,240]],28);L([[440,475],[330,460,240,380]],24);L([[1190,400],[1320,390,1400,300]],24);
  pine(x,250,360,1.6);pine(x,480,430,1.5);pine(x,640,225,1.6);pine(x,850,300,1.9);pine(x,1080,460,1.4);pine(x,1230,350,1.7);pine(x,1420,270,1.4);
  x.fillStyle='rgba(255,244,200,.55)';for(const [a,b,c] of[[160,700,150],[330,740,190],[1250,690,200],[1440,730,150]]){x.beginPath();x.ellipse(a,b,c,34,0,0,7);x.fill()}
  x.fillStyle='#4a2c20';x.fillRect(0,0,w,22);x.fillRect(0,h-26,w,26);for(let i=0;i<=4;i++)x.fillRect(i*w/4-(i===0?0:i===4?20:10),0,20,h);x.fillStyle='#d8a83a';for(let i=1;i<4;i++)for(const s of[-1,1]){x.beginPath();x.arc(i*w/4+s*44,520,13,0,7);x.fill()}});
const FUSU=canvasTex(512,512,(x,w,h)=>{gold(x,w,h);x.fillStyle='rgba(255,246,206,.6)';for(const [a,b,c] of[[120,150,110],[210,176,120],[390,330,120],[300,352,110]]){x.beginPath();x.ellipse(a,b,c,22,0,0,7);x.fill()}pine(x,390,150,0.9);pine(x,110,400,0.8);x.fillStyle='#4a2c20';x.fillRect(0,0,w,14);x.fillRect(0,h-16,w,16);x.fillRect(0,0,8,h);x.fillRect(w-8,0,8,h);x.fillRect(248,0,16,h)});
function fusuWall(scene,len,x,z,ry){const T=FUSU.clone();T.needsUpdate=true;T.wrapS=THREE.RepeatWrapping;T.repeat.set(Math.round(len/3.4),1);const g=new THREE.Group();
  const a=new THREE.Mesh(new THREE.PlaneGeometry(len,3.6),new THREE.MeshLambertMaterial({map:T}));a.position.y=1.8;g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(len,0.24,0.12),lamb(WOOD2));b.position.set(0,3.72,0.05);g.add(b);const c=new THREE.Mesh(new THREE.PlaneGeometry(len,9),lamb(0xeadcc0));c.position.y=8.3;g.add(c);
  g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);return g}
const TENJO=canvasTex(512,512,(x,w,h)=>{x.fillStyle='#b98a58';x.fillRect(0,0,w,h);x.fillStyle='#5a3624';for(let i=0;i<4;i++){x.fillRect(i*128,0,16,h);x.fillRect(0,i*128,w,16)}});
function beam(scene,x,y,z,len,ry=0,h=0.34){const b=new THREE.Mesh(new THREE.BoxGeometry(len,h,h),lamb(WOOD2));b.position.set(x,y,z);b.rotation.y=ry;scene.add(b)}
function hall(scene,o={}){const hw=o.hw||3.6;tatami(scene,hw*2+3.2,40,0,0);
  fusuWall(scene,hw*2+3.2,0,-7,0).position.y=0.72;{const m=new THREE.Mesh(new THREE.PlaneGeometry(6.4,3.6),new THREE.MeshLambertMaterial({map:MATSU}));m.position.set(0,2.5,-6.92);scene.add(m)}
  for(const s of[-1,1]){fusuWall(scene,40,s*(hw+1.6),13,-s*Math.PI/2);
    for(let z=-3.45;z<13;z+=4.2){const c=new THREE.Mesh(new THREE.BoxGeometry(0.34,5.2,0.34),lamb(WOOD));c.position.set(s*hw,2.6,z);scene.add(c)}
    beam(scene,s*hw,4.6,4,24,Math.PI/2)}
  beam(scene,0,4.6,-3.45,hw*2);
  {const T=TENJO.clone();T.needsUpdate=true;T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set((hw*2+3)/3.2,12);const c=new THREE.Mesh(new THREE.PlaneGeometry(hw*2+3.2,40),new THREE.MeshLambertMaterial({map:T}));c.rotation.x=Math.PI/2;c.position.set(0,5.3,6);scene.add(c)}
  // 中段·上段: 주군만 높은 자리
  const W=hw*2-0.36;[[0.36,-3.1],[0.72,-3.55]].forEach(([y,f])=>{const d=7+f;const b=new THREE.Mesh(new THREE.BoxGeometry(W,0.36,d),lamb(0x2e2028));b.position.set(0,y-0.18,f-d/2);scene.add(b);tatami(scene,W,d-0.12,y+0.005,f-d/2-0.06)});
  if(o.seat){const z=rbox(1.25,0.16,1.05,0.1,0x7a3a7a);z.position.set(0,0.8,-5.15);scene.add(z);
    const k=new THREE.Group();const t=rbox(0.22,0.12,0.75,0.05,0xd8a83a);t.position.y=0.5;k.add(t);for(const a of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.44,0.08),smooth(0x2e2028));l.position.set(0,0.22,a*0.27);k.add(l)}k.position.set(0.95,0.72,-5.05);scene.add(k)}}
// ---------- 寝所 ----------
const BYO=[0,1,2,3].map(i=>canvasTex(200,400,(x,w,h)=>{x.fillStyle='#4a2c20';x.fillRect(0,0,w,h);x.save();x.beginPath();x.rect(12,12,w-24,h-24);x.clip();x.translate(12,12);gold(x,w,h);x.translate(-12,-12);
  x.fillStyle='#7fb0c4';x.beginPath();x.moveTo(0,400);x.lineTo(0,300+i*8);x.quadraticCurveTo(100,250+(i%2)*40,200,308+i*8);x.lineTo(200,400);x.fill();x.strokeStyle='#e8f2f4';x.lineWidth=4;for(let k=0;k<3;k++){x.beginPath();x.moveTo(0,340+k*20);x.quadraticCurveTo(100,320+k*20,200,344+k*20);x.stroke()}
  pine(x,60+i*28,120+(i%2)*50,0.8);pine(x,130-i*14,215,0.6);x.restore()}));
function bedroom(scene,o={}){tatami(scene,20,13,0,3.56);{const e=new THREE.Mesh(new THREE.BoxGeometry(20,0.12,3.4),new THREE.MeshLambertMaterial({map:planks('#9a6a44','#8d5f3c')}));e.position.set(0,-0.055,-4.66);scene.add(e)}
  const W=lamb(o.wall??0xeadcc0),wd=lamb(WOOD2);const z=-3;
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(4,9),W);w.position.set(s*4.55,4.5,z);scene.add(w);const c=new THREE.Mesh(new THREE.BoxGeometry(0.22,5,0.22),wd);c.position.set(s*2.62,2.5,z);scene.add(c);
    const sw=new THREE.Mesh(new THREE.PlaneGeometry(14,9),W);sw.rotation.y=-s*Math.PI/2;sw.position.set(s*3.7,4.5,2);scene.add(sw);const nb=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.2,14),wd);nb.position.set(s*3.66,3.05,2);scene.add(nb)}
  const top=new THREE.Mesh(new THREE.PlaneGeometry(5.4,6),W);top.position.set(0,6.0,z);scene.add(top);const bm=new THREE.Mesh(new THREE.BoxGeometry(8,0.22,0.24),wd);bm.position.set(0,3.05,z);scene.add(bm);
  const ds=[];for(let i=0;i<4;i++){const d=doorP();d.position.set(-1.92+i*1.28,0,z);scene.add(d);ds.push(d)}
  for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.8,1.7,0.04),[wd,wd,wd,wd,new THREE.MeshLambertMaterial({map:BYO[i]}),wd]);b.position.set(-3.0,0.85,-1.9+i*0.72);b.rotation.y=Math.PI/2+(i%2?0.35:-0.35);scene.add(b)}
  andon(scene,2.6,0,-1.7,1.15);const gl=glowSprite('rgba(255,210,130,1)',2.4);gl.position.set(2.6,0.6,-1.4);gl.material.opacity=0.4;scene.add(gl);if(o.candle!==false){const L=new THREE.PointLight(0xffc070,5,8,1.3);L.position.set(2.2,1.3,-1.2);scene.add(L)}
  return ds}
// 膳(네모 옻칠 상)
function soban(){const g=new THREE.Group();const w=smooth(0x9a2f28),k=smooth(0x2a1c1c);const t=rbox(1.12,0.07,1.12,0.08,0x9a2f28);t.position.y=0.33;g.add(t);for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(1.14,0.09,0.05),k);a.position.set(0,0.39,s*0.56);g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.09,1.14),k);b.position.set(s*0.56,0.39,0);g.add(b);const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.3,0.8),k);l.position.set(s*0.42,0.15,0);g.add(l)}return g}
const plateR=(r,c)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(r,r*0.9,0.05,30),smooth(c));p.position.y=0.03;return p};
const DISH={
 'chazuke':(g,r)=>{g.add(bowl(0x3f6a8a,0.36));g.add(disc(0.3,0xd3dc9c));const m=ball(0.2,0.075,0.2,0xffffff);m.position.y=0.23;g.add(m);bits(g,r,14,0.12,0.3,[0x24382c],cub(0.09,0.012,0.022));const u=ball(0.05,0.045,0.05,0xd8483a);u.position.set(0,0.325,0);g.add(u);bits(g,r,10,0.24,0.24,[0xe8b04a,0x5fae5a],cub(0.03,0.02,0.03))},
 'soba':(g,r)=>{g.add(bowl(0x2f2a30));g.add(disc(0.28,0x9a6a44));for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(0.05+i*0.022,0.016,6,24),lamb(0xa8947a));m.rotation.x=Math.PI/2;m.position.y=0.27-i*0.01;g.add(m)}bits(g,r,12,0.12,0.29,[0x5fae5a,0x86c86a],c=>new THREE.Mesh(new THREE.TorusGeometry(0.025,0.01,6,10),lamb(c)))},
 'chirashi':(g,r)=>{g.add(bowl(0x2a1c1c,0.36));g.add(disc(0.3,0xfbf6ea));bits(g,r,16,0.24,0.23,[0xf6cf4a,0xf6dc7a],cub(0.13,0.015,0.03));bits(g,r,7,0.2,0.25,[0xf28a6a,0xe8604a],cub(0.1,0.03,0.07));bits(g,r,8,0.22,0.26,[0x5fae5a,0x7fc06a],c=>ball(0.03,0.02,0.03,c))},
 'unagi':(g,r)=>{const b=rbox(0.86,0.16,0.6,0.05,0x2a1c1c);b.position.y=0.08;g.add(b);const q=rbox(0.76,0.05,0.5,0.03,0xfbf6ea);q.position.y=0.17;g.add(q);for(const z of[-0.12,0.12]){const e=rbox(0.68,0.06,0.2,0.05,0x8a4420);e.position.set(0,0.22,z);g.add(e);for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.012,0.18),lamb(0x5a2814));l.position.set(-0.24+i*0.12,0.253,z);g.add(l)}}},
 'tempura':(g,r)=>{g.add(plateR(0.46,0xf4f6f4));for(let i=0;i<4;i++){const e=new THREE.Mesh(new THREE.CapsuleGeometry(0.06,0.36,6,12),smooth(0xf0bf5a));e.rotation.z=Math.PI/2;e.rotation.y=0.25;e.position.set(0,0.11+(i%2)*0.03,-0.2+i*0.13);g.add(e);const t=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.12,3),smooth(0xe8604a));t.rotation.z=-Math.PI/2;t.position.set(0.27,0.12+(i%2)*0.03,-0.27+i*0.13);g.add(t)}},
 'zoni':(g,r)=>{g.add(bowl(0x9a2f28,0.36));g.add(disc(0.3,0xe8d8a8));for(const [x,z] of[[-0.1,-0.04],[0.1,0.06]]){const m=rbox(0.18,0.07,0.18,0.05,0xffffff);m.position.set(x,0.25,z);g.add(m)}bits(g,r,4,0.2,0.27,[0xf28a3a],c=>new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.02,5),lamb(c)));bits(g,r,7,0.2,0.27,[0x5fae5a],cub(0.09,0.012,0.03))},
 'dengaku':(g,r)=>{g.add(plateR(0.46,0x3f6a5a));for(let i=0;i<3;i++){const x=-0.24+i*0.24;const t=rbox(0.18,0.1,0.42,0.03,0xfbf6ea);t.position.set(x,0.11,-0.04);g.add(t);const m=rbox(0.17,0.03,0.38,0.03,[0x8a4a24,0xb8702e,0x6f9a4a][i]);m.position.set(x,0.17,-0.04);g.add(m);const s=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.02,0.24),lamb(0xe0c48a));s.position.set(x,0.11,0.26);g.add(s)}},
 'nishime':(g,r)=>{g.add(bowl(0xeef2ee,0.38));bits(g,r,7,0.2,0.23,[0xb98a5a,0xa87848],c=>ball(0.08,0.06,0.08,c));bits(g,r,7,0.22,0.27,[0xf28a3a],c=>new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.03,5),lamb(c)));bits(g,r,5,0.2,0.28,[0xf4ead0],c=>new THREE.Mesh(new THREE.TorusGeometry(0.045,0.022,8,16),lamb(c)));bits(g,r,6,0.22,0.29,[0x5fae5a],cub(0.1,0.02,0.03))},
 'tai':(g,r)=>{g.add(plateR(0.5,0xe8f0f4));const m=ball(0.32,0.09,0.17,0xe8705a);m.position.set(-0.04,0.11,0);g.add(m);const b=ball(0.22,0.06,0.09,0xf6c0a8);b.position.set(-0.06,0.15,0.07);g.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(0.17,0.2,3),smooth(0xd8503e));t.rotation.z=Math.PI/2;t.scale.z=0.6;t.position.set(0.34,0.12,0);g.add(t);const f=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.2,3),smooth(0xd8503e));f.rotation.x=-Math.PI/2;f.scale.y=0.7;f.position.set(-0.02,0.12,-0.17);g.add(f);const e=ball(0.025,0.02,0.025,0x1a1a1a);e.position.set(-0.26,0.185,-0.02);g.add(e)},
 'dango':(g,r)=>{g.add(plateR(0.46,0x3a2a26));for(let j=0;j<3;j++){const z=-0.2+j*0.2;const s=new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.014,0.84,6),lamb(0xe0c48a));s.rotation.z=Math.PI/2;s.position.set(0.06,0.13,z);g.add(s);[0xf7b8c8,0xffffff,0xa8d08a].forEach((c,i)=>{const b=ball(0.1,0.09,0.1,c);b.position.set(-0.24+i*0.19,0.13,z);g.add(b)})}},
 'chawan':(g,r)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.2,0.4,30),smooth(0x5a8fb0));c.position.y=0.2;g.add(c);const y=new THREE.Mesh(new THREE.CylinderGeometry(0.245,0.245,0.02,30),smooth(0xf8dc7a));y.position.y=0.405;g.add(y);const e=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.03,8,16,4.4),smooth(0xf28a6a));e.rotation.x=Math.PI/2;e.position.set(-0.06,0.43,0);g.add(e);const n=ball(0.045,0.03,0.045,0xe8c040);n.position.set(0.1,0.43,0.05);g.add(n);bits(g,r,3,0.12,0.43,[0x5fae5a],cub(0.08,0.012,0.03))},
 'ohagi':(g,r)=>{g.add(plateR(0.46,0xf4f6f4));for(let i=0;i<5;i++){const a=i*1.257;const m=ball(0.15,0.11,0.12,i%2?0xd8b45a:0x5a2a34);m.position.set(Math.cos(a)*0.24,0.14,Math.sin(a)*0.24);m.rotation.y=-a;g.add(m)}},
};
function meal(name,r){const g=soban();const d=new THREE.Group();DISH[name](d,r);d.position.y=0.36;d.scale.setScalar(1.12);g.add(d);g.userData.d=d;return g}
function chochin(scene,x,y,z,s=1){const g=new THREE.Group();const b=ball(0.32,0.42,0.32,0xfff0c8);b.material=new THREE.MeshBasicMaterial({color:0xffe6b0});g.add(b);for(const q of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.08,24),smooth(0x2a1c1c));c.position.y=q*0.41;g.add(c)}for(let i=-3;i<=3;i++){const y=i*0.105,rr2=0.322*Math.sqrt(1-(y/0.43)**2);const t=new THREE.Mesh(new THREE.TorusGeometry(rr2,0.006,6,30),basic(0xd8a860));t.rotation.x=Math.PI/2;t.position.y=y;g.add(t)}
  const e=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.4),new THREE.MeshBasicMaterial({map:EMB,transparent:true}));e.position.z=0.34;g.add(e);const gl=glowSprite('rgba(255,200,110,1)',2);gl.material.opacity=0.35;g.add(gl);g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);return g}
