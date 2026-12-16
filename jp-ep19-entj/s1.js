// ---------- S1: 붕어빵 노점 → 명함 탑 → 한 달 뒤 골목 전체 붕어빵 가맹점 ----------
function fishMesh(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(0.15,16,10),smooth(0xd99a3a));b.scale.set(1,0.62,0.28);g.add(b);
  const tl=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.12,4),smooth(0xc98a2c));tl.rotation.z=Math.PI/2;tl.position.x=-0.17;tl.scale.z=0.35;g.add(tl);
  const e=sph(0.016,0x5a3510,0.09,0.03,0.04,g);for(let i=0;i<3;i++){const l=box(0.012,0.06,0.01,0xb5761f,-0.02+i*0.04,0,0.042,g)}return g}
function beanie(p,col=0xe5533f){const h=p.userData.head;const c=new THREE.Mesh(new THREE.SphereGeometry(0.275,32,16,0,Math.PI*2,0,Math.PI*0.5),smooth(col));c.position.y=0.27;h.add(c);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.07,32),smooth(0xffffff));band.position.y=0.29;h.add(band);const pm=sph(0.06,0xffffff,0,0.56,0,h,true);return c}
function scarf(p,col){const s=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.06,8,16),lamb(col));s.rotation.x=Math.PI/2;s.position.y=0.64;p.userData.hip.add(s);box(0.1,0.28,0.05,col,0.08,0.5,0.17,p.userData.hip)}
function snow(sc,r,n=260,area=[16,9,14],z0=0){const g=new THREE.BufferGeometry();const pos=new Float32Array(n*3);const base=[];for(let i=0;i<n;i++){base.push([(r()-0.5)*area[0],r()*area[1],z0+(r()-0.5)*area[2],r()])}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:0.07}));sc.add(pts);
  return t=>{base.forEach((b,i)=>{pos[i*3]=b[0]+Math.sin(t*0.8+b[3]*9)*0.2;pos[i*3+1]=((b[1]-t*0.7)%area[1]+area[1])%area[1];pos[i*3+2]=b[2]});g.attributes.position.needsUpdate=true}}
S[1]=()=>{
  bgEl.style.background='linear-gradient(#3e4f86,#8a8fc0 55%,#f0b9a8)';
  const r=rng(1911);
  const STORE=['세탁소','편의점','부동산','미용실','치킨','문구점','약국','분식','꽃집'];
  // ---- A: 노점 클로즈업 ----
  const A=new THREE.Scene();addLights(A,{sky:0xdfe4ff,ground:0x6a6070,hemi:1.35,dir:0.9,sun:0xffd9a8,dpos:[-3,8,6]});
  floorPlane(A,0x9a9aa8);
  // 뒤 골목 가게들(흐린 배경)
  for(let i=0;i<5;i++){const b=makeBuilding(r,3,5+r()*3,3,{lit:0.5});b.position.set(-6+i*3.1,b.position.y,-5);A.add(b)}
  const warm=glowSprite('rgba(255,190,110,1)',2.2);warm.material.opacity=0.6;warm.position.set(0.6,2.25,-0.2);A.add(warm);
  // 포장마차
  const cart=new THREE.Group();A.add(cart);cart.position.set(0,0,-0.4);
  box(2.0,0.9,0.9,0xd9483a,0,0.55,0,cart);box(2.04,0.08,0.95,0xf2f2f2,0,1.02,0,cart);
  for(const x of[-0.85,0.85])for(const z of[-0.35,0.35]){cyl(0.08,0.08,0.12,0x333333,x,0.08,z,cart,10)}
  for(const x of[-0.95,0.95])box(0.05,1.3,0.05,0xbbbbbb,x,1.7,-0.4,cart);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.08,1.5),lamb(0xffffff));roof.position.set(0,2.36,-0.1);roof.rotation.x=0.12;cart.add(roof);
  for(let i=0;i<6;i++){const st=box(0.4,0.3,0.04,i%2?0xffffff:0xd9483a,-1.0+i*0.4,2.2,0.62,cart)}
  const sign=signBoard(1.7,0.5,(x,w,h)=>{x.fillStyle='#fff6dc';rr(x,0,0,w,h,14);x.fill();x.strokeStyle='#9a2a1e';x.lineWidth=8;rr(x,6,6,w-12,h-12,10);x.stroke();
    txt(x,'붕어빵 3개 2,000원',w/2,h/2+3,h*0.42,'#9a2a1e')});sign.position.set(0,2.95,0.5);for(const a of[-0.7,0.7])box(0.04,0.4,0.04,0x9a2a1e,a,2.55,0.5,cart);cart.add(sign);
  // 붕어빵 틀 + 붕어빵
  const mold=new THREE.Group();mold.position.set(-0.35,1.08,0.05);cart.add(mold);box(0.9,0.05,0.5,0x2b2b30,0,0,0,mold);
  const lidG=new THREE.Group();lidG.position.set(0,0.03,-0.25);mold.add(lidG);box(0.9,0.04,0.5,0x3a3a40,0,0.02,0.25,lidG);
  const fishes=[];for(let i=0;i<4;i++){const f=fishMesh();f.rotation.x=-Math.PI/2;f.position.set(-0.3+i*0.2,0.04,0.02);f.scale.setScalar(0.85);mold.add(f)}
  const tray=[];for(let i=0;i<5;i++){const f=fishMesh();f.position.set(0.35+(i%3)*0.18,1.1+Math.floor(i/3)*0.06,0.12-(i%2)*0.08);f.rotation.set(-Math.PI/2,0,(i-2)*0.2);cart.add(f);tray.push(f)}
  const bag=box(0.22,0.3,0.12,0xe9d3a6,0.8,1.22,-0.15,cart);
  const stU=steam(cart,6,-0.55,1.15,0.15,r);
  // 사장님
  const boss=makePerson(r,{shirt:0x55606e});smileMouth(boss);beanie(boss);boss.position.set(0.3,0,-1.15);A.add(boss);
  box(0.46,0.5,0.04,0xf2efe6,0,0.25,0.17,boss.userData.hip);
  const bB=bT('ENTJ',{fs:60,size:0.0032});bB.position.set(0.3,2.15,-1.15);A.add(bB);
  const bBoss=bW('…!',{fs:64,size:0.0032});bBoss.position.set(0.3,2.15,-1.15);A.add(bBoss);
  // 손님 줄
  const Q=[[1.0,0.55],[1.7,0.35],[2.35,0.15],[3.0,-0.05]].map(([x,z],i)=>{const p=mkP(r,i,{shirt:[0x6c8ebf,0xc7a3c9,0x8cc9a0,0xe0c070][i]});smileMouth(p);scarf(p,[0xffd27a,0xff8a7a,0x9fd4ff,0xffffff][i]);
    p.position.set(x,0,z);p.rotation.y=Math.atan2(-0.2-x,0.45-z)+(i?0.25:0);A.add(p);
    const card=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.01,0.1),lamb(0xffffff));card.position.set(0,-0.66,0.08);card.visible=false;p.userData.arms[1].add(card);
    const b=bT('ENTJ',{fs:60,size:0.0030});b.position.set(x,2.12,z);A.add(b);return {p,card,b,x,z}});
  const hand=fishMesh();hand.scale.setScalar(0.8);hand.position.set(0,-0.66,0.12);hand.rotation.set(0,Math.PI/2,Math.PI/2);Q[0].p.userData.arms[0].add(hand);
  const bQ=bT('사장님, 이거 프랜차이즈 하시죠.',{fs:52,size:0.0026});bQ.position.set(0.9,2.3,0.55);A.add(bQ);
  const bWow=bW('!',{fs:70,size:0.0032});bWow.position.set(0.95,2.15,0.55);A.add(bWow);
  // 명함 탑
  const pile=[];for(let i=0;i<48;i++){const c=box(0.17,0.012,0.1,i%5?0xffffff:0xffe1dc,0.15+(r()-0.5)*0.03,1.075+i*0.013,0.2+(r()-0.5)*0.02,cart);c.rotation.y=(r()-0.5)*0.5;c.visible=false;pile.push(c)}
  const snA=snow(A,r,220,[12,6,10],0);
  const camA=new THREE.PerspectiveCamera(44,W/H,0.1,200);
  // ---- B: 한 달 뒤 골목 ----
  const B=new THREE.Scene();addLights(B,{sky:0xdfe4ff,ground:0x6a6070,hemi:1.4,dir:0.9,sun:0xffd9a8,dpos:[-3,8,6]});
  floorPlane(B,0x9a9aa8,80,120);const road=new THREE.Mesh(new THREE.PlaneGeometry(5,120),lamb(0x6a6e78));road.rotation.x=-Math.PI/2;road.position.y=0.01;B.add(road);
  const signs=[];let k=0;
  for(const s of[-1,1])for(let i=0;i<5;i++){const h=4.5+r()*3;const b=makeBuilding(r,3.2,h,3.4,{lit:0.4});b.position.set(s*4.4,b.position.y,4-i*3.8);B.add(b);
    const idx=k++;const sg=signBoard(2.8,0.7,(x,w,h2,on=false,n=0)=>{x.fillStyle=on?'#ff6b5a':'#e9e4da';rr(x,0,0,w,h2,14);x.fill();x.strokeStyle=on?'#ffd27a':'#b9b2a6';x.lineWidth=8;rr(x,4,4,w-8,h2-8,12);x.stroke();
      txt(x,on?`붕어빵 ${n}호점`:STORE[idx%STORE.length],w/2,h2/2+3,h2*0.5,on?'#fff':'#555')});
    sg.position.set(s*(4.4-1.6-1.0),2.6+(i%2)*0.5,4-i*3.8+1.2);sg.scale.setScalar(0.7);B.add(sg);box(0.06,0.06,0.06,0x555555,s*2.8,2.6,4-i*3.8+1.2,B);
    const gl=glowSprite('rgba(255,140,110,1)',1.6);gl.material.opacity=0.5;gl.position.copy(sg.position);gl.position.x-=s*0.2;gl.visible=false;B.add(gl);signs.push({sg,gl,idx,on:false})}
  // 본점 포장마차 + 네온 + 긴 줄
  const cart2=cart.clone();cart2.position.set(0,0,-6);cart2.scale.setScalar(1.15);B.add(cart2);
  const neon=signBoard(2.6,0.6,(x,w,h)=>{x.fillStyle='#2b1a2e';rr(x,0,0,w,h,16);x.fill();txt(x,'ENTJ 붕어빵 본점',w/2,h/2+3,h*0.52,'#ffd27a')});neon.position.set(0,3.4,-6);B.add(neon);
  const line=[];for(let i=0;i<14;i++){const p=mkP(r,i);p.position.set(0.9+(i%2)*0.35,0,-4.8+i*0.75);p.rotation.y=Math.PI;B.add(p);line.push(p)}
  const snB=snow(B,r,300,[14,10,30],-4);
  const camB=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const c1=chip('PM 6:30 · 골목 붕어빵 노점');
  const BITE=EV(1,'bite'),CARD=EV(1,'card'),CS=EV(1,'cards'),MON=EV(1,'month'),SG=EV(1,'signs');
  let mode='';
  return t=>{
    flash(t,MON-0.05,0.3);
    if(t<MON){
      stU(t);snA(t);
      lidG.rotation.x=t>EV(1,'flip')&&t<EV(1,'flip')+0.6?-Math.sin((t-EV(1,'flip'))/0.6*Math.PI)*1.6:0;
      const bk=clamp01((t-BITE)/0.3)*(1-clamp01((t-BITE-0.7)/0.3));
      const u=Q[0].p.userData;u.arms[0].rotation.x=-0.3-2.2*bk;u.arms[0].rotation.z=0.3*bk;hand.visible=t<BITE+0.35||t>BITE+0.9;
      if(t>BITE+0.35&&t<BITE+0.9)hand.scale.setScalar(0.8);
      u.head.rotation.x=t>BITE+0.7&&t<CARD?-0.12:0;
      // 명함 내밀기(살짝 숙이며 두 손)
      const ck=clamp01((t-CARD)/0.25);Q[0].card.visible=t>CARD;u.arms[1].rotation.x=-1.3*ck;u.hip.rotation.x=0.25*ck*(t<CS[0]?1:0.4);
      Q.forEach((q,i)=>{bub(q.b,t,0.25+i*0.08,BITE);if(i>0){const kk=clamp01((t-CS[i*2]+0.05)/0.25);q.card.visible=t>CS[i*2]-0.05;q.p.userData.arms[1].rotation.x=-1.3*kk}});
      bub(bB,t,0.3,BITE);bub(bWow,t,BITE+0.75,CARD-0.1);bub(bQ,t,CARD+0.05,CS[0]+0.3);bub(bBoss,t,CS[0]-0.2,MON);
      const n=Math.min(48,Math.round(48*clamp01((t-CARD+0.1)/(CS[CS.length-1]-CARD+0.6))));pile.forEach((c,i)=>c.visible=i<n);
      boss.userData.arms[1].rotation.x=t<CARD?-0.9-Math.max(0,Math.sin(t*4))*0.4:-0.6;
      if(t>CARD+0.4){c1.textContent=`받은 명함 ${Math.max(1,n)}장`}
      chipPop(c1,t,t>CARD+0.4?CARD+0.4:0.05);
      camA.position.set(-1.0+t*0.04,2.7,8.4-t*0.1);camA.lookAt(0.55,1.85,0);
      caption(1,t);renderer.render(A,camA);
    }else{
      snB(t);
      const nOn=SG.filter(s=>t>=s).length;
      signs.forEach((s,i)=>{const on=i<nOn;if(on!==s.on){s.on=on;s.sg.userData.redraw(on,[2,17,48,96,133,170,212,256,300,77][i])}s.gl.visible=on});
      line.forEach((p,i)=>{walkPose(p,0,0);p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*4+i))*0.02});
      const tt=t-MON;c1.textContent=t<SG[0]?'한 달 뒤':`붕어빵 1개 → 가맹점 ${Math.round(300*ease((t-SG[0])/(SG[SG.length-1]-SG[0]+0.3)))}호`;
      chipPop(c1,t,MON);
      camB.position.set(0,7.5-tt*0.25,12-tt*0.6);camB.lookAt(0,1.2,-6);
      caption(1,t);renderer.render(B,camB);
    }
  };
};
