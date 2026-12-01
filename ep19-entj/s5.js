// ---------- S5: 명절 거실 윷놀이 — 할머니 vs 손주, 설욕전 14판째 ----------
function floorSit(p,h=0.24){const u=p.userData;u.hip.position.y=h;u.legs.forEach((l,i)=>{l.rotation.x=-Math.PI/2;l.rotation.z=(i?-1:1)*0.25});u.arms.forEach(a=>{a.rotation.x=-0.6;a.rotation.z=0})}
function lieDown(p,k){p.rotation.z=k*Math.PI/2*0.95;p.position.y=k*0.18}
S[5]=()=>{
  const r=rng(1951);const sc=new THREE.Scene();
  const hemi=new THREE.HemisphereLight(0xffffff,0x8a8070,1.5);sc.add(hemi);const sun=new THREE.DirectionalLight(0xfff2dc,1.1);sun.position.set(3,9,6);sc.add(sun);
  bgEl.style.background='linear-gradient(#f3e6d3,#fbf3e8)';
  floorPlane(sc,0xe8c98a);
  wallBox(sc,0xf8f3ea,-3.0,14,6);box(14,0.15,0.22,0x8a5a3c,0,0.08,-2.9,sc);
  for(const x of[-4,4])box(0.18,6,0.24,0x8a5a3c,x,3,-2.9,sc);
  // 창호지 창문 (하늘이 낮밤으로 바뀜)
  const win=canvasPlane(2.6,1.6,90,(x,w,h,ph=0)=>{const night=Math.max(0,Math.sin(ph*Math.PI*2-Math.PI/2)*0.5+0.5);
    const top=night>0.5?'#1f2a55':'#9fd4ff',bot=night>0.5?'#3d4a80':'#e5f4ff';const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,w,h);
    const a=ph*Math.PI*2;const sx=w*(0.5+0.4*Math.cos(a-Math.PI/2)),sy=h*(0.9-0.75*Math.abs(Math.sin(a-Math.PI/2)));
    x.fillStyle=night>0.5?'#fff6d0':'#ffd84d';x.beginPath();x.arc(sx,sy,h*0.11,0,7);x.fill();
    x.strokeStyle='#8a5a3c';x.lineWidth=10;for(let i=1;i<5;i++){x.beginPath();x.moveTo(w*i/5,0);x.lineTo(w*i/5,h);x.stroke()}for(let i=1;i<3;i++){x.beginPath();x.moveTo(0,h*i/3);x.lineTo(w,h*i/3);x.stroke()}x.lineWidth=18;x.strokeRect(0,0,w,h)});
  win.position.set(-1.4,2.6,-2.85);sc.add(win);
  // 전적표
  const tally=signBoard(1.25,1.4,(x,w,h,n=0)=>{x.fillStyle='#fffdf3';x.fillRect(0,0,w,h);x.strokeStyle='#c9b79a';x.lineWidth=4;x.strokeRect(2,2,w-4,h-4);
    txt(x,'전적표',w/2,h*0.1,h*0.085,'#8a3a2a');txt(x,'할머니',w*0.27,h*0.22,h*0.065,'#333');txt(x,'손주',w*0.73,h*0.22,h*0.065,'#333');
    x.fillStyle='#ccc';x.fillRect(w/2-2,h*0.17,4,h*0.78);
    const g=Math.floor(n/2),k=Math.ceil(n/2);x.strokeStyle='#e23b4a';x.lineWidth=5;
    const mark=(cx,c)=>{for(let i=0;i<c;i++){const col=i%5,row=Math.floor(i/5);const X=cx-w*0.17+col*w*0.07,Y=h*0.33+row*h*0.13;x.beginPath();if(col===4){x.moveTo(X-w*0.28,Y+h*0.02);x.lineTo(X+w*0.02,Y-h*0.06)}else{x.moveTo(X,Y-h*0.05);x.lineTo(X,Y+h*0.05)}x.stroke()}};
    mark(w*0.27,g);mark(w*0.73,k);txt(x,`${n}판째`,w/2,h*0.9,h*0.07,'#e23b4a')});
  tally.position.set(1.5,2.55,-2.85);sc.add(tally);
  const photo=signBoard(0.7,0.55,(x,w,h)=>{x.fillStyle='#8a5a3c';x.fillRect(0,0,w,h);x.fillStyle='#cfe6ff';x.fillRect(8,8,w-16,h-16);for(let i=0;i<4;i++){x.fillStyle=['#ffcf9a','#f3cfae','#ebb995','#dfa882'][i];x.beginPath();x.arc(w*(0.2+i*0.2),h*0.5,h*0.12,0,7);x.fill()}});
  photo.position.set(3.0,3.2,-2.85);sc.add(photo);
  const cal=signBoard(0.6,0.75,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#e23b4a';x.fillRect(0,0,w,h*0.28);txt(x,'설날',w/2,h*0.14,h*0.16,'#fff');txt(x,'1',w/2,h*0.62,h*0.42,'#e23b4a')});cal.position.set(3.0,2.2,-2.85);sc.add(cal);
  // 윷판 멍석
  const mat=canvasPlane(1.6,1.6,120,(x,w,h)=>{x.fillStyle='#c0392b';rr(x,0,0,w,h,20);x.fill();x.fillStyle='#e8c070';const P=[];for(let i=0;i<6;i++){P.push([i/5,0],[i/5,1],[0,i/5],[1,i/5])}
    for(let i=0;i<5;i++){P.push([i/4*0.5+0.0+i*0.125,i*0.25*0.5+i*0.125*0],[1-i*0.25,i*0.25])}
    P.forEach(([a,b])=>{x.beginPath();x.arc(w*0.12+a*w*0.76,h*0.12+b*h*0.76,w*0.03,0,7);x.fill()});
    x.strokeStyle='#e8c070';x.lineWidth=5;x.beginPath();x.moveTo(w*0.12,h*0.12);x.lineTo(w*0.88,h*0.88);x.moveTo(w*0.88,h*0.12);x.lineTo(w*0.12,h*0.88);x.stroke()});
  mat.rotation.x=-Math.PI/2;mat.position.set(0,0.02,0.4);sc.add(mat);
  for(let i=0;i<4;i++){const tk=cyl(0.06,0.06,0.05,i<2?0x3b6fd8:0xffffff,0.45+i*0.1,0.05,0.85,sc,10)}
  // 윷가락 4개
  const yut=[];for(let i=0;i<4;i++){const g=new THREE.Group();box(0.07,0.035,0.5,0xc89b5a,0,0,0,g);for(let k=0;k<3;k++)box(0.072,0.004,0.03,0x5a3a1a,0,0.02,-0.12+k*0.12,g);sc.add(g);yut.push(g)}
  // 밥상 + 과일 + 송편
  box(1.4,0.05,0.8,0x8a5a3c,2.9,0.38,-0.6,sc);for(const a of[-0.6,0.6])for(const b of[-0.3,0.3])box(0.06,0.36,0.06,0x6b4a33,2.9+a,0.18,-0.6+b,sc);
  cyl(0.28,0.22,0.04,0xffffff,2.7,0.42,-0.6,sc,16);for(let i=0;i<4;i++)sph(0.09,i%2?0xd93a3a:0xf2d06b,2.65+(i%2)*0.14,0.5+Math.floor(i/2)*0.1,-0.65+(i%2)*0.06,sc,true);
  cyl(0.2,0.16,0.04,0xffffff,3.25,0.42,-0.5,sc,16);for(let i=0;i<6;i++){const s=sph(0.05,[0xffffff,0x9fd48a,0xf7b7c4][i%3],3.15+(i%3)*0.08,0.47,-0.55+Math.floor(i/3)*0.08,sc,true);s.scale.set(1.3,0.8,1)}
  // 앞쪽 간식 쟁반(식혜·귤) + 방석
  box(1.3,0.04,0.8,0x8a5a3c,-0.4,0.02,2.3,sc);for(let i=0;i<3;i++){cyl(0.08,0.07,0.14,0xffffff,-0.8+i*0.25,0.11,2.15,sc,12);cyl(0.07,0.07,0.01,0xf3e3b5,-0.8+i*0.25,0.18,2.15,sc,12)}
  for(let i=0;i<5;i++)sph(0.09,0xff9a2a,-0.1+(i%3)*0.17,0.1,2.4+Math.floor(i/3)*0.15,sc,true);
  for(const x of[-0.95,0.95]){const c=box(0.8,0.08,0.8,x<0?0x5a8a6a:0xb5506a,x,0.04,0.5,sc)}
  // 할머니 & 손주
  const gm=mkWoman(r,{shirt:0x9b6bb5,hair:0xc9c9cf});smileMouth(gm);floorSit(gm);gm.position.set(-0.95,0,0.5);gm.rotation.y=Math.PI/2-0.45;sc.add(gm);
  sph(0.1,0xc9c9cf,0,0.32,-0.25,gm.userData.head,true);
  const kid=makePerson(r,{shirt:0xff8fb3,pants:0x3b6fd8});smileMouth(kid);floorSit(kid);kid.scale.setScalar(0.72);kid.position.set(0.95,0,0.5);kid.rotation.y=-Math.PI/2+0.45;sc.add(kid);
  box(0.54,0.12,0.34,0xffd84d,0,0.06,0,kid.userData.hip);// 색동 띠
  const gB=bT('한 판 더.',{fs:64,size:0.0038});gB.position.set(-0.55,1.95,0.5);sc.add(gB);
  const kB=bW('모!',{fs:70,size:0.0038});kB.position.set(0.95,1.6,0.5);sc.add(kB);
  const gE=bT('ENTJ',{fs:60,size:0.0032});gE.position.set(-0.8,1.95,0.5);sc.add(gE);const kE=bT('ENTJ',{fs:60,size:0.0032});kE.position.set(0.95,1.55,0.5);sc.add(kE);
  // 구경하는 가족들 (나중엔 잠듦)
  const fam=[[-1.9,-1.6],[-0.6,-2.1],[1.9,-1.7],[0.7,-2.2]].map(([x,z],i)=>{const p=mkP(r,i+1);smileMouth(p);floorSit(p);p.position.set(x,0,z);p.rotation.y=Math.atan2(-x,0.5-z);sc.add(p);
    const zz=textSprite('Zz',60,'#7a8acf',0.004);zz.position.set(x+0.2,1.5,z);sc.add(zz);return {p,zz,x,z,i}});
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  const c1=chip('설날 · PM 2:00');
  const TH=EV(5,'throw'),WIN=EV(5,'win'),AG=EV(5,'again'),TS=EV(5,'throws');
  const LAPS=TS[TS.length-1]+0.6-AG;
  let lastN=-1,lastPh=-1;
  return t=>{
    // 시간 경과: 한 판 더 이후 창밖 해·달이 돌고 판수 증가
    const lap=clamp01((t-AG-0.3)/LAPS);const ph=0.0+lap*2.0;
    const kph=Math.round(ph*40);if(kph!==lastPh){lastPh=kph;win.userData.redraw(ph%1)}
    const night=Math.max(0,Math.sin((ph%1)*Math.PI*2-Math.PI/2)*0.5+0.5);hemi.intensity=1.5-night*0.5;sun.intensity=1.1-night*0.6;
    const n=t<AG?1:Math.min(14,1+Math.round(13*lap));if(n!==lastN){lastN=n;tally.userData.redraw(n)}
    c1.textContent=t<AG?'설날 · PM 2:00':`봐주기 0판 · 설욕전 ${n}판째`;chipPop(c1,t,t<AG?0.05:AG);
    // 윷 던지기 (첫 판 + 반복)
    const throwsAt=[TH,...TS];let tt=-1;throwsAt.forEach(a=>{if(t>=a)tt=a});
    const who=throwsAt.indexOf(tt)%2;const k=tt<0?1:clamp01((t-tt)/0.55);
    yut.forEach((y,i)=>{const sx=who?0.7:-0.7;const ex=-0.25+i*0.17,ez=0.25+(i%2)*0.2;
      const x=sx+(ex-sx)*k,z=0.5+(ez-0.5)*k,yy=0.05+Math.sin(k*Math.PI)*1.0;y.position.set(tt<0?-0.6+i*0.1:x,tt<0?0.05:yy,tt<0?0.9:z);y.rotation.set(k*9+i,k*5*i,tt<0?0:(i%2?Math.PI:0)*(k>=1?1:0)+k*7)});
    // 손주 "모!" 만세 / 할머니 소매 걷기
    const ku=kid.userData;const yay=t>WIN&&t<AG+0.2?1:0;armUp(kid,0,yay);armUp(kid,1,yay);ku.hip.position.y=0.24+yay*Math.abs(Math.sin(t*12))*0.06;
    const gu=gm.userData;if(t>AG-0.4&&t<AG+0.6){gu.arms[1].rotation.set(-1.4,0,-0.6);gu.arms[0].rotation.set(-1.3,0,0.2+Math.sin(t*20)*0.2)}else if(who===0&&tt>0&&t-tt<0.3){gu.arms[1].rotation.x=-2.2}else{gu.arms[1].rotation.set(-0.6,0,0);gu.arms[0].rotation.set(-0.6,0,0)}
    if(who===1&&tt>TH&&t-tt<0.3)ku.arms[1].rotation.x=-2.2;
    bub(gE,t,0.2,AG-0.5);bub(kE,t,0.3,WIN);bub(kB,t,WIN,AG-0.4);bub(gB,t,AG-0.35,AG+1.6);
    // 가족들: 진지하게 보다가 하나둘 잠듦
    fam.forEach(f=>{const s=clamp01((t-AG-0.6-f.i*0.5)/0.4);f.p.userData.head.rotation.x=0.55*s;eyesClosed(f.p,s>0.5);f.zz.visible=s>0.9;f.zz.position.y=1.45+((t*0.6+f.i*0.3)%1)*0.4});
    cam.position.set(0,4.7,7.6-t*0.05);cam.lookAt(0,0.05,-0.5);
    caption(5,t);renderer.render(sc,cam);
  };
};
