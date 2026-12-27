const GUL='(230,230,255)';
function morning(scene,k=1){scene.add(new THREE.HemisphereLight(0xfff6ea,0xa08878,1.7*k));const d=new THREE.DirectionalLight(0xfff0d8,1.3*k);d.position.set(4,10,7);scene.add(d)}
function nightL(scene,k=1){scene.add(new THREE.HemisphereLight(0xc8c0ee,0x7a5a50,1.25*k));const d=new THREE.DirectionalLight(0xffe4c8,1.15*k);d.position.set(2,7,9);scene.add(d)}
function flashCut(el,t,ts,a=0.6){el.style.background=`rgba(255,255,255,${a*clamp01(1-(t-ts)/0.14)*(t>=ts?1:0)})`}

// ===== 0. 밤의 대전 — 비장한 선포 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(4101);const scene=new THREE.Scene();nightL(scene,1.05);hall(scene);
  const ts=[[-2.7,2.3,-3.6,1],[2.7,2.3,-3.6,1],[-3.1,2.3,1.0,1],[3.1,2.3,1.0,1],[-3.1,2.3,5.2,0],[3.1,2.3,5.2,0]].map(a=>torch(scene,a[0],a[1],a[2],!!a[3]));
  const K=person(r,{kind:'king',skin:0xf3cfae});scene.add(K);
  const off=[];for(let row=0;row<8;row++)for(let i=0;i<6;i++){const x=(i-2.5)*0.92+(i<3?-0.35:0.35),z=-1.7+row*1.3;const p=person(r,{kind:'off'});p.position.set(x,0,z);p.rotation.y=Math.PI;scene.add(p);off.push({p,z,d:r()*0.12})}
  const C=cam(50);const T=titleUI();const tEnd=endOf(si,'n1',0.12);const ch=chip('Motivation 100%',230);vis(ch,false);const fl=div('flash');
  return t=>{
    setSky('#1a1420','#3a2228');ts.forEach(q=>flick(q,t));
    T.forEach((el,k)=>{const t0=0.02+k*0.1;el.style.opacity=t<tEnd?clamp01((t-t0)/0.08):clamp01(1-(t-tEnd)/0.18);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${pop((t-t0)/0.32)})`});
    // 임금: 0.3초에 벌떡 → 앞으로 걸어 나와 → 팔 뻗어 선포
    standPose(K);setFace(K,false);brow(K,1);eyeSet(K,1);const up=ease((t-0.2)/0.3),wk=clamp01((t-0.7)/1.7);
    K.position.set(0,0.72,-5.15+1.0*ease(wk));K.userData.hip.position.y=0.62+0.18*up;K.userData.legs.forEach(l=>l.rotation.x=-1.2*(1-up));
    if(wk>0&&wk<1){const s=Math.sin(t*8);K.userData.hip.position.y=0.8+Math.abs(s)*0.04;K.userData.arms[0].rotation.x=s*0.3;K.userData.arms[1].rotation.x=-s*0.3}
    const a=pop((t-E.rise)/0.35)*(1-ease((t-at(si,'cr',0.6))/0.5));if(t>=E.rise){K.userData.arms[1].rotation.x=-2.55*a;K.userData.arms[1].rotation.z=0.35*a;K.userData.arms[0].rotation.z=-0.75*a;K.userData.arms[0].rotation.x=0.2*a;K.userData.head.rotation.x=-0.12*a}
    mouth(K,si,['k1'],t);
    off.forEach(q=>{const b=ease((t-E.bow-q.d)/0.28);kneel(q.p,b);if(t>=at(si,'n2',-0.2)){}});
    // 카메라
    const k1=at(si,'k1',-0.15),cr=at(si,'cr',-0.1),n2=at(si,'n2',-0.15);
    if(t<k1){const k=ease(t/k1);setCam(C,lerp3([0,2.7,6.4],[0,2.35,1.6],k),lerp3([0,2.9,-5],[0,2.55,-5],k),50)}
    else if(t<cr){const k=ease((t-k1)/3.4),sh=t<k1+0.45?Math.sin(t*80)*0.03*(1-(t-k1)/0.45):0;setCam(C,lerp3([0.5+sh,2.0,-1.35],[0.35,2.1,-1.75],k),[0,2.42,-4.1],50)}
    else if(t<n2){const k=ease((t-cr)/2.4);setCam(C,lerp3([1.0,4.0,-6.3],[0.85,4.5,-6.5],k),[0,0.7,2.0],62);}
    else{const k=ease((t-n2)/3);setCam(C,lerp3([0,4.6,8.2],[0,5.2,9.6],k),[0,1.9,-3.5],50)}
    if(t>=cr&&t<n2){T.forEach(()=>{})}
    flashCut(fl,t,cr,0.35);
    vis(ch,t>=E.chip);if(t>=E.chip)chipPop(ch,t,E.chip);
    caption(si,t);renderer.render(scene,C)};
};

// ===== 1. 새벽 5시 — 과거의 나 =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(4202);
  // A: 새벽 지붕 위 닭
  const A=new THREE.Scene();A.add(new THREE.HemisphereLight(0xc8ccff,0x6a6a90,1.5));{const d=new THREE.DirectionalLight(0xffc8a0,1.2);d.position.set(5,3,4);A.add(d)}
  roof(A,0,0,-1,9,4.5);roof(A,-7,-2.5,-9,10,5);roof(A,7,-3,-12,12,5);tower(A,-2.3,-4,-13,1.5,8);tower(A,2.6,-4,-17,1.7,9.5);tower(A,5.2,-4,-11,1.1,6.4);
  const ck=new THREE.Group();{const w=smooth(0xfff4e0);const b=ball(0.42,0.36,0.3,0xfff4e0);b.position.y=0.5;ck.add(b);const n=ball(0.2,0.32,0.18,0xfff4e0);n.position.set(0.3,0.85,0);ck.add(n);const hd=new THREE.Group();const h=ball(0.18,0.18,0.17,0xfff4e0);hd.add(h);for(let i=0;i<3;i++){const c=ball(0.06,0.1,0.04,0xe2382f);c.position.set(-0.08+i*0.08,0.19-Math.abs(i-1)*0.03,0);hd.add(c)}
    const bk=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.2,10),smooth(0xf5a83a));bk.rotation.z=-Math.PI/2;bk.position.set(0.24,0,0);hd.add(bk);const e=new THREE.Mesh(new THREE.SphereGeometry(0.028,10,8),basic(0x1a1a1a));e.position.set(0.08,0.05,0.16);hd.add(e);const wt=ball(0.05,0.08,0.04,0xe2382f);wt.position.set(0.15,-0.14,0.02);hd.add(wt);hd.position.set(0.4,1.15,0);ck.add(hd);ck.userData.hd=hd;
    [0x2f6a5a,0x3f8a6a,0xc8502f,0x2f4a7a].forEach((c,i)=>{const f=ball(0.09,0.36,0.05,c);f.position.set(-0.45-i*0.07,0.75-i*0.1,(i%2)*0.06);f.rotation.z=0.5+i*0.25;ck.add(f)});for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.3,6),lamb(0xf5a83a));l.position.set(0.03,0.12,s*0.1);ck.add(l)}}
  ck.position.set(-0.1,2.05,-2.45);A.add(ck);const CA=cam(42);
  // B: 침전
  const B=new THREE.Scene();B.add(new THREE.HemisphereLight(0xccd2ff,0x8a80a0,1.8));{const d=new THREE.DirectionalLight(0xffe0c0,0.8);d.position.set(-3,8,4);B.add(d)}
  const fl=floorP(B,10,10,'#cda65c','#c49b50',2,2);const Kg=sleeper(r,{kind:'king',skin:0xf3cfae,q:[0xc8372f,0xe8c050]});B.add(Kg);const K=Kg.userData.p;const CB=cam(40);
  // D: 집집마다(위에서 본 단면)
  const D=new THREE.Scene();D.add(new THREE.HemisphereLight(0xb4bcff,0x6a6488,1.5));{const d=new THREE.DirectionalLight(0xffdcc0,0.9);d.position.set(-4,9,3);D.add(d)}
  const FC=[0xd8b066,0xcfa35a,0xdcb87a,0xc99a62,0xd6ac70,0xcfa866],rooms=[];
  for(let j=0;j<4;j++)for(let i=0;i<2;i++){const x=(i-0.5)*2.7,z=(j-1.5)*3.5;const f=new THREE.Mesh(new THREE.PlaneGeometry(2.6,3.4),lamb(FC[(i+j*2)%6]));f.rotation.x=-Math.PI/2;f.position.set(x,0,z);D.add(f);
    const s=sleeper(r,{kind:'off',q:QC[(i*3+j)%5],skin:SKIN[(i+j)%3]});s.position.set(x,0,z+0.05);D.add(s);rooms.push(s);
    const o=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.13,0.22,14),smooth(j%2?0x4f8fa8:0xd9d4c6));o.position.set(x+(i?0.95:-0.95),0.11,z-1.25);D.add(o)}
  for(let i=-1;i<=1;i++){const w=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.7,14.2),lamb(0x7a4a2c));w.position.set(i*2.7,0.35,0);D.add(w)}for(let j=0;j<=4;j++){const w=new THREE.Mesh(new THREE.BoxGeometry(5.5,0.7,0.14),lamb(0x7a4a2c));w.position.set(0,0.35,(j-2)*3.5);D.add(w)}
  const CD=cam(40);
  const c5=chip('5:00 AM',230);const memo=div('memo','<img src="img/flash.jpg">');const d1=div('dot'),d2=div('dot');d1.style.cssText='left:690px;top:470px;width:54px;height:54px';d2.style.cssText='left:650px;top:540px;width:30px;height:30px';
  const ch=chip('Motivation 100%',230);vis(ch,false);const w=div('flash');
  return t=>{
    const memoT=endOf(si,'k2',0.12);
    if(t<E.bed){setSky('#5a6ab0','#f7b48a');const k=t/E.bed;ck.userData.hd.rotation.z=0.5*Math.sin(clamp01((t-0.05)/0.85)*Math.PI);ck.rotation.z=0.12*Math.sin(clamp01((t-0.05)/0.85)*Math.PI);setCam(CA,lerp3([0.5,3.1,3.4],[0.3,3.1,2.2],ease(k)),[0,2.75,-2.4],42);renderer.render(A,CA)}
    else if(t<E.rooms){setSky('#6a5a48','#6a5a48');const op=t>=E.eyes+0.15?1:0;const bl=(t>2.2&&t<2.32)||(t>3.6&&t<3.72)?0.1:op;
      setFace(K,false);const me=t>=E.me;brow(K,me?-1:t>2.4?0.6:0);eyeSet(K,bl*(me?1.15:1),me?0:t>1.8&&t<memoT-0.1?0.025*Math.sin((t-1.8)*2.4):0,t>=memoT-0.1&&!me?0.03:0);if(t>=memoT-0.1&&!me)eyeSet(K,1,0.035,0.03);breathe(Kg,t);
      const k=ease((t-E.bed)/3.5);if(!me)setCam(CB,lerp3([0,4.4,1.55],[0,3.7,1.15],k),[0,0.3,-0.42],40);else{const q=ease((t-E.me)/0.5);setCam(CB,lerp3([0,3.2,0.6],[0,2.75,0.25],q),[0,0.4,-0.66],40)}
      renderer.render(B,CB)}
    else{setSky('#4a3a34','#4a3a34');const lk=t>=E.look?0.035*Math.sin((t-E.look)*5.5):0;rooms.forEach((g,i)=>{const p=g.userData.p;setFace(p,false);brow(p,t>=E.look?-0.8:0);const b=((t*0.5+i*0.23)%1)<0.05?0.1:1;eyeSet(p,b,lk*(i%2?1:-1));breathe(g,t,i)});
      const k=ease((t-E.rooms)/4.5);setCam(CD,lerp3([0,10.6,2.4],[0,14.2,2.6],k),[0,0,-0.1],40);renderer.render(D,CD)}
    vis(c5,t<E.bed+1.6);if(t<E.bed+1.6)chipPop(c5,t,0.05);
    const mo=t>=memoT&&t<E.me+0.75;[memo,d1,d2].forEach((e,i)=>{vis(e,mo);if(mo)e.style.transform=`scale(${pop((t-memoT-(2-i)*0.06)/0.25)})`});
    vis(ch,t>=E.chip);if(t>=E.chip){const q=clamp01((t-E.chip-0.35)/0.45);ch.textContent=`Motivation ${Math.round(100*(1-q))}%`;ch.style.color=q>0.6?'#e2332d':'#333';chipPop(ch,t,E.chip)}
    flashCut(w,t,E.bed,0.5);caption(si,t)};
};

// ===== 2. 누워서 하면 안 되느냐 → 누워서 하는 조회 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(4303);
  const A=new THREE.Scene();morning(A,0.95);const ds=bedroom(A,{candle:false});
  const Kg=sleeper(r,{kind:'king',skin:0xf3cfae,q:[0xc8372f,0xe8c050]});Kg.position.set(0,0,0.9);A.add(Kg);const K=Kg.userData.p;
  const M=person(r,{kind:'off',col:0x3f67a8,skin:0xf3cfae});A.add(M);
  const yard=new THREE.Mesh(new THREE.PlaneGeometry(40,30),lamb(0xd9cdb4));yard.rotation.x=-Math.PI/2;yard.position.set(0,-0.3,-18);A.add(yard);roof(A,0,3.2,-16,16,6);{const w=new THREE.Mesh(new THREE.PlaneGeometry(14,4),stoneMat(14,4));w.position.set(0,1.6,-15);A.add(w)}tower(A,-3.6,-0.3,-14.6,1.3,5);tower(A,3.6,-0.3,-14.6,1.3,5);
  const spk=sparkles(A,6,r);spk.forEach(q=>{q.s.userData.base=q.s.userData.base.map(v=>v*0.5)});const CA=cam(45);
  // 대전
  const B=new THREE.Scene();morning(B,1.0);hall(B,{hw:7.4,wall:0xa8483a,side:0x9a5a44});
  const K2=sleeper(r,{kind:'king',skin:0xf3cfae,q:[0xc8372f,0xe8c050]});K2.position.set(0,0.74,-4.4);B.add(K2);
  const poses=[[],[],[],[],[]];const near=[];for(let j=0;j<10;j++)for(let i=0;i<8;i++){const x=(i-3.5)*1.72,z=-1.0+j*2.95;const c=(i+j)%5;if(j<1&&i>1&&i<6){const g=sleeper(r,{kind:'off',q:QC[c],skin:SKIN[(i+j)%3]});g.position.set(x,0,z);B.add(g);near.push(g)}else poses[c].push([x,z])}
  poses.forEach((P,c)=>{if(P.length){const g=sleeper(rng(77+c),{kind:'off',q:QC[c],skin:SKIN[c%3]});const p=g.userData.p;eyeSet(p,c%2?0.1:1);setFace(p,true);inst(B,g,P)}});
  const Zs=near.map(()=>zzz(B,2,'#dff0ff',0.006));const bb=[[-2.58,-1.05],[0.86,-1.05],[-0.86,1.9],[2.58,1.9],[0.86,4.85]].map(([x,z])=>sb(B,'ISFP',x,1.05,z-0.9,{c:{bg:'#d8f7e6',fg:'#134a36'},size:0.0075}));
  const CB=cam(50);const w=div('flash');const ch=chip('Attendance 100% · Awake 0%',230);vis(ch,false);
  return t=>{
    if(t<E.wide){setSky('#bfe0f4','#f4ead2');
      const o=ease((t-E.open)/0.2);[1,2].forEach((i,j)=>{const s=j?1:-1,a=1.75*o;ds[i].position.set(s*(1.28-0.64*Math.cos(a)),0,-2.92-0.64*Math.sin(a));ds[i].rotation.y=-s*a});
      const run=clamp01((t-0.15)/0.55);M.position.set(0.55,0,-5.2+3.5*ease(run));standPose(M);if(run<1)walkPose(M,t*13,0.5);else{const h=Math.sin(t*9)*0.02*(t<E.hush?1:0);M.userData.hip.position.y=0.8+h}
      M.rotation.y=-0.22;setFace(M,false);brow(M,t<E.glad?(t<at(si,'k4')?0.7:-0.5):-1);eyeSet(M,t>=E.glad?1.25:1);const u=M.userData;
      if(t<endOf(si,'s1',0.2)){u.arms[1].rotation.x=-1.9;u.arms[1].rotation.z=0.25}else if(t>=E.glad){const k=ease((t-E.glad)/0.3);u.arms[0].rotation.x=-1.75*k;u.arms[1].rotation.x=-1.75*k;u.arms[0].rotation.z=0.5*k;u.arms[1].rotation.z=-0.5*k;u.hip.rotation.x=0.12*k;if(t>endOf(si,'s2',-0.1))setFace(M,true)}
      mouth(M,si,['s1','s2'],t);
      const kc=t>=at(si,'k4',-0.25);setFace(K,false);eyeSet(K,kc?0.75:0.1,t>=at(si,'k4',0.6)?0.02:0,kc?-0.01:0);brow(K,kc?-0.9:0);K.userData.head.rotation.y=0;mouth(K,si,['k4'],t);breathe(Kg,t);
      updSpk(spk,t,[headPos(M,0.45),headPos(M,0.2)],t>=E.glad+0.5?1:0);
      if(t<at(si,'k4',-0.2)){const k=ease((t-0.5)/1.6);setCam(CA,lerp3([0,2.6,5.6],[0,2.45,4.9],k),[0,1.35,-1.2],50)}
      else if(t<E.hush+0.12){const k=ease((t-at(si,'k4'))/1.5);setCam(CA,lerp3([0,3.2,1.9],[0,3.0,1.65],k),[0,0.45,0.32],38)}
      else{const k=ease((t-E.hush)/1.8);setCam(CA,lerp3([0.45,1.85,1.7],[0.5,1.85,1.2],k),[0.54,1.52,-1.7],42)}
      renderer.render(A,CA)}
    else{setSky('#f4d8a8','#f4d8a8');const p=K2.userData.p;setFace(p,true);eyeSet(p,0.1);breathe(K2,t);near.forEach((g,i)=>{const q=g.userData.p;setFace(q,true);eyeSet(q,i%2?1:0.1);breathe(g,t,i);updZ(Zs[i],t+i*0.4,g.position.x,1.0,g.position.z-0.9,i%2===0,1.3)});
      bb.forEach((b,i)=>scaleBubble(b,pop((t-E.wide-1.7-i*0.07)/0.25)));
      const k=ease((t-E.wide)/2.6);setCam(CB,lerp3([0,3.2,-2.0],[0,10.5,15.5],k),lerp3([0,0.9,-5.2],[0,0.2,1.6],k),50);renderer.render(B,CB)}
    vis(ch,t>=E.chip);if(t>=E.chip)chipPop(ch,t,E.chip);flashCut(w,t,E.wide,0.4);caption(si,t)};
};

// ===== 3. 아무거나 → 46개 거절 → 국밥 =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(4404);const scene=new THREE.Scene();morning(scene,1.05);hall(scene,{hw:7.4,wall:0xa8483a,side:0x9a5a44});
  const Kg=sleeper(r,{kind:'king',skin:0xf3cfae,q:[0xc8372f,0xe8c050]});Kg.position.set(-0.78,0,0);scene.add(Kg);const K=Kg.userData.p;
  const Mg=sleeper(r,{kind:'off',skin:0xf3cfae,q:[0x4f7fc4,0xf6d86a]});Mg.position.set(0.78,0,0);scene.add(Mg);const M=Mg.userData.p;
  const P=[[],[],[]];for(let j=-1;j<4;j++)for(let i=0;i<8;i++){const x=(i-3.5)*1.66;if(j===0&&(i===3||i===4))continue;P[(i+j+3)%3].push([x,j*2.95])}P.forEach((q,c)=>{const g=sleeper(rng(91+c),{kind:'off',q:QC[c+1],skin:SKIN[c]});eyeSet(g.userData.p,0.1);setFace(g.userData.p,true);inst(scene,g,q)});
  const names=['Stew','Roast chicken','Meat pie','Grilled fish','Cheese','Fresh bread','Sausages','Pumpkin soup','Ham','Salad','Grapes','Honey cake'];const labels=names;const meals=names.map(n=>{const g=meal(n,rng(n.charCodeAt(0)*7+n.length));g.scale.setScalar(1.05);g.visible=false;scene.add(g);return g});
  const g1=meal('Stew',rng(5)),g2=meal('Stew',rng(6));[g1,g2].forEach(g=>{g.scale.setScalar(1.0);g.visible=false;scene.add(g)});const st1=steam(scene),st2=steam(scene);
  const C=cam(42);const ch=chip('Dishes refused: 0',230);vis(ch,false);const ch2=chip('Refused: 46 · Decision: Stew',230);ch2.style.fontSize='52px';vis(ch2,false);const lab=div('dish','');vis(lab,false);const nx=div('nope','✕');vis(nx,false);const w=div('flash');
  return t=>{
    setSky('#f4d8a8','#f4d8a8');breathe(Kg,t);breathe(Mg,t,1);
    const inM=t>=E.m0&&t<E.m1,d=(E.m1-E.m0)/E.n;
    const k7=at(si,'k7',-0.15),s5=at(si,'s5',-0.1),k8=at(si,'k8',-0.15);
    // 임금
    setFace(K,t>=k8+0.4||(t>=at(si,'k5')&&t<at(si,'s4')));brow(K,inM||(t>=at(si,'k6',-0.1)&&t<E.m0)?-1:0);let kd=0,kh=0;
    if(inM){kh=Math.sin(t*30)*0.22}else if(t>=k7){kd=0.045;kh=0.75*ease((t-k7)/0.35)}
    if(t>=E.bowls){kh=0;kd=0}else if(t>=at(si,'k6',-0.1)&&t<E.m0){kd=-0.03}
    eyeSet(K,((t*0.6)%1)<0.05?0.1:inM?0.5:1,kd);K.userData.head.rotation.y=kh;mouth(K,si,['k5','k6','k7','k8'],t);
    // 신하
    setFace(M,!(inM));let mh=-0.55*ease((t-0.1)/0.3);if(t>=E.bowls)mh=0;if(inM)mh=0;const shy=t>=s5&&t<k8;brow(M,shy||inM?-0.8:0);eyeSet(M,((t*0.6+0.4)%1)<0.05?0.1:1,shy?0.02:mh?-0.03:0);M.userData.head.rotation.y=shy?-0.3:mh;mouth(M,si,['s3','s4','s5'],t);
    // 상 들락날락
    meals.forEach((g,i)=>{const t0=E.m0+i*d;const on=t>=t0&&t<t0+d*1.0;g.visible=on;if(on){const q=(t-t0)/d;const x=q<0.35?3.4*(1-ease(q/0.35)):q>0.82?-3.4*ease((q-0.82)/0.18):0;g.position.set(x,1.35,0.95);g.rotation.z=x*-0.05;g.userData.d.rotation.y=0.4}});
    const mi=Math.min(E.n-1,Math.floor((t-E.m0)/d));vis(lab,inM);vis(nx,inM&&((t-E.m0)/d-mi)>0.42);if(inM){lab.textContent=labels[mi];const q=(t-E.m0)/d-mi;lab.style.transform=`translateX(-50%) scale(${0.8+0.2*pop(q/0.3)})`;nx.style.transform=`scale(${pop((q-0.42)/0.2)})`}
    vis(ch,t>=E.m0&&t<k8);if(t>=E.m0){ch.textContent=`Dishes refused: ${Math.min(46,Math.max(1,Math.round(46*clamp01((t-E.m0)/(E.m1-E.m0-0.1)))))}`;chipPop(ch,t,E.m0)}
    const bo=t>=E.bowls;[[g1,-0.78,st1],[g2,0.78,st2]].forEach(([g,x,s],i)=>{g.visible=bo;const k=pop((t-E.bowls-i*0.08)/0.28);g.position.set(x,0.62+(1-k)*1.6,0.75);updSteam(s,t+i,x,1.35,0.75,t>E.bowls+0.3)});
    vis(ch2,t>=E.chip2);if(t>=E.chip2)chipPop(ch2,t,E.chip2);
    // 카메라
    if(t<at(si,'k5',-0.1)){const k=ease(t/2.2);setCam(C,lerp3([0.0,6.0,3.2],[0.05,5.5,2.9],k),[0.0,0.4,-0.1],42)}
    else if(t<at(si,'s4',-0.1)){const k=ease((t-at(si,'k5'))/1);setCam(C,lerp3([-0.78,3.3,1.2],[-0.78,3.1,1.05],k),[-0.78,0.5,-0.6],40)}
    else if(t<at(si,'k6',-0.1))setCam(C,[0.05,5.4,2.8],[0,0.4,-0.1],42);
    else if(t<E.m0){const k=ease((t-at(si,'k6'))/1.6);setCam(C,lerp3([-0.78,3.1,1.05],[-0.78,2.9,0.9],k),[-0.78,0.5,-0.6],40)}
    else if(t<E.m1)setCam(C,[0,6.0,3.0],[0,0.6,0.12],42);
    else if(t<s5){const k=ease((t-E.m1)/1.6);setCam(C,lerp3([-0.55,3.4,1.2],[-0.35,3.3,1.15],k),[-0.45,0.5,-0.6],40)}
    else if(t<k8){const k=ease((t-s5)/1.6);setCam(C,lerp3([0.78,3.3,1.15],[0.78,3.1,1.0],k),[0.74,0.5,-0.6],40)}
    else if(t<E.bowls-0.05){setCam(C,[-0.7,3.2,1.1],[-0.72,0.5,-0.6],40)}
    else{const k=ease((t-E.bowls)/1.2);setCam(C,lerp3([0,6.7,3.5],[0,6.3,3.2],k),[0,0.5,0.12],42)}
    flashCut(w,t,E.m0,0.35);caption(si,t);renderer.render(scene,C)};
};

// ===== 4. 칼날 → 역모 → 새벽 5시요? =====
function bladeScene(){
  const s=new THREE.Scene();const G=new THREE.Group();s.add(G);G.rotation.z=1.16;
  const L=6.6,HH=0.62;const tex=canvasTex(2048,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffffff');g.addColorStop(0.08,'#dbe7f3');g.addColorStop(0.34,'#93a4b9');g.addColorStop(0.4,'#48566a');g.addColorStop(0.5,'#6b7a90');g.addColorStop(0.6,'#c2cfde');g.addColorStop(0.63,'#f4f9ff');g.addColorStop(0.9,'#b4c3d5');g.addColorStop(1,'#ffffff');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.moveTo(0,h);x.lineTo(0,h*0.78);for(let i=0;i<=40;i++)x.lineTo(i*w/40,h*(0.76+0.045*Math.sin(i*1.7)+0.02*Math.sin(i*3.9)));x.lineTo(w,h);x.fill();
    const o=x.createLinearGradient(0,0,w,0);for(const [p,a] of[[0,0.0],[0.12,0.5],[0.25,0.05],[0.55,0.0],[0.68,0.45],[0.8,0.0]])o.addColorStop(p,`rgba(255,140,60,${a})`);x.fillStyle=o;x.fillRect(0,0,w,h*0.5);
    for(let i=0;i<120;i++){x.fillStyle=`rgba(255,255,255,${0.05+0.08*Math.random()*0})`;x.fillRect(0,(i*53)%h,w,1)}});
  const geo=()=>{const g=new THREE.PlaneGeometry(L,HH,120,8);const P=g.attributes.position;for(let i=0;i<P.count;i++){const u=P.getX(i)/L+0.5,v=P.getY(i)/HH+0.5;let y0=-HH/2,y1=HH/2;const tp=clamp01((u-0.86)/0.14);y0=-HH/2*(1-tp);y1=HH/2*(1-tp);P.setY(i,y0+(y1-y0)*v-0.1)}return g};
  // 칼날(가장자리가 아래=날)
  const T2=tex;T2.flipY=true;const b=new THREE.Mesh(geo(),new THREE.MeshBasicMaterial({map:T2}));G.add(b);
  const gt=canvasTex(512,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(0.42,'rgba(255,255,255,0)');g.addColorStop(0.5,'rgba(255,255,255,1)');g.addColorStop(0.54,'rgba(255,255,255,.35)');g.addColorStop(0.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
  const gl=new THREE.Mesh(geo(),new THREE.MeshBasicMaterial({map:gt,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.z=0.01;G.add(gl);
  // 코등이·자루·손
  const gd=rbox(0.24,1.9,0.3,0.1,GOLD);gd.position.set(-L/2-0.03,-0.1,0.05);G.add(gd);const hb=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.66,0.12),smooth(0xc99a3a));hb.position.set(-L/2+0.12,-0.1,0.03);G.add(hb);
  const hd=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.26,2,20),smooth(0x7a2a2a));hd.rotation.z=Math.PI/2;hd.position.set(-L/2-1.05,-0.12,0);G.add(hd);for(let i=0;i<6;i++){const r1=new THREE.Mesh(new THREE.TorusGeometry(0.25,0.035,8,24),smooth(0x3a1a1c));r1.rotation.y=Math.PI/2+0.35;r1.position.set(-L/2-0.3-i*0.3,-0.12,0);G.add(r1)}
  const SH=new THREE.Group();const sg=new THREE.PlaneGeometry(L+0.3,HH+0.24,80,1);{const P=sg.attributes.position;for(let i=0;i<P.count;i++){const u=P.getX(i)/L+0.5;P.setY(i,P.getY(i)-0.1)}}
  const sm=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({map:canvasTex(1024,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0e0c12');g.addColorStop(0.25,'#4a3440');g.addColorStop(0.4,'#241820');g.addColorStop(1,'#08070a');x.fillStyle=g;x.fillRect(0,0,w,h);for(const p of[0,0.33,0.66]){const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#8a6420');q.addColorStop(0.3,'#ffe08a');q.addColorStop(1,'#7a5418');x.fillStyle=q;x.fillRect(p*w,0,46,h)}})}));SH.position.z=0.12;SH.add(sm);G.add(SH);
  const bok=[];const R=rng(9);for(let i=0;i<14;i++){const q=glowSprite('rgba(255,150,70,1)',0.8+R()*1.8);q.position.set((R()-0.5)*6,(R()-0.5)*8,-4-R()*3);q.material.opacity=0.16+R()*0.2;s.add(q);bok.push(q)}
  const star=glowSprite('rgba(255,255,255,1)',1);star.position.z=0.3;s.add(star);const ray=[0,Math.PI/2].map(a=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:canvasTex(256,32,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.save();x.translate(0,h/2);x.scale(1,0.06);x.translate(0,-w/2+0);x.fillStyle=g;x.translate(0,w/2-h/2);x.fillRect(0,-w,w,w*2);x.restore()}),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.z=a+0.35;m.position.z=0.31;s.add(m);return m});
  s.add(new THREE.HemisphereLight(0xffffff,0x553322,2));const d=new THREE.DirectionalLight(0xffc890,2);d.position.set(-2,3,5);s.add(d);
  const C=cam(40);const v=new THREE.Vector3();
  return t=>{const q=ease((t-0.05)/0.42);SH.position.x=q*8.2;SH.visible=q<1;gt.offset.x=0;gt.wrapS=THREE.ClampToEdgeWrapping;const gk=clamp01((t-0.38)/0.4);gt.offset.x=0.62-1.22*gk;gl.visible=gk>0&&gk<1;
    bok.forEach((b,i)=>b.position.y+=Math.sin(i)*0.002);
    v.set(L/2-0.06,-0.1,0);G.updateMatrixWorld();G.localToWorld(v);const sk=Math.max(0,Math.sin(clamp01((t-0.68)/0.42)*Math.PI));star.position.set(v.x,v.y,0.3);star.scale.setScalar(0.01+1.5*sk);ray.forEach((m,i)=>{m.position.set(v.x,v.y,0.31);m.scale.set(0.01+4.2*sk,0.01+0.5*sk,1);m.rotation.z=(i?Math.PI/2:0)+0.3+t*0.4});
    const k=ease(t/0.95);const sh=t<0.5?Math.sin(t*70)*0.012:0;setCam(C,[lerp3([-0.5],[0.15],k)[0]+sh,lerp3([-0.7],[0.95],k)[0],lerp3([6.6],[8.0],k)[0]],[lerp3([-0.5],[0.15],k)[0],lerp3([-0.7],[0.95],k)[0],0],40);renderer.render(s,C)}}
S[4]=()=>{
  const si=4,E=EV(si),r=rng(4505);const BL=bladeScene();
  const A=new THREE.Scene();nightL(A,1.25);const ds=bedroom(A);
  const yard=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(0x565a78));yard.rotation.x=-Math.PI/2;yard.position.set(0,-0.02,-23);A.add(yard);roof(A,0,3.4,-19,18,6);{const w=new THREE.Mesh(new THREE.PlaneGeometry(16,4),stoneMat(16,4));w.position.set(0,1.6,-18);A.add(w)}tower(A,-3.4,0,-17.5,1.3,5);tower(A,3.4,0,-17.5,1.3,5);
  const Kg=sleeper(r,{kind:'king',skin:0xf3cfae,q:[0xc8372f,0xe8c050]});Kg.position.set(0.4,0,1.15);Kg.rotation.y=Math.PI/2;A.add(Kg);const K=Kg.userData.p;
  const Ld=person(r,{kind:'lead',skin:0xebb995});Ld.scale.setScalar(1.12);A.add(Ld);const Sw=holdSword(Ld,1);
  const sol=[[-1.05,-2.6],[1.15,-2.5],[-0.5,-3.7],[0.55,-3.9],[-1.6,-4.4],[1.6,-4.5],[0,-5.3],[-1.0,-6],[1.0,-6.2]].map(([x,z],i)=>{const p=person(r,{kind:'reb'});A.add(p);let tc=null,sw=null;if(i%2){tc=torch(A,0,0,0,i<4,0.9)}else sw=holdSword(p,1);return {p,x,z,tc,sw,ph:r()*6}});
  const deb=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(0.08+r()*0.1,0.05,0.4+r()*0.5),lamb(i%3?0x7a4a2c:0x4a4a54));A.add(m);deb.push({m,x:(r()-0.5)*2,y:0.6+r()*2,vx:(r()-0.5)*4,vy:1+r()*2.5,vz:1.4+r()*2.6,s:r()*9})}
  const C=cam(50);const w=div('flash'),bk=div('blk');
  return t=>{
    bk.style.opacity=t<0.06?1-t/0.06:0;
    if(t<E.crash){setSky('#160b10','#050308');BL(t);flashCut(w,t,9e9);caption(si,t);return}
    setSky('#232a52','#4a4470');flashCut(w,t,E.crash,0.85);const tc=t-E.crash;
    const out=t>=E.door,od=t-E.door;
    // 문: 박살 → 나중에 조용히 다시 끼움
    [1,2].forEach((i,j)=>{const s=j?1:-1,d=ds[i];if(!out){const k=clamp01(tc/0.5);d.visible=true;d.position.set(s*(0.64+1.5*k),0,-2.9+0.9*k);d.rotation.set(-1.52*ease(k),s*0.25*k,s*0.35*k);if(k>=1){d.position.y=0.05}}
      else{const k=ease((od-0.3)/0.5),q=clamp01((od-1.05)/0.12);d.rotation.set(0,0,j?-0.07*(1-q):0.0);d.position.set(s*(0.64+1.9*(1-k)),0,-2.94)}});
    deb.forEach(q=>{const T=Math.min(tc,1.6);let y=q.y+q.vy*T-4.9*T*T;y=Math.max(0.04,y);q.m.visible=!out;const g=y<=0.05;q.m.position.set(q.x+q.vx*Math.min(T,0.75),y,-2.6+q.vz*Math.min(T,0.75)*0.7);q.m.rotation.set(g?0:q.s+T*8,q.s,g?0:T*6)});
    // 대장
    const u=Ld.userData;standPose(Ld);const rn=clamp01(tc/0.55);let lz=-6.5+4.9*ease(rn),ly=0;let bx=0;const dr=t>=E.droop?ease((t-E.droop)/0.7):0;
    if(rn<1)walkPose(Ld,t*13,0.6);setFace(Ld,false);brow(Ld,1-1.9*dr);eyeSet(Ld,1+0.3*(dr>0&&t<E.back?1:0),t>endOf(si,'r2',0)&&t<at(si,'r3')?0.03*Math.sin(t*7):0);
    if(rn>=1){const a=u.arms[1];a.rotation.x=-1.45*(1-dr)-0.12*dr;a.rotation.z=-0.12*(1-dr);Sw.rotation.x=0.62;Sw.rotation.y=0.55*(1-dr)}else{u.arms[1].rotation.x=-2.7;Sw.rotation.x=0.5}
    if(t>=at(si,'r3',-0.1)){const b=ease((t-at(si,'r3'))/0.35)*(1-ease((t-endOf(si,'r3',-0.15))/0.3));u.hip.rotation.x=0.5*b;u.head.rotation.x=0.1*b}else{u.hip.rotation.x=0;u.head.rotation.x=0.1}
    if(out){lz=-1.6-3.2*ease(od/0.55);walkPose(Ld,t*11,0.35);u.arms[1].rotation.x=-0.1;Ld.visible=od<0.9}else Ld.visible=true;
    Ld.position.set(0.1,0,lz);Ld.rotation.y=out?Math.PI:0;mouth(Ld,si,['r1','r2','r3'],t);
    // 병사들
    const bkq=t>=E.back?ease((t-E.back)/0.9):0;sol.forEach((q,i)=>{const p=q.p;standPose(p);const k=clamp01((tc-0.12-i*0.03)/0.6);let z=q.z-5*(1-ease(k))-1.6*bkq*(0.7+0.3*Math.sin(q.ph));if(k<1)walkPose(p,t*13+q.ph,0.6);if(bkq>0&&bkq<1)walkPose(p,-t*12+q.ph,0.22);if(out){z-=4*ease(od/0.6);p.visible=od<0.9}else p.visible=true;
      p.position.set(q.x,0,z);setFace(p,false);brow(p,t>=E.droop?-0.9:0.9);eyeSet(p,1,bkq>0?0.03*Math.sin(t*6+i):0);if(q.sw){const D=t>=E.droop+0.2?ease((t-E.droop-0.2)/0.6):0;p.userData.arms[1].rotation.x=-2.5*(1-D)-0.1*D;q.sw.rotation.x=0.6}else{p.userData.arms[1].rotation.x=-1.5;q.tc.position.set(q.x-0.38,1.75,z+0.55);q.tc.visible=p.visible;flick(q.tc,t)}});
    // 임금
    const kc=t>=E.kingcu;breathe(Kg,t);setFace(K,false);let hy=-0.35,op=tc<0.35?0.1:1;if(t>=E.kingcu)hy=-0.35;if(out&&od>0.7){op=0.1;hy=0;setFace(K,true)}
    K.userData.head.rotation.y=t<E.kingcu-0.1&&tc>0.4?0.9:hy;eyeSet(K,kc&&!out?0.62:op,0,0);brow(K,0);mouth(K,si,['k9'],t);
    // 카메라
    if(t<E.kingcu){const k=ease(tc/0.7),z2=ease((t-at(si,'r1',1.3))/0.9),sk=tc<0.4?Math.sin(t*85)*0.07*(1-tc/0.4):0;setCam(C,lerp3(lerp3([sk,2.2,6.6],[0,2.0,5.4],k),[0.1,1.75,3.4],z2),lerp3([0,1.45,-1.6],[0.08,1.7,-1.6],z2),50)}
    else if(t<E.lead){const k=ease((t-E.kingcu)/3.6);setCam(C,lerp3([1.5,2.45,1.6],[1.25,2.3,1.5],k),[-0.42,0.38,1.2],42)}
    else if(t<E.back-0.02){const k=ease((t-E.lead)/2);setCam(C,lerp3([0.05,2.1,1.6],[0.05,2.05,1.0],k),[0.1,1.88,-1.6],42)}
    else if(t<at(si,'r3',-0.05)){setCam(C,[0,2.7,3.6],[0,1.3,-3],48)}
    else if(!out){const k=ease((t-at(si,'r3'))/2);setCam(C,lerp3([0.05,2.0,1.9],[0.05,2.0,1.7],k),[0.1,1.7,-1.6],44)}
    else{const k=ease(od/1.6);setCam(C,lerp3([0,2.3,6.0],[0,2.1,5.5],k),[0,1.4,-1.4],50)}
    caption(si,t);renderer.render(A,C)};
};

// ===== 5. 팻말 — 돌아가는 반란군, 꿀잠 =====
S[5]=()=>{
  const si=5,E=EV(si),r=rng(4606);
  const A=new THREE.Scene();nightL(A,1.25);const g=new THREE.Mesh(new THREE.PlaneGeometry(80,80),lamb(0x6a6c88));g.rotation.x=-Math.PI/2;A.add(g);
  for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(12-i*0.8,0.3,3-i*0.5),lamb([0x9a96a0,0xa8a4ae,0xb6b2ba][i]));s.position.set(0,0.15+i*0.3,-5.6-i*0.25);A.add(s)}
  const wl=new THREE.Mesh(new THREE.BoxGeometry(13,6.4,0.5),stoneMat(13,6.4));wl.position.set(0,3.2,-6.85);A.add(wl);battle(A,0,6.7,-6.85,13);tower(A,-5.6,0,-6.2,1.7,7.6);tower(A,5.6,0,-6.2,1.7,7.6);banner(A,-2.5,3.9,-6.55,0,1.15);banner(A,2.5,3.9,-6.55,0,1.15);for(const x of[-0.9,0,0.9]){const w=new THREE.Mesh(new THREE.PlaneGeometry(0.36,0.85),basic(0xffd890));w.position.set(x,5.0,-6.58);A.add(w)}for(let i=1;i<3;i++){const d=doorP(1.27,2.9);d.position.set(-1.92+i*1.28,0.9,-6.55);d.userData.m.emissiveIntensity=0.3;A.add(d)}
  stars(A,120,r,{y0:7,h:20,z:-40});const mo=new THREE.Mesh(new THREE.CircleGeometry(1.5,40),basic(0xfff3cf));mo.position.set(4.4,15,-34);A.add(mo);
  const tq=[torch(A,-3.4,1.6,-3.6),torch(A,3.4,1.6,-3.6)];
  const SG=new THREE.Group();const post=[-0.75,0.75].map(x=>{const p=new THREE.Mesh(new THREE.BoxGeometry(0.12,1.9,0.12),lamb(0x7a4a2c));p.position.set(x,0.95,-0.04);SG.add(p)});
  const stx=canvasTex(1024,640,(x,w,h)=>{x.fillStyle='#e2b878';x.fillRect(0,0,w,h);for(let i=0;i<9;i++){x.fillStyle=`rgba(120,70,30,${0.08+(i%3)*0.04})`;x.fillRect(0,i*72+10,w,5)}x.strokeStyle='#8a5a30';x.lineWidth=20;x.strokeRect(10,10,w-20,h-20);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#2a1a12';x.font=`900 104px ${FONT}`;x.fillText('KING WANTED',w/2,170);x.fillStyle='#c8281e';x.font=`900 160px ${FONT}`;x.fillText('WAKE UP',w/2,335);x.fillText('AT 5 AM',w/2,500)});
  const bd=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.375,0.1),[lamb(0xc99a5a),lamb(0xc99a5a),lamb(0xc99a5a),lamb(0xc99a5a),new THREE.MeshBasicMaterial({map:stx}),lamb(0xc99a5a)]);bd.position.set(0,1.5,0.04);SG.add(bd);SG.position.set(0,0,-3.1);A.add(SG);
  const reb=[];for(let i=0;i<13;i++){const row=i<1?0:i<4?1:i<8?2:3,n=[1,3,4,5][row],c=i-[0,1,4,8][row];const p=person(r,{kind:i===0?'lead':'reb'});A.add(p);const x=(c-(n-1)/2)*1.05,z=2.3+row*1.15;let sw=null,tc=null;if(i%3===2){tc=torch(A,0,0,0,false,0.85)}else sw=holdSword(p,1);reb.push({p,x,z,sw,tc,ph:r()*6})}
  const B=new THREE.Scene();B.add(new THREE.HemisphereLight(0xffe4c4,0x8a7070,1.35));{const d=new THREE.DirectionalLight(0xffd8a0,1.0);d.position.set(3,7,3);B.add(d)}floorP(B,10,10,'#cda65c','#c49b50',2,2);const Kg=sleeper(r,{kind:'king',skin:0xf3cfae,q:[0xc8372f,0xe8c050]});B.add(Kg);const K=Kg.userData.p;const Z=zzz(B,3,'#dff0ff',0.0055);
  const cat=new THREE.Group();{const O=0xffbe78,D=0xe08a3e;const b=ball(0.32,0.17,0.24,O);b.position.set(0.08,0.14,0);cat.add(b);for(let i=0;i<4;i++){const m=ball(0.022,0.03,0.13,D);m.position.set(-0.02+i*0.09,0.295-Math.abs(i-1)*0.012,-0.03);cat.add(m)}
    const h=ball(0.165,0.13,0.15,O);h.position.set(-0.22,0.24,0.1);cat.add(h);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.13,10),smooth(D));e.rotation.x=-1.25;e.position.set(-0.22+s*0.1,0.28,-0.05);cat.add(e);const y=new THREE.Mesh(new THREE.TorusGeometry(0.026,0.008,6,14,Math.PI),basic(0x3a2418));y.rotation.x=-1.1;y.rotation.z=0;y.position.set(-0.22+s*0.062,0.365,0.12);cat.add(y)}
    const mz=ball(0.065,0.03,0.045,0xffffff);mz.position.set(-0.22,0.345,0.185);cat.add(mz);const ns=ball(0.018,0.015,0.012,0xf08a9a);ns.position.set(-0.22,0.378,0.17);cat.add(ns);
    const tl=new THREE.Mesh(new THREE.TorusGeometry(0.27,0.045,10,30,2.6),smooth(D));tl.rotation.x=Math.PI/2;tl.rotation.z=-0.3;tl.position.set(0.08,0.07,0.04);cat.add(tl);for(const x of[-0.1,0.02]){const p=ball(0.045,0.035,0.06,0xffffff);p.position.set(x-0.02,0.1,0.27);cat.add(p)}}cat.position.set(0.25,0.62,0.75);B.add(cat);
  const CA=cam(50),CB=cam(40);const yr=chip('3 years later',230);const ch=chip('Rebel armies turned back: 46',230);vis(ch,false);const w=div('flash');const dim=div('dim');const e1=div('end1 out','Which type is next?'),e2=div('end2 out','Tell us in the comments');[dim,e1,e2].forEach(e=>vis(e,false));
  return t=>{
    if(t<E.inside){setSky('#1c2450','#5a5488');tq.forEach(q=>flick(q,t));const run=clamp01((t-0.0)/E.stop),rd=t>=E.read,tn=t>=E.turn,nk=at(si,'n5',-0.1);
      reb.forEach((q,i)=>{const p=q.p;standPose(p);const s=clamp01(run*1.05-i*0.004);let z=q.z+7.5*(1-(s<1?s:1)),ry=Math.PI,x=q.x;if(run<1)walkPose(p,t*14+q.ph,0.65);
        const D=rd?ease((t-E.read-0.45-i*0.02)/0.5):0;const T=tn?ease((t-E.turn-(3-Math.floor(i/4))*0.07)/0.4):0;ry=Math.PI*(1-T);if(T>=1){const wt=t-E.turn-0.4;walkPose(p,t*8+q.ph,0.28);z+=wt*1.15;p.userData.hip.rotation.x=0.12}else p.userData.hip.rotation.x=0;
        p.position.set(x,0,z);p.rotation.y=ry;setFace(p,false);brow(p,rd?-0.9:1);eyeSet(p,1,T>=1?0.03*Math.sin(t*4+i):0);const a=p.userData.arms[1];if(q.sw){a.rotation.x=-2.6*(1-D)-0.1*D;q.sw.rotation.x=0.5}else{a.rotation.x=-1.6;const c=Math.cos(ry),sn=Math.sin(ry);q.tc.position.set(x+(-0.38*c+0.5*sn),1.75,z+(0.38*sn+0.5*c));flick(q.tc,t)}});
      if(t<E.read-0.05){const k=ease(t/1.2);setCam(CA,lerp3([0.3,3.7,11.0],[0,3.5,9.6],k),[0,2.2,-3.5],50)}
      else if(t<nk){const k=ease((t-E.read)/1.2);setCam(CA,lerp3([0,1.9,1.3],[0,1.75,0.6],k),[0,1.5,-3.1],44)}
      else{const k=ease((t-nk)/3);setCam(CA,lerp3([0.2,2.9,10.0],[0,3.1,12.4],k),[0,2.1,0],50)}
      renderer.render(A,CA)}
    else{setSky('#5a4636','#5a4636');setFace(K,true);eyeSet(K,0.1);brow(K,0);breathe(Kg,t);cat.position.y=0.62+0.015*Math.sin(t*2.1);cat.scale.y=1+0.05*Math.sin(t*2.6);updZ(Z,t,0.22,0.8,-0.8,t<E.end,0.75);K.userData.head.rotation.z=0.03*Math.sin(t*1.2);
      const k=ease((t-E.inside)/4);setCam(CB,lerp3([0,3.9,1.3],[0,4.8,1.7],k),[0,0.35,-0.45],40);renderer.render(B,CB)}
    vis(yr,t<E.chip-0.02);if(t<E.chip)chipPop(yr,t,0.05);
    const co=t>=E.chip&&t<E.end;vis(ch,co);if(co){ch.textContent=`Rebel armies turned back: ${t>=E.chip+0.55?47:46}`;const b=t>=E.chip+0.55?1+0.12*Math.max(0,1-(t-E.chip-0.55)/0.2):1;ch.style.transform=`translateX(-50%) scale(${pop((t-E.chip)/0.3)*b})`;ch.style.opacity=1}
    const en=t>=E.end;[dim,e1,e2].forEach(e=>vis(e,en));if(en){dim.style.opacity=0.75*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    flashCut(w,t,E.inside,0.4);caption(si,t);if(en)ui.querySelector('.cap').style.opacity=0};
};
// ===== 커버 =====
S[6]=()=>{ui.classList.add('cover');const r=rng(4707);const scene=new THREE.Scene();morning(scene,1.05);hall(scene,{hw:7.4,wall:0xa8483a,side:0x9a5a44});
  const Kg=sleeper(r,{kind:'king',skin:0xf3cfae,q:[0xc8372f,0xe8c050]});Kg.scale.setScalar(1.45);Kg.position.set(0,0,0.5);scene.add(Kg);const K=Kg.userData.p;setFace(K,true);eyeSet(K,0.1);
  const P=[[],[],[]];for(let j=-2;j<3;j++)for(let i=0;i<7;i++){const x=(i-3)*1.72+(i<3?-0.25:i>3?0.25:0);if(i===3&&j>=0&&j<=1)continue;P[(i+j+4)%3].push([x,j*2.95-0.3])}P.forEach((q,c)=>{const g=sleeper(rng(61+c),{kind:'off',q:QC[c+1],skin:SKIN[c]});eyeSet(g.userData.p,0.1);setFace(g.userData.p,true);inst(scene,g,q)});
  const Z=zzz(scene,3,'#dff0ff',0.007);const C=cam(42);titleUI();
  return t=>{setSky('#f4d8a8','#f4d8a8');updZ(Z,1.25,0,0,0,false,1);setCam(C,[0,6.6,3.9],[0,0.4,-0.75],42);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
window.TXT_=n=>TXT[n];window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
