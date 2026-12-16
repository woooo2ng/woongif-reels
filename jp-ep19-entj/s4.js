// ---------- S4: 공원 벤치 — 썸 3일째 "우리 무슨 사이야?" ----------
function bench(par,x,z,ry=0){const g=new THREE.Group();for(let i=0;i<3;i++)box(1.7,0.05,0.13,0xb5763f,0,0.45,-0.16+i*0.16,g);for(let i=0;i<2;i++)box(1.7,0.12,0.04,0xb5763f,0,0.72+i*0.17,-0.27,g);
  for(const a of[-0.72,0.72]){box(0.06,0.45,0.5,0x3a3f4a,a,0.22,0,g);box(0.06,0.5,0.05,0x3a3f4a,a,0.7,-0.28,g)}g.position.set(x,0,z);g.rotation.y=ry;par.add(g);return g}
S[4]=()=>{
  const r=rng(1941);const sc=new THREE.Scene();
  const hemi=new THREE.HemisphereLight(0xffffff,0x8a8070,1.6);sc.add(hemi);const sun=new THREE.DirectionalLight(0xffffff,1.2);sun.position.set(-4,9,6);sc.add(sun);
  floorPlane(sc,0x9fcf8a,80,80);
  const path=new THREE.Mesh(new THREE.PlaneGeometry(3.2,60),lamb(0xe6d6b8));path.rotation.x=-Math.PI/2;path.position.set(0,0.01,-10);sc.add(path);
  // 연못 + 오리
  const pond=new THREE.Mesh(new THREE.CircleGeometry(2.6,32),lamb(0x8fd3ef));pond.rotation.x=-Math.PI/2;pond.scale.y=0.5;pond.position.set(-5.5,0.02,-6);sc.add(pond);
  const ducks=[0,1,2].map(i=>{const g=new THREE.Group();sph(0.14,0xffffff,0,0.1,0,g,true).scale.set(1.3,0.8,1);sph(0.08,0xffffff,0.13,0.24,0,g,true);box(0.07,0.03,0.05,0xffa33a,0.22,0.23,0,g);g.position.set(-6+i*0.7,0,-6+i*0.2);sc.add(g);return g});
  for(let i=0;i<14;i++){tree(sc,(i%2?1:-1)*(4.6+r()*1.5),-2-i*1.3,0.9+r()*0.5,pick(r,[0x6fae6a,0x7fbf6a,0x5f9e5f,0xf7b7c4]))}
  // 가로등
  for(const z of[-2,-7,-12])for(const x of[-1.9,1.9]){cyl(0.05,0.07,3.2,0x3a3f4a,x,1.6,z,sc,8);sph(0.18,0xfff3c4,x,3.25,z,sc,true)}
  // 벤치들 (뒤로 쭉)
  const pairs=[];
  const BX=[[0,0],[-2.9,-4.5],[2.9,-4.5],[-2.9,-9.5],[2.9,-9.5],[0,-14]];
  BX.forEach(([bx,bz],bi)=>{bench(sc,bx,bz);
    const a=mkWoman(r,{shirt:bi?pick(r,SHIRT):0xff8fb3});const b=makePerson(r,{shirt:bi?pick(r,SHIRT):0x6c8ebf});smileMouth(a);smileMouth(b);
    [a,b].forEach(p=>{seat(p);p.userData.hip.position.y=0.48;sc.add(p)});
    const hs=sprinkleHearts(sc,4,r,{x:bx,z:bz,w:0.8,col:'#ff6b8a',size:bi?0.011:0.007});
    const q1=bT('우리 무슨 사이야?',{fs:58,size:bi?0.005:0.0034});q1.position.set(bx-0.5,2.1,bz);sc.add(q1);
    const q2=bW('사귀자.',{fs:62,size:bi?0.005:0.0034});q2.position.set(bx+0.55,2.05,bz);sc.add(q2);
    pairs.push({a,b,bx,bz,hs,q1,q2,bi})});
  // 커피컵·이어폰
  const cupA=cyl(0.05,0.04,0.12,0xffffff,0,0,0);const cupB=cupA.clone();
  pairs[0].a.userData.arms[0].add(cupA);cupA.position.set(0,-0.66,0.08);pairs[0].b.userData.arms[1].add(cupB);cupB.position.set(0,-0.66,0.08);
  const wire=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.008,4,24,Math.PI),lamb(0xffffff));wire.position.set(0,1.75,0.05);sc.add(wire);
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  const c1=chip('썸 1일째');
  const D=EV(4,'days'),TU=EV(4,'turn'),YES=EV(4,'yes'),HT=EV(4,'heart');
  const SKY=['linear-gradient(#9fd4ff,#d9f0ff 60%,#f4fbff)','linear-gradient(#7fc4ff,#cfeaff 60%,#f0f8ff)','linear-gradient(#f59a7a,#ffc9a0 55%,#ffe9c9)'];
  return t=>{
    const day=t<D[1]?0:t<D[2]?1:2;bgEl.style.background=SKY[day];
    sun.color.set(day===2?0xffc49a:0xffffff);hemi.intensity=day===2?1.4:1.6;
    c1.textContent=t>HT+0.3?'썸 기간 평균 3일 · 애매한 사이 0명':`썸 ${day+1}일째`;chipPop(c1,t,t>HT+0.3?HT+0.3:D[day]-0.05);
    // 사이 간격: 1일 1.0 → 2일 0.7 → 3일 0.5 → 고백 후 0.3
    const gap=t>YES+0.3?0.32:[0.95,0.7,0.5][day];
    pairs.forEach((q,i)=>{const g=i===0?gap:(t>YES?0.32:0.5);q.a.position.set(q.bx-g,0,q.bz);q.b.position.set(q.bx+g,0,q.bz);
      const tn=i===0?clamp01((t-TU)/0.25):clamp01((t-YES)/0.3);q.a.rotation.y=tn*0.55;q.a.userData.head.rotation.y=tn*0.5;q.b.rotation.y=i===0&&t>YES?-0.9:0;
      if(i===0&&tn===0){q.a.userData.head.rotation.y=day===1?0.25:0;q.b.userData.head.rotation.y=day===1?-0.25:0}
      bub(q.q1,t,i===0?LS(4,'e3'):YES+0.1+q.bi*0.06,YES+0.15+(i?0.8:0));bub(q.q2,t,i===0?YES-0.25:YES+0.5+q.bi*0.06);
      updHearts(q.hs,t,HT+(i?0.15:0),1.6,1.4)});
    cupA.visible=cupB.visible=day===0;wire.visible=day===1;wire.position.x=0;
    ducks.forEach((d,i)=>{d.position.x=-6+i*0.7+Math.sin(t*0.4+i)*0.3});
    const pb=ease((t-HT+0.2)/0.9);
    cam.position.set(0,2.0+pb*4.5,6.4+pb*4.0);cam.lookAt(0,1.05-pb*0.2,-pb*6);
    caption(4,t);renderer.render(sc,cam);
  };
};
