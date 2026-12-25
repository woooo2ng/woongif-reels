// ---------- S2: 명절 거실 — 잔소리 맞교환 ----------
function floorSit(p){const u=p.userData;u.hip.position.y=0.32;u.legs.forEach((l,i)=>{l.rotation.x=-Math.PI/2;l.rotation.y=(i?-1:1)*0.95;l.scale.setScalar(0.8)});u.arms.forEach(a=>{a.rotation.x=-0.55;a.rotation.z=0})}
S[2]=()=>{
  bgEl.style.background='linear-gradient(#f7e3c4,#fbeedb)';
  const r=rng(2021);const sc=new THREE.Scene();addLights(sc,{hemi:1.5,dir:1.0,sun:0xfff0d8,dpos:[3,9,7]});
  // 장판 바닥 + 벽
  const fl=canvasPlane(14,12,30,(x,w,h)=>{x.fillStyle='#e9c78f';x.fillRect(0,0,w,h);x.strokeStyle='rgba(160,110,50,.25)';x.lineWidth=3;for(let i=0;i<14;i++){x.beginPath();x.moveTo(i*w/14,0);x.lineTo(i*w/14,h);x.stroke()}});
  fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-1);fl.material=new THREE.MeshLambertMaterial({map:fl.material.map});sc.add(fl);
  wallBox(sc,0xf3ead8,-3.2,14,6);box(14,0.15,0.25,0xb08a5a,0,0.08,-3.05,sc);
  // 창문 + 커튼
  const win=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.6),basic(0xbfe3ff));win.position.set(-2.4,2.6,-3.08);sc.add(win);box(2.6,0.1,0.1,0xffffff,-2.4,3.45,-3.05,sc);box(2.6,0.1,0.1,0xffffff,-2.4,1.78,-3.05,sc);box(0.08,1.7,0.1,0xffffff,-2.4,2.6,-3.05,sc);
  for(const x of[-3.75,-1.05])box(0.5,2.1,0.08,0xd98c8c,x,2.6,-3.0,sc);
  // 가족사진 액자 + 시계
  const ph=signBoard(1.3,0.95,(x,w,h)=>{x.fillStyle='#8a5a3c';x.fillRect(0,0,w,h);x.fillStyle='#cfe6ff';x.fillRect(w*0.08,h*0.1,w*0.84,h*0.8);
    for(let i=0;i<5;i++){x.fillStyle=['#f3cfae','#ebb995','#f3cfae','#dfa882','#f3cfae'][i];x.beginPath();x.arc(w*(0.2+i*0.15),h*(0.45+(i%2)*0.08),h*0.09,0,7);x.fill();x.fillStyle='#6c8ebf';x.fillRect(w*(0.2+i*0.15)-h*0.08,h*(0.55+(i%2)*0.08),h*0.16,h*0.22)}});
  ph.position.set(1.2,3.0,-3.08);sc.add(ph);
  
  // TV + 장식장
  box(2.2,0.6,0.5,0x9b6b4a,3.6,0.3,-2.6,sc);const tvS=box(1.8,1.05,0.08,0x222222,3.6,1.25,-2.55,sc);const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.65,0.92),basic(0x7fb7e0));scr.position.set(3.6,1.25,-2.5);sc.add(scr);
  const tvTx=signBoard(1.6,0.3,(x,w,h)=>{x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,w,h);txt(x,'Holiday movie',w/2,h/2,h*0.55,'#fff')});tvTx.position.set(3.6,0.95,-2.49);sc.add(tvTx);
  // 큰 화분
  cyl(0.25,0.2,0.45,0xd8b48a,-4.3,0.22,-2.3,sc);const lf=new THREE.Mesh(new THREE.IcosahedronGeometry(0.55,0),lamb(0x5f9e5f));lf.position.set(-4.3,0.9,-2.3);sc.add(lf);
  // 상(세로로 긴 상) + 명절 음식
  box(1.4,0.08,3.8,0x9b5a35,0,0.42,-0.5,sc);for(const a of[-0.6,0.6])for(const b of[-2.25,1.25])box(0.08,0.4,0.08,0x7a4527,a,0.2,b,sc);
  for(let i=0;i<4;i++){const pz=1.0-i*0.95;cyl(0.2,0.16,0.04,0xffffff,-0.3,0.48,pz,sc,20);for(let j=0;j<4;j++)cyl(0.065,0.065,0.025,0xf2c14e,-0.3+(j%2-0.5)*0.14,0.52+Math.floor(j/2)*0.02,pz+(Math.floor(j/2)-0.5)*0.11,sc,10);
    cyl(0.19,0.16,0.04,0xffffff,0.3,0.48,pz-0.2,sc,20);for(let j=0;j<6;j++){const s=sph(0.045,[0xffffff,0x9fd39a,0xf7b7c4][j%3],0.3+(j%3-1)*0.08,0.53,pz-0.2+(j>2?0.06:-0.05),sc,true);s.scale.set(1.3,0.8,1)}}
  sph(0.09,0xe23b4a,0.05,0.55,0.55,sc,true);sph(0.1,0xf2dc8a,-0.05,0.55,-1.3,sc,true);
  for(let i=0;i<6;i++)cyl(0.045,0.04,0.1,0xf4e8c8,(i%2?0.55:-0.55),0.51,1.0-Math.floor(i/2)*1.0,sc,10);
  // 사람: 왼쪽 줄 어른들, 오른쪽 줄 조카들 (상을 사이에 두고 마주 봄)
  function fam(x,z,ry,o={}){const p=o.w?mkWoman(r,o):makePerson(r,o);sc.add(p);floorSit(p);p.position.set(x,0,z);p.rotation.y=ry;
    box(0.6,0.06,0.6,o.cush||0xd9534f,x,0.03,z,sc);smileMouth(p);talkMouth(p);return p}
  const L=Math.PI/2-0.35,R=-Math.PI/2+0.35;
  const U=fam(-1.3,1.0,L,{shirt:0x6a7a5a,pants:0x3d3a36});grayHair(U);glasses(U);
  const N=fam(1.3,1.0,R,{shirt:0x5ccf7a,pants:0x2c4058,cush:0x4f6d8f});
  const BK=[fam(-1.3,-0.05,L,{w:1,shirt:0xc7a3c9,cush:0xe0c070}),fam(1.3,-0.05,R,{shirt:0x7fb7c9,cush:0x4f6d8f}),fam(-1.3,-1.1,L,{shirt:0xe39a6b,cush:0xe0c070}),fam(1.3,-1.1,R,{w:1,shirt:0x8cc9a0,cush:0x4f6d8f})];
  grayHair(BK[2],0x8a8a8a);glasses(BK[0],0x8a5a3c);
  const uq=bW('So, got a job yet?',{fs:58,size:0.0028});uq.position.set(-0.45,1.72,1.0);sc.add(uq);
  const nq=makeBubbleML(['Uncle,','did you book a checkup?'],{...TB,fs:56,size:0.0027});nq.position.set(0.3,1.72,1.0);sc.add(nq);
  const ux=bW('…!',{fs:64,size:0.0024});ux.position.set(-0.95,1.95,1.0);sc.add(ux);const sw=sweatOn(U);
  const PAIRS=[[BK[0],'Getting married?',-0.85,1.6,0],[BK[1],['Auntie,','took your pills?'],0.95,1.6,1],[BK[2],'Buying a new car?',-0.8,2.7,0],[BK[3],['Uncle,','quit smoking?'],0.85,2.7,1]];
  const PB=PAIRS.map(([p,s,x,y,yo],i)=>{const b=Array.isArray(s)?makeBubbleML(s,{...TB,fs:54,size:0.0034}):bW(s,{fs:54,size:0.0034});b.position.set(x,y,p.position.z);sc.add(b);return {b,p}});
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const c1=chip('');c1.style.opacity=0;
  const AS=EV(2,'ask'),RT=EV(2,'retort'),FZ=EV(2,'freeze'),BU=EV(2,'burst'),BKt=EV(2,'bk'),CH=EV(2,'chip');
  return t=>{
    bub(uq,t,AS,RT+0.1);bub(nq,t,RT,BU-0.1);bub(ux,t,FZ,BU-0.1);sweatUpd(sw,t,FZ);
    talk(U,talkK(2,'k1',t));talk(N,talkK(2,'j1',t));
    // 큰아버지 굳음, 조카는 고개 갸웃·손가락
    U.userData.head.rotation.x=t>FZ&&t<BU+0.6?0.12:0;U.userData.head.rotation.z=t>FZ&&t<BU+0.6?Math.sin(t*40)*0.02:0;
    if(t>RT&&t<FZ+0.4){pointPose(N,1,1);N.userData.arms[1].rotation.x=-1.3}else{N.userData.arms[1].rotation.x=-0.55;N.userData.arms[1].rotation.z=0}
    PB.forEach((q,i)=>{const t0=BU+i*0.42;bub(q.b,t,t0);
      if(t>t0&&t<t0+0.9){q.p.userData.head.rotation.y=(i%2?-1:1)*0.45;talk(q.p,0.3+0.6*Math.abs(Math.sin(t*12+i)))}else{q.p.userData.head.rotation.y=t>t0?(i%2?-1:1)*0.3:0;talk(q.p,0)}
      if(i%2&&t>t0)pointPose(q.p,1,0)});
    if(t>=CH-0.05){c1.textContent='Nagging goes both ways';chipPop(c1,t,CH)}
    else if(t>0.05){c1.textContent='Holiday · 1:00 PM';chipPop(c1,t,0.05)}
    const kc=ease((t-BU+0.3)/0.9);
    cam.position.set(0,3.0+kc*1.4,6.9+kc*1.1);cam.lookAt(0,1.1+kc*0.1,0.5-kc*1.0);
    caption(2,t);renderer.render(sc,cam);
  };
};
