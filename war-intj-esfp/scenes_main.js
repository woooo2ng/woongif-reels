// ================= INTJ 나라 vs ESFP 나라 (60계치킨 크크크 골드) — 장면 =================

// ===== 0. 함정 312개 → 푸드트럭 축제로 직각 =====
S[0]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe6f2,34,110);addLights(scene,{hemi:1.45});
  const r=rng(71);field(scene,r,{mz:6.5});
  // INTJ 언덕 지휘소
  const HX=-7,HZ=9;const hill=new THREE.Mesh(new THREE.CylinderGeometry(4.2,5.5,0.8,10),lamb(0x8fae70));hill.position.set(HX,0.4,HZ);scene.add(hill);
  mapTable(scene,HX,HZ-0.2);const T0=new THREE.Group();T0.position.y=0.8;scene.add(T0);
  const G=iG(r);G.position.set(HX,0.8,HZ+0.75);G.rotation.y=Math.PI;scene.add(G);
  const aides=[];for(const dx of[-2.3,2.3]){const a=iS(r);a.position.set(HX+dx,0.8,HZ+0.6);a.rotation.y=Math.PI;scene.add(a);aides.push(a)}
  const PINS=[];const pr=rng(5);for(let i=0;i<40;i++){const p=pin(i%3?0xe23b3b:0x3a5ad8);p.position.set(HX+(pr()-0.5)*2.3,0.905+0.8,HZ-0.2+(pr()-0.5)*1.25);scene.add(p);p.visible=false;PINS.push(p)}
  flag(scene,HX-2.8,HZ-1.2,0x3d4280,4.6);
  // 함정
  const TR=[];const tr=rng(11);for(let i=0;i<60;i++){const m=trap();m.position.set((tr()-0.5)*16,0,-2-tr()*12.6);m.rotation.y=tr()*6;scene.add(m);m.scale.setScalar(0.01);TR.push({m,d:tr()})}
  // ESFP 대군
  const ARMY=[];for(let row=0;row<5;row++)for(let c=0;c<9;c++){const p=eS(r);aim(p);scene.add(p);ARMY.push({p,x:(c-4)*1.3,row,ph:r()*6})}
  // 푸드트럭 축제(오른쪽 길가)
  const ban=banner(scene,'푸드트럭 축제',13,-9,6.5);ban.rotation.y=-0.55;
  const trucks=[foodTruck(0xff8fb3,'떡볶이'),foodTruck(0x8bd1f2,'타코'),foodTruck(0xffd84d,'츄러스')];
  trucks.forEach((tk,i)=>{tk.position.set(20+i*0.5,0,-14+i*4.4);tk.rotation.y=-Math.PI/2;scene.add(tk)});
  stringLights(scene,15,22,3.6,-4,14);
  // ESFP 캠프파이어 파티(타이틀 오른쪽 화면)
  const PX=26,PZ=-34;const fire=campfire(scene,PX,PZ);const DAN=[];for(let i=0;i<8;i++){const p=eS(r);const a=i/8*Math.PI*2;p.position.set(PX+Math.cos(a)*2.2,0,PZ+Math.sin(a)*2.2);p.rotation.y=-a-Math.PI/2;scene.add(p);DAN.push({p,a,ph:r()*6})}
  stringLights(scene,PX-4,PX+4,3.2,PZ-2.5,12);
  const C=cam(50),CL=cam(46),CR=cam(46);const TT=titleUI();const E=EV(0);
  const vsl=div('vsl','');const vsb=div('vsb','VS');
  const ch=chip('적의 다음 수: 312개 계산 완료');const ch2=div('stat2','<div><small>함정</small><b>312개</b></div><div><small>걸린 적</small><b>0명</b></div>');
  const bS=sb(scene,'어?! 축제!!',0,0,0,{c:EB2,size:0.0026});const bQ=sb(scene,'……?',0,0,0,{c:IB,size:0.0022});
  return t=>{
    const g1=at(0,'g1'),TTe=g1-0.25,TRP=E.traps,GO=E.charge,RS=E.raise,TN=E.turn,s1=at(0,'s1'),FZ=E.freeze,n2=at(0,'n2');
    setSky('#9fc4ec','#e8f1fb 70%');
    // 지휘소
    standPose(G);G.userData.hip.rotation.x=0;
    if(t<TRP){const a=G.userData.arms[1];const ph=(t*1.8)%1;a.rotation.x=-1.05-Math.sin(ph*Math.PI)*0.3;a.rotation.z=-0.1;G.userData.head.rotation.x=0.45}
    else{G.userData.head.rotation.x=0;G.rotation.y=Math.PI}
    if(t>RS-0.1)armUp(G,1,clamp01((t-RS+0.1)/0.2));
    aides.forEach((a,i)=>{standPose(a);a.userData.head.rotation.x=t<TRP?0.4:0});
    const nP=t<0.3?0:t<g1?Math.min(14,Math.floor((t-0.3)/0.3)+1):Math.min(40,14+Math.floor((t-g1)/0.12));PINS.forEach((p,i)=>{p.visible=i<nP});
    talk(G,0,['g1','g2'],t);
    // 함정
    TR.forEach(q=>{const k=pop((t-TRP-q.d*0.6)/0.25);q.m.scale.setScalar(Math.max(0.01,k))});
    // 대군
    const kC=clamp01((t-GO)/(TN-GO));
    ARMY.forEach(q=>{const zs=-40-q.row*1.4;const ze=-17.6-q.row*1.2;let x=q.x,z=zs+(ze-zs)*kC;let ry=0;
      if(t<GO){standPose(q.p);aim(q.p)}
      else if(t<TN){runPose(q.p,t*12+q.ph);aim(q.p)}
      else{const u=t-TN;const turnK=clamp01(u/0.25);ry=Math.PI/2*ease(turnK);x=q.x+Math.max(0,u-0.25)*7.5;runPose(q.p,t*12+q.ph);noRifle(q.p);handUp(q.p,0.9,1)}
      q.p.position.set(x,0,z);q.p.rotation.y=ry;q.p.visible=t>=TRP-0.2});
    talk(ARMY[4].p,0,['s1'],t);
    DAN.forEach(q=>{q.p.position.y=Math.abs(Math.sin((t+q.ph)*Math.PI*2.2))*0.15;wave(q.p,t,1,q.ph);wave(q.p,t,0,q.ph+0.3)});
    fire.userData.f.scale.y=1+Math.sin(t*13)*0.12;fire.userData.f2.scale.y=1+Math.sin(t*17)*0.15;
    // 말풍선
    const lead=ARMY[4].p;bS.position.set(lead.position.x,2.45,lead.position.z);show(bS,t,s1-0.05,s1+1.6);
    bQ.position.set(HX,3.05,HZ+0.75);show(bQ,t,FZ,FZ+1.4);
    // 카메라
    if(t<TRP){const kk=ease((t-g1)/2.5);setCam(C,lerp3([HX+0.7,2.75,HZ-2.4],[HX+0.5,2.6,HZ-2.0],kk),[HX,2.15,HZ+0.6],46)}
    else if(t<RS-0.5){const kk=ease((t-TRP)/(RS-0.5-TRP));setCam(C,lerp3([HX-1,9.5,HZ+8],[HX-0.5,7.5,HZ+6],kk),[1,0,-14],50)}
    else if(t<TN){setCam(C,[HX+0.6,2.1,HZ-1.9],[HX,2.75,HZ+0.75],50)}
    else if(t<FZ){setCam(C,[-1,3.2,-6],[7,1.0,-17],52)}
    else if(t<n2+0.6){setCam(C,[HX+0.5,2.3,HZ-1.8],[HX,2.35,HZ+0.75],46)}
    else{const kk=ease((t-n2-0.6)/3);setCam(C,lerp3([0,8,10],[0,10,13],kk),[0,0,-10],50)}
    // UI
    TT.forEach((e,i)=>{const T0=[0.05,0.1,0.15,0.2][i];e.style.transform=(i==0?'translateX(-50%) ':'')+`scale(${pop((t-T0)/0.35)})`;e.style.opacity=t<TTe?clamp01((t-T0)/0.1):0});
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip&&t<TRP?1:0;
    popX(ch2,t,E.chip2);ch2.style.opacity=t>E.chip2?1:0;
    caption(0,t);
    const split=t<TTe;vsl.style.display=split?'block':'none';vsb.style.display=split?'flex':'none';vsb.style.transform=`translateX(-50%) scale(${pop((t-0.2)/0.3)})`;
    if(split){
      renderer.setScissorTest(true);const hw=W/2;
      CL.aspect=hw/H;CL.updateProjectionMatrix();CL.position.set(HX+0.05,2.45,HZ-2.7+t*0.05);CL.lookAt(HX,2.25,HZ+0.6);
      renderer.setViewport(0,0,hw,H);renderer.setScissor(0,0,hw,H);renderer.render(scene,CL);
      CR.aspect=hw/H;CR.updateProjectionMatrix();CR.position.set(PX,3.2,PZ+8.5-t*0.15);CR.lookAt(PX,1.1,PZ);
      renderer.setViewport(hw,0,hw,H);renderer.setScissor(hw,0,hw,H);renderer.render(scene,CR);
      renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);
    }else{renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);renderer.render(scene,C)}
  };
};

// ===== 1. 위장 침투 → 셀카 → 피드 =====
S[1]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xfbe8dc,25,80);addLights(scene,{hemi:1.5,sun:0xfff0e0});
  const r=rng(81);ground(scene,0xc9b896,200);
  const trucks=[foodTruck(0xff8fb3,'떡볶이'),foodTruck(0x8bd1f2,'타코'),foodTruck(0xffd84d,'츄러스'),foodTruck(0xb58bf2,'핫도그')];
  trucks.forEach((tk,i)=>{tk.position.set(-6+i*4.2,0,-7);scene.add(tk)});
  stringLights(scene,-8,8,4.2,-3,20);banner(scene,'푸드트럭 축제',0,-10.5,7);
  const crowd=[];for(let i=0;i<14;i++){const p=eS(r);p.position.set((r()-0.5)*14,0,-2.5-r()*4);p.rotation.y=r()*6;scene.add(p);crowd.push({p,ph:r()*6})}
  for(let i=0;i<6;i++){const p=addFace(makePerson(r,{shirt:pick(r,PARTY)}));setFace(p,true);p.position.set((r()-0.5)*14,0,-3-r()*3);p.rotation.y=r()*6;scene.add(p);crowd.push({p,ph:r()*6})}
  const SC=camo(iS(r),r);scene.add(SC);const SE=eS(r);scene.add(SE);
  const bush=[];for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(0.45+r()*0.25,0),lamb(0x6fae55));b.position.set(-4.6+i*0.6,0.35,-0.2);scene.add(b);bush.push(b)}
  // INTJ 본부(태블릿 컷)
  const HQ=new THREE.Group();HQ.position.set(60,0,0);scene.add(HQ);
  const hqF=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0x5a5f7a));hqF.rotation.x=-Math.PI/2;HQ.add(hqF);
  const hqW=new THREE.Mesh(new THREE.PlaneGeometry(20,10),lamb(0x3d4270));hqW.position.set(0,5,-3);HQ.add(hqW);
  const G=iG(r);G.position.set(0,0,0);HQ.add(G);const tab=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.28,0.02),lamb(0x22242c));holdIn(G,tab,1,0.05,-0.62,0.12);
  const C=cam(48);const E=EV(1);
  const ch=chip('비밀 작전: 위장 침투');
  const ins=div('insta2','<div class="hd"><i></i>esfp_soldier_07</div><div class="fr"></div><div class="ft"><span>♥</span> 4.2만 · 댓글 3,104<small>#적군이랑셀카</small></div>');
  const fl=div('flashw','');
  const tb=div('tabl2','<div class="sc"><div class="ph"><i style="left:150px;background:#a9d64a"></i><i style="left:300px;background:#6fae55"></i></div><div class="ft"><span>♥</span> 4.2만<small>#적군이랑셀카</small></div></div>');
  const bS=bub(SE,'같이 찍어요!',{...EB2,size:0.0022,y:2.3});topB(bS);
  return t=>{
    const s2=at(1,'s2'),SN=E.snap,UP=E.upload,TB=E.tablet,g4=at(1,'g4');
    setSky('#ffd6c4','#fff4ea 70%');
    crowd.forEach(q=>{q.p.position.y=Math.abs(Math.sin((t+q.ph)*Math.PI*1.6))*0.06;if(q.ph>3)wave(q.p,t,1,q.ph)});
    const frozen=t>=SN;const tt=frozen?SN:t;
    // 정찰병: 웅크리고 살금살금 → 셀카
    const kW=clamp01(tt/1.6);SC.position.set(-3.4+kW*3.05,0,0.6);SC.rotation.y=tt<1.6?Math.PI/2:0.15;
    if(tt<1.6){walkPose(SC,tt*7,0.4);SC.userData.hip.position.y=0.62;SC.userData.hip.rotation.x=0.4}else{standPose(SC);SC.userData.hip.rotation.x=0}
    // ESFP 병사: 발견 → 다가와 어깨동무 셀카
    const kA=clamp01((tt-s2+0.2)/0.8);SE.position.set(1.6-kA*1.2,0,0.45);SE.rotation.y=tt<s2+0.6?-Math.PI/2:-0.15;
    if(tt>s2-0.2&&tt<s2+0.6)walkPose(SE,tt*8,0.5);else standPose(SE);
    if(tt>s2+0.6){phoneUp(SE,1,1);const a=SE.userData.arms[0];a.rotation.x=-2.6;a.rotation.z=-1.6}else if(SE.userData.phone)SE.userData.phone.visible=false;
    const smileK=tt>at(1,'s2',2.9);setFace(SC,smileK);eyes(SC).forEach(e=>e.scale.y=smileK?0.35:1);
    talk(SE,1,['s2'],t);show(bS,t,s2,SN);
    // 카메라
    if(t<s2+0.1){setCam(C,[-1.2,1.6,4.6],[-2.0,1.05,0.4],50)}
    else if(t<TB-0.1){setCam(C,[0.05,1.75,4.3],[0.05,1.55,0.5],46)}
    else{setCam(C,[60.3,1.75,1.6],[60.0,1.5,0],44);standPose(G);G.userData.arms[1].rotation.x=-1.2;G.userData.head.rotation.x=0.35;talk(G,1,['g4'],t)}
    // UI
    popX(ch,t,0.25);ch.style.opacity=t>0.25&&t<s2+0.2?1:0;
    fl.style.opacity=t>SN&&t<SN+0.35?1-(t-SN)/0.35:0;
    ins.style.display=t>=UP-0.2&&t<TB-0.1?'block':'none';ins.style.opacity=clamp01((t-UP+0.2)/0.1);
    const likes=ins.querySelector('.ft');likes.innerHTML=`<span>♥</span> ${t<E.likes?'0':fmt(Math.min(42000,(t-E.likes)*60000)).replace(/,\d{3}$/,'')+(t<E.likes+0.7?'':'')}`;
    likes.innerHTML=`<span>♥</span> ${t<E.likes?'12':(t<E.likes+0.6?fmt(12+(t-E.likes)/0.6*41988):'4.2만')} · 댓글 3,104<small>#적군이랑셀카</small>`;
    tb.style.display=t>=TB-0.1?'block':'none';if(t>=TB-0.1)popX(tb,t,TB-0.1);
    caption(1,t);renderer.render(scene,C);
  };
};

// ===== 2. 야간 기습 + 60계 크크크 골드 먹방 라이브 =====
S[2]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x1c2140,14,50);addLights(scene,{hemi:0.7,sky:0x9aa8ff,ground:0x202040,dir:0.6,sun:0xbfcaff});
  const r=rng(91);ground(scene,0x3d5a3a,200);
  // ESFP 라이브 텐트
  const back=new THREE.Mesh(new THREE.PlaneGeometry(12,6),lamb(0xffe2a8));back.position.set(0,3,-2.6);scene.add(back);
  stringLights(scene,-3,3,2.9,-2.5,14);
  const desk=table(scene,0,0.2,1.6,0.8,0x9a7652);
  const EG=eG(r);EG.position.set(0,0,-0.6);scene.add(EG);
  const box=chickenBox(r);box.position.set(0.05,0.9,0.35);scene.add(box);
  const cup=sauceCup();cup.position.set(-0.42,0.9,-0.08);scene.add(cup);
  addElbow(EG,0);const piece=photoDrum();scene.add(piece);piece.visible=false;
  const rl=ringLight();rl.position.set(1.0,0,1.9);rl.rotation.y=-0.4;scene.add(rl);
  const keyL=new THREE.PointLight(0xffe8cc,10,7,1.2);const sun2=new THREE.DirectionalLight(0xfff0dd,1.3);sun2.position.set(-2,4,3);scene.add(sun2);keyL.position.set(0.6,1.9,1.6);const bl=new THREE.PointLight(0xfff0d0,5,5,1.3);bl.position.set(-1.4,2.0,-0.6);scene.add(bl);scene.add(keyL);
  // 풀숲 + 포복한 INTJ 특공대
  const bushes=[];for(let i=0;i<7;i++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(0.55+r()*0.25,0),lamb(pick(r,[0x3f6a3a,0x4a7a42,0x365c33])));b.position.set(-2.6+i*0.45-(i>3?0:0),0.35,-1.9-(i%2)*0.3);scene.add(b);bushes.push(b)}
  const IG=iG(r);const igp=proneGroup(IG);scene.add(igp);const IG2=iG(r);IG2.position.set(-1.55,0,-1.75);IG2.rotation.y=0.35;scene.add(IG2);const fb=[];for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(0.42,0),lamb(pick(r,[0x3f6a3a,0x4a7a42,0x365c33])));b.position.set(-1.95+i*0.28,0.55+(i%2)*0.12,-1.25);scene.add(b);fb.push(b)}
  const squad=[];for(let i=0;i<3;i++){const p=iS(r);const g=proneGroup(p);scene.add(g);squad.push({g,ph:r()*6})}
  const C=cam(46);const E=EV(2);
  const ch=chip('야간 기습: 성공 확률 99.7%');
  const L=liveUI();const RW=[];
  const addC=(t0,who,txt,o)=>RW.push({t:t0,el:chatRow(L,who,txt,o)});
  const e2=at(2,'e2'),e3=at(2,'e3');
  addC(e2+0.8,'치킨러버','먹방 미쳤다');addC(e2+2.6,'yum_yum','침 고임',{col:'#8fe3ff'});addC(e2+4.4,'밤샘중','나도 시킴',{col:'#ffb3c8'});addC(e2+6.4,'ㅇㅇ','소리 실화냐',{col:'#c8ff4d'});
  addC(e3+1.2,'배고파','손이 안 멈춘대ㅋㅋ',{col:'#ffd84d'});
  const F=E.flood;['뒤에 뭐 있음','풀숲 움직였음','장군님 뒤뒤뒤!!!','적군이다ㅋㅋㅋ','적장 침 삼킴ㅋㅋㅋ'].forEach((x,i)=>addC(F+i*0.4,['시청자1','두부','ㅋㅋ맨','감자','눈썰미왕'][i],x,{col:['#ffd84d','#8fe3ff','#ffb3c8','#c8ff4d','#ffa45c'][i],hl:i>=2,big:1}));
  const ch2=chip('성공 확률: 99.7% → 측정 불가');
  const bG=sb(scene,'……',0,0,0,{c:IB,size:0.002});
  return t=>{
    const LV=E.live,OP=E.open,B1=E.bite,e1=at(2,'e1'),DP=E.dip,B2=E.bite2,TH=E.thumb,PK=E.peek,TU=E.turn,OF=E.offer,g5=at(2,'g5'),g6=at(2,'g6'),e4b=at(2,'e4b'),g5e=endOf(2,'g5'),n4=at(2,'n4');
    setSky('#141a3a','#2d3566 70%');
    const live=t>=LV&&t<n4+0.3;
    // ESFP 장군
    standPose(EG);EG.rotation.y=0;eyeClose(EG,0);
    // 뚜껑: 오른손으로 휙 들어 옆으로 던짐(박스 뒤에 서 있는 판이 없어 팔이 통과할 일 없음)
    const lid=box.userData.lidP,kL=clamp01((t-OP+0.1)/0.55);
    {const a=EG.userData.arms[1];const sw=Math.sin(Math.PI*clamp01((t-OP+0.15)/0.5));if(t>OP-0.15&&t<OP+0.35){a.rotation.x=-1.25*sw;a.rotation.z=-0.35*sw}}
    {const kx=clamp01((kL-0.3)/0.7);lid.position.set(1.8*kx*kx,0.232+0.42*ease(kL/0.35)-1.0*kx*kx,-0.23);lid.rotation.set(-0.5*ease(kL/0.35),0,-2.4*kx*kx)}lid.visible=t<OP+0.6;
    // 왼손(팔꿈치 IK)으로 치킨: 들고 있기 → 한 입 / 소스 찍기 → 한 입
    const hip=EG.userData.hip,head=EG.userData.head;EG.updateMatrixWorld(true);
    const mouthW=head.localToWorld(new THREE.Vector3(0,0.15,0.27));
    const restW=hip.localToWorld(new THREE.Vector3(-0.2,0.32,0.38)),restTo=hip.localToWorld(new THREE.Vector3(-0.12,0.52,0.5));
    const eatW=head.localToWorld(new THREE.Vector3(-0.08,-0.06,0.48));
    const cupTop=new THREE.Vector3(-0.42,0.96,-0.08);const dipW=cupTop.clone().add(new THREE.Vector3(0.06,0.2,0.04));
    const pickW=box.localToWorld(new THREE.Vector3(-0.12,0.34,0.06));const lift=k=>new THREE.Vector3(0,0.16*Math.sin(Math.PI*clamp01(k)),0);
    const W=(a,b,k)=>a.clone().lerp(b,ease(k));
    let hand=restW,to=restTo,useL=t>OP+0.15&&t<TU+0.9;
    if(t<B1-0.9){const k=(t-OP-0.35)/0.45;hand=W(restW,pickW,k).add(lift(k));to=W(restTo,pickW.clone().add(new THREE.Vector3(0,-0.1,0.1)),(t-OP-0.15)/0.35)}
    else if(t<B1){const k=(t-B1+0.9)/0.6;hand=W(pickW,eatW,k).add(lift(k*1.4));to=W(pickW.clone().add(new THREE.Vector3(0,-0.1,0.1)),mouthW,k)}
    else if(t<B1+0.9){hand=eatW;to=mouthW}
    else if(t<DP-0.7){const k=(t-B1-0.9)/0.4;hand=W(eatW,restW,k);to=W(mouthW,restTo,k)}
    else if(t<DP+0.15){const k=(t-DP+0.7)/0.5;hand=W(restW,dipW,k);to=W(restTo,cupTop,k)}
    else if(t<B2){const k=(t-DP-0.15)/Math.max(0.2,B2-DP-0.15);hand=W(dipW,eatW,k);to=W(cupTop,mouthW,k)}
    else if(t<B2+0.8){hand=eatW;to=mouthW}
    else if(t<TU){const k=(t-B2-0.8)/0.4;hand=W(eatW,restW,k);to=W(mouthW,restTo,k)}
    else{hand=eatW;to=mouthW}
    if(t>DP-0.7&&t<B2)hip.rotation.x=0.18*Math.sin(clamp01((t-DP+0.7)/(B2-DP+0.7))*Math.PI);
    if(useL){ikArm(EG,0,hand);piece.visible=t>B1-0.9;piece.userData.sauce.visible=t>DP+0.05&&t<B2+0.25;piece.userData.tip=handW(EG,0);piece.userData.to=to}else{piece.visible=false;const a=EG.userData.arms[0];a.quaternion.identity();EG.userData.el[0].quaternion.identity()}
    if(t>B1&&t<e1+1.9){eyeClose(EG,1);head.rotation.z=Math.sin((t-B1)*9)*0.12}else head.rotation.z=0;
    if(t>B2&&t<B2+0.8)eyeClose(EG,1);
    if(t>TH&&t<TU)thumbUp(EG,ease((t-TH)/0.2),1);
    // 뒤돌아보기 → 박스째 내밂(치킨은 입에 문 채)
    if(t>TU){EG.rotation.y=-2.25*ease((t-TU)/0.35)}if(t>OF){const ks=ease((t-OF)/0.4);EG.position.set(-0.25*ks,0,-0.6-0.2*ks)}else EG.position.set(0,0,-0.6);
    if(t>OF){const ko=ease((t-OF)/0.35);const u=EG.userData;u.arms[0].quaternion.identity();u.el[0].quaternion.identity();
      // 양손으로 박스 옆면을 잡음: 손이 박스 폭(0.62)보다 살짝 바깥
      u.arms[0].rotation.set(-1.0*ko,0,-0.07*ko);u.arms[1].rotation.set(-1.0*ko,0,0.07*ko);EG.updateMatrixWorld(true);
      const hl=handW(EG,0),hr=u.arms[1].localToWorld(new THREE.Vector3(0,-0.6,0));const mid=hl.clone().add(hr).multiplyScalar(0.5);
      const home=new THREE.Vector3(0.05,0.9,0.35);const hold=mid.clone().add(new THREE.Vector3(0,-0.1,0));
      const bk=ease((t-OF-0.15)/0.3);box.position.copy(home.clone().lerp(hold,bk));box.rotation.y=EG.rotation.y*bk;}
    else{box.position.set(0.05,0.9,0.35);box.rotation.y=0}
    talk(EG,2,['e1','e2','e3','e4','e4b'],t);
    // INTJ: 도입은 포복, 라이브에선 풀숲 뒤에 쪼그려 앉아 고개만
    const kc=clamp01(t/1.0);
    igp.visible=t<LV;if(t<LV){igp.position.set(-1.4,0,3.2-kc*1.6);igp.rotation.y=Math.PI;proneUpd(igp,t,1,1)}
    squad.forEach((q,i)=>{q.g.visible=t<LV;if(t<LV){q.g.position.set(-0.4+i*0.9,0,4.2+i*0.6-kc*1.6);q.g.rotation.y=Math.PI;proneUpd(q.g,t+q.ph,1,1)}});
    standPose(IG2);const up=t>PK?ease((t-PK)/0.3):0;IG2.userData.hip.position.y=0.8-0.55+0.18*up;IG2.userData.legs.forEach(l=>l.rotation.x=-1.2);
    IG2.visible=t>=PK-0.2;IG2.rotation.y=t>TU?0.9:0.35;IG2.userData.head.rotation.x=t>OF?0.25:0;
    talk(IG2,2,['g5','g6'],t);
    // 카메라
    if(t<LV){setCam(C,[2.2,1.4,5.6],[-0.8,0.5,1.4],50)}
    else if(t<e2+2.4){setCam(C,[0,1.95,3.0],[0,1.4,-0.3],46)}
    else if(t<e2+4.6){setCam(C,[0.05,1.25,2.0],[0.05,1.0,0.45],42)}
    else if(t<DP-0.3){setCam(C,[0,1.95,3.0],[0,1.4,-0.3],46)}
    else if(t<DP+0.25){setCam(C,[-0.2,1.85,2.5],[-0.25,1.38,-0.2],44)}
    else if(t<e3+1.6){setCam(C,[0,1.95,3.0],[0,1.45,-0.3],46)}
    else if(t<TU+0.6){setCam(C,[0,1.95,3.0],[-0.35,1.35,-0.6],48)}
    else if(t<g6-0.2||(t>=e4b-0.15&&t<g5-0.2)){setCam(C,[-3.2,1.95,1.6],[-1.15,1.3,-1.3],46)}
    else if(t<g5e+0.6){setCam(C,[-2.9,1.7,1.05],[-1.2,1.28,-1.4],40)}
    else{setCam(C,[0.6,2.1,3.2],[-0.6,1.25,-0.9],48)}
    faceCam(box.userData.heap,C.position);if(piece.visible&&piece.userData.tip)placePhoto(piece,piece.userData.tip,piece.userData.to,C.position);
    bG.position.set(-1.55,2.0,-1.75);show(bG,t,1e9,0);
    // UI
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip&&t<LV?1:0;
    const phoneCam=live&&(t<TU+0.6||t>=g5e+0.6);L.el.style.display=phoneCam?'block':'none';showChat(RW,t);
    popX(ch2,t,E.chip2);ch2.style.opacity=t>E.chip2?1:0;
    caption(2,t);renderer.render(scene,C);
  };
};

// ===== 3. 새벽 3시 다시보기 =====
S[3]=()=>{
  const scene=new THREE.Scene();addLights(scene,{hemi:0.35,sky:0x7a86c8,ground:0x101020,dir:0.25});
  const r=rng(101);const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0x2a2d44));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const wl=new THREE.Mesh(new THREE.PlaneGeometry(20,8),lamb(0x262a48));wl.position.set(0,4,-2);scene.add(wl);
  const dk=table(scene,0,0,1.6,0.8,0x4a3d32);const lp=laptop();lp.position.set(0,0.92,0.05);lp.rotation.y=Math.PI;scene.add(lp);
  const G=iG(r);G.position.set(0,0,-0.75);scene.add(G);
  const glow=new THREE.PointLight(0x9fc4ff,6,4,1.3);glow.position.set(0,1.3,-0.2);scene.add(glow);
  const C=cam(46);const E=EV(3);
  const ch=chip('AM 3:00 · INTJ 본부');
  const win=div('rep2','<div class="rh">▶ 라이브 다시보기 · 적장 등장 장면</div><div class="rv"><i></i></div><div class="cm"></div>');
  const cm=win.querySelector('.cm');const CM=['이 아저씨 표정 개웃김','근데 은근 귀여움','다음 방송도 나와 주세요'].map((x,i)=>{const d=document.createElement('div');d.textContent=x;cm.appendChild(d);d.style.display='none';return d});
  const memo=div('memo','');const ch2=chip('다시보기: 14회째');
  {const st=document.createElement('style');st.textContent=`
.rep2{position:absolute;left:50%;top:300px;transform:translateX(-50%);width:800px;background:#15172a;border-radius:30px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.5);border:4px solid #3a3f70}
.rep2 .rh{font-size:36px;font-weight:900;color:#fff;padding:18px 26px;background:#2a2e55}
.rep2 .rv{height:330px;background:linear-gradient(#2d3566,#141a3a);position:relative}
.rep2 .rv i{position:absolute;left:310px;top:70px;width:180px;height:180px;border-radius:50%;background:#f3cfae;box-shadow:0 -40px 0 -10px #30346a}
.rep2 .rv i:before,.rep2 .rv i:after{content:'';position:absolute;top:70px;width:16px;height:22px;background:#1a1a1a}
.rep2 .rv i:before{left:55px}.rep2 .rv i:after{right:55px}
.rep2 .cm{padding:16px 26px 24px;display:flex;flex-direction:column;gap:12px}
.rep2 .cm div{font-size:44px;font-weight:800;color:#fff;background:rgba(255,255,255,.1);padding:10px 20px;border-radius:16px}
.memo{position:absolute;left:50%;top:1060px;transform:translateX(-50%) rotate(-3deg);background:#ffe66b;color:#4a3a10;font-size:56px;font-weight:900;padding:24px 40px;border-radius:8px;box-shadow:0 14px 30px rgba(0,0,0,.35);white-space:nowrap;min-width:200px}
`;document.head.appendChild(st)}
  return t=>{
    setSky('#0c0f22','#1b2040 70%');
    standPose(G);G.userData.arms.forEach(a=>{a.rotation.x=-0.95});G.userData.head.rotation.x=0.2;
    const ctx=lp.userData.ctx;ctx.fillStyle='#2d3566';ctx.fillRect(0,0,768,480);ctx.fillStyle='#ff2d55';ctx.font=`900 50px ${FONT}`;ctx.fillText('▶ 다시보기',40,80);lp.userData.tex.needsUpdate=true;
    const SC=E.scroll,MM=E.memo,ER=E.erase;
    if(t<SC-0.2){const kk=ease(t/1.2);setCam(C,lerp3([1.6,2.2,2.6],[1.1,2.0,2.0],kk),[0,1.4,-0.6],46)}
    else setCam(C,[0,1.7,1.4],[0,1.55,-0.7],44);
    popX(ch,t,E.clock);ch.style.opacity=t>E.clock&&t<SC-0.2?1:0;
    win.style.display=t>=SC-0.2?'block':'none';if(t>=SC-0.2)popX(win,t,SC-0.2);
    CM.forEach((d,i)=>{const t0=SC+0.2+i*0.75;d.style.display=t>=t0?'block':'none';d.style.opacity=clamp01((t-t0)/0.1)});
    const full='귀여움: 근거 불충분';let s='';
    if(t>=MM&&t<ER){s=full.slice(0,Math.min(full.length,Math.floor((t-MM)/0.06)+1))}else if(t>=ER){s=full.slice(0,Math.max(0,full.length-Math.floor((t-ER)/0.03)))}
    memo.textContent=s+(t>=MM&&Math.floor(t*3)%2?'|':'');memo.style.display=t>=MM&&(t<ER||s.length>0)?'block':'none';
    popX(ch2,t,E.chip);ch2.style.setProperty('top','1080px','important');ch2.style.opacity=t>E.chip?1:0;
    caption(3,t);renderer.render(scene,C);
  };
};

// ===== 4. 1년 뒤 — 라이브 고정 시청자 =====
S[4]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xfbe8dc,25,80);addLights(scene,{hemi:1.45,sun:0xfff0e0});
  const r=rng(111);ground(scene,0xc9b896,200);
  stringLights(scene,-4,4,3.4,-2.6,16);banner(scene,'ESFP 나라 축제',0,-4.5,6);
  const EG=eG(r);EG.position.set(0,0,0);scene.add(EG);
  const fans=[];for(let i=0;i<8;i++){const p=eS(r);p.position.set((i-3.5)*0.9,0,-2.2-(i%2)*0.6);scene.add(p);fans.push({p,ph:r()*6})}
  // INTJ 방(어두움)
  const RM=new THREE.Group();RM.position.set(50,0,0);scene.add(RM);
  const rf=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0x1d1f33));rf.rotation.x=-Math.PI/2;rf.position.y=0.04;RM.add(rf);
  const rw=new THREE.Mesh(new THREE.PlaneGeometry(20,8),lamb(0x1a1c30));rw.position.set(0,4,-2);RM.add(rw);
  const dk=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.08,0.8),lamb(0x3a3028));dk.position.set(0,0.86,0);RM.add(dk);
  const lp=laptop();lp.position.set(0,0.92,0.05);lp.rotation.y=Math.PI;RM.add(lp);
  // 노트북 화면 = 실제 ESFP 장군 라이브(렌더 타깃) + 위에 LIVE·채팅창 오버레이
  const rt=new THREE.WebGLRenderTarget(768,480,{samples:4});const lc=new THREE.PerspectiveCamera(38,768/480,0.1,200);
  const scr=lp.children[1].children[1];scr.material=new THREE.MeshBasicMaterial({map:rt.texture});
  const ov=new THREE.Mesh(scr.geometry,new THREE.MeshBasicMaterial({map:lp.userData.tex,transparent:true}));ov.position.copy(scr.position);ov.position.z+=0.002;scr.parent.add(ov);
  const skyC=new THREE.Color(0xffd6c4);
  const G=headphones(iG(r));G.position.set(0,0,-0.75);RM.add(G);
  const glow=new THREE.PointLight(0xbfd8ff,8,4,1.3);glow.position.set(50,1.3,-0.3);scene.add(glow);
  const C=cam(46);const E=EV(4);
  const yr=chip('1년 뒤');
  const L=liveUI({title:'ESFP 나라 축제 라이브'});L.vw.textContent='시청자 12.4만';
  const RW=[];const add=(t0,w,x,o)=>RW.push({t:t0,el:chatRow(L,w,x,o)});
  add(0.1,'감자','오늘도 왔다',{col:'#c8ff4d'});add(0.4,'두부','장군님 사랑해요',{col:'#ffb3c8'});add(0.7,'익명_0001','',{col:'#8fa0ff',hl:false});
  const anon=RW[2].el;anon.innerHTML='<b style="color:#8fa0ff">익명_0001</b> <span style="color:#aaa">(시청 중)</span>';
  const ch=chip('익명_0001 · 시청 1,204시간 · 채팅 0회');
  const MSG='INTJ 장군이랑 합방 좀 해 주세요';
  const end=div('end2 out','다음 나라 대결은?<br>댓글로 신청해 주세요');const inpEl=div('inp2','');
  return t=>{
    const RO=E.room,TY=E.type,DL=E.del,ZM=E.zoom;
    const inRoom=t>=RO;setSky(inRoom?'#06081a':'#ffd6c4',inRoom?'#14183a 70%':'#fff4ea 70%');const nT=t<TY?0:Math.min(MSG.length,Math.floor((t-TY)/2.0*MSG.length)+1);const sent=t>=DL;
    standPose(EG);if(t>E.wave-0.2)wave(EG,t,1);talk(EG,4,['e5'],t);
    fans.forEach(q=>{q.p.position.y=Math.abs(Math.sin((t+q.ph)*Math.PI*1.8))*0.08;wave(q.p,t,1,q.ph)});
    // 방
    standPose(G);G.userData.arms.forEach(a=>a.rotation.x=-0.95);G.userData.head.rotation.x=0.15;
    const typing=t>TY-0.2&&t<DL+0.1;if(typing){G.userData.arms[1].rotation.x=-1.05+Math.sin(t*20)*0.05}
    if(inRoom){lc.position.set(0.1,1.9,2.0);lc.lookAt(0,1.68,0);const fg=scene.fog;scene.background=skyC;renderer.setRenderTarget(rt);renderer.render(scene,lc);renderer.setRenderTarget(null);scene.background=null}
    const ctx=lp.userData.ctx;ctx.clearRect(0,0,768,480);ctx.fillStyle='#ff2d55';ctx.fillRect(20,20,150,56);ctx.fillStyle='#fff';ctx.font=`900 40px ${FONT}`;ctx.fillText('LIVE',40,62);
    ctx.fillStyle='#fff';ctx.fillRect(0,390,768,90);ctx.fillStyle='#222';ctx.font=`700 44px ${FONT}`;
    const inp='';if(sent){const k=clamp01((t-DL)/0.15);ctx.globalAlpha=k;ctx.font=`800 34px ${FONT}`;const w1=ctx.measureText('익명_0001 ').width,w2=ctx.measureText(MSG).width;const x0=748-w1-w2-36,y0=318;ctx.fillStyle='rgba(0,0,0,.72)';ctx.beginPath();ctx.roundRect(x0,y0,w1+w2+36,58,22);ctx.fill();ctx.fillStyle='#8fa0ff';ctx.fillText("익명_0001 ",x0+18,y0+41);ctx.fillStyle='#fff';ctx.fillText(MSG,x0+18+w1,y0+41);ctx.globalAlpha=1}ctx.fillText('채팅 입력: '+inp+(Math.floor(t*3)%2&&inRoom?'|':''),30,450);lp.userData.tex.needsUpdate=true;
    // 카메라
    if(!inRoom){setCam(C,[0,1.75,2.4],[0,1.45,-0.2],46)}
    else if(t<TY-0.6){setCam(C,[51.5,1.7,1.6],[50,1.4,-0.6],46)}
    else if(t<DL+1.3){setCam(C,[50.75,2.25,-1.35],[50,1.05,0.1],42)}
    else{const kk=ease((t-DL-1.3)/Math.max(0.5,ZM+1.5-DL-1.3));setCam(C,lerp3([50,1.85,2.3],[50,3.4,5.8],kk),[50,1.35,-0.6],46)}
    L.el.style.display=inRoom?'none':'block';showChat(RW,t);
    const iv=t>TY-0.4&&t<DL+0.5;inpEl.style.display=iv?'flex':'none';if(iv)inpEl.innerHTML=`<span>채팅</span><b>${sent?'':MSG.slice(0,nT)}<i>|</i></b><u>보내기</u>`;
    popX(yr,t,0.05);yr.style.opacity=t<1.0?1:0;
    popX(ch,t,1.0);ch.style.setProperty('top','1100px','important');ch.style.opacity=t>1.0&&t<RO?1:0;
    const ET=VOICE[4]+0.25+0.3-2.2;end.style.opacity=t>ET?1:0;end.style.transform=`scale(${pop((t-ET)/0.35)})`;
    if(!window.noCap&&t>ET){const c=ui.querySelector('.cap');if(c)c.style.opacity=0}else caption(4,t);
    renderer.render(scene,C);
  };
};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';bgEl.style.background='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>Promise.all(IMGS.map(im=>im.decode().catch(()=>{})))).then(()=>{window.ready=true});
