// ---------- S8: 질문 장면 — 밤 동네, 바인더·노트북·붕어빵 든 3명 ----------
S[8]=()=>{
  bgEl.style.background='linear-gradient(#1c2350,#3a3f7a 55%,#6a5f96)';
  const r=rng(1981);const sc=new THREE.Scene();addLights(sc,{sky:0xb8c0ff,ground:0x40384a,hemi:1.3,dir:0.8,sun:0xffe2b8,dpos:[-4,6,8]});
  floorPlane(sc,0x5a6a5e);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(40,3),lamb(0x8a8e9a));road.rotation.x=-Math.PI/2;road.position.set(0,0.01,0.6);sc.add(road);
  for(let i=0;i<6;i++){const h=makeHouse(r,{w:2.2+r()*0.6,h:1.8+r()*0.6});h.position.set(-6.5+i*2.6,0,-2.8-(i%2)*0.6);sc.add(h)}
  stars(sc,180,r,{y0:6,h:14,z:-20,w:40});
  const moon=glowSprite('rgba(255,246,216,1)',2.2);moon.position.set(3.5,7.5,-12);sc.add(moon);
  const ppl=[];[[-1.1,0],[0,0.3],[1.1,0]].forEach(([x,z],i)=>{const p=i===1?mkWoman(r,{shirt:0xff6b5a}):makePerson(r);smileMouth(p);p.position.set(x,0,z+0.6);p.rotation.y=(1-i)*0.15;sc.add(p);
    const b=bT('ENTJ',{fs:66,size:0.0032});b.position.y=2.15;p.add(b);ppl.push({p,b,i})});
  // 소품: 바인더 / 노트북 / 붕어빵 봉투
  const kit=new THREE.Group();box(0.3,0.4,0.07,0xff6b5a,0,0,0,kit);box(0.32,0.05,0.08,0xffffff,0,0.1,0,kit);kit.position.set(0,-0.62,0.15);ppl[0].p.userData.arms[0].add(kit);
  const lp=laptop(ppl[1].p.userData.arms[0]);lp.position.set(0,-0.62,0.12);lp.rotation.x=-1.2;
  const bag=new THREE.Group();box(0.22,0.28,0.12,0xe9d3a6,0,0,0,bag);const fsh=fishMesh();fsh.scale.setScalar(0.7);fsh.position.set(0,0.17,0);fsh.rotation.z=1.2;bag.add(fsh);bag.position.set(0,-0.66,0.12);ppl[2].p.userData.arms[0].add(bag);
  ppl.forEach(q=>q.p.userData.arms[0].rotation.x=-0.9);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:100px">여러분 주변의<br><span style="color:${C_T}">ENTJ</span>는<br>어떤가요?</div><div class="end2 out" style="top:860px">댓글에 ENTJ 친구를 태그해 주세요!</div><div class="end3 out" style="top:1530px">다음 본편은? 신청소에서 골라 주세요</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2'),e3=ui.querySelector('.end3');
  const T2=LS(8,'n10',2.6);
  return t=>{
    ppl.forEach(q=>{armUp(q.p,1,1);q.p.userData.arms[1].rotation.z=2.55+Math.sin(t*8+q.i)*0.35;q.p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*5+q.i))*0.04;bub(q.b,t,0.4+q.i*0.12)});
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-T2)/0.3)})`;e2.style.opacity=clamp01((t-T2)/0.1);
    e3.style.transform=`scale(${pop((t-T2-0.8)/0.3)})`;e3.style.opacity=clamp01((t-T2-0.8)/0.1);
    cam.position.set(0,1.4,7.4-t*0.12);cam.lookAt(0,2.85,0);
    renderer.render(sc,cam);
  };
};
