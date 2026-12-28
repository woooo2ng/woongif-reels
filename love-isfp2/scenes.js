const cam38=()=>new THREE.PerspectiveCamera(38,W/H,0.1,60);
const fsz=(c,n)=>{c.style.fontSize=n+'px';return c};
const show=(c,t,t0)=>{if(t>t0)chipPop(c,t,t0);else c.style.opacity=0};
const bub=(s,t,t0,t1=99)=>scaleBubble(s,t>t0&&t<t1?pop((t-t0)/0.22):0);
const top=b=>{b.material.depthTest=false;b.renderOrder=8;return b};
const popE=(e,t,t0,t1=99,r=0)=>{e.style.opacity=t>t0&&t<t1?1:0;e.style.transform=`rotate(${r}deg) scale(${pop((t-t0)/0.24)})`};
const blush=(p,k)=>p.userData.ck.forEach(c=>{c.scale.setScalar(k);c.material.opacity=0.95});
const msgCard=(who,txt,y,mine)=>el(`<div class="card" style="top:${y}px;${mine?'background:#ffe86b;':''}"><i style="background:${mine?'#9df2c8':who==='친구'?'#c9d3ff':'#ffd9a0'}"></i><div><b>${who}</b><span>${txt}</span></div></div>`);
function cup(k=0.6){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.08,0.24,24),new THREE.MeshLambertMaterial({color:0xe9f7ff,transparent:true,opacity:0.55}));c.position.y=0.12;g.add(c);const w=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.076,0.24*k,24),new THREE.MeshLambertMaterial({color:0x5bbcff}));w.position.y=0.12*k+0.01;g.add(w);return g}
function cooler(s,x,z,ry=0){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.56,1.0,0.5),lamb(0xffffff));b.position.y=0.5;g.add(b);const p=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.3,0.03),lamb(0xcfdbe6));p.position.set(0,0.74,0.25);g.add(p);
  for(const [sx,c] of[[-0.1,0x5bbcff],[0.1,0xff7a7a]]){const n=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.07,0.09),lamb(c));n.position.set(sx,0.82,0.29);g.add(n)}
  const bt=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.46,32),new THREE.MeshLambertMaterial({color:0x7ccaff,transparent:true,opacity:0.8}));bt.position.y=1.32;g.add(bt);const tp=new THREE.Mesh(new THREE.SphereGeometry(0.22,32,14,0,7,0,Math.PI/2),smooth(0x9ad8ff));tp.scale.y=0.45;tp.position.y=1.55;g.add(tp);const nk=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.16,0.1,24),smooth(0x5bbcff));nk.position.y=1.05;g.add(nk);
  g.position.set(x,0,z);g.rotation.y=ry;s.add(g);contact(s,x,z,0.42,0.36);return g}
function drops(s,n,seed){const r=rng(seed),a=[];for(let i=0;i<n;i++){const d=drop();s.add(d);a.push({d,vx:(r()-0.3)*2,vy:1.6+r()*1.8,z:r()*0.4})}return(t,t0,x,y)=>a.forEach(q=>{const k=t-t0;q.d.visible=k>0&&k<0.8;q.d.position.set(x+q.vx*k,Math.max(0.03,y+q.vy*k-4.9*k*k),0.9+q.z)})}
function puffs(s,n){const a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(0.13,16,12),new THREE.MeshLambertMaterial({color:0xffffff,transparent:true}));s.add(m);a.push(m)}return(t,t0,x,z)=>a.forEach((m,i)=>{const k=(t-t0-i*0.03)/0.7;m.visible=k>0&&k<1;m.position.set(x-0.1*i+Math.sin(i*3)*0.15,0.12+k*0.4+(i%3)*0.08,z);m.scale.setScalar(0.5+k);m.material.opacity=0.85*(1-k)})}
function bedroom(night){const R=new THREE.Scene();const w=night?'#6c71a8':'#fbe9d2';R.background=new THREE.Color(w);addLights(R,night?{sky:0xd8dcff,ground:0x5a5070,hemi:2.5,dir:1.4,sun:0xffe2c0,dpos:[-3,6,7]}:{hemi:2.6,dir:1.4,dpos:[3,8,8]});niceRoom(R,{wall:w,wacc:night?'rgba(255,255,255,0.10)':'rgba(255,255,255,0.55)',pat:'dot',floor:night?'#8d6f62':'#d9b48c',wz:-1.8});return R}
// 침대에 옆으로 눕기(머리 왼쪽, 얼굴은 카메라 쪽)
function lieBed(p,x,y,z){standPose(p);p.rotation.set(0,0,Math.PI/2);p.position.set(x,y,z);p.userData.sh.visible=false;p.userData.head.rotation.set(0,0,-0.35)}
function upright(p){p.rotation.set(0,p.rotation.y,0);p.userData.sh.visible=true;p.userData.head.rotation.set(0,0,0)}
function daybed(s,x,z,col=0x9df2c8){const g=new THREE.Group();const a=(w,h,d,y,zz,c,xx=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lamb(c));m.position.set(xx,y,zz);g.add(m)};a(2.45,0.34,1.05,0.2,0,0xb08a62);a(2.38,0.18,1.0,0.46,0,0xfffaf2);a(1.3,0.06,1.03,0.57,0,col,0.5);a(0.5,0.13,0.7,0.61,0,0xffffff,-0.88);a(0.1,1.0,1.05,0.55,0,0x9a7552,-1.25);g.position.set(x,0,z);s.add(g);contact(s,x,z,1.4,0.75);return g}
const camMind=()=>{const c=new THREE.PerspectiveCamera(34,916/496,0.1,60);c.position.set(0,1.3,4.2);c.lookAt(0,1.12,0);return c};
// ---------- S0: 정수기 왕복 → 말 걸자 도망 ----------
S[0]=()=>{
  bgEl.style.background='#dfe9f2';const R=office({wy:1.95,wx:-0.45});cooler(R,0.98,-1.25);const I=isfp(),K=mkCrush();R.add(I,K);const mon=deskSet(R,0.05,-0.05);mon.position.x=-0.42;K.position.set(0.2,0,-0.6);
  const c=cup();holdObj(I,0,c,-0.68,0.1);const sp=drops(R,14,4),pf=puffs(R,9);
  const wt=top(makeBubble('(말 걸어 주세요…)',{...WB,fs:60,size:0.0022})),q=top(makeBubble('물 많이 드시네요?',{...MB,fs:60,size:0.0022})),yy=top(makeBubble('!!!',{...PB,fs:80,size:0.0028}));R.add(wt,q,yy);const hearts=sprinkleHearts(R,6,rng(3),{x:0,z:0.9,w:0.9,size:0.0036});
  const T=loveTitle();const ct=fsz(chip('물 1잔째',330),84);const ch=fsz(chip('오늘 마신 물 8잔 · 대화 0.5초',330),58);const cam=cam38();
  const C1=capAt(0,1),C2=capAt(0,2),C3=capAt(0,3),C4=capAt(0,4),AS=wAt(0,24)-0.1,GO=wAt(0,27)-0.12,E=vEnd(0);
  // [시작, 끝, 방향, 잔수]
  const PS=[[-1.0,1.35,1,1],[1.7,2.85,-1,2],[2.95,C2-0.05,1,3],[wAt(0,10)-0.25,wAt(0,12)-0.25,-1,4],[wAt(0,12)-0.22,wAt(0,15)-0.25,1,5],[wAt(0,15)-0.22,C3-0.45,-1,6],[C3-0.42,C3+0.1,1,7],[C3+0.12,GO,-1,8]];
  PS.slice(0,7).forEach(p=>ev(0,Math.max(0.05,p[0]+0.1),'steps',0.8));ev(0,0.05,'pour',0.7);PS.slice(3).forEach(p=>ev(0,p[0]+0.05,'popup',0.7));ev(0,C3+0.5,'pop',0.6);ev(0,AS,'pop',0.8);ev(0,AS+0.35,'gasp',1);ev(0,GO,'run',1.2);ev(0,GO+0.05,'swoosh',1);ev(0,GO+0.1,'gulp',0.7);ev(0,E+0.1,'ping');
  return t=>{titleOut(...T,t+0.6,C2-0.45);standPose(I);standPose(K);I.userData.head.rotation.set(0,0,0);K.userData.head.rotation.set(0,0,0);
    let p=PS[0];for(const a of PS)if(t>=a[0]-0.02)p=a;const last=p[3]===8,k=clamp01((t-p[0])/(p[1]-p[0]));let x,ph=t*13;
    if(!last){x=-p[2]*1.85+p[2]*3.7*k;I.rotation.y=p[2]*1.25;walkPose(I,t*(p[3]>3?24:14),p[3]>3?0.8:0.5);face(I,'flat');blush(I,1.4);I.userData.head.rotation.y=-p[2]*0.45*Math.sin(k*Math.PI)}
    else if(t<AS){const j=clamp01((t-p[0])/(AS-p[0]));x=1.75-2.3*(1-Math.pow(1-j,2.2));I.rotation.y=-1.0+0.75*j;walkPose(I,t*7,0.22);face(I,'shy');blush(I,1.6);I.userData.head.rotation.y=0.3}
    else if(t<GO){x=-0.55;I.rotation.y=0.2;face(I,'oh');blush(I,1.9);I.userData.hip.position.y+=hop(t,AS+0.3,AS+0.5,0.12)}
    else{const j=t-GO;x=-0.55-j*j*7-j*1.2;I.rotation.y=-1.45;walkPose(I,t*32,1.0);face(I,'oh');blush(I,1.9)}
    I.position.set(x,0,0.95);I.userData.arms[0].rotation.set(-1.1,0,0.1);c.rotation.x=1.05;I.visible=x>-2.6;
    ct.textContent=`물 ${p[3]}잔째`;if(t>C2-0.2&&t<E)chipPop(ct,t,Math.max(C2-0.2,p[0]));else ct.style.opacity=0;
    const look=clamp01((x+1.6)/3.2)*2-1;K.rotation.y=t<GO?look*0.45:-0.5;K.userData.arms.forEach((a,i)=>a.rotation.set(-0.95,0,i?-0.15:0.15));cFace(K,t>GO+0.2?'oh':t>AS-0.1?'happy':p[3]>4?'oh':'dot');if(t>AS&&t<GO)K.userData.head.rotation.z=0.12;
    wt.position.set(Math.min(0.28,Math.max(-0.42,x)),1.62,1.1);bub(wt,t,C3+0.5,AS-0.05);q.position.set(0.4,1.72,0.2);bub(q,t,AS,E+0.05);yy.position.set(-0.72,1.6,1.1);bub(yy,t,AS+0.32,GO+0.05);
    updHearts(hearts,t,C3+0.3,1.5,0.9);hearts.forEach(h=>{h.h.position.x+=Math.max(-0.7,x);if(t>AS)h.h.visible=false});sp(t,GO,-0.7,0.95);pf(t,GO,-0.6,0.95);show(ch,t,E+0.1);
    cam.position.set(0,1.6,7.0);cam.lookAt(0,1.9,0);caption(0,t);renderer.render(R,cam)}};
// ---------- S1: 친구 톡 3일 · 그 사람 톡 3초 · 10분 세기 ----------
S[1]=()=>{
  bgEl.style.background='#fbe9d2';const R=bedroom(false);daybed(R,0,0.1);floorLamp(R,1.35,-1.2,false);wallFrame(R,-0.75,2.0,-1.76,0.6,0.45,artSun);const I=isfp();R.add(I);barefoot(I);const ph=phoneMesh();R.add(ph);
  const C1=capAt(1,1),SE=wAt(1,9),C2=capAt(1,2),TM=wAt(1,17)-0.1,SD=wAt(1,22)-0.1,E=vEnd(1);
  const F=[['살아 있어?',0.05],['야 ㅋㅋ 어디야',0.5],['나 경찰서 간다?',0.95]].map((m,i)=>[msgCard('친구',m[0],205+i*200),m[1]]);const bd=el(`<div class="out" style="position:absolute;right:92px;top:165px;background:#ff4a5e;border-radius:99px;padding:4px 26px;font-size:52px;text-shadow:none">37</div>`);
  const zz=top(makeBubble('나중에…',{...WB,fs:64,size:0.0024}));R.add(zz);const dy=fsz(chip('3일째',92),62);
  const kc=msgCard('그 사람','주말 잘 보냈어요?',260);const rd=el(`<div class="stampc" style="left:0;right:0;margin:auto;width:max-content;top:480px;font-size:96px;color:#ff5a82;border-color:#ff5a82">읽음 · 3초</div>`);
  const tm=el(`<div style="position:absolute;left:170px;width:740px;top:470px;background:#2b2f48;border:12px solid #fff;border-radius:60px;box-sizing:border-box;text-align:center;font-weight:900;font-size:200px;line-height:250px;color:#9df2c8;box-shadow:0 18px 44px rgba(30,30,60,.3);font-variant-numeric:tabular-nums">10:00</div>`);
  const my=msgCard('나','네! 잘 보냈어요 :)',480,true);const ch=fsz(chip('친구 3일 · 그 사람 정확히 10분',92),54);const cam=cam38();
  F.forEach(f=>ev(1,f[1],'msg2',0.8));ev(1,C1+0.05,'msg2',1.1);ev(1,C1+0.3,'gasp',0.9);ev(1,C1+0.32,'boing',0.9);ev(1,SE,'stamp2',0.9);for(let x=TM;x<SD-0.1;x+=0.16)ev(1,x,'tick',0.8);ev(1,SD-0.05,'bell',0.9);ev(1,SD+0.12,'swoosh',1);ev(1,SD+0.2,'pop',0.7);ev(1,E+0.1,'ping');
  return t=>{F.forEach((f,i)=>popE(f[0],t,f[1],C1));popE(bd,t,1.0,C1);if(t<C1)chipPop(dy,t+0.2,0);else dy.style.opacity=0;zz.position.set(-0.55,1.12,0.8);bub(zz,t,1.05,C1);
    popE(kc,t,C1,99);popE(rd,t,SE,C2+0.15,-4);
    if(t<C1+0.28){lieBed(I,0.72,0.86,0.2);face(I,'flat');ph.visible=true;ph.position.set(-0.1,0.72,0.72);ph.rotation.set(-1.2,0,0.3);if(t>C1){face(I,'oh')}}
    else{const j=clamp01((t-C1-0.28)/0.3);upright(I);I.position.set(0,0.36+hop(t,C1+0.28,C1+0.58,0.35),0.25);I.rotation.y=0;sitPose(I);I.userData.hip.position.y=0.42;const w=t>TM&&t<SD;face(I,t<C2?'oh':w?'flat':t<SD?'oh':'smile');blush(I,1.6);I.userData.sh.visible=false;
      I.userData.arms[0].rotation.set(-1.15,0,0.42);I.userData.arms[1].rotation.set(-1.15,0,-0.42);if(t>SD+0.05)I.userData.arms.forEach((a,i)=>a.rotation.set(-1.7,0,i?-0.4:0.4));I.userData.head.rotation.set(w?0.16:0.05,0,w?Math.sin(t*20)*0.02:0);ph.position.set(0,1.02+(t>SD+0.05?0.12:0),0.86);ph.rotation.set(-0.5,0,0);ph.visible=j>0.6}
    const k=clamp01((t-TM)/(SD-TM-0.05)),s=Math.round(600*(1-k));tm.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;tm.style.color=s<60?'#ff8a96':'#9df2c8';popE(tm,t,C2+0.2,SD+0.12);popE(my,t,SD+0.15);show(ch,t,E+0.1);
    const z=ease((t-C1-0.2)/0.4);cam.position.set(0,1.75-0.05*z,6.8-0.5*z);cam.lookAt(0,1.72,0);caption(1,t);renderer.render(R,cam)}};
// ---------- S2: 배 아프다 — 친구 vs 그 사람 ----------
S[2]=()=>{
  bgEl.style.background='#fbe9d2';const R=bedroom(false);daybed(R,0,0.1);floorLamp(R,1.35,-1.2,false);const I=isfp();R.add(I);barefoot(I);const ph=phoneMesh();R.add(ph);
  const C1=capAt(2,1),YK=wAt(2,4),RP=wAt(2,11),E=vEnd(2);
  const f=msgCard('친구','나 배 아파 ㅠㅠ',260),a=msgCard('나','약 먹어',450,true),k=msgCard('그 사람','배가 좀 아프네요',190);
  const M=mindRoom();const si=siren(M,0,2.0,-0.9);const Q=['alarm','boss','sad'].map(r=>{const p=mini(r);M.add(p);return p});Q[1].userData.hip.children.at(-1).visible=false;Q[2].userData.hip.children.slice(-2).forEach(o=>o.visible=false);
  Q.forEach(p=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.44,0.24),lamb(0xffffff));g.add(b);for(const [w,h] of[[0.28,0.09],[0.09,0.28]]){const c=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.02),basic(0xe8384a));c.position.z=0.13;g.add(c)}g.position.set(0,0.16,0.42);p.userData.hip.add(g)});
  const pn=mindPanel(396,500);const camM=camMind();
  const BB=[['헐',RP,60,925],['괜찮아요?',wAt(2,12),690,930],['어디가요?',wAt(2,13),50,1060],['언제부터요?',wAt(2,14),650,1060],['병원은요?',E+0.05,60,800],['약은요?',E+0.2,750,800]].map((b,i)=>[el(`<div style="position:absolute;left:${b[2]}px;top:${b[3]}px;background:#ffe86b;color:#3a2a10;font-weight:900;font-size:${i?56:64}px;padding:14px 30px;border-radius:36px;box-shadow:0 10px 24px rgba(40,30,20,.28);white-space:nowrap">${b[0]}</div>`),b[1]]);
  const ch=fsz(chip('친구한테 3글자 · 그 사람한테 질문 14개',92),50);const cam=cam38();
  ev(2,0.05,'msg2',0.9);ev(2,YK,'key',1);ev(2,YK+0.08,'pop',0.7);ev(2,C1,'msg2',1.1);ev(2,C1+0.25,'gasp',1);ev(2,C1+0.45,'alarm',1);ev(2,C1+0.5,'run',0.8);BB.forEach(b=>ev(2,b[1],'popup',0.9));for(let x=RP-0.4;x<E+0.2;x+=0.09)ev(2,x,'key',0.8);ev(2,E+0.45,'ping');
  return t=>{popE(f,t,0.05,C1);popE(a,t,YK,C1);popE(k,t,C1);
    if(t<C1+0.2){lieBed(I,0.72,0.86,0.2);face(I,t>C1?'oh':'flat');ph.position.set(-0.1,0.72,0.72);ph.rotation.set(-1.2,0,0.3);I.userData.arms[1].rotation.set(-0.5,0,-0.2)}
    else{upright(I);I.rotation.y=0;sitPose(I);I.position.set(0,0.36+hop(t,C1+0.2,C1+0.45,0.3),0.25);I.userData.hip.position.y=0.42;I.userData.sh.visible=false;face(I,'oh');blush(I,1.3);const ty=t>RP-0.4;I.userData.arms.forEach((q,i)=>q.rotation.set(-1.15+(ty?Math.sin(t*46+i*3.1)*0.12:0),0,i?-0.42:0.42));I.userData.head.rotation.set(0.12,0,ty?Math.sin(t*30)*0.025:0);ph.position.set(0,1.02,0.88);ph.rotation.set(-0.5,0,0)}
    if(t>C1+0.35){si(t);Q.forEach((p,i)=>{const s=[1.25,1,1.1][i],q=t*3.4*s+i*2.1;p.position.set([-0.75,0.05,0.8][i]+Math.sin(q)*0.28,0,[0.3,0.5,0.1][i]);p.rotation.y=Math.cos(q)*0.8;walkPose(p,t*20+i,0.8);p.userData.arms.forEach((m,j)=>m.rotation.set(-1.1,0,j?-0.2:0.2));face(p,'oh')});pn.draw(M,camM)}pn.show(t,C1+0.4,false);
    BB.forEach(([b,x],i)=>popE(b,t,x,99,i%2?3:-3));show(ch,t,E+0.4);
    const z=ease((t-C1-0.15)/0.35);cam.position.set(0,1.75,6.8);cam.lookAt(0,1.72+0.2*z,0);caption(2,t);renderer.render(R,cam)}};
// ---------- S3: 약속 취소 — 만세 vs 처음으로 안 기쁨 ----------
S[3]=()=>{
  bgEl.style.background='#fbe9d2';const R=bedroom(false);daybed(R,0,0.1);floorLamp(R,1.35,-1.2,false);const I=isfp();R.add(I);barefoot(I);const cf=confetti(R,46,rng(6),{w:3,y:3.2,z:0.6});
  // 외출 준비: 큰 리본 + 가방
  const rb=new THREE.Group();for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(0.09,24,16),smooth(0xff7fa6));m.scale.set(1.2,0.8,0.5);m.position.x=s*0.09;m.rotation.z=s*0.4;rb.add(m)}const kn=new THREE.Mesh(new THREE.SphereGeometry(0.045,16,12),smooth(0xff5a8c));kn.position.z=0.03;rb.add(kn);rb.position.set(-0.14,0.47,0.12);rb.rotation.z=0.35;I.userData.head.add(rb);
  const bg=new THREE.Group();{const b=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.24,0.12),lamb(0xffb7c9));b.position.y=-0.2;bg.add(b);const h=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.015,8,20,Math.PI),lamb(0xe88aa4));h.position.y=-0.08;bg.add(h)}holdObj(I,1,bg,-0.6,0);
  const C1=capAt(3,1),NO=wAt(3,9),C2=capAt(3,2),FL=wAt(3,16)-0.15,E=vEnd(3),YAY=wAt(3,2);
  const a=msgCard('친구','미안 오늘 못 만나 ㅠㅠ',180),b=msgCard('그 사람','오늘 못 볼 것 같아요',260);a.querySelector('span').style.fontSize=b.querySelector('span').style.fontSize='56px';
  const yay=top(makeBubble('만세!!!',{...WB,fs:80,size:0.003})),go=top(makeBubble('준비 완료!',{...WB,fs:64,size:0.0025})),dot=top(makeBubble('…',{...PB,fs:80,size:0.003}));R.add(yay,go,dot);
  const M=mindRoom({bg:0xcfd6ea,wall:'#cfd6ea',wains:0xa9b4d6});const Q=['alarm','boss','sad'].map(r=>{const p=mini(r);M.add(p);return p});Q[1].userData.hip.children.at(-1).visible=false;Q[2].userData.hip.children.slice(-2).forEach(o=>o.visible=false);const pn=mindPanel(250,520),camM=camMind();
  const dk=el(`<div style="position:absolute;inset:0;background:rgba(50,65,120,.34);opacity:0;z-index:0"></div>`);ui.insertBefore(dk,ui.firstChild);
  const ch=fsz(chip('약속 취소 100번째 · 안 기쁜 건 처음',110),54);const cam=cam38();
  ev(3,0.1,'msg2',0.9);ev(3,YAY-0.05,'cheer',1);ev(3,YAY,'popper',0.9);for(let i=0;i<4;i++)ev(3,YAY+0.35+i*0.5,'boing',0.5);ev(3,C1,'sparkle',0.9);ev(3,C1+0.05,'pop',0.6);ev(3,NO,'msg2',1);ev(3,C2-0.5,'cloud',1);ev(3,FL+0.55,'thud',1);ev(3,FL+0.75,'groan',0.8);ev(3,E+0.1,'ping');
  return t=>{popE(a,t,0.1,C1);popE(b,t,NO,FL+0.3);const d=t>=C1;rb.visible=bg.visible=d;upright(I);I.rotation.set(0,0,0);standPose(I);let fa=0;
    if(!d){if(t<YAY-0.1){sitPose(I);I.position.set(0,0.36,0.25);I.userData.hip.position.y=0.42;I.userData.sh.visible=false;face(I,'flat')}else{const j=Math.abs(Math.sin((t-YAY)*6.2));I.position.set(0,0.56+j*0.24,0.15);I.userData.sh.visible=false;face(I,'smile');blush(I,1.6);I.userData.arms[0].rotation.set(0,0,-2.6+Math.sin(t*14)*0.2);I.userData.arms[1].rotation.set(0,0,2.6-Math.sin(t*14)*0.2);I.userData.legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*0.3*j)}cf(t,YAY-0.05)}
    else{cf(-1,0);const m=t>NO+0.35;fa=ease((t-FL)/0.55);const f2=fa*fa;I.position.set(-0.1+f2*0.85,f2*0.86,1.0-f2*0.8);I.rotation.set(0,0,f2*Math.PI/2);I.userData.sh.visible=f2<0.05;face(I,m?(t>C2-0.3?'frown':'oh'):'smile');blush(I,m?1:1.6);
      if(!m){I.position.y=Math.abs(Math.sin((t-C1)*8))*0.06;I.userData.arms[0].rotation.set(0,0,-2.5+Math.sin(t*10)*0.15);I.userData.head.rotation.z=Math.sin(t*6)*0.07}else{I.userData.head.rotation.x=0.14*(1-fa);I.userData.head.rotation.z=-0.35*fa}}
    yay.position.set(0,2.2,0.6);bub(yay,t,YAY,C1);go.position.set(0,1.78,1.1);bub(go,t,C1+0.05,NO);dot.position.set(-0.6,1.12,0.9);bub(dot,t,FL+0.8);
    dk.style.opacity=ease((t-C2+0.55)/0.4);if(t>C2){Q.forEach((p,i)=>{const s=ease((t-C2-0.2-i*0.12)/0.4);standPose(p);p.position.set([-0.85,0,0.85][i],0,0.25);face(p,'frown');p.userData.head.rotation.x=0.3*s;p.userData.arms.forEach((q,j)=>q.rotation.set(-0.15*s,0,0));p.userData.hip.position.y=0.8-0.03*s});pn.draw(M,camM)}pn.show(t,FL+0.4,false);show(ch,t,E+0.1);
    const z=ease((t-C1)/0.01)*(1-fa);cam.position.set(0,1.75,6.9);cam.lookAt(0,1.72+0.16*z,0);caption(3,t);renderer.render(R,cam)}};
// ---------- S4: 먼저 다가옴 → 뒷걸음질 ----------
S[4]=()=>{
  bgEl.style.background='#ffe3cc';const R=office({wy:2.0,wx:0.1,sky:0xffd2a0});cooler(R,0.35,-1.3);const I=isfp(),K=mkCrush();R.add(I,K);const pl=pottedPlant(R,-1.12,0.12,1.15);const c=cup();holdObj(I,0,c,-0.68,0.1);
  const q=top(makeBubble('우리, 더 친해져요',{...MB,fs:62,size:0.0024})),st=[1,2,3].map(()=>null),no=top(makeBubble('(좋은데…!)',{...WB,fs:62,size:0.0023}));R.add(q,no);const hearts=sprinkleHearts(R,8,rng(9),{x:-0.7,z:0.5,w:1.0,size:0.004});
  const M=mindRoom();const si=siren(M,-1.2,1.85,-0.9),s2=siren(M,1.2,1.85,-0.9),pb=partyBits(M,60);const Q=['alarm','boss','sad'].map(r=>{const p=mini(r);M.add(p);return p});Q[1].userData.hip.children.at(-1).visible=false;Q[2].userData.hip.children.slice(-2).forEach(o=>o.visible=false);
  const LB=[['좋아!!',PB,-0.85],['무서워!!',WB,0.05],['좋아!!',PB,0.85]].map(l=>{const b=top(makeBubble(l[0],{...l[1],fs:60,size:0.0024}));M.add(b);b.position.set(l[2],1.62,0.5);return b});
  const pn=mindPanel(250,520),camM=camMind();const ch=fsz(chip('그 사람 앞으로 1걸음 · ISFP 뒤로 3걸음',110),50);const cam=cam38();
  const C1=capAt(4,1),C2=capAt(4,2),BK=wAt(4,9)-0.05,C3=capAt(4,3),C4=capAt(4,4),E=vEnd(4);const SB=[BK,BK+0.36,BK+0.72];
  const num=SB.map((s,i)=>top(makeBubble(`${i+1}걸음`,{...PB,fs:70,size:0.0026})));num.forEach(n=>R.add(n));
  ev(4,wAt(4,3),'steps',0.9);ev(4,C1,'pop',0.8);ev(4,C1+0.3,'heart',1.2);ev(4,C1+0.9,'heart',1.3);SB.forEach(s=>{ev(4,s,'step1',1.4);ev(4,s,'popup',0.7)});ev(4,BK+1.0,'thud',0.8);ev(4,BK+1.0,'rustle',1);ev(4,C3+0.15,'pop',0.6);ev(4,C4-0.05,'whoosh_up',0.9);ev(4,C4+0.1,'alarm',1);ev(4,C4+0.2,'popper',0.9);ev(4,E+0.1,'ping');
  return t=>{standPose(I);standPose(K);I.userData.head.rotation.set(0,0,0);const kk=ease((t-wAt(4,3)+0.05)/0.8);K.position.set(1.4-0.6*kk,0,0.35);K.rotation.y=-0.5;if(kk>0&&kk<1)walkPose(K,t*11,0.4);cFace(K,t>C3-0.1?(t>C4?'sad':'oh'):'happy');if(t>C1&&t<C2)K.userData.arms[0].rotation.set(-1.0,0,-0.2);
    let b=0;SB.forEach(s=>b+=ease((t-s)/0.28)/3);const x=-0.12-0.58*b;I.position.set(x,0,0.55);I.rotation.y=0.5;if(t>BK&&t<BK+1.05)walkPose(I,-t*14,0.45);I.userData.arms[0].rotation.set(-1.1,0,0.1);c.rotation.x=1.05;face(I,t<C1?'flat':t<C3?'oh':'shy');blush(I,t<C1?1.2:1.9);if(t>C3)I.userData.head.rotation.x=0.12;
    const w=t-BK-1.0;pl.rotation.z=w>0?Math.sin(w*18)*0.16*Math.exp(-w*2.6):0;q.position.set(0.42,1.76,0.6);bub(q,t,C1,BK);num.forEach((n,i)=>{n.position.set(-0.35,1.68,0.8);bub(n,t,SB[i],i<2?SB[i+1]:C3)});no.position.set(-0.52,1.66,0.8);bub(no,t,C3+0.15,C4-0.05);updHearts(hearts,t,C3,1.3,1.0);
    if(t>C4-0.1){si(t);s2(t+0.1);pb(t);Q.forEach((p,i)=>{p.position.set([-0.85,0.05,0.85][i],Math.abs(Math.sin(t*9+i))*0.12,0.2);standPose(p);p.rotation.y=Math.sin(t*5+i*2)*0.4;const fear=i===1;face(p,fear?'oh':'smile');p.userData.arms.forEach((a,j)=>fear?a.rotation.set(-2.5,0,j?-0.35:0.35):a.rotation.set(0,0,(j?1:-1)*(2.5+Math.sin(t*16)*0.2)))});LB.forEach((l,i)=>bub(l,t,C4+0.15+i*0.15));pn.draw(M,camM)}pn.show(t,C4,false);show(ch,t,E+0.1);
    cam.position.set(0,1.6,6.9);cam.lookAt(0,1.9,0);caption(4,t);renderer.render(R,cam)}};
// ---------- S5: 헷갈리는 그 사람 → 귀찮음 많은 ISFP의 꾸준한 톡 ----------
S[5]=()=>{
  bgEl.style.background='#353a5e';const R=bedroom(true);R.background=new THREE.Color(0x5b628f);sofa(R,0,0,0xe8c9a0,2.3);floorLamp(R,1.3,-1.1);const K=mkCrush();R.add(K);const kp=phoneMesh();R.add(kp);const g1=top(makeBubble('나 부담스러웠나…?',{...MB,fs:62,size:0.0024}));R.add(g1);const hearts=sprinkleHearts(R,9,rng(12),{x:0,z:0.9,w:1.6,size:0.0045});
  const B=bedroom(true);daybed(B,0,0.1);floorLamp(B,1.35,-1.2);const I=isfp();B.add(I);barefoot(I);const ip=phoneMesh();B.add(ip);const g2=top(makeBubble('씻기도 귀찮아…',{...WB,fs:64,size:0.0025}));B.add(g2);const hb=sprinkleHearts(B,8,rng(5),{x:-0.5,z:0.7,w:1.3,size:0.0042});
  const C0=capAt(5,0),C1=capAt(5,1),C2=capAt(5,2),YL=wAt(5,8)-0.05,RE=wAt(5,12)-0.05,C3=capAt(5,3),LV=wAt(5,15),E=vEnd(5);
  const card=msgCard('ISFP','집 잘 갔어요?',300);card.querySelector('i').style.background='#9df2c8';K.userData.legs.forEach(l=>l.children[1].material=lamb(0xffffff));
  const gg=el(`<div style="position:absolute;left:150px;width:780px;top:250px;background:#fff;border-radius:44px;padding:26px 40px 34px;box-sizing:border-box;box-shadow:0 16px 40px rgba(20,20,50,.35);font-weight:900;font-size:62px;color:#33343f"><div style="display:flex;justify-content:space-between"><span>귀찮음</span><span class="n">0%</span></div><div style="height:56px;border-radius:28px;background:#e6e8f2;margin-top:14px;overflow:hidden"><div class="f" style="height:100%;width:0;border-radius:28px;background:#ff8a6b"></div></div></div>`);
  const DAYS=[['월요일','출근 잘 했어요?'],['화요일','점심 뭐 먹었어요?'],['수요일','비 온대요 우산!'],['목요일','오늘 힘들었죠'],['금요일','이 노래 좋아요'],['토요일','고양이 봤어요 ㅋㅋ'],['일요일','내일 봐요'],['오늘','집 잘 갔어요?']];
  const ph=el(`<div class="phone" style="top:170px;left:140px;width:800px;height:1010px;z-index:0"><div class="screen"><div class="head" style="height:104px;background:#fff;font-size:46px;position:relative;z-index:2;justify-content:center">ISFP</div><div class="ls" style="position:absolute;left:0;right:0;top:104px;padding:14px 34px">${DAYS.map(d=>`<div style="height:236px"><div style="width:max-content;margin:0 auto 14px;background:rgba(0,0,0,.2);color:#fff;border-radius:99px;padding:4px 30px;font-size:36px;font-weight:900">${d[0]}</div><div style="display:flex;gap:18px;align-items:center"><i style="width:92px;height:92px;border-radius:32px;background:#9df2c8"></i><div style="background:#fff;border-radius:34px;padding:20px 32px;font-size:54px;font-weight:900;color:#2b2b3a;white-space:nowrap">${d[1]}</div></div></div>`).join('')}</div></div></div>`);const ls=ph.querySelector('.ls');ui.appendChild(card);
  const fast=el(`<div class="stampc" style="left:0;right:0;margin:auto;width:max-content;top:560px;font-size:92px;color:#ff5a82;border-color:#ff5a82">답장: 바로바로</div>`);
  const big=el(`<div class="out" style="position:absolute;left:0;right:0;top:0;height:0"></div>`);const pn=mindPanel(250,560);const camB=new THREE.PerspectiveCamera(34,916/536,0.1,60);camB.position.set(0,1.45,4.4);camB.lookAt(0,1.05,0);
  const ch=fsz(chip('귀찮음 100% · 연락 하루도 안 빠짐',110),56);const cam=cam38();
  ev(5,0.3,'groan',0.7);ev(5,0.5,'pop',0.6);ev(5,C1,'msg2',1.1);ev(5,C2,'slide',0.7);ev(5,C2+0.15,'pop',0.6);ev(5,YL,'whoosh_up',0.7);for(let i=0;i<7;i++)ev(5,YL+0.25+i*(RE-YL-0.3)/7,'popup',0.8);ev(5,RE+0.15,'stamp2',1);ev(5,C3,'heart',1.1);ev(5,LV,'sparkle',1.2);ev(5,LV+0.1,'heart',1.3);ev(5,E+0.15,'kick',0.6);ev(5,E+0.45,'kick',0.6);ev(5,E+0.35,'ping');
  const lying=(t,happy)=>{lieBed(I,0.72,0.86,0.2);if(happy){face(I,'smile');blush(I,1.8);I.userData.arms[0].rotation.set(-1.2,0,0.45);I.userData.arms[1].rotation.set(-1.2,0,-0.45);I.userData.legs.forEach((l,i)=>l.rotation.x=-0.35-Math.abs(Math.sin(t*10+i*1.57))*0.55);ip.position.set(0.02,0.92,0.68);ip.rotation.set(0,0,1.57);I.userData.head.rotation.z=-0.35+Math.sin(t*6)*0.06}else{face(I,'flat');I.userData.arms[1].rotation.set(-0.3,0,-0.1);ip.position.set(-0.1,0.72,0.75);ip.rotation.set(-1.2,0,0.3)}};
  return t=>{const bd=t>=C2-0.02&&t<YL,list=t>=YL&&t<C3-0.02,fin=t>=C3-0.02;
    popE(card,t,C1,C2-0.02);g1.position.set(0,1.92,0.7);bub(g1,t,0.45,C1);
    popE(gg,t,C2+0.02,YL);const gk=ease((t-C2-0.1)/0.75);gg.querySelector('.n').textContent=Math.round(gk*100)+'%';gg.querySelector('.f').style.width=gk*100+'%';
    ph.style.display=list?'block':'none';const sk=ease((t-YL-0.2)/(RE-YL-0.1));ls.style.transform=`translateY(${-sk*(8*236+28-866)}px)`;popE(fast,t,RE+0.1,C3-0.02,-5);
    sitPose(K);K.position.set(0,0.12,0.25);K.userData.hip.position.y=0.6;K.userData.arms.forEach((a,i)=>a.rotation.set(-1.15,0,i?-0.42:0.42));kp.position.set(0,1.0,0.95);kp.rotation.set(-0.5,0,0);const lv=ease((t-C3)/0.5);
    cFace(K,fin?(t>LV-0.1?'happy':'oh'):t>C1?'oh':'sad');K.userData.head.rotation.set(fin&&t>LV?0:0.16,0,!fin&&t<C1?Math.sin(t*2)*0.07:fin?0.08:0);K.userData.ck.forEach(c=>c.scale.setScalar(fin?1+0.8*lv:1));if(fin&&t>LV)K.userData.hip.position.y+=Math.abs(Math.sin(t*5))*0.03;updHearts(hearts,t,LV,1.55,1.1);
    if(fin){lying(t,true);bub(g2,t,99);updHearts(hb,t,C3,1.0,1.0);pn.draw(B,camB)}pn.show(t,C3+0.02,false);show(ch,t,E+0.35);
    if(bd){lying(t,false);g2.position.set(-0.4,1.14,0.8);bub(g2,t,C2+0.15);hb.forEach(q=>q.h.visible=false);cam.position.set(0,1.75,6.6);cam.lookAt(0,1.72,0);caption(5,t);renderer.render(B,cam)}
    else{cam.position.set(0,1.7,6.9);cam.lookAt(0,fin?1.95:1.8,0);caption(5,t);renderer.render(R,cam)}}};
// ---------- S6: 둘이 물컵 짠 ----------
S[6]=()=>{
  bgEl.style.background='#dfe9f2';const R=office({wy:1.75,wx:-0.5});cooler(R,1.05,-1.2);const I=isfp(),K=mkCrush();I.position.set(-0.56,0,0.4);K.position.set(0.58,0,0.25);I.rotation.y=0.45;K.rotation.y=-0.45;R.add(I,K);const a=cup(),b=cup();holdObj(I,1,a,-0.68,0.1);holdObj(K,0,b,-0.68,0.1);
  const h1=top(makeBubble('물… 마실래요?',{...WB,fs:60,size:0.0023})),h2=top(makeBubble('좋아요!',{...MB,fs:62,size:0.0023}));R.add(h1,h2);const hearts=sprinkleHearts(R,9,rng(14),{x:0,z:-0.6,w:2.6,size:0.0046});
  const e=el(`<div class="end1 out" style="top:270px;font-size:104px">여러분 주변의<br><span style="color:${C_W};font-size:150px">ISFP</span>는<br>어떤가요?</div>`);const cam=cam38();const Z=1.5;
  ev(6,0.1,'pop',0.7);ev(6,0.75,'pop',0.8);ev(6,Z,'clack',0.6);ev(6,Z,'sparkle',1);ev(6,capAt(6,1),'ping',0.8);
  return t=>{standPose(I);standPose(K);face(I,'smile');blush(I,1.6);cFace(K,'happy');const k=ease((t-Z+0.25)/0.25);[I,K].forEach((p,i)=>{p.userData.arms[i?0:1].rotation.set(-1.15-0.3*k+Math.sin(t*4)*0.03,0,(i?1:-1)*0.05);p.userData.head.rotation.z=Math.sin(t*4+i*2)*0.07;p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*5+i))*0.025});a.rotation.x=b.rotation.x=1.2+0.25*k;
    h1.position.set(-0.52,1.66,0.6);bub(h1,t,0.1);h2.position.set(0.7,1.77,0.5);bub(h2,t,0.75);updHearts(hearts,t,Z,1.2,1.0);e.style.transform=`scale(${pop((t-0.15)/0.35)})`;
    cam.position.set(0,1.6,7.4-t*0.06);cam.lookAt(0,1.95,0);caption(6,t);renderer.render(R,cam)}};
