// ---------- S5: 반전 — 이삿날, 부르지 않아도 다 와서 1시간 만에 끝냄 ----------
function labelBox(par,txtS,col=0xc9a06a){const g=new THREE.Group();const b=box(0.6,0.45,0.5,col,0,0.225,0,g);
  const tp=box(0.6,0.02,0.12,0xd8c8a8,0,0.455,0,g);
  const lab=canvasPlane(0.4,0.2,300,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.strokeStyle='#5ccf7a';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);txt(x,txtS,w/2,h/2+2,h*0.5,'#1f6b35')});
  lab.position.set(0,0.24,0.252);g.add(lab);g.userData.lab=lab;par.add(g);return g}
S[5]=()=>{
  const r=rng(2051);const sc=new THREE.Scene();addLights(sc,{hemi:1.6,dir:1.1,sun:0xfff4e0,dpos:[-4,9,7]});
  bgEl.style.background='linear-gradient(#cfe9ff,#eef7ff)';
  const fl=canvasPlane(10,16,40,(x,w,h)=>{for(let i=0;i<18;i++){x.fillStyle=i%2?'#e0c49c':'#e8cda6';x.fillRect(0,i*h/18,w,h/18+1)}});fl.rotation.x=-Math.PI/2;fl.position.set(0,0,3.5);fl.material=new THREE.MeshLambertMaterial({map:fl.material.map});sc.add(fl);
  wallBox(sc,0xf6f1e8,-4,10,6);box(10,0.14,0.22,0xffffff,0,0.07,-3.88,sc);
  const lw=new THREE.Mesh(new THREE.BoxGeometry(0.2,6,9),lamb(0xefe9df));lw.position.set(-4.4,3,-0.5);sc.add(lw);
  // 창문(햇살)
  const win=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.6),basic(0xbfe3ff));win.position.set(-1.6,2.6,-3.88);sc.add(win);box(2.4,0.1,0.1,0xffffff,-1.6,3.45,-3.85,sc);box(2.4,0.1,0.1,0xffffff,-1.6,1.75,-3.85,sc);box(0.08,1.7,0.1,0xffffff,-1.6,2.6,-3.85,sc);
  // 현관문 (뒷벽 오른쪽) + 복도
  const fr=box(1.2,2.3,0.1,0xffffff,2.2,1.15,-3.92,sc);const hall=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.15),basic(0xd9dde3));hall.position.set(2.2,1.08,-3.95);sc.add(hall);
  const doorP=new THREE.Group();doorP.position.set(1.7,0,-3.85);sc.add(doorP);const dr=box(1.0,2.15,0.08,0x8a6a4a,0.5,1.08,0,doorP);sph(0.05,0xffd84d,0.88,1.05,0.06,doorP,true);
  // 빈 선반 + 화분
  const shelf=new THREE.Group();for(let i=0;i<3;i++)box(1.8,0.05,0.45,0xb98a62,0,0.5+i*0.7,0,shelf);for(const x of[-0.88,0.88])box(0.05,2.0,0.45,0xb98a62,x,1.0,0,shelf);shelf.position.set(-2.3,0,-3.6);sc.add(shelf);
  // 소파(비닐 포장 → 벗김)
  const sofa=new THREE.Group();box(2.6,0.45,0.9,0x6fae8a,0,0.35,0,sofa);box(2.6,0.6,0.25,0x6fae8a,0,0.8,-0.35,sofa);for(const x of[-1.25,1.25])box(0.2,0.55,0.9,0x5f9e7a,x,0.55,0,sofa);
  const wrap=new THREE.Mesh(new THREE.BoxGeometry(2.75,1.2,1.0),new THREE.MeshLambertMaterial({color:0xe8f2ff,transparent:true,opacity:0.75}));wrap.position.y=0.6;sofa.add(wrap);sc.add(sofa);
  const rug=new THREE.Mesh(new THREE.CircleGeometry(1.3,32),lamb(0xf7d4dc));rug.rotation.x=-Math.PI/2;rug.scale.y=0.6;rug.position.set(0,0.01,-1.0);sc.add(rug);rug.visible=false;
  const lamp=new THREE.Group();cyl(0.03,0.03,1.6,0x333333,0,0.8,0,lamp,6);const sh=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.35,16,1,true),lamb(0xfff1c9));sh.position.y=1.7;lamp.add(sh);sc.add(lamp);
  const tvT=new THREE.Group();box(1.6,0.45,0.45,0xffffff,0,0.22,0,tvT);box(1.3,0.75,0.05,0x222222,0,0.85,0,tvT);sc.add(tvT);
  // 상자 12개 (처음엔 가운데 더미)
  const LAB=['Kitchen','Kitchen','Bath','Books','Books','Winter','Summer','Bedroom','Bedroom','Shoes','Tools','FRAGILE'];
  const BX=LAB.map((s,i)=>{const b=labelBox(sc,s,i===11?0xe8b07a:0xc9a06a);b.userData.lab.scale.setScalar(0.001);
    const p0=[-0.2+(i%4)*0.55+(r()-0.5)*0.2,Math.floor(i/4)*0.46,-0.2+(i%3)*0.2-Math.floor(i/4)*0.1];const ry0=(r()-0.5)*0.8;
    const sx=i<6?[-2.9+(i%3)*0.6,0.52+Math.floor(i/3)*0.7,-3.45]:[2.45,(i-6)%3*0.46,-2.3+Math.floor((i-6)/3)*0.65];
    b.userData.p0=p0;b.userData.p1=sx;b.userData.ry0=ry0;return b});
  // 나(집주인) + 친구 10명
  const ME=makePerson(r,{shirt:0xffd84d,pants:0x2c4058});sc.add(ME);smileMouth(ME);ME.position.set(1.2,0,0.9);ME.rotation.y=-0.4;
  const mq=bW('…How will I finish',{fs:56,size:0.0036});sc.add(mq);const mq2=bW('…?!',{fs:64,size:0.004});sc.add(mq2);
  const FR=[];const TOOLS=['Tape','Drill','Labeler','Layout','Gloves','Measure','Vacuum','Cart','Wipes','Snacks'];
  for(let i=0;i<10;i++){const p=mkP(r,i,{shirt:pick(r,[0x5ccf7a,0x6c8ebf,0xe39a6b,0xa58cd0,0xd98c8c,0x7fb7c9,0xe0c070])});smileMouth(p);sc.add(p);p.visible=false;
    const tb=bT('ESTJ',{fs:56,size:0.0034});sc.add(tb);const tl=bW(TOOLS[i],{fs:50,size:0.0032});sc.add(tl);
    const enter=[2.2+(r()-0.5)*0.4,-3.3];const line=[-1.6+i*0.38,-0.2+(i%2)*0.6];
    const spots=[0,1,2,3].map(()=>[(r()-0.5)*4.4,-3+r()*3.6]);
    FR.push({p,tb,tl,i,enter,line,spots,ph:r()*6})}
  // 최종 자리: 소파 4명 + 바닥·옆
  const FIN=[[-0.95,-2.35,1],[-0.32,-2.35,1],[0.32,-2.35,1],[0.95,-2.35,1],[-1.9,-1.6,0],[-1.6,-0.6,0],[1.9,-1.6,0],[1.6,-0.6,0],[-0.6,-0.3,0],[0.6,-0.3,0]];
  const card=el(`<div class="card" style="top:340px;left:250px;right:250px"><div class="ch" style="background:#5ccf7a">Furniture layout <small>v2 · Final</small></div>
   <div style="height:300px;position:relative;background:#fafafa">
    <div style="position:absolute;left:30px;top:30px;width:120px;height:60px;background:#b98a62;border-radius:8px;color:#fff;font-size:26px;font-weight:900;display:flex;align-items:center;justify-content:center">Shelf</div>
    <div style="position:absolute;left:190px;top:40px;width:200px;height:70px;background:#6fae8a;border-radius:12px;color:#fff;font-size:28px;font-weight:900;display:flex;align-items:center;justify-content:center">Sofa</div>
    <div style="position:absolute;left:230px;top:140px;width:120px;height:70px;background:#f7d4dc;border-radius:50%;font-size:24px;font-weight:900;color:#a84a5e;display:flex;align-items:center;justify-content:center">Rug</div>
    <div style="position:absolute;left:200px;top:240px;width:180px;height:40px;background:#333;border-radius:8px;color:#fff;font-size:24px;font-weight:900;display:flex;align-items:center;justify-content:center">TV</div>
    <div style="position:absolute;right:20px;top:24px;font-size:26px;font-weight:900;color:#1f9a4a">Flow ✔ Light ✔</div></div></div>`);card.style.opacity=0;
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const c1=chip('8:50 AM · Moving day');
  const BE=EV(5,'bell'),DO=EV(5,'door'),WK=EV(5,'work'),DN=EV(5,'done'),HT=EV(5,'heart');
  const hearts=sprinkleHearts(sc,8,r,{x:0,z:-2.2,w:3,col:'#ff8fb3',size:0.008});
  return t=>{
    // 문
    const od=ease((t-DO)/0.35);doorP.rotation.y=-od*1.6;
    // 나
    bub(mq,t,0.3,BE);mq.position.set(ME.position.x-0.3,2.2,0.9);bub(mq2,t,DO+0.3,WK);mq2.position.set(ME.position.x,2.2,0.9);
    if(t<WK){ME.userData.head.rotation.x=t<BE?0.2:0;ME.rotation.y=t<BE?-0.4:lookAtY(ME,2.2,-3.6);standPose(ME)}
    const kw=clamp01((t-WK)/(DN-WK));
    // 상자: 더미 → 제자리 (빠르게 하나씩), 라벨 팝
    BX.forEach((b,i)=>{const t0=WK+0.1+i*0.12;const k=ease((t-t0)/0.35);const p0=b.userData.p0,p1=b.userData.p1;
      b.position.set(p0[0]+(p1[0]-p0[0])*k,p0[1]+(p1[1]-p0[1])*k+Math.sin(k*Math.PI)*0.8,p0[2]+(p1[2]-p0[2])*k);b.rotation.y=b.userData.ry0*(1-k)+(i>=6?-Math.PI/2*k:0);
      b.userData.lab.scale.setScalar(Math.max(0.001,pop((t-t0-0.35)/0.25)))});
    // 소파·러그·TV·조명 배치
    const ks=ease((t-WK-0.6)/0.7);sofa.position.set(-1.6*(1-ks),0,0.5*(1-ks)-2.55*ks);sofa.rotation.y=-0.7*(1-ks);wrap.visible=t<WK+0.9;
    rug.visible=t>WK+1.0;rug.scale.setScalar(Math.max(0.01,pop((t-WK-1.0)/0.3)));rug.scale.y*=0.6;
    const kt=ease((t-WK-0.9)/0.6);tvT.visible=false;
    lamp.position.set(-1.7*kt+(-2.4)*(1-kt),0,-2.7*kt+0.6*(1-kt));
    // 친구들
    FR.forEach(q=>{const {p}=q;p.visible=t>DO+0.05;if(!p.visible){q.tb.visible=q.tl.visible=false;return}
      let x,z,y=0,sit=false,walk=false,ry=0;
      if(t<WK){const k=ease((t-DO-0.1-q.i*0.07)/0.8);x=q.enter[0]+(q.line[0]-q.enter[0])*k;z=q.enter[1]+(q.line[1]-q.enter[1])*k;walk=k>0&&k<1;ry=walk?Math.atan2(q.line[0]-q.enter[0],q.line[1]-q.enter[1]):0}
      else if(t<DN){const s=Math.min(3.999,kw*4);const a=Math.floor(s),f=s-a;const A=a===0?q.line:q.spots[a-1],B=q.spots[a];x=A[0]+(B[0]-A[0])*f;z=A[1]+(B[1]-A[1])*f;walk=true;ry=Math.atan2(B[0]-A[0],B[1]-A[1])}
      else{const F=FIN[q.i];const k=ease((t-DN)/0.4);const A=q.spots[3];x=A[0]+(F[0]-A[0])*k;z=A[1]+(F[1]-A[1])*k;sit=k>=1;walk=k<1;ry=k<1?Math.atan2(F[0]-A[0],F[1]-A[1]):0}
      p.position.set(x,0,z);p.rotation.y=ry;
      if(sit){if(FIN[q.i][2]){seat(p);p.userData.hip.position.y=0.55}else{floorSitP(p)}}
      else if(walk){standPose(p);walkPose(p,t*(t>WK&&t<DN?22:11)+q.ph,0.6)}else standPose(p);
      q.tb.position.set(x,2.1,z);q.tl.position.set(x,2.1,z);bub(q.tb,t,DO+0.4+q.i*0.06,DO+1.0);bub(q.tl,t,DO+1.0+q.i*0.06,WK)});
    // 집주인: 마지막엔 소파 가운데? → 소파 앞 바닥 가운데에 앉음
    if(t>=DN){const k=ease((t-DN)/0.4);ME.position.set(1.0+(0-1.0)*k,0,0.9+(-1.15-0.9)*k);ME.rotation.y=0;if(k>=1)floorSitP(ME);else{standPose(ME);walkPose(ME,t*11,0.5)}}
    else if(t>=WK){ME.position.set(1.0+Math.sin(t*3)*0.5,0,0.9);ME.rotation.y=lookAtY(ME,0,-2);standPose(ME);ME.userData.head.rotation.y=Math.sin(t*8)*0.4}
    updHearts(hearts,t,HT,1.6,1.4);
    // 배치도 카드
    const LP=LS(5,'n6',4.3);if(t>LP&&t<DN+0.4){card.style.opacity=1;card.style.transform=`scale(${pop((t-LP)/0.3)*(1-ease((t-DN-0.1)/0.3))})`}else card.style.opacity=0;
    // 칩
    if(t<WK){c1.textContent=t<DO?'8:50 AM · Moving day':'9:00 AM · 10 friends arrived';chipPop(c1,t,t<DO?0.05:DO)}
    else if(t<DN){const m=Math.round(60*kw);c1.textContent=`${m<60?'9':'10'}:${String(m%60).padStart(2,'0')} AM · Moving ${Math.round(kw*100)}%`;c1.style.transform='translateX(-50%) scale(1)';c1.style.opacity=1}
    else{c1.textContent='10:00 AM · Done ✔ 1 hour';chipPop(c1,t,DN)}
    cam.position.set(0,4.4,8.6-t*0.08);cam.lookAt(0,1.35,-1.6);
    caption(5,t);renderer.render(sc,cam);
  };
};
function floorSitP(p){const u=p.userData;u.hip.position.y=0.32;u.legs.forEach((l,i)=>{l.rotation.x=-Math.PI/2;l.rotation.y=(i?-1:1)*0.95;l.scale.setScalar(0.8)});u.arms.forEach(a=>{a.rotation.x=-0.55;a.rotation.z=0})}
