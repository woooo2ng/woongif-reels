const cam38=()=>new THREE.PerspectiveCamera(38,W/H,0.1,60);
const fsz=(c,n)=>{c.style.fontSize=n+'px';return c};
const show=(c,t,t0)=>{if(t>t0)chipPop(c,t,t0);else c.style.opacity=0};
const bub=(s,t,t0,t1=99)=>scaleBubble(s,t>t0&&t<t1?pop((t-t0)/0.22):0);
// ---------- S0: 그 사람한테만 차가워짐 / 머릿속은 난리 ----------
S[0]=()=>{
  bgEl.style.background='#dfe9f2';const R=office({wy:1.75});
  const I=isfp();R.add(I);const K=mkCrush();R.add(K);const A=mateA(),B=mateB();A.position.set(-0.26,0,-0.75);B.position.set(0.2,0,-1.05);A.rotation.y=-0.4;B.rotation.y=-0.5;R.add(A,B);
  const hi=makeBubble('안녕하세요!',{...MB,fs:64,size:0.0023}),ne=makeBubble('아, 네.',{...WB,fs:64,size:0.0025}),lol=makeBubble('ㅋㅋㅋㅋ',{...WB,fs:64,size:0.0023});R.add(hi,ne,lol);
  const hearts=sprinkleHearts(R,6,rng(3),{x:-0.68,z:0.6,w:0.9,size:0.0042});const sn=snow(R,-0.68,1.55,0.85);
  const ice=el(`<div style="position:absolute;inset:0;background:radial-gradient(circle at 26% 58%,rgba(150,205,255,.05) 12%,rgba(120,185,255,.45) 80%);opacity:0"></div>`);
  const M=mindRoom();const si=siren(M,0,2.05,-0.9);const pb=partyBits(M,46);const Q=['alarm','boss','sad','alarm'].map((r,i)=>{const p=mini(r);M.add(p);return p});
  const camM=new THREE.PerspectiveCamera(34,916/576,0.1,60);camM.position.set(0,1.3,4.55);camM.lookAt(0,1.12,0);const pn=mindPanel(210,600);
  const T=loveTitle();const ch=fsz(chip('겉 온도 -10도 · 속 온도 100도',92),48);const cam=cam38();
  const C1=capAt(0,1),C2=capAt(0,2),C3=capAt(0,3),HI=wAt(0,12)-0.05,NE=wAt(0,13),CH=C3+0.75;
  ev(0,0.05,'sparkle',1);ev(0,C1+0.1,'freeze',1);ev(0,C2+0.15,'giggle',1);ev(0,HI-0.55,'steps',0.8);ev(0,HI,'pop',0.7);ev(0,NE,'pop',0.6);ev(0,C3,'whoosh_up',1);ev(0,C3+0.1,'alarm',1);ev(0,CH,'ping');
  return t=>{
    titleOut(...T,t+0.45,C2+0.3);
    const cold=t>C1-0.05&&t<C2-0.05,mates=t>=C2-0.05;A.visible=B.visible=mates;
    I.position.set(mates?-0.78:-0.72,0,0.4);standPose(I);standPose(K);
    let m='smile';if(cold||t>HI+0.15)m='flat';face(I,m);I.userData.ck.forEach(c=>c.scale.setScalar(m==='smile'?1.5:1));
    I.rotation.y=!mates?0.5-(cold?ease((t-C1)/0.25)*0.25:0):(t<HI?0.05:0.05+ease((t-HI)/0.2)*0.3);
    I.userData.head.rotation.z=m==='smile'?Math.sin(t*(mates?9:4))*0.07:0;if(mates&&t<HI)I.userData.arms[0].rotation.x=-0.6+Math.sin(t*10)*0.15;
    updHearts(hearts,t,-3,1.6,0.9);hearts.forEach(q=>{if(t>C1-0.05)q.h.visible=false});sn(t,cold);ice.style.opacity=cold?ease((t-C1)/0.3):(t>HI+0.15&&t<C3?0.7:0);
    if(!mates){K.position.set(0.68,0,0.2);K.rotation.y=-0.45;cFace(K,'happy');if(t<1.6)wave(K,t);else K.userData.head.rotation.z=cold?0.12:0}
    else{const k=ease((t-HI+0.65)/0.65);K.position.set(1.96-k*1.22,0,0.25);K.rotation.y=-0.3-(1-k)*0.8;if(k<1)walkPose(K,t*13,0.5);if(t>HI-0.1)wave(K,t)}
    [A,B].forEach((p,i)=>{p.userData.head.rotation.z=Math.sin(t*8+i*2)*0.08;p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*8+i))*0.02});
    lol.position.set(-0.72,1.66,0.6);bub(lol,t,C2+0.1,HI);hi.position.set(0.68,1.77,0.5);bub(hi,t,HI);ne.position.set(-0.72,1.68,0.6);bub(ne,t,NE);
    if(t>C3-0.1){si(t);pb(t);Q.forEach((p,i)=>{const s=[1.2,0.9,1,1.35][i],ph=t*3.2*s+i*1.7,x=[-0.95,0.05,0.95,-0.4][i]+Math.sin(ph)*0.35;p.position.set(x,0,[0.25,0.45,0.2,-0.5][i]);p.rotation.y=Math.cos(ph)*0.7;walkPose(p,t*16+i,0.7);
        const u=p.userData;if(i!==1&&i!==2){u.arms[0].rotation.set(0,0,-2.6+Math.sin(t*20)*0.3);u.arms[1].rotation.set(0,0,2.6-Math.sin(t*20)*0.3)}else u.arms.forEach((a,j)=>a.rotation.set(-1.1,0,j?-0.2:0.2));face(p,i===2?'frown':i===1?'puff':'oh')});pn.draw(M,camM)}
    pn.show(t,C3);show(ch,t,CH);
    cam.position.set(0,1.6,7.6-(t<C1?(C1-t)*-0.12:0)-(cold?0.9*ease((t-C1)/0.3):0));cam.lookAt(cold?-0.12*ease((t-C1)/0.3):0,cold?1.9-0.12*ease((t-C1)/0.3):1.9,0);caption(0,t);renderer.render(R,cam)}};

// ---------- S1: 침대 위 이불킥 + 머릿속 반성회 ----------
S[1]=()=>{
  bgEl.style.background='#2b2f58';const R=new THREE.Scene();R.background=new THREE.Color(0x3a3f70);addLights(R,{sky:0xd8dcff,ground:0x5a5070,hemi:2.5,dir:1.4,sun:0xffe2c0,dpos:[-3,6,7]});
  niceRoom(R,{wall:'#6c71a8',wacc:'rgba(255,255,255,0.10)',pat:'dot',floor:'#8d6f62',wz:-1.8});floorLamp(R,1.35,-0.9);
  const b=bed(R,-0.1,0.1,0x9df2c8,2.0);b.children[2].visible=false;
  const I=isfp();I.position.set(-0.1,0.42,0.05);R.add(I);barefoot(I);const bl=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.16,1.15),lamb(0x9df2c8));bl.position.set(-0.1,0.8,0.75);R.add(bl);
  const M=mindRoom({bg:0xe6e2ff,wall:'#e6e2ff',wains:0xb9b0ec});const camM=new THREE.PerspectiveCamera(36,916/576,0.1,60);camM.position.set(0,1.55,4.7);camM.lookAt(0,1.2,0);
  const board=boardMesh(1.9,0.86,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#6a5fc0';x.font=`900 84px ${FONT}`;x.fillText('긴급 반성회',w/2,h*0.27);x.fillStyle='#e2455a';x.font=`900 120px ${FONT}`;x.fillText("안건: '아, 네'",w/2,h*0.68)},0x7a6fd0);board.position.set(-0.36,1.98,-1.3);M.add(board);
  const tb=table(M,0,0.55,2.3,0.6,0.52,0xffffff);const Q=['alarm','boss','sad'].map((r,i)=>{const p=mini(r);p.position.set([-1.0,0,1.0][i],0.02,-0.05);M.add(p);return p});
  const why=makeBubble("왜 그랬지?",{...PB,fs:64,size:0.0021});why.material.depthTest=false;why.renderOrder=9;M.add(why);
  const pn=mindPanel(330,600);const ck=fsz(chip('PM 9:00',92),56);const ch=fsz(chip('대화 1초 · 반성회 5시간',205),50);const cam=cam38();
  const C1=capAt(1,1),Q0=wAt(1,7),C2=capAt(1,2);
  ev(1,0.35,'whoosh_up',0.8);ev(1,C1,'bangs',0.8);ev(1,Q0,'pop',0.7);for(let i=0;i<4;i++)ev(1,Q0+i*0.28,'kick',0.8);for(let i=0;i<6;i++)ev(1,C2+i*0.08,'tick',0.7);ev(1,C2+0.35,'ping');
  return t=>{
    sitPose(I);I.userData.hip.position.y=0.42;const kk=t>Q0&&t<C2;face(I,kk?'puff':(t>C2?'frown':'flat'));I.userData.head.rotation.set(t>C2?0.22:0,0,kk?Math.sin(t*20)*0.13:0);
    if(kk){I.userData.arms.forEach((a,i)=>a.rotation.set(-2.75,0,i?0.12:-0.12));I.userData.legs.forEach((l,i)=>l.rotation.x=-1.57-Math.abs(Math.sin(t*11+i*1.57))*0.5)}else hug(I,0.9);bl.position.y=0.8+(kk?Math.abs(Math.sin(t*11))*0.22:0);bl.rotation.x=kk?Math.sin(t*22)*0.16:0;
    Q.forEach((p,i)=>{const u=p.userData;standPose(p);const slump=t>C2+0.1;face(p,slump?'flat':['oh','puff','frown'][i]);u.head.rotation.x=slump?0.18:0;u.head.rotation.z=slump?0:Math.sin(t*6+i)*0.07;
      if(i===1){u.arms[1].rotation.set(0,0,t>C1&&t<C2?2.4+Math.sin(t*10)*0.15:0.1)}else u.arms.forEach((a,j)=>a.rotation.set(slump?0:-0.9-Math.abs(Math.sin(t*9+i))*0.4,0,j?-0.1:0.1))});
    why.position.set(0.98,1.4,0.6);bub(why,t,Q0,C2);
    const k=clamp01((t-C2)/0.35);const mn=Math.round((9*60+k*300+(t<C2?ease(t/C2)*0:0))/10)*10;const hh=Math.floor(mn/60),mm=String(mn%60).padStart(2,'0');ck.textContent=hh>=12?`AM ${hh===12?12:hh-12}:${mm}`:`PM ${hh}:${mm}`;chipPop(ck,t+0.2,0);show(ch,t,C2+0.35);
    pn.draw(M,camM);pn.show(t,0.3);cam.position.set(0,2.0,7.4);cam.lookAt(0,2.08,0);caption(1,t);renderer.render(R,cam)}};

// ---------- S2: 3년 전 사진에 좋아요 ----------
S[2]=()=>{
  bgEl.style.background='#2b2f58';const R=new THREE.Scene();R.background=new THREE.Color(0x3a3f70);addLights(R,{sky:0xd8dcff,ground:0x5a5070,hemi:2.5,dir:1.4,sun:0xffe2c0,dpos:[-3,6,7]});
  niceRoom(R,{wall:'#6c71a8',wacc:'rgba(255,255,255,0.10)',pat:'dot',floor:'#8d6f62',wz:-1.8});floorLamp(R,1.35,-0.9);
  const b=bed(R,0,0.1,0x9df2c8,2.0);b.children[2].visible=false;const I=isfp();I.position.set(0,0.42,0.05);R.add(I);barefoot(I);
  const lump=new THREE.Mesh(new THREE.SphereGeometry(0.62,40,24,0,Math.PI*2,0,Math.PI/2),smooth(0x9df2c8));lump.scale.set(1.15,1.35,0.95);R.add(lump);const hem=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.16,1.15),lamb(0x8be3b8));hem.position.set(0,0.8,0.78);R.add(hem);
  const aa=makeBubble('으아아아악',{...PB,fs:70,size:0.0026});R.add(aa);
  const ph=el(`<div class="sns"><div class="in"><div class="hd">그 사람 피드</div><div class="gr"></div><div class="big"><canvas width="660" height="600"></canvas><div class="dt">2023년 12월 · 바다에서</div><div class="ht" style="position:absolute;right:36px;top:694px;font-size:72px;font-weight:900;color:#ccc">♥</div></div></div></div>`);
  const gr=ph.querySelector('.gr'),N=33,big=ph.querySelector('.big');const pal=[['#bfe4ff','#8fc7a8'],['#ffe1b8','#f2a56b'],['#ffd3dd','#ff9fb8'],['#d9d3ff','#a79af0'],['#d6f5e3','#7fd0a4']];
  const art=(x,w,h,i)=>{const p=pal[i%5];x.fillStyle=p[0];x.fillRect(0,0,w,h);x.fillStyle=p[1];const q=i%4;if(q===0){x.fillRect(0,h*0.62,w,h);x.fillStyle='#fff6c8';x.beginPath();x.arc(w*0.72,h*0.28,w*0.11,0,7);x.fill()}
    if(q===1){x.beginPath();x.ellipse(w/2,h*0.62,w*0.3,h*0.16,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(w/2,h*0.57,w*0.24,h*0.12,0,0,7);x.fill()}
    if(q===2){x.fillStyle='#fff3da';rr(x,w*0.26,h*0.66,w*0.48,h*0.5,w*0.08);x.fill();x.fillStyle='#ffdcc0';x.beginPath();x.arc(w/2,h*0.47,w*0.21,0,7);x.fill();x.fillStyle='#9a6238';x.beginPath();x.arc(w/2,h*0.43,w*0.22,Math.PI,0);x.fill();x.strokeStyle='#3a2418';x.lineWidth=w*0.02;for(const s of[-1,1]){x.beginPath();x.arc(w/2+s*w*0.08,h*0.49,w*0.03,Math.PI,0);x.stroke()}x.fillStyle='#a8384e';x.beginPath();x.arc(w/2,h*0.55,w*0.05,0,Math.PI);x.fill()}
    if(q===3){x.beginPath();x.moveTo(0,h);x.lineTo(w*0.35,h*0.35);x.lineTo(w*0.6,h*0.75);x.lineTo(w*0.78,h*0.5);x.lineTo(w,h);x.fill()}};
  for(let i=0;i<N;i++){const c=document.createElement('canvas');c.width=c.height=214;c.style.cssText=`position:absolute;left:${(i%3)*223}px;top:${Math.floor(i/3)*223}px`;art(c.getContext('2d'),214,214,i*3+(i%2));gr.appendChild(c)}
  art(big.querySelector('canvas').getContext('2d'),660,600,2);
  const ht=ph.querySelector('.ht');const H1=el(`<div style="position:absolute;left:0;right:0;top:420px;text-align:center;font-size:420px;line-height:1;color:#ff4a6e;font-weight:900;text-shadow:0 10px 40px rgba(120,0,40,.4)">♥</div>`);
  const yr=fsz(chip('2026년',92),60),ch=fsz(chip('좋아요 취소까지 0.3초 · 이사 고민 중',250),50);const cam=cam38();
  const C1=capAt(2,1),LK=wAt(2,14)+0.1,FL=wAt(2,15)+0.12;const E=vEnd(2);
  for(let i=0;i<9;i++)ev(2,0.2+i*0.3,'swipe',0.7);ev(2,C1,'pop',0.7);ev(2,LK,'pop',1.3);ev(2,LK+0.02,'ping',0.8);ev(2,FL,'swoosh',1.1);ev(2,FL+0.3,'thud',1);ev(2,FL+0.2,'gasp',0.8);
  return t=>{
    const s=clamp01(t/(C1-0.15));gr.style.transform=`translateY(${-s*s*(3-2*s)*(11*223-850)}px)`;yr.textContent=(2026-Math.min(3,Math.floor(s*3.6)))+'년';chipPop(yr,t+0.2,0);
    big.style.display=t>C1?'block':'none';ht.style.color=t>LK?'#ff4a6e':'#ccc';
    H1.style.transform=`scale(${t>LK?pop((t-LK)/0.25):0})`;H1.style.opacity=t>FL?0:1;
    const f=Math.max(0,t-FL);ph.style.transform=`translate(${f*900}px,${-f*700+f*f*4200}px) rotate(${f*220}deg) scale(${1-Math.min(0.5,f)})`;
    sitPose(I);I.userData.hip.position.y=0.42;const hid=ease((t-FL-0.12)/0.2);face(I,t>LK?'oh':'smile');I.userData.arms.forEach((a,i)=>a.rotation.set(t>FL?-2.6:-1.2,0,i?-0.4:0.4));I.visible=hid<0.9;
    const wob=t>FL+0.3?Math.sin(t*38)*0.025:0;lump.visible=hid>0;lump.position.set(wob,0.62,0.25);lump.scale.set(1.15,1.35*Math.max(0.01,hid),0.95);
    aa.position.set(0,1.62,0.6);bub(aa,t,FL+0.35);yr.style.opacity=t>FL?0:1;show(ch,t,FL+0.42);
    const z=ease((t-FL)/0.3);cam.position.set(0,2.0-0.1*z,7.4-1.9*z);cam.lookAt(0,2.08-0.42*z,0);caption(2,t);renderer.render(R,cam)}};

// ---------- S3: 혼자 이별·재회 ----------
S[3]=()=>{
  bgEl.style.background='#000';const R=office({wy:1.95,wx:0,sky:0xffffff});R.children.forEach(()=>{});const win=R.children.find(g=>g.isGroup&&g.position.z===-1.77);win.scale.setScalar(1.55);const glass=win.children[0];glass.material=basic(0x8fa3b8);
  const rain=[];const r=rng(8);for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.015,0.2),new THREE.MeshBasicMaterial({color:0xe6f2ff,transparent:true,opacity:0.85}));R.add(m);rain.push({m,x:(r()-0.5)*2.4,p:r()})}
  const sun=new THREE.Mesh(new THREE.CircleGeometry(0.24,30),basic(0xffdf6b));sun.position.set(0.72,2.55,-1.74);R.add(sun);const sg=glowSprite('rgba(255,225,130,1)',1.6);sg.position.set(0.72,2.55,-1.7);R.add(sg);
  const fl=[];for(let i=0;i<14;i++){const g=new THREE.Group();const c=[0xff9fb8,0xffd84d,0xc9a8ff,0xffffff][i%4];for(let k=0;k<5;k++){const p=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,8),smooth(c));const a=k/5*Math.PI*2;p.position.set(Math.cos(a)*0.075,Math.sin(a)*0.075,0);p.scale.z=0.4;g.add(p)}const m=new THREE.Mesh(new THREE.SphereGeometry(0.045,12,8),smooth(0xffb52e));m.position.z=0.02;g.add(m);const s=i%2?1:-1;g.position.set(s*(0.82+(i%3)*0.17),0.75+Math.floor(i/2)*0.26,0.1+(i%3)*0.1);R.add(g);fl.push(g)}
  const I=isfp();I.position.set(0,0,0.5);R.add(I);const tears=[-1,1].map(s=>{const d=drop();d.position.set(s*0.12,0.17,0.24);d.scale.set(0.5,0.9,0.4);I.userData.head.add(d);return d});
  const hearts=sprinkleHearts(R,8,rng(4),{x:0,z:0.8,w:1.3,size:0.0045});
  const cold=el(`<div style="position:absolute;inset:0;background:rgba(40,60,110,.38)"></div>`);
  const card=el(`<div class="card" style="top:250px"><i></i><div><b>그 사람</b><span></span></div></div>`),ct=card.querySelector('span');
  const st=el(`<div class="stampc" style="left:0;right:0;margin:auto;width:max-content;top:470px;font-size:104px"></div>`);
  const no=fsz(chip('사귄 적: 0번',470),76);
  const M=new THREE.Scene();addLights(M,{hemi:2.7,dir:1.4});niceRoom(M,{wall:'#a9dcc8',floor:'#dcb58a',wz:-1.4});const K=mkCrush();K.position.set(0,0,0);M.add(K);const tb=table(M,0,0.62,2.2,0.6,0.86,0xffffff);
  const sw=new THREE.Group();[[0xf0c987,0],[0x8fd07a,0.05],[0xff8f7a,0.09],[0xf0c987,0.14]].forEach(([c,y],i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(0.3,i%3?0.04:0.06,0.2),lamb(c));m.position.y=y;sw.add(m)});holdObj(K,1,sw,-0.66,0.1);const nom=makeBubble('냠냠',{...MB,fs:70,size:0.0026});M.add(nom);
  const camM=new THREE.PerspectiveCamera(34,916/496,0.1,60);camM.position.set(0,1.6,3.1);camM.lookAt(0,1.42,0);const pn=mindPanel(200,520);
  const ch=fsz(chip('',92),50);const cam=cam38();
  const N1=wAt(3,1),BR=wAt(3,5),C1=capAt(3,1),C2=capAt(3,2),LU=wAt(3,12),RE=wAt(3,15),C3=capAt(3,3),STEP=(vEnd(3)-0.55-C3)/6;
  ev(3,0.05,'msg2',1);ev(3,BR,'thud',1);ev(3,BR+0.05,'rain',1.2);ev(3,C1+0.1,'ping',0.8);ev(3,LU,'msg2',1);ev(3,RE,'sparkle',1.3);for(let i=0;i<6;i++)ev(3,C3+i*STEP,i%2?'sparkle':'thud',0.6);ev(3,C3,'whoosh_up',0.6);
  return t=>{
    let good=t>RE-0.05||t<BR,n=1,m=t>RE?1:0;const mon=t>=C3;if(mon){const i=Math.min(5,Math.floor((t-C3)/STEP));good=i%2===1;n=2+Math.floor(i/2);m=1+Math.floor((i+1)/2)}
    const joy=t>RE-0.05&&good;glass.material.color.set(good?0xa8dcff:0x71839c);rain.forEach(q=>{q.m.visible=!good;q.m.position.set(q.x,1.0+((q.p-t*1.6)%1+1)%1*1.95,-1.72)});sun.visible=sg.visible=joy;cold.style.opacity=good?0:1;
    fl.forEach((f,i)=>f.scale.setScalar(joy?(mon?1:pop((t-RE-i*0.025)/0.25)):0));updHearts(hearts,t,-3,1.5,1.0);hearts.forEach(q=>{if(!joy)q.h.visible=false});
    standPose(I);const u=I.userData;tears.forEach((d,i)=>{d.visible=!good;d.position.y=0.18-((t*1.5+i*0.5)%1)*0.1});
    face(I,!good?(t>C1&&t<C2?'flat':'frown'):joy?'smile':(t>N1?'flat':'smile'));u.ck.forEach(c=>c.scale.setScalar(joy?1.6:1));
    if(joy){u.arms[0].rotation.set(0,0,-2.5+Math.sin(t*12)*0.2);u.arms[1].rotation.set(0,0,2.5-Math.sin(t*12)*0.2);u.hip.position.y=0.8+Math.abs(Math.sin(t*9))*0.12}else hug(I,good?1:0.95);u.head.rotation.set(good?0:0.12,0,good?Math.sin(t*5)*0.05:0);
    const c2=t>=LU;ct.textContent=c2?'점심 드셨어요?':'네';card.style.display=mon?'none':'flex';card.style.transform=`scale(${pop((t-(c2?LU:0.05))/0.25)})`;
    const s1=t>BR&&t<C1,s2=t>RE&&t<C3;st.style.display=s1||s2?'block':'none';st.textContent=s1?'혼자 이별':'혼자 재회';st.style.color=st.style.borderColor=s1?'#4a6aa8':'#ff5a82';st.style.transform=`rotate(-5deg) scale(${pop((t-(s1?BR:RE))/0.22)})`;
    if(t>C1+0.1&&t<C2)chipPop(no,t,C1+0.1);else no.style.opacity=0;
    if(mon){K.userData.arms[1].rotation.set(-1.42-Math.abs(Math.sin(t*7))*0.22,0,-0.5);K.userData.head.rotation.z=Math.sin(t*7)*0.06;nom.position.set(0.62,1.6,0.3);scaleBubble(nom,1);pn.draw(M,camM)}pn.show(t,C3,false);
    ch.textContent=`혼자 이별 ${Math.min(4,n)}번 · 혼자 재회 ${Math.min(4,m)}번`;if(mon){ch.style.opacity=1;ch.style.transform=`translateX(-50%) scale(${1+0.12*(1-((t-C3)%STEP)/STEP)*(t<C3+6*STEP?1:0)})`}else ch.style.opacity=0;
    cam.position.set(0,1.6,6.6);cam.lookAt(0,1.62,0);caption(3,t);renderer.render(R,cam)}};

// ---------- S4: 유자차 ----------
S[4]=()=>{
  bgEl.style.background='#dfe9f2';const R=office({wx:-0.7,wy:2.0});const mon=deskSet(R,0.35,0.55);const K=mkCrush(),I=isfp();R.add(K,I);const mg=yujaMug();mg.position.set(0.6,0.75,0.72);R.add(mg);const stm=steamPuffs(R,0.6,1.02,0.74,3);
  const hm=yujaMug();holdObj(I,1,hm,-0.68,0.06);hm.rotation.x=1.2;const jar=yujaJar();I.userData.hip.add(jar);jar.position.set(0,0.0,0.44);
  const note=boardMesh(0.42,0.26,(x,w,h)=>{x.fillStyle='#fff6b8';x.fillRect(0,0,w,h);x.fillStyle='#6a5a20';x.font=`900 34px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('목에 좋대요',w/2,h/2)},0xfff6b8);note.position.set(1.08,0.9,0.7);note.rotation.x=-0.15;R.add(note);
  const pt=new THREE.Group();const pb0=new THREE.Mesh(new THREE.BoxGeometry(1.15,1.12,0.06),lamb(0x8fb4d8));pb0.position.y=0.56;pt.add(pb0);const pr=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.06,0.1),lamb(0xffffff));pr.position.y=1.13;pt.add(pr);pt.scale.y=1.05;pt.position.set(-0.66,0,1.78);R.add(pt);
  const co=makeBubble('콜록… 목이 아프네',{...MB,fs:60,size:0.0022}),ding1=textSprite('!',130,'#ffd84d',0.0045),who=makeBubble('이거 누가 뒀어요?',{...MB,fs:60,size:0.0022}),gl=makeBubble('글쎄요?',{...WB,fs:66,size:0.0025}),sh=makeBubble('쉿',{...WB,fs:60,size:0.002});R.add(co,ding1,who,gl,sh);
  const ch=fsz(chip('용의자 1명 · 증거 1.5kg',110),56);const cam=cam38();
  const C1=capAt(4,1),CUP=wAt(4,12),C2=capAt(4,2),GL=wAt(4,18),C3=capAt(4,3);
  for(let i=0;i<5;i++)ev(4,0.15+i*0.26,'tick',0.7);ev(4,C1+0.15,'cough',1);ev(4,C1+1.15,'ping',0.7);ev(4,CUP,'sparkle',0.9);ev(4,C2+0.1,'pop',0.7);ev(4,GL,'pop',0.7);ev(4,C3-0.05,'slide',0.7);ev(4,C3+0.35,'thud',0.9);ev(4,C3+0.6,'ping');
  return t=>{
    [mg,note].forEach(o=>o.visible=t>CUP-0.1);stm(t);const sv=mg.visible;R.children.filter(o=>o.isSprite&&o.material.blending===THREE.AdditiveBlending).forEach(o=>o.visible=sv);
    standPose(I);standPose(K);I.userData.head.rotation.set(0,0,0);K.userData.head.rotation.set(0,0,0);hm.visible=t<C1-0.03;jar.visible=pt.visible=t>=C2-0.03;mon.visible=t<CUP-0.1||t>=C2;
    [co,ding1,who,gl,sh].forEach(b=>scaleBubble(b,0));
    if(t<C1-0.03){K.visible=false;I.visible=true;const k=ease(t/1.35);I.position.set(-1.3+k*1.1,0,1.0);I.rotation.y=1.0-0.45*k;walkPose(I,t*12,0.4);I.userData.arms[1].rotation.set(-1.25,0,0.1);face(I,'flat');sh.position.set(I.position.x,1.72,1.1);bub(sh,t,0.25);
      cam.position.set(0.12,1.6,6.5);cam.lookAt(0.12,1.66,0)}
    else if(t<CUP-0.1){K.visible=I.visible=true;K.position.set(0.5,0,-0.05);K.rotation.y=-0.1;cFace(K,'sad');K.userData.arms[1].rotation.set(-2.0,0,-0.5);const cg=t<C1+0.7?Math.sin(t*26)*0.05:0;K.userData.head.rotation.x=0.08+cg;I.position.set(-0.78,0,-0.7);I.rotation.y=-0.9;face(I,t>C1+1.1?'oh':'flat');if(t>C1+1.1)I.rotation.y=0.6;
      co.position.set(0.42,1.74,0.4);bub(co,t,C1+0.1);ding1.position.set(-0.78,1.72,-0.5);bub(ding1,t,C1+1.15);cam.position.set(0,1.6,6.3);cam.lookAt(0,1.72,0)}
    else if(t<C2-0.03){K.visible=I.visible=false;const k=ease((t-CUP+0.1)/1.6);cam.position.set(0.82,1.5,4.0-0.4*k);cam.lookAt(0.86,0.96,0.6);R.children.forEach(o=>{if(o.isSprite&&o.material.blending===THREE.AdditiveBlending)o.material.opacity*=0.45})}
    else{K.visible=I.visible=true;K.position.set(0.72,0,-0.1);I.position.set(-0.62,0,0.95);const ask=t<GL;cFace(K,'oh');K.rotation.y=ask?-0.7+Math.sin(t*3)*0.3:-0.85;K.userData.arms.forEach((a,i)=>a.rotation.set(-0.5,0,i?0.5:-0.5));
      face(I,'flat');I.rotation.y=-0.25;I.userData.head.rotation.y=-0.35;hug(I,1);I.userData.arms[0].rotation.set(-1.0,0,0.1);I.userData.arms[1].rotation.set(-1.0,0,-0.1);
      who.position.set(0.55,1.78,0.4);bub(who,t,C2+0.1,C3);gl.position.set(-0.58,1.68,1.2);bub(gl,t,GL);
      const fk=clamp01((t-C3-0.05)/0.3);pt.rotation.x=fk*fk*1.5;const k=ease((t-C3-0.3)/0.35);cam.position.set(0.05-0.38*k,1.6-0.35*k,7.0-1.9*k);cam.lookAt(0.05-0.38*k,1.72-0.68*k,0.3);
      jar.scale.setScalar(1+0.1*Math.sin(clamp01((t-C3-0.45)/0.3)*Math.PI))}
    show(ch,t,C3+0.6);caption(4,t);renderer.render(R,cam)}};

// ---------- S5: 고백 ----------
S[5]=()=>{
  bgEl.style.background='radial-gradient(circle at 50% 44%,#fff6cf 0 110px,rgba(255,240,185,.65) 130px,rgba(255,235,180,0) 420px),linear-gradient(#ffb48a,#ffd9b0 45%,#ffeeda)';const R=new THREE.Scene();R.fog=new THREE.Fog(0xffdcb8,16,55);addLights(R,{sky:0xffffff,ground:0xc0a090,hemi:2.6,dir:1.4,sun:0xffeedd,dpos:[4,6,7]});const r=rng(77);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(60,80),lamb(0xcdbb8a));g.rotation.x=-Math.PI/2;g.position.z=-20;R.add(g);sidewalk(R,0,40,5);
  for(let i=0;i<7;i++){const b=makeBuilding(r,3,3+r()*4,3,{lit:0.35,win:'#c9a08c',wall:pick(r,['#f3cdb4','#efc4bc','#f5d8b8'])});b.position.set(-10+i*3.4,b.position.y,-24);R.add(b)}
  for(const [x,z] of[[-2.1,-2.5],[2.1,-2.7],[-3.2,-6],[3.2,-6.4]])tree(R,x,z,1.1,0xf0a878);
  const I=isfp(),K=mkCrush();R.add(I,K);const q1=makeBubble('저기요…',{...MB,fs:64,size:0.0023}),q2=makeBubble('혹시 저 싫어하세요?',{...MB,fs:60,size:0.0022}),an=makeBubble('…좋아해서 그런 건데요',{...WB,fs:60,size:0.0022});R.add(q1,q2,an);[q1,q2,an].forEach(b=>{b.material.depthTest=false;b.renderOrder=8});
  const hearts=sprinkleHearts(R,12,rng(9),{x:0,z:-0.5,w:2.6,size:0.005});const cf=confetti(R,40,rng(6),{w:3,y:3.4,z:0.4});
  const M=mindRoom({bg:0xfff0c4,wall:'#fff0c4',wains:0xffc56e});const pb=partyBits(M,60,{seed:9});const Q=['alarm','boss','sad'].map((q,i)=>{const p=mini(q);p.position.set([-0.52,0,0.52][i],0,[0.1,0.35,0.1][i]);p.rotation.y=[0.6,0,-0.6][i];M.add(p);return p});Q[1].userData.hip.children.at(-1).visible=false;Q[2].userData.hip.children.slice(-2).forEach(o=>o.visible=false);
  const dr=Q.flatMap((p,j)=>j===2?[]:[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.position.set(s*0.12,0.155,0.24);p.userData.head.add(d);return d}));
  const wa=makeBubble('흐어어엉',{...PB,fs:64,size:0.0022});M.add(wa);const camM=new THREE.PerspectiveCamera(34,916/576,0.1,60);camM.position.set(0,1.3,4.0);camM.lookAt(0,1.2,0);const pn=mindPanel(210,600);
  const ch=fsz(chip('혼자 이별 4번 · 진짜 연애 1일째',92),50);const cam=cam38();
  const C1=capAt(5,1),C2=capAt(5,2),RUN=wAt(5,10),BK=wAt(5,12),C3=capAt(5,3),C4=capAt(5,4),D1=wAt(5,22);
  ev(5,0.3,'steps',0.8);ev(5,0.9,'pop',0.7);ev(5,C1,'pop',0.7);ev(5,C2+0.1,'heart',1);ev(5,C2+1.2,'heart',1.1);ev(5,RUN,'steps',0.7);ev(5,C3,'pop',0.7);ev(5,C4,'whoosh_up',0.9);ev(5,C4+0.1,'cry',0.9);ev(5,D1,'popper',0.9);ev(5,D1+0.1,'sparkle',1.2);ev(5,C4+1.0,'ping');
  return t=>{
    standPose(I);standPose(K);I.userData.head.rotation.set(0,0,0);K.userData.head.rotation.set(0,0,0);
    const kx=ease(t/0.9);K.position.set(1.5-0.82*kx,0,0.2);if(kx<1)walkPose(K,t*13,0.5);K.rotation.y=-0.5;cFace(K,t>C3+0.75?(t>C4-0.3?'happy':'oh'):'sad');if(t<C3)K.userData.head.rotation.x=0.12;
    // 도망가려다 멈춤
    const away=ease((t-C2)/0.35)*(1-ease((t-BK+0.25)/0.35));I.position.set(-0.72-away*0.12,0,0.4);I.rotation.y=(t<1.0?-0.7+ease((t-0.7)/0.3)*1.05:0.35)-away*1.7;if(away>0.05&&away<0.95)walkPose(I,t*14,0.4);
    const sm=t>C4;face(I,sm?'smile':t>C1+0.3&&t<C2?'oh':t>=C2?'shy':'flat');const bl=1+0.9*ease((t-C2)/2.5);I.userData.ck.forEach(c=>{c.scale.setScalar(sm?1.7:bl);c.material.opacity=0.95});if(t>BK&&!sm)I.userData.head.rotation.z=0.1;
    if(t>BK&&t<C4)hug(I,0.95);if(sm){const j=Math.abs(Math.sin(t*7))*0.07;I.userData.hip.position.y+=j;K.userData.hip.position.y+=Math.abs(Math.sin(t*7+0.6))*0.07;I.userData.arms[1].rotation.set(-0.2,0,0.75);K.userData.arms[0].rotation.set(-0.2,0,-0.7)}
    q1.position.set(0.66,1.77,0.5);bub(q1,t,0.9,C1);q2.position.set(0.38,1.77,0.6);bub(q2,t,C1,C2+0.9);an.position.set(-0.36,1.72,0.7);bub(an,t,C3,C4);
    updHearts(hearts,t,C4,1.2,1.0);cf(t,D1);
    if(t>C4-0.1){pb(t);Q.forEach((p,i)=>{standPose(p);face(p,'smile');const u=p.userData;u.hip.position.y=0.8+Math.abs(Math.sin(t*7+i))*0.05;u.head.rotation.z=[-0.14,0,0.14][i]+Math.sin(t*8+i)*0.05;u.arms.forEach((a,j)=>a.rotation.set(-0.9,0,j?0.55:-0.55))});dr.forEach((d,i)=>d.position.y=0.18-((t*1.6+i*0.3)%1)*0.12);wa.position.set(0.95,1.72,0.4);bub(wa,t,C4+0.2);pn.draw(M,camM)}
    pn.show(t,C4);show(ch,t,C4+1.0);
    const z=t>C2&&t<C4?ease((t-C2)/0.5):0;cam.position.set(-0.05*z,1.6,7.6-1.0*z);cam.lookAt(-0.05*z,1.9-0.08*z,0);caption(5,t);renderer.render(R,cam)}};

// ---------- S6: 이제는 활짝 / 질문 ----------
S[6]=()=>{
  bgEl.style.background='#dfe9f2';const R=office({wy:1.75});const I=isfp(),K=mkCrush();I.position.set(-0.66,0,0.4);K.position.set(0.68,0,0.25);I.rotation.y=0.3;K.rotation.y=-0.3;R.add(I,K);
  const a=yujaMug(),b=yujaMug();holdObj(I,0,a,-0.66,0.1);holdObj(K,0,b,-0.66,0.1);a.position.y=b.position.y=-0.72;[a,b].forEach(m=>{m.rotation.x=0.95});
  const hi=makeBubble('안녕하세요!',{...MB,fs:64,size:0.0023}),h2=makeBubble('안녕하세요!!!',{...WB,fs:64,size:0.0025});R.add(hi,h2);const hearts=sprinkleHearts(R,9,rng(14),{x:0,z:-0.6,w:2.6,size:0.0046});
  const e=el(`<div class="end1 out" style="top:300px;font-size:104px">여러분 주변의<br><span style="color:${C_W};font-size:150px">ISFP</span>는<br>어떤가요?</div>`);const cam=cam38();
  ev(6,0.1,'pop',0.7);ev(6,0.55,'pop',0.8);ev(6,0.6,'sparkle',1);ev(6,capAt(6,1),'ping',0.8);
  return t=>{standPose(I);standPose(K);face(I,'smile');I.userData.ck.forEach(c=>c.scale.setScalar(1.5));[I,K].forEach((p,i)=>{p.userData.arms[0].rotation.set(-0.95,0,0.15);p.userData.arms[1].rotation.set(0,0,2.7+Math.sin(t*10+i)*0.22);p.userData.head.rotation.z=Math.sin(t*4+i*2)*0.07;p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*5+i))*0.03});
    hi.position.set(0.62,1.77,0.5);bub(hi,t,0.1);h2.position.set(-0.62,1.66,0.6);bub(h2,t,0.55);updHearts(hearts,t,0.6,1.2,1.0);e.style.transform=`scale(${pop((t-0.15)/0.35)})`;
    cam.position.set(0,1.6,7.6-t*0.06);cam.lookAt(0,1.9,0);caption(6,t);renderer.render(R,cam)}};
