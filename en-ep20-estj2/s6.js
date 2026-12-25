// ---------- S6: 질문 장면 — 밤 동네, 체크리스트·축구공·라벨 상자 든 3명 ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#1c2350,#2f4a6a 55%,#5a7a8a)';
  const r=rng(2061);const sc=new THREE.Scene();addLights(sc,{sky:0xb8d0ff,ground:0x40384a,hemi:1.3,dir:0.8,sun:0xffe2b8,dpos:[-4,6,8]});
  floorPlane(sc,0x5a6a5e);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(40,3),lamb(0x8a8e9a));road.rotation.x=-Math.PI/2;road.position.set(0,0.01,0.6);sc.add(road);
  for(let i=0;i<6;i++){const h=makeHouse(r,{w:2.2+r()*0.6,h:1.8+r()*0.6});h.position.set(-6.5+i*2.6,0,-2.8-(i%2)*0.6);sc.add(h)}
  stars(sc,180,r,{y0:6,h:14,z:-20,w:40});
  const moon=glowSprite('rgba(255,246,216,1)',2.2);moon.position.set(3.5,7.5,-12);sc.add(moon);
  const ppl=[];[[-1.1,0],[0,0.3],[1.1,0]].forEach(([x,z],i)=>{const p=i===1?mkWoman(r,{shirt:0x5ccf7a}):makePerson(r,{shirt:i?0xffd84d:0x6c8ebf});smileMouth(p);p.position.set(x,0,z+0.6);p.rotation.y=(1-i)*0.15;sc.add(p);
    const b=bT('ESTJ',{fs:66,size:0.0032});b.position.y=2.15;p.add(b);ppl.push({p,b,i})});
  // 소품: 체크리스트 / 축구공 / 라벨 상자
  const cb=canvasPlane(0.3,0.4,400,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#8a5a3c';x.fillRect(0,0,w,h*0.08);for(let i=0;i<4;i++){txt(x,'✔',w*0.18,h*(0.22+i*0.2),h*0.12,'#1f9a4a');x.fillStyle='#bbb';x.fillRect(w*0.32,h*(0.21+i*0.2),w*0.55,h*0.03)}});
  cb.position.set(0,-0.62,0.14);cb.rotation.x=0.9;ppl[0].p.userData.arms[0].add(cb);
  const ball=soccerBall();ball.position.set(0,-0.72,0.12);ppl[1].p.userData.arms[0].add(ball);
  const bx=labelBox(ppl[2].p.userData.arms[0],'Kitchen');bx.scale.setScalar(0.45);bx.position.set(0,-0.75,0.18);
  ppl.forEach(q=>q.p.userData.arms[0].rotation.x=-0.9);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:100px">What's the<br><span style="color:${C_T}">ESTJ</span><br>in your life like?</div><div class="end2 out" style="top:860px">Tag your hardworking ESTJ friend!</div><div class="end3 out" style="top:1530px">Which type is next? Tell us below!</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2'),e3=ui.querySelector('.end3');
  const T2=LS(6,'n7',2.6);
  return t=>{
    ppl.forEach(q=>{armUp(q.p,1,1);q.p.userData.arms[1].rotation.z=2.55+Math.sin(t*8+q.i)*0.35;q.p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*5+q.i))*0.04;bub(q.b,t,0.4+q.i*0.12)});
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-T2)/0.3)})`;e2.style.opacity=clamp01((t-T2)/0.1);
    e3.style.transform=`scale(${pop((t-T2-0.8)/0.3)})`;e3.style.opacity=clamp01((t-T2-0.8)/0.1);
    cam.position.set(0,1.4,7.4-t*0.12);cam.lookAt(0,2.85,0);
    renderer.render(sc,cam);
  };
};
