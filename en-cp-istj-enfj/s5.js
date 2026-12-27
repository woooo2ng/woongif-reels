// ---------- S5: 해외 출장 호텔 PM 9:59 → 10:00 정각 전화 → 통화 기록 1,095일 → 서울 AM 6:00 · 현지 PM 10:00 → "…내일도 10시에 전화할게." ----------
function skylineTex(){return canvasTex(512,420,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#141a40');g.addColorStop(1,'#3a3a78');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#fff';for(let i=0;i<30;i++)x.fillRect((i*97)%w,(i*53)%(h*0.5),2,2);
  x.fillStyle='#22264a';for(let i=0;i<9;i++)x.fillRect(i*58,h-90-(i%3)*35,50,140);
  x.strokeStyle='#ffd27a';x.lineWidth=7;x.beginPath();x.moveTo(330,h-10);x.lineTo(375,110);x.lineTo(420,h-10);x.stroke();x.beginPath();x.moveTo(345,h-120);x.lineTo(405,h-120);x.stroke();x.beginPath();x.moveTo(358,h-210);x.lineTo(392,h-210);x.stroke();
  x.fillStyle='#ffe39a';for(let i=0;i<40;i++)x.fillRect((i*37)%w,h-60+(i%5)*10,4,4);x.strokeStyle='#fff';x.lineWidth=14;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()})}
S[5]=()=>{
  const r=rng(4501);
  // 호텔(현지)
  const sH=new THREE.Scene();addLights(sH,{sky:0xd0c8ff,ground:0x40385a,hemi:1.0,dir:0.6,sun:0xffd8b0});
  niceRoom(sH,{wall:'#d9c7b0',wacc:'rgba(255,255,255,0.15)',pat:'stripe',floor:'#7a5a48',wz:-1.8,wains:0x9a7a62});
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.25),new THREE.MeshBasicMaterial({map:skylineTex()}));win.position.set(-1.1,2.05,-1.77);sH.add(win);curtains(sH,-1.1,2.05,-1.72,1.9,1.6,0xc98a6a);
  bed(sH,0.55,-0.55,0xffffff,1.9);pendant(sH,1.8,2.6,-1.2,0xffd27a);
  const sc=suitcase(0x4a5aa8,1);sc.position.set(-1.4,0,-0.4);sH.add(sc);
  const F=mkF();sH.add(F);
  const bph=phoneMesh();bph.rotation.x=-Math.PI/2;bph.position.set(1.05,0.63,0.3);sH.add(bph);const glow=glowSprite('rgba(170,210,255,1)',0.9);glow.position.set(1.05,0.7,0.3);sH.add(glow);
  // 서울(ISTJ 방, 새벽)
  const sS=new THREE.Scene();addLights(sS,{sky:0xb8c8ff,ground:0x30304a,hemi:0.9,dir:0.5,sun:0xc8d8ff});
  niceRoom(sS,{wall:'#4a5486',wacc:'rgba(255,255,255,0.08)',pat:'dot',floor:'#6a5a50',wz:-1.6});
  const wS=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.0),new THREE.MeshBasicMaterial({map:canvasTex(240,200,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3a7a');g.addColorStop(1,'#ffb08a');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=10;x.strokeRect(0,0,w,h)})}));wS.position.set(0.9,2.1,-1.57);sS.add(wS);
  bed(sS,-0.3,-0.5,0x9cc9ff,1.9);
  const I=mkI();I.position.set(-0.3,0,-0.2);sitPose(I);I.userData.hip.position.y=0.62;sS.add(I);const iph=holdObj(I,1,phoneMesh(),-0.62,0.1);
  const ib=bI('…I’ll call you again at ten tomorrow.',{fs:60,size:0.0018});ib.material.depthTest=false;ib.renderOrder=10;sS.add(ib);
  const fq=bF('Do you love me?',{fs:60,size:0.0018});fq.material.depthTest=false;fq.renderOrder=10;sH.add(fq);
  const camH=new THREE.PerspectiveCamera(46,W/H,0.1,100),camS=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const C1=capAt(5,1),C2=capAt(5,2),C3=capAt(5,3);
  const RING=1.35,CALL=2.0,LOG=C1+1.0,SPL=C2-0.1,FQ=C3-0.7,CH=C3+1.6;
  const clk=chip('Local PM 9:59',230);clk.style.opacity=0;
  const phn=phoneUI(300,900);phn.style.opacity=0;const scr=phn.querySelector('.kscr');
  scr.innerHTML=`<div class="call"><div class="av">ISTJ</div><div class="nm">ISTJ ♥</div><div class="st">Incoming call</div><div class="say">…How was your day?</div><div class="btns"><i style="background:#ff4a5a"></i><i style="background:#3ccf6a"></i></div></div><div class="logl" style="opacity:0"><div class="lgh">Recent · ISTJ ♥</div><div class="lgs"></div></div>`;
  const st=scr.querySelector('.st'),say=scr.querySelector('.say'),btns=scr.querySelector('.btns'),logl=scr.querySelector('.logl'),lgs=scr.querySelector('.lgs');
  const DAYS=[];for(let i=0;i<12;i++){const d=document.createElement('div');d.className='lgr';lgs.appendChild(d);DAYS.push(d)}
  const ch=chip('1,095 days of calls · 0 missed',1450);ch.style.fontSize='48px';ch.style.opacity=0;
  const sl=el(`<div class="split" style="opacity:0"></div>`);
  const lb1=el(`<div class="slab" style="top:200px;opacity:0">Seoul AM 6:00</div>`),lb2=el(`<div class="slab" style="top:1000px;opacity:0">Local PM 10:00</div>`);
  ev(5,0.3,'thud',0.8);ev(5,RING,'buzz2',1);ev(5,RING+0.5,'buzz2',1);ev(5,CALL,'popup',0.9);ev(5,CALL+0.5,'pop',0.6);
  for(let i=0;i<10;i++)ev(5,LOG+i*0.18,'tick',0.45);ev(5,SPL,'swoosh',0.7);ev(5,FQ,'pop',0.6);ev(5,C3+0.1,'pop',0.6);ev(5,CH,'ping',1);
  return t=>{
    const fu=F.userData;
    // 호텔 상태
    const fl=ease(t/0.4);F.position.set(0.55,0,0.45);F.rotation.y=0;
    if(t<RING+0.3){sitPose(F);fu.hip.position.y=0.66-fl*0.04;fu.head.rotation.x=0.45*fl;fu.arms.forEach(a=>a.rotation.x=-0.3);fFace(F,'frown');}
    else{fu.head.rotation.x=0;sitPose(F);fu.hip.position.y=0.66;fFace(F,t>CALL+0.6?'cry':'oh');fu.arms[1].rotation.x=-2.0;fTears(F,t,t>CALL+0.8&&t<SPL)}
    if(!fu.hp){fu.hp=holdObj(F,1,phoneMesh(),-0.62,0.1);}fu.hp.visible=t>RING+0.3;bph.visible=t<RING+0.3;
    const vib=t>RING&&t<RING+0.3+0.6;bph.position.x=1.05+(vib?Math.sin(t*90)*0.01:0);glow.visible=vib;glow.material.opacity=0.6+0.4*Math.sin(t*20);
    clk.textContent=t<RING?'Local PM 9:59':'Local PM 10:00';if(t<LOG)chipPop(clk,t,0.1);else clk.style.opacity=0;
    // 폰 UI
    const pv=t>CALL&&t<SPL;phn.style.opacity=pv?1:0;phn.style.transform=`translateY(${(1-ease((t-CALL)/0.3))*900}px)`;
    st.textContent=t<CALL+0.45?'Incoming call':'On call 00:0'+Math.min(9,Math.floor(t-CALL-0.45));btns.style.opacity=t<CALL+0.45?1:0;
    say.style.opacity=t>CALL+0.5?1:0;say.style.transform=`scale(${pop((t-CALL-0.5)/0.25)})`;
    logl.style.opacity=t>LOG?1:0;
    if(t>LOG){const n=Math.min(1095,Math.round(ease((t-LOG)/(SPL-LOG-0.2))*1094)+1);DAYS.forEach((d,i)=>{const k=n-i;d.innerHTML=k>0?`<div>Day ${k} · PM 10:00</div><span>Call ✔</span>`:'';d.style.opacity=k>0?1:0})}
    if(t<SPL){scaleBubble(fq,0);scaleBubble(ib,0);sl.style.opacity=0;lb1.style.opacity=0;lb2.style.opacity=0;
      camH.position.set(0.4,1.5,3.4-t*0.08);camH.aspect=W/H;camH.updateProjectionMatrix();camH.lookAt(0.5,1.3,0.0);caption(5,t);renderer.render(sH,camH);return}
    // 분할: 위 서울 새벽 / 아래 현지 밤
    sl.style.opacity=1;lb1.style.opacity=1;lb2.style.opacity=1;
    const iu=I.userData;iu.arms[1].rotation.x=-2.5;iu.arms[1].rotation.z=-0.2;iFace(I,t>C3?'flat':'flat');iBlush(I,t>C3?0.85:0.2);
    fu.arms[1].rotation.x=-2.5;fu.arms[1].rotation.z=0.3;fTears(F,t,false);fFace(F,t>C3+0.6?'cry':'smile');
    fq.position.set(0.55,1.62,0.45);scaleBubble(fq,t>FQ&&t<C3+0.2?pop((t-FQ)/0.2):0);
    ib.position.set(-0.3,1.72,-0.2);scaleBubble(ib,t>C3?pop((t-C3)/0.22):0);
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    camS.aspect=W/(H/2);camS.updateProjectionMatrix();camS.position.set(-0.3,1.45,2.7);camS.lookAt(-0.3,1.5,-0.3);
    camH.aspect=W/(H/2);camH.updateProjectionMatrix();camH.position.set(0.55,1.35,2.9);camH.lookAt(0.55,1.45,0.3);
    renderSplit(sS,camS,sH,camH);caption(5,t);
  };
};
// ---------- S6: 밤 골목, 둘이 손 흔들기 (질문 엔딩) ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#121735,#28306a 60%,#3e3f7a)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a3068,14,40);addLights(scene,{sky:0x9aa8ff,ground:0x202040,hemi:1.2,dir:0.6,sun:0xd0d8ff});
  const r=rng(4601);stars(scene,220,r,{y0:4,h:22,z:-24,w:60});
  const moon=new THREE.Mesh(new THREE.CircleGeometry(1.0,24),basic(0xfff0c0));moon.position.set(3.0,8.5,-22);scene.add(moon);const mg=glowSprite('rgba(255,240,190,1)',6);mg.position.copy(moon.position);scene.add(mg);
  for(let i=0;i<7;i++){const h=makeHouse(r,{w:2+r()*0.8,h:1.8+r()*0.8});h.position.set(-7+i*2.4,0,-5-(i%2)*0.8);scene.add(h)}
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(0x3a4060));gr.rotation.x=-Math.PI/2;scene.add(gr);
  sidewalk(scene,0);streetLamp(scene,-1.8,-1.2);
  const I=mkI();I.position.set(-0.45,0,0);I.rotation.y=0.15;scene.add(I);const iph=holdObj(I,0,phoneMesh(),-0.62,0.1);
  const F=mkF();F.position.set(0.45,0,0.05);F.rotation.y=-0.15;scene.add(F);
  const hb=makeBubble('♥',{bg:'#ffe0f0',fg:'#e2557a',fs:80,size:0.0036});hb.position.set(0,1.9,0.1);scene.add(hb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:96px">Do you know any<br><span style="color:${C_E}">ISTJ</span>×<span style="color:${C_W}">ENFJ</span><br>couples?</div><div class="end2 out" style="top:800px">Tag them in the comments!</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');const T2=capAt(6,1);
  ev(6,0.1,'pop',0.6);ev(6,0.45,'sparkle',0.5);ev(6,T2,'pop',0.6);
  return t=>{
    armUp(F,1,1);F.userData.arms[1].rotation.z=2.6+Math.sin(t*9)*0.35;F.userData.hip.position.y=0.8+Math.abs(Math.sin(t*6))*0.05;fFace(F,'smile');
    armUp(I,1,0.85);I.userData.arms[1].rotation.z=-0.2+Math.sin(t*3)*0.15;iFace(I,'smile');iBlush(I,0.5);
    scaleBubble(hb,pop((t-0.4)/0.25));
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-T2)/0.3)})`;e2.style.opacity=clamp01((t-T2)/0.1);
    cam.position.set(0,1.4,6.0-t*0.12);cam.lookAt(0,2.25,0);
    renderer.render(scene,cam);
  };
};
