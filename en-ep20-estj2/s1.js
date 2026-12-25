// ---------- S1: 조기축구 — 22명 전원 감독, 공은 센터서클에 혼자 ----------
function soccerBall(){const c=canvasTex(256,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#222';
  for(let i=0;i<8;i++)for(let j=0;j<3;j++){const cx=(i+0.5*(j%2))*w/8,cy=(j+0.5)*h/3;x.beginPath();for(let k=0;k<5;k++){const a=k/5*Math.PI*2;x.lineTo(cx+Math.cos(a)*11,cy+Math.sin(a)*11)}x.fill()}});
  return new THREE.Mesh(new THREE.SphereGeometry(0.13,24,16),new THREE.MeshLambertMaterial({map:c}))}
function goal(par,z,flip){const g=new THREE.Group();const W2=3.6;for(const x of[-W2/2,W2/2])cyl(0.06,0.06,2.2,0xffffff,x,1.1,0,g,8);
  const bar=cyl(0.06,0.06,W2,0xffffff,0,2.2,0,g,8);bar.rotation.z=Math.PI/2;
  const net=new THREE.Mesh(new THREE.PlaneGeometry(W2,2.2,8,6),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:0.5}));net.position.set(0,1.1,-1.0);net.rotation.x=0.4;g.add(net);
  g.position.set(0,0,z);if(flip)g.rotation.y=Math.PI;par.add(g);return g}
S[1]=()=>{
  const r=rng(2011);const sc=new THREE.Scene();
  const hemi=new THREE.HemisphereLight(0xffffff,0x9a8a70,1.55);sc.add(hemi);const sun=new THREE.DirectionalLight(0xfff3dc,1.2);sun.position.set(-6,10,6);sc.add(sun);
  // 흙 운동장 + 하얀 선
  const fld=canvasPlane(26,34,30,(x,w,h)=>{x.fillStyle='#d8b98a';x.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){x.fillStyle=i%2?'rgba(150,110,60,.12)':'rgba(255,240,210,.18)';x.fillRect((i*137)%w,(i*271)%h,6,4)}
    x.strokeStyle='rgba(255,255,255,.92)';x.lineWidth=10;const u=w/26;
    x.strokeRect(1*u,1*u,w-2*u,h-2*u);x.beginPath();x.moveTo(1*u,h/2);x.lineTo(w-u,h/2);x.stroke();x.beginPath();x.arc(w/2,h/2,3.2*u,0,Math.PI*2);x.stroke();
    x.strokeRect(w/2-6*u,1*u,12*u,5*u);x.strokeRect(w/2-6*u,h-6*u,12*u,5*u);x.fillStyle='#fff';x.beginPath();x.arc(w/2,h/2,0.25*u,0,Math.PI*2);x.fill()});
  fld.rotation.x=-Math.PI/2;fld.material=new THREE.MeshLambertMaterial({map:fld.material.map});sc.add(fld);
  floorPlane(sc,0x9fcf8a,120,120).position.y=-0.02;
  goal(sc,-16);goal(sc,16,true);
  // 학교 건물·펜스·나무
  const school=makeBuilding(r,18,7,5,{wall:'#efe3cf',win:'#6d8db0',lit:0});school.position.set(0,school.position.y,-26);sc.add(school);
  const clockT=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.arc(64,64,60,0,Math.PI*2);x.fill();x.strokeStyle='#333';x.lineWidth=8;x.stroke();x.beginPath();x.moveTo(64,64);x.lineTo(64,22);x.moveTo(64,64);x.lineTo(96,64);x.stroke()});
  const ck=new THREE.Mesh(new THREE.CircleGeometry(0.9,24),new THREE.MeshBasicMaterial({map:clockT}));ck.position.set(0,6.2,-23.45);sc.add(ck);
  for(let x=-14;x<=14;x+=2)cyl(0.04,0.04,2.4,0x6f7f6a,x,1.2,-19,sc,4);const fence=new THREE.Mesh(new THREE.PlaneGeometry(28,2.4,28,6),new THREE.MeshBasicMaterial({color:0x5f7f5a,wireframe:true,transparent:true,opacity:0.45}));fence.position.set(0,1.2,-19);sc.add(fence);
  for(let i=0;i<10;i++){tree(sc,-15+(i%2)*0.6,-16+i*3.4,1.2+r()*0.5);tree(sc,15-(i%2)*0.6,-16+i*3.4,1.2+r()*0.5)}
  // 벤치 위 물병·가방
  box(3,0.4,0.6,0x4f6d8f,-13.5,0.4,2,sc);for(let i=0;i<4;i++)cyl(0.08,0.08,0.3,0x8fd3ff,-14.6+i*0.6,0.75,2,sc,8);
  const ball=soccerBall();ball.position.set(0,0.13,0);sc.add(ball);
  const ring=new THREE.Mesh(new THREE.RingGeometry(0.35,0.45,32),new THREE.MeshBasicMaterial({color:0xffe14d,transparent:true,opacity:0.8}));ring.rotation.x=-Math.PI/2;ring.position.y=0.03;sc.add(ring);
  // 22명: 파랑 조끼 vs 주황 조끼
  const POS=[[0,1.6],[-2.6,2.4],[2.6,2.4],[-5,4.2],[-1.8,5.2],[1.8,5.2],[5,4.2],[-3.4,8],[0,8.6],[3.4,8],[0,13.4]];
  const SH=['You, left!','Line up!','Press!','Drop back!','Keep spacing!','Pass it!','Stay there!','Grab it!'];
  const P=[];
  for(const side of[1,-1])POS.forEach(([x,z],i)=>{const p=mkP(r,i+(side>0?0:1),{shirt:side>0?0xff9a3c:0x4f8fdf,pants:0xf2f2f2});
    bib(p,side>0?'#e8742a':'#2f6fc0',i+1);flatMouth(p);talkMouth(p);
    p.position.set(x*side*(side>0?1:-1)*(side>0?1:1),0,z*side);p.position.x=side>0?x:-x;p.rotation.y=side>0?Math.PI:0;sc.add(p);
    P.push({p,side,i,ph:r()*6,tgt:null})});
  // 가리키는 대상: 같은 팀 아무나
  P.forEach((q,k)=>{const mates=P.filter(o=>o.side===q.side&&o!==q);q.tgt=mates[(k*5+3)%mates.length]});
  const SB=[0,4,13,16,18,1,20,5].map((k,j)=>{const b=bW(SH[j],{fs:60,size:0.0058});sc.add(b);return {b,k,j}});
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,300);
  const c1=chip('');c1.style.opacity=0;
  const KI=EV(1,'kick'),SHT=EV(1,'shout'),WD=EV(1,'wide'),CL=EV(1,'clock'),EN=EV(1,'end');
  const VO={0:'j_left',1:'k_line',2:'c_press'};
  return t=>{
    const day=clamp01((t-CL)/(EN-CL));
    bgEl.style.background=day<0.5?'linear-gradient(#ffd7a8,#ffeccc 45%,#eaf6ff)':'linear-gradient(#8fcaff,#cfeaff 55%,#f2f9ff)';
    sun.position.set(-6+day*12,10,6);
    P.forEach((q,k)=>{const {p}=q;const on=t>KI+0.2+(k%7)*0.05;
      // 몸은 대상 쪽, 팔로 가리키며 까딱
      const ty=lookAtY(p,q.tgt.p.position.x,q.tgt.p.position.z);const base=q.side>0?Math.PI:0;
      p.rotation.y=on?ty:base;
      if(on){pointPose(p,1,1);p.userData.arms[1].rotation.x=-1.45+Math.sin(t*9+q.ph)*0.18;crossArms(p);pointPose(p,1,1);p.userData.arms[1].rotation.x=-1.45+Math.sin(t*9+q.ph)*0.18;
        p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*4+q.ph))*0.03}
      else{crossArms(p)}
      talk(p,on?0.3+0.6*Math.abs(Math.sin(t*11+q.ph)):0)});
    // 대사 음성에 맞춘 입(앞쪽 세 명)
    [0,4,13].forEach((k,j)=>{const kk=talkK(1,VO[j],t);if(kk>0)talk(P[k].p,kk)});
    SB.forEach(s=>{const q=P[s.k];s.b.position.set(q.p.position.x,2.2+(s.j%2)*0.35,q.p.position.z);
      const t0=s.j<3?(t<WD+1.1?LS(1,VO[s.j]):WD+1.15):WD+1.15+s.j*0.08;bub(s.b,t,t0,s.j<3&&t<WD+1.1?WD-0.15:null);s.b.scale.multiplyScalar(1.1+ease((t-WD)/1.1)*0.45)});
    // 공: 그대로, 링만 숨 쉼
    ring.scale.setScalar(1+Math.sin(t*4)*0.12);ring.material.opacity=t>WD?0.85:0;
    // 칩
    if(t<CL){c1.textContent='Sunday 7:00 AM · Weekend soccer';chipPop(c1,t,0.05)}
    else if(t<EN){const m=Math.round(90*ease(day));c1.textContent=`${m<45?'1st half':'2nd half'} ${m} min · Shots: 0`;c1.style.transform='translateX(-50%) scale(1)';c1.style.opacity=1}
    else{c1.textContent='Match 90 min · Shots: 0';chipPop(c1,t,EN)}
    // 카메라: 공 뒤 낮은 시점 → 위로 솟아 전체
    const kc=ease((t-WD)/1.1);
    const A=[12.5,3.4,0.4],B=[0,14,15];const LA=[0,2.2,0],LB=[0,0,-1.5];
    cam.position.set(A[0]+(B[0]-A[0])*kc,A[1]+(B[1]-A[1])*kc,A[2]+(B[2]-A[2])*kc);cam.lookAt(LA[0]+(LB[0]-LA[0])*kc,LA[1]+(LB[1]-LA[1])*kc,LA[2]+(LB[2]-LA[2])*kc);cam.fov=46+kc*6;cam.updateProjectionMatrix();
    caption(1,t);renderer.render(sc,cam);
  };
};
