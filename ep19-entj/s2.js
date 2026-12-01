// ---------- S2: 출근길 지하철 — 눈 마주치면 "왜요?" 릴레이 ----------
function phoneIn(p,side=1){const ph=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.27,0.03),lamb(0x22222a));ph.position.set(0,-0.62,0.1);ph.rotation.x=-0.4;p.userData.arms[side].add(ph);
  const s=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.22),basic(0xbfe8ff));s.position.set(0,0,0.017);ph.add(s);return ph}
S[2]=()=>{
  bgEl.style.background='linear-gradient(#1a1d2b,#2a2f45)';
  const r=rng(1921);const sc=new THREE.Scene();addLights(sc,{sky:0xffffff,ground:0x8890a0,hemi:1.7,dir:0.7,dpos:[0,10,4]});
  const L=18,Z0=3;
  box(3.4,0.1,L,0x8f98a8,0,-0.05,Z0-L/2,sc);box(3.4,0.1,L,0xeef1f5,0,3.0,Z0-L/2,sc);
  for(let i=0;i<5;i++){const lt=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.04,3),basic(0xfdfdf2));lt.position.set(0,2.94,Z0-1.5-i*3.6);sc.add(lt)}
  // 벽 + 창문(터널 불빛) + 광고
  const tunnels=[];
  for(const s of[-1,1]){box(0.1,3,L,0xe3e7ee,s*1.7,1.5,Z0-L/2,sc);
    for(let i=0;i<5;i++){const z=Z0-1.6-i*3.6;const w=canvasPlane(2.2,0.9,80,(x,w,h,o=0)=>{x.fillStyle='#1c2030';x.fillRect(0,0,w,h);for(let k=0;k<5;k++){const xx=((k*67+o*900)%(w+120))-60;x.fillStyle='rgba(255,220,150,.75)';x.fillRect(xx,h*0.45,50,6)}
      x.strokeStyle='#9aa3b5';x.lineWidth=10;rr(x,5,5,w-10,h-10,30);x.stroke()});
      w.position.set(s*1.64,1.75,z);w.rotation.y=-s*Math.PI/2;sc.add(w);tunnels.push(w);
      const ad=signBoard(1.6,0.38,(x,w,h)=>{const T=[['결론부터 말하는 영어','#ff6b5a'],['MBA 야간반 모집','#3b6fd8'],['1분 회의 코칭','#2f9a5a'],['연봉 협상 클래스','#e0a020'],['사업계획서 첨삭','#8a5ad8']][(i+(s>0?2:0))%5];
        x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle=T[1];x.fillRect(0,0,h*0.25,h);txt(x,T[0],w*0.55,h/2+2,h*0.42,'#222')});
      ad.position.set(s*1.63,2.62,z);ad.rotation.y=-s*Math.PI/2;sc.add(ad)}}
  // 노선도
  const map=signBoard(1.8,0.28,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#3bb34a';x.fillRect(w*0.05,h*0.45,w*0.9,h*0.12);
    ['강남','역삼','선릉','삼성'].forEach((n,i)=>{const X=w*(0.1+i*0.27);x.fillStyle='#fff';x.strokeStyle='#3bb34a';x.lineWidth=6;x.beginPath();x.arc(X,h*0.51,h*0.16,0,7);x.fill();x.stroke();txt(x,n,X,h*0.2,h*0.26,'#333')})});
  map.position.set(0,2.6,Z0-L+0.3);sc.add(map);box(3.3,2.9,0.1,0xd5dae3,0,1.45,Z0-L+0.1,sc);
  // 좌석·기둥·손잡이
  for(const s of[-1,1]){box(0.55,0.42,L-2,s<0?0x4f6fb8:0x4f6fb8,s*1.38,0.21,Z0-L/2,sc);box(0.12,0.5,L-2,0x3d5aa0,s*1.6,0.62,Z0-L/2,sc);
    box(0.56,0.06,2.0,0xf08aa8,s*1.38,0.44,Z0-L+2,sc)}
  for(let i=0;i<5;i++)for(const s of[-1,1]){cyl(0.03,0.03,3,0xc8ced8,s*0.75,1.5,Z0-0.2-i*3.6,sc,8)}
  for(const s of[-1,1]){cyl(0.025,0.025,L,0xc8ced8,s*0.75,2.35,Z0-L/2,sc,6).rotation.x=Math.PI/2;
    for(let i=0;i<22;i++){const z=Z0-0.5-i*0.7;cyl(0.008,0.008,0.22,0xdddddd,s*0.75,2.22,z,sc,4);const ring=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.014,6,14),lamb(0xffffff));ring.position.set(s*0.75,2.06,z);sc.add(ring)}}
  // 앉은 승객 (양쪽 마주 보기)
  const seated=[];for(const s of[-1,1])for(let i=0;i<9;i++){const z=Z0-3.2-i*1.35-(s>0?0.35:0);const p=mkP(r,i+(s>0?1:0));smileMouth(p);seat(p);p.position.set(s*1.25,-0.08,z);p.rotation.y=s>0?-Math.PI/2:Math.PI/2;sc.add(p);
    const ph=phoneIn(p,1);p.userData.arms[1].rotation.x=-1.25;p.userData.arms[0].rotation.x=-0.7;
    const b=bT('왜요?',{fs:62,size:0.0044});b.position.set(s*1.0,1.9,z);sc.add(b);seated.push({p,b,s,z,i})}
  // 서 있는 두 사람 (손잡이 잡고)
  const P=[-0.62,0.62].map((x,i)=>{const p=mkP(r,i+3,{shirt:i?0xff8a7a:0x6c8ebf});flatMouth(p);p.position.set(x,0,Z0-3.2);p.rotation.y=0;sc.add(p);armUp(p,i?1:0,0.92);p.userData.arms[i?1:0].rotation.z=(i?-1:1)*0.25;
    const b=bT('왜요?',{fs:70,size:0.0036});b.position.set(x*1.1,2.25,Z0-3.2);sc.add(b);
    const c=bW(i?'아 네.':'아 그냥 궁금해서요.',{fs:56,size:0.0028});c.position.set(i?0.8:-0.5,i?2.25:2.6,Z0-3.2);sc.add(c);
    const bag=box(0.32,0.36,0.12,i?0x3a3a40:0x8a5a3c,0,0.1,-0.24,p.userData.hip);return {p,b,c}});
  const cam=new THREE.PerspectiveCamera(60,W/H,0.1,200);
  const c1=chip('AM 8:20 · 출근길 2호선');
  const LOOK=EV(2,'look'),WY=EV(2,'w'),REL=EV(2,'relay'),CALM=EV(2,'calm');
  return t=>{
    tunnels.forEach((w,i)=>w.userData.redraw((t*1.7+i*0.13)%1));
    const sway=Math.sin(t*2.1)*0.02;
    // 두 사람: 슬쩍 보다가 눈 마주침
    const lk=clamp01((t-LOOK+0.6)/0.3);
    P.forEach((q,i)=>{const u=q.p.userData;u.head.rotation.y=(i?-1:1)*0.6*lk;q.p.rotation.y=(i?-1:1)*0.8*lk;q.p.rotation.z=sway;bub(q.b,t,WY,CALM-0.1);bub(q.c,t,CALM+(i?0.55:0),99)});
    // 승객: 정적 → 일제히 쳐다봄 → 서로 눈 마주쳐서 '왜요?' 릴레이 → 다시 폰
    seated.forEach((q,k)=>{const u=q.p.userData;const turn=clamp01((t-WY-0.4-q.i*0.03)/0.2)*(1-clamp01((t-REL[0]+0.1)/0.15));
      const ri=Math.min(REL.length-1,q.i);const face=clamp01((t-REL[ri]+0.15)/0.15)*(1-clamp01((t-CALM-0.4)/0.3));
      u.head.rotation.y=(q.s>0?-1:1)*0.75*turn;u.head.rotation.x=(t<WY+0.4||t>CALM+0.5)?0.35:0;
      bub(q.b,t,REL[ri],CALM+0.2+q.i*0.03)});
    if(t>CALM){c1.textContent='눈 마주침 37번 · 싸움 0번';chipPop(c1,t,CALM)}else chipPop(c1,t,0.05);
    const zoom=t>WY&&t<CALM?ease((t-WY)/0.4)*0.6:0;
    cam.position.set(0+sway,2.4,Z0+3.0-zoom*1.5);cam.lookAt(0,1.95,Z0-8);
    caption(2,t);renderer.render(sc,cam);
  };
};
