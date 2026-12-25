// ---------- S3: 중국집 단체석 — 메뉴 3초 결정, 종업원보다 주문서가 먼저 ----------
function lantern(par,x,y,z){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(0.28,16,12),lamb(0xe23b3b));b.scale.y=0.85;g.add(b);
  cyl(0.12,0.12,0.06,0xf2c14e,0,0.25,0,g,12);cyl(0.12,0.12,0.06,0xf2c14e,0,-0.25,0,g,12);cyl(0.01,0.01,0.6,0x333333,0,0.55,0,g,4);
  for(let i=0;i<5;i++)cyl(0.008,0.008,0.22,0xf2c14e,(i-2)*0.04,-0.4,0,g,4);const gl=glowSprite('rgba(255,190,140,1)',1.0);g.add(gl);g.position.set(x,y,z);par.add(g);return g}
S[3]=()=>{
  bgEl.style.background='linear-gradient(#f6dcc8,#fbe9dc)';
  const r=rng(2031);const sc=new THREE.Scene();addLights(sc,{hemi:1.45,dir:1.0,sun:0xfff0dc,dpos:[2,9,7]});
  const fl=canvasPlane(14,12,30,(x,w,h)=>{x.fillStyle='#d9cbb5';x.fillRect(0,0,w,h);x.strokeStyle='rgba(120,90,60,.18)';x.lineWidth=3;for(let i=0;i<=14;i++){x.beginPath();x.moveTo(i*w/14,0);x.lineTo(i*w/14,h);x.stroke();x.beginPath();x.moveTo(0,i*h/12);x.lineTo(w,i*h/12);x.stroke()}});
  fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-1);fl.material=new THREE.MeshLambertMaterial({map:fl.material.map});sc.add(fl);
  wallBox(sc,0xf0e2cc,-3.4,14,6);box(14,1.1,0.25,0xa23a2e,0,0.55,-3.25,sc);
  // 메뉴판
  const menu=signBoard(3.4,1.8,(x,w,h)=>{x.fillStyle='#a23a2e';rr(x,0,0,w,h,20);x.fill();x.strokeStyle='#f2c14e';x.lineWidth=10;rr(x,8,8,w-16,h-16,16);x.stroke();
    txt(x,'MENU',w/2,h*0.15,h*0.12,'#f2c14e');[['Noodles','$7'],['Soup','$9'],['Rice','$8'],['Pork','$18']].forEach(([a,b],i)=>{txt(x,a,w*0.12,h*(0.36+i*0.16),h*0.1,'#fff','left');txt(x,b,w*0.88,h*(0.36+i*0.16),h*0.1,'#ffe9a8','right')})});
  menu.position.set(-1.0,2.6,-3.25);sc.add(menu);
  // 주방 문 + 천 가림막
  box(1.4,2.4,0.1,0x5a3a2a,1.9,1.2,-3.3,sc);const nr=signBoard(1.3,0.8,(x,w,h)=>{x.fillStyle='#2f4f8f';x.fillRect(0,0,w,h);x.fillStyle='rgba(0,0,0,.15)';x.fillRect(w/2-2,0,4,h);txt(x,'KITCHEN',w/2,h*0.45,h*0.2,'#fff')});nr.position.set(1.9,2.0,-3.22);sc.add(nr);
  // 홍등
  for(const [x,z] of[[-2.2,-1.5],[0,-1.8],[2.2,-1.5]])lantern(sc,x,3.6,z);
  // 원탁 + 회전판
  cyl(1.35,1.35,0.06,0xf4ece0,0,0.76,-0.3,sc,40);cyl(0.12,0.2,0.74,0x5a3a2a,0,0.37,-0.3,sc,12);const lazy=cyl(0.62,0.62,0.04,0xe9dccb,0,0.81,-0.3,sc,32);
  const dishes=[];for(let i=0;i<4;i++){const a=i/4*Math.PI*2;const d=cyl(0.15,0.12,0.03,0xffffff,Math.cos(a)*0.38,0.85,-0.3+Math.sin(a)*0.38,sc,16);dishes.push(d)}
  const dan=cyl(0.1,0.08,0.04,0xffffff,0,0.86,-0.3,sc,14);for(let i=0;i<3;i++){const y=box(0.06,0.01,0.03,0xf2dc5a,(i-1)*0.06,0.89,-0.3,sc)}
  // 10명 둘러앉음
  const ORD=['Large noodles','Soup','Noodles','Fried rice','Mild soup','Noodles','Pork','Noodles','Soup rice','Dumplings'];
  const ppl=[];for(let i=0;i<10;i++){const a=Math.PI/2+i/10*Math.PI*2;const x=Math.cos(a)*1.6,z=-0.3+Math.sin(a)*1.6;
    chair(sc,x,z,lookAtY({position:{x,z}},0,-0.3));
    const p=mkP(r,i,{shirt:pick(r,SHIRT)});smileMouth(p);talkMouth(p);seat(p);p.position.set(x*0.98,0,z+(z-(-0.3))*-0.02);p.rotation.y=lookAtY(p,0,-0.3);sc.add(p);
    // 메뉴판(책자)
    const bk=box(0.34,0.02,0.26,0xa23a2e,0,0,0);p.userData.arms[0].add(bk);bk.position.set(0.18,-0.62,0.12);
    const b=bW(ORD[i],{fs:56,size:0.0036});b.position.set(x*0.72,2.0+(i%3)*0.42,z);sc.add(b);
    const tb=bT('ESTJ',{fs:56,size:0.0034});tb.position.set(x,1.95,z);sc.add(tb);
    ppl.push({p,b,tb,i,bk})}
  // 메모 건네는 사람 = 오른쪽 앞(종업원 쪽)
  const giver=ppl[6];const memo=box(0.2,0.01,0.26,0xfffbe8,0,0,0);giver.p.userData.arms[1].add(memo);memo.position.set(0,-0.64,0.1);memo.visible=false;
  // 종업원: 흰 셔츠·앞치마·수첩·펜
  const Wt=makePerson(r,{shirt:0xffffff,pants:0x2b2b30});apron(Wt,0x2b2b30);capHat(Wt,0xffffff);talkMouth(Wt);sc.add(Wt);
  const pad=box(0.16,0.22,0.02,0xfffbe8,0,0,0);Wt.userData.arms[0].add(pad);pad.position.set(0,-0.64,0.1);
  const penM=cyl(0.012,0.012,0.18,0x2f6fc0,0,0,0,null,6);Wt.userData.arms[1].add(penM);penM.position.set(0,-0.7,0.08);
  const wq=bW('…Ready to or…',{fs:56,size:0.0034});sc.add(wq);const wq2=bW('…!',{fs:64,size:0.0036});sc.add(wq2);const sw=sweatOn(Wt);
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const c1=chip('12:30 PM · Table 7');
  const card=el(`<div class="card" style="top:330px;left:50px;right:410px;transform-origin:50% 0"><div class="ch" style="background:#a23a2e">ORDER <small>Table 7 · 10 people</small></div>
   ${[['Noodles','4','1 large'],['Soup','2','1 milder'],['Soup rice','1',''],['Fried rice','1',''],['Pork (L)','1','sauce on'],['Dumplings','1',''],['Pickles','','extra ✔']].map(([a,n,m])=>`<div class="rw" style="height:74px;font-size:38px"><b style="color:#a23a2e">${n}</b>${a}<span class="r" style="color:#a23a2e">${m}</span></div>`).join('')}</div>`);
  card.style.opacity=0;
  const SI=EV(3,'sit'),DE=EV(3,'decide'),DK=EV(3,'dk'),WA=EV(3,'waiter'),ME=EV(3,'memo'),CH=EV(3,'chip');
  const door=[1.9,-3.1],stop=[1.5,-2.45];
  return t=>{
    ppl.forEach(q=>{bub(q.tb,t,0.15+q.i*0.03,DE-0.05);bub(q.b,t,DK[q.i],WA+0.3);
      // 메뉴판 보다가 결정 순간 탁 덮고 고개 듦
      q.p.userData.head.rotation.x=t<DE?0.3:0;q.bk.scale.z=t<DE?1:0.5;
      talk(q.p,t>DK[q.i]&&t<DK[q.i]+0.5?0.8:0)});
    lazy.rotation.y=t*0.2;
    // 종업원 입장
    const kw=clamp01((t-WA)/0.95);Wt.visible=t>WA-0.05;
    Wt.position.set(door[0]+(stop[0]-door[0])*ease(kw),0,door[1]+(stop[1]-door[1])*ease(kw));Wt.rotation.y=kw<1?Math.atan2(stop[0]-door[0],stop[1]-door[1]):lookAtY(Wt,giver.p.position.x,giver.p.position.z);
    if(kw<1){walkPose(Wt,t*10,0.5);Wt.userData.arms[0].rotation.x=-1.0}else{standPose(Wt);Wt.userData.arms[0].rotation.x=-1.1;Wt.userData.arms[1].rotation.x=t<ME?-1.2:-0.2}
    wq.position.set(Wt.position.x-0.55,2.25,Wt.position.z);bub(wq,t,WA+0.95,ME);wq2.position.set(Wt.position.x,2.3,Wt.position.z);bub(wq2,t,ME+0.35);sweatUpd(sw,t,ME+0.4);
    // 메모 건넴
    memo.visible=t>ME-0.5;if(t>ME-0.5){giver.p.userData.arms[1].rotation.x=-1.4;giver.p.rotation.y=lookAtY(giver.p,Wt.position.x,Wt.position.z)}
    if(t>ME+0.1){card.style.opacity=clamp01((t-ME-0.1)/0.1);card.style.transform=`scale(${pop((t-ME-0.1)/0.3)})`;
      [...card.querySelectorAll('.rw')].forEach((rw,i)=>{const k=clamp01((t-ME-0.2-i*0.06)/0.12);rw.style.opacity=k;rw.style.transform=`translateX(${(1-k)*30}px)`})}
    if(t>=CH){c1.textContent='Whatever: 0 · Order in 3 sec';chipPop(c1,t,CH)}else chipPop(c1,t,0.05);
    const kc=ease((t-WA)/1.4);
    cam.position.set(0.2*kc,7.0-kc*0.5,7.8-kc*0.5);cam.lookAt(0.3*kc,0.9,-1.0);
    caption(3,t);renderer.render(sc,cam);
  };
};
