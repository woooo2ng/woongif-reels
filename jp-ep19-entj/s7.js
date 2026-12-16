// ---------- S7: 반전 — "그래서 결론이…" 멈추고 밤새 들어 줌 → 아침 '다시 시작 키트' ----------
S[7]=()=>{
  const r=rng(1971);
  // ---- A: 밤, ENTJ 방 ----
  const A=new THREE.Scene();const hA=new THREE.HemisphereLight(0xc8ccff,0x40384a,1.1);A.add(hA);const lamp=new THREE.PointLight(0xffd9a0,6,8,1.6);lamp.position.set(0.9,2.0,-0.6);A.add(lamp);
  const dA=new THREE.DirectionalLight(0xb8c0ff,0.5);dA.position.set(-3,6,5);A.add(dA);
  floorPlane(A,0x8a7a92);wallBox(A,0x6f6a8f,-1.8,14,6);
  const win=canvasPlane(1.6,1.3,100,(x,w,h,k=0)=>{const g=x.createLinearGradient(0,0,0,h);
    const top=k<0.5?'#141a3c':`rgb(${Math.round(20+k*200)},${Math.round(26+k*120)},${Math.round(60+k*60)})`;const bot=k<0.5?'#2d3770':`rgb(${Math.round(60+k*195)},${Math.round(55+k*150)},${Math.round(110+k*40)})`;
    g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,w,h);
    const mx=w*(0.25+k*0.6),my=h*(0.25+k*0.5);x.fillStyle=k<0.6?'#fff6d0':'#ffd27a';x.beginPath();x.arc(mx,my,h*0.1,0,7);x.fill();
    for(let i=0;i<14;i++){x.fillStyle=`rgba(255,255,255,${0.8*(1-k)})`;x.fillRect((i*97)%w,(i*53)%(h*0.6),4,4)}
    x.strokeStyle='#4a4560';x.lineWidth=14;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()});
  win.position.set(-0.7,2.35,-1.68);A.add(win);
  const clock=canvasPlane(0.6,0.6,160,(x,w,h,hr=11,mn=0)=>{x.fillStyle='#fff';x.beginPath();x.arc(w/2,h/2,w*0.47,0,7);x.fill();x.strokeStyle='#333';x.lineWidth=8;x.stroke();
    const a=(hr%12+mn/60)/12*Math.PI*2,b=mn/60*Math.PI*2;x.lineWidth=10;x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+Math.sin(a)*w*0.22,h/2-Math.cos(a)*h*0.22);x.stroke();
    x.lineWidth=6;x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+Math.sin(b)*w*0.35,h/2-Math.cos(b)*h*0.35);x.stroke()});
  clock.position.set(1.45,2.55,-1.68);A.add(clock);
  // 책상·모니터·스탠드·책
  box(1.8,0.06,0.8,0x8a5a3c,0.6,0.78,-1.2,A);for(const a of[-0.8,0.8])box(0.06,0.78,0.7,0x6b4a33,0.6+a,0.39,-1.2,A);
  box(0.9,0.55,0.05,0x22252c,0.75,1.2,-1.45,A);box(0.1,0.25,0.1,0x22252c,0.75,0.93,-1.45,A);
  const mon=canvasPlane(0.82,0.47,240,(x,w,h,n=0)=>{x.fillStyle='#f4f6fa';x.fillRect(0,0,w,h);x.fillStyle='#3b6fd8';x.fillRect(0,0,w,h*0.13);txt(x,'채용 공고 검색',w*0.3,h*0.065,h*0.08,'#fff');
    for(let i=0;i<5;i++){const on=i<n;x.fillStyle=on?'#fff':'#e9edf3';rr(x,w*0.05,h*(0.18+i*0.16),w*0.9,h*0.13,8);x.fill();if(on){txt(x,`추천 회사 ${i+1}`,w*0.1,h*(0.245+i*0.16),h*0.075,'#333','left');txt(x,'✔',w*0.88,h*(0.245+i*0.16),h*0.09,'#e5533f')}}});
  mon.position.set(0.75,1.2,-1.42);A.add(mon);
  cyl(0.08,0.1,0.04,0x333333,1.3,0.83,-1.35,A);const arm=cyl(0.015,0.015,0.5,0x333333,1.3,1.08,-1.35,A,6);const shade=new THREE.Mesh(new THREE.ConeGeometry(0.13,0.15,12,1,true),lamb(0xffd27a));shade.position.set(1.25,1.33,-1.3);A.add(shade);
  for(let i=0;i<4;i++)box(0.07,0.32,0.24,[0xff6b5a,0x3b6fd8,0x2f9a5a,0xe0a020][i],0.05+i*0.08,0.97,-1.4,A);
  const trophy=cyl(0.06,0.04,0.18,0xffcf4d,-0.15,0.9,-1.3,A,10);
  // 침대 끝
  box(1.4,0.45,1.9,0xd9d4f0,-2.0,0.22,-0.4,A);box(1.4,0.12,0.4,0xffffff,-2.0,0.5,-1.2,A);
  // ENTJ (의자에 앉아 통화)
  box(0.55,0.07,0.55,0x3a3f4a,0.45,0.48,-0.35,A);cyl(0.04,0.04,0.45,0x3a3f4a,0.45,0.23,-0.35,A,6);box(0.55,0.6,0.07,0x3a3f4a,0.3,0.85,-0.62,A).rotation.y=0.45;
  const me=makePerson(r,{shirt:0xff6b5a});smileMouth(me);seat(me);me.position.set(0.45,0,-0.35);me.rotation.y=0.45;A.add(me);
  const ph=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.25,0.13),lamb(0x22222a));ph.position.set(0,-0.6,0.05);me.userData.arms[1].add(ph);
  const note=new THREE.Group();box(0.22,0.02,0.3,0xfff6a8,0,0,0,note);box(0.22,0.025,0.03,0xff6b5a,0,0.003,-0.14,note);A.add(note);
  const q1=bT('그래서 결론이…',{fs:58,size:0.0032});q1.position.set(0.4,2.05,-0.3);A.add(q1);
  const q2=bW('…',{fs:70,size:0.0034});q2.position.set(0.45,2.05,-0.3);A.add(q2);
  const q3=bW('응. 응. 계속 말해.',{fs:52,size:0.0028});q3.position.set(0.4,2.05,-0.3);A.add(q3);
  const call=bW('(전화) 나 요즘 너무 힘들어…',{fs:52,size:0.0028,bg:'#e8f0ff'});call.position.set(0.3,2.4,-0.3);A.add(call);
  const camA=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  // ---- B: 아침, 친구 집 현관 ----
  const B=new THREE.Scene();addLights(B,{sky:0xfff2dc,ground:0x8a8070,hemi:1.55,dir:1.2,sun:0xffd9a8,dpos:[-4,8,6]});
  floorPlane(B,0xbfb6c9);wallBox(B,0xe9e0f0,-1.0,14,6);
  const door=new THREE.Group();box(1.1,2.3,0.08,0x5a6a8a,0.55,1.15,0,door);sph(0.05,0xffcf4d,0.95,1.1,0.06,door);door.position.set(0.2,0,-0.84);B.add(door);
  box(1.3,2.45,0.06,0x3a3f4a,0.75,1.22,-0.88,B);
  const num=signBoard(0.36,0.2,(x,w,h)=>{x.fillStyle='#fff';rr(x,0,0,w,h,6);x.fill();txt(x,'1204',w/2,h/2+2,h*0.6,'#333')});num.position.set(0.75,2.2,-0.79);B.add(num);
  box(0.12,0.2,0.04,0xdddddd,1.6,1.3,-0.86,B);
  const mat=new THREE.Mesh(new THREE.PlaneGeometry(1.0,0.5),lamb(0x9a7a52));mat.rotation.x=-Math.PI/2;mat.position.set(0.75,0.01,-0.4);B.add(mat);
  const plant=cyl(0.18,0.14,0.4,0xd8b48a,-1.2,0.2,-0.6,B);const pl=new THREE.Mesh(new THREE.IcosahedronGeometry(0.4,0),lamb(0x5f9e5f));pl.position.set(-1.2,0.75,-0.6);B.add(pl);
  const sunG=glowSprite('rgba(255,214,150,1)',4);sunG.position.set(-2.5,3,-0.8);B.add(sunG);
  const fr=mkWoman(r,{shirt:0xc7a3c9});smileMouth(fr);fr.position.set(0.75,0,-0.55);fr.rotation.y=-0.9;fr.visible=false;B.add(fr);
  const tears=[0,1].map(i=>{const d=sweatDrop();d.material=new THREE.MeshBasicMaterial({color:0x7fc8ff});d.position.set((i?1:-1)*0.1,0.2,0.24);fr.userData.head.add(d);return d});
  const me2=makePerson(r,{shirt:0xff6b5a});smileMouth(me2);me2.position.set(-0.55,0,0.1);me2.rotation.y=0.85;B.add(me2);
  // 바인더 + 포스트잇
  const kit=new THREE.Group();box(0.34,0.44,0.08,0xff6b5a,0,0,0,kit);box(0.36,0.06,0.09,0xffffff,0,0.12,0,kit);for(let i=0;i<4;i++)box(0.05,0.06,0.005,[0xffd84d,0x7dffa6,0x9fd4ff,0xff8fb3][i],0.19,0.12-i*0.08,0.0,kit);
  kit.position.set(0,-0.6,0.18);me2.userData.arms[0].add(kit);
  const bF=bW('…고마워',{fs:56,size:0.003});bF.position.set(0.85,2.15,-0.55);B.add(bF);
  const bM=bT('그래서 결론은, 넌 잘될 거야.',{fs:54,size:0.0027});bM.position.set(-0.05,2.4,0.1);B.add(bM);
  const hs=sprinkleHearts(B,5,r,{x:0.2,z:-0.2,w:1.4,col:'#ff8fa8',size:0.005});
  const camB=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const card=el(`<div class="card" style="top:330px;opacity:0"><div class="ch">다시 시작 키트<small>밤새 준비함</small></div>
    <div class="rw"><b>✔</b>추천 회사 5곳<span class="r">조사 완료</span></div><div class="rw"><b>✔</b>이력서 첨삭<span class="r">빨간펜 47개</span></div>
    <div class="rw"><b>✔</b>면접 예상 질문 30개<span class="r">답변 포함</span></div><div class="rw"><b>✔</b>응원 포스트잇 1장<span class="r">"넌 잘될 거야"</span></div></div>`);
  const c1=chip('PM 11:00 · 친구한테 온 전화');
  const E4=LS(7,'e4'),ST=EV(7,'stop'),NI=EV(7,'night'),BE=EV(7,'bell'),KI=EV(7,'kit'),E5=LS(7,'e5'),WA=EV(7,'warm');
  let lastK=-1,lastC=-1,lastM=-1;
  return t=>{
    flash(t,BE-0.15,0.35);
    if(t<BE-0.05){
      bgEl.style.background='#141a3c';
      const u=me.userData;u.arms[1].rotation.set(-2.7,0,-0.75);u.head.rotation.z=0.15;
      // 메모장: 집어 들었다가 → 내려놓음
      const grab=t>E4-0.3&&t<ST+0.2;if(grab){me.userData.arms[0].rotation.set(-1.2,0,0.2);note.position.set(0.15,1.2,0.05);note.rotation.set(-1.0,0.45,0)}else{me.userData.arms[0].rotation.set(-0.9,0,0);note.position.set(0.2,0.82,-1.0);note.rotation.set(0,0.3,0)}
      if(t>ST+0.6)u.head.rotation.x=Math.sin(t*2.6)*0.1+0.05;
      bub(call,t,0.3,LE(7,'f2',0.3));bub(q1,t,E4,ST+0.15);bub(q2,t,ST+0.2,NI-0.1);bub(q3,t,NI+0.3,BE-0.4);
      // 밤 → 새벽 시간 경과
      const k=clamp01((t-NI)/(BE-NI-0.6));const kk=Math.round(k*30);if(kk!==lastK){lastK=kk;win.userData.redraw(k)}
      const mins=Math.round(k*360);const cc=Math.round(mins/5);if(cc!==lastC){lastC=cc;clock.userData.redraw(23+Math.floor(mins/60),mins%60)}
      const nm=Math.min(5,Math.floor(k*6));if(nm!==lastM){lastM=nm;mon.userData.redraw(nm)}
      hA.intensity=1.1+k*0.6;dA.color.setRGB(0.72+k*0.28,0.75+k*0.1,1-k*0.3);
      if(t>NI){c1.textContent=k<0.5?`통화 ${1+Math.floor(k*6)}시간째`:'AM 5:00 · 추천 회사 찾는 중';chipPop(c1,t,NI)}else chipPop(c1,t,0.05);
      camA.position.set(0.1+t*0.02,2.3,3.9-t*0.04);camA.lookAt(0.35,1.45,-0.8);
      caption(7,t);renderer.render(A,camA);
    }else{
      bgEl.style.background='linear-gradient(#ffe3b8,#fff3e0)';
      const op=clamp01((t-BE-0.6)/0.5);door.rotation.y=op*1.3;fr.visible=op>0.3;
      me2.userData.arms[0].rotation.set(-1.25,0,0.15);me2.userData.arms[1].rotation.set(-1.15,0,-0.3);
      // 결론 한마디: 쑥스럽게 뒷머리 긁기
      if(t>E5){armUp(me2,1,0.75);me2.userData.arms[1].rotation.z=-0.9+Math.sin(t*10)*0.15;me2.userData.head.rotation.y=-0.35}
      tears.forEach((d,i)=>{d.visible=t>KI+0.6;d.position.y=0.2-((t*0.8+i*0.5)%1)*0.18});
      bub(bF,t,KI+1.4,E5);bub(bM,t,E5+0.05);updHearts(hs,t,WA-0.2,1.9,1.0);
      popEl(card,t,BE+0.9,'',E5-0.1);
      c1.textContent='밤새 찾아본 회사 5곳 · 잔 시간 0시간';chipPop(c1,t,BE+0.2);
      const z=ease((t-E5)/2.5);
      camB.position.set(0.1,2.0,5.6-z*0.5);camB.lookAt(0.1,1.3,-0.4);
      caption(7,t);renderer.render(B,camB);
    }
  };
};
