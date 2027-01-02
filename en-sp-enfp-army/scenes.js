// ===== 0. 전원, 기상!! → 질문 있는 사람!! 저요!! → 여자친구 있어요? → 3시간 연애 강의 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(9101);const scene=new THREE.Scene();const B=barrack(scene);const FO=new THREE.Group();scene.add(FO);for(const s of[-1,1])for(let i=0;i<6;i++)fold(FO,s*2.9,-5.6+i*1.4);
  const J=mil(scene,r,{jo:true,skin:0xebb995});const TR=[];for(const s of[-1,1])for(let i=0;i<8;i++){const p=mil(scene,rng(20+i+(s>0?10:0)),TRS[(i+2+(s>0?2:0))%5]);TR.push({p,s,z:-5.2+i*1.05,i})}
  const H=TR.find(q=>q.s<0&&q.i===3).p,HZ=-5.2+3*1.05;const D1=dust(scene,8),sp=sparkles(scene,8,r);
  // 연애 강의
  const WB=whiteboard(scene,{w:2.95,h:1.95,base:1.45});WB.position.set(0.6,0,-5.9);{const u=WB.userData,x=u.ctx,w=u.c.width,h=u.c.height;x.fillStyle='#fdfdf9';x.fillRect(0,0,w,h);x.textAlign='center';x.fillStyle='#22304a';x.font=`900 84px ${FONT}`;x.fillText("Sarge's Love Story",w/2,112);x.fillStyle='#e23a34';x.font=`900 56px ${FONT}`;x.fillText('Part 1 of 5: First Meet',w/2,200);
    const P=[['Meet',130,'#3f9bd8'],['Flirt',385,'#f0a63a'],['Ask',640,'#ff6f9a'],['…',895,'#8a90a0']];x.strokeStyle='#22304a';x.lineWidth=10;P.forEach(([n,X,c],k)=>{if(k<3){x.beginPath();x.moveTo(X+92,390);x.lineTo(X+160,390);x.stroke();x.beginPath();x.moveTo(X+140,370);x.lineTo(X+164,390);x.lineTo(X+140,410);x.stroke()}x.fillStyle=c;x.beginPath();x.arc(X,390,84,0,7);x.fill();x.fillStyle='#fff';x.font=`900 44px ${FONT}`;x.fillText(n,X,408)});
    x.fillStyle='#ff5a7a';x.font='90px sans-serif';x.fillText('♥',120,590);x.fillText('♥',900,600);x.fillStyle='#22304a';x.font=`900 56px ${FONT}`;x.fillText('※ She turns around here',w/2,590);u.tex.needsUpdate=true}
  const ST=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.9,8),smooth(0x8a5a34));ST.position.set(0,-0.95,0.12);ST.rotation.x=0.25;J.userData.arms[0].add(ST);
  const BW=new THREE.Mesh(new THREE.BoxGeometry(9,5.2,0.1),lamb(0xe9dcc4));BW.position.set(0,2.6,7.5);scene.add(BW);const NT=new THREE.Mesh(new THREE.PlaneGeometry(3.4,0.7),SIGN('QUIET','#4f6b45','#fff',1024,210,140));NT.rotation.y=Math.PI;NT.position.set(0,3.6,7.4);scene.add(NT);
  const LC=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++){const p=mil(scene,rng(90+a*4+c),{...TRS[(a*3+c)%5]});LC.push({p,x:(c-1.5)*0.82+(a%2?0.3:-0.05),z:-3.3+a*0.95,a,c})}
  const C=cam(54),T=titleUI(),fl=div('flash'),tEnd=endOf(si,'n1',0.08),c1=chip('47 hands up',300),c3=chip('3 hours later',230),c2=chip('1 question · 3-hr answer',230);[c1,c2].forEach(c=>{c.style.fontSize='84px';c.style.padding='14px 44px';c.style.background='#ffe14d';c.style.color='#3a2a00'});c2.style.fontSize='62px';c3.style.fontSize='80px';
  return t=>{setSky('#cfe6ff','#f4f8ff');titleAnim(T,t,tEnd);const op=t<E.cut?ease(t/0.1):0;B.D[0].rotation.y=1.9*op;B.D[1].rotation.y=-1.9*op;
    const lec=t>=E.cut,yo=t>=E.yo;B.sg.visible=false;rst(J);const u=J.userData,h=H.userData;WB.visible=lec;ST.visible=lec;FO.visible=true;LC.forEach(q=>q.p.visible=lec);TR.forEach(q=>q.p.visible=!lec);
    if(!lec){TR.forEach(q=>{const p=q.p;rst(p);const k=ease((t-E.up-q.i*0.03)/0.34);p.rotation.y=-q.s*Math.PI/2;p.position.set(q.s*(2.0-0.72*k),0.44*(1-k)+0.5*Math.sin(k*Math.PI),q.z);if(k<0.5){sitPose(p);eyeSet(p,t<0.16?0.1:1.5)}else{atten(p);eyeSet(p,1.3*blink(t,q.i*0.17+q.s))}brow(p,-0.5);
        if(yo){const g=ease((t-E.yo-((q.i*7)%5)*0.018)/0.13),w=Math.sin(t*17+q.i*1.7+q.s);p.rotation.y=-q.s*(Math.PI/2-0.55);p.userData.arms[1].rotation.set(-2.95*g,0,0.12+0.1*w*g);p.position.y=0.09*Math.abs(Math.sin(t*9+q.i))*(t<E.h8?1:0);p.userData.hip.rotation.x=0.12*g;setFace(p,true);eyeSet(p,1.35);brow(p,-0.9);if(t<E.h8){const m=p.userData;if(!m.mo)mouth(p,si,[],t);m.mo.visible=true;m.mo.scale.set(1.15,0.9+0.3*w,0.4);m.smile.visible=false}}else if(t>1.4)sweat(p,t,q.i%2);if(yo)sweat(p,t,0)});
      if(t<E.walk){J.position.set(0,0,-6.3+0.3*ease(t/0.3));shoutA(J,t,si,['k1'],false)}
      else if(t<E.k2){const k=clamp01((t-E.walk)/(E.k2-E.walk));J.position.set(0,0,-6.0+4.0*k);walkPose(J,(t-E.walk)*6.5,0.5);brow(J,1);eyeSet(J,0.85);u.head.rotation.y=0.5*Math.sin((t-E.walk)*2.3)}
      else{J.position.set(0,0,-2.0);if(!yo)shoutA(J,t,si,['q1']);else if(t<E.jo){brow(J,-0.9);eyeSet(J,1.5);u.hip.rotation.x=-0.1;u.head.rotation.y=0.45*Math.sin((t-E.yo)*7);u.arms.forEach((a,i)=>a.rotation.set(-0.5,0,(i?1:-1)*0.5))}
        else{const k=ease((t-E.soft)/0.35);brow(J,1-1.9*k);const g=t-E.jo;eyeSet(J,0.95+0.15*k,t<at(si,'q2')?0.028*Math.sin(g*6):-0.02,k*0.008);u.head.rotation.set(0.07*k,-0.16*k,0.1*k);cheek(J,0.45*k);setFace(J,k>0.5);u.arms[0].rotation.set(0.15,0,-0.12);u.arms[1].rotation.set(-2.72*k,0,0.3*k-0.45*k+0.04*Math.sin(t*13));mouth(J,si,['q2'],t)}}
      if(t>=E.h8&&t<E.jo){H.rotation.y=Math.PI/2-0.3;h.arms[1].rotation.set(-2.95,0,0.1+0.05*Math.sin(t*12));setFace(H,true);eyeSet(H,1.4*blink(t,0.35));mouth(H,si,['h8'],t)}}
    else{J.position.set(-1.3,0,-5.3);J.rotation.y=0.3;u.arms[0].rotation.set(-0.3,0,-0.3);happy(J,false);brow(J,-0.9);eyeSet(J,1.25*blink(t,0.5));setFace(J,true);
      const hit=ease((t-at(si,'q3',0.85))/0.12);u.arms[1].rotation.set(-1.0,0,0.4+0.25*Math.sin(t*9));if(t<E.re){u.hip.position.y=0.8+0.04*Math.abs(Math.sin(t*10));u.head.rotation.y=-0.35*hit;u.hip.rotation.y=-0.3*hit;u.arms[0].rotation.set(-1.9*hit-0.3,0,-0.35)}else{happy(J,true);u.arms[0].rotation.set(-1.5,0,-0.5);u.arms[1].rotation.set(-2.3,0,0.7+0.2*Math.sin(t*10))}mouth(J,si,['q3'],t);
      LC.forEach(({p,x,z,a,c})=>{rst(p);p.position.set(x,0,z);p.rotation.y=Math.PI;kneel(p,0);const v=p.userData;v.hip.position.y=0.36;const w=t>=E.re;v.hip.rotation.x=0.05;v.arms.forEach((m,i)=>m.rotation.set(-0.7,0,(i?-1:1)*0.25));if(w){const q=t-E.re-(a+c)*0.02;v.hip.position.y=0.36+0.12*Math.max(0,Math.sin(clamp01(q/0.25)*Math.PI));eyeSet(p,1.6);brow(p,-1);if(!v.mo)mouth(p,si,[],t);v.mo.visible=true;v.mo.scale.set(0.9,1.25+0.1*Math.sin(t*20+c),0.4);v.smile.visible=v.flat.visible=false;v.hip.position.x=0.01*Math.sin(t*40+c)}else v.head.rotation.x=-0.12});}
    BW.visible=NT.visible=t>=E.re&&t<E.bk;updDust(D1,t-0.02,0,-6.4,0,1.2,t<1);
    const s=t<0.4?Math.sin(t*95)*0.07*(1-t/0.4):0,s2=shake(t,[at(si,'q1'),at(si,'yo')],0.05);const hh=t>=E.h8&&t<E.jo;updSpk(sp,t,[{x:-0.95,y:1.95,z:HZ-0.33},{x:-0.95,y:1.9,z:HZ+0.36}],hh?1:0);sp.forEach(q=>q.s.scale.multiplyScalar(0.4));
    if(t<E.walk){const k=ease(t/1.3);setCam(C,lerp3([s,1.9+s,1.2],[0,1.95,-0.4],k),[0,2.42,-6.5],54)}
    else if(t<E.k2){const k=ease((t-E.walk)/(E.k2-E.walk));setCam(C,lerp3([0,1.7,-1.5],[0,1.6,0.9],k),lerp3([0,2.3,-6.6],[0,2.1,-2.6],k),54)}
    else if(!yo){setCam(C,[0.08+s2,1.4,-0.1],[0,1.78,-2],52)}
    else if(t<E.h8){const k=ease((t-E.yo)/0.5);setCam(C,lerp3([s2,2.0,1.6],[s2,2.5,3.3],k),[0,1.95,-2.2],54)}
    else if(hh){const k=ease((t-E.h8)/1.8);setCam(C,lerp3([0.0,1.66,HZ+0.75],[-0.15,1.68,HZ+0.58],k),[-1.25,1.84,HZ],52)}
    else if(!lec){const k=ease((t-E.jo)/2.2);setCam(C,lerp3([0.14,1.62,-0.35],[0.06,1.66,-0.55],k),[-0.03,1.84,-2],50)}
    else if(t<E.re){const k=ease((t-E.cut)/2);setCam(C,lerp3([0.25,2.45,2.3],[0.25,2.35,1.5],k),[0.25,2.0,-5.6],52)}
    else if(t<E.bk){const k=ease((t-E.re)/1.2);setCam(C,lerp3([0,1.75,-6.5],[0,1.65,-6.0],k),[0,1.25,-2.6],52)}
    else{const k=ease((t-E.bk)/1.3);setCam(C,lerp3([0.25,2.4,1.5],[0.25,2.5,2.2],k),[0.25,2.15,-5.6],52)}
    if(hh||(t>=E.jo&&!lec))J.visible=!hh;else J.visible=!(t>=E.re&&t<E.bk);WB.visible=lec&&!(t>=E.re&&t<E.bk);if(hh)TR.forEach(q=>{q.p.visible=q.s<0});
    const o1=t>=E.chip&&t<E.h8;vis(c1,o1);if(o1)chipPop(c1,t,E.chip);const o3=lec&&t<E.re;vis(c3,o3);if(o3)chipPop(c3,t,E.cut+0.05);const o2=t>=E.c2;vis(c2,o2);if(o2)chipPop(c2,t,E.c2);
    flashCut(fl,t,lec?E.cut:0,0.35);caption(si,t);renderer.render(scene,C)};
};

// ===== 1. 취침!! → …자? 아니 → …무슨 얘기 했는데? =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(9202);const scene=new THREE.Scene();const AM=new THREE.Group();
  const hm=new THREE.HemisphereLight(0xfffaf0,0xb09a86,1.7),dl=new THREE.DirectionalLight(0xfff2dc,1.25);dl.position.set(2.5,7,7);scene.add(hm,dl);const pl=new THREE.PointLight(0xffdf9a,0,9,1.2);scene.add(pl);
  // 침상
  const W=new THREE.Group();scene.add(W);{wood(W,0,-0.05,0,12,0.1,9,'#d9a878','#cf9c6a',5,4);const w=new THREE.Mesh(new THREE.BoxGeometry(12,6,0.1),lamb(0xf3ead6));w.position.set(0,3,-3.0);W.add(w);const lo=new THREE.Mesh(new THREE.BoxGeometry(12,1.2,0.12),lamb(0xb7cfae));lo.position.set(0,0.6,-2.98);W.add(lo);
    for(const x of[-2.9,2.9]){const q=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.5),basic(0x2c3a78));q.position.set(x,3.3,-2.94);W.add(q);W['q'+(x>0?1:0)]=q;const f=new THREE.Mesh(new THREE.BoxGeometry(0.07,1.6,0.05),lamb(0xffffff));f.position.set(x,3.3,-2.92);W.add(f)}}
  const dr=new THREE.Group();{const m=new THREE.Mesh(new THREE.BoxGeometry(1.5,2.9,0.08),lamb(0x6f8f78));m.position.set(0.75,1.45,0);dr.add(m);dr.position.set(-0.75,0,-2.9);W.add(dr);const hole=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.9),basic(0xffedb8));hole.position.set(0,1.45,-2.93);W.add(hole);W.hole=hole}
  const sw=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.3,0.06),lamb(0xffffff));sw.position.set(1.25,1.75,-2.9);W.add(sw);
  const SL=[-1,0,1,2].map((i,k)=>{const x=(i-0.5)*1.5;const s=sleeper(rng(30+k),{p:mil(null,rng(30+k),{...TRS[[2,0,1,3][k]],pj:true}),q:[[0x8a9c6a,0xe9e2c8],[0x7f9bb8,0xe9e2c8]][k%2]});s.position.set(x,0,0);W.add(s);return s});const A=SL[1],M=SL[2];
  const J=mil(W,r,{jo:true,skin:0xebb995});const to=new THREE.Group();{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.045,0.3,14),smooth(0x33363c));b.rotation.x=Math.PI/2;to.add(b);const h=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.06,0.1,16),smooth(0x33363c));h.rotation.x=Math.PI/2;h.position.z=0.18;to.add(h);const l=new THREE.Mesh(new THREE.CircleGeometry(0.08,20),basic(0xfff3c0));l.position.z=0.235;to.add(l);const g=glowSprite('rgba(255,236,170,1)',0.9);g.position.z=0.3;to.add(g);to.position.set(0,-0.64,0.05);to.rotation.x=Math.PI/2;J.userData.arms[1].add(to)}
  const zs=zzz(W,4);const spot=glowSprite('rgba(255,236,170,1)',2.6);spot.material.depthTest=false;W.add(spot);
  // 새벽 수다
  const N=new THREE.Group();scene.add(N);N.position.set(60,0,0);{wood(N,0,-0.05,0,12,0.1,9,'#d9a878','#cf9c6a',5,4);const w=new THREE.Mesh(new THREE.BoxGeometry(12,6,0.1),lamb(0xf3ead6));w.position.set(0,3,-3.0);N.add(w);const lo=new THREE.Mesh(new THREE.BoxGeometry(12,1.2,0.12),lamb(0xb7cfae));lo.position.set(0,0.6,-2.98);N.add(lo);const q=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.6),basic(0x6f8fe0));q.position.set(0,3.35,-2.94);N.add(q);const f=new THREE.Mesh(new THREE.BoxGeometry(0.07,1.7,0.05),lamb(0xffffff));f.position.set(0,3.35,-2.92);N.add(f)}
  const J2=mil(N,rng(5),{jo:true,skin:0xebb995}),pw=pillow(0xff9ab0);J2.userData.hip.add(pw);pw.position.set(0,0.3,0.36);const G=[[-0.98,-0.75,0.6,0],[0.98,-0.75,-0.6,1],[-1.12,0.35,1.2,2],[1.12,0.35,-1.2,3]].map(([x,z,ry,k])=>{const p=mil(N,rng(40+k),{...TRS[k],pj:true});p.position.set(x,0,z);p.rotation.y=ry;const q=rbox(0.95,0.5,0.95,0.25,[0x8a9c6a,0x7f9bb8,0xd98c8c,0xe0c070][k]);q.position.set(x,0.2,z);N.add(q);return p});
  const lamp=glowSprite('rgba(255,226,150,1)',1.1);lamp.position.set(0,0.35,0.55);N.add(lamp);{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.13,0.26,16),smooth(0x33363c));b.position.set(0,0.13,0.55);N.add(b);const l=ball(0.1,0.06,0.1,0xfff3c0);l.material=basic(0xfff3c0);l.position.set(0,0.28,0.55);N.add(l)}
  const C=cam(50),fl=div('flash'),c0=chip('PM 10:00',230),c1=chip('Lights out 10 PM → 4:12 AM',230);[c0,c1].forEach(c=>c.style.fontSize='56px');
  return t=>{const am=t>=E.am,off=t>=E.off;W.visible=!am;N.visible=am;const bang=t>=E.bang;
    if(am){hm.color.set(0xd8dcff);hm.intensity=1.25;dl.intensity=0.7;dl.color.set(0xffe2b8);pl.intensity=2.2;pl.position.set(60,1.3,1.2);setSky('#3b4680','#6a78c0')}
    else if(off){hm.color.set(0xb9c4ff);hm.intensity=bang?1.05:0.98;dl.color.set(0xaebcff);dl.intensity=0.55;pl.intensity=bang?3:0;pl.position.set(0,2.6,t<E.sit?0.6:0.8);setSky('#0f1436','#3b4680')}
    else{hm.color.set(0xfffaf0);hm.intensity=1.7;dl.color.set(0xfff2dc);dl.intensity=1.25;pl.intensity=0;setSky('#f4f8ff','#fff')}
    if(!am){rst(J);const u=J.userData;dr.rotation.y=bang&&t<E.sit?-1.9*ease((t-E.bang)/0.1):0;W.hole.visible=bang;
      to.visible=bang;
      if(!off){J.visible=true;J.position.set(0.72,0,-2.35);J.rotation.y=0.05;shoutA(J,t,si,['k4'],false);u.arms[0].rotation.set(0.2,0,-0.75);u.arms[1].rotation.set(0.2,0,0.5);const k=ease((t-0.55)/0.25);u.arms[1].rotation.set(-1.0*k,0,2.0*k)}
      else if(bang&&t<E.sil){J.visible=true;J.position.set(0,0,-2.35);shoutA(J,t,si,['k5']);u.arms[1].rotation.set(-1.5,0,0)}
      else if(t>=E.sit){J.visible=true;const k=ease((t-E.sit)/0.25);J.position.set(0,0,-1.72);kneel(J,0);u.hip.position.y=0.42-0.06*(k);u.hip.rotation.x=0.14*k;u.arms[0].rotation.set(-1.2,0,0.5);u.arms[1].rotation.set(-1.2,0,-0.5);to.visible=false;eyeSet(J,1.35*blink(t,0.2));brow(J,-0.9);setFace(J,true);u.head.rotation.set(-0.32,t<at(si,'k6')?0.7*Math.sin((t-E.sit)*9):0,0.1);mouth(J,si,['k6'],t)}
      else J.visible=false;
      SL.forEach((s,i)=>{const p=s.userData.p;happy(p,false);p.userData.head.rotation.set(0,0,0);setFace(p,false);brow(p,0);let o=off&&t>E.off+0.25?0.1:1;const me=i===1,mt=i===2;
        if(t>=E.eye&&!bang){if(me){o=1.3*blink(t,0.1);p.userData.head.rotation.y=0.55*ease((t-E.eye)/0.2);brow(p,-0.5)}if(mt&&t>=E.t1-0.05){o=1.3;p.userData.head.rotation.y=-0.55*ease((t-E.t1+0.05)/0.15);brow(p,-0.5)}if((i===0||i===3)&&t>=E.t1+0.5)o=1.3}
        if(t>=at(si,'k6',0.75)&&!am){o=1.5;p.userData.head.rotation.x=-0.25}
        eyeSet(p,o);mouth(p,si,me?['h2']:mt?['t1']:[],t);breathe(s,t*(t>=E.sil?1.6:1),i)});
      updZ(zs,t,-0.75,0.7,-1.0,t>=E.sil&&t<E.sit,1);spot.visible=t>=E.sil&&t<E.sit;if(spot.visible){const q=(t-E.sil)/(E.sit-E.sil);spot.position.set(-2+4*q,0.9,-0.85);spot.material.opacity=0.55}}
    else{rst(J2);const u=J2.userData;J2.position.set(0,0,-0.95);kneel(J2,0);u.hip.position.y=0.38;hug(J2,1);grin(J2,t,1.4);u.hip.rotation.x=0.1+0.08*Math.sin(t*11);u.head.rotation.z=0.1*Math.sin(t*5);u.hip.position.y=0.4+0.03*Math.abs(Math.sin(t*11));G.forEach((p,i)=>{const ry=p.rotation.y;rst(p);p.rotation.y=ry;kneel(p,0);p.userData.hip.position.y=0.38;hug(p,0.8);if((Math.floor(t*1.3)+i)%3===0&&i<2){eyeSet(p,1.3);setFace(p,true);mouth(p,si,[],t)}else grin(p,t+i,1.1);p.userData.hip.rotation.x=0.06*Math.sin(t*10+i);p.userData.head.rotation.z=0.08*Math.sin(t*4+i*2)})}
    const s=shake(t,[E.bang],0.08);
    if(!off){setCam(C,lerp3([0.25,1.7,0.35],[0.3,1.7,0.05],ease(t)),[0.62,1.82,-2.35],50)}
    else if(!bang){const a=t>=E.eye-0.25;if(!a)setCam(C,lerp3([0,5.4,2.4],[0,5.0,2.0],(t-E.off)),[0,0.3,-0.5],52);else{const k=ease((t-E.eye+0.25)/2.4);setCam(C,lerp3([0,4.7,0.9],[0,4.4,0.5],k),[0,0.4,-0.95],50)}}
    else if(t<E.sil){const k=ease((t-E.bang)/1.2);setCam(C,lerp3([s,1.35,0.55],[s,1.4,-0.1],k),[0,1.78,-2.4],52)}
    else if(t<E.sit){setCam(C,[0,4.9,1.3],[0,0.3,-0.8],52)}
    else if(!am){const k=ease((t-E.sit)/1.9);setCam(C,lerp3([0.05,2.5,2.1],[0.03,2.4,1.7],k),[0,0.62,-1.25],56)}
    else{const k=ease((t-E.am)/2);setCam(C,lerp3([60,2.5,5.0],[60,2.25,4.3],k),[60,1.25,-0.4],50)}
    vis(c0,t<E.off+0.35);if(t<E.off+0.35)chipPop(c0,t,0.02);const co=t>=E.chip;vis(c1,co);if(co)chipPop(c1,t,E.chip);
    flashCut(fl,t,am?E.am:bang?E.bang:-9,0.4);caption(si,t);renderer.render(scene,C)};
};

// ===== 2. 앞만 보고 걷는다!! → 어? 강아지 → 이름이 뭐야아~? =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(9303);const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xd9ecfa,26,80);const hm=new THREE.HemisphereLight(0xfffaf0,0x9aa880,1.6),dl=new THREE.DirectionalLight(0xfff0d0,1.5);dl.position.set(4,8,6);scene.add(hm,dl);
  ground(scene,0x9cc47e,300);const rd=new THREE.Mesh(new THREE.PlaneGeometry(6.4,300),lamb(0xdcc59a));rd.rotation.x=-Math.PI/2;rd.position.y=0.01;scene.add(rd);
  for(let i=0;i<26;i++)for(const s of[-1,1]){const t=tree(scene,s*(5.2+r()*2.4),14-i*3.4+r(),1.1+r()*0.5,pick(r,[0x6fae6a,0x7dbb70,0x8cc47a]))}for(let i=0;i<9;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(12+r()*6,9+r()*6,7),lamb(pick(r,[0x86b874,0x7dae6c])));h.position.set((i-4)*14,0,-62-r()*10);scene.add(h)}
  for(let i=0;i<60;i++){const s=r()<0.5?-1:1;const f=ball(0.06,0.06,0.06,pick(r,[0xffffff,0xffd84d,0xff9ab8]));f.position.set(s*(3.5+r()*1.6),0.12,10-r()*40);scene.add(f)}
  // 행렬(달리는 두 프레임 인스턴스)
  const tpl=(ph,i,m)=>{const p=mil(null,rng(50+i),{...TRS[i],helm:true,pack:true,glass:false});rst(p);if(m==='walk'){walkPose(p,ph,0.55);brow(p,0.5)}else if(m==='sit'){kneel(p,0);p.userData.hip.position.y=0.36;grin(p,0.2+i,1.2);p.userData.arms.forEach((a,k)=>a.rotation.set(-1.0,0,(k?-1:1)*0.3))}return p};
  const CO=new THREE.Group();scene.add(CO);const GA=[0,1].map(f=>{const g=new THREE.Group();CO.add(g);for(let i=0;i<5;i++){const P=[];for(let a=0;a<15;a++)for(let c=0;c<4;c++)if((a*4+c)%5===i&&!(a===0&&(c===1||c===2)))P.push([(c-1.5)*1.15,-2.2-a*1.25,0]);inst(g,tpl(f?1.35:-1.35,i,'walk'),P)}return g});
  const J=mil(scene,r,{jo:true,skin:0xebb995}),H=mil(scene,rng(3),{...TRS[0],helm:true,pack:true}),M=mil(scene,rng(4),{...TRS[1],helm:true,pack:true,glass:true});
  const PX=2.35,PZ=2.6;const P=pup();P.position.set(PX,0,PZ);P.rotation.y=-0.5;scene.add(P);const ht=sprinkleHearts(scene,9,r,{x:PX-0.4,z:PZ,w:1.6,size:0.003});
  // 해 질 녘 둘러앉기
  const SU=new THREE.Group();scene.add(SU);{for(let i=0;i<5;i++){const Q=[];let n=0;for(const [R0,c] of[[1.9,9],[3.0,14],[4.1,19]])for(let k=0;k<c;k++){const a=-0.9+k/(c-1)*(Math.PI+1.8);if(n++%5===i)Q.push([Math.cos(a)*R0,-Math.sin(a)*R0*0.9,Math.atan2(-Math.cos(a),Math.sin(a)*0.9)])}inst(SU,tpl(0,i,'sit'),Q)}
    const post=new THREE.Mesh(new THREE.BoxGeometry(0.12,2.7,0.12),lamb(0x8a6844));post.scale.y=1.2;post.position.set(-1.9,1.6,-5);SU.add(post);const b=new THREE.Mesh(new THREE.PlaneGeometry(3.0,1.11),SIGN('← Camp 300 yd','#3f6b45','#fff',768,285,92));b.position.set(-1.2,2.95,-4.9);SU.add(b)}
  const C=cam(50),fl=div('flash'),c0=chip('25-mile march begins',230),c1=chip('25-mile march · moved 300 yd',230);[c0,c1].forEach(c=>c.style.fontSize='54px');const VZ=1.25;
  return t=>{const sun=t>=E.sun;if(sun){setSky('#ff9d6c','#ffe0a8');hm.color.set(0xffd9c0);hm.intensity=1.5;dl.color.set(0xffb070);dl.intensity=1.5;scene.fog.color.set(0xffcf9a)}else{setSky('#8fd0f5','#eaf6fd');hm.color.set(0xfffaf0);hm.intensity=1.6;dl.color.set(0xfff0d0);dl.intensity=1.5;scene.fog.color.set(0xd9ecfa)}
    const ts=Math.min(t,E.dog),z=(ts-E.dog)*VZ,stop=t>=E.dog,ph=ts/0.36*Math.PI;[J,H,M].forEach(rst);const u=J.userData,h=H.userData;CO.visible=!sun;SU.visible=sun;CO.position.z=z;const f=Math.floor(ts/0.36)%2;GA[0].visible=f===0;GA[1].visible=f===1;
    pupA(P,t,1);
    if(!sun){P.position.set(PX,0,PZ);P.rotation.y=-0.5-0.5*ease((t-E.k8)/0.2);P.scale.setScalar(1);
      H.position.set(-0.575,0,z-2.2);M.position.set(0.575,0,z-2.2);J.position.set(0,0,z);J.rotation.y=0;H.rotation.y=0;M.rotation.y=0;
      if(!stop){[H,M,J].forEach((p,i)=>walkPose(p,ph+(i===2?0:0),0.55));brow(H,0.4);brow(M,0.4);if(t<E.h3)shoutA(J,t,si,['k7'],false);walkPose(J,ph,0.5)}
      if(t>=E.h3){const k=ease((t-E.h3)/0.15);h.head.rotation.y=0.62*k;eyeSet(H,1.45);brow(H,-0.9);mouth(H,si,['h3'],t);if(t>=at(si,'h3',0.56))setFace(H,true);M.userData.head.rotation.y=0.6*ease((t-E.h3-0.5)/0.2);eyeSet(M,1.3)}
      if(stop){M.userData.head.rotation.y=0.6;const md=t>=E.mad&&t<E.fz;u.head.rotation.y=0;brow(J,1);eyeSet(J,0.85);u.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*0.2));if(md){const q=Math.sin(t*62)*0.012;J.position.z=0.5*ease((t-E.mad)/1.2);walkPose(J,(t-E.mad)*9,0.35);shoutA(J,t,si,['k12']);u.arms[1].rotation.set(-1.55+q*2,0,-0.3)}
        if(t>=E.k8){J.position.set(PX-0.95,0,PZ+0.1);J.rotation.y=1.15;kneel(J,0);u.hip.position.y=0.36;u.hip.rotation.x=0.25;u.arms[0].rotation.set(-1.25+0.1*Math.sin(t*14),0,0.1);u.arms[1].rotation.set(-1.25-0.1*Math.sin(t*14),0,-0.25);u.head.rotation.z=0.16*Math.sin(t*4);happy(J,true);setFace(J,true);brow(J,-0.9);mouth(J,si,['k8'],t)}
        if(t>=E.fz&&t<E.k8)[H,M].forEach((p,i)=>{atten(p);p.userData.head.rotation.y=0;brow(p,-0.9);eyeSet(p,1.5);setFace(p,false);sweat(p,t+i*0.3,1);p.userData.hip.position.x=0.01*Math.sin(t*55+i)})}}
    else{P.position.set(0,0,0.45);P.rotation.y=0.1;P.scale.setScalar(1.25);J.position.set(0,0,-1.0);J.rotation.y=0;kneel(J,0);u.hip.position.y=0.36;grin(J,t,1.3);u.arms.forEach((a,i)=>a.rotation.set(-1.3,0,(i?-1:1)*0.25+0.1*Math.sin(t*9+i)));H.position.set(-1.25,0,-0.4);H.rotation.y=0.9;M.position.set(1.25,0,-0.4);M.rotation.y=-0.9;[H,M].forEach((p,i)=>{kneel(p,0);p.userData.hip.position.y=0.36;grin(p,t+i*0.3,1.2);p.userData.hip.position.x=0.03*Math.sin(t*6+i*2)})}
    if(sun){ht.forEach((q,i)=>q.x=(q.ph-0.5)*2.4);updHearts(ht,t,E.sun+0.2,0.9,1.3)}else{updHearts(ht,t,E.k8,0.85,1.1)}
    if(t<E.h3){const k=t/E.h3;setCam(C,lerp3([0.5,1.25,z+3.4],[0.35,1.35,z+2.5],k),[0,1.95,z-0.3],54)}
    else if(!stop){const k=ease((t-E.h3)/1.3);setCam(C,lerp3([-0.15,1.7,z-0.55],[-0.3,1.72,z-0.85],k),[-0.55,1.78,z-2.2],50);}
    else if(t<E.mad){const k=ease((t-E.dog)/0.7);setCam(C,lerp3([PX-0.3,0.9,PZ+2.5],[PX-0.25,0.75,PZ+1.9],k),[PX,0.62,PZ],50)}
    else if(t<E.fz){const k=ease((t-E.mad)/1.5),z=shake(t,[at(si,'k12')],0.05);setCam(C,lerp3([0.35+z,1.5+z,2.8],[0.28+z,1.55,2.25],k),[0.05,1.85,0.2],54)}
    else if(t<E.k8){setCam(C,[0,1.6,1.9],[0,1.72,-2.2],50)}
    else if(!sun){const k=ease((t-E.k8)/1.9);setCam(C,lerp3([PX-0.5,1.15,PZ+3.3],[PX-0.45,1.1,PZ+2.8],k),[PX-0.36,0.95,PZ],50)}
    else{const k=ease((t-E.sun)/3.2);setCam(C,lerp3([0,2.5,5.9],[0,3.7,8.6],k),lerp3([0,1.35,0],[0,1.9,0],k),50)}
    J.visible=!(t>=E.h3&&t<E.mad)&&!(t>=E.fz&&t<E.k8);H.visible=M.visible=sun||t<E.dog||t>=E.mad;
    const o0=t<E.h3;vis(c0,o0);if(o0)chipPop(c0,t,0.1);const o1=t>=E.chip;vis(c1,o1);if(o1)chipPop(c1,t,E.chip);flashCut(fl,t,sun?E.sun:-9,0.35);caption(si,t);renderer.render(scene,C)};
};

// ===== 3. 군인은 울지 않는다!! → 어머니이이!! → 조교님께 =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(9404);const scene=new THREE.Scene();barrack(scene);for(const s of[-1,1])for(let i=0;i<6;i++)if(!(s<0&&i===4))fold(scene,s*2.9,-5.6+i*1.4);
  const H=mil(scene,rng(3),TRS[0]),J=mil(scene,r,{jo:true,skin:0xebb995});const HX=-1.75,HZ=0;const PT=canvasTex(320,436,(x,w,h)=>{x.fillStyle='#fffdf3';x.fillRect(0,0,w,h);x.strokeStyle='#c9b894';x.lineWidth=6;for(let i=0;i<7;i++){x.beginPath();x.moveTo(36,70+i*48);x.lineTo(w-(i===6?150:36),70+i*48);x.stroke()}x.fillStyle='#ff6f86';x.font='60px sans-serif';x.fillText('♥',w-90,h-34)});const mkP=()=>new THREE.Mesh(new THREE.PlaneGeometry(0.36,0.48),new THREE.MeshLambertMaterial({map:PT,side:THREE.DoubleSide}));const LP=mkP(),LJ=mkP();H.userData.hip.add(LP);J.userData.hip.add(LJ);
  const TR=[1,2,3].map(i=>{const p=mil(scene,rng(60+i),TRS[i]);return p});
  // 편지 더미
  const EV2=[];{const R=rng(7);for(let i=0;i<44;i++){const m=envl();scene.add(m);const a=R()*6.28,d=Math.sqrt(R())*1.15;EV2.push({m,x:Math.cos(a)*d,z:Math.sin(a)*d*0.8+0.35,y:0.06+(1.15-d)*0.5*R()+0.02,ry:R()*6.28,rx:-1.35+R()*0.4,t0:i*0.028,s:R()})}}
  const C=cam(50),fl=div('flash'),lt=div('ltr','Son, eat well.<br>I still leave your<br>light on every night.<b>- Love, Mom ♥</b>'),en=div('envd','<small>From: Mom #27</small><i>♥</i><b>To: Sarge</b>'),c0=chip('A week later',230),c1=chip('38 letters for the drill sgt.',745);c0.style.fontSize='72px';c1.style.fontSize='54px';
  return t=>{setSky('#cfe6ff','#f4f8ff');[H,J,...TR].forEach(rst);const u=J.userData,h=H.userData,wk=t>=E.week,gr=t>=E.grab;
    H.visible=!wk&&!(t>=E.read&&t<E.cry);TR.forEach((p,i)=>{p.visible=wk});EV2.forEach(q=>q.m.visible=wk);
    LP.visible=!gr&&!wk;LP.position.set(0,0.42,0.52);LP.rotation.set(-0.5,Math.PI,0);LJ.visible=gr&&!wk;
    if(!wk){H.position.set(HX,0.44-0.0,HZ);H.rotation.y=Math.PI/2-0.25;sitPose(H);h.hip.position.y=0.2;h.hip.position.z=0;h.legs.forEach(l=>l.rotation.x=-1.25);
      if(!gr){h.arms[0].rotation.set(-1.15,0,0.35);h.arms[1].rotation.set(-1.15,0,-0.35);h.head.rotation.x=0.24;brow(H,-1);eyeSet(H,0.8);tears(H,t,1);h.hip.position.y+=0.012*Math.sin(t*16)}
      else{brow(H,-0.8);eyeSet(H,1.4*blink(t,0.4));tears(H,t,t<E.cry?0.8:0);h.head.rotation.set(-0.16,0.0,0)}
      // 조교
      J.position.set(HX+1.15,0,HZ+0.25);J.rotation.y=-Math.PI/2+0.35;if(t<E.grab-0.3)J.visible=false;else{J.visible=true}
      if(t<E.read){shoutA(J,t,si,['k9']);u.arms[1].rotation.set(-1.6,0,-0.1);u.arms[0].rotation.set(-2.3*ease((t-E.grab)/0.15),0,-0.25);LJ.position.set(-0.42,1.1,0.42);LJ.rotation.set(0,Math.PI,0.2)}
      else if(t<E.cry){J.rotation.y=0.25;u.arms[0].rotation.set(-1.3,0,0.35);u.arms[1].rotation.set(-1.3,0,-0.35);LJ.position.set(0,0.42,0.56);LJ.rotation.set(-0.55,Math.PI,0);u.head.rotation.x=0.2;brow(J,0.9-1.9*ease((t-E.read-0.5)/0.5));eyeSet(J,0.85+0.3*ease((t-E.read-0.5)/0.4),0.02*Math.sin((t-E.read)*7));if(t>=E.lip){const q=Math.sin(t*50);u.flat.scale.set(1+0.25*q,1.6,1);u.flat.rotation.z=0.12*Math.sin(t*37);tears(J,t,0.5)}}
      else{J.position.set(HX+0.95,0,HZ+0.55);J.rotation.y=0.2;kneel(J,0);u.hip.position.y=0.4;u.hip.rotation.x=0.0;u.head.rotation.set(-0.1+0.05*Math.sin(t*15),0,0.05*Math.sin(t*9));tears(J,t,1.5);brow(J,-1);happy(J,false);eyeSet(J,0.12);mouth(J,si,['k10'],t);if(t>=endOf(si,'k10')){if(!u.mo)mouth(J,si,['k10'],t);u.mo.visible=true;u.mo.scale.set(1.3,0.9+0.3*Math.sin(t*15),0.4);u.flat.visible=false}u.arms[0].rotation.set(-1.4,0,0.5);u.arms[1].rotation.set(-1.4,0,-0.5);LJ.position.set(0,0.36,0.36);LJ.rotation.set(0.1,Math.PI,0);
        H.position.set(HX+0.28,0.3,HZ+0.05);H.rotation.y=0.45;const k=ease((t-E.pat)/0.2);h.arms[0].rotation.set(-0.7*k-0.25*k*Math.abs(Math.sin((t-E.pat)*7)),0,0.7*k);brow(H,-0.3);eyeSet(H,1.1*blink(t,0.3));h.head.rotation.set(0,t<E.pat?0.4:0.05,t>=E.pat?0.08:0);tears(H,t,0);mouth(H,si,['h4'],t)}
      if(t<E.cry)u.flat.visible=!(u.mo&&u.mo.visible);if(t<E.lip||t>=E.cry){u.flat.scale.set(1,1,1);u.flat.rotation.z=0}}
    else{tears(J,t,0.9);J.visible=true;LJ.visible=false;J.position.set(0,0,-0.75);J.rotation.y=0;const up=ease((t-E.pour-0.5)/0.3);grin(J,t,1.4);u.arms.forEach((a,i)=>a.rotation.set(-2.6*up-0.3,0,(i?1:-1)*0.3*up));u.hip.position.y=0.8+0.05*Math.abs(Math.sin(t*9));TR.forEach((p,i)=>{p.position.set([-1.15,1.15,1.35][i],0,[-1.3,-1.3,-2.4][i]);p.rotation.y=[0.5,-0.5,-0.4][i];grin(p,t+i,1.1);p.userData.arms.forEach((a,k)=>a.rotation.set(-1.4-0.3*Math.abs(Math.sin(t*11+i)),0,(k?-1:1)*0.45))});
      EV2.forEach(q=>{const l=(t-E.pour-q.t0)/0.55;q.m.visible=l>0;const k=clamp01(l);q.m.position.set(q.x*(0.5+0.5*k),q.y+(4.2+q.s)*(1-k*k),q.z+0.35);q.m.rotation.set(q.rx*k+(1-k)*t*6,0,q.ry+(1-k)*4)})}
    if(t<E.grab){const k=ease(t/0.9);setCam(C,lerp3([0.0,1.55,HZ+1.5],[-0.35,1.5,HZ+1.15],k),[HX+0.05,1.42,HZ],50)}
    else if(t<E.read){const k=ease((t-E.grab)/1.8);setCam(C,lerp3([-1.15,1.2,HZ+3.1],[-1.12,1.3,HZ+2.6],k),[-1.15,1.6,HZ],52)}
    else if(t<E.cry){const k=ease((t-E.read)/1.7);setCam(C,lerp3([HX+1.5,1.5,HZ+2.3],[HX+1.38,1.55,HZ+1.65],k),[HX+1.17,1.98,HZ+0.25],50)}
    else if(!wk){const c=t>=E.pat;const k=ease((t-(c?E.pat:E.cry))/1.5);if(!c)setCam(C,lerp3([HX+0.85,1.3,HZ+3.0],[HX+0.84,1.35,HZ+2.6],k),[HX+0.76,1.35,HZ+0.5],50);else setCam(C,lerp3([HX+0.82,1.45,HZ+3.1],[HX+0.78,1.45,HZ+2.8],k),[HX+0.66,1.35,HZ+0.3],50)}
    else{const k=ease((t-E.week)/3);setCam(C,lerp3([0,1.9,4.0],[0,2.0,3.5],k),[0,t>=E.env?2.25:1.75,-0.6],52)}
    const o=t>=E.read+0.1&&t<E.cry;vis(lt,o);if(o)popEl(lt,t,E.read+0.1,'translateX(-50%) rotate(-1.5deg)');const oe=t>=E.env;vis(en,oe);if(oe)popEl(en,t,E.env,'translateX(-50%) rotate(-3deg)');
    const o0=wk&&!oe;vis(c0,o0);if(o0)chipPop(c0,t,E.week+0.05);const o1=t>=E.chip;vis(c1,o1);if(o1)chipPop(c1,t,E.chip);flashCut(fl,t,wk?E.week:gr?E.grab:-9,0.35);caption(si,t);renderer.render(scene,C)};
};

// ===== 4. 뒤돌아보지 말고, 가라!! → 단톡 초대 → 취침!! …자? 아니 → 폭주 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(9505);const IMG=pupImg();const scene=new THREE.Scene();const O=new THREE.Group();scene.add(O);const hm=new THREE.HemisphereLight(0xfffaf0,0x9aa880,1.6),dl=new THREE.DirectionalLight(0xfff0d0,1.5);dl.position.set(4,8,8);scene.add(hm,dl);
  ground(O,0x9cc47e,200);const rd=new THREE.Mesh(new THREE.PlaneGeometry(5,80),lamb(0xdcd0b8));rd.rotation.x=-Math.PI/2;rd.position.y=0.01;O.add(rd);
  // 정문(z=0), 안쪽 z<0
  for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.9,3.9,0.9),lamb(0xf0e4cc));p.position.set(s*2.9,1.95,0);O.add(p);const c=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.25,1.1),lamb(0x4f6b45));c.position.set(s*2.9,4.0,0);O.add(c);const w=new THREE.Mesh(new THREE.BoxGeometry(14,1.9,0.4),lamb(0xe6d8bc));w.position.set(s*10.3,0.95,0);O.add(w);const g=new THREE.Group();for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.09,2.2,0.09),lamb(0x5f7d55));b.position.set(-s*(0.2+i*0.38),1.15,0);g.add(b)}for(const y of[0.3,2.1]){const b=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.12,0.1),lamb(0x5f7d55));b.position.set(-s*1.15,y,0);g.add(b)}g.position.set(s*2.45,0,0);g.rotation.y=s*1.75;O.add(g)}
  const bm=new THREE.Mesh(new THREE.BoxGeometry(7.4,1.0,0.6),lamb(0x4f6b45));bm.position.set(0,4.55,0);O.add(bm);const sg=new THREE.Mesh(new THREE.PlaneGeometry(4.6,0.85),SIGN('BOOT CAMP','#4f6b45','#fff',1024,190,130));sg.position.set(0,4.55,0.32);O.add(sg);
  const bd=new THREE.Mesh(new THREE.BoxGeometry(16,5,4),lamb(0xe8dcc0));bd.position.set(0,2.5,-19);O.add(bd);for(let i=0;i<7;i++)for(const y of[1.5,3.5]){const q=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.1),basic(0xa8d4f0));q.position.set((i-3)*2.1,y,-16.95);O.add(q)}for(let i=0;i<14;i++)for(const s of[-1,1])tree(O,s*(5+r()*2),-15+i*2.6,1.1+r()*0.4);const fl1=flag(O,-4.6,-8,0xffffff,6.5,1.9);
  const J=mil(O,r,{jo:true,skin:0xebb995});const JP=phoneIn(J);JP.visible=false;const TR=[[-0.62,0,0],[0.62,0.15,1],[-1.55,-0.9,2],[1.5,-1.0,3],[0.0,-1.5,4]].map(([x,z,k])=>{const p=mil(O,rng(70+k),TRS[k]);phoneIn(p);const b=new THREE.Group();const q=ball(0.2,0.34,0.2,0x6f8a4c);b.add(q);b.position.set(0,0.4,-0.34);p.userData.hip.add(b);return {p,x,z,k}});const H=TR[0].p;
  // 밤: 각자 방
  const RM=new THREE.Group();scene.add(RM);RM.position.set(200,0,0);const WC=[0x8f9fd8,0xd89fb0,0x9fc8a8,0xd8c08a,0xb09fd8,0x9fc4d8];const RP=[];const pane=[];
  for(let i=0;i<6;i++){const g=new THREE.Group();const cx=(i%2?1:-1)*1.42,cy=(2-Math.floor(i/2))*2.55;g.position.set(cx,cy,0);RM.add(g);const jo=i===3;const w=new THREE.Mesh(new THREE.BoxGeometry(2.7,2.4,0.1),lamb(WC[i]));w.position.set(0,1.2,-1.5);g.add(w);const f=new THREE.Mesh(new THREE.BoxGeometry(2.84,0.15,1.9),lamb(0xf4ecdc));f.position.set(0,-0.03,-0.6);g.add(f);for(const s of[-1,1]){const q=new THREE.Mesh(new THREE.BoxGeometry(0.14,2.55,1.9),lamb(0xf4ecdc));q.position.set(s*1.38,1.2,-0.6);g.add(q)}
    const q=new THREE.Mesh(new THREE.PlaneGeometry(0.72,0.72),new THREE.MeshBasicMaterial({color:0x1c2658}));q.position.set(0.78,1.72,-1.44);g.add(q);pane.push(q);for(const [a,b] of[[0.78,0.06],[0.06,0.78]]){const z=new THREE.Mesh(new THREE.PlaneGeometry(a,b),basic(0xffffff));z.position.set(0.78,1.72,-1.42);g.add(z)}
    const bed=rbox(1.9,0.34,1.05,0.1,0xb98a5e);bed.position.set(-0.1,0.25,-0.75);g.add(bed);const p=mil(g,rng(80+i),jo?{jo:true,skin:0xebb995}:{...TRS[[2,1,0,0,3,4][i]],pj:true});p.position.set(-0.25,0.12,-0.85);const qu=rbox(1.5,0.42,0.9,0.16,[0x5f74c4,0xe07f96,0x5fae90,0xff9ab0,0x8b74c0,0xe0a24a][i]);qu.position.set(-0.2,0.58,-0.55);g.add(qu);phoneIn(p);const gl=glowSprite('rgba(170,215,255,1)',1.5);gl.material.opacity=0.55;gl.position.set(-0.25,1.0,-0.1);g.add(gl);
    if(jo){const T=new THREE.TextureLoader().load(IMG);T.colorSpace=THREE.SRGBColorSpace;const e=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.62),new THREE.MeshBasicMaterial({map:T}));e.position.set(-0.85,1.72,-1.43);g.add(e)}RP.push({p,gl,i})}
  const top=new THREE.Mesh(new THREE.BoxGeometry(5.9,0.2,2.1),lamb(0xd8735f));top.position.set(0,7.68,-0.6);RM.add(top);
  // 폰
  const C=cam(50),fl=div('flash');const mk=div('kphone mkp',`<div class="screen"><div class="sbar"><span>2:00</span><span></span></div><div class="head" style="justify-content:center">New Group Chat</div><div class="nm"><div class="av"><img src="${IMG}"></div><div><small>Chat name</small><b></b></div></div>${['Recruit #27','Recruit #12','Recruit #8','Recruit #33'].map((n,i)=>`<div class="pk"><i style="background:${['#a3bf7e','#7f9bb8','#d9a05c','#c78fb0'][i]}"></i>${n}<em>✔</em></div>`).join('')}<div class="go">Invite 47</div></div>`),mn=mk.querySelector('.nm b'),pk=[...mk.querySelectorAll('.pk em')],go=mk.querySelector('.go'),RN='Barracks 1 (not leaving)';
  const p2=div('kphone',`<div class="screen"><div class="sbar"><span>2:01</span><span></span></div><div class="head" style="white-space:nowrap;font-size:46px"><div class="av"><img src="${IMG}"></div>Barracks 1 (not leaving)</div><div class="msgs" style="justify-content:flex-start;padding-top:26px"><div class="bigs"><img src="${IMG}"><b>Drill Sgt.</b> invited<br><b>47 recruits</b></div><div class="row r2"><div class="av" style="background:#e23a34">DS</div><div><div class="who">Drill Sgt.</div><div class="b" style="font-size:60px">Getting home safe?</div></div></div></div><div class="inp"><div class="box"></div><div class="sd">Send</div></div></div>`),r2=p2.querySelector('.r2'),c2=chip('1 sec after discharge',250);c2.style.fontSize='76px';
  const ph=div('kphone',`<div class="screen"><div class="sbar"><span>10:00</span><span></span></div><div class="head" style="white-space:nowrap;font-size:46px"><div class="av"><img src="${IMG}"></div>Barracks 1 (not leaving)</div><div class="msgs"></div><div class="inp"><div class="box"></div><div class="sd">Send</div></div></div>`);const ms=ph.querySelector('.msgs'),clk=ph.querySelector('.sbar span');
  const AV={Sarge:'#e23a34',Bud1:'#7f9bb8',Bud2:'#d9a05c'};const msg=(w,x)=>{const d=document.createElement('div');d.className='row'+(w==='Me'?' me':'');d.innerHTML=w==='Me'?`<div class="b">${x}</div>`:`<div class="av" style="background:${AV[w]}">${w==='Sarge'?'DS':w.replace('Bud','B')}</div><div><div class="who">${w==='Sarge'?'Drill Sgt.':w==='Bud1'?'Buddy 1':'Buddy 2'}</div><div class="b">${x}</div></div>`;ms.appendChild(d);return d};
  const ML=[['Sarge','Lights out!!',at(si,'k4b',-0.1)],['Me','…You asleep?',at(si,'h2b',-0.1)],['Bud1','Nope.',at(si,'t1b',-0.1)],['Sarge','…What were you talking about?',at(si,'k6b',-0.1)],['Bud1','LOLOLOLOL',E.M[0]],['Me',"Hey, let's meet tomorrow",E.M[1]],['Bud2','Who wants to see the puppy?',E.M[2]],['Me','Me!!',E.M[3]],['Bud1','Me!!!',E.M[4]],['Bud2','Sarge, come too!',E.M[5]],['Sarge','Already on my way',E.M[6]]].map(([w,x,t0])=>({d:msg(w,x),t0}));
  const bg=div('bdg','999+'),c1=chip('Camp: 5 weeks · After-party: 3 years',150),dm=div('dim'),e1=div('end1 out','Which MBTI should<br>enlist next?'),e2=div('end2 out','Follow and stay tuned');c1.style.fontSize='46px';e1.style.top='640px';e1.style.fontSize='100px';e1.style.lineHeight='1.25';e2.style.top='930px';
  return t=>{const dk=t>=E.dark,rm=t>=E.room;O.visible=!dk;RM.visible=dk;
    if(!dk){setSky('#8fd0f5','#eaf6fd');hm.color.set(0xfffaf0);hm.intensity=1.6;dl.color.set(0xfff0d0);dl.intensity=1.5;waveFlag(fl1,t);rst(J);const u=J.userData,st=t>=E.step;
      const bk=t>=E.back,sn=t>=E.sneak&&t<E.out;J.position.set(0,0,bk?-1.1:-3.0);J.rotation.y=0;brow(J,-1);tears(J,t,1.4);const sb=Math.sin(t*17);u.hip.position.y=0.8+0.025*Math.abs(sb);
      if(!st){eyeSet(J,0.5);setFace(J,false);u.head.rotation.x=0.1;mouth(J,si,['k13'],t);if(talkOn(si,'k13',t)){brow(J,0.3);u.arms[0].rotation.set(0.2,0,-0.5);u.arms[1].rotation.set(0.2,0,0.5)}}
      else if(sn){JP.visible=true;holdPh(J,ease((t-E.sneak)/0.25));u.ph.rotation.set(-0.35,0,0);eyeSet(J,0.9,t<E.mk?0.03*Math.sin((t-E.sneak)*9):0,-0.012);u.head.rotation.set(0.16,t<E.mk?0.5*Math.sin((t-E.sneak)*9):0,0);setFace(J,t>=E.tap)}
      else if(bk){JP.visible=true;eyeSet(J,0.95);u.arms[0].rotation.set(-1.25,0,0.3);u.ph.position.set(-0.22,0.5,0.62);u.ph.rotation.set(-0.3,Math.PI,0);const q=Math.sin(t*14);u.arms[1].rotation.set(-2.85,0,0.25+0.25*q);setFace(J,true);u.smile.scale.set(1.3,0.8+0.3*sb,1)}
      TR.forEach(({p,x,z,k})=>{rst(p);const q=p.userData;if(!st){p.position.set(x*1.05,0,z-5.0);p.rotation.y=0;atten(p);tears(p,t,k%2?0.7:0);brow(p,-0.7);q.ph.visible=false}else if(sn){p.position.set(x*1.3,0,z+5);p.visible=false}else{p.visible=true;const e=E.D[0]-0.05,a=t<E.sneak?0.55*clamp01((t-E.step)/1.05):0.75+0.25*clamp01((t-E.out)/(e-E.out));p.position.set(x,0,z-1.9+2.9*a);q.ph.visible=false;if(a<1){walkPose(p,t*10+k,0.5);brow(p,-0.6)}else{holdPh(p,ease((t-E.ph-k*0.05)/0.2));eyeSet(p,1.25*blink(t,k*0.2));brow(p,-0.4);if(t>=E.turn&&k===0){const w=ease((t-E.turn)/0.3);p.rotation.y=-0.5*w;q.head.rotation.set(0.05,-0.95*w,0);mouth(p,si,['h5'],t)}}if(bk){p.rotation.y=Math.PI;q.head.rotation.set(0,0,0);p.position.set([-0.66,0.66,-2.0,2.0,0][k],0,[1.5,1.5,1.9,1.9,1.9][k]);p.visible=k<2}}});
      if(!st){const k=ease(t/2.8);setCam(C,lerp3([0.25,1.5,-0.85],[0.15,1.52,-1.35],k),[0,1.78,-3],52)}
      else if(t<E.sneak){const k=ease((t-E.step)/1.1);setCam(C,lerp3([0,1.9,12.2],[0,1.8,10.6],k),[0,2.5,0],52)}
      else if(sn){const q=ease((t-E.mk+0.1)/0.25);setCam(C,lerp3([0.1,1.5,-1.05],[0.05,1.6,-0.35],q),lerp3([0,1.72,-3],[0,2.62,-3],q),52)}
      else if(t<E.turn){const q=ease((t-E.ph-0.25)/0.35);setCam(C,lerp3([0,1.7,5.9],[0,1.62,4.9],q),lerp3([0,2.0,0.8],[0,2.75,0.8],q),52)}
      else if(!bk){setCam(C,[-1.85,1.68,1.5],[-0.62,1.74,1.0],50)}
      else{const k=ease((t-E.back)/1.2);setCam(C,lerp3([0,2.0,4.6],[0,1.95,3.9],k),[0,1.85,-1.1],52)}}
    else{setSky('#0f1436','#3b4680');const dn=rm?ease((t-E.room-0.8)/2.6):0;hm.color.set(new THREE.Color(0xb9c4ff).lerp(new THREE.Color(0xffe6cc),dn));hm.intensity=(rm?1.25:0.8)+0.35*dn;dl.color.set(new THREE.Color(0xaebcff).lerp(new THREE.Color(0xffc890),dn));dl.intensity=0.5+0.7*dn;if(rm)setSky(lerpCol('#0f1436','#7fa8e8',dn),lerpCol('#3b4680','#ffd0a0',dn));pane.forEach(q=>q.material.color.set(new THREE.Color(0x1c2658).lerp(new THREE.Color(0xffc98a),dn)));
      RP.forEach(({p,gl,i})=>{rst(p);kneel(p,0);p.userData.hip.position.y=0.5;holdPh(p,1);p.userData.ph.position.set(0,0.42,0.56);p.userData.hip.position.x=0;if(rm){grin(p,t+i*0.37,1.25);p.userData.hip.position.y=0.5+0.03*Math.abs(Math.sin(t*8+i))}else eyeSet(p,1.2*blink(t,i*0.2));gl.material.opacity=(rm?0.3:0.42)*(1-0.7*dn)+0.06*Math.sin(t*9+i*2)});
      if(!rm)setCam(C,[198.4,5.2,3.2],[198.58,5.0,-0.6],50);else{const k=ease((t-E.room)/3.4);setCam(C,lerp3([200,4.1,9.6],[200,4.35,12.2],k),lerp3([200,3.7,0],[200,4.1,0],k),50)}}
    const om=t>=E.mk&&t<E.out;vis(mk,om);if(om){const a=ease((t-E.mk)/0.18);mk.style.transform=`translateY(${(1-a)*160}px) scale(0.86)`;mk.style.opacity=a;mn.textContent=RN.slice(0,Math.ceil(RN.length*clamp01((t-E.mk-0.05)/0.5)));pk.forEach((e,i)=>{const k=pop((t-E.C[i])/0.15);e.style.transform=`scale(${t>=E.C[i]?k:0})`});const q=t-E.tap;go.style.transform=`scale(${q>=0?0.92+0.08*ease(q/0.18):1})`;go.style.background=q>=0?'#ffc400':'#ffe86b'}
    const oi=t>=E.ph+0.35&&t<E.turn;vis(p2,oi);if(oi){const a=ease((t-E.ph-0.35)/0.18);p2.style.transform=`translateY(${(1-a)*160}px)`;p2.style.opacity=a;const k=pop((t-E.m2)/0.2);vis(r2,t>=E.m2);r2.style.transform=`scale(${0.7+0.3*k})`}
    const o2=t>=E.out&&t<E.ph+0.35;vis(c2,o2);if(o2)chipPop(c2,t,E.out+0.02);const op=dk&&!rm;vis(ph,op);if(op){ph.style.transform=`translateY(${(1-ease((t-E.dark)/0.25))*140}px)`;ML.forEach((m,i)=>{const on=t>=m.t0;vis(m.d,on);if(on){const k=pop((t-m.t0)/0.18);m.d.style.transform=`scale(${0.7+0.3*k})`}});clk.textContent=t<E.M[6]?'10:0'+Math.min(9,Math.floor((t-E.dark)/1.2)):'03:58'}
    const ob=op&&t>=E.M[7];vis(bg,ob);if(ob){popEl(bg,t,E.M[7]);bg.style.zIndex=5}
    const e=t>=E.end,oc=t>=E.chip&&!e;vis(c1,oc);if(oc)chipPop(c1,t,E.chip);[dm,e1,e2].forEach(q=>vis(q,e));if(e){dm.style.opacity=0.9*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.25)}
    flashCut(fl,t,rm?E.room:dk?-9:t>=E.back?E.back:-9,0.3);caption(si,t);renderer.render(scene,C)};
};
// ===== 커버 =====
S[5]=()=>{const r=rng(9101);const scene=new THREE.Scene();const B=barrack(scene);B.sg.visible=false;const J=mil(scene,r,{jo:true,skin:0xebb995});const TR=[];for(const s of[-1,1])for(let i=0;i<4;i++){const p=mil(scene,rng(20+i+(s>0?10:0)),TRS[(i+(s>0?2:0))%5]);p.position.set(s*(0.95+i*0.28),0,-2.2-i*1.0);p.rotation.y=-s*0.35;TR.push(p)}
  const C=cam(50),T=titleUI(),h=div('end2 out','Any questions?!');h.style.top='1530px';h.style.fontSize='100px';T[1].style.fontSize='96px';T[2].style.fontSize='200px';T[2].style.top='440px';T[3].style.top='665px';T[3].style.fontSize='86px';B.D[0].rotation.y=1.9;B.D[1].rotation.y=-1.9;
  return t=>{setSky('#cfe6ff','#f4f8ff');rst(J);J.position.set(0,0,-0.9);eyeSet(J,1.05);setFace(J,false);{const u=J.userData;u.flat.visible=false;if(!u.mo){const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,12),basic(0x6a1f2a));m.position.set(0,0.155,0.235);u.head.add(m);u.mo=m}u.mo.visible=true;u.mo.scale.set(1.15,1.0,0.4)}J.userData.arms.forEach((a,i)=>a.rotation.set(0.2,0,(i?1:-1)*0.5));brow(J,1);TR.forEach((p,i)=>{rst(p);atten(p);p.userData.arms[1].rotation.set(-2.95,0,0.1);brow(p,-0.9);eyeSet(p,1.4);setFace(p,true)});setCam(C,[0,1.55,1.25],[0,1.98,-0.9],52);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
window.TXT_=n=>(TXT[n]||[]).map(x=>Array.isArray(x)?x[0]:x);window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
