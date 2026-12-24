function flashCut(el,t,ts,a=0.6){el.style.background=`rgba(255,255,255,${a*clamp01(1-(t-ts)/0.14)*(t>=ts?1:0)})`}
{const st=document.createElement('style');st.textContent=`
.tok{position:absolute;left:0;right:0;text-align:center;font-size:170px;font-weight:900;color:#fff;top:930px;padding-right:420px;box-sizing:border-box}
.who3{position:absolute;left:44px;background:rgba(255,255,255,.93);color:#3a1f66;font-weight:900;font-size:44px;padding:4px 26px;border-radius:999px}
.band{position:absolute;left:0;right:0;height:640px;background:#0a0820}
.bar{position:absolute;left:0;right:0;height:12px;background:#fff;margin-top:-6px}
`;document.head.appendChild(st)}
function wideLegs(p,k=1){p.userData.legs.forEach((l,i)=>l.rotation.z=(i?1:-1)*0.22*k);p.userData.hip.position.y=0.8-0.03*k}
function blink(t,ph=0){return ((t*0.55+ph)%1)<0.05?0.1:1}
function trio(scene,r){const S0=person(r,SATT),J=person(r,POJ),P=person(r,PRI);scene.add(S0,J,P);giveClub(J);prone(P);J.position.set(1.22,0,-0.02);J.rotation.y=-Math.PI/2;S0.position.set(0,0.9,-5.4);glossy(P);glossy(J,false);return {S0,J,P}}

// ===== 0. 훅: 0초부터 삿대질 "매우 쳐라!!" → 곤장 번쩍 → 톡 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(5101);const scene=new THREE.Scene();dusk(scene);const Y=yard(scene);bench(scene);const {S0,J,P}=trio(scene,r);
  const ts=[[-3.3,2.1,-3.4,1],[3.3,2.1,-3.4,1],[-4.4,2.0,0.6,1],[4.4,2.0,0.6,0]].map(a=>torch(scene,a[0],a[1],a[2],!!a[3],1.15));
  const C=cam(50),T=titleUI(),tEnd=endOf(si,'n1',0.1);const ch=chip('곤장 1대 · 충격 0%',120);vis(ch,false);const tk=div('tok out','톡');vis(tk,false);const fl=div('flash');
  return t=>{setSky(...DK);ts.forEach(q=>flick(q,t));
    // 타이틀은 첫 프레임부터 보인다
    T.forEach((el,k)=>{el.style.opacity=t<tEnd?1:clamp01(1-(t-tEnd)/0.15);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${t<0.22?1.16-0.16*ease(t/0.22):1})`});
    // 사또
    standPose(S0);setFace(S0,false);brow(S0,1);eyeSet(S0,1);{const a=S0.userData.arms[1],s=t<E.wide?Math.sin(t*46)*0.03:0;a.rotation.set(-1.62+s,0,-0.12);S0.userData.arms[0].rotation.set(0.25,0,-0.7);S0.userData.head.rotation.x=0.06}mouth(S0,si,['s1'],t);
    // 포졸: 번쩍 → 휘둘러 → 엉덩이 위에서 멈춤 → 톡
    let a;const k1=ease((t-E.wide+0.12)/0.3);
    if(t<E.swing)a=-2.2+(UP+2.2)*k1+Math.sin(t*38)*0.018*(t>E.wide+0.3?1:0);
    else if(t<E.stop){const q=clamp01((t-E.swing)/(E.stop-E.swing));const s=q<0.55?q*0.28:0.154+0.846*Math.pow((q-0.55)/0.45,1.7);a=UP-0.12+(HIT-0.17-UP+0.12)*Math.min(1,s)}
    else{const q=clamp01((t-E.tok+0.2)/0.2);const up=ease((t-E.tok-0.05)/0.2);a=HIT-0.17+(t<E.stop+0.12?Math.sin(t*90)*0.015:0)+0.17*q-0.1*up}
    standPose(J);wideLegs(J);swing(J,a);J.rotation.y=-Math.PI/2+(t<E.pov?0.55:0);J.userData.hip.rotation.x=t<E.swing?-0.12*k1:t<E.stop?-0.12+0.3*clamp01((t-E.swing)/(E.stop-E.swing)):0.18;
    const fc=t>=E.face;setFace(J,false);brow(J,t<E.stop?1:-1);glossy(J,t>=E.stop);eyeSet(J,t>=E.stop?1.2:1);mouth(J,si,['j1','j2'],t);
    if(fc){J.userData.hip.rotation.x=0.42;J.userData.head.rotation.set(-0.1,0.62,0);swing(J,-0.35);J.userData.club.visible=true}else J.userData.head.rotation.set(0.05,0,0);
    // 죄인
    prone(P);setFace(P,false);brow(P,-1);const sq=t>=E.swing&&t<E.tok+0.25;eyeSet(P,sq?0.12:1.15,t>E.wide&&t<E.swing?0.02*Math.sin(t*9):0,0);sweat(P,t,t<E.tok?1:0);P.userData.head.rotation.z=sq?Math.sin(t*50)*0.025:0;if(fc)P.userData.head.rotation.y=-0.45*ease((t-E.face)/0.25);
    // 카메라
    if(t<E.wide){const k=t/E.wide;setCam(C,lerp3([0.3,2.0,-3.0],[0.2,2.2,-3.55],ease(k)),[0.08,2.72,-5.4],56-5*k)}Y.sg.visible=t>=E.wide;if(t<E.wide){}
    else if(t<E.pov){const q=t-E.wide,k=ease(q/2.6),sh=q<0.3?Math.sin(q*95)*0.05*(1-q/0.3):0;setCam(C,lerp3([-0.55+sh,0.8,5.0],[-0.35,0.85,4.1],k),lerp3([0.44,2.2,-0.6],[0.5,2.12,-0.6],k),55)}
    else if(t<E.swing){const k=ease((t-E.pov)/1.5);setCam(C,lerp3([-0.75,0.98,-0.45],[-0.5,1.0,-0.3],k),lerp3([1.12,1.82,-0.03],[1.12,1.78,-0.03],k),66)}
    else if(t<E.stop-0.0){const q=clamp01((t-E.swing)/(E.stop-E.swing));setCam(C,lerp3([-3.3,1.55,1.0],[-2.1,1.3,0.42],q*q),lerp3([0.4,1.75,0.0],[0.2,1.12,0.05],q*q),52)}
    else if(!fc){const q=t-E.stop,sh=q<0.18?Math.sin(q*100)*0.03*(1-q/0.18):0;setCam(C,[-2.1+sh,1.3,0.42],[0.2,1.12+sh,0.05],52-5*ease(q/0.9))}
    else{const k=ease((t-E.face)/1.3);setCam(C,lerp3([-0.75,1.35,2.7],[-0.6,1.35,2.35],k),[0.42,0.74,0.1],52)}
    vis(tk,t>=E.tok&&t<E.chip+0.25);if(t>=E.tok)tk.style.transform=`scale(${pop((t-E.tok)/0.18)*0.8})`;
    vis(ch,t>=E.chip);if(t>=E.chip)chipPop(ch,t,E.chip);
    flashCut(fl,t,E.wide,0.45);caption(si,t);renderer.render(scene,C)};
};

// ===== 1. 더 세게 → 미안해서 아픈 척 → 포졸 오열 =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(5101);const scene=new THREE.Scene();dusk(scene);yard(scene);bench(scene);const {S0,J,P}=trio(scene,r);
  const ts=[[-3.3,2.1,-3.4,1],[3.3,2.1,-3.4,1],[-4.4,2.0,0.6,1],[4.4,2.0,0.6,0]].map(a=>torch(scene,a[0],a[1],a[2],!!a[3],1.15));
  const c2=club();c2.visible=false;scene.add(c2);const C=cam(50);const ch=chip('연기력 100% · 통증 0%',230);vis(ch,false);const tk=div('tok out','톡');vis(tk,false);const fl=div('flash');
  return t=>{setSky(...DK);ts.forEach(q=>flick(q,t));
    standPose(S0);setFace(S0,false);brow(S0,1);S0.userData.arms[1].rotation.set(-2.5+Math.sin(t*22)*0.12*(t<E.pris?1:0),0,0.3);S0.userData.arms[0].rotation.set(0.2,0,-0.7);mouth(S0,si,['s2'],t);if(t>=E.cry){brow(S0,-1);S0.userData.arms[1].rotation.set(0,0,0.1)}
    const cry=t>=E.cry;const dip=t>=E.side&&t<E.back?(t<E.tok?-0.5*(1-ease((t-E.side)/0.34)):-0.12*ease((t-E.tok-0.05)/0.2)):-0.45;
    standPose(J);wideLegs(J,cry?0.3:1);glossy(J,true);tears(J,t,cry?1.35:0);
    if(!cry){swing(J,HIT+dip);J.userData.hip.rotation.x=0.15;setFace(J,false);brow(J,-1);eyeSet(J,t>=E.back?1.3:1.1);J.userData.head.rotation.set(0.1,t<E.pris?0.7:0.35,0)}
    else{const b=t-E.cry,nr=t>=E.both;J.userData.club.visible=false;c2.visible=true;const f=Math.min(1,b/0.28);c2.position.set(1.9,1.15-1.08*f*f,0.55);c2.rotation.set(Math.PI/2,0,1.2+f*0.5);
      J.rotation.y=-Math.PI/2+1.0;const s=Math.sin(t*17);J.userData.hip.rotation.x=0.22+0.05*s;J.userData.hip.position.y=0.74+Math.abs(s)*0.03;const arm=t<endOf(si,'j3',-1.6)?0:0;J.userData.arms[0].rotation.set(-2.35+0.05*s,0,0.62);J.userData.arms[1].rotation.set(-2.35-0.05*s,0,-0.62);if(!nr){J.userData.arms[0].rotation.set(-0.9+0.25*s,0,-0.5);J.userData.arms[1].rotation.set(-0.9-0.25*s,0,0.5)}
      J.userData.head.rotation.set(-0.12,0.05*s,0.06*s);setFace(J,false);brow(J,-1);eyeSet(J,0.16)}
    mouth(J,si,['j3'],t);if(cry&&t>endOf(si,'j3')){J.userData.mo.visible=true;J.userData.mo.scale.set(1.2,0.8+0.3*Math.sin(t*13),0.4);J.userData.flat.visible=false}
    // 죄인
    prone(P);const h=P.userData.head,act=t>=E.ham&&t<E.two+0.0,two=t>=E.two;setFace(P,false);sweat(P,t,0);
    if(t<E.ham){const lk=t>=E.pris+0.25&&t<E.side?(t<E.pris+0.85?-0.03:0.03):0;brow(P,-1);eyeSet(P,t>=E.back&&t<E.ham-0.12?1.35:blink(t),t>=E.back?-0.028:lk,0);h.rotation.y=t>=E.pris&&t<E.side?(lk<0?-0.2:0.2)*1:0}
    else{const s=Math.sin(t*19),half=t>=E.both;brow(P,-1);eyeSet(P,0.13);h.rotation.set(-1.45+0.12*Math.sin(t*9),0.35*Math.sin(t*12),0.18*s);P.userData.arms[0].rotation.set(-2.3+0.6*s,0,-0.6);P.userData.arms[1].rotation.set(-2.3-0.6*s,0,0.6);P.userData.legs.forEach((l,i)=>l.rotation.x=0.45+(i?-0.45:0.45)*s);
      if(two){const pk=t>=E.two+1.05;h.rotation.set(-1.4,pk?0.3:0.35*Math.sin(t*12),0.05);eyeSet(P,pk?1.1:0.13,pk?0.035:0);const q=pk?0.25:1;P.userData.arms[0].rotation.x=-2.1+0.6*s*q;P.userData.arms[1].rotation.x=-2.1-0.6*s*q}}
    mouth(P,si,['p2','p3'],t);if(t>=E.ham&&t>endOf(si,'p3')&&!(two&&t>=E.two+1.05)){P.userData.mo.visible=true;P.userData.mo.scale.set(1.1,0.6+0.4*Math.sin(t*15),0.4);P.userData.flat.visible=false}
    // 카메라
    if(t<E.pris){const k=ease(t/1.6);setCam(C,lerp3([0.55,2.15,-3.2],[0.4,2.2,-3.6],k),[-0.02,2.5,-5.4],48)}
    else if(t<E.side){const k=ease((t-E.pris)/1.8);setCam(C,lerp3([-0.1,0.95,2.7],[-0.05,0.95,2.35],k),[0.02,0.78,0.75],44)}
    else if(t<E.back)setCam(C,[-2.05,1.3,0.45],[0.2,1.12,0.08],48);
    else if(t<E.ham){const k=ease((t-E.back)/0.7);setCam(C,lerp3([0,0.92,2.3],[0,0.92,2.05],k),[0,0.76,0.75],42)}
    else if(t<E.cry){const k=ease((t-E.ham)/2.6);setCam(C,lerp3([-0.45,1.3,3.5],[-0.3,1.3,3.2],k),[0.3,0.8,0.3],52)}
    else if(t<E.both){const k=ease((t-E.cry)/2.6);setCam(C,lerp3([0.25,1.75,2.55],[0.35,1.78,2.05],k),[1.12,1.45,0],46)}
    else if(!two){const k=ease((t-E.both)/2.5);setCam(C,lerp3([-0.25,1.5,3.6],[-0.15,1.5,3.9],k),[0.55,0.85,0.1],52)}
    else{const k=ease((t-E.two)/2);setCam(C,lerp3([-0.25,0.95,2.9],[-0.12,0.95,2.35],k),[0.1,0.76,0.6],46)}
    vis(tk,t>=E.tok&&t<E.back);if(t>=E.tok)tk.style.transform=`scale(${pop((t-E.tok)/0.18)*0.8})`;
    const co=t>=E.chip&&(t<E.cry||two);vis(ch,co);if(co)chipPop(ch,t,two?E.two+0.4:E.chip);
    flashCut(fl,t,E.cry,0.25);caption(si,t);renderer.render(scene,C)};
};

// ===== 2. 비켜라! 내가 직접 → 방석 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(5101);const scene=new THREE.Scene();dusk(scene);yard(scene);bench(scene);const {S0,J,P}=trio(scene,r);giveClub(S0);J.userData.club.visible=false;
  const ts=[[-3.3,2.1,-3.4,1],[3.3,2.1,-3.4,1],[-4.4,2.0,0.6,1],[4.4,2.0,0.6,0]].map(a=>torch(scene,a[0],a[1],a[2],!!a[3],1.15));
  const cus=[[0xd8483a,0xf6d86a],[0x5f8fd8,0xffffff],[0xf0a0b8,0xf6d86a],[0x6fb892,0xfff0b0]].map(c=>{const g=cushion(...c);g.visible=false;scene.add(g);return g});
  const C=cam(50),bk=div('blk'),ch=chip('곤장 0대 · 방석 4장',230);vis(ch,false);const fl=div('flash');
  return t=>{setSky(...DK);ts.forEach(q=>flick(q,t));const cz=t>=E.cush,al=t>=E.all;
    // 사또
    standPose(S0);const u=S0.userData;setFace(S0,false);
    if(!cz){const k=ease(t/0.55);S0.position.set(1.15+0.15*(1-k),0,-3.6+3.58*k);S0.rotation.y=-Math.PI/2*ease((t-0.35)/0.25);if(k<1){walkPose(S0,t*15,0.7)}else wideLegs(S0);
      const a=t<E.up?-0.5:-0.5+(UP+0.5)*ease((t-E.up)/0.28);swing(S0,a+(t>E.up+0.3?Math.sin(t*40)*0.02:0),t>=E.push+0.25);brow(S0,1);eyeSet(S0,1);u.hip.rotation.x=t>=E.up?-0.12:0.1;u.head.rotation.set(0,t>=E.up?0.55:0,0);
      if(t>=E.shut){const q=ease((t-E.shut)/0.5);swing(S0,UP+0.9*q*q)}}
    else{S0.position.set(0.98,0,0.42);S0.rotation.y=-Math.PI/2+0.75;u.club.visible=false;kneel(S0,0);u.hip.position.y=0.42;u.hip.rotation.x=0.18;u.skirt.scale.y=0.6;u.head.rotation.set(0.05,-0.35,0);u.arms[0].rotation.set(-1.2+0.1*Math.sin(t*6),0,0.2);u.arms[1].rotation.set(-1.45+0.12*Math.sin(t*6),0,-0.35);brow(S0,-1);glossy(S0,true);eyeSet(S0,1.2*blink(t,0.3));
      if(t>endOf(si,'s4',-0.1))setFace(S0,true)}
    mouth(S0,si,['s3','s4'],t);
    // 포졸: 밀려남 → 나중엔 방석 배달
    standPose(J);const pu=ease((t-E.push)/0.35);J.position.set(1.22+1.35*pu,0,0.25*pu);J.rotation.y=-Math.PI/2;setFace(J,false);brow(J,-1);glossy(J,true);tears(J,t,t<E.all?0.9:0);eyeSet(J,1.15);J.userData.hip.rotation.x=-0.3*Math.sin(Math.PI*pu);swing(J,-0.5,false);if(pu>0&&pu<1){J.userData.arms[0].rotation.set(-1.8,0,-1);J.userData.arms[1].rotation.set(-1.8,0,1)}
    if(cz){J.position.set(-1.12,0,0.0);J.rotation.y=Math.PI/2-0.55;J.userData.arms[0].rotation.set(-1.25,0,0.25);J.userData.arms[1].rotation.set(-1.25,0,-0.25);J.userData.hip.rotation.x=0.12+(al?0.12*Math.abs(Math.sin((t-E.c1)*5.7)):0);if(al)setFace(J,true)}
    // 방석 쌓기: 죄인이 점점 올라감
    let lift=0;const ct=[E.cush,E.c1,E.c2,E.c3];cus.forEach((g,i)=>{const on=t>=ct[i];g.visible=on;const k=pop((t-ct[i])/0.25);if(on){g.position.set(0,0.55+i*0.165,0.28);g.rotation.y=(i%2?0.12:-0.08);g.scale.set(1,Math.max(0.05,k),1);lift+=0.165*Math.min(1.1,k)}});
    prone(P,lift);setFace(P,false);brow(P,-1);sweat(P,t,cz?0:1);const sh=t>=E.up&&!cz;eyeSet(P,sh&&t>E.hold-0.6?0.12:cz?1.3*blink(t):1.1,cz&&!al?0.025:0);P.userData.head.rotation.y=cz&&!al?0.35:0;if(!cz)P.userData.head.rotation.z=sh?Math.sin(t*46)*0.03:0;if(cz){P.userData.arms[0].rotation.set(-2.4,0,-0.35);P.userData.arms[1].rotation.set(-2.4,0,0.35)}if(al){setFace(P,true);tears(P,t,0)}
    // 카메라
    if(t<E.up){const k=ease(t/1.0);setCam(C,lerp3([-0.7,1.35,4.4],[-0.4,1.35,3.8],k),[0.7,1.12,-0.4],52)}
    else if(t<E.shut){const k=ease((t-E.up)/1.8),q=t-E.up,s=q<0.25?Math.sin(q*95)*0.04*(1-q/0.25):0;setCam(C,lerp3([-1.0+s,0.5,1.9],[-0.85,0.5,1.6],k),[0.95,2.0,-0.1],56)}
    else if(!cz)setCam(C,[-0.05,0.85,2.3-0.25*(t-E.shut)],[0,0.76,0.7],42);
    else if(!al){const k=ease((t-E.cush)/2.4);setCam(C,lerp3([-0.35,1.35,3.3],[-0.1,1.35,2.95],k),[0.58,0.95,0.4],52)}
    else{const k=ease((t-E.all)/2.8);setCam(C,lerp3([0,1.55,3.6],[0,1.75,4.3],k),[0,0.95,0.1],52)}
    bk.style.opacity=t>=E.cush-0.14&&t<E.cush?1:0; // 내리치는 순간 암전 → 방석
    vis(ch,t>=E.chip);if(t>=E.chip)chipPop(ch,t,E.chip);flashCut(fl,t,E.up,0.25);caption(si,t);renderer.render(scene,C)};
};

// ===== 3. 그날 밤 3분할 — 아무도 못 잠 =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(5404);
  const mk=(o,q,fl1,fl2)=>{const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xc4caff,0x8a80a0,1.75));const d=new THREE.DirectionalLight(0xffe0c0,0.75);d.position.set(-3,8,4);s.add(d);floorP(s,12,12,fl1,fl2,2,2);const g=sleeper(r,{p:person(r,o),kind:'x',q});s.add(g);const p=g.userData.p;glossy(p);
    p.userData.legs.forEach(l=>{l.visible=false});return {s,g,p,c:cam(30,1080/640)}};
  const A=[mk({...POJ,kind:'cv'},[0x5f7fc4,0xf6d86a],'#8f8a6a','#87825f'),mk(PRI,[0xf0ead8,0xc9b48a],'#a08a62','#967f58'),mk({...SATT,kind:'cv',col:0x2f5fa8},[0x8b5ac0,0xe8c050],'#b58f4e','#ab8546')];beard(A[2].p.userData.head);
  const st=[E.a,E.b,E.c],nm=['j4','p4','s5'];const dim=[0,1,2].map(i=>{const d=div('band');d.style.top=i*640+'px';return d});[1,2].forEach(i=>{div('bar').style.top=i*640+'px'});
  const lb=['포졸','죄인','사또'].map((n,i)=>{const d=div('who3',n);d.style.top=(i===0?150:i*640+44)+'px';return d});const ch=chip('잠든 사람 0명',594);vis(ch,false);
  return t=>{setSky('#4a4238','#4a4238');renderer.setScissorTest(true);
    A.forEach((q,i)=>{const p=q.p,all=t>=E.all,on=all||(t>=st[i]&&(i===2||t<st[i+1]));breathe(q.g,t,i);setFace(p,false);brow(p,-1);
      const kk=t>=E.kick?t-E.kick:-1;eyeSet(p,kk>=0&&kk<0.5?0.13:1.2*blink(t,i*0.33),on?0.02*Math.sin(t*2.2+i):0,0.012);mouth(p,si,[],t);p.userData.head.rotation.z=on?0.05*Math.sin(t*1.6+i):0;
      // 이불킥
      const Q=q.g.userData.Q;if(kk>=0){const h=Math.sin(clamp01(kk/0.42)*Math.PI);Q.position.set(0,1.15*h,0.1*h);Q.rotation.x=-0.35*h+0.08*Math.sin(kk*40)*(kk<0.42?1:0);p.position.y=0.34+0.05*h}else{Q.position.set(0,0,0);Q.rotation.x=0;p.position.y=0.34}
      p.userData.legs.forEach((l,j)=>{l.visible=kk>=0.04&&kk<0.36;l.rotation.x=kk>=0?-0.5-0.7*Math.max(0,Math.sin(kk*22+j*Math.PI)):0});
      const y=H-(i+1)*640;renderer.setViewport(0,y,1080,640);renderer.setScissor(0,y,1080,640);
      const z=on&&!all?ease((t-st[i])/0.5):0;const w=all?ease((t-E.all)/0.5):0;const lz=-0.74;setCam(q.c,lerp3([0,3.3-0.5*z,lz+0.75],[0,3.25,2.45],w),lerp3([0,0.35,lz],[0,0.62,-0.12],w),40);renderer.render(q.s,q.c);
      dim[i].style.opacity=on?0:0.62});
    renderer.setScissorTest(false);renderer.setViewport(0,0,1080,1920);
    vis(ch,t>=E.chip);if(t>=E.chip)chipPop(ch,t,E.chip);lb.forEach(e=>vis(e,true));caption(si,t);const cp=ui.querySelector('.cap');if(cp)cp.style.top='1236px'};
};

// ===== 4. 한 달 후 — 조선 최초의 마사지샵 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(5505);const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xfff6ea,0xb09a80,1.75));{const d=new THREE.DirectionalLight(0xfff0d8,1.4);d.position.set(4,10,8);scene.add(d)}
  const Y=yard(scene,{day:true});bench(scene);const cu=cushion(0xf0a0b8,0xfff0b0);cu.position.set(0,0.54,0.35);cu.scale.set(0.95,0.7,1);scene.add(cu);
  const G=person(r,{kind:'gr',col:0xf3b8c8,skirt:0x7f6fc0,skin:0xf3cfae,belt:0x7f6fc0});scene.add(G);const J=person(r,POJ);giveClub(J);scene.add(J);glossy(J);glossy(G,false);
  const S0=person(r,SATT);scene.add(S0);glossy(S0);
  // 줄 선 백성들
  const L=[[],[],[],[],[],[]];const q2=[];for(let i=0;i<78;i++){const row=Math.floor(i/6),dir=row%2;const x=(dir?-1:1)*(2.6-(i%6)*1.05),z=3.4+row*1.35;q2.push([x,z])}
  const tp=[{kind:'cv',col:0x8fc4a0},{kind:'gat',col:0xf0ece0},{kind:'gr',col:0xf6d27a,skirt:0xd8604a,belt:0xd8604a},{kind:'cv',col:0xe8a07a},{kind:'gat',col:0x8fb4e0},{kind:'gr',col:0xa8d8c8,skirt:0x4f6fb0,belt:0x4f6fb0}];
  q2.forEach(([x,z],i)=>L[(i*5+Math.floor(i/6))%6].push([x,z,Math.PI+((i*37)%7-3)*0.06]));
  // 카메라가 정면(+z)에서 보므로 앞쪽 몇 명은 얼굴이 보이게 옆을 본다
  L.forEach((P,i)=>{const p=person(rng(90+i),{...tp[i],skin:SKIN[i%3]});setFace(p,true);inst(scene,p,P)});
  const side=[];[[-3.4,-0.6,0.9],[-3.1,0.9,1.2],[-3.9,2.1,1.35],[3.5,1.0,-1.1],[3.9,2.2,-1.3]].forEach(([x,z,ry],i)=>{const p=person(rng(50+i),{...tp[(i*2+1)%6],skin:SKIN[i%3]});p.position.set(x,0,z);p.rotation.y=ry;setFace(p,true);scene.add(p);side.push(p)});
  const n2=new THREE.MeshBasicMaterial({map:signTex('마사지','#6a4fb0','#ffffff')});const old=Y.sg.material[4];
  const st=new THREE.Group();for(const x of[-0.42,0.42]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,2.1,0.08),lamb(0x9a6538));l.position.set(x,1.05,0);st.add(l)}for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.86,0.07,0.09),lamb(0x7a4a28));l.position.set(0,0.25+i*0.34,0);st.add(l)}st.scale.y=0.78;st.position.set(1.42,0,Y.Z+2.15);scene.add(st);
  const spk=sparkles(scene,6,r);spk.forEach(q=>q.s.userData.base=q.s.userData.base.map(v=>v*0.6));const H1=sprinkleHearts(scene,7,r,{col:'#ff8fb3',size:0.0013,w:1.2,z:0.55});
  const C=cam(50);const mo=chip('한 달 후',230),ch=chip('대기 3,000명 · 죄인 0명',230);vis(ch,false);const fl=div('flash'),dm=div('dim'),e1=div('end1 out','다음 조선시대편은?'),e2=div('end2 out','팔로우하고 기다려 주세요');
  return t=>{setSky('#8fcdf2','#fdf0d8');const wd=t>=E.wide;
    prone(G);G.userData.butt.visible=true;setFace(G,true);eyeSet(G,0.13);brow(G,-0.5);mouth(G,si,['g1','g2'],t);G.userData.head.rotation.set(-1.3+0.05*Math.sin(t*2),0.1*Math.sin(t*1.7),0.08*Math.sin(t*1.7));G.userData.arms[0].rotation.set(-2.5,0,-0.3);G.userData.arms[1].rotation.set(-2.5,0,0.3);
    // 톡톡톡
    standPose(J);wideLegs(J);const up=ease((t-E.up)/0.4);J.position.set(1.22,0,-0.02+0.55*up);J.rotation.y=-Math.PI/2;const ph=((t-E.t0)/E.dt)%1;swing(J,HIT-0.02-0.22*Math.abs(Math.sin(ph*Math.PI))*(t>=E.t0-0.1?1:0));J.userData.hip.rotation.x=0.14;setFace(J,true);brow(J,-0.4);eyeSet(J,1.1*blink(t));mouth(J,si,['j5'],t);J.userData.head.rotation.set(0.1,t>=E.poj?0.65:0.4,0);
    // 사또: 현판 바꾸기
    standPose(S0);S0.position.set(1.42,1.5,Y.Z+2.05);S0.visible=st.visible=wd;const tn=t>=E.flip+0.35;S0.rotation.y=tn?-0.25:Math.PI+0.55;S0.userData.arms[0].rotation.set(-2.6,0,-0.25);S0.userData.arms[1].rotation.set(tn?-0.2:-2.6,0,tn?0.2:0.25);if(tn)S0.userData.arms[0].rotation.set(-2.7+0.15*Math.sin(t*9),0,-0.5);setFace(S0,true);brow(S0,-0.3);
    {const k=clamp01((t-E.flip)/0.26);Y.sg.rotation.x=0;Y.sg.rotation.y=k<0.5?k*Math.PI:(k-1)*Math.PI;Y.sg.material[4]=k<0.5?old:n2;const b=t>=E.flip+0.26?1+0.16*Math.max(0,1-(t-E.flip-0.26)/0.25):1;Y.sg.scale.setScalar(b)}
    updSpk(spk,t,[headPos(G,0.2),headPos(G,0.05)],t>=E.face&&t<E.poj?1:0);updHearts(H1,t,E.face+0.3,1.15,0.9);if(t>=E.poj)H1.forEach(q=>q.h.visible=false);
    side.forEach((p,i)=>{p.userData.hip.position.y=0.8+0.02*Math.abs(Math.sin(t*4+i));p.userData.head.rotation.y=0.15*Math.sin(t*1.5+i)});
    if(t<E.face){const k=ease(t/1.3);setCam(C,lerp3([-1.75,1.75,-1.35],[-1.7,1.7,-1.1],k),lerp3([0.32,1.0,0.05],[0.32,1.0,0.1],k),54)}
    else if(t<E.poj){const k=ease((t-E.face)/3.5);setCam(C,lerp3([-0.2,1.0,2.75],[-0.1,1.05,2.25],k),[0.05,0.74,0.7],46)}
    else if(!wd){setCam(C,[-0.7,1.45,2.9],[0.68,1.0,0.35],52)}
    else if(t<E.sign){const k=ease((t-E.wide)/1.6);setCam(C,lerp3([0,2.4,6.5],[0,9.5,24],k),lerp3([0,1.4,0],[0,0.4,4.6],k),50)}
    else if(t<E.end-0.05){const k=ease((t-E.sign)/1.6);setCam(C,lerp3([-0.3,2.5,1.2],[-0.1,2.6,0.4],k),lerp3([0.42,3.05,Y.Z+1.6],[0.42,3.0,Y.Z+1.6],k),50)}
    else{const k=ease((t-E.end)/2);setCam(C,lerp3([0,8.6,21.5],[0,9.2,23],k),[0,2.4,4.2],50)}
    vis(mo,t<E.face+0.8);if(t<E.face+0.8)chipPop(mo,t,0.0);const co=t>=E.chip&&t<E.sign;vis(ch,co);if(co)chipPop(ch,t,E.chip);
    const en=t>=E.end;[dm,e1,e2].forEach(e=>vis(e,en));if(en){dm.style.opacity=0.6*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    flashCut(fl,t,wd?(t>=E.sign?E.sign:E.wide):9e9,0.3);caption(si,t);if(en){const c=ui.querySelector('.cap');if(c)c.style.opacity=0}renderer.render(scene,C)};
};
// ===== 커버 =====
S[5]=()=>{ui.classList.add('cover');const r=rng(5101);const scene=new THREE.Scene();dusk(scene,1.08);yard(scene).sg.visible=false;bench(scene);const {S0,J,P}=trio(scene,r);[[-3.3,2.1,-3.4,1],[3.3,2.1,-3.4,1]].forEach(a=>torch(scene,a[0],a[1],a[2],true,1.15));const C=cam(50);titleUI();
  return t=>{setSky(...DK);S0.visible=false;standPose(J);wideLegs(J);swing(J,UP+0.25);J.position.set(0.95,0,-0.2);J.rotation.y=-Math.PI/2+0.75;setFace(J,false);brow(J,-1);glossy(J);tears(J,0.4,1.4);eyeSet(J,1.25);prone(P);setFace(P,false);brow(P,-1);eyeSet(P,1.3);P.userData.head.rotation.y=0.1;setCam(C,[-0.5,0.85,3.55],[0.28,1.72,0],52);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
window.TXT_=n=>TXT[n];window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
