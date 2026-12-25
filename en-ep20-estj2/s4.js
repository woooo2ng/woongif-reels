// ---------- S4: 고백 제안서 발표 → 다음 날 아침 회신 메일 '승인' ----------
function drawSlide(x,w,h,k){x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#5ccf7a';x.fillRect(0,0,w,h*0.13);
  txt(x,['Confession Proposal','1. Background','2. Benefits','3. 5-year roadmap'][k],w*0.05,h*0.065,h*0.075,'#fff','left');txt(x,`${k+1} / 4`,w*0.95,h*0.065,h*0.05,'#fff','right');
  if(k===0){txt(x,'Confession_final_v3',w/2,h*0.45,h*0.08,'#1f6b35');txt(x,'Presenter: Daniel  ·  Reviewer: Grace',w/2,h*0.65,h*0.045,'#555');
    x.strokeStyle='#5ccf7a';x.lineWidth=h*0.012;x.beginPath();x.moveTo(w*0.25,h*0.55);x.lineTo(w*0.75,h*0.55);x.stroke()}
  if(k===1){txt(x,'· Known each other 100 days',w*0.08,h*0.3,h*0.065,'#333','left');txt(x,'· Texts 3x/week, reply in 2 min',w*0.08,h*0.43,h*0.065,'#333','left');
    const bars=[0.2,0.35,0.6,0.95];bars.forEach((v,i)=>{x.fillStyle=i===3?'#5ccf7a':'#cfe9d6';x.fillRect(w*(0.15+i*0.18),h*(0.92-v*0.32),w*0.12,v*h*0.32)});txt(x,'Affection ▲340%',w*0.8,h*0.56,h*0.06,'#1f6b35')}
  if(k===2){[['Lonely weekends','-100%','#e5533f'],['Dining buddy','+∞','#1f6b35'],['Missed anniversaries','0','#1f6b35']].forEach(([a,b,c],i)=>{const y=h*(0.33+i*0.2);
    x.fillStyle='#f2f8f4';rr(x,w*0.08,y-h*0.075,w*0.84,h*0.15,h*0.03);x.fill();txt(x,a,w*0.13,y,h*0.07,'#333','left');txt(x,b,w*0.87,y,h*0.085,c,'right')})}
  if(k===3){x.strokeStyle='#5ccf7a';x.lineWidth=h*0.018;x.beginPath();x.moveTo(w*0.08,h*0.55);x.lineTo(w*0.92,h*0.55);x.stroke();
    [['Year 1','Dating'],['Year 2','Travel'],['Year 3','Parents'],['Year 5','Marry ♥']].forEach(([a,b],i)=>{const X=w*(0.14+i*0.24);x.fillStyle=i===3?'#ff8fb3':'#5ccf7a';x.beginPath();x.arc(X,h*0.55,h*0.035,0,7);x.fill();
      txt(x,a,X,h*0.4,h*0.06,'#555');txt(x,b,X,h*0.7,h*0.075,i===3?'#e2557a':'#1f6b35')})}}
S[4]=()=>{
  const r=rng(2041);const sc=new THREE.Scene();addLights(sc,{hemi:1.4,dir:0.9,sun:0xffe2c0,dpos:[-3,8,6]});
  bgEl.style.background='linear-gradient(#e9d8c4,#f6eadc)';
  const fl=canvasPlane(14,12,30,(x,w,h)=>{for(let i=0;i<24;i++){x.fillStyle=i%2?'#b98a62':'#c4966c';x.fillRect(0,i*h/24,w,h/24+1)}});fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-1);fl.material=new THREE.MeshLambertMaterial({map:fl.material.map});sc.add(fl);
  wallBox(sc,0x6b8f7a,-3,14,6);box(14,1.0,0.22,0x4f6d5f,0,0.5,-2.88,sc);
  // 벽 선반·화분·전구 줄
  for(let i=0;i<9;i++){const g=glowSprite('rgba(255,220,150,1)',0.45);g.position.set(-3.2+i*0.8,3.6-Math.sin(i/8*Math.PI)*0.3,-2.7);sc.add(g);sph(0.05,0xffe9a8,-3.2+i*0.8,3.6-Math.sin(i/8*Math.PI)*0.3,-2.7,sc,true)}
  box(1.4,0.05,0.3,0x8a5a3c,2.4,2.4,-2.8,sc);for(let i=0;i<3;i++){cyl(0.1,0.08,0.16,0xe3c9a6,2.0+i*0.4,2.52,-2.8,sc);const lf=new THREE.Mesh(new THREE.IcosahedronGeometry(0.15,0),lamb(0x6fae6a));lf.position.set(2.0+i*0.4,2.72,-2.8);sc.add(lf)}
  // 스크린(삼각대) + 프로젝터
  const scr=canvasPlane(2.6,1.6,320,(x,w,h,k)=>drawSlide(x,w,h,k||0));scr.position.set(-0.75,2.5,-1.5);scr.rotation.y=0.25;scr.scale.setScalar(0.85);sc.add(scr);
  box(2.3,0.07,0.07,0x333333,-0.75,3.2,-1.52,sc).rotation.y=0.25;cyl(0.03,0.03,2.5,0x333333,-0.77,1.25,-1.6,sc,6);
  for(const a of[0,2.1,4.2]){const l=cyl(0.02,0.02,0.7,0x333333,-0.77+Math.cos(a)*0.2,0.3,-1.6+Math.sin(a)*0.2,sc,4);l.rotation.z=Math.cos(a)*0.4;l.rotation.x=-Math.sin(a)*0.4}
  // 테이블: 노트북+프로젝터, 커피, 꽃
  roundTable(sc,0.4,0.1,0xf1e4cf,0x5a4636,0.5);const pj=box(0.3,0.12,0.24,0xe9edf2,0.25,0.84,0.0,sc);const lens=cyl(0.05,0.05,0.03,0x333333,0.1,0.84,-0.05,sc,12);lens.rotation.x=Math.PI/2;
  const beam=new THREE.Mesh(new THREE.ConeGeometry(0.9,3.2,24,1,true),new THREE.MeshBasicMaterial({color:0xfff6d8,transparent:true,opacity:0.08,depthWrite:false}));beam.position.set(-0.55,1.45,-0.6);beam.lookAt(0.1,0.84,-0.05);beam.rotateX(Math.PI/2);sc.add(beam);
  cyl(0.06,0.05,0.12,0xffffff,0.65,0.83,0.25,sc);const vase=cyl(0.05,0.06,0.18,0xbfe3ff,0.45,0.86,0.35,sc);sph(0.06,0xff8fb3,0.45,1.0,0.35,sc,true);sph(0.05,0xffd84d,0.5,1.02,0.32,sc,true);
  // 여자(검토자): 의자에 앉아 노트에 메모
  chair(sc,0.95,0.3,-Math.PI/2+0.55);const F=mkWoman(r,{shirt:0xffffff,pants:0x55506a});seat(F);F.position.set(0.9,0,0.3);F.rotation.y=-2.3+Math.PI;sc.add(F);glasses(F,0x444444);smileMouth(F);talkMouth(F);
  F.rotation.y=-Math.PI/2+0.55;
  const note=box(0.22,0.01,0.3,0xfffbe8,0,0,0);F.userData.arms[0].add(note);note.position.set(0.1,-0.62,0.12);
  // 남자(발표자): 정장, 레이저 포인터
  const M=makePerson(r,{shirt:0x33384a,pants:0x2c3442});sc.add(M);M.position.set(-0.55,0,-0.55);M.rotation.y=Math.PI/2-0.45;smileMouth(M);
  const tie=box(0.08,0.32,0.02,0x5ccf7a,0,0.4,0.17,M.userData.hip);box(0.2,0.12,0.02,0xffffff,0,0.6,0.165,M.userData.hip);
  const ptr=cyl(0.015,0.015,0.16,0x222222,0,-0.7,0.05,M.userData.arms[0],6);const dot=glowSprite('rgba(255,60,60,1)',0.18);sc.add(dot);
  const fq=makeBubbleML(['I will review it and','reply by tomorrow morning.'],{fs:56,size:0.0021});sc.add(fq);
  const mq=bT('…!',{fs:64,size:0.0024});sc.add(mq);
  const cam=new THREE.PerspectiveCamera(44,W/H,0.1,100);
  const c1=chip('7:30 PM · Regular cafe');
  // 다음 날 아침 — DOM 폰 메일
  const ph=el(`<div class="phone" style="top:350px;height:870px"><div class="screen" style="background:#f4f6f8"><div class="sbar"><span>9:00</span><span>▮▮▮ 100%</span></div>
   <div class="head" style="justify-content:space-between">Inbox <span style="font-size:30px;color:#5ccf7a">● 1 new</span></div>
   <div id="ml" style="position:absolute;left:0;right:0;top:162px;bottom:0;padding:24px 34px">
    <div style="background:#fff;border-radius:26px;padding:26px 30px;box-shadow:0 6px 18px rgba(0,0,0,.08)">
     <div style="font-size:28px;color:#888">From: Grace · 9:00 AM</div>
     <div style="font-size:38px;font-weight:900;color:#222;margin:10px 0 18px">[Re] Confession_final_v3 review</div>
     <div style="font-size:34px;color:#333;line-height:1.5">Review results:<br>1. Background: Valid<br>2. Benefits: Agreed<br>3. Roadmap: <b style="color:#e2557a">Year 2 trip: Paris → Hawaii, please revise</b></div>
     <div id="ok" style="margin:26px auto 0;width:600px;text-align:center;border:10px solid #1f9a4a;color:#1f9a4a;font-size:62px;font-weight:900;border-radius:24px;transform:rotate(-8deg)">APPROVED ✔</div>
    </div></div></div></div>`);
  ph.style.opacity=0;const ok=ph.querySelector('#ok');
  const SL=[LS(4,'n5',0.05),LS(4,'n5',0.75),LS(4,'n5',1.4),LS(4,'n5',2.05)];
  const RP=EV(4,'reply'),NI=EV(4,'night'),MA=EV(4,'mail'),OK=EV(4,'ok'),HT=EV(4,'heart');
  let cur=-1;const hearts=[];for(let i=0;i<10;i++){const h=el(`<div class="out" style="position:absolute;font-size:${70+i%3*20}px;color:#ff8fb3;left:${120+i*90}px;top:1100px;opacity:0">♥</div>`);hearts.push(h)}
  return t=>{
    let k=0;SL.forEach((s,i)=>{if(t>=s)k=i});if(k!==cur){scr.userData.redraw(k);cur=k}
    // 남자: 슬라이드마다 포인터 들기
    const ps=SL.findIndex((s,i)=>t>=s&&t<s+0.5);M.userData.arms[0].rotation.x=-1.3+Math.sin(t*3)*0.1;M.userData.arms[0].rotation.z=-0.9;
    M.userData.head.rotation.y=Math.sin(t*1.5)*0.2;dot.visible=t<RP;dot.position.set(-0.75+Math.sin(t*2.2)*0.6,2.45+Math.cos(t*1.7)*0.3,-1.4);
    // 여자: 메모하다가 회신 멘트
    F.userData.arms[1].rotation.x=t<RP?-0.9+Math.sin(t*14)*0.08:-0.7;F.userData.head.rotation.x=t<RP?0.25:0;talk(F,talkK(4,'y1',t));
    fq.position.set(0.25,1.72,0.3);bub(fq,t,RP,NI);mq.position.set(-0.5,2.25,-0.55);bub(mq,t,RP+1.6,NI);
    cam.position.set(0.05,2.3,7.0-t*0.08);cam.lookAt(-0.05,1.45,-0.4);
    // 다음 날
    if(t>=NI){const k2=ease((t-NI)/0.35);ph.style.opacity=k2;ph.style.transform=`translateY(${(1-k2)*300}px)`;bgEl.style.background='linear-gradient(#fff2c9,#ffe2b8)';
      const kk=clamp01((t-MA)/0.3);ph.querySelector('#ml').style.opacity=t<MA?0:1;ph.querySelector('#ml').style.transform=`translateY(${(1-kk)*-40}px)`;
      ok.style.transform=`rotate(-8deg) scale(${t<OK?0:1+2*(1-pop((t-OK)/0.25))})`;ok.style.opacity=t<OK?0:1;
      c1.textContent='Next day · 9:00 AM';chipPop(c1,t,NI);
      hearts.forEach((h,i)=>{const lt=t-HT-i*0.05;h.style.opacity=lt>0?Math.max(0,1-lt/1.2):0;h.style.transform=`translateY(${-lt*380}px)`});
      renderer.clear();caption(4,t);return}
    chipPop(c1,t,0.05);
    caption(4,t);renderer.render(sc,cam);
  };
};
