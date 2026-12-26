function morning(scene,k=1){scene.add(new THREE.HemisphereLight(0xfff6ea,0xa08878,1.7*k));const d=new THREE.DirectionalLight(0xfff0d8,1.3*k);d.position.set(4,10,7);scene.add(d)}
function flashCut(el,t,ts,a=0.6){el.style.background=`rgba(255,255,255,${a*clamp01(1-(t-ts)/0.14)*(t>=ts?1:0)})`}
function blink(t,ph=0){return ((t*0.55+ph)%1)<0.05?0.1:1}
function bed(scene,r){const g=sleeper(r,{...KING,q:[0xc8372f,0xe8c050]});g.position.set(0,0,0.9);scene.add(g);return g}
function gleam(scene){const s=glowSprite('rgba(255,255,255,1)',1);s.material.depthTest=false;s.renderOrder=20;scene.add(s);return s}

// ===== 0. 훅: 0초 칼끝이 자는 왕 코앞에 → 자객 → 반갑다!! =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(6101);const scene=new THREE.Scene();const R=nightRoom(scene,{h:1.3,d:1.15});
  const Kg=bed(scene,r),K=Kg.userData.p;const K2=person(r,KING);scene.add(K2);glossy(K);glossy(K2);
  const J=person(r,JAG);scene.add(J);const Sw=holdSword(J,1);glossy(J,false);mask(J,true);J.position.set(1.22,0,0.0);
  const B=sword();B.scale.setScalar(1.35);scene.add(B);const gl=gleam(scene);const C=cam(50),T=titleUI(),fl=div('flash'),tEnd=endOf(si,'n1',0.12);const pl=[];scene.traverse(o=>{if(o.isPointLight)pl.push(o)});
  const spk=sparkles(scene,6,r);spk.forEach(q=>q.s.userData.base=q.s.userData.base.map(v=>v*0.6));
  return t=>{setSky('#12142c','#2a2a4a');
    T.forEach((el,k)=>{el.style.opacity=t<tEnd?1:clamp01(1-(t-tEnd)/0.15);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${t<0.22?1.16-0.16*ease(t/0.22):1})`});
    const sit=t>=E.sit;K.visible=!sit;K2.visible=sit;
    // 누운 왕
    breathe(Kg,t);setFace(K,false);const op=t>=E.eye;eyeSet(K,op?1.35:0.1,op?0.02:0,0);brow(K,op?-0.6:0);if(t>=E.glad-0.02){setFace(K,true)}Kg.userData.Q.position.z=sit?0.55*ease((t-E.sit)/0.2):0;
    // 벌떡 앉은 왕
    sitBed(K2,0);K2.position.z=0.35;{const k=pop((t-E.sit)/0.28);K2.scale.set(1,0.6+0.4*k,1);K2.rotation.y=0.3;K2.userData.head.rotation.set(-0.12,0.28,0.06*Math.sin(t*9));const w=Math.sin(t*20)*0.12;K2.userData.arms[0].rotation.set(-1.5+w,0,-0.55);K2.userData.arms[1].rotation.set(-1.5-w,0,0.55);K2.userData.hip.position.y=0.36+0.05*Math.abs(Math.sin(t*11))}
    setFace(K2,true);brow(K2,-0.5);eyeSet(K2,1.25);mouth(K2,si,['k1'],t);Kg.userData.hs.forEach(h=>h.visible=!sit);
    // 자객
    standPose(J);const froz=t>=E.eye;J.rotation.y=-0.95;J.visible=t>=E.low;const up=ease((t-E.wide)/2.4);J.userData.arms[1].rotation.set(-1.5-1.25*up*(froz?0.92:1),0,-0.1);J.userData.arms[0].rotation.set(froz?-0.35:-1.4-1.2*up,0,froz?-0.15:0.45);if(t<E.wide){J.userData.arms[0].rotation.set(0.1,0,-0.25);J.userData.arms[1].rotation.set(-1.5,0,0.22);Sw.rotation.x=-0.05;J.rotation.y=-0.75}if(froz)J.userData.arms[1].rotation.set(-2.55,0,0.3);J.rotation.y=froz?-0.6:-0.95;Sw.rotation.set(1.55+0.35*up+(t<E.wide?0:Math.sin(t*30)*0.012),0,0);
    J.userData.head.rotation.set(0.22,-0.1,t>=E.huh?0.16:0);brow(J,t>=E.huh||t>=E.glad+0.4?-0.9:1);eyeSet(J,t>=E.glad?1.3*(t>=E.huh?blink(t*1.6,0.42):1):0.85);setFace(J,false);{const L=LN(si,'a1');const m=J.userData.mask;const e=(TM[si].env.a1||[])[Math.floor((t-LEAD-L[0])*30)]||0;m.scale.setScalar(1+0.02*e)}
    // 어둑 → "헐" 하는 순간 방이 환해짐
    {const w=ease((t-E.glad)/0.12),k=0.6+0.4*w;R.hm.color.set(lerpCol(0x8f9cff,0xd6d4f8,w));R.hm.intensity=1.6*k;R.d.color.set(lerpCol(0xb4c4ff,0xffe4d0,w));R.d.intensity=1.65*k;pl.forEach(p=>p.intensity=1.2+3.8*w);}
    updSpk(spk,t,[headPos(K2,0.35),headPos(K2,0.1)],sit&&t<E.huh?1:0);
    // 카메라 + 훅용 칼(0프레임부터 화면 안, 볼 옆까지 쑥)
    B.visible=t<E.low;gl.visible=false;
    if(t<E.low){const k=t/E.low;setCam(C,lerp3([0,2.95,1.95],[0,2.55,1.55],ease(k)),lerp3([0,0.95,0.36],[0,0.98,0.32],k),46);C.updateMatrixWorld();
      const P=(px,py,d)=>{const v=new THREE.Vector3(px/540-1,1-py/960,0.5).unproject(C).sub(C.position);const f=C.getWorldDirection(new THREE.Vector3());return v.multiplyScalar(d/v.dot(f)).add(C.position)};
      const q=ease(t/0.38),sh=t<0.5?Math.sin(t*70)*3:0,tip=P(760-115*q+20*k,915+85*q+sh,1.12),bs=P(1640-115*q+20*k,570+85*q+sh,0.9);const z=tip.clone().sub(bs).normalize(),f=C.getWorldDirection(new THREE.Vector3());const y=z.clone().cross(f).normalize(),x=y.clone().cross(z).normalize();
      B.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));B.scale.setScalar(0.95);B.position.copy(tip).addScaledVector(z,-1.32*0.95);
      const g=clamp01((t-0.3)/0.6),kk=Math.sin(g*Math.PI);gl.visible=kk>0.02;{const zz=0.75+0.55*g;B.updateMatrixWorld();gl.position.copy(B.localToWorld(new THREE.Vector3(0,0.07*Math.pow((zz-0.12)/1.2,2),zz)))}gl.scale.setScalar(0.01+0.17*kk)}
    else if(t<E.wide){const k=ease((t-E.low)/1.3),s=t-E.low,sh=s<0.25?Math.sin(s*95)*0.03*(1-s/0.25):0;setCam(C,lerp3([-0.25+sh,0.95,1.75],[-0.13,1.0,1.5],k),lerp3([1.02,1.8,0.1],[1.04,1.8,0.1],k),60)}
    else if(t<E.eye){const k=ease((t-E.wide)/3.2);setCam(C,lerp3([-0.15,3.0,5.4],[-0.05,2.85,4.6],k),lerp3([0.42,1.95,-0.2],[0.45,1.85,-0.1],k),50)}
    else if(!sit){const k=ease((t-E.eye)/0.6);setCam(C,lerp3([0,2.6,1.35],[0,2.4,1.15],k),[0,0.5,0.26],38)}
    else if(t<E.huh){const k=ease((t-E.sit)/1.5);setCam(C,lerp3([0.35,1.75,4.6],[0.35,1.7,4.1],k),[0.5,1.42,0.1],50)}
    else{const k=ease((t-E.huh)/0.8);setCam(C,lerp3([0.35,1.75,2.2],[0.42,1.75,1.9],k),[1.2,1.8,0.05],48)}
    flashCut(fl,t,t>=E.wide?(t>=E.sit?E.sit:9e9):E.low,0.35);caption(si,t);renderer.render(scene,C)};
};

// ===== 1. 앉아 봐 → 누가 시켰는데 → 뭔데뭔데 =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(6101);const scene=new THREE.Scene();nightRoom(scene,{h:1.25,d:1.0});
  const Kg=bed(scene,r);Kg.userData.p.visible=false;Kg.userData.hs.forEach(h=>h.visible=false);Kg.userData.Q.position.set(0,-0.1,0.62);
  const K=person(r,KING);scene.add(K);glossy(K);const J=person(r,JAG);scene.add(J);glossy(J);const Sw=holdSword(J,1);
  const C=cam(50),fl=div('flash'),ch=chip('암살 시작 1분 · 친해짐',230);vis(ch,false);const spk=sparkles(scene,6,r);spk.forEach(q=>q.s.userData.base=q.s.userData.base.map(v=>v*0.55));
  return t=>{setSky('#1a1c38','#33345a');const dn=ease((t-E.down)/0.25),lean=ease((t-E.two)/0.3),md=t>=E.mask,kc=t>=E.king;
    sitBed(K,-0.42+0.08*lean);K.position.z=0.35;K.rotation.y=0.35;const u=K.userData;u.head.rotation.set(-0.05,0.45,0.05*Math.sin(t*7));u.hip.position.y=0.36+0.03*Math.abs(Math.sin(t*8));setFace(K,true);brow(K,-0.5);eyeSet(K,(t>=E.two?1.3:1.15)*blink(t,0.2));mouth(K,si,['k2','k3','k4'],t);
    if(t>=E.pat&&t<E.down+0.1){u.arms[1].rotation.set(-0.75+0.42*Math.abs(Math.sin((t-E.pat)*15)),0,0.95);u.arms[0].rotation.set(-0.6,0,0.1)}else if(t<E.pat){const w=Math.sin(t*16)*0.2;u.arms[0].rotation.set(-1.3+w,0,-0.4);u.arms[1].rotation.set(-1.3-w,0,0.4)}
    if(t>=E.two){u.hip.rotation.x=0.24*lean;u.arms[0].rotation.set(-1.1,0,0.3);u.arms[1].rotation.set(-1.1,0,-0.3)}if(kc){K.rotation.y=0.1;u.head.rotation.set(-0.08,0.12,0);u.hip.position.y=0.36+0.06*Math.abs(Math.sin(t*14));u.arms[0].rotation.set(-1.9,0,0.3);u.arms[1].rotation.set(-1.9,0,-0.3)}
    // 자객: 엉거주춤 섰다가 앉음
    const v=J.userData;if(dn<=0){standPose(J);J.position.set(1.05,0,0.05);J.rotation.y=-0.8;v.arms[1].rotation.set(-1.3,0,-0.05);v.arms[0].rotation.set(0,0,-0.1);Sw.rotation.set(1.0,0,0);v.hip.rotation.x=0;v.head.rotation.set(0.15,-0.1,0.1)}
    else{sitBed(J,0.5-0.08*lean);J.position.z=0.35;J.position.y=0.12+0.5*(1-dn);J.rotation.y=-0.3;v.arms[1].rotation.set(-1.05,0,0.12);v.arms[0].rotation.set(-0.55,0,0.2);Sw.rotation.set(1.05-0.9,0.0,0);v.head.rotation.set(0,-0.3,0)}
    setFace(J,false);brow(J,-0.9);eyeSet(J,1.15*blink(t,0.55));mask(J,!md);sweat(J,t,t<E.two?1:0);if(!md)J.userData.mask.scale.setScalar(1);
    if(md){const s=t-E.mask;const lk=s<0.28?-0.03:s<0.55?0.03:-0.025;eyeSet(J,1.15,lk);v.head.rotation.y=s<0.28?-0.45:s<0.55?0.45:-0.4;if(s>0.55){v.hip.rotation.x=0.22;v.arms[0].rotation.set(-1.75,0,-0.05)}brow(J,-0.3);mouth(J,si,['a4'],t);if(t>=at(si,'a4',1.2))setFace(J,true)}else mouth(J,si,[],t);if(!md&&v.mo)v.mo.visible=false;
    updSpk(spk,t,[headPos(K,0.4),headPos(K,0.15)],kc?1:0);
    if(t<E.jag){const k=ease(t/2.7);setCam(C,lerp3([0.1,1.8,5.0],[0.12,1.7,4.5],k),[0.2,1.3,0.2],50)}
    else if(t<E.two){const k=ease((t-E.jag)/2);setCam(C,lerp3([0.35,1.35,2.5],[0.4,1.32,2.15],k),[0.52,1.1,0.35],46)}
    else if(t<E.mask-0.05){const k=ease((t-E.two)/1.1);setCam(C,lerp3([0,1.45,3.3],[0,1.42,3.0],k),[0,1.02,0.35],48)}
    else if(!kc){const k=ease((t-E.mask)/2);setCam(C,lerp3([0.1,1.45,3.15],[0.14,1.4,2.75],k),[0.12,1.08,0.4],46)}
    else{const k=ease((t-E.king)/1.2);setCam(C,lerp3([-0.25,1.4,2.75],[-0.28,1.36,2.35],k),[-0.32,1.2,0.4],46)}
    const co=t>=E.chip&&!kc;vis(ch,co);if(co)chipPop(ch,t,E.chip);flashCut(fl,t,kc?E.king:9e9,0.3);caption(si,t);renderer.render(scene,C)};
};

// ===== 2. 진짜 자자 → 근데 있잖아 → 해 뜸 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(6303);
  // A: 나란히 누움(위에서)
  const A=new THREE.Scene();const ah=new THREE.HemisphereLight(0xccd0ff,0x8a80a0,1.5);A.add(ah);const ad=new THREE.DirectionalLight(0xffe4d4,1.0);ad.position.set(-3,8,4);A.add(ad);floorP(A,14,14,'#a88858','#9f7f50',2,2);
  const Kg=sleeper(r,{...KING,q:[0xc8372f,0xe8c050]});Kg.position.set(-0.78,0,0);A.add(Kg);const Jg=sleeper(r,{p:person(r,JAG),kind:'x',q:[0x4a558a,0xc8372f]});Jg.position.set(0.78,0,0);A.add(Jg);const K=Kg.userData.p,J=Jg.userData.p;mask(J,false);glossy(K);glossy(J);
  {const s=sword();s.position.set(2.05,0.06,-0.5);s.rotation.set(0,0.12,Math.PI/2);A.add(s);const tr=meal('약과',rng(4));tr.position.set(-2.1,0,-0.7);tr.scale.setScalar(0.85);A.add(tr)}
  const Z=zzz(A,3,'#dff0ff',0.005);
  // B: 밤샘 수다 → 아침
  const B=new THREE.Scene();const R=nightRoom(B,{h:1.35,d:1.0});openDoors(R.ds,1);const moon=outside(B,false);const bg=bed(B,r);bg.userData.p.visible=false;bg.userData.hs.forEach(h=>h.visible=false);bg.userData.Q.position.set(0,-0.08,0.6);
  const K2=person(r,KING),J2=person(r,JAG);B.add(K2,J2);mask(J2,false);[K2,J2].forEach(p=>{glossy(p)});const dk=[person(r,KING),person(r,JAG)];dk.forEach(p=>{circles(p);B.add(p);glossy(p,false)});mask(dk[1],false);const bs=bed(B,r);bs.visible=false;const Sk=bs.userData.p;circles(Sk);
  const sn=[['떡',-1.35,0.9],['약과',1.35,1.0],['파전',-1.55,-0.4],['만두',1.6,-0.2]].map(([n,x,z],i)=>{const g=meal(n,rng(9+i));g.position.set(x,0,z);g.scale.setScalar(0.8);g.visible=false;B.add(g);return g});
  const C=cam(42),fl=div('flash'),ch=chip('잠든 시간 3초',230);vis(ch,false);
  return t=>{
    if(t<E.talk){const cl=t>=E.close,ke=t>=E.eye,jc=t>=E.jag;setSky('#4a4238','#4a4238');const dm=1-0.35*ease((t-E.close)/0.4)+0.15*ease((t-E.eye)/0.2);ah.intensity=1.55*dm;ad.intensity=1.0*dm;breathe(Kg,t);breathe(Jg,t,1);
      setFace(K,!ke);eyeSet(K,cl&&!ke?0.1:ke?1.3:blink(t),ke?0.035:0);brow(K,ke?-0.5:0);K.userData.head.rotation.y=ke?0.55*ease((t-E.king)/0.35):t<at(si,'a5')?0.25:0;mouth(K,si,['k5','k6'],t);if(ke)setFace(K,true);
      setFace(J,!jc);eyeSet(J,cl&&!jc?0.1:jc?1.45:blink(t,0.4),jc?-0.025:0);brow(J,jc?-0.6:0);J.userData.head.rotation.y=jc?-0.5*ease((t-E.jag)/0.12):0;mouth(J,si,['a5'],t);if(jc){J.userData.mo.visible=true;J.userData.mo.scale.set(1,0.7,0.4);J.userData.smile.visible=false}
      updZ(Z,t,-0.3,0.75,-0.95,cl&&!ke,0.7);
      if(t<E.eye){const k=ease(t/4.5);setCam(C,lerp3([0,6.7,3.1],[0,6.1,2.7],k),[0,0.4,-0.1],42)}
      else if(t<E.jag){const k=ease((t-E.eye)/1.3);setCam(C,lerp3([-0.78,2.9,0.75],[-0.72,2.6,0.5],k),[-0.72,0.5,-0.62],40)}
      else{setCam(C,[0.72,2.6-0.5*(t-E.jag),0.5],[0.74,0.5,-0.62],40)}
      renderer.render(A,C)}
    else{const day=t>=E.dawn,fo=t>=E.flop+0.22;setSky(day?'#ffd9a0':'#141a40',day?'#ffeccc':'#3c4480');R.hm.intensity=day?1.75:1.35;R.hm.color.set(day?0xfff0dc:0xd6d4f8);R.hm.groundColor.set(day?0xa08878:0xa88a88);R.d.color.set(day?0xffe0b0:0xffe4d0);R.d.intensity=day?1.4:1.35;
      const s=t-E.talk;moon.visible=!day;moon.position.set(-3.6+7.2*clamp01(s/(E.dawn-E.talk)),3.6+1.0*Math.sin(clamp01(s/2.4)*Math.PI),-30);
      K2.visible=J2.visible=!day;dk[0].visible=day&&!fo;dk[1].visible=day;bs.visible=fo;bg.visible=!fo;sn.forEach((g,i)=>g.visible=s>0.35+i*0.45);
      if(!day){const n=Math.floor(s/0.32),f=(s/0.32)%1;[K2,J2].forEach((p,i)=>{sitBed(p,i?0.52:-0.52);p.position.z=0.35;p.rotation.y=i?-0.6:0.6;const a=(n+i)%2===0,rr=((n*7+i*3)%5)/5;const u=p.userData;u.head.rotation.set(a?-0.12:0.05,i?-0.2:0.2,(rr-0.5)*0.35);u.hip.position.y=0.36+0.07*Math.sin(f*Math.PI)*(a?1:0.4);
          u.arms[0].rotation.set(a?-1.2-rr*1.4:-1.0,0,a?-0.5*rr:0.3);u.arms[1].rotation.set(a?-2.4+rr:-1.0,0,a?0.6*rr:-0.3);setFace(p,!a);brow(p,-0.5);eyeSet(p,a?1.2:((n%3)===0?0.13:1.2));mouth(p,si,[],t);if(a){u.mo.visible=true;u.mo.scale.set(1.1,0.35+0.75*Math.abs(Math.sin(s*22)),0.4);u.smile.visible=u.flat.visible=false}});
        const k=ease(s/2.4);setCam(C,lerp3([0,2.1,5.2],[0,2.0,4.7],k),[0,1.5,0.2],48)}
      else{const [a,b]=dk;const o=t>=E.oh,upk=ease((t-E.up)/0.18),d=t-E.dawn;[a,b].forEach((p,i)=>{sitBed(p,i?0.5:-0.5);p.position.z=0.35;p.rotation.y=i?-0.15:0.15;p.userData.head.rotation.set(0.12,i?-0.12:0.12,(i?-1:1)*0.16+0.03*Math.sin(t*2+i));p.userData.arms.forEach(q=>q.rotation.set(-0.35,0,0));setFace(p,false);brow(p,-0.7);eyeSet(p,0.42)});
        if(o){b.userData.head.rotation.set(-0.08,0,0);eyeSet(b,1.35);brow(b,-1);if(upk>0){standPose(b);b.position.set(0.95,0.62*(1-upk)*0.2,0.05);b.rotation.y=-0.2;b.userData.arms[0].rotation.set(-2.3,0,-0.55);b.userData.arms[1].rotation.set(-2.3,0,0.55);b.userData.hip.position.y=0.8+0.06*Math.sin(clamp01((t-E.up)/0.25)*Math.PI)}
          eyeSet(a,0.42,0.03)}mouth(b,si,['a6'],t);if(t>=E.flop){const q=ease((t-E.flop)/0.22);a.userData.hip.rotation.x=0.1-1.15*q;a.position.z=0.35+0.2*q;b.userData.arms.forEach((m,i)=>m.rotation.set(-0.2,0,i?0.12:-0.12));eyeSet(b,1.1*blink(t,0.3));brow(b,-0.4)}
        mouth(a,si,['k7'],t);if(fo){setFace(Sk,false);eyeSet(Sk,0.1);brow(Sk,-0.4);mouth(Sk,si,['k7'],t);breathe(bs,t);bs.userData.hs[0].position.y=0.66;const w=t-E.flop;Kf(bs,w)}
        if(t<E.up){const k=ease(d/1.5);setCam(C,lerp3([0,1.6,4.1],[0,1.5,3.6],k),[0,1.12,0.3],46)}else if(t<E.flop){setCam(C,[0.15,1.8,4.7],[0.2,1.4,0.2],50)}else{const k=ease((t-E.flop)/1.3);setCam(C,lerp3([0.1,2.5,3.9],[0.1,2.7,3.5],k),[0.3,1.0,0.25],48)}}
      renderer.render(B,C)}
    const co=t>=E.chip&&t<E.oh;vis(ch,co);if(co)chipPop(ch,t,E.chip);flashCut(fl,t,t>=E.dawn?E.dawn:t>=E.talk?E.talk:t>=E.jag?E.jag:9e9,t>=E.dawn?0.7:0.25);caption(si,t)};
};
function Kf(g,w){const h=g.userData.hs[1];h.position.set(0.3+0.12*Math.sin(w*14),0.78+0.05*Math.sin(w*7),-0.35)}

// ===== 3. 매일 밤 출근 =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(6404);const scene=new THREE.Scene();const R=nightRoom(scene,{h:1.35,d:1.1});const moon=outside(scene,false);moon.position.set(2.2,5.0,-30);
  const K=person(r,KING);scene.add(K);glossy(K);
  const V=[person(r,JAG),person(r,JAG),person(r,JP),person(r,JP),person(r,JP)];V.forEach((p,i)=>{glossy(p);scene.add(p);if(i<2)mask(p,i===0)});
  const it=[goguma(),bundle(),pillow(),pillow(0xe07f96),(()=>{const g=pillow(0x4f7fc4);return g})()];it.forEach((g,i)=>{V[i].userData.hip.add(g);g.position.set(0,0.3,0.5)});
  {const q=rbox(1.0,0.36,0.6,0.14,0xf0a0b8);q.position.set(0,0.52,0.52);V[3].userData.hip.add(q);const m=meal('떡',rng(3));m.scale.setScalar(0.62);m.position.set(0,0.28,0.55);V[4].userData.hip.add(m);it[4].position.set(0,-9,0)}
  const st=steam(scene,5);
  // 뒷벽(반대쪽 컷용)
  {const w=new THREE.Mesh(new THREE.PlaneGeometry(9,9),lamb(0xe9d6b0));w.rotation.y=Math.PI;w.position.set(0,4.5,5);scene.add(w);const ob=new THREE.Mesh(new THREE.PlaneGeometry(5.2,3.2),new THREE.MeshLambertMaterial({map:OBONG}));ob.rotation.y=Math.PI;ob.position.set(0,1.9,4.9);scene.add(ob)}
  // 칼의 근황: 곶감 걸이
  const D=new THREE.Scene();morning(D);{const f=new THREE.Mesh(new THREE.PlaneGeometry(12,8),lamb(0xd8b066));f.rotation.x=-Math.PI/2;D.add(f);const w=new THREE.Mesh(new THREE.PlaneGeometry(12,8),lamb(0xe9d6b0));w.position.set(0,4,-1);D.add(w);for(const x of[-1.75,1.75]){const c=new THREE.Mesh(new THREE.BoxGeometry(0.24,6,0.24),lamb(0x7a4a2c));c.position.set(x,3,-0.85);D.add(c);const k=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.1,0.5),lamb(0x5a3420));k.position.set(x*0.93,2.3,-0.6);D.add(k)}}
  const ds=sword();ds.scale.setScalar(2.5);ds.rotation.set(0,Math.PI/2,0);ds.position.set(-1.75,2.4,-0.42);D.add(ds);const per=[];for(let i=0;i<5;i++){const g=new THREE.Group();const x=-1.1+i*0.52;const l=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,1.35,6),lamb(0xcdb88a));l.position.y=-0.67;g.add(l);for(let j=0;j<3;j++){const p=ball(0.15,0.13,0.15,[0xe8743a,0xf08a3e,0xd8602e][(i+j)%3]);p.position.y=-0.38-j*0.4;g.add(p);const c=ball(0.07,0.025,0.07,0x6a7a3a);c.position.y=-0.26-j*0.4;g.add(c)}g.position.set(x,2.42,-0.38);D.add(g);per.push(g)}
  const C=cam(50),fl=div('flash'),c0=chip('암살 시도 2일째',230),ch=chip('칼 가져온 날 1일',230);vis(ch,false);const days=[2,5,10,30,100];
  return t=>{
    const sw=t>=E.sw,mm=t>=E.m0;const mi=mm?Math.min(3,Math.floor((t-E.m0)/E.dt)):-1,q=mm?t-E.m0-mi*E.dt:t-E.d0,cur2=mi+1;
    if(!sw){setSky('#141a40','#3c4480');openDoors(R.ds,ease(q/0.18));V.forEach((p,i)=>{p.visible=i===cur2;if(!p.visible)return;standPose(p);const k=pop((q-0.1)/0.3);p.position.set(0,-0.02,-3.75+0.55*k);p.rotation.y=0;hug(p);if(i===4)p.userData.arms[1].rotation.set(-1.15,0,-0.3);setFace(p,true);brow(p,-0.4);eyeSet(p,1.15);p.userData.hip.position.y=0.8+0.06*Math.abs(Math.sin(t*11));p.userData.head.rotation.z=0.09*Math.sin(t*8+i);if(i===0){eyeSet(p,0.13)}});
      it[0].rotation.y=0.2;updSteam(st,t,0.05,1.2,-2.7,cur2===0&&!(t>=E.king));st.forEach(q=>{q.material.opacity*=0.55;q.scale.multiplyScalar(0.7)});
      const rev=!mm&&t>=E.king;if(rev)V[0].visible=false;standPose(K);K.position.set(-0.05,0,-0.9);K.rotation.y=Math.PI;K.visible=true;setFace(K,false);brow(K,0.55);eyeSet(K,1.1*blink(t,0.1));glossy(K);const cr=K.userData;
      if(rev){const h=t<at(si,'k8',1.1);cr.arms[0].rotation.set(0.15,0,-0.75);cr.arms[1].rotation.set(0.15,0,0.75);cr.head.rotation.set(-0.08,0.08*Math.sin(t*6),h?0.1:-0.1);cr.hip.position.y=0.8+0.07*Math.abs(Math.sin(t*12));mouth(K,si,['k8'],t);const k=ease((t-E.king)/2.4);setCam(C,lerp3([0.35,1.75,-3.3],[0.2,1.7,-2.95],k),[-0.05,1.62,-0.9],46)}
      else{if(cr.mo)cr.mo.visible=false;cr.head.rotation.set(-0.05,0,0);cr.hip.position.y=0.8+(mm?0.08*Math.abs(Math.sin(t*13)):0);if(mm){cr.arms[0].rotation.set(-2.7,0,-0.4+0.15*Math.sin(t*20));cr.arms[1].rotation.set(-2.7,0,0.4-0.15*Math.sin(t*20))}K.position.set(-0.85,-0.3,0.3);setCam(C,lerp3([0.25,1.75,2.6],[0.2,1.72,2.3],ease(q/0.8)),[0.05,1.62,-3],50)}
      renderer.render(scene,C)}
    else{setSky('#e9d6b0','#e9d6b0');const s=t-E.sw;per.forEach((g,i)=>{g.rotation.z=0.05*Math.sin(t*2.6+i*0.5)});const k=ease(s/2.4);setCam(C,lerp3([-1.0,2.35,2.5],[-0.2,2.3,6.3],ease(s/0.75)),lerp3([-1.0,2.35,-0.5],[-0.2,2.05,-0.5],ease(s/0.75)),46-2*k);renderer.render(D,C)}
    vis(c0,!sw);if(!sw){c0.textContent=`암살 시도 ${days[cur2]}일째`;chipPop(c0,mm?q+0.02:t,mm?0:E.chip0)}const co=t>=E.chip;vis(ch,co);if(co)chipPop(ch,t,E.chip);
    flashCut(fl,t,sw?E.sw:9e9,0.3);caption(si,t)};
};

// ===== 4. 대감 난입 → 나만 빼고? → 365일째 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(6505);
  const A=new THREE.Scene();const R=nightRoom(A,{h:1.35,d:1.15,dc:0xffe0c4});const ds=R.ds;outside(A,false);const bg=bed(A,r);bg.userData.p.visible=false;bg.userData.hs.forEach(h=>h.visible=false);bg.userData.Q.position.set(0,-0.08,0.6);
  const K=person(r,KING),J=person(r,JP);[K,J].forEach(p=>{A.add(p);glossy(p)});const sna=[ball(0.09,0.075,0.09,0xffffff),ball(0.09,0.075,0.09,0xf7b8c8)];[K,J].forEach((p,i)=>{p.userData.hip.add(sna[i])});
  const tr=meal('떡',rng(2));tr.position.set(0,0.12,1.0);tr.scale.setScalar(0.62);A.add(tr);
  const Dg=person(r,DAE);beard(Dg.userData.head);frown(Dg);Dg.scale.setScalar(1.1);A.add(Dg);glossy(Dg,false);const ck=[-1,1].map(s=>{const c=ball(0.085,0.075,0.05,0xf0b8a0);c.position.set(s*0.14,0.135,0.18);Dg.userData.head.add(c);c.visible=false;return c});
  const sol=[[-1.15,-2.7],[1.15,-2.7],[-0.62,-4.0],[0.62,-4.0],[-1.5,-4.6],[1.5,-4.6]].map(([x,z],i)=>{const p=person(r,{kind:'reb'});A.add(p);let tc=null,sw=null;if(i<2)tc=torch(A,0,0,0,true,0.9);else sw=holdSword(p,1);return {p,x,z,tc,sw,ph:r()*6}});
  const deb=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(0.08+r()*0.1,0.05,0.4+r()*0.5),lamb(i%3?0x7a4a2c:0xf6e9c6));A.add(m);deb.push({m,x:(r()-0.5)*2,y:0.6+r()*2,vx:(r()-0.5)*5,vy:1+r()*2.5,vz:0.6+r()*1.2,s:r()*9})}
  // B: 한 줄로 누운 다 같이
  const B=new THREE.Scene();const bh=new THREE.HemisphereLight(0xc4caff,0x7a7090,1.55);B.add(bh);const bd=new THREE.DirectionalLight(0xffe8d0,0.9);bd.position.set(-3,8,4);B.add(bd);floorP(B,30,30,'#b89860','#ae8e58',5,5);
  const spec=[{o:{kind:'reb'},q:QC[2]},{o:JP,q:[0x4a558a,0xc8372f]},{o:KING,q:[0xc8372f,0xe8c050]},{o:DAE,q:[0x8b5ac0,0xf6d86a]},{o:{kind:'reb'},q:QC[4]}];const front=spec.map((s,i)=>{const p=person(r,s.o);if(i===3)beard(p.userData.head);const g=sleeper(r,{p,kind:s.o.kind==='king'?'king':'x',q:s.q});g.position.set((i-2)*1.62,0,0);B.add(g);setFace(p,true);eyeSet(p,0.1);return g});
  const poses=[[],[],[]],heads=front.map(g=>[g.position.x,-0.8]);for(const j of[-2,-1,1,2,3])for(let i=0;i<9;i++){const x=(i-4)*1.62,z=j*2.95;poses[(i+j+6)%3].push([x,z]);heads.push([x,z-0.8])}for(const i of[-2,-1,5,6]){const x=(i-2)*1.62;poses[(i+6)%3].push([x,0]);heads.push([x,-0.8])}
  poses.forEach((P,c)=>{const g=sleeper(rng(41+c),{p:person(rng(51+c),{kind:'reb',skin:SKIN[c]}),kind:'x',q:QC[(c*2+1)%5]});setFace(g.userData.p,true);eyeSet(g.userData.p,0.1);inst(B,g,P)});
  const emb=[];B.traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial&&o.material.map){emb.push(o.material)}});
  const eyG=heads.map(([x,z],i)=>{const g=new THREE.Group();for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.CircleGeometry(0.085,24),new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}));w.position.set(s*0.105,0,0);w.renderOrder=30;g.add(w);const b=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0x14141c,depthTest:false,transparent:true}));b.position.set(s*0.105,-0.01,0);b.renderOrder=31;g.add(b)}g.rotation.x=-Math.PI/2;g.position.set(x,0.62,z);g.visible=false;B.add(g);return g});
  const C=cam(50),fl=div('flash'),ch=chip('암살 시도 365일째 · 성공 0번',230);ch.style.fontSize='54px';vis(ch,false);const dm=div('dim'),e1=div('end1 out','다음 조선시대편은?'),e2=div('end2 out','팔로우하고 기다려 주세요');
  return t=>{
    if(t<E.row){setSky('#232a52','#4a4470');
      [1,2].forEach((i,j)=>{const s=j?1:-1,d=ds[i],k=clamp01(t/0.45);d.position.set(s*(0.64+1.5*k),k>=1?0.05:0,-2.9+0.9*k);d.rotation.set(-1.52*ease(k),s*0.25*k,s*0.35*k)});
      deb.forEach(q=>{const T=Math.min(t,1.6);let y=Math.max(0.04,q.y+q.vy*T-4.9*T*T);const g=y<=0.05;q.m.position.set(q.x+q.vx*Math.min(T,0.75),y,-2.6+q.vz*Math.min(T,0.75)*0.7);q.m.rotation.set(g?0:q.s+T*8,q.s,g?0:T*6)});
      const lip=t>=E.lip,kc=t>=E.king,shy=t>=E.shy,rn=clamp01(t/0.5);
      const u=Dg.userData;standPose(Dg);Dg.position.set(0,0,-6+4.35*ease(rn));if(rn<1)walkPose(Dg,t*13,0.6);else{u.arms[1].rotation.set(-1.55+0.05*Math.sin(t*26)*(t<E.froze?1:0),0,-0.05);u.arms[0].rotation.set(0.15,0,-0.7)}Dg.rotation.y=0;setFace(Dg,false);brow(Dg,1);eyeSet(Dg,1);u.head.rotation.set(0.1,0,0);glossy(Dg,lip);ck.forEach(c=>c.visible=lip&&!shy);u.fr.visible=false;
      if(lip){brow(Dg,-1);eyeSet(Dg,1.25,shy?-0.02:0,-0.012);u.arms[0].rotation.set(-0.75,0,0.42);u.arms[1].rotation.set(-0.75,0,-0.42);u.head.rotation.set(0.14,shy?-0.35:0.18,shy?0.14:-0.08);u.hip.rotation.y=shy?0.1*Math.sin(t*6):0;u.flat.visible=false;u.fr.visible=!shy;if(shy)setFace(Dg,true)}
      mouth(Dg,si,['d1','d2','d3'],t);if(u.mo.visible)u.fr.visible=false;
      sol.forEach((q,i)=>{const p=q.p;standPose(p);const k=clamp01((t-0.08-i*0.03)/0.55);const z=q.z-4*(1-ease(k));if(k<1)walkPose(p,t*13+q.ph,0.6);p.position.set(q.x,0,z);setFace(p,false);brow(p,lip?-0.8:0.9);eyeSet(p,1,lip?0.02*Math.sin(t*3+i):0);if(q.sw){p.userData.arms[1].rotation.x=lip?-0.2:-2.5;q.sw.rotation.x=0.6}else{p.userData.arms[1].rotation.x=-1.5;q.tc.position.set(q.x+(i%2?0.38:-0.38),1.75,z+0.55);flick(q.tc,t)}});
      // 이불 위 둘: 간식 먹다 얼음
      [K,J].forEach((p,i)=>{const w=p.userData,s=i?1:-1;sitBed(p,s*0.56);p.position.z=0.55;p.rotation.y=-s*0.2;const eat=t<E.d1-0.05;w.arms[0].rotation.set(-1.75,0,0.42);w.arms[1].rotation.set(-1.75,0,-0.42);sna[i].position.set(0,0.78+0,0.42);sna[i].visible=!kc;setFace(p,eat);brow(p,-0.9);eyeSet(p,eat?1:1.4*blink(t,0.3+i*0.1),t<E.froze?0:-s*0.02);w.head.rotation.set(0,-s*(t<E.froze?0:0.35),0);if(i)mouth(p,si,[],t)});
      if(kc){const w=K.userData;setFace(K,true);brow(K,-0.5);K.rotation.y=0.5;w.head.rotation.set(-0.12,0.3,0.06*Math.sin(t*8));eyeSet(K,1.25);w.arms[1].rotation.set(-0.7+0.42*Math.abs(Math.sin((t-E.king)*14)),0,0.75);w.arms[0].rotation.set(-1.9+0.25*Math.sin(t*14),0,-0.35);setFace(J,true)}mouth(K,si,['k9'],t);
      if(t<E.froze){const k=ease(t/0.6),z=ease((t-E.d1-0.9)/1.2),sh=t<0.4?Math.sin(t*85)*0.07*(1-t/0.4):0;setCam(C,lerp3(lerp3([sh,2.1,6.2],[0,1.95,5.0],k),[0,1.9,3.6],z),lerp3([0,1.35,-0.6],[0,1.62,-1.4],z),50)}
      else if(t<E.lip){const k=ease((t-E.froze)/0.7);setCam(C,lerp3([0,1.35,3.1],[0,1.32,2.85],k),[0,1.05,0.4],50)}
      else if(t<E.king){const k=ease((t-E.lip)/1.4);setCam(C,lerp3([0,2.0,0.75],[0,1.98,0.35],k),[0,1.8,-1.65],44)}
      else if(!shy){const k=ease((t-E.king)/1.2);setCam(C,lerp3([-0.1,1.5,3.7],[-0.1,1.5,3.45],k),[-0.12,1.15,0.2],48)}
      else{const k=ease((t-E.shy)/1.5);setCam(C,lerp3([0.1,1.95,0.95],[0.1,1.95,0.7],k),[0,1.68,-1.65],46)}
      renderer.render(A,C)}
    else{const off=ease((t-E.off)/0.12),k0=1-0.93*off;bh.intensity=1.55*k0;bd.intensity=0.9*k0;setSky(off>0.5?'#050510':'#6a5a48',off>0.5?'#050510':'#6a5a48');
      emb.forEach(m=>m.color.setScalar(Math.max(0.12,k0)));front.forEach((g,i)=>{breathe(g,t,i)});updEyes();
      function updEyes(){eyG.forEach((g,i)=>{const kg=i===2,t0=kg?E.say-0.12:E.eyes+((i*37)%11)*0.018;const on=t>=t0&&off>0.9;g.visible=on;if(on){const b=((t*0.4+i*0.137)%1)<0.035?0.12:1;const k=pop((t-t0)/0.18);g.scale.set(k,k*b,k)}})}
      if(t<E.off){const k=ease((t-E.row)/5.5);setCam(C,lerp3([0,6.4,3.1],[0,9.4,4.6],k),lerp3([0,0.4,-0.35],[0,0.3,0.25],k),46)}
      else if(t<E.eyes){setCam(C,[0,4.6,2.0],[0,0.4,-0.45],42)}
      else{const k=ease((t-E.eyes)/1.3);setCam(C,lerp3([0,6.4,3.0],[0,11.2,5.2],k),lerp3([0,0.4,-0.4],[0,0.3,0.2],k),46)}
      renderer.render(B,C)}
    const co=t>=E.chip&&t<E.off;vis(ch,co);if(co)chipPop(ch,t,E.chip);const en=t>=E.end;[dm,e1,e2].forEach(e=>vis(e,en));if(en){dm.style.opacity=0.45*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    flashCut(fl,t,t<0.2?0:t>=E.row&&t<E.off?E.row:9e9,t<0.2?0.8:0.3);caption(si,t);if(en){const c=ui.querySelector('.cap');if(c)c.style.opacity=0}};
};
// ===== 커버 =====
S[5]=()=>{ui.classList.add('cover');const r=rng(6101);const scene=new THREE.Scene();nightRoom(scene,{h:1.3,d:1.15});const g=bed(scene,r);g.userData.p.visible=false;g.userData.hs.forEach(h=>h.visible=false);g.userData.Q.position.set(0,-0.05,0.62);const K=person(r,KING),J=person(r,JAG);scene.add(K,J);glossy(K);glossy(J);const Sw=holdSword(J,1);const C=cam(50);titleUI();const gl=gleam(scene);
  return t=>{setSky('#12142c','#2a2a4a');sitBed(K,-0.42);K.position.z=0.55;K.rotation.y=0.35;setFace(K,true);brow(K,-0.5);eyeSet(K,1.3);K.userData.arms[0].rotation.set(-1.7,0,-0.6);K.userData.arms[1].rotation.set(-1.5,0,0.5);K.userData.head.rotation.set(-0.1,0.2,0.08);mouth(K,0,[],0);K.userData.mo.visible=true;K.userData.mo.scale.set(1.3,1.1,0.4);K.userData.smile.visible=false;
    standPose(J);J.position.set(0.72,0,-0.1);J.rotation.y=-0.75;J.userData.arms[1].rotation.set(-1.3,0,-0.05);J.userData.arms[0].rotation.set(0,0,-0.1);Sw.rotation.set(0.5,0,0);brow(J,-1);mask(J,true);eyeSet(J,1.35);sweat(J,0.4,1);setCam(C,[0.05,1.45,4.1],[0.14,1.85,0],50);scene.updateMatrixWorld();const v=new THREE.Vector3(0,0.065,1.27);Sw.localToWorld(v);gl.position.copy(v);gl.scale.setScalar(0.28);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
window.TXT_=n=>TXT[n].map(x=>Array.isArray(x)?x[0]:x);window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
