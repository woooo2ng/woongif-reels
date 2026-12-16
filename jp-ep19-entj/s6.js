// ---------- S6: 휴양지 해변 — 10분 만에 노트북 전염 → 해변 공유오피스 ----------
function palm(sc,x,z,s=1){const g=new THREE.Group();let px=0,py=0;for(let i=0;i<6;i++){const seg=cyl(0.11-i*0.01,0.13-i*0.01,0.6,0x9a7a52,px,py+0.3,0,g,7);seg.rotation.z=-0.06*i;px+=0.04*i;py+=0.58}
  for(let i=0;i<7;i++){const lf=new THREE.Mesh(new THREE.ConeGeometry(0.22,1.5,4),lamb(i%2?0x4f9e5a:0x5fb36a));lf.position.set(px,py+0.1,0);lf.rotation.set(Math.cos(i/7*Math.PI*2)*1.5,0,Math.sin(i/7*Math.PI*2)*1.5);lf.scale.z=0.25;g.add(lf)}
  sph(0.12,0x7a5a2a,px+0.1,py-0.05,0.05,g);g.position.set(x,0,z);g.scale.setScalar(s);sc.add(g);return g}
function parasol(sc,x,z,c1,c2){const g=new THREE.Group();cyl(0.025,0.025,2.2,0xffffff,0,1.1,0,g,6);for(let i=0;i<8;i++){const s=new THREE.Mesh(new THREE.ConeGeometry(1.0,0.4,8,1,true,i/8*Math.PI*2,Math.PI*2/8),new THREE.MeshLambertMaterial({color:i%2?c1:c2,flatShading:true,side:THREE.DoubleSide}));s.position.y=2.2;g.add(s)}
  g.position.set(x,0,z);sc.add(g);return g}
function lounger(sc,x,z){const g=new THREE.Group();box(0.6,0.06,1.6,0xffffff,0,0.38,0.1,g);const bk=box(0.6,0.06,0.7,0xffffff,0,0.6,-0.85,g);bk.rotation.x=0.6;for(const a of[-0.25,0.25])for(const b of[-0.5,0.7])box(0.04,0.36,0.04,0xdddddd,a,0.18,b,g);g.position.set(x,0,z);sc.add(g);return g}
function sunglasses(p){const h=p.userData.head;const g=new THREE.Group();for(const s of[-1,1])box(0.11,0.07,0.02,0x1a1a1a,s*0.09,0.25,0.25,g);box(0.08,0.015,0.02,0x1a1a1a,0,0.27,0.25,g);h.add(g);return g}
S[6]=()=>{
  bgEl.style.background='linear-gradient(#5fc4ff,#a8e2ff 50%,#e8f8ff)';
  const r=rng(1961);const sc=new THREE.Scene();addLights(sc,{hemi:1.7,dir:1.3,sun:0xfff4dc,dpos:[4,10,6]});
  floorPlane(sc,0xf2dca0,80,80);
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(80,40),lamb(0x3ec6d8));sea.rotation.x=-Math.PI/2;sea.position.set(0,0.02,-30);sc.add(sea);
  const foam=new THREE.Mesh(new THREE.PlaneGeometry(80,0.5),basic(0xffffff));foam.rotation.x=-Math.PI/2;foam.position.set(0,0.03,-10.2);sc.add(foam);
  for(const [x,z,s] of [[-3.4,-1,1.1],[3.6,-2.5,1.2],[-4.2,-7,1.3],[4.4,-8,1.0],[-2.0,-11,1.2],[2.5,-12,1.1]])palm(sc,x,z,s);
  // 비치 바 오두막 + 간판
  const hut=new THREE.Group();box(2.4,1.1,1.0,0xc89b5a,0,0.55,0,hut);box(2.6,0.1,1.2,0xe8c97a,0,1.12,0,hut);for(const a of[-1.1,1.1])box(0.1,1.4,0.1,0x8a6a3a,a,1.8,0.4,hut);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(1.9,0.9,4),lamb(0xd9b46a));roof.rotation.y=Math.PI/4;roof.position.y=2.9;roof.scale.z=0.65;hut.add(roof);
  const bar=signBoard(2.2,0.55,(x,w,h,on=false)=>{x.fillStyle=on?'#ff6b5a':'#2b8fbf';rr(x,0,0,w,h,16);x.fill();txt(x,on?'공유오피스 · 해변점':'BEACH BAR',w/2,h/2+3,h*0.5,'#fff')});bar.position.set(0,2.35,0.62);hut.add(bar);
  const wifi=signBoard(1.1,0.5,(x,w,h)=>{x.fillStyle='#fff';rr(x,0,0,w,h,12);x.fill();txt(x,'Wi-Fi ▲▲▲',w/2,h/2+2,h*0.4,'#2b8fbf')});wifi.position.set(1.6,1.6,0.55);hut.add(wifi);
  hut.position.set(0.6,0,-7.5);sc.add(hut);
  // 파라솔 + 선베드 + 사람 (앞 3명 + 뒤로 여러 줄)
  const CL=[[0xff6b5a,0xffffff],[0x3ec6d8,0xffffff],[0xffd84d,0xff8a3a],[0x8a5ad8,0xffffff]];
  const ppl=[];const SP=[[-1.25,-1.9],[0.1,0.6],[1.35,-1.9],[-2.3,-4.2],[0.0,-4.3],[2.3,-4.2],[-3.1,-6.5],[-1.0,-6.6],[1.0,-6.5],[3.1,-6.6]];
  SP.forEach(([x,z],i)=>{parasol(sc,x+0.2,z-0.55,...CL[i%4]);lounger(sc,x,z).rotation.y=Math.PI/2;
    const p=mkP(r,i,{shirt:pick(r,[0xff8a7a,0x6c8ebf,0xffd27a,0x8cc9a0,0xc7a3c9])});smileMouth(p);const sg=sunglasses(p);sc.add(p);
    const lap=laptop(p.userData.hip,[0x9fd4ff,0xbfe8ff,0xd8f5ff][i%3]);lap.position.set(0,0.12,0.62);lap.visible=false;lap.scale.setScalar(1.6);sph(0.04,0xff6b5a,0,0.15,-0.012,lap.userData.lid);lap.rotation.y=0;
    const glow=glowSprite('rgba(170,220,255,1)',0.28);glow.material.opacity=0.7;glow.visible=false;sc.add(glow);
    const drink=new THREE.Group();cyl(0.06,0.04,0.16,0xffe4a8,0,0,0,drink,8);const um=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.05,8),lamb(0xff6b5a));um.position.set(0.03,0.14,0);drink.add(um);drink.position.set(x+1.05,0.48,z+0.1);sc.add(drink);
    box(0.25,0.4,0.25,0xffffff,x+1.05,0.2,z+0.1,sc);
    ppl.push({p,lap,glow,x,z,i,sg})});
  const BUB=['메일 3통만…','회의 잠깐만','엑셀 하나만…'].map((s,i)=>{const b=bW(s,{fs:54,size:0.003});b.position.set(SP[i][0]+0.1+(i===0?0.25:i===2?-0.25:0),2.0,SP[i][1]);sc.add(b);return b});
  const bE=[0,1,2].map(i=>{const b=bT('ENTJ',{fs:58,size:0.003});b.position.set(SP[i][0]+0.5,1.25,SP[i][1]);sc.add(b);return b});
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,300);
  const c1=chip('휴가 1일차 · AM 10:00');
  const OP=EV(6,'open'),SPd=EV(6,'spread'),WD=EV(6,'wide'),SG=EV(6,'sign');
  let barOn=false;
  return t=>{
    foam.position.z=-10.2+Math.sin(t*1.2)*0.25;
    ppl.forEach((q,k)=>{const {p,lap,glow}=q;
      const at=k===1?OP:SPd+(k===0?0:k===2?0.25:0.45+((k*5)%9)*0.13);
      const up=clamp01((t-at)/0.3);
      // 누워 있다 → 앉아서 노트북
      if(up<0.5){standPose(p);p.position.set(q.x+0.85,0.45,q.z);p.rotation.set(0,0,1.35);p.userData.arms.forEach((a,i)=>{a.rotation.x=0;a.rotation.z=(i?-1:1)*2.7})}// 팔베개하고 누움
      else{seat(p);p.userData.hip.position.y=0.5;p.position.set(q.x+0.1,0,q.z);p.rotation.set(0,0,0)}
      lap.visible=up>0.6;lap.userData.lid.rotation.x=-1.85*clamp01((t-at-0.2)/0.25)+0;glow.visible=up>0.8;glow.position.set(q.x+0.1,1.05,q.z+0.4);
      if(up>0.6){p.userData.arms.forEach((a,i)=>{a.rotation.x=-1.25+Math.sin(t*22+i*2+k)*0.06;a.rotation.z=0});p.userData.head.rotation.x=0.3}
      q.sg.visible=up<0.5});
    bE.forEach((b,i)=>bub(b,t,0.25+i*0.1,OP-0.4));
    BUB.forEach((b,i)=>bub(b,t,[SPd,OP+0.15,SPd+0.3][i],WD+0.4));
    if(t>=SG&&!barOn){barOn=true;bar.userData.redraw(true)}
    if(t>WD){c1.textContent='휴가 2일차 · 해변 와이파이 접속 3,000명';chipPop(c1,t,WD+0.2)}else if(t>OP){c1.textContent='휴가 1일차 · 휴식 10분째';chipPop(c1,t,OP)}else chipPop(c1,t,0.05);
    const w=ease((t-WD)/1.3);
    cam.position.set(0,2.6+w*4.4,5.6+w*3.6);cam.lookAt(0,0.7-w*0.1,-1.2-w*4.0);
    caption(6,t);renderer.render(sc,cam);
  };
};
