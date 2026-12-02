// ---------- INTJ 좀비편 전용 ----------
const IB='#e3e8ff',IBF='#2a3570';
function bubI(p,text,o={}){return topB(bub(p,text,{y:o.y??2.3,bg:o.bg||IB,fg:o.fg||IBF,fs:o.fs||64,size:o.size||0.0026}))}
const IC=[0x3a3f55,0x4a4f6a,0x2f3448,0x5a5f78,0x3d4a5c,0x55506a,0x2c3e50,0x4b5563];
function glasses(p){const h=p.userData.head;const m=basic(0x1a1a22);
  for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.TorusGeometry(0.052,0.009,6,18),m);f.position.set(s*0.09,0.25,0.25);h.add(f)}
  const br=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.01,0.01),m);br.position.set(0,0.255,0.255);h.add(br);return p}
function brows(p){const h=p.userData.head;const a=[];for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.016,0.012),basic(0x1a1a1a));b.position.set(s*0.09,0.315,0.236);h.add(b);a.push(b)}p.userData.brows=a;return p}
function browTw(p,k,t){const B=p.userData.brows;if(!B)return;B[0].rotation.z=-0.35*k+Math.sin(t*40)*0.12*k;B[1].rotation.z=0.35*k-Math.sin(t*40)*0.12*k;B.forEach(b=>b.position.y=0.315-0.012*k)}
function intj(r,o={}){const p=addFace(makePerson(r,{shirt:o.shirt??pick(r,IC),pants:o.pants??0x2a2d3a,hair:o.hair}));setFace(p,false);if(o.glasses)glasses(p);brows(p);return p}
function hero(){const p=intj(rng(4242),{shirt:0x2f3550,pants:0x24263a,hair:0x1d1d24,glasses:true});return p}
function zm(r,o){const z=zombie(r,o);const h=z.userData.head;z.userData.zm=h.children[h.children.length-1];return z}
function mouthOpen(z,k){const m=z.userData.zm;m.scale.set(1+0.4*k,1+5*k,1);m.position.y=0.15-0.04*k}
function cut(el,t,ts){el.style.background=`rgba(255,255,255,${0.6*clamp01(1-(t-ts)/0.15)*(t>=ts?1:0)})`}
function card(text){const d=div('yr out',text);return d}
function face(p,tx,tz){p.rotation.y=Math.atan2(tx-p.position.x,tz-p.position.z)}
function lerpAng(a,b,k){let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*k}
function dashLine(sc,x0,z0,x1,z1,col=0x7d8cff,w=0.09){const g=new THREE.Group();const L=Math.hypot(x1-x0,z1-z0),n=Math.max(2,Math.floor(L/0.5));const segs=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,0.3),basic(col));m.rotation.x=-Math.PI/2;const k=(i+0.5)/n;m.position.set(x0+(x1-x0)*k,0.03,z0+(z1-z0)*k);m.rotation.z=-Math.atan2(x1-x0,-(z1-z0));g.add(m);segs.push(m)}
  sc.add(g);g.userData.segs=segs;return g}
function growDash(g,k){const s=g.userData.segs;s.forEach((m,i)=>m.visible=i<s.length*k)}
function polyDash(sc,pts,col,w){const gs=[];for(let i=0;i<pts.length-1;i++)gs.push(dashLine(sc,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],col,w));return gs}
function growPoly(gs,k){const n=gs.length;gs.forEach((g,i)=>growDash(g,clamp01(k*n-i)))}
function pathAt(pts,k){// 꺾은선 위 위치(0~1)
  let tot=0;const L=[];for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);L.push(l);tot+=l}
  let d=clamp01(k)*tot;for(let i=0;i<L.length;i++){if(d<=L[i]||i==L.length-1){const u=L[i]?Math.min(1,d/L[i]):0;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u,pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]]}d-=L[i]}}
function titleEls(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#a9b6ff;color:#1e2650">INTJ × ZOMBIES</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:${C_T}">was INTJ</div><div class="title3 out">and zombies attacked?</div>`);
  const E=['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s));
  return (t,TA)=>{const T0=0.0,out=clamp01((t-TA+0.25)/0.25),os=1-out;const [tag,t1,t2,t3]=E;
    tag.style.transform=`translateX(-50%) scale(${pop((t-T0)/0.3)*os})`;tag.style.opacity=os;
    t1.style.transform=`scale(${pop((t-T0-0.05)/0.3)*os})`;t1.style.opacity=clamp01((t-T0-0.05)/0.1)*os;
    t2.style.transform=`scale(${pop((t-T0-0.15)/0.3)*os})`;t2.style.opacity=clamp01((t-T0-0.15)/0.1)*os;
    t3.style.transform=`scale(${pop((t-T0-0.25)/0.3)*os})`;t3.style.opacity=clamp01((t-T0-0.25)/0.1)*os}}
function signTex(text,bg,fg,w=512,h=160,fs=88){return canvasTex(w,h,(c,W2,H2)=>{c.fillStyle=bg;c.fillRect(0,0,W2,H2);c.fillStyle=fg;c.font=`900 ${fs}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W2/2,H2/2+4)})}
function signPlane(sc,text,bg,fg,x,y,z,w,h,ry=0,fs=88){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:signTex(text,bg,fg,Math.round(160*w/h),160,fs)}));m.position.set(x,y,z);m.rotation.y=ry;sc.add(m);return m}

// ---------- 쇼핑몰 ----------
function mall(sc,r){
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshLambertMaterial({map:canvasTex(512,512,(c,w,h)=>{c.fillStyle='#d9d3e2';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,110,140,.25)';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,h);c.stroke();c.beginPath();c.moveTo(0,i*64);c.lineTo(w,i*64);c.stroke()}})}));
  fl.material.map.wrapS=fl.material.map.wrapT=THREE.RepeatWrapping;fl.material.map.repeat.set(8,8);fl.rotation.x=-Math.PI/2;sc.add(fl);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(60,14),lamb(0x6a6088));back.position.set(0,7,-14);sc.add(back);
  // 2층 바닥 + 유리 난간
  const up=new THREE.Mesh(new THREE.BoxGeometry(30,0.35,8),lamb(0xbdb4cc));up.position.set(0,4.2,-10);sc.add(up);
  const rail=new THREE.Mesh(new THREE.PlaneGeometry(30,1.0),new THREE.MeshBasicMaterial({color:0xbfe8ff,transparent:true,opacity:0.25,depthWrite:false}));rail.position.set(0,4.9,-6.02);sc.add(rail);
  const rt=new THREE.Mesh(new THREE.BoxGeometry(30,0.06,0.08),lamb(0xdfe3ea));rt.position.set(0,5.4,-6);sc.add(rt);
  // 2층 매장 불빛
  for(let i=-3;i<=3;i++){const s=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.6),basic(pick(r,[0xfff0c8,0xffd9e6,0xd9ecff,0xe6ffe0])));s.position.set(i*4.2,5.7,-13.9);sc.add(s)}
  // 에스컬레이터 (위 (0,4.2,-6.3) → 아래 (0,0,0.8))
  const top=new THREE.Vector3(0,4.2,-6.3),bot=new THREE.Vector3(0,0,0.8);const d=new THREE.Vector3().subVectors(bot,top);const L=d.length();const ang=Math.atan2(4.2,7.1);
  const es=new THREE.Group();es.position.copy(top).addScaledVector(d,0.5);es.rotation.x=ang;sc.add(es);
  const stepT=canvasTex(64,256,(c,w,h)=>{c.fillStyle='#8a8f9a';c.fillRect(0,0,w,h);c.fillStyle='#5d616c';for(let i=0;i<16;i++)c.fillRect(0,i*16,w,4)});stepT.wrapT=THREE.RepeatWrapping;stepT.repeat.set(1,4);
  const tread=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.12,L),[lamb(0x8a8f9a),lamb(0x8a8f9a),new THREE.MeshLambertMaterial({map:stepT}),lamb(0x8a8f9a),lamb(0x8a8f9a),lamb(0x8a8f9a)]);es.add(tread);
  for(const s of[-1,1]){const side=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.9,L),lamb(0x3d4150));side.position.set(s*0.82,0.4,0);es.add(side);
    const hr=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.08,L+0.4),lamb(0x1c1c24));hr.position.set(s*0.82,0.9,0);es.add(hr)}
  const under=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.6,L),lamb(0xc8c2d4));under.position.y=-0.4;es.add(under);
  // 1층 매장
  const shops=[['CAFE','#ffd9a8',-9,-2],['BOOKS','#c9e6ff',-9,4],['SALE','#ffc9d9',9,-2],['SHOES','#d9f2c9',9,4]];
  for(const [n,c,x,z] of shops){const b=new THREE.Mesh(new THREE.BoxGeometry(0.4,3.6,5),lamb(0xe9e4f0));b.position.set(x,1.8,z);sc.add(b);
    const f=new THREE.Mesh(new THREE.PlaneGeometry(4.4,2.6),basic(new THREE.Color(c).getHex()));f.position.set(x-Math.sign(x)*0.21,1.4,z);f.rotation.y=-Math.sign(x)*Math.PI/2;sc.add(f);
    signPlane(sc,n,'#2a2f55','#ffffff',x-Math.sign(x)*0.22,3.2,z,2.4,0.7,-Math.sign(x)*Math.PI/2,90)}
  // 천장 조명
  const glows=[];for(let i=-2;i<=2;i++)for(const z of[-3,3,8]){const g=glowSprite('rgba(255,244,214,1)',1.4);g.position.set(i*4,7.6,z);sc.add(g);glows.push(g)}
  const ceil=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(0x8a80a6));ceil.rotation.x=Math.PI/2;ceil.position.y=7.8;sc.add(ceil);
  return {top,bot,d,L,glows}
}
function gate(sc,r){// 1층 정문
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0xd9d3e2));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(40,10),lamb(0xe9e4f0));wall.position.set(0,5,-4);sc.add(wall);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(6,3.4),new THREE.MeshBasicMaterial({color:0x1b2240}));gl.position.set(0,1.7,-3.98);sc.add(gl);
  const doors=[];for(const s of[-1,1]){const dd=new THREE.Mesh(new THREE.PlaneGeometry(1.45,3.1),new THREE.MeshBasicMaterial({color:0xa8d8ff,transparent:true,opacity:0.35}));dd.position.set(s*0.75,1.6,-3.9);sc.add(dd);doors.push(dd)}
  for(const x of[-3.1,3.1,0]){const pl=new THREE.Mesh(new THREE.BoxGeometry(0.14,3.5,0.2),lamb(0x8a8f9a));pl.position.set(x,1.75,-3.9);sc.add(pl)}
  const s=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.0),new THREE.MeshBasicMaterial({map:signTex('FRONT EXIT','#1f8a4c','#ffffff',1024,220,124)}));s.position.set(0,4.1,-3.95);sc.add(s);
  const arrowM=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),new THREE.MeshBasicMaterial({map:signTex('▲','#00000000','#7fe0a0',256,256,220),transparent:true}));arrowM.rotation.x=-Math.PI/2;arrowM.position.set(0,0.02,-1.4);sc.add(arrowM);
  // 바깥 밤거리 불빛
  for(let i=0;i<6;i++){const g=glowSprite('rgba(255,214,150,1)',0.5);g.position.set(-2.4+i*1,1.2+(i%2)*0.6,-4.5);sc.add(g)}
  for(let i=-2;i<=2;i++){const g=glowSprite('rgba(255,244,214,1)',1.2);g.position.set(i*4,7.5,0);sc.add(g)}
  return {doors}
}

// ===== 0. 쇼핑몰: 에스컬레이터 좀비 떼(타이틀) → 비명 없이 각자 흩어짐 → 대피 방송 → 속마음 합창 → 텅 빈 정문 =====
function aptRoom(r){// 주인공 방 + 창밖 단지 마당
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xc8ceff,0x3a3450,1.25));
  const wm=lamb(0x6a6390),fm=lamb(0x8a7a66);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(6,6),fm);fl.rotation.x=-Math.PI/2;fl.position.set(1,0.01,0);sc.add(fl);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x3a3850));ground.rotation.x=-Math.PI/2;ground.position.y=-0.5;sc.add(ground);
  // 뒷벽(창문 구멍)
  const P=(w,h,x,y)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.12),wm);m.position.set(x,y,-3);sc.add(m)};
  P(1.4,3.4,-0.5,1.7);P(2.0,3.4,3.4,1.7);P(2.2,1.0,1.3,0.5);P(2.2,0.8,1.3,3.0);
  const frm=lamb(0xe8e4f0);for(const [w,h,x,y] of [[2.3,0.08,1.3,1.0],[2.3,0.08,1.3,2.6],[0.08,1.68,0.2,1.8],[0.08,1.68,2.4,1.8],[0.06,1.6,1.3,1.8]]){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.16),frm);m.position.set(x,y,-2.98);sc.add(m)}
  const lw=new THREE.Mesh(new THREE.BoxGeometry(0.12,3.4,6),wm);lw.position.set(-1.25,1.7,0);sc.add(lw);
  const dr=door3(sc,-1.17,-0.9,Math.PI/2);
  // 창밖: 단지 마당 + 맞은편 동 + 좀비 떼
  const opp=makeBuilding(r,16,12,4,{wall:'#4a4766',win:'#1c2036',lit:0.35});opp.position.set(1,opp.position.y-0.5,-22);sc.add(opp);
  for(let i=0;i<5;i++){const g=glowSprite('rgba(255,214,150,1)',1.2);g.position.set(-4+i*2.6,2.2,-10);sc.add(g)}
  const out=[];for(let i=0;i<14;i++){const z=zm(r);z.position.set(-3+r()*8,-0.5,-8-r()*8);sc.add(z);out.push({z,x0:z.position.x,z0:z.position.z,sp:0.4+r()*0.5})}
  const red=new THREE.PointLight(0xff4040,0,30,1.2);red.position.set(1,4,-12);sc.add(red);
  // 책상·스탠드·책
  const desk=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.08,0.8),lamb(0x8a6a4e));desk.position.set(1.2,0.78,-1.4);sc.add(desk);
  for(const x of[-0.72,0.72])for(const z of[-0.32,0.32]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.78,0.06),lamb(0x5a4636));l.position.set(1.2+x,0.39,-1.4+z);sc.add(l)}
  const lampG=glowSprite('rgba(255,226,170,1)',1.6);lampG.position.set(0.6,1.35,-1.55);sc.add(lampG);const lp=new THREE.PointLight(0xffd9a0,3,4,1.5);lp.position.set(0.6,1.4,-1.4);sc.add(lp);
  const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.5,8),lamb(0x333333));lb.position.set(0.6,1.05,-1.6);sc.add(lb);const ls=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.18,12,1,true),lamb(0xf2e2c2));ls.position.set(0.6,1.32,-1.58);sc.add(ls);
  for(let i=0;i<4;i++){const bk=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.32,0.24),lamb(pick(r,[0x4a55a8,0x8a3a3a,0x2f6f4f,0xd8b878])));bk.position.set(1.8+i*0.09,0.98,-1.62);sc.add(bk)}
  const H=hero();sitPose(H);H.position.set(1.2,-0.3,-2.15);H.rotation.y=0;sc.add(H);
  const ch=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.08,0.5),lamb(0x3a3f55));ch.position.set(1.2,0.46,-2.15);sc.add(ch);
  const bookO=new THREE.Group();for(const s of[-1,1]){const pg=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.02,0.3),lamb(0xf6f3ea));pg.position.set(s*0.11,0,0);pg.rotation.z=-s*0.18;bookO.add(pg);const cv=new THREE.Mesh(new THREE.BoxGeometry(0.23,0.012,0.31),lamb(0x4a55a8));cv.position.set(s*0.11,-0.016,0);cv.rotation.z=-s*0.18;bookO.add(cv)}
  bookO.position.set(1.2,1.0,-1.45);bookO.rotation.x=-0.6;sc.add(bookO);
  const bookC=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.05,0.31),lamb(0x4a55a8));bookC.position.set(1.2,0.84,-1.35);sc.add(bookC);bookC.visible=false;
  // 벽 스피커
  const spk=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.32,0.1),lamb(0xe8e4f0));spk.position.set(-0.5,2.85,-2.9);sc.add(spk);
  const gr=new THREE.Mesh(new THREE.CircleGeometry(0.11,16),basic(0x55556a));gr.position.set(-0.5,2.85,-2.84);sc.add(gr);
  const rings=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.012,6,24),new THREE.MeshBasicMaterial({color:0xffe066,transparent:true}));m.position.set(-0.5,2.85,-2.82);sc.add(m);return m});
  return {sc,H,dr,out,red,bookO,bookC,rings,lampG}
}
function aptSection(r){// 아파트 단면: 집집마다 책상 앞 INTJ
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xd8dcff,0x3a3450,1.3));const dl=new THREE.DirectionalLight(0xffffff,0.4);dl.position.set(2,6,8);sc.add(dl);
  const cols=3,rows=5,cw=2.4,chh=2.1,gx=0.35,gy=0.4,D=2.0;const Wt=cols*cw+(cols+1)*gx,Ht=rows*chh+(rows+1)*gy;
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x34324a));ground.rotation.x=-Math.PI/2;sc.add(ground);
  const sl=lamb(0xb8aec8);
  for(let rr=0;rr<=rows;rr++){const m=new THREE.Mesh(new THREE.BoxGeometry(Wt,gy,D+0.3),sl);m.position.set(0,rr*(chh+gy)+gy/2,-D/2);sc.add(m)}
  for(let c=0;c<=cols;c++){const m=new THREE.Mesh(new THREE.BoxGeometry(gx,Ht,D+0.3),sl);m.position.set(-Wt/2+gx/2+c*(cw+gx),Ht/2,-D/2);sc.add(m)}
  const roof=new THREE.Mesh(new THREE.BoxGeometry(Wt+0.4,0.3,D+0.6),lamb(0x8a80a6));roof.position.set(0,Ht+0.15,-D/2);sc.add(roof);
  const WC=[0xf4e6d2,0xdfe8f0,0xf0e2e8,0xe6eedd,0xf6ecd8];const rooms=[];
  const routes=['rope','roof','left','right','rope','stairs','roof','right','left','rope'];
  for(let c=0;c<cols;c++)for(let rr=0;rr<rows;rr++){
    const x=-Wt/2+gx+c*(cw+gx)+cw/2,y=gy+rr*(chh+gy);const wc=pick(r,WC);
    const box=new THREE.Mesh(new THREE.BoxGeometry(cw,chh,D),new THREE.MeshLambertMaterial({color:wc,side:THREE.BackSide,emissive:new THREE.Color(wc).multiplyScalar(0.25)}));box.position.set(x,y+chh/2,-D/2-0.15);sc.add(box);
    const dk=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.06,0.5),lamb(0x8a6a4e));dk.position.set(x,y+0.75,-0.7);sc.add(dk);
    const g=glowSprite('rgba(255,226,170,1)',0.7);g.position.set(x-0.4,y+1.05,-0.8);sc.add(g);
    const p=intj(r,{glasses:(c+rr)%2==0});sitPose(p);p.position.set(x,y-0.3,-1.2);p.rotation.y=0;sc.add(p);
    const bkk=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.05,0.31),lamb(pick(r,[0x4a55a8,0x8a3a3a,0x2f6f4f])));bkk.position.set(x,y+0.8,-0.65);sc.add(bkk);
    const b=topB(makeBubble('Bottleneck.',{bg:'#ffffff',fg:'#2a3570',fs:60,size:0.0046}));b.position.set(x,y+1.55,-0.4);sc.add(b);scaleBubble(b,0);
    const route=routes[(c*5+rr*3)%routes.length];
    rooms.push({p,b,x,y,route,c,rr,k:(c*7+rr*3)%5})}
  // 경로 점선(정면 xy 평면)
  rooms.forEach(q=>{const pts=[];const x=q.x,y=q.y+0.9,z=0.35;
    if(q.route=='rope')pts.push([x,y],[x+0.6,y],[x+0.6,0.1]);
    else if(q.route=='roof')pts.push([x,y],[x,Ht+0.4]);
    else if(q.route=='left')pts.push([x,y],[-Wt/2-1.2,y],[-Wt/2-1.2,0.1]);
    else if(q.route=='right')pts.push([x,y],[Wt/2+1.2,y],[Wt/2+1.2,0.1]);
    else pts.push([x,y],[x-0.7,y],[x-0.7,y-1.2],[x+0.5,y-1.2]);
    const col=pick(rng(q.c*13+q.rr),[0x8fa0ff,0x9fe0ff,0xc0a8ff,0xffd84d,0x7fe0a0]);const segs=[];
    for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1];const L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.floor(L/0.35));const g=new THREE.Group();const ss=[];
      for(let j=0;j<n;j++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.2,0.09),basic(col));const k=(j+0.5)/n;m.position.set(x0+(x1-x0)*k,y0+(y1-y0)*k,z);m.rotation.z=Math.atan2(y1-y0,x1-x0);g.add(m);ss.push(m)}
      sc.add(g);g.userData.segs=ss;segs.push(g)}
    q.dash=segs;q.pts=pts;growPoly(segs,0)});
  return {sc,rooms,Wt,Ht}
}
function gateJam(r){const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff6ee,0x6a6080,1.6));const G=gate(sc,r);
  sc.children.forEach(m=>{const g=m.geometry&&m.geometry.parameters;if(m.isMesh&&g&&((g.width===6&&g.height===3.4)||(g.width===40&&g.height===10)))m.visible=false});
  {const wm=lamb(0xe9e4f0);const L=new THREE.Mesh(new THREE.BoxGeometry(17,10,0.1),wm);L.position.set(-3-8.5,5,-4);sc.add(L);const R2=L.clone();R2.position.x=3+8.5;sc.add(R2);const T=new THREE.Mesh(new THREE.BoxGeometry(6,6.6,0.1),wm);T.position.set(0,3.4+3.3,-4);sc.add(T)}
  const zs=[];for(let i=0;i<16;i++){const z=zm(r);z.position.set(-2.4+(i%6)*0.95+(r()-0.5)*0.3,0,-4.3-Math.floor(i/6)*0.55);z.rotation.y=0;sc.add(z);zs.push(z)}
  const lit=new THREE.PointLight(0x9fe0a0,6,8,1.4);lit.position.set(0,2.5,-5.5);sc.add(lit);return {sc,G,zs}}

// ===== 0. 밤 아파트: 책 읽는 INTJ(타이틀) → 아파트 방송 '1층 정문으로 대피' → 현관문 쾅쾅 '으어어어!!' → 책 탁 → 단면 '…막히는데' → 집집마다 다른 탈출 경로 → 좀비만 낀 1층 정문 =====
S[0]=()=>{
  const E=EV(0);const r=rng(901);
  const R=aptRoom(r),X=aptSection(r),J=gateJam(r);
  const c1=cam(50),c2=cam(50),c3=cam(50);
  const title=titleEls();
  const vig=div('vig');const fl=div('flash');
  const c1a=div('chip2','Screams: <b>0</b>');c1a.style.top='300px';const c1b=div('chip2','Escape routes calculated: <b>312</b>');c1b.style.top='400px';
  const c2c=div('chip2','Followed instructions: <b>0</b>');c2c.style.top='300px';
  return t=>{
    const TB=E.bang,TC=E.close,TK=E.think,TS=E.esc,TG=E.gate,TA=at(0,'a2');
    bgEl.style.background='linear-gradient(#141228,#2c2648)';
    // 방
    R.out.forEach((q,i)=>{zPose(q.z,t,1);q.z.position.z=q.z0+t*q.sp;q.z.position.x=q.x0+Math.sin(t*0.7+i)*0.3});
    R.red.intensity=2+2*Math.sin(t*6);
    const H=R.H;sitPose(H);H.position.set(1.2,-0.3,-2.15);
    const u=H.userData;u.arms[0].rotation.x=-1.25;u.arms[1].rotation.x=-1.25;u.arms[0].rotation.z=0.25;u.arms[1].rotation.z=-0.25;u.head.rotation.x=0.35;u.head.rotation.y=0;
    if(t>=TC-0.25){const k=ease((t-TC+0.25)/0.25);u.head.rotation.x=0.35*(1-k);u.head.rotation.y=-0.5*k;}
    R.bookO.visible=t<TC;R.bookC.visible=t>=TC;
    const bangs=[...(E.early||[]),TB,TB+0.28,TB+0.62,TB+0.9,TB+1.35,TB+1.6];let bk=0;bangs.forEach(b=>{const d=t-b;if(d>=0&&d<0.2)bk=Math.max(bk,1-d/0.2)});
    R.dr.userData.d.rotation.y=0.05*bk*Math.sin(t*90);R.dr.position.x=-1.17+0.03*bk;
    const pa=t>=TA-0.4&&t<endOf(0,'a2',0.2);R.rings.forEach((m,i)=>{const ph=((t*1.6+i/3)%1);m.visible=pa;m.scale.setScalar(1+ph*2.2);m.material.opacity=1-ph});
    // 단면
    X.rooms.forEach((q,i)=>{const p=q.p;scaleBubble(q.b,(t>=TK+q.k*0.06&&t<TS)?pop((t-TK-q.k*0.06)/0.25):0);
      if(t<TS){sitPose(p);p.position.set(q.x,q.y-0.3,-1.2);p.rotation.y=0}
      else{const k=clamp01((t-TS-q.k*0.08)/1.4);standPose(p);walkPose(p,t*10,0.6);const [x,y]=polyAt(q.pts,ease(k));p.position.set(x,y-0.9-0.0,k>0?0.3:-1.2);p.rotation.y=k>0?(q.route=='left'?-Math.PI/2:q.route=='right'||q.route=='rope'?Math.PI/2:0):0}
      growPoly(q.dash,t>=TS?clamp01((t-TS-q.k*0.08)/0.7):0)});
    // 정문
    J.zs.forEach((z,i)=>{zPose(z,t,0);z.position.z=-4.3-Math.floor(i/6)*0.55+Math.sin(t*5+i)*0.06;z.userData.arms[0].rotation.x=-1.6;z.userData.arms[1].rotation.x=-1.6});
    J.G.doors.forEach((d,i)=>d.position.z=-3.9+Math.sin(t*14+i)*0.015);
    title(t,E.chime+0.5);
    let S2,C;const shk=bk*0.05;
    if(t<TB){S2=R.sc;C=c1;const k=ease(t/TB);C.position.set(0.2+shk,1.75,2.9-k*0.9);C.lookAt(1.05,1.45,-2.2)}
    else if(t<TC-0.15){S2=R.sc;C=c1;C.position.set(1.4+shk*2,1.6,1.1);C.lookAt(-1.15,1.35,-0.9)}
    else if(t<TK){S2=R.sc;C=c1;C.position.set(1.0,1.5,0.2);C.lookAt(1.2,1.0,-1.5)}
    else if(t<TG){S2=X.sc;C=c2;const k=ease(clamp01((t-TK)/1.2));C.position.set(0,6.4,17-k*1.5);C.lookAt(0,6.2,0)}
    else{S2=J.sc;C=c3;const k=(t-TG)/2;C.position.set(0,1.9,6.2-k*0.5);C.lookAt(0,2.0,-3.5)}
    cut(fl,t,[TB,TC-0.15,TK,TG].filter(x=>t>=x).pop()??-9);
    vig.style.opacity=t<TC?(0.25+0.6*beatPulse(0,t)):0;
    chipPop(c1a,t,E.chip1);chipPop(c1b,t,E.chip1+0.3);if(t<E.chip1||t>=TG){c1a.style.opacity=0;c1b.style.opacity=0}
    chipPop(c2c,t,E.chip2);if(t<E.chip2)c2c.style.opacity=0;
    caption(0,t);renderer.render(S2,C);
  };
};
function polyAt(pts,k){const r=pathAt(pts,k);return [r[0],r[1]]}

// ---------- 옷 가게 ----------
function rack(sc,x,z,r,ry=0){const g=new THREE.Group();const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,2.2,8),lamb(0xc0c4cc));bar.rotation.z=Math.PI/2;bar.position.y=1.7;g.add(bar);
  for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.7,8),lamb(0xc0c4cc));l.position.set(s*1.1,0.85,0);g.add(l)}
  for(let i=0;i<7;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.8,0.5),lamb(pick(r,[0xe8a8a8,0xa8c8e8,0xf2d28a,0xb8e0b0,0xd0b8e8,0xf2f2f2])));c.position.set(-0.9+i*0.3,1.25,0);g.add(c)}
  g.position.set(x,0,z);g.rotation.y=ry;sc.add(g);return g}
function mannequin(sc,x,z,ry){const p=makePerson(rng(77+x*10|0),{shirt:0xf0ece6,pants:0xf0ece6,hair:0xf0ece6});p.userData.head.children.forEach(m=>{m.material=smooth(0xf2eee8)});p.position.set(x,0,z);p.rotation.y=ry;
  const base=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.05,16),lamb(0x8a8f9a));base.position.set(x,0.025,z);sc.add(base);sc.add(p);return p}

// ===== 1. 기둥 뒤 주인공, 지그재그 좀비 → 무능함 참기 1·2·3초 → "왼쪽으로 돌면 3초 빨라요" → 진짜 빨리 옴 → "…아." 도주 =====
S[1]=()=>{
  const E=EV(1);const r=rng(911);
  setSky('#2a2440','#3f3658');
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff6ee,0x6a6080,1.8));const dl=new THREE.DirectionalLight(0xffffff,0.6);dl.position.set(4,8,6);sc.add(dl);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0xe3d9cc));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(40,8),lamb(0xf0dfe6));bw.position.set(0,4,-5.5);sc.add(bw);
  signPlane(sc,'SALE 50%','#e2557a','#ffffff',-1.5,3.0,-5.4,2.6,0.8,0,100);
  rack(sc,-2.6,-3.6,r,0.1);rack(sc,1.8,-3.4,r,-0.2);rack(sc,-5.2,-2.0,r,0.6);
  const mq=[mannequin(sc,-1.35,1.25,0.6),mannequin(sc,-3.6,0.8,1.0),mannequin(sc,-0.7,-1.8,-0.4)];
  const pil=new THREE.Mesh(new THREE.BoxGeometry(0.8,6,0.8),lamb(0xd8d0e2));pil.position.set(0.1,3,0.9);sc.add(pil);
  const H=hero();H.position.set(0.75,0,0.9);H.rotation.y=-Math.PI/2;sc.add(H);
  const hb1=bubI(H,'Terrible pathing.',{fs:56,size:0.0022,y:2.35,bg:'#ffffff'});
  const Z=zm(r,{shirt:0x9a8a78});sc.add(Z);
  // 지그재그 경로: 마네킹에 부딪히고, 같은 길로 다시 돌아감
  const zig=[[-3.4,-2.2],[-2.0,2.05],[-1.7,1.7],[-2.7,-0.6],[-1.0,-1.7],[-2.9,0.1],[-1.2,1.0],[-2.6,-0.9]];
  const ZV=0.222;const p0=pathAt(zig,Math.min(0.98,(E.lean-0.3)*ZV));const shortcut=[[p0[0],p0[1]],[-1.7,2.3],[-0.15,1.5]];
  const dsh=polyDash(sc,shortcut,0x7d8cff,0.16);growPoly(dsh,0);
  const cam1=cam(50);
  const vig=div('vig');const flash=div('flash');
  const cnt=div('chip2','Tolerating incompetence: <b>1s</b>');cnt.style.top='300px';
  const ch=div('chip2','Zombie efficiency <b>+12%</b>');ch.style.top='300px';
  const lbl=topB(labelSprite('3 SEC FASTER',{fs:64,bg:'#7d8cff',fg:'#fff',size:0.0035}));lbl.position.set(-0.55,1.7,2.2);sc.add(lbl);
  return t=>{
    const TL=E.lean,TT=E.turnL,TA=E.arrive,TR=E.run,Tc=E.cnt;
    // 좀비
    zPose(Z,t,1);
    if(t<TT){const k=(t/ (TL-0.3));const lp=Math.min(0.98,Math.min(t,TL-0.3)*ZV);const [x,z,dx,dz]=pathAt(zig,lp);Z.position.set(x,0,z);Z.rotation.y=Math.atan2(dx,dz);
      if(t>TL-0.3){face(Z,H.position.x,H.position.z)}
      if(t>E.tilt){} }
    else{const k=clamp01((t-TT)/(TA-TT));const [x,z,dx,dz]=pathAt(shortcut,ease(k));Z.position.set(x,0,z);Z.rotation.y=Math.atan2(dx,dz);if(k>=1)face(Z,H.position.x,H.position.z)}
    // 좀비 머리 갸웃 (z3)
    const zt=at(1,'z3');if(t>zt-0.1&&t<TT)Z.userData.head.rotation.z=0.28+0.35*Math.sin(clamp01((t-zt)/0.4)*Math.PI/2);
    // 주인공
    standPose(H);
    if(t<TL){H.rotation.y=-Math.PI/2;H.position.set(0.75,0,0.9);browTw(H,t>Tc-0.6?clamp01((t-Tc+0.6)/0.3):0,t);H.userData.head.rotation.y=0}
    else if(t<TR){const k=ease((t-TL)/0.3);H.position.set(0.75-0.2*k,0,0.9+0.6*k);H.rotation.y=-Math.PI/2+0.1*k;browTw(H,t<TT?0.5:0,t)}
    else{const lt=t-TR;H.rotation.y=lerpAng(-Math.PI/2,Math.PI/2+0.3,ease(lt/0.2));walkPose(H,lt*12,0.8);const d=Math.max(0,lt-0.15)*4.5;H.position.set(0.55+d,0,1.5+d*0.3)}
    scaleBubble(hb1,0);
    growPoly(dsh,t>=at(1,'h2',0.7)?clamp01((t-at(1,'h2',0.7))/1.0):0);dsh.forEach(g=>g.visible=t<TA+0.2);
    scaleBubble(lbl,(t>=at(1,'h2',1.4)&&t<TA)?pop((t-at(1,'h2',1.4))/0.3):0);
    // 카메라 (주인공 어깨 너머 → 코앞 옆모습)
    if(t<TA){const k=ease(clamp01(t/TL));cam1.position.set(-0.5+k*0.1,2.2,7.6-k*0.5);cam1.lookAt(-0.55,1.4,0)}
    else if(t<TR+0.5){cam1.position.set(0.2,1.85,4.6);cam1.lookAt(0.2,1.72,1.5)}
    else{cam1.position.set(-0.4,2.2,7.4);cam1.lookAt(-0.3,1.4,0.5)}
    if(t>=TA&&t<TA+0.25){cam1.position.x+=Math.sin(t*80)*0.03}
    cut(flash,t,t>=TA?TA:-9);
    vig.style.opacity=t<TL?(0.2+0.6*beatPulse(1,t)):(t>=TA&&t<TR+0.5?0.55:0);
    if(t>=Tc&&t<TL){const n=1+Math.min(2,Math.floor((t-Tc)/0.5));cnt.innerHTML=`Tolerating incompetence: <b>${n}s…</b>`;cnt.style.opacity=1;cnt.style.transform=`translateX(-50%) scale(${0.9+0.1*pop(((t-Tc)%0.5)/0.15)})`}else cnt.style.opacity=0;
    chipPop(ch,t,E.chip);if(t<E.chip)ch.style.opacity=0;
    caption(1,t);renderer.render(sc,cam1);
  };
};

// ===== 2. '3일 후' 창문 쪽지 → 대형 맞춘 행군(효율 +N%) → 문이 '딸깍' 당겨져 열림 → "…저거, 내가 알려 준 건데." =====
S[2]=()=>{
  const E=EV(2);const r=rng(921);
  // A: 밤 아파트 + 쪽지 보는 좀비들
  const scA=new THREE.Scene();scA.add(new THREE.HemisphereLight(0xcfd6ff,0x3a3450,1.5));const dA=new THREE.DirectionalLight(0xffe6c8,0.6);dA.position.set(-4,8,6);scA.add(dA);
  const gA=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(0x4a4660));gA.rotation.x=-Math.PI/2;scA.add(gA);
  const bA=makeBuilding(r,14,14,3,{wall:'#6a6488',win:'#2a3050',lit:0.6});bA.position.set(0,bA.position.y,-4);scA.add(bA);
  const za=[];for(let i=0;i<6;i++){const z=zm(r);z.position.set(-3+i*1.2+(r()-0.5)*0.3,0,1.6+(i%2)*0.9);z.rotation.y=Math.PI;scA.add(z);za.push(z)}
  // B: 밤거리 행군
  const scB=new THREE.Scene();scB.add(new THREE.HemisphereLight(0xcfd6ff,0x3a3450,1.5));const dB=new THREE.DirectionalLight(0xffe6c8,0.7);dB.position.set(4,9,6);scB.add(dB);
  makeStreet(scB,r);
  const zb=[];for(let row=0;row<6;row++)for(let col=0;col<5;col++){const z=zm(r);z.position.set(-2.4+col*1.2,0,-row*1.5);scB.add(z);zb.push({z,row,col})}
  // C: 은신처 방 + 문
  const scC=new THREE.Scene();scC.add(new THREE.HemisphereLight(0xb8c0ff,0x30283f,1.2));const dC=new THREE.DirectionalLight(0xffffff,0.4);dC.position.set(2,6,5);scC.add(dC);
  roomBox(scC,{floor:0x5a5068,wall:0x4a4566,wall2:0x433e5c});
  scC.children.forEach(m=>{if(m.isMesh&&m.geometry.parameters&&m.geometry.parameters.width===14&&Math.abs(m.position.z+3)<0.01)m.position.z=-7});
  {const wm=lamb(0x4a4566);const L=new THREE.Mesh(new THREE.BoxGeometry(6.2,6,0.1),wm);L.position.set(0.4-0.7-3.1,3,-3);scC.add(L);const R=new THREE.Mesh(new THREE.BoxGeometry(6.2,6,0.1),wm);R.position.set(0.4+0.7+3.1,3,-3);scC.add(R);const T=new THREE.Mesh(new THREE.BoxGeometry(1.4,3.5,0.1),wm);T.position.set(0.4,2.5+1.75,-3);scC.add(T);
   const cor=new THREE.PointLight(0xa0ffb0,4,5,1.5);cor.position.set(0.4,2.2,-4.2);scC.add(cor);const cf=new THREE.Mesh(new THREE.PlaneGeometry(3,4),lamb(0x3a4a40));cf.rotation.x=-Math.PI/2;cf.position.set(0.4,0.005,-5);scC.add(cf)}
  const dr=door3(scC,0.4,-2.95,0);dr.children[0].visible=false;{const fm=lamb(0xf2f2f2);for(const x of[-0.68,0.68]){const st=new THREE.Mesh(new THREE.BoxGeometry(0.08,2.5,0.16),fm);st.position.set(x,1.25,0);dr.add(st)}const tp=new THREE.Mesh(new THREE.BoxGeometry(1.44,0.1,0.16),fm);tp.position.set(0,2.5,0);dr.add(tp)}
  const zc=[];for(let i=0;i<6;i++){const z=zm(r);z.position.set(0.05+(i%3)*0.35,0,-3.6-Math.floor(i/3)*0.7);scC.add(z);zc.push(z)}
  const H=hero();H.position.set(-1.4,0,-0.2);H.rotation.y=0.9;scC.add(H);
  const lampG=glowSprite('rgba(255,214,150,1)',1.8);lampG.position.set(-2.2,1.2,-1.5);scC.add(lampG);
  const hb=bubI(H,'I taught them that.',{fs:52,size:0.0026,y:2.3,bg:'#ffffff'});
  const cA=cam(50),cB=cam(55),cC=cam(48);
  const yr=card('3 days later');const flash=div('flash');const vig=div('vig');
  const notes=[['It says PULL,<br>not push.',90,330,-5],['Single file =<br>traffic jam.',470,560,4],['Arms forward<br>when you run.',150,790,-3]].map(([tx,x,y,rot])=>{const n=div('note',tx);n.style.left=x+'px';n.style.top=y+'px';n.dataset.rot=rot;return n});
  const ch=div('chip2','Zombie efficiency <b>+12%</b>');ch.style.top='260px';
  return t=>{
    const TM2=E.march,TD=E.door;
    yr.style.opacity=t<0.45?1:clamp01(1-(t-0.45)/0.1);
    let S2,C;
    if(t<TM2){S2=scA;C=cA;bgEl.style.background='linear-gradient(#1c1a33,#3a3458)';
      const k=t/TM2;C.position.set(0,1.6,9-k*0.8);C.lookAt(0,5.2,-4);
      za.forEach((z,i)=>{zPose(z,t,0);z.userData.head.rotation.x=-0.45;const nt=[E.n1,E.n2,E.n3][i%3]+0.4;if(t>nt&&t<nt+0.6)z.userData.head.rotation.x=-0.45+Math.sin((t-nt)/0.6*Math.PI*2)*0.25})}
    else if(t<TD){S2=scB;C=cB;bgEl.style.background='linear-gradient(#1c1a33,#3a3458)';
      const lt=t-TM2;zb.forEach(q=>{const z=q.z;walkPose(z,lt*6.3,0.45);const u=z.userData;u.arms[0].rotation.x=-1.5;u.arms[1].rotation.x=-1.5;u.head.rotation.z=0;z.position.z=6-q.row*1.5+lt*0.9-4;z.rotation.y=0});
      C.position.set(0,2.6,12);C.lookAt(0,1.6,0)}
    else{S2=scC;C=cC;bgEl.style.background='#14121f';
      const k=ease((t-TD-0.25)/0.6);dr.userData.d.rotation.y=1.5*k;
      zc.forEach(z=>{zPose(z,t,0);z.userData.arms[0].rotation.x=-1.5;z.userData.arms[1].rotation.x=-1.5;z.userData.head.rotation.z=0});
      standPose(H);H.userData.head.rotation.y=-0.3;
      const kc=ease((t-TD)/3);C.position.set(-2.6+kc*0.6,2.2,4.2-kc*0.6);C.lookAt(-0.3,1.5,-2.2)}
    notes.forEach((n,i)=>{const t0=[E.n1,E.n2,E.n3][i];const k=pop((t-t0)/0.25);n.style.transform=`rotate(${n.dataset.rot}deg) scale(${t>=t0?k:0})`;n.style.opacity=(t>=t0&&t<TM2)?1:0});
    const st=[[E.c1,'+12%'],[E.c2,'+340%'],[E.c3,'+2,700%']];let cur=null;st.forEach(([tt,v])=>{if(t>=tt)cur=[tt,v]});
    if(cur&&t<TD){ch.innerHTML=`Zombie efficiency <b>${cur[1]}</b>`;chipPop(ch,t,cur[0])}else if(t>=TD+0.3&&t>=at(2,'n5')){ch.innerHTML='Zombie efficiency <b>+2,700%</b>';ch.style.opacity=1;ch.style.transform='translateX(-50%) scale(1)'}else ch.style.opacity=0;
    scaleBubble(hb,0);
    cut(flash,t,[TM2,TD].filter(x=>t>=x).pop()??-9);
    vig.style.opacity=t>TD?(0.2+0.6*beatPulse(2,t)):0;
    caption(2,t);renderer.render(S2,C);
  };
};

// ===== 3. 포위 → 입 쩍 → "물어서 뭐 하실 건데요? 목표가 뭐예요?" → 10개년 계획표 배포 → "…괜찮네요." 인생 첫 칭찬 =====
S[3]=()=>{
  const E=EV(3);const r=rng(931);
  bgEl.style.background='#17141f';
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xcfd2ff,0x352d45,1.5));const dl=new THREE.DirectionalLight(0xffffff,0.7);dl.position.set(3,7,6);sc.add(dl);
  roomBox(sc,{floor:0x5a5068,wall:0x55507a,wall2:0x4a4566});
  const H=hero();H.position.set(-2.4,0,0);H.rotation.y=Math.PI/2;sc.add(H);
  const Z=[];for(let row=0;row<3;row++)for(let col=0;col<3;col++){const z=zm(r,row==0&&col==1?{shirt:0x9a8a78}:{});z.position.set(-0.9+row*1.15,0,-1.1+col*1.1);z.rotation.y=-Math.PI/2;sc.add(z);
    const docM=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.42,0.06),lamb(0x4a55a8));docM.position.set(0,0.62,0.42);docM.rotation.x=-0.9;z.userData.hip.add(docM);docM.visible=false;
    const sp=glowSprite('rgba(255,250,200,1)',0.35);sp.position.set(0,0.25,0.3);z.userData.head.add(sp);sp.visible=false;
    Z.push({z,row,col,docM,sp})}
  const lead=Z[1].z;
  // 주인공 손의 계획표
  const docTex=canvasTex(320,420,(c,w,h)=>{c.fillStyle='#f6f3ea';c.fillRect(0,0,w,h);c.fillStyle='#4a55a8';c.fillRect(0,0,26,h);c.fillStyle='#23284a';c.textAlign='center';c.font=`900 44px ${FONT}`;c.fillText('ZOMBIE',w/2+12,120);c.fillText('10-YEAR',w/2+12,180);c.fillText('PLAN',w/2+12,240);c.font=`800 28px ${FONT}`;c.fillStyle='#6a6f99';c.fillText('2027~2036',w/2+12,300)});
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.56,0.12),[lamb(0xe8e3d6),lamb(0xe8e3d6),lamb(0xe8e3d6),lamb(0xe8e3d6),new THREE.MeshLambertMaterial({map:docTex}),lamb(0xe8e3d6)]);hd.position.set(0,0.5,0.4);H.userData.hip.add(hd);hd.visible=false;
  const c1=cam(48);const vig=div('vig');const flash=div('flash');
  const goal=div('chip2','Zombie life goals: <b>none</b>');goal.style.top='300px';
  const pr=div('chip2','INTJ compliments: <b>1st ever</b>');pr.style.top='300px';
  const docEl=div('doc','<h2>2027 – 2036</h2><h1>ZOMBIE<br>10-YEAR PLAN</h1><ul><li>Year 1 · Optimize routes</li><li>Year 3 · Perfect formation</li><li>Year 10 · Find a purpose</li></ul><div class="thick"></div>');
  return t=>{
    const TC=E.cut,TDoc=E.doc,TH=E.hand,TRd=E.read,TLk=E.look,TSp=E.spark;
    Z.forEach((q,i)=>{const z=q.z;const adv=ease(clamp01(t/1.0));z.position.x=-0.9+q.row*1.15+(1-adv)*1.8;z.visible=!(i==2&&t>=TC&&t<TDoc);zPose(z,t,t<1.0?1:0);
      if(t>=E.tilt&&t<TDoc){const k=ease((t-E.tilt)/0.3);z.userData.head.rotation.z=(i%2?-0.45:0.45)*k+0.28*(1-k);z.userData.head.rotation.y=(q.col-1)*0.5*k}
      if(t>=TH){const k=ease((t-TH-q.row*0.12)/0.3);q.docM.visible=k>0.05;const u=z.userData;u.arms[0].rotation.x=-1.0*k-1.45*(1-k);u.arms[1].rotation.x=-1.0*k-1.45*(1-k);u.arms[0].rotation.z=0.3*k;u.arms[1].rotation.z=-0.3*k;u.head.rotation.z=0.28*(1-k);u.head.rotation.y=0;u.head.rotation.x=0.12+0.35*ease((t-TRd)/0.3)*(t<TLk?1:0.4)}
      q.sp.visible=t>=TSp;if(t>=TSp){const s=0.35+0.12*Math.sin(t*12+i);q.sp.scale.set(s,s,1)}
      mouthOpen(z,0)});
    // 맨 앞 좀비 입 쩍 + 몸 숙이기
    const mo=(t>=E.mouth&&t<TH)?ease((t-E.mouth)/0.5)*(t<E.tilt?1:Math.max(0,1-(t-E.tilt)/0.3)):0;mouthOpen(lead,mo);lead.userData.hip.rotation.x=0.25*mo;if(t>=E.mouth&&t<E.tilt)lead.userData.head.rotation.y=0.6*ease((t-E.mouth)/0.4);
    // 주인공
    standPose(H);H.userData.hip.position.y=0.8;
    if(t>=TDoc-0.2&&t<TH+0.4){const k=ease((t-TDoc+0.2)/0.3);hd.visible=true;const u=H.userData;u.arms[0].rotation.x=-1.0*k;u.arms[1].rotation.x=-1.0*k;u.arms[0].rotation.z=0.35*k;u.arms[1].rotation.z=-0.35*k}else hd.visible=false;
    if(t>=TLk){H.userData.head.rotation.y=Math.sin((t-TLk)*2)*0.35;H.userData.head.rotation.x=0.1}
    // 카메라
    if(t<TC){const k=ease(t/TC);c1.position.set(2.8-k*0.6,4.6-k*0.6,6.6-k*1.0);c1.lookAt(-0.6,1.1,-0.2)}
    else if(t<TDoc){const k=(t-TC)/8;c1.position.set(-1.65,1.82,3.4-k*0.3);c1.lookAt(-1.65,1.68,0)}
    else if(t<TLk){const k=ease((t-TDoc)/2);c1.position.set(2.4,4.2,6.2+k*0.4);c1.lookAt(-0.6,1.1,-0.2)}
    else{const k=(t-TLk)/3;c1.position.set(-1.6+k*0.1,2.6,5.4-k*0.3);c1.lookAt(0.1,1.35,-0.2)}
    vig.style.opacity=t<TC?(0.25+0.65*beatPulse(3,t)):0;
    cut(flash,t,[TC,TDoc,TLk].filter(x=>t>=x).pop()??-9);
    chipPop(goal,t,E.goal);if(t<E.goal||t>=TDoc)goal.style.opacity=0;
    const dk=t>=TDoc&&t<TH+0.2;docEl.style.opacity=dk?1:0;docEl.style.transform=`scale(${dk?pop((t-TDoc)/0.3):0}) rotate(-2deg)`;
    chipPop(pr,t,E.praise);if(t<E.praise)pr.style.opacity=0;
    caption(3,t);renderer.render(sc,c1);
  };
};

// ---------- 사무실 ----------
function desk(sc,x,z,r,post){const g=new THREE.Group();const tp=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.08,0.8),lamb(0xd8c8b0));tp.position.y=0.78;g.add(tp);
  for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.78,0.7),lamb(0x8a8f9a));l.position.set(s*0.7,0.39,0);g.add(l)}
  const mon=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.48,0.05),lamb(0x2a2d36));mon.position.set(0,1.16,-0.22);g.add(mon);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.68,0.41),basic(0x9fd0ff));scr.position.set(0,1.16,-0.194);g.add(scr);
  const st=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.18,0.06),lamb(0x2a2d36));st.position.set(0,0.88,-0.22);g.add(st);
  const kb=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.03,0.16),lamb(0xe6e6ea));kb.position.set(0,0.835,0.1);g.add(kb);
  let pm=null;if(post){pm=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.44),new THREE.MeshBasicMaterial({map:canvasTex(280,200,(c,w,h)=>{c.fillStyle='#fff3a6';c.fillRect(0,0,w,h);c.fillStyle='#3a3220';c.textAlign='center';c.font=`900 40px ${FONT}`;c.font=`900 36px ${FONT}`;c.fillText('GOAL:',w/2,72);c.fillText('1 more "not bad"',w/2,138)})}));pm.position.set(0.5,1.3,-0.18);pm.rotation.z=-0.08;g.add(pm)}
  const chair=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,0.5),lamb(0x3a3f55));chair.position.set(0,0.46,0.65);g.add(chair);
  g.position.set(x,0,z);sc.add(g);g.userData={scr,pm};return g}
function suit(z){const u=z.userData;u.hip.children[0].material=lamb(0x2c3352);u.arms.forEach(a=>a.children[0].material=lamb(0x2c3352));
  const tie=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.34,0.01),lamb(0xc0392b));tie.position.set(0,0.42,0.165);u.hip.add(tie);
  const col=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.08,0.01),lamb(0xf2f2f2));col.position.set(0,0.6,0.163);u.hip.add(col)}
function typePose(p,t,ph){const u=p.userData;u.arms[0].rotation.x=-1.2+Math.sin(t*22+ph)*0.06;u.arms[1].rotation.x=-1.2+Math.sin(t*22+ph+1.6)*0.06;u.arms[0].rotation.z=0.25;u.arms[1].rotation.z=-0.25}

// ===== 4. '1년 후' 사무실: 좀비 동료들 조용히 일함 → PM 6:00 주인공 정시 퇴근 → 밤 11시 좀비들만 야근 → 빈자리에 결재 서류 → 빌딩 풀백 =====
S[4]=()=>{
  const E=EV(4);const r=rng(941);
  const sc=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xffffff,0x8a8070,1.7);sc.add(hemi);const dl=new THREE.DirectionalLight(0xfff2dc,0.9);dl.position.set(-4,8,6);sc.add(dl);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0xbfc4cc));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(40,8),lamb(0xeef0f4));bw.position.set(0,4,-4.5);sc.add(bw);
  const win=[];for(let i=-3;i<=3;i++){const w=new THREE.Mesh(new THREE.PlaneGeometry(2.0,2.2),basic(0xbfe3ff));w.position.set(i*2.6,2.6,-4.48);sc.add(w);win.push(w)}
  const doorM=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2.3),lamb(0x8a6a5a));doorM.position.set(6.2,1.15,-4.47);sc.add(doorM);
  signPlane(sc,'EXIT','#1f8a4c','#fff',6.2,2.6,-4.46,0.9,0.32,0,100);
  const D=[],Zs=[];let myDesk=null,front=null;
  for(let row=0;row<3;row++)for(let col=0;col<3;col++){const x=-3+col*3,z=-2.6+row*2.4;const hero_=row==2&&col==1;const dk=desk(sc,x,z,r,row==2&&col==0);D.push(dk);
    if(hero_){myDesk=dk;continue}
    const zz=zm(r);suit(zz);sitPose(zz);zz.position.set(x,-0.3,z+0.6);zz.rotation.y=Math.PI;sc.add(zz);Zs.push({z:zz,ph:r()*6,dk,row,col});if(row==2&&col==0)front=Zs[Zs.length-1]}
  // 모니터가 카메라 반대쪽(-z)을 보도록 책상을 돌리지 않고 사람을 책상 앞(+z)에 앉힘 → 사람은 -z를 봄
  Zs.forEach(q=>q.z.rotation.y=Math.PI);
  const H=hero();sitPose(H);const hx=myDesk.position.x,hz=myDesk.position.z;H.position.set(hx,-0.3,hz+0.6);H.rotation.y=Math.PI;sc.add(H);
  const folder=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.04,0.48),lamb(0x4a55a8));sc.add(folder);folder.visible=false;
  // 바깥 빌딩
  const scB=new THREE.Scene();scB.add(new THREE.HemisphereLight(0xb8c0ff,0x30283f,1.3));
  const gB=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x2f2c40));gB.rotation.x=-Math.PI/2;scB.add(gB);
  const bld=makeBuilding(r,10,22,6,{wall:'#4a4766',win:'#1c2036',lit:0.92});bld.position.set(0,bld.position.y,-2);scB.add(bld);
  for(const x of[-14,13]){const b2=makeBuilding(r,8,14+r()*6,6,{wall:'#3d3a55',win:'#1c2036',lit:0.08});b2.position.set(x,b2.position.y,-6);scB.add(b2)}
  stars(scB,120,r,{w:120,y0:20,h:40,z:-60});
  const moon=glowSprite('rgba(255,246,214,1)',6);moon.position.set(12,32,-50);scB.add(moon);
  const c1=cam(50),cB=cam(50);
  const yr=card('1 year later');const flash=div('flash');
  const clk=div('clock','5:59 PM');
  const fin=div('chip2','Outbreak: year 1 · Bitten: <b>0</b>');fin.style.top='300px';
  const fin2=div('chip2','Compliments received: <b>still 1</b>');fin2.style.top='400px';
  const e1=div('endt1 out','Which type<br>is next?'),e2=div('endt2 out','Tell us in the comments');
  return t=>{
    const T6=E.six,TLv=E.leave,TO=E.out,TN=E.night,TF=E.folder,TP=E.pull;
    yr.style.opacity=t<0.45?1:clamp01(1-(t-0.45)/0.1);
    const night=t>=TN;
    bgEl.style.background=night?'#16142a':'#cfe6ff';
    hemi.intensity=night?1.0:1.7;dl.intensity=night?0.25:0.9;
    win.forEach(w=>w.material.color.set(night?0x1c2340:0xbfe3ff));
    Zs.forEach(q=>{const z=q.z;typePose(z,t,q.ph);z.userData.head.rotation.x=0.1;z.userData.head.rotation.z=0.12;
      // 주인공 퇴근할 때 고개 쭉 빼고 쳐다봄
      if(t>=TLv&&t<TN){const hx2=H.position.x-z.position.x,hz2=H.position.z-z.position.z;const yaw=Math.atan2(hx2,hz2)-Math.PI;const k=ease((t-TLv)/0.4);z.userData.head.rotation.y=Math.max(-1.3,Math.min(1.3,((yaw+Math.PI*3)%(Math.PI*2))-Math.PI))*k;z.userData.arms.forEach(a=>a.rotation.x=-0.6)}else z.userData.head.rotation.y=0;
      q.dk.userData.scr.material.color.set(night?0xa8f0c0:0x9fd0ff)});myDesk.userData.scr.material.color.set(night?0x2a2d36:0x9fd0ff);
    // 주인공
    if(t<TLv){sitPose(H);typePose(H,t,0);H.position.set(hx,-0.3,hz+0.6);H.rotation.y=Math.PI;H.visible=true}
    else if(t<TO+0.3){standPose(H);const lt=t-TLv;const k=ease(lt/0.3);H.position.y=-0.3*(1-k);
      const px=hx+(6.2-hx)*clamp01((lt-0.3)/1.0),pz=hz+0.6+(-4.0-(hz+0.6))*clamp01((lt-0.3)/1.0);H.position.x=px;H.position.z=pz;H.rotation.y=Math.atan2(6.2-hx,-4.0-hz-0.6);if(lt>0.3)walkPose(H,lt*8,0.5);H.visible=true}
    else H.visible=false;
    // 결재 서류
    if(night&&front){const k=ease(clamp01((t-TF+0.6)/0.6));folder.visible=t>=TF-0.6;const fz=front.z;
      if(t<TF){folder.position.set(fz.position.x+(hx-fz.position.x)*k,0.95+Math.sin(k*Math.PI)*0.2,fz.position.z-0.3+(hz-(fz.position.z-0.3))*k)}else folder.position.set(hx,0.84,hz+0.05)}
    let S2=sc,C=c1;
    if(t<TN){const k=ease(clamp01((t-0.5)/(TN-0.5)));c1.position.set(4.6-k*0.4,3.9,-3.9+k*0.3);c1.lookAt(-1.2,0.9,1.6)}
    else if(t<TF+0.5){const k=ease(clamp01((t-TN)/(TF+0.5-TN)));c1.position.set(-1.5,3.0-k*0.2,8.6-k*0.4);c1.lookAt(-1.5,1.0,2.2)}
    else if(t<TP){const k=ease(clamp01((t-TF-0.5)/0.8));c1.position.set(-1.5-k*0.8,2.8-k*0.9,8.2-k*3.9);c1.lookAt(-1.5-k*1.0,1.0+k*0.25,2.2-k*0.2)}
    else{S2=scB;C=cB;bgEl.style.background='linear-gradient(#0e0d1e,#2a2550)';const k=ease((t-TP)/2.4);cB.position.set(0,8+k*4,18+k*18);cB.lookAt(0,11,-2)}
    clk.textContent=t<T6?'5:59 PM':(night?'11:00 PM · Overtime':'6:00 PM');clk.style.opacity=(t>0.5&&t<TP)?1:0;clk.style.transform=`translateX(-50%) scale(${(t>=T6&&t<T6+0.3)||(t>=TN&&t<TN+0.3)?1.12:1})`;
    cut(flash,t,[TN,TP].filter(x=>t>=x).pop()??-9);
    chipPop(fin,t,E.chip);chipPop(fin2,t,E.chip+0.3);if(t<E.chip){fin.style.opacity=0;fin2.style.opacity=0}
    const eo=t>=E.end;[fin,fin2].forEach(x=>{if(eo)x.style.opacity=0});
    popEl(e1,t,E.end);popEl(e2,t,E.end+0.2);if(!eo){e1.style.opacity=0;e2.style.opacity=0}
    if(!eo)caption(4,t);else{const c=ui.querySelector('.cap');if(c)c.style.opacity=0}
    renderer.render(S2,C);
  };
};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
