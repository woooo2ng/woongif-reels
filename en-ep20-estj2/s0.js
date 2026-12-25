// ---------- S0: 타이틀 — 공항 출국장, 관광객 30명이 전부 깃발을 꺼내 듦 ----------
function suitcase(par,col,x,z,s=1){const g=new THREE.Group();box(0.36,0.52,0.22,col,0,0.33,0,g);box(0.3,0.03,0.02,new THREE.Color(col).multiplyScalar(0.7).getHex(),0,0.45,0.115,g);
  cyl(0.012,0.012,0.3,0x888888,-0.1,0.74,0,g,6);cyl(0.012,0.012,0.3,0x888888,0.1,0.74,0,g,6);box(0.24,0.03,0.03,0x555555,0,0.89,0,g);
  for(const a of[-0.13,0.13])cyl(0.03,0.03,0.03,0x333333,a,0.04,0.08,g,8).rotation.z=Math.PI/2;g.position.set(x,0,z);g.scale.setScalar(s);par.add(g);return g}
function airplane(){const g=new THREE.Group();const fu=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,7,16),lamb(0xf4f6fa));fu.rotation.z=Math.PI/2;g.add(fu);
  const nose=new THREE.Mesh(new THREE.SphereGeometry(0.55,16,12),lamb(0xf4f6fa));nose.scale.set(1.4,1,1);nose.position.x=3.5;g.add(nose);
  const tail=new THREE.Mesh(new THREE.ConeGeometry(0.55,1.6,16),lamb(0xf4f6fa));tail.rotation.z=Math.PI/2;tail.position.x=-4.3;g.add(tail);
  box(1.6,0.08,6.4,0xe3e8f0,0.2,-0.2,0,g);box(0.9,1.4,0.08,0x5ccf7a,-4.2,0.9,0,g);box(0.7,0.06,2.2,0xe3e8f0,-4.2,0.1,0,g);
  box(5.2,0.12,0.02,0x5ccf7a,0,0.05,0.56,g);for(let i=0;i<12;i++){const w=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.18),basic(0x3a4a66));w.position.set(-2.6+i*0.45,0.25,0.555);g.add(w)}
  for(const z of[-1.6,1.6]){const en=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.9,12),lamb(0xcfd6e0));en.rotation.z=Math.PI/2;en.position.set(0.6,-0.55,z);g.add(en)}
  return g}
S[0]=()=>{
  bgEl.style.background='linear-gradient(#a9d8ff,#dcefff 55%,#f2f9ff)';
  const r=rng(2001);const sc=new THREE.Scene();addLights(sc,{hemi:1.65,dir:1.0,sun:0xffffff,dpos:[3,12,9]});
  // 바닥 타일
  const fl=canvasPlane(30,30,24,(x,w,h)=>{x.fillStyle='#e9edf2';x.fillRect(0,0,w,h);x.strokeStyle='#d3d9e1';x.lineWidth=3;for(let i=0;i<=30;i++){x.beginPath();x.moveTo(i*w/30,0);x.lineTo(i*w/30,h);x.stroke();x.beginPath();x.moveTo(0,i*h/30);x.lineTo(w,i*h/30);x.stroke()}
    x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<8;i++)x.fillRect((i*197)%w,0,40,h)});
  fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-4);fl.material=new THREE.MeshLambertMaterial({map:fl.material.map});sc.add(fl);
  // 뒷벽 통유리 + 비행기
  box(30,0.5,0.3,0xb8c2cf,0,0.25,-12,sc);box(30,0.4,0.3,0xb8c2cf,0,9.8,-12,sc);
  for(let i=-6;i<=6;i++)box(0.16,9.6,0.3,0xc9d1dc,i*2.2,5,-12,sc);
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(30,9.4),new THREE.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:0.35}));glass.position.set(0,5,-12.05);sc.add(glass);
  const apron=new THREE.Mesh(new THREE.PlaneGeometry(80,30),lamb(0xa8b0b8));apron.rotation.x=-Math.PI/2;apron.position.set(0,0.4,-26);sc.add(apron);
  const pl=airplane();pl.position.set(-2,2.4,-20);pl.rotation.y=0.25;pl.scale.setScalar(1.15);sc.add(pl);
  const pl2=airplane();pl2.position.set(9,2.2,-24);pl2.rotation.y=-0.35;sc.add(pl2);
  // 출발 안내판
  const board=signBoard(6.4,2.4,(x,w,h)=>{x.fillStyle='#1f2a3a';rr(x,0,0,w,h,20);x.fill();
    x.fillStyle='#2c3b52';x.fillRect(0,0,w,h*0.2);txt(x,'DEPARTURES',w*0.04,h*0.1,h*0.1,'#ffd84d','left');txt(x,'AM 09:10',w*0.96,h*0.1,h*0.09,'#fff','right');
    [['09:30','Da Nang','KE461','Boarding','#5ccf7a'],['09:45','Osaka','OZ112','Gate open','#ffd84d'],['10:05','Bangkok','KE651','On time','#cfe3ff'],['10:20','Cebu','7C2405','On time','#cfe3ff']].forEach((r,i)=>{const y=h*(0.33+i*0.17);
      txt(x,r[0],w*0.04,y,h*0.09,'#fff','left');txt(x,r[1],w*0.22,y,h*0.09,'#fff','left');txt(x,r[2],w*0.48,y,h*0.08,'#cfd6e0','left');txt(x,r[3],w*0.96,y,h*0.09,r[4],'right')})});
  board.position.set(0,7.0,-11.6);sc.add(board);
  // 천장 안내 표지(노란 글씨)
  const sign=signBoard(4.2,0.7,(x,w,h)=>{x.fillStyle='#2b3440';rr(x,0,0,w,h,14);x.fill();txt(x,'← Departures   |   Gate 3 →',w/2,h/2+2,h*0.42,'#ffd84d')});
  
  // 기둥 + 체크인 카운터
  for(const x of[-5.2,5.2])for(const z of[-2,-8]){cyl(0.4,0.4,9,0xdfe4ea,x,4.5,z,sc,16)}
  for(let i=0;i<4;i++){box(1.6,1.0,0.6,0x8fa3b8,-7.2,0.5,-1-i*2.2,sc);box(1.6,0.06,0.7,0xe9edf2,-7.2,1.03,-1-i*2.2,sc)}
  // 관광객 30명 (6열 × 5줄) + 캐리어
  const SCOL=[0x6c8ebf,0xd98c8c,0x8cc9a0,0xe0c070,0xa58cd0,0x7fb7c9,0xe39a6b,0xc7a3c9,0x90b86c,0xf2a6b8];
  const FCOL=[0xff6b5a,0x5ccf7a,0x4fa3ff,0xffc94d,0xb48cff,0xff8fc8,0x3ec7c2,0xff9a3c];
  const LINES=['Follow me!','I will lead!','Gate 3, this way!','Itinerary here!','Count off!','Got your passports?','Two lines, please!'];
  const LIDX=[1,4,8,10,13,15,20];
  const ppl=[];let k=0;
  for(let row=0;row<5;row++)for(let c=0;c<6;c++){
    const x=(c-2.5)*1.05+(row%2?0.25:0),z=1.0-row*1.7;
    const p=mkP(r,k,{shirt:SCOL[(k*7)%SCOL.length]});smileMouth(p);p.position.set(x,0,z);p.rotation.y=(r()-0.5)*0.3;sc.add(p);
    suitcase(sc,pick(r,[0x4f6d8f,0xe5533f,0x5ccf7a,0xf2c14e,0x8a7ab8,0x2f3a4a]),x+0.42,z+0.05,0.95);
    const fl=makeFlag(FCOL[k%FCOL.length]);fl.userData.S=1.35;fl.scale.setScalar(0.001);p.userData.arms[1].add(fl);
    const b=bT('ESTJ',{fs:60,size:0.0036});b.position.set(x,2.15,z);sc.add(b);
    const li=LIDX.indexOf(k);const q=li>=0?bW(LINES[li],{fs:56,size:0.0036}):null;if(q){q.position.set(x+(c<2?0.3:c>3?-0.3:0),2.3+(row%2)*0.15,z);sc.add(q)}
    ppl.push({p,fl,b,q,k,ph:r()*6});k++}
  // 가이드: 노란 조끼 + 모자 + 깃발
  const G=makePerson(r,{shirt:0xffffff,pants:0x33384a});G.position.set(0,0,3.0);sc.add(G);vest(G,0xffd84d);capHat(G,0xffd84d);talkMouth(G);
  const gtag=nameTag('GUIDE',{bg:'#ffd84d',fg:'#3a2a00',fs:48,size:0.0028});gtag.position.set(0,0.42,0.2);G.userData.hip.add(gtag);
  const gfl=makeFlag(0xffb03b,'ESTJ TOUR');gfl.scale.setScalar(1.6);G.userData.arms[1].add(gfl);
  const gb=bW('Follow me!',{fs:60,size:0.004});gb.position.set(0.5,2.35,3.0);sc.add(gb);
  const gq=bW('…What do I do?',{fs:56,size:0.0022});gq.position.set(0,2.32,3.0);sc.add(gq);
  const sw=sweatOn(G);const sw2=sweatOn(G);sw2.position.x=-0.24;
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  ui.innerHTML=`<div class="title1 out" style="font-size:104px">What if everyone</div><div class="title2 out" style="color:${C_T};font-size:150px;letter-spacing:-3px">was ESTJ?</div>`;
  const tag={style:{}},t1=ui.querySelector('.title1'),t2=ui.querySelector('.title2');
  const c1=chip('');c1.style.opacity=0;
  const FW=EV(0,'follow'),FL=EV(0,'flags'),FK=EV(0,'flagk'),GU=EV(0,'guide'),SW=EV(0,'sweat');
  return t=>{
    const tOut=1-ease((t-FL+0.25)/0.3);
    tag.style.transform=`translateX(-50%) scale(${pop(t/0.3)*tOut})`;
    t1.style.transform=`scale(${pop((t-0.1)/0.35)})`;t1.style.opacity=clamp01((t-0.1)/0.1)*tOut;
    t2.style.transform=`scale(${pop((t-0.3)/0.4)})`;t2.style.opacity=clamp01((t-0.3)/0.1)*tOut;
    // 가이드: 깃발 흔들며 '따라오세요!' → 클로즈업에선 깃발 축 처짐
    const droop=ease((t-GU-0.2)/0.6);
    armUp(G,1,1-droop*0.55);G.userData.arms[1].rotation.z=0.18+Math.sin(t*5)*0.12*(1-droop);waveFlag(gfl,t);
    G.userData.head.rotation.x=droop*0.12;G.userData.head.rotation.y=t>FL+0.3&&t<GU?Math.sin((t-FL)*3)*0.5:0;
    bub(gb,t,FW,FL+0.6);bub(gq,t,GU+0.25);talk(G,talkK(0,'g1',t));
    sweatUpd(sw,t,SW);sweatUpd(sw2,t,SW+0.35);
    // 관광객 깃발 릴레이
    let n=1;
    ppl.forEach(q=>{const t0=FK[q.k];const kf=ease((t-t0)/0.22);
      q.fl.scale.setScalar(Math.max(0.001,pop((t-t0)/0.25)*1.35));armUp(q.p,1,kf);if(kf>0)q.p.userData.arms[1].rotation.z=0.18+Math.sin(t*6+q.ph)*0.15*kf;waveFlag(q.fl,t,q.ph);
      q.p.userData.hip.position.y=0.8+(t>t0&&t<t0+0.4?Math.sin((t-t0)/0.4*Math.PI)*0.12:0);
      if(t>=t0)n++;
      bub(q.b,t,0.35+q.k*0.012,FL-0.1);if(q.q)bub(q.q,t,t0+0.15,GU-0.05)});
    if(t>=FL-0.05){c1.textContent=`Package tour · Guides: ${n}`;chipPop(c1,t,FL)}
    // 카메라: 정면 위 → 가이드 클로즈업
    const kc=ease((t-GU)/0.55);
    const p0=[0,6.4,11.5-t*0.08],p1=[0.5,2.3,6.4];const l0=[0,1.1,-2.5],l1=[0,1.95,2.6];
    cam.position.set(p0[0]+(p1[0]-p0[0])*kc,p0[1]+(p1[1]-p0[1])*kc,p0[2]+(p1[2]-p0[2])*kc);cam.lookAt(l0[0]+(l1[0]-l0[0])*kc,l0[1]+(l1[1]-l0[1])*kc,l0[2]+(l1[2]-l0[2])*kc);
    pl.position.x=-2+t*0.25;
    caption(0,t);renderer.render(sc,cam);
  };
};
