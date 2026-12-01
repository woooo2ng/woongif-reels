// ---------- S3: 김치찌개집 — "맛있네요. 근데…" 칭찬 = 피드백, 메뉴판 v47 ----------
function headband(p,col=0xffffff){const t=new THREE.Mesh(new THREE.TorusGeometry(0.258,0.035,10,32),smooth(col));t.rotation.x=Math.PI/2;t.position.y=0.36;p.userData.head.add(t)}
S[3]=()=>{
  bgEl.style.background='linear-gradient(#f7e3c8,#fff3e2)';
  const r=rng(1931);const sc=new THREE.Scene();addLights(sc,{hemi:1.55,dir:1.0,sun:0xfff1dc,dpos:[2,9,7]});
  floorPlane(sc,0xbfa88c);
  wallBox(sc,0xf5e2c4,-3.2,14,6);box(14,1.2,0.22,0x8a5a3c,0,0.6,-3.08,sc);
  // 메뉴판 (버전이 올라감)
  const menu=signBoard(3.4,1.9,(x,w,h,v=1,hi=0)=>{x.fillStyle='#fffdf6';rr(x,0,0,w,h,20);x.fill();x.strokeStyle='#8a5a3c';x.lineWidth=14;rr(x,7,7,w-14,h-14,16);x.stroke();
    txt(x,'메 뉴',w/2,h*0.13,h*0.1,'#8a3a2a');
    const M=[[`김치찌개 v${v}`,'8,000'],['된장찌개','8,000'],['제육볶음','9,000'],['공깃밥','1,000']];
    M.forEach(([a,b],i)=>{const Y=h*(0.32+i*0.165);if(i===0&&hi>0){x.fillStyle=`rgba(255,107,90,${0.25*hi})`;x.fillRect(w*0.05,Y-h*0.07,w*0.9,h*0.14)}
      txt(x,a,w*0.09,Y,h*0.09,i===0?'#c0392b':'#333','left');txt(x,b,w*0.91,Y,h*0.09,'#333','right')})});
  menu.position.set(-0.6,3.0,-2.95);sc.add(menu);
  const plaque=signBoard(0.9,0.55,(x,w,h)=>{x.fillStyle='#2f6a3a';rr(x,0,0,w,h,10);x.fill();txt(x,'착한가게',w/2,h*0.4,h*0.26,'#fff');txt(x,'2027',w/2,h*0.72,h*0.18,'#ffd27a')});plaque.position.set(1.9,3.2,-2.95);sc.add(plaque);
  const cal=signBoard(0.6,0.75,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#e23b4a';x.fillRect(0,0,w,h*0.25);txt(x,'12',w/2,h*0.6,h*0.4,'#333')});cal.position.set(2.0,2.25,-2.95);sc.add(cal);
  // TV
  box(1.0,0.62,0.08,0x22252c,-2.6,3.2,-2.6,sc).rotation.y=0.5;
  // 주방 창구
  box(2.2,0.9,0.1,0x6b4a33,2.6,1.6,-3.0,sc);
  // 테이블 + 버너 + 냄비 + 반찬
  const steams=[];const spoons=[];
  const T=[[-1.05,0.4],[1.05,0.4],[0,-1.4]];
  T.forEach(([x,z],ti)=>{box(1.3,0.06,0.9,0xd9c3a0,x,0.74,z,sc);for(const a of[-0.55,0.55])for(const b of[-0.35,0.35])box(0.06,0.74,0.06,0x5a4636,x+a,0.37,z+b,sc);
    box(0.36,0.08,0.3,0x8a8f99,x,0.81,z,sc);const pot=cyl(0.18,0.15,0.14,0xd9532c,x,0.92,z,sc,18);cyl(0.19,0.19,0.02,0x9aa0a8,x,0.99,z,sc,18);
    const soup=new THREE.Mesh(new THREE.CircleGeometry(0.16,18),basic(0xe8582a));soup.rotation.x=-Math.PI/2;soup.position.set(x,1.0,z);sc.add(soup);
    sph(0.04,0xffffff,x+0.05,1.01,z,sc);sph(0.035,0x3d8b3d,x-0.06,1.01,z+0.04,sc);
    steams.push(steam(sc,5,x,1.05,z,r));
    [[-0.45,0.25,0x6aa84f],[0.45,0.25,0xd9532c],[-0.45,-0.25,0xf2d06b],[0.45,-0.25,0x6aa84f]].forEach(([a,b,c])=>{cyl(0.1,0.08,0.03,0xffffff,x+a,0.79,z+b,sc,12);cyl(0.07,0.07,0.03,c,x+a,0.81,z+b,sc,10)});
    for(const s of[-0.25,0.25])cyl(0.04,0.035,0.11,0xc9ced6,x+s,0.83,z+0.33,sc,10);
  });
  // 손님(테이블 앞뒤로 2명씩)
  const C=[];T.forEach(([x,z],ti)=>{[[x-0.32,z+0.62,Math.PI],[x+0.32,z+0.62,Math.PI]].forEach(([px,pz,ry],k)=>{
    const p=mkP(r,ti*2+k);smileMouth(p);seat(p);p.position.set(px,0,pz);p.rotation.y=ry+Math.PI;sc.add(p);
    const sp=box(0.03,0.2,0.03,0xc9ced6,0,-0.68,0.12,p.userData.arms[1]);
    const b=ti===0&&k===0?bT('맛있네요. 근데…',{fs:58,size:0.0032}):bW('근데…',{fs:58,size:0.0028});b.position.set(ti===0&&k===0?px+0.45:px,ti===0&&k===0?2.55:2.05,pz);sc.add(b);
    C.push({p,b,ti,k,ph:r()*6})})});
  // 손님은 카메라 등지면 얼굴이 안 보임 → 테이블 뒤쪽(카메라 맞은편)에 앉힘
  C.forEach(c=>{c.p.position.z-=1.25;c.p.rotation.y=0;c.b.position.z-=1.25});
  // 사장님
  const boss=makePerson(r,{shirt:0x6c8ebf});smileMouth(boss);headband(boss);boss.position.set(1.05,0,-2.25);sc.add(boss);crossArms(boss);
  box(0.46,0.55,0.04,0xffffff,0,0.25,0.17,boss.userData.hip);
  const memo=new THREE.Group();box(0.2,0.26,0.02,0xfff6a8,0,0,0,memo);memo.position.set(0,-0.62,0.12);memo.visible=false;boss.userData.arms[0].add(memo);
  const bB=bT('ENTJ',{fs:60,size:0.0032});bB.position.set(1.05,2.2,-2.25);sc.add(bB);
  const bB2=bT('메모 완료.',{fs:56,size:0.003});bB2.position.set(0.95,2.25,-2.25);sc.add(bB2);
  const spk=[];for(let i=0;i<5;i++){const s=textSprite('✦',60,'#ffd84d',0.004);sc.add(s);spk.push(s)}
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,200);
  const c1=chip('PM 12:30 · 동네 김치찌개집');
  const card=el(`<div class="card" style="top:340px;opacity:0"><div class="ch">김치찌개 v47 패치노트<small>업데이트 완료</small></div>
    <div class="rw"><b>✔</b>소금 -0.5g<span class="r">손님 의견</span></div><div class="rw"><b>✔</b>두부 +1조각<span class="r">손님 의견</span></div>
    <div class="rw"><b>✔</b>국물 온도 +2℃<span class="r">손님 의견</span></div><div class="rw"><b>✔</b>김치 숙성 +3일<span class="r">손님 의견</span></div></div>`);
  const SV=EV(3,'serve'),TA=EV(3,'taste'),ME=EV(3,'memo'),VS=EV(3,'ver'),N5B=LS(3,'n5b');
  const VERS=[2,3,5,8,12,17,24,31,39,47];
  let lastV=-1;
  return t=>{
    steams.forEach(f=>f(t));
    // 먹기 → 끄덕
    C.forEach((c,i)=>{const u=c.p.userData;const eat=t>SV&&t<TA+1.2;const sp=Math.max(0,Math.sin((t-SV)*5+c.ph));
      u.arms[1].rotation.x=eat?-0.9-sp*1.1:-0.75;u.head.rotation.x=t>TA&&t<TA+1.6?Math.sin((t-TA)*9)*0.15:0;
      bub(c.b,t,TA+(i===0?0:0.35+i*0.07),N5B+0.3)});
    // 사장님: 팔짱 → 메모
    const bu=boss.userData;if(t>ME){memo.visible=true;bu.arms[0].rotation.set(-1.3,0,0.3);bu.arms[1].rotation.set(-1.2+Math.sin(t*14)*0.12,0,-0.4);bu.head.rotation.x=0.25}else crossArms(boss);
    bub(bB,t,0.3,TA);bub(bB2,t,ME+0.5,VS[0]);
    spk.forEach((s,i)=>{const a=t>ME+0.2&&t<VS[0]+0.4;s.visible=a;const k=((t*1.3+i/5)%1);s.position.set(1.05+Math.cos(i*1.3)*0.45,1.85+Math.sin(i*2.1)*0.25,-2.2);s.scale.set(s.userData.base[0]*Math.sin(k*Math.PI),s.userData.base[1]*Math.sin(k*Math.PI),1)});
    // 메뉴판 버전 업
    let vi=-1;VS.forEach((v,i)=>{if(t>=v)vi=i});const hi=vi>=0?clamp01(1-(t-VS[vi])/0.25):0;
    const key=vi*100+Math.round(hi*4);if(key!==lastV){lastV=key;menu.userData.redraw(vi<0?1:VERS[vi],hi)}
    if(t>=VS[0]){c1.textContent=`김치찌개 v${VERS[Math.max(0,vi)]}`;chipPop(c1,t,VS[0])}else if(t>=TA){c1.textContent='칭찬 1줄 · 개선 의견 3줄';chipPop(c1,t,TA)}else chipPop(c1,t,0.05);
    popEl(card,t,VS[VS.length-1]+0.25,'');
    const zm=t>VS[0]?ease((t-VS[0])/1.2):0;
    cam.position.set(0.0,3.9+zm*0.4,6.8-zm*1.0);cam.lookAt(-0.1,1.75+zm*0.9,-1.4);
    caption(3,t);renderer.render(sc,cam);
  };
};
