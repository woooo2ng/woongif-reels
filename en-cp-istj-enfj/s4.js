// ---------- S4: "나 사랑해?" → "…말 안 해도 알잖아." → 화장실 거울 앞 47번 연습 → 수건 ----------
S[4]=()=>{
  const r=rng(4401);
  // 장면 A: 밤 소파
  const sA=new THREE.Scene();addLights(sA,{sky:0xc8c8ff,ground:0x40385a,hemi:1.0,dir:0.55,sun:0xffe0c0});
  niceRoom(sA,{wall:'#5a5f96',wacc:'rgba(255,255,255,0.08)',pat:'dot',floor:'#8a6a52',wz:-1.6});
  sofa(sA,0,-0.75,0xf2c4cf,2.4);floorLamp(sA,1.6,-1.1,true);pottedPlant(sA,-1.7,-1.1,1.0);
  const tv=new THREE.Mesh(new THREE.PlaneGeometry(1.0,0.6),basic(0x9cc9ff));tv.position.set(-0.9,2.2,-1.57);sA.add(tv);
  const Fa=mkF();Fa.position.set(-0.45,0,-0.55);sitPose(Fa);Fa.userData.hip.position.y=0.66;Fa.rotation.y=0.35;sA.add(Fa);
  const Ia=mkI();Ia.position.set(0.45,0,-0.55);sitPose(Ia);Ia.userData.hip.position.y=0.56;Ia.rotation.y=-0.2;sA.add(Ia);
  const q=bF('Do you love me?',{fs:64,size:0.0018});q.material.depthTest=false;q.renderOrder=10;sA.add(q);
  const a=bI('…You already know.',{fs:62,size:0.0017});a.material.depthTest=false;a.renderOrder=11;sA.add(a);
  const d=bF('…',{fs:72,size:0.0024});sA.add(d);
  // 장면 B: 화장실 거울 (거울 속 ISTJ = 정면을 보는 복제)
  const sB=new THREE.Scene();addLights(sB,{hemi:1.35,dir:0.9,dpos:[2,8,6]});
  const tile=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#dff3f0';x.fillRect(0,0,w,h);x.strokeStyle='#ffffff';x.lineWidth=6;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke()}});
  tile.wrapS=tile.wrapT=THREE.RepeatWrapping;tile.repeat.set(6,3);
  const wm=new THREE.MeshLambertMaterial({map:tile});const wall={position:{}};
  [[-2.84,3,4.32,6],[2.84,3,4.32,6],[0,4.34,1.36,3.32],[0,0.61,1.36,1.22]].forEach(([x,y,w,h])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),wm);m.position.set(x,y,-0.3);sB.add(m)});
  const side=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.46),basic(0xbfdcdf));side.rotation.y=Math.PI/2;side.position.set(-0.68,1.95,-1.0);sB.add(side);
  const side2=side.clone();side2.rotation.y=-Math.PI/2;side2.position.x=0.68;sB.add(side2);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(10,10),lamb(0xe8eef2));fl.rotation.x=-Math.PI/2;sB.add(fl);
  [[0,2.72,1.5,0.08],[0,1.18,1.5,0.08],[-0.72,1.95,0.08,1.6],[0.72,1.95,0.08,1.6]].forEach(([x,y,w,h])=>{const f=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.06),lamb(0xffffff));f.position.set(x,y,-0.27);sB.add(f)});
  // 거울 속 방(거울 뒤 공간)
  const mroom=new THREE.Mesh(new THREE.PlaneGeometry(1.36,1.46),basic(0xcfe9ee));mroom.position.set(0,1.95,-1.6);sB.add(mroom);
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(1.36,1.46),new THREE.MeshBasicMaterial({color:0xe8fbff,transparent:true,opacity:0.18}));glass.position.set(0,1.95,-0.235);sB.add(glass);
  // 거울 밖은 벽으로 가림(거울 속 공간이 벽 뒤에 있음) → 벽에 구멍 대신 프레임 안쪽만 보이게 마스크
  const sink=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.12,0.55),lamb(0xffffff));sink.position.set(0,0.9,0.0);sB.add(sink);
  const ped=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.85,0.4),lamb(0xf2f4f6));ped.position.set(0,0.43,-0.05);sB.add(ped);
  const Ir=mkI();Ir.position.set(0.3,0,-1.25);sB.add(Ir); // 거울 속(정면)
  const Ib=mkI();Ib.position.set(0.3,0,0.95);Ib.rotation.y=Math.PI;sB.add(Ib); // 실제(뒷모습)
  const bb=bI('I l…',{fs:76,size:0.0024});bb.material.depthTest=false;bb.renderOrder=10;sB.add(bb);
  const towel=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.5,0.08),lamb(0xffffff));towel.visible=false;sB.add(towel);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(0.61,0.06,0.085),lamb(0x9cc9ff));towel.add(stripe);
  const camA=new THREE.PerspectiveCamera(46,W/H,0.1,100),camB=new THREE.PerspectiveCamera(42,W/H,0.1,100);
  const cnt=chip('Practice #1',230);cnt.style.opacity=0;
  const ch=chip('Practice #47 · Success: 0',230);ch.style.opacity=0;
  const C1=capAt(4,1),C2=capAt(4,2),Q=0.35,A=1.7,D=2.55,B=C1+0.1,TW=vEnd(4)-0.9,CH=TW+0.35;
  const SAY=['I l…','I lo…','I l…','I lov…','I love y…','…'];
  ev(4,Q,'pop',0.7);ev(4,A,'pop',0.6);ev(4,D,'boing',0.5);ev(4,B,'swoosh',0.6);
  for(let i=0;i<9;i++)ev(4,B+0.4+i*((TW-B-0.6)/9),'tick',0.5);ev(4,TW,'swoosh',0.7);ev(4,CH,'ping',1);
  return t=>{
    if(t<B){
      bgEl.style.background='linear-gradient(#1e2246,#343a70)';
      fFace(Fa,t>D?'frown':'smile');iFace(Ia,'flat');Fa.userData.arms.forEach(x=>x.rotation.x=-0.9);Ia.userData.arms.forEach(x=>x.rotation.x=-0.8);
      Ia.userData.head.rotation.y=t>A&&t<A+0.9?0.25:0;
      q.position.set(-0.3,1.62,-0.4);scaleBubble(q,t>Q&&t<D?pop((t-Q)/0.22):0);
      a.position.set(0.3,1.98,-0.4);scaleBubble(a,t>A?pop((t-A)/0.22):0);
      d.position.set(-0.45,1.55,-0.4);scaleBubble(d,t>D?pop((t-D)/0.2):0);
      cnt.style.opacity=0;ch.style.opacity=0;
      camA.position.set(0,1.45,3.5-t*0.1);camA.lookAt(0,1.45,-0.6);
      caption(4,t);renderer.render(sA,camA);return}
    bgEl.style.background='linear-gradient(#dff3f0,#f4fbfa)';
    const lt=t-B,span=TW-B,n=Math.min(47,1+Math.floor(lt/span*47));
    cnt.textContent=`Practice #${n}`;if(t<TW+0.3)chipPop(cnt,lt,0);else cnt.style.opacity=0;
    [Ir,Ib].forEach(P=>{const u=P.userData;standPose(P);
      // 넥타이 고쳐 매기 → 입만 뻐끔
      const tieK=lt<0.9?1:0;u.arms[1].rotation.x=-1.9*tieK-0.1;u.arms[0].rotation.x=-1.9*tieK-0.1;u.arms[0].rotation.z=0.35*tieK;u.arms[1].rotation.z=-0.35*tieK;
      const mouth=Math.floor(lt*5)%2===0;iFace(P,lt>0.9&&mouth?'oh':'flat');iBlush(P,clamp01(lt/span*1.4));u.head.rotation.x=lt>span*0.8?0.25:0});
    const si=Math.floor((lt-0.9)/0.75);bb.position.set(0.3,2.45,-1.2);
    if(lt>0.9&&t<TW){setBubble(bb,SAY[si%SAY.length],{...EB,fs:76,size:0.0024});scaleBubble(bb,pop(((lt-0.9)%0.75)/0.18))}else scaleBubble(bb,0);
    // 수건으로 얼굴 가림
    if(t>TW){const k=ease((t-TW)/0.35);towel.visible=true;towel.position.set(0.3,1.0+k*0.75,-1.0);Ir.userData.arms.forEach(x=>x.rotation.x=-2.6*k)}else towel.visible=false;
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    camB.position.set(-0.55,1.85,3.0);camB.lookAt(0.15,1.85,-1.0);
    caption(4,t);renderer.render(sB,camB);
  };
};
