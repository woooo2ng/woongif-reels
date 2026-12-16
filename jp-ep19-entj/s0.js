// ---------- S0: 타이틀 — 주말 카페, 전 테이블 "그래서 결론이 뭐야?" ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#ffd9cc,#fff0e6 60%,#fff8f2)';
  const r=rng(1901);const sc=new THREE.Scene();addLights(sc,{hemi:1.55,dir:1.1,sun:0xfff0dc,dpos:[2,10,8]});
  // 나무 바닥
  const fl=canvasPlane(14,14,40,(x,w,h)=>{for(let i=0;i<28;i++){x.fillStyle=i%2?'#c99a6e':'#d4a77a';x.fillRect(0,i*h/28,w,h/28+1);x.fillStyle='rgba(90,60,30,.15)';x.fillRect(((i*137)%w),i*h/28,4,h/28)}});
  fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-1);fl.material=new THREE.MeshLambertMaterial({map:fl.material.map});sc.add(fl);
  // 뒷벽 + 징두리 + 메뉴판
  const wall=wallBox(sc,0xf6e6d2,-4.6,14,7);box(14,1.0,0.22,0x9b6b4a,0,0.5,-4.48,sc);
  const menu=signBoard(3.0,1.7,(x,w,h)=>{x.fillStyle='#2f3a34';rr(x,0,0,w,h,26);x.fill();x.strokeStyle='#c99a6e';x.lineWidth=14;rr(x,7,7,w-14,h-14,22);x.stroke();
    txt(x,'ENTJ COFFEE',w/2,h*0.17,h*0.12,'#ffd27a');
    [['아메리카노','4,500'],['결론 라떼','5,000'],['요점만 에이드','5,500'],['한 줄 요약 케이크','6,000']].forEach(([a,b],i)=>{txt(x,a,w*0.1,h*(0.36+i*0.15),h*0.085,'#fff','left');txt(x,b,w*0.9,h*(0.36+i*0.15),h*0.085,'#ffd27a','right')})});
  menu.position.set(-0.9,3.0,-4.35);sc.add(menu);
  // 카운터 + 커피머신 + 케이크 진열장
  box(3.2,1.05,0.7,0x8a5a3c,-3.4,0.52,-3.7,sc);box(3.3,0.06,0.78,0xe9dccb,-3.4,1.08,-3.7,sc);
  const em=box(0.6,0.5,0.4,0xb8c0c8,-2.6,1.36,-3.75,sc);box(0.5,0.08,0.3,0x333840,-2.6,1.12,-3.55,sc);
  const show=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.45,0.5),new THREE.MeshLambertMaterial({color:0xddf2ff,transparent:true,opacity:0.55}));show.position.set(-3.7,1.34,-3.7);sc.add(show);
  for(let i=0;i<3;i++){const ck=cyl(0.1,0.1,0.12,[0xfff1d6,0xf7b7c4,0x7a4b3a][i],-3.95+i*0.25,1.2,-3.65,sc,6)}
  // 선반 + 화분 + 머그
  box(1.6,0.06,0.3,0x8a5a3c,1.6,2.6,-4.4,sc);for(let i=0;i<4;i++)cyl(0.07,0.06,0.16,[0xff8a7a,0xffffff,0x7ac7b0,0xffd27a][i],1.0+i*0.38,2.72,-4.4,sc);
  box(1.6,0.06,0.3,0x8a5a3c,1.6,1.9,-4.4,sc);for(const x of[1.1,2.1]){cyl(0.14,0.1,0.22,0xe3c9a6,x,2.04,-4.4,sc);const lf=new THREE.Mesh(new THREE.IcosahedronGeometry(0.22,0),lamb(0x6fae6a));lf.position.set(x,2.32,-4.4);sc.add(lf)}
  // 큰 화분 + 문
  cyl(0.28,0.22,0.5,0xd8b48a,-3.3,0.25,-1.2,sc);const bigLeaf=new THREE.Mesh(new THREE.IcosahedronGeometry(0.6,0),lamb(0x5f9e5f));bigLeaf.position.set(-3.3,1.0,-1.2);sc.add(bigLeaf);
  const door=new THREE.Group();box(1.2,2.4,0.08,0x7a4e33,0,1.2,0,door);const glass=new THREE.Mesh(new THREE.PlaneGeometry(0.8,1.3),new THREE.MeshLambertMaterial({color:0xcfeaff}));glass.position.set(0,1.5,0.05);door.add(glass);
  const bell=sph(0.07,0xffcf4d,0.45,2.25,0.1,door);door.position.set(2.7,0,-4.45);sc.add(door);
  const open=signBoard(0.8,0.3,(x,w,h)=>{x.fillStyle='#fff';rr(x,0,0,w,h,12);x.fill();txt(x,'OPEN',w/2,h/2+2,h*0.6,'#e5533f')});open.position.set(2.7,1.95,-4.38);sc.add(open);
  // 펜던트 조명
  const lamps=[];for(const [x,z] of [[-1.3,-2.3],[1.3,-2.3],[-1.3,0.2],[1.3,0.2]]){cyl(0.01,0.01,1.6,0x333333,x,5.8,z,sc,4);const sh=new THREE.Mesh(new THREE.ConeGeometry(0.28,0.3,16,1,true),lamb(0xe5533f));sh.position.set(x,4.9,z);sc.add(sh);
    const g=glowSprite('rgba(255,226,170,1)',1.1);g.position.set(x,4.7,z);sc.add(g);lamps.push(g)}
  // 테이블·의자·사람
  const TABLES=[[-1.25,1.3],[1.25,1.3],[-1.25,-0.9],[1.25,-0.9],[-1.25,-3.0],[1.25,-3.0]];
  const seats=[];
  TABLES.forEach(([x,z],ti)=>{roundTable(sc,x,z,0xf1e4cf,0x5a4636,0.42);
    // 컵·케이크·소품
    cyl(0.07,0.06,0.13,0xffffff,x-0.16,0.83,z+0.05,sc);cyl(0.11,0.11,0.015,0xffffff,x-0.16,0.77,z+0.05,sc,16);
    cyl(0.07,0.06,0.13,ti%2?0xff8a7a:0xffffff,x+0.16,0.83,z-0.05,sc);
    if(ti===1)laptop(sc).position.set(x+0.05,0.78,z+0.18);
    if(ti===2){const cake=cyl(0.09,0.09,0.09,0xf7b7c4,x,0.82,z+0.2,sc,6);sph(0.03,0xe23b4a,x,0.89,z+0.2,sc)}
    if(ti===4)box(0.22,0.02,0.3,0x5ccf7a,x,0.775,z+0.15,sc);
    const ry=0.38;
    chair(sc,x-0.62,z,Math.PI/2);chair(sc,x+0.62,z,-Math.PI/2);
    seats.push({x:x-0.55,z,ry:Math.PI/2-ry,role:'talk',ti},{x:x+0.55,z,ry:-Math.PI/2+ry,role:'lis',ti});
  });
  function seatPerson(i,shirtSet){const p=mkP(r,i+shirtSet,{});smileMouth(p);sc.add(p);seat(p);return p}
  const A=seats.map((s,i)=>{const p=seatPerson(i,0);p.position.set(s.x,0,s.z);p.rotation.y=s.ry;
    const b=bT('ENTJ',{fs:62,size:0.0032});sc.add(b);
    const q=s.role==='talk'?bW('어제 팀장님이…',{fs:52,size:0.0033}):bT('그래서 결론이 뭐야?',{fs:52,size:0.0033});sc.add(q);
    const e=s.role==='talk'?bW('…퇴사 고민 중.',{fs:52,size:0.0033,bg:'#eef0f4'}):null;if(e)sc.add(e);
    if(s.ti<2){[b,q,e].forEach(m=>{if(m)m.userData.hide=true})}
    const off=(s.x<0?(s.role==='talk'?0.45:0.1):(s.role==='lis'?-0.45:-0.1));[b,q,e].forEach((m,j)=>{if(m)m.position.set(s.x+off,j===0?2.05:(s.role==='talk'?1.95:2.1),s.z)});
    return {p,b,q,e,s,ph:r()*6,d:((i*7)%12)*0.035}});
  const B=seats.map((s,i)=>{const p=mkP(r,i+1,{});smileMouth(p);sc.add(p);p.visible=false;return {p,s,d:(i%12)*0.07}});
  const DOOR=[2.7,-4.1];
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  ui.innerHTML=`<div class="tag">#019</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">ENTJ라면?</div>`;
  const tag=ui.querySelector('.tag'),t1=ui.querySelector('.title1'),t2=ui.querySelector('.title2');
  const TALK=EV(0,'talk'),CH=EV(0,'ch'),END=EV(0,'end'),LV=EV(0,'leave'),N2=LS(0,'n2');
  const c1=chip('');c1.style.opacity=0;
  return t=>{
    const tOut=1-ease((t-TALK+0.3)/0.35);
    tag.style.transform=`translateX(-50%) scale(${pop(t/0.3)*tOut})`;
    t1.style.transform=`scale(${pop((t-0.1)/0.35)})`;t1.style.opacity=clamp01((t-0.1)/0.1)*tOut;
    t2.style.transform=`scale(${pop((t-0.3)/0.4)})`;t2.style.opacity=clamp01((t-0.3)/0.1)*tOut;
    A.forEach((a,i)=>{const {p,s}=a;
      if(s.ti<2){[a.b,a.q,a.e].forEach(m=>{if(m)m.visible=false})}
      bub(a.b,t,0.35+a.d,TALK-0.2);
      if(s.role==='talk'){bub(a.q,t,TALK+a.d*0.5,CH);if(a.e)bub(a.e,t,END+a.d*0.4,LV)}
      else bub(a.q,t,CH+a.d*0.25,END);
      if(s.ti<2)[a.b,a.q,a.e].forEach(m=>{if(m)m.visible=false});
      // 말하는 쪽 손짓, 결론 듣는 순간 굳음
      const u=p.userData;
      if(t<LV){seat(p);
        if(s.role==='talk'){const talking=t>TALK&&t<CH;u.arms[1].rotation.x=talking?-1.1+Math.sin(t*9+a.ph)*0.35:-0.7;u.head.rotation.x=t>=CH&&t<END?-0.15:0;
          u.head.rotation.z=t>=CH&&t<END?Math.sin((t-CH)*30)*0.04*Math.max(0,1-(t-CH)*2):0}
        else{u.head.rotation.x=t>CH-0.2&&t<CH+0.6?-0.12:0;u.arms[1].rotation.x=t<TALK?-0.7-Math.max(0,Math.sin(t*1.3+a.ph))*0.5:-0.7}
        p.position.set(s.x,0,s.z);p.rotation.y=s.ry;p.scale.setScalar(1);p.visible=true}
      else{// 우르르 퇴장
        const k=clamp01((t-LV-a.d*0.6)/1.3);standPose(p);walkPose(p,t*12+a.ph,0.6);
        const tx=DOOR[0],tz=DOOR[1];p.position.set(s.x+(tx-s.x)*ease(k),0,s.z+(tz-s.z)*ease(k));p.rotation.y=Math.atan2(tx-s.x,tz-s.z);
        p.scale.setScalar(1-clamp01((k-0.75)/0.25));p.visible=k<1}
    });
    B.forEach((b,i)=>{const t0=LV+1.0+b.d;const k=clamp01((t-t0)/1.2);b.p.visible=t>t0;if(!b.p.visible)return;const {p,s}=b;
      if(k<1){standPose(p);walkPose(p,t*12+i,0.6);p.position.set(DOOR[0]+(s.x-DOOR[0])*ease(k),0,DOOR[1]+(s.z-DOOR[1])*ease(k));p.rotation.y=Math.atan2(s.x-DOOR[0],s.z-DOOR[1]);p.scale.setScalar(clamp01(k/0.2))}
      else{seat(p);p.position.set(s.x,0,s.z);p.rotation.y=s.ry;p.scale.setScalar(1)}});
    // 문 열림(종 흔들)
    const dop=(t>LV&&t<LV+3.2)?Math.abs(Math.sin((t-LV)*3)):0;door.rotation.y=-dop*0.9;bell.position.x=0.45+Math.sin(t*25)*0.03*dop;
    // 칩
    if(t>=N2){const rot=Math.round(100+800*ease((t-LV)/2.6));c1.textContent=`평균 수다 시간 4초 · 회전율 ${t<LV?100:rot}%`;chipPop(c1,t,N2)}
    lamps.forEach((g,i)=>g.material.opacity=0.8+Math.sin(t*2+i)*0.05);
    cam.position.set(0,6.9,8.6-t*0.06);cam.lookAt(0,1.5,-1.2);
    caption(0,t);renderer.render(sc,cam);
  };
};
