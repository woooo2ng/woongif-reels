// ---------- S0: 카페 — "반려돌 구독 서비스 어때?" → "천재 아냐?!" → 아이디어 47개, 실행 0개 ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#ffe2c0,#fff1e0)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.45,dir:1.0,dpos:[3,8,9],ground:0x9a7a60});
  const r=rng(1901);
  floorTex(scene,30,30,(x,w,h)=>plank(x,w,h,'#c99868','rgba(110,70,40,.35)'),{rx:6,ry:6});
  // 뒷벽: 벽돌 + 큰 창
  wallTex(scene,20,7,-2.4,(x,w,h)=>{x.fillStyle='#e9d2bc';x.fillRect(0,0,w,h);x.strokeStyle='#d8bba0';x.lineWidth=4;for(let y=0;y<h;y+=32){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();for(let xx=((y/32)%2)*40;xx<w;xx+=80){x.beginPath();x.moveTo(xx,y);x.lineTo(xx,y+32);x.stroke()}}},{rx:4,ry:2});
  windowView(scene,-0.2,2.25,-2.36,4.6,2.7,(x,w,h)=>{skyDraw('#9fd0ff','#e6f4ff')(x,w,h);cityDraw(rng(5),0.0,false)(x,w,h);x.fillStyle='#8fc07a';for(let i=0;i<6;i++){x.beginPath();x.arc(i*w/5,h*0.82,48,0,7);x.fill()}x.fillStyle='#b9b2a8';x.fillRect(0,h*0.9,w,h*0.1)},{mid:true});
  // 창밖 지나가는 사람
  const walkers=[];for(let i=0;i<3;i++){const p=makePerson(rng(300+i));p.scale.setScalar(0.55);p.position.set(-4+i*2.6,0.4,-3.2);p.rotation.y=Math.PI/2;scene.add(p);walkers.push(p)}
  // 오른쪽 카운터 + 커피 머신 + 메뉴판
  const cnt=new THREE.Group();box(2.4,1.05,0.7,0x7a5236,0,0.52,0,cnt);box(2.5,0.08,0.8,0xf4efe6,0,1.08,0,cnt);
  box(0.6,0.5,0.4,0xc0c4cc,-0.4,1.37,-0.05,cnt);box(0.5,0.1,0.3,0x333333,-0.4,1.2,0.08,cnt);cyl(0.04,0.04,0.12,0x222222,-0.52,1.3,0.12,cnt,8);cyl(0.04,0.04,0.12,0x222222,-0.28,1.3,0.12,cnt,8);
  for(let i=0;i<4;i++)mug([0xffffff,0xffd0a0,0xa8d8c8,0xffffff][i],0.3+i*0.18,1.12,-0.1,cnt);
  const cake=new THREE.Group();cyl(0.18,0.18,0.02,0xffffff,0,0,0,cake);cyl(0.13,0.13,0.12,0xffe6c8,0,0.07,0,cake);cyl(0.13,0.13,0.03,0xff9fb8,0,0.145,0,cake);cake.position.set(0.85,1.13,0.1);cnt.add(cake);
  cnt.position.set(3.6,0,-1.6);cnt.rotation.y=-0.25;scene.add(cnt);
  const menu=texPlaneL(1.5,1.0,300,(x,w,h)=>{x.fillStyle='#2f3a36';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`900 52px ${FONT}`;x.fillText('MENU',30,70);x.font=`700 34px ${FONT}`;
    ['아메리카노  4.5','카페라떼  5.0','딸기라떼  6.0','오늘의 케이크  6.5'].forEach((s,i)=>x.fillText(s,30,140+i*52))});menu.position.set(3.4,2.7,-2.3);scene.add(menu);
  // 선반 + 화분
  const sh=new THREE.Group();box(1.6,0.06,0.3,0x8a5a32,0,0,0,sh);box(1.6,0.06,0.3,0x8a5a32,0,0.55,0,sh);for(let i=0;i<4;i++)mug([0xff9fb8,0xffffff,0xffd36a,0xa8c8ff][i],-0.55+i*0.36,0.03,0,sh);
  for(let i=0;i<3;i++){const b=box(0.12,0.32,0.22,[0xe57a5a,0x6a8ad0,0xf0c050][i],-0.5+i*0.14,0.75,0,sh)}
  sh.position.set(-3.4,2.2,-2.2);scene.add(sh);
  plant(scene,-2.95,-1.8,1.3);plant(scene,2.2,-2.0,0.9,0xffffff);
  pendant(scene,-0.05,3.45,0.3);pendant(scene,2.5,3.45,-0.6);pendant(scene,-2.6,3.45,-0.6);
  // 뒤 손님
  const bgT=table(scene,-2.5,-0.9,0.9,0.9,0xffffff);const bgp=[];for(const s of[-1,1]){const p=makePerson(rng(400+s));p.position.set(-2.5+s*0.62,0,-0.9);p.rotation.y=-s*Math.PI/2;sitPose(p);scene.add(p);bgp.push(p);chair(scene,-2.5+s*0.62,-0.9,-s*Math.PI/2+Math.PI)}
  mug(0xffffff,-2.6,0.81,-0.9,scene);mug(0xffd0a0,-2.35,0.81,-0.85,scene);
  // 메인 테이블
  const tb=new THREE.Group();cyl(0.62,0.62,0.06,0xffffff,0,0.92,0,tb,28);cyl(0.06,0.06,0.9,0x555560,0,0.45,0,tb,8);cyl(0.32,0.32,0.04,0x555560,0,0.02,0,tb,16);tb.position.set(0,0,0.15);scene.add(tb);
  mug(0xffb84d,0.24,0.95,0.3,scene);mug(0xff8fa8,-0.26,0.95,0.32,scene);
  const pc=new THREE.Group();cyl(0.13,0.13,0.015,0xffffff,0,0,0,pc,16);const sl=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,0.09,3,1,false,0,Math.PI/3),lamb(0xffe6c8));sl.position.y=0.05;pc.add(sl);pc.position.set(0.02,0.96,0.02);scene.add(pc);
  // ENFJ 노트
  const note=new THREE.Group();box(0.34,0.015,0.24,0xff8fa8,0,0,0,note);const pg=texPlaneL(0.31,0.21,600,(x,w,h)=>{x.fillStyle='#fffef4';x.fillRect(0,0,w,h);x.strokeStyle='#c9d8f0';x.lineWidth=3;for(let y=22;y<h;y+=18){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}x.fillStyle='#c2185b';x.font=`900 20px ${FONT}`;x.fillText('★ 오빠 아이디어',8,18)});pg.rotation.x=-Math.PI/2;pg.position.y=0.011;note.add(pg);
  note.position.set(-0.3,0.955,0.38);note.rotation.y=0.3;scene.add(note);
  chair(scene,-0.95,0.15,Math.PI/2,0xa06c3e);chair(scene,0.95,0.15,-Math.PI/2,0xa06c3e);
  const F=mkF();F.position.set(-0.95,0,0.15);F.rotation.y=Math.PI/2-0.3;sitPose(F);scene.add(F);
  const T=mkT();T.position.set(0.95,0,0.15);T.rotation.y=-Math.PI/2+0.3;sitPose(T);scene.add(T);
  shadowDisc(scene,0,0.15,1.1,0.2);
  // 전구
  const bulb=new THREE.Group();const bg_=new THREE.Mesh(new THREE.SphereGeometry(0.13,20,16),basic(0xfff07a));bulb.add(bg_);cyl(0.06,0.06,0.09,0x9a9aa8,0,-0.15,0,bulb,12);const bgl=glowSprite('rgba(255,240,120,1)',0.9);bulb.add(bgl);bulb.position.set(0.98,2.08,0.2);scene.add(bulb);
  const q=bT('반려돌 구독 서비스 어때?',{fs:56,size:0.0022});q.position.set(0.45,1.9,0.4);scene.add(q);
  const g=bF('와 천재 아냐?!',{fs:66,size:0.0026});g.position.set(-0.62,1.82,0.35);scene.add(g);
  const IDEAS=['고양이 번역기','줄 서 주는 로봇','칭찬 자판기','우산 구독','양말 짝 찾기 앱','라면 타이머 모자','회의 대신 가는 AI','반려돌 호텔','셀카봉 드론','2층 김치냉장고','낮잠 대행','배달 다이어트판'];
  const IP=[[0.3,1.9],[0.7,2.02],[0.0,2.12],[0.6,2.24],[0.05,2.36],[0.65,2.47],[-0.05,2.58],[0.55,2.69],[0.1,2.8],[0.65,2.9],[0.0,3.0],[0.5,3.1]];
  const ib=IDEAS.map((s,i)=>{const b=bT(s,{fs:54,size:0.0022});b.position.set(IP[i][0],IP[i][1],0.35+(i%2)*0.05);scene.add(b);return b});
  const sp=sparkles(scene,8,r,{x:-0.9,y:1.6,z:0.4,w:0.9,h:0.5,size:0.0035});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const [tag,t1,t2]=titleUI('궁합편');
  const ch=chip('',230);ch.style.fontSize='50px';
  const stp=document.createElement('div');stp.style.cssText='position:absolute;left:50%;top:760px;transform:translate(-50%,0);border:12px solid #e8384f;color:#e8384f;font-weight:900;font-size:120px;padding:4px 40px;border-radius:24px;background:rgba(255,255,255,.85);letter-spacing:-2px;white-space:nowrap';stp.textContent='실행 0개';ui.appendChild(stp);
  const c=CAPT[0],m=TM.M[0];
  return t=>{
    const fo=1-clamp01((t-c[1]+0.15)/0.35);
    tag.style.transform=`translateX(-50%) scale(${pop(t/0.25)})`;tag.style.opacity=fo;
    t1.style.transform=`scale(${pop((t-0.05)/0.3)})`;t1.style.opacity=Math.min(clamp01((t-0.05)/0.08),fo);
    t2.style.transform=`scale(${pop((t-0.25)/0.35)})`;t2.style.opacity=Math.min(clamp01((t-0.25)/0.08),fo);
    walkers.forEach((p,i)=>{p.position.x=-4.5+((t*0.5+i*2.6)%9);walkPose(p,t*7+i,0.5)});
    // 전구 + 첫 아이디어
    const bk=pop((t-m.idea+0.1)/0.25)*(1-ease((t-m.burst0)/0.2));bulb.scale.setScalar(Math.max(0.001,bk));bulb.visible=bk>0.01;bgl.material.opacity=0.6+0.4*Math.sin(t*12);
    show(q,t,m.idea,m.genius-0.15);
    show(g,t,m.genius-0.1,m.burst1+0.3);
    // 아이디어 폭주
    const span=m.burst1-m.burst0;
    ib.forEach((b,i)=>{if(i===0)return;const t0=m.burst0+i*span/12;scaleBubble(b,pop((t-t0)/0.2)*(1-ease((t-m.zero+0.55-i*0.03)/0.2))*(1+0.04*Math.sin(t*8+i)))});
    if(t>m.burst0){const b0=ib[0];scaleBubble(b0,pop((t-m.burst0)/0.2)*(1-ease((t-m.zero+0.55)/0.2)))}else scaleBubble(ib[0],0);
    updSparkles(sp,t,m.genius);
    // 포즈
    const tu=T.userData,fu=F.userData;
    face(T,t>m.idea&&t<m.zero?'open':(t>m.zero?'flat':'smile'));
    if(t>m.idea&&t<m.zero){tu.arms[1].rotation.set(-1.6+Math.sin(t*9)*0.4,0,0);tu.arms[0].rotation.set(-1.2+Math.cos(t*7)*0.3,0,0);tu.head.rotation.z=Math.sin(t*5)*0.1}else{tu.arms.forEach(a=>a.rotation.set(-0.9,0,0));tu.head.rotation.z=0}
    if(t>m.genius-0.1&&t<m.genius+1.2){clapPose(F,t,true);face(F,'squint')}
    else if(t>m.burst0){fu.arms[1].rotation.set(-1.25,0,-0.1+Math.sin(t*16)*0.12);fu.arms[0].rotation.set(-0.95,0,0);face(F,'smile');fu.head.rotation.x=0.25}
    else{fu.arms.forEach(a=>a.rotation.set(-0.9,0,0));face(F,'smile');fu.head.rotation.x=0}
    if(t>m.zero){fu.head.rotation.x=0.1;}
    const n=Math.round(clamp01((t-m.burst0)/span)*46)+1;
    if(t<m.burst0)ch.style.opacity=0;else{ch.textContent=t<m.zero-0.3?`ENTP 오늘의 아이디어 ${n}개`:'아이디어 47개 · 실행 0개';chipPop(ch,t<m.zero-0.3?t:t-m.zero+0.3,m.burst0)}
    const sk=pop((t-m.zero)/0.18);stp.style.opacity=t>m.zero?1:0;stp.style.transform=`translate(-50%,0) rotate(-8deg) scale(${t>m.zero?2.2-1.2*sk:0})`;
    // 카메라: 투샷 → 아이디어 쌓일 때 살짝 위로
    const up=ease((t-m.burst0)/1.5)*0.45;
    cam.position.set(0.05,1.95+up*0.6,5.9-t*0.04);cam.lookAt(0.05,1.3+up,0);
    caption(0,t);renderer.render(scene,cam);
  };
};

// ---------- S1: 밤, ENFJ 방 — 상담 전화 2시간, ENTP 스케치북 쪽지 → 웃참 실패 ----------
S[1]=()=>{
  bgEl.style.background='linear-gradient(#2a2650,#3c3470)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xd8c8ff,ground:0x4a3a5a,hemi:1.0,dir:0.55,sun:0xffd8b0,dpos:[-3,6,6]});
  const r=rng(1902);
  floorTex(scene,30,30,(x,w,h)=>plank(x,w,h,'#b8906a','rgba(90,60,40,.3)'),{rx:5,ry:5});
  wallTex(scene,20,7,-2.2,(x,w,h)=>{x.fillStyle='#f3dfe8';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<w;i+=64)for(let j=0;j<h;j+=64){x.beginPath();x.arc(i+32,j+32,4,0,7);x.fill()}},{rx:4,ry:2});
  windowView(scene,1.6,2.3,-2.16,1.9,1.5,(x,w,h)=>{skyDraw('#1c1f48','#3c3a78')(x,w,h);x.fillStyle='#fff3c4';x.beginPath();x.arc(w*0.78,h*0.25,28,0,7);x.fill();cityDraw(rng(7),0.45,true)(x,w,h)});
  const cur=box(0.3,1.9,0.06,0xff9fb8,0.5,2.3,-2.1);scene.add(cur);const cur2=box(0.3,1.9,0.06,0xff9fb8,2.7,2.3,-2.1);scene.add(cur2);
  const fl=fairyLights(scene,-3.2,0.3,3.3,-2.1,12,0.35);
  scene.add(frame(0.7,0.9,(x,w,h)=>{x.fillStyle='#ffd6e0';x.fillRect(0,0,w,h);x.fillStyle='#ff6f91';x.font=`900 70px ${FONT}`;x.textAlign='center';x.fillText('♥',w/2,h*0.45);x.fillStyle='#7a3a5a';x.font=`900 26px ${FONT}`;x.fillText('BE KIND',w/2,h*0.75)},0xffffff));scene.children.at(-1).position.set(-2.4,2.3,-2.1);
  scene.add(frame(0.6,0.6,(x,w,h)=>{x.fillStyle='#d8eaff';x.fillRect(0,0,w,h);x.fillStyle='#8fc07a';x.beginPath();x.arc(w/2,h,60,0,7);x.fill()},0xffe0a8));scene.children.at(-1).position.set(-1.5,2.5,-2.1);
  // 침대
  const bed=new THREE.Group();box(2.0,0.4,1.4,0xd8c0a8,0,0.2,0,bed);box(1.96,0.2,1.36,0xfff6fa,0,0.5,0,bed);box(1.4,0.14,1.38,0xffb8c8,0.3,0.65,0,bed);
  for(const z of[-0.35,0.35])box(0.4,0.16,0.5,0xffffff,-0.75,0.68,z,bed);box(0.12,0.9,1.4,0xc0a088,-1.0,0.65,0,bed);
  const plush=new THREE.Group();const pb=new THREE.Mesh(new THREE.SphereGeometry(0.16,16,12),smooth(0xe8c8a0));plush.add(pb);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.06,10,8),smooth(0xe8c8a0));e.position.set(s*0.11,0.13,0);plush.add(e)}plush.position.set(-0.75,0.92,0.1);bed.add(plush);
  bed.position.set(-1.0,0,-1.2);bed.rotation.y=-Math.PI/2;bed.scale.y=0.72;scene.add(bed);   // 침대를 낮춰 앉은 높이에 맞춤
  // 책상 + 스탠드
  const dk=new THREE.Group();box(1.3,0.06,0.6,0xf4efe6,0,0.76,0,dk);for(const s of[-1,1])box(0.06,0.76,0.56,0xd8d0c4,s*0.6,0.38,0,dk);
  box(0.42,0.03,0.3,0x9aa0aa,0.25,0.8,0.05,dk);const scr=box(0.42,0.28,0.02,0x3a3f4a,0.25,0.95,-0.1,dk);scr.rotation.x=-0.2;
  for(let i=0;i<4;i++)box(0.06,0.26-i*0.02,0.2,[0xff8fa8,0x8fb8ff,0xffd36a,0x9ad8b8][i],-0.5+i*0.07,0.92,-0.15,dk);
  cyl(0.08,0.1,0.03,0x444444,-0.2,0.8,0,dk,12);cyl(0.012,0.012,0.4,0x444444,-0.2,1.0,0,dk,6);const ls=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.14,14,1,true),new THREE.MeshLambertMaterial({color:0xffd36a,side:THREE.DoubleSide}));ls.position.set(-0.2,1.22,0);dk.add(ls);
  const lg=glowSprite('rgba(255,220,150,1)',1.6);lg.position.set(-0.2,1.12,0.05);dk.add(lg);
  dk.position.set(2.2,0,-1.75);scene.add(dk);const LL=new THREE.PointLight(0xffd59a,2.0,5,1.5);LL.position.set(2.0,1.4,-1.4);scene.add(LL);
  // 러그 + 빈백
  const rug=new THREE.Mesh(new THREE.CircleGeometry(1.4,40),lamb(0xd8c8f0));rug.rotation.x=-Math.PI/2;rug.position.set(0.3,0.01,0.2);scene.add(rug);
  const bb=new THREE.Mesh(new THREE.SphereGeometry(0.55,24,16),lamb(0x8fd0c8));bb.scale.set(1,0.55,1);bb.position.set(0.85,0.28,0.25);scene.add(bb);
  plant(scene,-3.0,-1.7,1.1);
  const F=mkF();F.position.set(-0.55,0.0,-0.42);F.rotation.y=0.35;sitPose(F);scene.add(F);   // 침대 모서리에 걸터앉기
  const T=mkT();T.position.set(0.85,0.0,0.3);T.rotation.y=-0.75;sitPose(T);T.userData.hip.position.y=0.5;scene.add(T);
  shadowDisc(scene,0.85,0.3,0.6,0.25);
  // 통화 자세: 기본 오른팔을 숨기고, 팔꿈치가 굽은 2마디 팔을 만들어 폰을 귀에 댐
  const fuh=F.userData.hip;F.userData.arms[1].visible=false;
  const seg=(a,b,w,col)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);const L=A.distanceTo(B);const m=new THREE.Mesh(new THREE.BoxGeometry(w,L,w),lamb(col));m.position.copy(A).add(B).multiplyScalar(0.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());fuh.add(m);return m};
  const SH=[0.33,0.6,0.0],EL=[0.56,0.45,0.22],HD=[0.45,0.92,0.16];
  seg(SH,EL,0.15,0xfdfbff);seg(EL,HD,0.14,0xfdfbff);
  const hand=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.12,0.12),lamb(0xffe3cf));hand.position.set(...HD);fuh.add(hand);
  const ph=phoneMesh();ph.scale.setScalar(1.1);ph.position.set(0.42,1.0,0.13);ph.rotation.set(-0.1,Math.PI/2-0.35,0.1);fuh.add(ph);
  // 스케치북
  const sk=new THREE.Group();box(0.62,0.46,0.02,0x3a3a40,0,0,0,sk);
  const pages=[0,1,2].map(i=>{const p=texPlaneL(0.58,0.42,700,(x,w,h)=>{x.fillStyle='#fffdf6';x.fillRect(0,0,w,h);x.strokeStyle='#333';x.fillStyle='#333';x.lineWidth=5;x.lineCap='round';x.textAlign='center';
      if(i===0){x.font=`900 64px ${FONT}`;x.fillText('배고파…',w/2,95);x.beginPath();x.arc(w/2,200,55,0,7);x.stroke();x.beginPath();x.arc(w/2-20,190,6,0,7);x.arc(w/2+20,190,6,0,7);x.fill();x.beginPath();x.arc(w/2,240,18,Math.PI*1.1,Math.PI*1.9);x.stroke();x.fillStyle='#8fd3ff';x.beginPath();x.ellipse(w/2+30,215,6,12,0,0,7);x.fill()}
      if(i===1){x.font=`900 56px ${FONT}`;x.fillText('나 투명인간임?',w/2,90);x.setLineDash([12,12]);x.beginPath();x.arc(w/2,170,40,0,7);x.stroke();x.beginPath();x.moveTo(w/2,210);x.lineTo(w/2,265);x.moveTo(w/2-50,230);x.lineTo(w/2+50,230);x.stroke();x.setLineDash([])}
      if(i===2){x.font=`900 46px ${FONT}`;x.fillText('지금 통화 상대 표정',w/2,70);x.beginPath();x.arc(w/2,180,80,0,7);x.stroke();x.lineWidth=7;x.beginPath();x.moveTo(w/2-45,150);x.lineTo(w/2-15,165);x.moveTo(w/2+45,150);x.lineTo(w/2+15,165);x.stroke();x.beginPath();x.arc(w/2-32,175,9,0,7);x.arc(w/2+28,180,14,0,7);x.fill();x.beginPath();x.ellipse(w/2,225,30,14,0.2,0,7);x.stroke();x.fillStyle='#ff8fb3';x.beginPath();x.ellipse(w/2+5,236,12,10,0,0,Math.PI);x.fill()}});
    p.position.z=0.012+i*0.001;sk.add(p);return p});
  sk.position.set(0.45,1.22,0.2);sk.rotation.set(-0.08,-0.35,0);scene.add(sk);
  const skd=document.createElement('div');skd.style.cssText='position:absolute;left:150px;width:780px;top:330px;height:560px;background:#3a3a40;border-radius:26px;box-shadow:0 26px 60px rgba(0,0,0,.45);padding:24px;box-sizing:border-box;transform-origin:85% 100%';
  const skc=document.createElement('canvas');skc.width=696;skc.height=504;skc.style.cssText='width:732px;height:512px;border-radius:12px;display:block';skd.appendChild(skc);ui.appendChild(skd);
  const pageImgs=pages.map(p=>p.material.map.image);
  const b1=bF('응… 응…',{fs:60,size:0.0024}),b2=bF('그랬구나…',{fs:60,size:0.0024}),b3=bF('속상했겠다 ㅠ',{fs:60,size:0.0024});[b1,b2,b3].forEach(b=>{b.position.set(-0.45,1.78,-0.55);scene.add(b)});
  const pf=bF('푸핫!!',{fs:90,size:0.0032});pf.position.set(-0.45,1.8,-0.5);scene.add(pf);
  const pq=bG('…너 지금 웃어?',{fs:58,size:0.0021,bg:'#e8e8ee',fg:'#444'});pq.position.set(0.05,1.5,-0.4);scene.add(pq);
  const no=bF('아니 아니!!',{fs:70,size:0.0026});no.position.set(-0.5,1.9,-0.5);scene.add(no);
  const zz=bT('…',{fs:70,size:0.0026});zz.position.set(0.85,1.55,0.35);scene.add(zz);
  const hs=sprinkleHearts(scene,6,r,{x:-0.55,w:0.8,z:-0.5,size:0.003});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('',230);ch.style.fontSize='50px';const ch2=chip('상담 대기 3명',330);ch2.style.fontSize='40px';ch2.style.background='#ffe3ea';ch2.style.color='#9a2346';
  const c=CAPT[1],m=TM.M[1];
  return t=>{
    fl.forEach((g,i)=>g.material.opacity=0.6+0.4*Math.sin(t*3+i));
    const fu=F.userData,tu=T.userData;
    fu.arms[0].rotation.set(-0.8,0,0);
    const nod=t<m.hold?Math.max(0,Math.sin(t*5))*0.12:0;fu.head.rotation.x=nod;
    const cyc=Math.floor(t/1.3)%3;[b1,b2,b3].forEach((b,i)=>scaleBubble(b,t<m.hold-0.3&&cyc===i?pop((t%1.3)/0.2):0));
    // ENTP
    show(zz,t,0.6,c[2]);
    if(t<m.sk){tu.head.rotation.z=0.25*Math.sin(t*1.2);tu.arms.forEach(a=>a.rotation.set(-0.5,0,0));face(T,'flat');sk.visible=false}
    else{sk.visible=true;const k=pop((t-m.sk)/0.35);tu.arms[1].rotation.set(-1.25*k,0,0.12*k);tu.arms[0].rotation.set(-1.25*k,0,-0.12*k);tu.head.rotation.z=0;face(T,'smile');sk.scale.setScalar(Math.max(0.01,k));
      // 스케치북을 양손 앞에 붙임 (팔이 뚫고 나오지 않게)
      T.updateMatrixWorld(true);const hA=new THREE.Vector3(),hB=new THREE.Vector3();tu.arms[0].children[1].getWorldPosition(hA);tu.arms[1].children[1].getWorldPosition(hB);
      const mid=hA.add(hB).multiplyScalar(0.5);const fy=T.rotation.y;sk.position.set(mid.x+Math.sin(fy)*0.1,mid.y+0.14,mid.z+Math.cos(fy)*0.1);sk.rotation.set(-0.12,fy,0)}
    const pi=t<m.p2?0:t<m.p3?1:2;pages.forEach((p,i)=>p.visible=i===pi);
    const sv=t>m.p1-0.1&&t<m.burst+0.1;skd.style.display=sv?'block':'none';if(sv){const fk=[m.p1,m.p2,m.p3][pi];const k=pop((t-fk+0.02)/0.22);skd.style.transform=`scale(${pi===0?k:0.9+0.1*k}) rotate(${-2+pi*2}deg)`;const cx=skc.getContext('2d');if(skc.dataset.p!=pi){skc.dataset.p=pi;cx.drawImage(pageImgs[pi],0,0,696,504)}skd.style.opacity=1-clamp01((t-m.burst+0.05)/0.15)}
    // ENFJ 표정: 웃참 → 터짐
    if(t<m.p1)face(F,'smile');
    else if(t<m.burst){face(F,'puff');const sh=clamp01((t-m.p1)/(m.burst-m.p1));F.position.x=-0.55+Math.sin(t*40)*0.012*sh;fu.head.rotation.z=Math.sin(t*30)*0.03*sh}
    else if(t<m.q){face(F,'laugh');F.position.x=-0.55;fu.head.rotation.x=-0.25+Math.sin(t*18)*0.08;fu.arms[0].rotation.set(-1.6,0,0.3)}
    else if(t<m.no){face(F,'open');fu.head.rotation.x=0}
    else{face(F,'smile');fu.arms[0].rotation.set(-1.4,0,0.2+Math.sin(t*25)*0.5)}
    show(pf,t,m.burst,m.q-0.05,0.18);show(pq,t,m.q,1e9,0.2);show(no,t,m.no,1e9,0.2);
    updHearts(hs,t<m.q?t:-1,m.burst+0.2,1.6,0.9);
    const sec=Math.floor(t*37)%60;
    ch.textContent=t<m.burst?`통화 중 · 1시간 58분 ${String(sec).padStart(2,'0')}초`:'웃참 실패 1회';chipPop(ch,t<m.burst?t:t-m.burst,0.05);
    ch2.style.opacity=t<c[2]?1:1-clamp01((t-c[2])/0.3);ch2.style.transform=`translateX(-50%) scale(${pop((t-0.4)/0.3)})`;
    // 카메라: 투샷 → 쪽지 들이밀 때 ENFJ 쪽으로
    const A=[[0.2,1.95,5.4],[0.15,1.3,-0.3]],B=[[-0.05,1.75,3.9],[-0.05,1.35,-0.4]];
    camLerp(cam,A,B,clamp01((t-m.p1)/2.0));
    caption(1,t);renderer.render(scene,cam);
  };
};

// ---------- S2: 아침 부엌 — 칭찬 스티커판 → "나 애야?" → 스티커 112개 ----------
S[2]=()=>{
  bgEl.style.background='linear-gradient(#bfe6ff,#eaf7ff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.55,dir:1.2,dpos:[-4,8,7]});
  const r=rng(1903);
  floorTex(scene,30,30,(x,w,h)=>{x.fillStyle='#e8e2d8';x.fillRect(0,0,w,h);x.fillStyle='#d6cfc2';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)x.fillRect(i*128,j*128,128,128)},{rx:6,ry:6});
  wallTex(scene,20,7,-1.8,(x,w,h)=>{x.fillStyle='#fdf6ea';x.fillRect(0,0,w,h)},{rx:1});
  const tile=texPlaneL(4.6,0.9,200,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.strokeStyle='#cfe3ee';x.lineWidth=4;for(let i=0;i<w;i+=45){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let j=0;j<h;j+=45){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}});tile.position.set(0.3,1.5,-1.78);scene.add(tile);
  // 하부장·상판·싱크
  const kc=new THREE.Group();box(4.6,0.9,0.7,0xa8d8c8,0,0.45,0,kc);box(4.7,0.07,0.76,0xf8f4ee,0,0.93,0,kc);
  for(let i=0;i<6;i++){box(0.7,0.75,0.02,0xb8e4d6,-1.95+i*0.78,0.45,0.36,kc);box(0.18,0.03,0.03,0xc0c0c8,-1.95+i*0.78,0.75,0.38,kc)}
  box(0.8,0.05,0.5,0xc8ccd4,-0.6,0.95,0,kc);cyl(0.025,0.025,0.35,0xc0c4cc,-0.6,1.12,-0.2,kc,8);box(0.04,0.04,0.2,0xc0c4cc,-0.6,1.28,-0.12,kc);
  box(0.6,0.03,0.5,0x333338,1.2,0.97,0,kc);for(const a of[-0.13,0.13])cyl(0.09,0.09,0.01,0x555,1.2+a,0.99,0,kc,16);
  const pot=cyl(0.17,0.15,0.18,0xff8f6a,1.07,1.08,0,kc,16);box(0.3,0.02,0.02,0x333,1.32,1.12,0,kc);
  const bowl=new THREE.Mesh(new THREE.SphereGeometry(0.17,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2),lamb(0xffffff));bowl.position.set(2.0,1.14,0.05);kc.add(bowl);
  for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,10),lamb([0xff5a4a,0xffd23a,0x7ac05a,0xff8a3a][i]));f.position.set(1.95+(i%2)*0.1,1.13+Math.floor(i/2)*0.06,0.02+(i%3)*0.04);kc.add(f)}
  kc.position.set(0.3,0,-1.4);scene.add(kc);
  // 상부장 + 걸린 조리도구
  const up=new THREE.Group();box(4.6,0.8,0.4,0xffffff,0,0,0,up);for(let i=0;i<6;i++){box(0.73,0.74,0.02,0xf4f4f4,-1.95+i*0.78,0,0.21,up);box(0.03,0.16,0.03,0xc0c0c8,-1.7+i*0.78,-0.2,0.23,up)}
  up.position.set(0.3,2.75,-1.55);scene.add(up);
  for(let i=0;i<4;i++){const u=new THREE.Group();cyl(0.012,0.012,0.36,0x9a6a40,0,0,0,u,6);if(i%2){const s=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),lamb(0x9a6a40));s.scale.set(1,1.4,0.4);s.position.y=-0.2;u.add(s)}else box(0.08,0.12,0.015,0x555,0,-0.2,0,u);u.position.set(-0.3+i*0.15,2.1,-1.72);scene.add(u)}
  scene.add(box(0.8,0.03,0.03,0x999999,-0.08,2.3,-1.74));
  windowView(scene,1.7,1.95,-1.77,1.2,0.8,(x,w,h)=>{skyDraw('#8fd0ff','#e0f4ff')(x,w,h);x.fillStyle='#8fc07a';x.beginPath();x.arc(w*0.3,h,70,0,7);x.arc(w*0.8,h,60,0,7);x.fill()});
  plant(scene,2.55,-1.4,0.45).position.y=0.97;
  // 냉장고 (왼쪽)
  const fr=new THREE.Group();box(1.0,2.4,0.8,0xe8eef4,0,1.2,0,fr);box(0.98,0.02,0.02,0xc8d0d8,0,1.55,0.41,fr);box(0.04,0.5,0.05,0xb8c0c8,0.38,1.9,0.43,fr);box(0.04,0.5,0.05,0xb8c0c8,0.38,1.1,0.43,fr);
  const mags=[[0xff6f91,-0.35,2.2],[0xffd36a,0.25,2.25],[0x8fd0ff,-0.3,0.6]];mags.forEach(([cc,x,y])=>{const mm=new THREE.Mesh(new THREE.SphereGeometry(0.04,10,8),lamb(cc));mm.position.set(x,y,0.42);fr.add(mm)});
  fr.position.set(-2.3,0,-1.2);scene.add(fr);
  // 스티커판 (실시간 텍스처)
  const ST=liveTex(800,1000);const board=new THREE.Mesh(new THREE.PlaneGeometry(0.72,0.9),new THREE.MeshBasicMaterial({map:ST.t,transparent:true}));board.position.set(-2.32,1.55,-0.79);scene.add(board);
  const ROWS=['설거지','운동','일찍 자기','과제'];let lastN=-1;
  function drawBoard(n,page){const x=ST.x,w=800,h=1000;x.clearRect(0,0,w,h);x.fillStyle='#fff9e8';rr(x,6,6,w-12,h-12,40);x.fill();x.strokeStyle='#ffb84d';x.lineWidth=12;x.stroke();
    x.fillStyle='#e07a00';x.font=`900 66px ${FONT}`;x.textAlign='center';x.fillText(page>1?'칭찬 스티커판 ②':'칭찬 스티커판',w/2,100);
    x.fillStyle='#9a2346';x.font=`900 38px ${FONT}`;x.fillText('ENTP 오빠 ♥ 잘했어요!',w/2,160);
    const per=page>1?n-80:n;
    ROWS.forEach((rw,i)=>{const y=230+i*190;x.fillStyle='#555';x.font=`900 42px ${FONT}`;x.textAlign='left';x.fillText(rw,40,y+70);
      for(let k=0;k<5;k++){const cx=330+k*92,cy=y+56;x.strokeStyle='#e8d8b8';x.lineWidth=5;x.beginPath();x.arc(cx,cy,38,0,7);x.stroke();
        const idx=i*5+k;if(idx<Math.min(20,per)){x.fillStyle=['#ffcc33','#ff8fa8','#8fd0ff','#9ad8a8'][idx%4];x.beginPath();for(let s=0;s<10;s++){const a=s/10*Math.PI*2-Math.PI/2,rr_=s%2?17:40;x.lineTo(cx+Math.cos(a)*rr_,cy+Math.sin(a)*rr_)}x.closePath();x.fill()}}});
    x.textAlign='center';x.fillStyle='#e07a00';x.font=`900 54px ${FONT}`;x.fillText(`누적 ★ ${n}개`,w/2,h-50);ST.t.needsUpdate=true}
  const F=mkF();F.position.set(-1.6,0,-0.25);F.rotation.y=-0.9;scene.add(F);
  const T=mkT();T.position.set(-0.25,0,-0.75);T.rotation.y=Math.PI+0.0;scene.add(T);
  shadowDisc(scene,-1.6,-0.25,0.45);const tsd=shadowDisc(scene,-0.25,-0.75,0.45);
  const plate=cyl(0.15,0.12,0.03,0xffffff,0,0,0,null,16);const plt=holdObj(T,0,plate,-0.65,0.12);
  const ae=bT('…나 애야?',{fs:70,size:0.0028});ae.position.set(-0.3,1.95,-0.6);scene.add(ae);
  const gd=bF('잘했어~!!',{fs:66,size:0.0024});gd.position.set(-1.45,1.72,-0.2);scene.add(gd);
  const yes=bT('예쓰!!',{fs:80,size:0.0028});yes.position.set(-1.0,2.15,0.1);scene.add(yes);
  const sp=sparkles(scene,10,r,{x:-2.3,y:1.55,z:-0.7,w:0.8,h:0.9,size:0.003});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('',230);ch.style.fontSize='50px';
  const c=CAPT[2],m=TM.M[2];
  return t=>{
    const fu=F.userData,tu=T.userData;
    // 판 붙이기
    const stk=clamp01((t-m.stick+0.5)/0.5);board.position.z=-0.79+(1-ease(stk))*0.5;board.position.x=-2.32+(1-ease(stk))*0.4;board.visible=t>m.stick-0.5;
    if(t<m.stick+0.3){fu.arms[1].rotation.set(-1.7,0,0);fu.arms[0].rotation.set(-0.3,0,0);F.rotation.y=-1.5}else{F.rotation.y=lerp(-1.5,-0.6,ease((t-m.stick-0.3)/0.5));clapPose(F,t,t>m.fill0&&t<m.fist+1);if(!(t>m.fill0&&t<m.fist+1))fu.arms.forEach(a=>a.rotation.set(0,0,0))}
    face(F,t>m.fill0?'squint':'smile');
    // 스티커 수
    const n=t<m.fill0?(t>m.stick+0.4?1:0):Math.round(1+111*clamp01((t-m.fill0)/(m.fill1-m.fill0)));const page=t>m.page2?2:1;
    if(n!==lastN||page){drawBoard(Math.max(n,0),page);lastN=n}
    // ENTP: 처음엔 시큰둥 → 설거지 → 스쿼트 → 만세
    const mid=(m.fill0+m.fill1)/2;
    if(t<m.ae+1.0){T.position.set(-0.25,0,-0.75);T.rotation.y=-2.2;tu.arms.forEach(a=>a.rotation.set(0,0,0));tu.arms[0].rotation.set(-0.6,0,0);face(T,'flat');tu.hip.position.y=0.8;plate.visible=false}
    else if(t<mid){T.rotation.y=Math.PI;T.position.set(-0.3,0,-0.85);plate.visible=true;tu.arms[0].rotation.set(-1.3+Math.sin(t*14)*0.2,0,0.2);tu.arms[1].rotation.set(-1.2+Math.cos(t*14)*0.25,0,-0.2);face(T,'smile');tu.hip.position.y=0.8}
    else if(t<m.fist){plate.visible=false;T.rotation.y=-0.3;T.position.set(-0.95,0,0.1);const s=Math.abs(Math.sin((t-mid)*7));tu.hip.position.y=0.8-0.28*s;tu.legs.forEach(l=>l.rotation.x=-0.9*s);tu.arms.forEach(a=>a.rotation.set(-1.5,0,0));face(T,'open')}
    else{T.rotation.y=-0.3;T.position.set(-0.95,0,0.1);standPose(T);const j=Math.abs(Math.sin((t-m.fist)*9))*0.12*(1-clamp01((t-m.fist-0.8)/0.3));tu.hip.position.y=0.8+j;armUp(T,1,1);armUp(T,0,1);face(T,'laugh')}
    tsd.position.set(T.position.x,0.012,T.position.z);
    show(ae,t,m.ae,m.ae+1.15);show(gd,t,m.fill0+0.2,m.fist-0.1);show(yes,t,m.fist,1e9,0.2);
    updSparkles(sp,(t-m.fill0)%0.8+m.fill0,m.fill0);sp.forEach(q=>q.s.visible=q.s.visible&&t>m.fill0&&t<m.fist+0.5);
    if(t<m.ae)ch.style.opacity=0;else{ch.textContent=t<m.fill0?'자존심 100%':t<m.fist?`스티커 ${n}개 · 자존심 ${Math.round(100-100*clamp01((t-m.fill0)/(m.fill1-m.fill0)))}%`:'스티커 112개 · 자존심 0%';chipPop(ch,t<m.fist?t:t-m.fist,m.ae)}
    // 카메라: 냉장고 판 + 둘 → 판 쪽 줌
    const A=[[-1.25,1.85,4.9],[-1.25,1.3,-0.8]],B=[[-1.7,1.75,4.0],[-1.7,1.42,-0.8]];
    camLerp(cam,A,B,clamp01((t-m.fill0)/2.5));
    caption(2,t);renderer.render(scene,cam);
  };
};

// ---------- S3: 부모님 댁 — 예상 질문 카드 → 아재 개그 배틀 → 새벽 낚시 ----------
S[3]=()=>{
  bgEl.style.background='linear-gradient(#ffe8c8,#fff4e4)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.45,dir:1.1,dpos:[3,8,8]});
  const r=rng(1904);
  // A: 현관 앞 복도
  const A=new THREE.Group();scene.add(A);
  const fa=new THREE.Mesh(new THREE.PlaneGeometry(14,10),lamb(0xd8d0c4));fa.rotation.x=-Math.PI/2;A.add(fa);
  const wa=box(10,4,0.2,0xeee6da,0,2,-1.6,A);
  const door=new THREE.Group();box(1.1,2.2,0.08,0x6a4a3a,0,1.1,0,door);box(0.06,0.3,0.06,0xd0b070,0.42,1.05,0.06,door);
  const np=texPlaneL(0.4,0.16,400,(x,w,h)=>{x.fillStyle='#f4e8c8';x.fillRect(0,0,w,h);x.fillStyle='#5a3a20';x.font=`900 46px ${FONT}`;x.textAlign='center';x.fillText('1203',w/2,h*0.72)});np.position.set(0,1.85,0.05);door.add(np);
  door.position.set(0.2,0,-1.48);A.add(door);
  const dl=box(0.3,0.5,0.2,0x2a2a30,-0.75,1.35,-1.45,A);
  plant(A,1.35,-1.25,1.0,0xffffff);
  const F=mkF();F.position.set(-0.55,0,-0.4);F.rotation.y=0.6;A.add(F);
  const T=mkT();T.position.set(0.6,0,-0.3);T.rotation.y=-0.5;A.add(T);
  const gift=new THREE.Group();box(0.5,0.32,0.3,0xd8382f,0,0,0,gift);box(0.52,0.06,0.32,0xffd84d,0,0.0,0,gift);box(0.06,0.34,0.32,0xffd84d,0,0,0,gift);
  holdObj(T,0,gift,-0.6,0.15);gift.rotation.y=0.5;
  const cards=new THREE.Group();for(let i=0;i<5;i++){const c=box(0.16,0.22,0.01,0xffffff,i*0.012,0,i*0.004,cards);c.rotation.z=(i-2)*0.12}holdObj(F,1,cards,-0.66,0.12);
  const fb=bF('오늘은 진지하게!',{fs:64,size:0.0026});fb.position.set(-0.45,1.95,-0.3);A.add(fb);
  const tb=bT('넵.',{fs:64,size:0.0026});tb.position.set(0.6,2.05,-0.2);A.add(tb);
  const cd=document.createElement('div');cd.style.cssText='position:absolute;left:170px;right:170px;top:320px;height:470px;transform-origin:50% 100%';
  cd.innerHTML=[2,1,0].map(i=>`<div style="position:absolute;inset:0;background:#fff;border-radius:30px;box-shadow:0 18px 40px rgba(0,0,0,.25);transform:rotate(${(i-1)*5}deg) translate(${(i-1)*18}px,${i*6}px);padding:36px 44px;box-sizing:border-box">${i===0?`<div style="font-size:34px;font-weight:900;color:#ff6f91;margin-bottom:18px">예상 질문 1 / 10</div><div style="font-size:58px;font-weight:900;color:#333;line-height:1.3">"자네 직업은<br>뭔가?"</div><div style="margin-top:26px;font-size:36px;font-weight:700;color:#777">→ 진지하게 · 농담 금지 ✔</div>`:''}</div>`).join('');
  ui.appendChild(cd);
  // B: 식탁
  const B=new THREE.Group();scene.add(B);B.visible=false;
  floorTex(B,20,20,(x,w,h)=>plank(x,w,h,'#c8a078','rgba(100,70,40,.3)'),{rx:5,ry:5});
  const wb=wallTex(B,14,6,-1.9,(x,w,h)=>{x.fillStyle='#f4ecd8';x.fillRect(0,0,w,h);x.fillStyle='#e8dcc0';for(let i=0;i<w;i+=40)x.fillRect(i,0,18,h)},{rx:3});
  const cab=new THREE.Group();box(1.6,1.8,0.45,0x8a5a3a,0,0.9,0,cab);for(let i=0;i<3;i++)box(1.5,0.03,0.4,0x6a4a2a,0,0.6+i*0.45,0.02,cab);for(let i=0;i<9;i++){const p_=cyl(0.1,0.1,0.02,0xffffff,-0.55+(i%3)*0.4,0.75+Math.floor(i/3)*0.45,0.05,cab,14);p_.rotation.x=Math.PI/2}cab.position.set(-2.3,0,-1.6);B.add(cab);
  const fam=frame(0.9,0.6,(x,w,h)=>{x.fillStyle='#cfe6f4';x.fillRect(0,0,w,h);x.fillStyle='#8fc07a';x.fillRect(0,h*0.7,w,h*0.3);[[0.3,'#8a6a52'],[0.5,'#c79ac0'],[0.7,'#ff8fa8']].forEach(([a,c])=>{x.fillStyle=c;x.fillRect(w*a-14,h*0.45,28,h*0.3);x.fillStyle='#f0c8a8';x.beginPath();x.arc(w*a,h*0.38,16,0,7);x.fill()})},0xc8a060);fam.position.set(0.2,2.4,-1.78);B.add(fam);
  const clk=new THREE.Group();cyl(0.28,0.28,0.05,0xffffff,0,0,0,clk,24).rotation.x=Math.PI/2;const hd=box(0.02,0.2,0.01,0x333,0,0.08,0.04,clk);const md=box(0.02,0.14,0.01,0x333,0.05,0,0.04,clk);md.rotation.z=-1.2;clk.position.set(1.6,2.6,-1.78);B.add(clk);
  plant(B,2.4,-1.4,1.2);
  const tbl=table(B,0,0,1.7,1.0,0xb08050,0x6a4a2a,0.72);
  const DISH=[[0,0.0,0xb85a3a,0.22],[-0.45,-0.22,0xe8c070,0.14],[0.45,-0.22,0x6fae6a,0.14],[-0.3,0.25,0xd8382f,0.11],[0.3,0.26,0xf0e0a0,0.12]];
  DISH.forEach(([x,z,cc,rad])=>{cyl(rad+0.04,rad,0.03,0xffffff,x,0.76,z,B,18);const f=new THREE.Mesh(new THREE.SphereGeometry(rad*0.85,14,8,0,Math.PI*2,0,Math.PI/2),lamb(cc));f.scale.y=0.45;f.position.set(x,0.775,z);B.add(f)});
  cyl(0.2,0.17,0.14,0x2a2a2a,0,0.83,0.0,B,18);
  for(const [x,z] of [[-0.65,0],[0.65,0],[-0.3,-0.38],[0.3,-0.38]])cyl(0.06,0.05,0.07,0xffffff,x,0.79,z,B,12);
  const dad=mkDad(),mom=mkMom();dad.position.set(-1.05,0,0.05);dad.rotation.y=Math.PI/2;mom.position.set(-0.35,0,-0.8);[dad,mom].forEach(p=>{sitPose(p);B.add(p)});
  const F2=mkF(),T2=mkT();F2.position.set(0.35,0,-0.8);T2.position.set(1.05,0,0.05);T2.rotation.y=-Math.PI/2;[F2,T2].forEach(p=>{sitPose(p);B.add(p)});
  for(const [x,z,ry] of [[-1.05,0.05,Math.PI/2],[1.05,0.05,-Math.PI/2],[-0.35,-0.8,0],[0.35,-0.8,0]])chair(B,x,z,ry,0x8a5a3a);
  const dq=bG('자네, 제일 착한 사자는?',{fs:58,size:0.0022,bg:'#f0f0e8',fg:'#3a3a30'});dq.position.set(-0.45,1.95,0.1);B.add(dq);
  const ta=bT('자원봉사자요.',{fs:64,size:0.0026});ta.position.set(0.6,1.75,0.1);B.add(ta);
  const dl2=bG('허허허허!!',{fs:72,size:0.0028,bg:'#fff3c4',fg:'#7a5a00'});dl2.position.set(-0.7,1.8,0.1);B.add(dl2);
  const tq=bT('아버님, 가장 가난한 왕은요?',{fs:56,size:0.0021});tq.position.set(0.35,2.05,0.1);B.add(tq);
  const fq=bF('…?',{fs:70,size:0.0024});fq.position.set(0.35,1.45,-0.8);B.add(fq);const mq=bG('…?',{fs:70,size:0.0024});mq.position.set(-0.35,1.55,-0.8);B.add(mq);
  const hs=sprinkleHearts(B,5,r,{x:-0.2,w:1.2,z:0.1,size:0.0026,col:'#ffcf40'});
  // C: 새벽, 집 앞 — 낚시 가는 둘
  const Cg=new THREE.Group();scene.add(Cg);Cg.visible=false;
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0x8a9a7a));gr.rotation.x=-Math.PI/2;Cg.add(gr);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(40,2.2),lamb(0x9a9aa8));road.rotation.x=-Math.PI/2;road.position.set(0,0.01,1.4);Cg.add(road);
  const hs1=makeHouse(rng(3),{w:3.2,h:2.4,wall:0xe8dcc8,roof:0x8a4f5a});hs1.position.set(-0.6,0,-2.2);Cg.add(hs1);
  const hd2=new THREE.Group();box(1.0,2.0,0.08,0x6a4a3a,0,1.0,0,hd2);hd2.position.set(-0.6,0,-1.08);Cg.add(hd2);
  const dlit=new THREE.Mesh(new THREE.PlaneGeometry(0.9,1.9),basic(0xffe4a8));dlit.position.set(-0.6,0.98,-1.09);Cg.add(dlit);
  for(let i=0;i<7;i++){const f_=box(0.08,0.7,0.08,0xffffff,-3.6+i*0.4,0.35,-0.5,Cg)}box(2.6,0.06,0.04,0xffffff,-2.4,0.55,-0.5,Cg);
  tree(Cg,2.6,-1.8,1.2);tree(Cg,3.6,-2.6,1.0);const car=new THREE.Group();box(1.6,0.45,0.8,0x8fb8e8,0,0.4,0,car);box(0.9,0.35,0.75,0xbfe0ff,-0.1,0.78,0,car);for(const a of[-0.5,0.5])for(const b of[-0.4,0.4]){const w=cyl(0.17,0.17,0.12,0x2a2a2a,a,0.17,b,car,14);w.rotation.x=Math.PI/2}car.position.set(2.6,0,1.4);Cg.add(car);
  const dad3=mkDad(),T3=mkT(),F3=mkF(),mom3=mkMom();
  [dad3,T3].forEach((p,i)=>{p.position.set(-0.2+i*0.75,0,0.2);p.rotation.y=0.9;Cg.add(p);
    const rod=new THREE.Group();cyl(0.012,0.02,1.9,0x3a3a3a,0,0.95,0,rod,6);rod.rotation.z=-0.5;rod.position.set(0,-0.6,0.05);p.userData.arms[1].add(rod);
    const bk=cyl(0.15,0.12,0.25,i?0xffb84d:0x8fb8e8,0,-0.72,0.05,p.userData.arms[0],12);
    const hat=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.26,0.12,20),smooth(i?0xffd36a:0x6a8a6a));hat.position.set(0,0.46,0);p.userData.head.add(hat);const brim=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.36,0.02,24),smooth(i?0xffd36a:0x6a8a6a));brim.position.set(0,0.4,0);p.userData.head.add(brim)});
  F3.position.set(-0.95,0,-0.85);mom3.position.set(-0.3,0,-0.85);[F3,mom3].forEach(p=>Cg.add(p));
  const f3q=bF('…?',{fs:70,size:0.0026});f3q.position.set(-0.95,1.65,-0.8);Cg.add(f3q);const m3q=bG('…?',{fs:70,size:0.0026});m3q.position.set(-0.3,1.78,-0.8);Cg.add(m3q);
  const go=bG('가세, 사위!',{fs:60,size:0.0022,bg:'#fff3c4',fg:'#7a5a00'});go.position.set(0.2,2.0,0.3);Cg.add(go);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('',230);ch.style.fontSize='50px';
  const gaugeEl=document.createElement('div');gaugeEl.className='gauge';gaugeEl.innerHTML='<div class="gl"><span>아버님 호감도</span><span class="gv">0%</span></div><div class="gb"><div class="gf" style="width:0%"></div></div>';gaugeEl.style.top='340px';ui.appendChild(gaugeEl);
  const gv=gaugeEl.querySelector('.gv'),gf=gaugeEl.querySelector('.gf');
  const c=CAPT[3],m=TM.M[3];
  return t=>{
    const ph=t<m.cut?0:t<m.fish?1:2;A.visible=ph===0;B.visible=ph===1;Cg.visible=ph===2;
    if(ph===0){bgEl.style.background='linear-gradient(#ffe8c8,#fff4e4)';
      face(F,'smile');face(T,t>m.cards+0.8?'flat':'smile');
      F.userData.arms[1].rotation.set(t>m.cards-0.3?-1.3:-0.2,0,0);cards.visible=t<m.cards+0.4;T.userData.arms[1].rotation.set(t>m.cards+0.4?-1.2:0,0,0);
      if(t>m.cards+0.4&&!T.userData.arms[1].children.includes(cards)){holdObj(T,1,cards,-0.66,0.12)}
      cards.visible=true;show(fb,t,0.35,m.cards+0.2);show(tb,t,m.cards+1.0,1e9,0.2);
      const cv=t>m.cards-0.05&&t<m.cut-0.1;cd.style.display=cv?'block':'none';if(cv){cd.style.transform=`scale(${pop((t-m.cards+0.05)/0.3)})`}
      camAt(cam,[0.05,1.75,4.3],[0.05,1.3,-0.5]);
      ch.textContent='부모님 첫인사 D-DAY';chipPop(ch,t,0.1);gaugeEl.style.display='none';
    }else if(ph===1){bgEl.style.background='linear-gradient(#f8e4c4,#fff0dc)';cd.style.display='none';
      const du=dad.userData;face(dad,t>m.laugh-0.1?'laugh':'flat');face(mom,'smile');face(F2,t>m.j2?'flat':'smile');face(T2,t>m.a1?'open':'flat');
      du.head.rotation.x=t>m.laugh-0.1&&t<m.j2?-0.25+Math.sin(t*20)*0.08:0;mom.userData.head.rotation.y=t>m.j2?0.5:0;F2.userData.head.rotation.y=t>m.j2?-0.5:0;du.arms[0].rotation.set(t>m.laugh-0.1?-1.6+Math.sin(t*16)*0.3:-0.9,0,0);
      show(dq,t,m.j1,m.a1+0.35);show(ta,t,m.a1,m.j2-0.05);show(dl2,t,m.laugh-0.1,m.j2+0.6);show(tq,t,m.j2,1e9,0.2);show(fq,t,m.j2+0.25,1e9,0.2);show(mq,t,m.j2+0.35,1e9,0.2);
      updHearts(hs,t,m.laugh,1.5,0.9);
      const lk=Math.round(100*ease((t-m.laugh+0.2)/0.8));gaugeEl.style.display='block';gv.textContent=Math.max(0,lk)+'%';gf.style.width=Math.max(0,lk)+'%';gaugeEl.style.transform=`scale(${pop((t-m.cut)/0.3)})`;
      const k=clamp01((t-m.cut)/(m.fish-m.cut));camAt(cam,[0,2.15,4.9-k*0.3],[0,1.2,-0.2]);
      ch.textContent='질문 카드 사용 0장';chipPop(ch,t,m.cut);
    }else{bgEl.style.background='linear-gradient(#5a6aa8,#f6b8a0 70%,#ffd8b0)';gaugeEl.style.display='none';
      const lt=t-m.fish;[dad3,T3].forEach((p,i)=>{p.position.x=-0.2+i*0.75+lt*0.55;p.position.z=0.3+lt*0.25;walkPose(p,lt*7+i,0.45);face(p,'smile')});
      face(F3,'flat');face(mom3,'flat');show(f3q,t,m.fish+0.8,1e9,0.2);show(m3q,t,m.fish+1.0,1e9,0.2);show(go,t,m.fish+0.2,m.fish+1.6);
      camAt(cam,[0.4+lt*0.1,1.8,5.6],[0.3+lt*0.1,1.2,-0.4]);
      ch.textContent='토요일 AM 5:00 · 둘이서 낚시';chipPop(ch,t,m.fish);
    }
    caption(3,t);renderer.render(scene,cam);
  };
};

// ---------- S4: 진지한 대화 2시간 예정 → 집중력 15분 → "저 구름 공룡 닮지 않았어?" ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#cfe8ff,#eef7ff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.5,dir:1.1,dpos:[2,8,8]});
  const r=rng(1905);
  floorTex(scene,30,30,(x,w,h)=>plank(x,w,h,'#d8c0a0','rgba(110,80,50,.25)'),{rx:6,ry:6});
  wallTex(scene,20,7,-1.8,(x,w,h)=>{x.fillStyle='#f6f0f8';x.fillRect(0,0,w,h)},{rx:1});
  // 큰 창: 바깥 하늘 (구름은 3D로 창 뒤에)
  const hole=new THREE.Group();scene.add(hole);
  const sky=new THREE.Mesh(new THREE.PlaneGeometry(30,20),basic(0x9fd4ff));sky.position.set(0,6,-9);scene.add(sky);
  const skyG=new THREE.Mesh(new THREE.PlaneGeometry(30,4),basic(0xd8efff));skyG.position.set(0,1.0,-8.9);scene.add(skyG);
  // 창 뒤 벽을 창 모양으로 뚫기 위해 앞벽을 4조각으로
  scene.children.filter(o=>o.isMesh&&o.position.z===-1.8&&o.geometry.parameters&&o.geometry.parameters.width===20).forEach(o=>scene.remove(o));
  const WM=new THREE.MeshLambertMaterial({color:0xf6f0f8});
  const wp=(w,h,x,y)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),WM);m.position.set(x,y,-1.8);scene.add(m)};
  wp(8,7,-5.4,3.5);wp(8,7,5.4,3.5);wp(2.8,1.0,0,0.5);wp(2.8,3.0,0,5.5);
  const fc=0xffffff;box(2.96,0.1,0.14,fc,0,4.0,-1.76).parent||scene.add(box(2.96,0.1,0.14,fc,0,4.0,-1.76));scene.add(box(2.96,0.14,0.24,fc,0,1.0,-1.72));for(const x of[-1.44,0,1.44])scene.add(box(0.08,3,0.12,fc,x,2.5,-1.76));
  const cur1=box(0.5,3.4,0.08,0xffd8a8,-1.8,2.4,-1.65);const cur2=box(0.5,3.4,0.08,0xffd8a8,1.8,2.4,-1.65);scene.add(cur1,cur2);
  // 공룡 구름 (브론토사우루스)
  const dino=new THREE.Group();const CM=new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x6a7a8a});
  const puff=(x,y,s)=>{const p=new THREE.Mesh(new THREE.SphereGeometry(s,16,12),CM);p.position.set(x,y,0);dino.add(p)};
  const P=[];const body=[[0,0,1.0],[0.7,0.05,0.9],[-0.7,0.05,0.9],[0.25,0.55,0.75],[-0.35,0.5,0.75],[1.3,-0.05,0.7],[-1.2,0.3,0.65]];body.forEach(q=>P.push(q));
  for(let i=0;i<=8;i++){const k=i/8;P.push([-1.5-k*0.9,0.6+k*2.2,0.42-k*0.12])}P.push([-2.65,3.0,0.42],[-2.95,2.95,0.32]);
  for(let i=0;i<=8;i++){const k=i/8;P.push([1.8+k*1.9,-0.1-k*0.45+k*k*0.2,0.5-k*0.36])}
  for(const lx of[-0.8,-0.35,0.45,0.9])P.push([lx,-0.85,0.32],[lx,-1.25,0.3]);
  P.forEach(a=>puff(...a));
dino.position.set(0.5,3.0,-8.5);dino.scale.setScalar(0.65);scene.add(dino);
  const clouds=[];for(let i=0;i<2;i++){const g=new THREE.Group();for(let k=0;k<4;k++){const p=new THREE.Mesh(new THREE.SphereGeometry(0.4+r()*0.3,14,10),CM);p.position.set(k*0.55,r()*0.2,0);g.add(p)}g.position.set(-6+i*9,6.2+r()*1.0,-8.6);scene.add(g);clouds.push(g)}
  // 식탁 + 의자 + 노트
  table(scene,0,0,1.5,0.9,0xffffff,0xc0b0a0,0.76);
  mug(0xff8fa8,-0.35,0.79,0.05,scene);mug(0xffb84d,0.35,0.79,-0.05,scene);
  const nb=new THREE.Group();box(0.34,0.012,0.24,0x2f3f7a,0,0,0,nb);const nbp=texPlaneL(0.31,0.21,600,(x,w,h)=>{x.fillStyle='#fffef4';x.fillRect(0,0,w,h);x.fillStyle='#333';x.font=`900 16px ${FONT}`;for(let i=0;i<7;i++)x.fillRect(10,14+i*17,(w-30)*(0.5+0.5*((i*37)%10)/10),6)});nbp.rotation.x=-Math.PI/2;nbp.position.y=0.008;nb.add(nbp);nb.position.set(-0.32,0.775,0.2);scene.add(nb);
  plant(scene,2.2,-1.3,1.3);sofa(scene,-3.0,-0.6,0xbfd8c0,2.2,0.6);
  const F=mkF();F.position.set(-0.85,0,0.0);F.rotation.y=Math.PI/2;sitPose(F);scene.add(F);chair(scene,-0.85,0,Math.PI/2,0xd8b890);
  const T=mkT();T.position.set(0.85,0,0.0);T.rotation.y=-Math.PI/2;sitPose(T);scene.add(T);chair(scene,0.85,0,-Math.PI/2,0xd8b890);
  shadowDisc(scene,0,0,1.1,0.18);
  const tc=bT('근데 저 구름 공룡 닮지 않았어?',{fs:56,size:0.0019});tc.position.set(0.3,1.85,0.1);scene.add(tc);
  const fa=bF('지금 그게 중요해?!',{fs:62,size:0.0023});fa.position.set(-0.6,1.75,0.1);scene.add(fa);
  const fr_=bF('…진짜 닮았네 ㅋㅋ',{fs:62,size:0.0023});fr_.position.set(-0.35,1.85,0.1);scene.add(fr_);
  const hs=sprinkleHearts(scene,6,r,{x:0,w:1.4,z:0.2,size:0.0028});
  const ag=document.createElement('div');ag.className='ideas';ag.style.top='330px';
  ag.innerHTML=`<div class="ih">우리 관계를 위한 대화<small>예상 2시간</small></div>`+['① 서운했던 점','② 그때 왜 그랬는지','③ 내 마음 설명하기','④ 네 마음 들어 보기','⑤ 서로 사과','⑥ 앞으로의 약속','⑦ 정리 &amp; 포옹'].map(s=>`<div class="ir"><span>${s}</span></div>`).join('');ui.appendChild(ag);
  const gaugeEl=document.createElement('div');gaugeEl.className='gauge';gaugeEl.innerHTML='<div class="gl"><span>ENTP 집중력</span><span class="gv">100%</span></div><div class="gb"><div class="gf" style="width:100%;background:linear-gradient(90deg,#5ccf7a,#ffd84d)"></div></div>';ui.appendChild(gaugeEl);
  const gv=gaugeEl.querySelector('.gv'),gf=gaugeEl.querySelector('.gf');
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('',230);ch.style.fontSize='50px';
  const c=CAPT[4],m=TM.M[4];
  return t=>{
    clouds.forEach((g,i)=>g.position.x=-6+i*9+t*0.08);dino.position.x=0.5+t*0.03;
    const av=t>m.note-0.05&&t<m.focus0-0.1;ag.style.display=av?'block':'none';if(av)ag.style.transform=`scale(${pop((t-m.note+0.05)/0.3)})`;
    const gvz=t>m.focus0-0.05&&t<m.look;gaugeEl.style.display=gvz?'block':'none';
    const fk=clamp01((t-m.focus0)/(m.focus1-m.focus0));const pct=Math.round(100*(1-fk));gv.textContent=pct+'%';gf.style.width=pct+'%';if(pct<30)gf.style.background='linear-gradient(90deg,#ff5a5a,#ff9a5a)';
    if(gvz)gaugeEl.style.transform=`scale(${pop((t-m.focus0+0.05)/0.3)})`;
    const fu=F.userData,tu=T.userData;
    // ENTP: 끄덕끄덕 → 고개가 창밖으로
    const turn=ease((t-m.focus0-0.6)/(m.focus1-m.focus0));
    tu.head.rotation.x=t<m.focus1?Math.max(0,Math.sin(t*4))*0.15*(1-turn):0;tu.head.rotation.y=t<m.look?-turn*1.1:-1.3;
    face(T,t<m.cloud?'flat':t<m.look+0.8?'open':'laugh');
    // ENFJ
    fu.arms[1].rotation.set(-1.1,0,0);fu.arms[0].rotation.set(-1.0,0,0);
    if(t<m.angry)face(F,'smile');else if(t<m.look+0.4){face(F,'puff');fu.arms[1].rotation.set(-1.5,0,0.3)}else if(t<m.laugh)face(F,'flat');else{face(F,'laugh');fu.head.rotation.x=-0.15}
    fu.head.rotation.y=t>m.look+0.2?-1.1*ease((t-m.look-0.2)/0.5):0;
    show(tc,t,m.cloud,m.angry-0.1);show(fa,t,m.angry,m.look+0.6,0.18);show(fr_,t,m.laugh+0.55,1e9,0.2);
    updHearts(hs,t,m.laugh+0.2,1.5,1.0);
    const tm=Math.round(15*fk);
    if(t<m.note)ch.style.opacity=0;else{ch.textContent=t<m.focus0?'예상 소요 시간 2시간':t<m.look?`대화 ${tm}분째`:t<m.laugh?'창밖을 보니…':'2시간 예정 · 실제 15분 · 화해 완료 ✔';chipPop(ch,t<m.look?t:t<m.laugh?t-m.look:t-m.laugh,m.note)}
    // 카메라: 투샷 → 창밖 구름으로 팬업 → 다시 둘
    const P0=[[0,1.9,4.6],[0,1.35,0]],P1=[[0.75,2.6,1.0],[0.5,3.25,-8.5]],P2=[[0,1.95,4.7],[0,1.45,0]];
    if(t<m.look)camLerp(cam,P0,P0,0);else if(t<m.laugh)camLerp(cam,P0,P1,(t-m.look)/0.9);else camLerp(cam,P1,P2,(t-m.laugh)/0.9);
    caption(4,t);renderer.render(scene,cam);
  };
};

// ---------- S5: 지친 밤 → ENTP가 만든 칭찬 자판기 ----------
S[5]=()=>{
  bgEl.style.background='linear-gradient(#1e1c40,#2e2a5a)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xb8a8ff,ground:0x3a2a4a,hemi:0.85,dir:0.35,sun:0xc8c0ff,dpos:[-3,6,6]});
  const r=rng(1906);
  floorTex(scene,30,30,(x,w,h)=>plank(x,w,h,'#9a7a5c','rgba(60,40,30,.35)'),{rx:6,ry:6});
  wallTex(scene,20,7,-1.8,(x,w,h)=>{x.fillStyle='#d8c8dc';x.fillRect(0,0,w,h)},{rx:1});
  windowView(scene,-1.9,2.3,-1.76,1.4,1.4,(x,w,h)=>{skyDraw('#141634','#2a2a60')(x,w,h);x.fillStyle='#fff3c4';x.beginPath();x.arc(w*0.3,h*0.25,22,0,7);x.fill();cityDraw(rng(11),0.35,true)(x,w,h)});
  sofa(scene,-0.2,-0.9,0xa8a0d8,2.6);
  const lamp=new THREE.Group();cyl(0.18,0.2,0.04,0x555,0,0.02,0,lamp,14);cyl(0.02,0.02,1.5,0x555,0,0.77,0,lamp,6);const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.28,0.32,16,1,true),new THREE.MeshLambertMaterial({color:0xffe0b0,emissive:0x8a6030,side:THREE.DoubleSide}));sh.position.y=1.6;lamp.add(sh);
  const lg=glowSprite('rgba(255,210,150,1)',2.2);lg.position.y=1.5;lamp.add(lg);lamp.position.set(1.5,0,-1.2);scene.add(lamp);const LL=new THREE.PointLight(0xffc890,2.4,6,1.5);LL.position.set(1.4,1.5,-0.9);scene.add(LL);
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.8),lamb(0x6a5a8a));rug.rotation.x=-Math.PI/2;rug.position.set(0,0.01,0.2);scene.add(rug);
  plant(scene,-2.8,-1.3,1.1);
  scene.add(frame(0.8,0.55,(x,w,h)=>{x.fillStyle='#ffe0e8';x.fillRect(0,0,w,h);x.fillStyle='#ff8fa8';x.font=`900 60px ${FONT}`;x.textAlign='center';x.fillText('♥',w/2,h*0.62)},0xffffff));scene.children.at(-1).position.set(0.3,2.5,-1.76);
  // 문 (오른쪽 벽)
  const dw=box(0.2,7,10,0xd8c8dc,3.2,3.5,0);scene.add(dw);
  const doorP=new THREE.Group();const dm=box(1.0,2.1,0.06,0x8a6a5a,0.5,1.05,0,doorP);box(0.05,0.05,0.12,0xd0b070,0.88,1.0,0.05,doorP);doorP.position.set(3.08,0,0.3);doorP.rotation.y=-Math.PI/2;scene.add(doorP);
  const dlight=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.1),basic(0xffe8b0));dlight.position.set(3.09,1.05,0.8);dlight.rotation.y=-Math.PI/2;scene.add(dlight);
  const F=mkF();F.position.set(-0.4,0.0,-0.85);sitPose(F);F.userData.hip.position.y=0.62;scene.add(F);
  const ph=phoneMesh();holdObj(F,1,ph,-0.62,0.1);ph.rotation.x=-1.2;
  const T=mkT();scene.add(T);
  // 칭찬 자판기 (골판지 손수 제작)
  const vm=new THREE.Group();const CB=0xc8945a;box(0.8,1.3,0.55,CB,0,0.65,0,vm);
  const front=texPlaneL(0.74,1.22,500,(x,w,h)=>{x.fillStyle='#d9a868';x.fillRect(0,0,w,h);x.strokeStyle='rgba(120,70,30,.25)';x.lineWidth=2;for(let i=0;i<w;i+=10){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}
    x.fillStyle='#fff';rr(x,20,20,w-40,140,20);x.fill();x.fillStyle='#e8385f';x.font=`900 58px ${FONT}`;x.textAlign='center';x.fillText('칭찬 자판기',w/2,90);x.fillStyle='#7a4a20';x.font=`900 30px ${FONT}`;x.fillText('♥ ENFJ 전용 ♥',w/2,138);
    const L=['힘내','멋짐','수고','최고','예쁨','천재'];L.forEach((s,i)=>{const cx=w/2-95+(i%2)*190,cy=230+Math.floor(i/2)*105;x.fillStyle=['#ff8fa8','#ffd36a','#8fd0ff','#9ad8a8','#c9a8ff','#ffb84d'][i];rr(x,cx-80,cy-38,160,76,38);x.fill();x.fillStyle='#4a2a3a';x.font=`900 36px ${FONT}`;x.fillText(s,cx,cy+13)});
    x.fillStyle='#4a3020';rr(x,60,h-190,w-120,70,12);x.fill();x.fillStyle='#fff';x.font=`900 26px ${FONT}`;x.fillText('↓ 칭찬 나오는 곳',w/2,h-145);
    x.fillStyle='#fff';x.font=`700 24px ${FONT}`;x.fillText('동전 대신 뽀뽀 OK',w/2,h-60);
    x.fillStyle='rgba(255,255,230,.65)';x.save();x.translate(30,40);x.rotate(-0.5);x.fillRect(0,0,110,32);x.restore();x.save();x.translate(w-140,h-60);x.rotate(-0.4);x.fillRect(0,0,110,32);x.restore()});
  front.position.set(0,0.65,0.28);vm.add(front);
  const btn=box(0.12,0.06,0.04,0xff6f91,-0.11,0.92,0.3,vm);
  const slip3=box(0.18,0.005,0.12,0xfffdf4,0,0.28,0.33,vm);
  vm.position.set(0.55,0,0.15);vm.rotation.y=-0.35;scene.add(vm);
  const wrap=new THREE.Group();const wm=new THREE.MeshLambertMaterial({color:0xffd8e4,side:THREE.DoubleSide});const wbox=new THREE.Mesh(new THREE.BoxGeometry(0.86,1.36,0.6),wm);wbox.position.y=0.68;wrap.add(wbox);
  box(0.88,0.12,0.62,0xff6f91,0,0.9,0,wrap);box(0.1,1.38,0.62,0xff6f91,0,0.69,0,wrap);
  wrap.position.copy(vm.position);wrap.rotation.y=vm.rotation.y;scene.add(wrap);
  const NT=['부탁 하나만…','상담 가능?','너밖에 없어 ㅠ','내일 대신 좀…','자?','이것 좀 봐 줘','급해!!','잠깐 통화돼?','역시 너야 ♥'];
  const NP=[[-0.9,1.62],[0.1,1.78],[-0.8,2.0],[0.15,2.18],[-0.4,1.5],[-0.85,2.38],[0.1,2.55],[-0.5,2.7],[-0.35,2.22]];
  const nb=NT.map((s,i)=>{const b=bG(s,{fs:54,size:0.0019,bg:'#ffffff',fg:'#555'});b.position.set(NP[i][0],NP[i][1],-0.6);scene.add(b);return b});
  const tr=[0,1].map(s=>{const d=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),new THREE.MeshBasicMaterial({color:0x8fd3ff}));d.scale.set(0.8,1.3,0.8);F.userData.head.add(d);d.position.set((s?1:-1)*0.1,0.2,0.24);return d});
  const hs=sprinkleHearts(scene,7,r,{x:-0.3,w:1.0,z:-0.5,size:0.0028});
  const tb=bT('짠!',{fs:76,size:0.0028});tb.position.set(1.0,1.95,0.35);scene.add(tb);
  const sl=document.createElement('div');sl.className='slip';ui.appendChild(sl);
  const nbk=document.createElement('div');nbk.className='ideas';
  const IL=['고양이 번역기','반려돌 구독 서비스','줄 서 주는 로봇','우산 구독','양말 짝 찾기 앱','… (40개 더)','칭찬 자판기'];
  nbk.innerHTML=`<div class="ih">ENTP 아이디어 노트<small>총 47개</small></div>`+IL.map((s,i)=>`<div class="ir ${i===6?'go':'dim'}"><span class="n">${i===5?'':i===6?'#47':'#'+(i+1)}</span><span>${s}</span>${i===6?'<span class="ck">✔</span>':''}</div>`).join('');ui.appendChild(nbk);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('',230);ch.style.fontSize='46px';
  const c=CAPT[5],m=TM.M[5];
  return t=>{
    const fu=F.userData,tu=T.userData;
    // 알림 폭주
    nb.forEach((b,i)=>show(b,t,m.nt0+i*0.42,m.door-0.2+i*0.03,0.18));
    // ENFJ: 지침 → 놀람 → 감동
    if(t<m.door){face(F,'tired');fu.head.rotation.x=0.3;fu.arms[1].rotation.set(-1.0,0,0);fu.arms[0].rotation.set(-0.3,0,0);ph.visible=true;fu.hip.rotation.z=0}
    else if(t<m.press1-0.3){face(F,t<m.open?'frown':'open');fu.head.rotation.x=0;ph.visible=false;fu.arms.forEach(a=>a.rotation.set(-0.5,0,0))}
    else{ph.visible=false;face(F,t<m.slip1+0.6?'open':t<m.press2?'smile':'squint');fu.head.rotation.x=-0.05;
      const pr=(tt)=>t>tt-0.25&&t<tt+0.3;fu.arms[1].rotation.set(pr(m.press1)||pr(m.press2)?-1.35:-0.6,0,0.15);fu.arms[0].rotation.set(t>m.slip2?-1.9:-0.5,0,t>m.slip2?0.5:0)}
    // 일어서기: 자판기 앞으로
    const st=ease((t-m.open+0.2)/0.6);
    if(t>m.open-0.2){standPose(F);F.position.set(lerp(-0.4,-0.05,st),0,lerp(-0.85,0.15,st));F.rotation.y=lerp(0,0.95,st);
      if(t>m.press1-0.3){const pr=(tt)=>t>tt-0.25&&t<tt+0.3;fu.arms[1].rotation.set(pr(m.press1)||pr(m.press2)?-1.45:-0.4,0,0.1);fu.arms[0].rotation.set(t>m.slip2?-1.7:-0.3,0,t>m.slip2?-0.3:0)}}
    else{F.position.set(-0.4,0,-0.85);F.rotation.y=0;sitPose(F);fu.hip.position.y=0.62;fu.arms[1].rotation.set(-1.0,0,0)}
    tr.forEach(d=>{const k=(t-m.slip2-0.2);d.visible=k>0;d.position.y=0.2-((k*0.6)%0.25)});
    // ENTP 등장: 문 → 박스 들고 → 내려놓고 포장 벗김
    const dO=ease((t-m.door)/0.4)*(1-ease((t-m.box)/0.4));doorP.rotation.y=-Math.PI/2+dO*1.2;dlight.visible=dO>0.05;
    if(t<m.door){T.visible=false}else{T.visible=true;const wk=clamp01((t-m.door-0.2)/(m.box-m.door-0.2));
      T.position.set(lerp(2.7,1.25,ease(wk)),0,lerp(0.8,0.4,ease(wk)));T.rotation.y=-Math.PI/2+(t>m.box?0.9:0);if(wk<1)walkPose(T,t*7,0.45);else standPose(T);
      face(T,t>m.open?'open':'smile');if(t>m.open-0.1&&t<m.open+0.6){tu.arms[1].rotation.set(-2.2,0,0);tu.arms[0].rotation.set(-2.2,0,0)}
      if(t>m.slip1)face(T,'smile')}
    const carry=t<m.box;wrap.visible=t<m.open+0.25;vm.visible=t>m.box-0.05;
    if(carry){wrap.position.set(T.position.x-0.35,0.15,T.position.z+0.1);wrap.scale.setScalar(0.6);wrap.rotation.y=-Math.PI/2;vm.visible=false}
    else{wrap.position.set(vm.position.x,lerp(0,1.8,ease((t-m.open)/0.3)),vm.position.z);wrap.scale.setScalar(1);wrap.rotation.y=vm.rotation.y}
    show(tb,t,m.open,m.press1-0.2,0.2);
    const sv=(t>m.slip1&&t<m.press2+0.15)||(t>m.slip2&&t<m.book-0.1);sl.style.display=sv?'block':'none';
    if(sv){const two=t>m.slip2;const t0=two?m.slip2:m.slip1;sl.innerHTML=`<div class="sh">칭찬 자판기 · ${two?'2':'1'}번</div><div class="sb">${two?'너 진짜 멋있어.<br>오늘은 내가 챙길게':'오늘도 다 챙기느라<br>고생했어'}</div><div class="sf">- 오빠 -</div>`;sl.style.transform=`translateY(${(1-pop((t-t0)/0.35))*140}px) scale(${0.6+0.4*pop((t-t0)/0.35)})`;sl.style.opacity=clamp01((t-t0)/0.1)}
    updHearts(hs,t>m.slip2?t:-1,m.slip2+0.3,1.5,1.0);
    const bv=t>m.book;nbk.style.display=bv?'block':'none';if(bv)nbk.style.transform=`scale(${pop((t-m.book)/0.3)})`;
    ch.textContent=t<m.door?'오늘 챙긴 사람 14명 · 나를 챙긴 사람 0명':t<m.book?'PM 11:30 · 띠리릭':'아이디어 47개 · 실행 1개';chipPop(ch,t<m.door?t:t<m.book?t-m.door:t-m.book,0.1);
    // 카메라
    const P0=[[-0.4,1.75,3.0],[-0.4,1.45,-0.9]],P1=[[0.6,1.8,4.4],[0.6,1.2,-0.2]],P2=[[0.25,1.6,3.0],[0.3,1.25,0.1]];
    if(t<m.door)camLerp(cam,P0,P0,0);else if(t<m.press1)camLerp(cam,P0,P1,(t-m.door)/0.8);else camLerp(cam,P1,P2,(t-m.press1)/1.2);
    caption(5,t);renderer.render(scene,cam);
  };
};

// ---------- S6: 질문 장면 — 밤 동네, 손 흔드는 커플 + 궁합 시뮬레이션 안내 ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#15183a,#2a2f6a 60%,#3c3d78)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a3068,14,40);addLights(scene,{sky:0x9aa8ff,ground:0x202040,hemi:1.15,dir:0.6,sun:0xd0d8ff});
  const r=rng(1907);stars(scene,200,r,{y0:5,h:20,z:-22,w:50});
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(0x3a4a5a));gr.rotation.x=-Math.PI/2;scene.add(gr);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(60,2.4),lamb(0x4a4a5a));road.rotation.x=-Math.PI/2;road.position.set(0,0.01,0.4);scene.add(road);
  for(let i=0;i<6;i++){const h=makeHouse(r,{w:2.2+r()*0.8,h:1.8+r()*0.8});h.position.set(-6+i*2.6,0,-3.2-r()*1.2);scene.add(h)}
  for(const x of[-2.2,2.4]){const lp=new THREE.Group();cyl(0.05,0.06,3,0x444455,0,1.5,0,lp,8);const lb=new THREE.Mesh(new THREE.SphereGeometry(0.14,12,10),basic(0xfff0c0));lb.position.y=3.0;lp.add(lb);const gl=glowSprite('rgba(255,236,180,1)',2.6);gl.position.y=3.0;lp.add(gl);lp.position.set(x,0,-0.8);scene.add(lp)}
  const fl=fairyLights(scene,-3,3,3.4,-1.6,16,0.4);
  const F=mkF();F.position.set(-0.45,0,0.4);F.rotation.y=0.15;scene.add(F);
  const T=mkT();T.position.set(0.5,0,0.4);T.rotation.y=-0.15;scene.add(T);
  shadowDisc(scene,0,0.4,1.0,0.3);
  const brd=texPlaneL(0.34,0.42,700,(x,w,h)=>{x.fillStyle='#fff9e8';rr(x,4,4,w-8,h-8,24);x.fill();x.strokeStyle='#ffb84d';x.lineWidth=8;x.stroke();x.fillStyle='#e07a00';x.font=`900 34px ${FONT}`;x.textAlign='center';x.fillText('칭찬 스티커',w/2,52);
    for(let i=0;i<12;i++){const cx=50+(i%4)*55,cy=100+Math.floor(i/4)*60;x.fillStyle=['#ffcc33','#ff8fa8','#8fd0ff','#9ad8a8'][i%4];x.beginPath();for(let s=0;s<10;s++){const a=s/10*Math.PI*2-Math.PI/2,q=s%2?9:22;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.closePath();x.fill()}
    x.fillStyle='#e07a00';x.font=`900 30px ${FONT}`;x.fillText('★ 112',w/2,h-24)});
  holdObj(T,0,brd,-0.7,0.14);
  const hb=makeBubble('♥',{bg:'#ffe3ea',fg:'#e2557a',fs:80,size:0.003});hb.position.set(0.02,1.72,0.4);scene.add(hb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:96px">여러분 주변의<br><span style="color:${C_T}">ENTP</span>×<span style="color:${C_F}">ENFJ</span> 커플은<br>어떤가요?</div><div class="end2 out" style="top:850px">댓글에 태그해 주세요!</div><div class="cta">다음 궁합편은? <b>프로필 링크</b>에서 투표 ▶</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2'),cta=ui.querySelector('.cta');
  const m=TM.M[6],wt=TM.wt[6];const T2=wt[6]-0.05;
  return t=>{
    fl.forEach((g,i)=>g.material.opacity=0.6+0.4*Math.sin(t*3+i));
    armUp(F,1,1);F.userData.arms[1].rotation.z=2.6+Math.sin(t*9)*0.35;F.userData.hip.position.y=0.8+Math.abs(Math.sin(t*6))*0.05;face(F,'squint');
    armUp(T,1,1);T.userData.arms[1].rotation.z=2.5-Math.sin(t*7)*0.3;T.userData.arms[0].rotation.set(-0.9,0,0);face(T,'laugh');
    scaleBubble(hb,pop((t-0.4)/0.25));
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-T2)/0.3)})`;e2.style.opacity=clamp01((t-T2)/0.1);
    cta.style.transform=`scale(${pop((t-m.cta)/0.35)})`;cta.style.opacity=clamp01((t-m.cta)/0.1);
    cam.position.set(0,1.6,5.6-t*0.12);cam.lookAt(0,2.25,0);
    renderer.render(scene,cam);
  };
};
