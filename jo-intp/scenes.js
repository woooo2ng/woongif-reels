// ===== 온 세상이 INTP인데, 조선시대라면? (독방편) =====
const YS=['#5fb0f0','#dff1fd'];
const IBA={kind:'gat',col:0x6fae8e,skin:0xebb995,belt:0x3f7a5e};
function gwana(scene,r){morning(scene,1);const Y=yard(scene,{day:true,sign:'관아'});gateBack(scene);return Y}
function shout(K,t,si,n){standPose(K);setFace(K,false);brow(K,1);eyeSet(K,1.05);const s=Math.sin(t*46)*0.03;K.userData.arms[1].rotation.set(-1.62+s,0,-0.12);K.userData.arms[0].rotation.set(0.25,0,-0.7);K.userData.head.rotation.set(0.06,0,0);mouth(K,si,n,t)}
function guards(scene,r,z=1.5){return [-1,1].map(s=>{const p=person(r,POJ);p.position.set(s*1.9,0,z);p.rotation.y=Math.PI;scene.add(p);setFace(p,false);p.userData.arms[1].rotation.set(-0.4,0,0.1);return p})}
function qm(scene,n=1){const a=[];for(let i=0;i<n;i++){const q=textSprite('?',150,'#ffd84d',0.0021);q.material.depthTest=false;q.renderOrder=12;scene.add(q);a.push(q)}return a}
function putQ(q,p,t,t0,dx=0.42,dy=0.62,on=true){q.visible=on&&t>=t0;if(!q.visible)return;const h=headPos(p),k=pop((t-t0)/0.2);q.position.set(h.x+dx,h.y+dy,h.z);q.scale.set(q.userData.base[0]*k,q.userData.base[1]*k,1)}

// ===== 0. 훅: "네 죄를, 네가 알렸다!!" → "죄의 기준이, 뭔데요?" → "…그러게?" =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(8101);const scene=new THREE.Scene();const Y=gwana(scene,r);
  const K=person(r,SATT);K.position.set(0,0.9,-5.4);scene.add(K);glossy(K,false);const P=person(r,PRI);ropes(P);P.position.set(0,0,0.3);P.rotation.y=Math.PI;scene.add(P);glossy(P);
  const G=guards(scene,r);const C=cam(50),T=titleUI(),fl=div('flash'),tEnd=endOf(si,'n1',0.05);const [q1]=qm(scene);
  return t=>{setSky(...YS);
    T.forEach((el,k)=>{el.style.opacity=t<tEnd?1:clamp01(1-(t-tEnd)/0.15);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${t<0.22?1.16-0.16*ease(t/0.22):1})`});
    const cl=t<E.wide;Y.sg.visible=!cl&&t<E.s2;shout(K,t,si,['s1']);if(t<0.16){const u=K.userData;u.mo.visible=true;u.mo.scale.set(1.25,1.1,0.4);u.flat.visible=false}
    if(t>=E.s2){const u=K.userData,k=ease((t-E.s2)/0.3);standPose(K);u.arms[1].rotation.set(-1.62*(1-k)-1.22*k,0,-0.12*(1-k)-0.62*k);u.arms[0].rotation.set(-0.75*k,0,-0.7*(1-k)+0.62*k);brow(K,-0.6);const th=t>=E.s2+0.25;eyeSet(K,1.15*blink(t,0.4),th?0.028:0,th?0.03:0);u.head.rotation.set(-0.12*k,0,0.16*k);mouth(K,si,['s2'],t)}
    G.forEach((p,i)=>{standPose(p);p.userData.arms[i?0:1].rotation.set(-0.3,0,0);brow(p,t>=E.p1?-0.5:0.4);eyeSet(p,1.05*blink(t,i*0.4))});
    tied(P,0);const up=ease((t-E.p1)/0.22);P.userData.head.rotation.set(0.32*(1-up)-0.06*up,0,t>=E.p1+0.8?0.14:0);brow(P,t>=E.p1?-0.35:0);setFace(P,false);eyeSet(P,(t<E.p1?0.75:1.15)*blink(t,0.71));mouth(P,si,['p1'],t);
    putQ(q1,K,t,E.q);
    if(cl){const k=t/E.wide,h=t>=E.hit?Math.sin((t-E.hit)*90)*0.05*Math.max(0,1-(t-E.hit)/0.25):0;setCam(C,lerp3([0.34+h,1.95,-3.05],[0.16+h,2.2,-3.6],ease(k)),[0.06,2.74,-5.4],56-5*k)}
    else if(t<E.pri){const q=t-E.wide,k=ease(q/2.4),s=q<0.25?Math.sin(q*95)*0.06*(1-q/0.25):0;setCam(C,lerp3([0.95+s,2.55,5.0],[0.75,2.3,4.1],k),lerp3([0.12,2.45,-3],[0.1,2.4,-3],k),50)}
    else if(t<E.p1){const k=ease((t-E.pri)/1.3);setCam(C,lerp3([0.14,1.1,-2.75],[0.08,1.12,-2.2],k),[0,1.3,0.3],50)}
    else if(t<E.s2){const k=ease((t-E.p1)/2.4);setCam(C,lerp3([0,1.05,-2.15],[0,1.12,-1.7],k),[0,1.27,0.3],48)}
    else{const k=ease((t-E.s2)/1.9);setCam(C,lerp3([0.2,1.75,-2.8],[0.1,1.8,-3.1],k),[0.05,2.68,-5.4],48)}
    flashCut(fl,t,t>=E.wide?E.wide:E.hit,0.35);caption(si,Math.max(t,0.06));renderer.render(scene,C)};
};

// ===== 1. "매우 칠까요?!" → 곤장은 왜 엉덩이만 → 그럼, 배는요? → …오. =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(8101);const scene=new THREE.Scene();gwana(scene,r);
  const S0=person(r,SATT),J=person(r,POJ),P=person(r,PRI);scene.add(S0,J,P);giveClub(J);ropes(P);[S0,J,P].forEach(p=>glossy(p));
  P.position.set(0,0,0.3);P.rotation.y=Math.PI;const C=cam(50),fl=div('flash'),ch=chip('심문 1분째 · 심문 중단',230);vis(ch,false);const Q=qm(scene,2);
  // 카메라가 -z 쪽에서 +z를 보므로 화면 왼쪽 = +x
  return t=>{setSky(...YS);const lk=ease((t-E.look)/0.28),rn=t<E.stop;
    // 포졸: 곤장 들고 대문에서 전력 질주
    const k0=ease(t/(E.stop-0.1));J.position.set(1.0,0,7.6-7.1*k0);J.rotation.y=Math.PI;standPose(J);if(rn&&k0<0.97)walkPose(J,t*19,0.85);else wideLegs(J,0.8);
    const th=t>=E.j2;swing(J,rn?UP+0.35+0.12*Math.sin(t*19):lk>0?UP+0.35+1.9*lk:UP+0.35);J.userData.hip.rotation.x=rn?0.14:0;setFace(J,false);brow(J,rn?0.9:-0.5);eyeSet(J,1.15*blink(t,0.2),th&&lk<=0?0.026:0,th&&lk<=0?0.028:0);J.userData.head.rotation.set(0.62*lk,0,th&&lk<=0?0.16:0);mouth(J,si,['j1','j2'],t);
    // 사또
    S0.position.set(-1.0,0,0.45);S0.rotation.y=Math.PI;standPose(S0);const u=S0.userData;setFace(S0,false);brow(S0,t<E.stop?0.7:-0.45);eyeSet(S0,1.1*blink(t,0.5),t>=E.s4&&lk<=0?-0.024:0,t>=E.s4&&lk<=0?0.028:0);mouth(S0,si,['s3','s4'],t);
    if(t>=E.stop-0.05&&t<E.s4)u.arms[0].rotation.set(-1.6*pop((t-E.stop+0.05)/0.2),0,-0.15);else if(t>=E.s4&&lk<=0){u.arms[1].rotation.set(-1.22,0,-0.62);u.arms[0].rotation.set(-0.75,0,0.62);u.head.rotation.z=0.12}
    if(lk>0){u.head.rotation.set(0.62*lk,0,0);u.arms[0].rotation.set(-0.75*lk,0,0.55*lk);u.arms[1].rotation.set(-0.75*lk,0,-0.55*lk)}
    // 죄인
    tied(P,0);setFace(P,false);brow(P,-0.35);eyeSet(P,1.15*blink(t,0.71));P.userData.head.rotation.set(-0.06+0.62*lk,0,t>=E.p2&&lk<=0?0.16:0);mouth(P,si,['p2'],t);
    if(lk>=1){[S0,J,P].forEach(p=>{eyeSet(p,0.75,0,-0.025)})}
    const oo=t>=E.oo-0.02;if(oo){[S0,J,P].forEach(p=>{const q=ease((t-E.oo+0.02)/0.2);p.userData.head.rotation.x=0.62-0.6*q;eyeSet(p,1.35);brow(p,-0.8);p.userData.mo.visible=t<endOf(si,'oo');p.userData.mo.scale.set(0.75,0.95,0.4);p.userData.flat.visible=!p.userData.mo.visible})}
    putQ(Q[0],S0,t,E.s4+0.5,-0.42,0.6,t<E.j2);putQ(Q[1],J,t,E.j2+0.35,-0.42,0.62,t<E.p2);
    if(rn){const k=ease(t/E.stop);setCam(C,lerp3([0.35,1.0,-2.6],[0.25,1.35,-3.4],k),lerp3([0.75,1.5,3],[0.25,1.7,0.3],k),52)}
    else if(t<E.s4){setCam(C,[-0.55,1.5,-3.3],[-0.6,1.68,0.4],52)}
    else if(t<E.j2){const k=ease((t-E.s4)/2.3);setCam(C,lerp3([-0.85,1.6,-2.05],[-0.9,1.62,-1.7],k),[-0.98,1.72,0.45],48)}
    else if(t<E.p2){const k=ease((t-E.j2)/1.6);setCam(C,lerp3([0.85,1.55,-2.2],[0.88,1.55,-1.85],k),[0.98,1.82,0.5],52)}
    else if(t<E.look){const k=ease((t-E.p2)/1.2);setCam(C,lerp3([0,1.05,-2.0],[0,1.1,-1.65],k),[0,1.25,0.3],48)}
    else{const k=ease((t-E.look)/2);setCam(C,lerp3([0,1.6,-5.7],[0,1.55,-5.2],k),[0,1.45,0.4],52)}
    const co=t>=E.chip&&t<E.s4+0.9;vis(ch,co);if(co)chipPop(ch,t,E.chip);
    flashCut(fl,t,E.look,0.2);caption(si,t);renderer.render(scene,C)};
};

// ===== 독방 세트: 문턱 z=0, 안쪽 -z =====
function plank2(c1,c2){return new THREE.MeshLambertMaterial({map:planks(c1,c2),side:THREE.DoubleSide})}
function cellRoom(scene){const g=new THREE.Group();scene.add(g);const wm=plank2('#8a6446','#7c583c');
  const f=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3.6),plank2('#b08a5a','#a47e50'));f.rotation.x=-Math.PI/2;f.position.set(0,0.02,-1.8);g.add(f);
  const bk=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3),wm);bk.position.set(0,1.5,-3.6);g.add(bk);for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3),wm);w.rotation.y=-s*Math.PI/2;w.position.set(s*1.8,1.5,-1.8);g.add(w)}
  const c=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3.6),lamb(0x5a4232));c.rotation.x=Math.PI/2;c.position.set(0,3,-1.8);g.add(c);
  // 창
  const win=new THREE.Mesh(new THREE.PlaneGeometry(0.95,0.75),basic(0x3a4560));win.position.set(0,2.2,-3.58);g.add(win);for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.8,0.06),lamb(0x4a3020));b.position.set(-0.36+i*0.24,2.2,-3.55);g.add(b)}
  // 살림: 이불·책·소반·초
  const goods=new THREE.Group();g.add(goods);const pad=rbox(1.35,0.14,2.0,0.12,0xf7f2e6);pad.position.set(-0.85,0.1,-2.45);goods.add(pad);const q=rbox(1.37,0.3,1.2,0.14,0x8b74c0);q.position.set(-0.85,0.27,-2.1);goods.add(q);const qe=rbox(1.39,0.32,0.22,0.08,0xffffff);qe.position.set(-0.85,0.28,-2.68);goods.add(qe);const pl=pillow(0x8b74c0);pl.position.set(-0.85,0.31,-3.15);goods.add(pl);
  const bc=[0x4f7fc4,0xe0a24a,0x5fae90,0xe07f96,0x8b74c0,0xf0ece0];for(let j=0;j<2;j++)for(let i=0;i<6-j*2;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.52,0.1,0.38),lamb(bc[(i+j*2)%6]));b.position.set(1.05+j*0.45-0.1,0.08+i*0.105,-3.1+j*0.5);b.rotation.y=((i*37)%7-3)*0.06;goods.add(b)}
  const ml=meal('국밥',rng(5));ml.position.set(0.75,0.02,-1.55);goods.add(ml);
  // 문틀 + 현판
  const wd=lamb(0x7a4a2c);for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.24,3.1,0.3),wd);p.position.set(s*1.25,1.55,0);g.add(p);const w=new THREE.Mesh(new THREE.BoxGeometry(4,3.1,0.16),lamb(0xe9d6b0));w.position.set(s*3.35,1.55,0);g.add(w)}
  const lt=new THREE.Mesh(new THREE.BoxGeometry(2.8,0.3,0.34),wd);lt.position.set(0,2.72,0);g.add(lt);const tw=new THREE.Mesh(new THREE.BoxGeometry(10.6,1.0,0.16),lamb(0xe9d6b0));tw.position.set(0,3.3,-0.02);g.add(tw);
  const sg=new THREE.Mesh(new THREE.BoxGeometry(1.35,0.55,0.08),[wd,wd,wd,wd,new THREE.MeshBasicMaterial({map:signTex('독방')}),wd]);sg.position.set(0,3.22,0.16);g.add(sg);
  const door=new THREE.Group();const dm=lamb(0x8f5a36);for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.375,2.5,0.08),i%2?dm:lamb(0x9c6640));b.position.set(-0.95+i*0.38,1.27,0);door.add(b)}for(const y of[0.45,2.1]){const b=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.16,0.13),wd);b.position.set(0,y,0);door.add(b)}door.position.set(0,0,0.13);g.add(door);
  // 빛줄기
  const beam1=new THREE.Mesh(new THREE.PlaneGeometry(2.4,4.4),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,map:canvasTex(256,512,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,240,180,.95)');gr.addColorStop(1,'rgba(255,240,180,0)');x.fillStyle=gr;x.beginPath();x.moveTo(w*0.36,0);x.lineTo(w*0.64,0);x.lineTo(w,h);x.lineTo(0,h);x.fill()})}));beam1.position.set(0,1.05,-2.6);beam1.rotation.x=-0.45;g.add(beam1);
  const glow=glowSprite('rgba(255,236,170,1)',5);glow.position.set(0,2.2,-3.2);glow.material.opacity=0;g.add(glow);const L=new THREE.PointLight(0xffe2a0,0,9,1.1);L.position.set(0,2.0,-1.7);g.add(L);
  return {g,goods,win,door,beam1,glow,L,sg}}
function lit(R,k){R.L.intensity=6.5*k;R.beam1.material.opacity=0.6*k;R.glow.material.opacity=0.75*k;R.win.material.color.set(0x3a4560).lerp(new THREE.Color(0xfff3c0),k);R.goods.visible=k>0.5}

// ===== 2. 독방 = 천국 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(8101);const scene=new THREE.Scene();
  const hm=new THREE.HemisphereLight(0xfff6ea,0xa08878,1.7),dl=new THREE.DirectionalLight(0xfff0d8,1.3),d2=new THREE.DirectionalLight(0xfff0e0,0.95);dl.position.set(4,10,7);d2.position.set(-3,5,-8);scene.add(hm,dl,d2);
  const yd=new THREE.Group();scene.add(yd);yard(yd,{day:true}).sg.visible=false;gateBack(yd);const S0=person(r,SATT),P=person(r,PRI),J=person(r,POJ);scene.add(S0,P,J);giveClub(J);glossy(S0,false);glossy(P);glossy(J);
  const rm=new THREE.Group();scene.add(rm);const R=cellRoom(rm);R.door.position.x=2.45;const gd=new THREE.Mesh(new THREE.PlaneGeometry(40,24),lamb(0xe6d2a6));gd.rotation.x=-Math.PI/2;gd.position.set(0,0,12);rm.add(gd);gateBack(rm,10);
  const spk=sparkles(scene,8,r);spk.forEach(q=>q.s.userData.base=q.s.userData.base.map(v=>v*0.6));const sp2=sparkles(scene,8,r);const C=cam(50),fl=div('flash');
  return t=>{setSky(...YS);const cl=t<E.dark;yd.visible=cl;rm.visible=!cl;
    const lv=t<E.l1?0:t<E.l2?0.3*ease((t-E.l1)/0.3):t<E.l3?0.3+0.32*ease((t-E.l2)/0.3):0.62+0.38*ease((t-E.l3)/0.3);
    const inside=!cl;hm.intensity=inside?(t<E.p3?0.75:0.95+0.75*lv):1.7;dl.intensity=inside?0.75+0.5*lv:1.3;d2.intensity=inside?0.25+1.0*lv:0.95;lit(R,lv);
    // 사또
    shout(S0,t,si,['s5','s6','s7']);S0.visible=cl||t>=E.p3;if(cl){S0.position.set(0,0.9,-5.4);S0.rotation.y=0}else{S0.position.set(0.95,0,2.5);S0.rotation.y=Math.PI+0.12;const w=t>=E.face?1:0;if(t>=E.l3){brow(S0,-0.4);S0.userData.arms[1].rotation.set(-0.2,0,0.1);S0.userData.arms[0].rotation.set(-0.1,0,-0.1)}
      if(t>=E.j3-0.05){brow(S0,-0.8);eyeSet(S0,1.4)}}
    // 죄인
    P.visible=!cl;P.position.set(t<E.p3?0:-0.12,0,0.75);P.rotation.y=Math.PI;standPose(P);const u=P.userData;setFace(P,t>=E.l2);brow(P,t<E.l1?-0.9:-0.6);glossy(P,true);eyeSet(P,(1.05+0.35*lv)*blink(t,0.3));mouth(P,si,['p3','p4','p5'],t);u.head.rotation.set(-0.04,0,0);
    if(t>=E.p3){const h=0.4+0.6*lv;u.arms[0].rotation.set(-1.18*h,0,0.6*h);u.arms[1].rotation.set(-1.18*h,0,-0.6*h)}
    tears(P,t,t>=E.face-0.3&&t<E.poj?0.75:0);
    updSpk(spk,t,[headPos(P,0.4),headPos(P,0.15)],lv>0.5&&t>=E.l2&&(t<E.hv||t>=E.face)&&t<E.poj?1:0);updSpk(sp2,t,[new THREE.Vector3(-0.8,0.9,-2.2),new THREE.Vector3(0.9,0.9,-2.6),new THREE.Vector3(0,1.8,-3)],t>=E.hv&&t<E.face?1:0);
    // 포졸
    const jo=t>=E.poj;J.visible=jo;if(jo){P.visible=false;J.position.set(-0.42,0,1.1);J.rotation.y=Math.PI+0.0;standPose(J);const dn=ease((t-E.poj)/0.42);const c=J.userData.club;setFace(J,t>=E.hope);brow(J,-0.8);const e=t>=E.j3;eyeSet(J,1.3*blink(t,0.1),e?0:0.02,0);
      swing(J,-0.35-0.5*(1-dn));c.visible=dn<1;if(dn>=1){J.userData.arms[0].rotation.set(-0.95,0,0.62);J.userData.arms[1].rotation.set(-0.95,0,-0.62)}J.userData.head.rotation.set(e?0:0.25,e?0.32:0,0);mouth(J,si,['j3'],t);if(t>=E.hope)J.userData.head.rotation.set(0.05,-0.12,0);S0.position.set(0.75,0,1.75);S0.rotation.y=Math.PI-0.25;eyeSet(S0,1.3,t>=E.j3?0.02:0);S0.userData.head.rotation.set(0,-0.25,0)}
    if(cl){const k=ease(t/E.dark);setCam(C,lerp3([-0.4,2.1,-2.95],[-0.2,2.25,-3.5],k),[0.02,2.72,-5.4],54)}
    else if(t<E.p3){const k=ease((t-E.dark)/0.8);R.door.position.x=2.45*ease((t-E.dark)/0.5);setCam(C,lerp3([0,1.75,5.3],[0,1.65,4.5],k),[0,1.55,-1],48)}
    else if(t<E.hv){const k=ease((t-E.p3)/4);setCam(C,lerp3([0.12,1.45,-2.3],[0.12,1.5,-1.75],k),lerp3([0.24,1.62,0.75],[0.2,1.66,0.75],k),52)}
    else if(t<E.face){P.visible=false;S0.visible=false;const k=ease((t-E.hv)/0.6);setCam(C,lerp3([0,1.7,2.3],[0,1.6,1.5],k),[0,1.15,-3],58)}
    else if(!jo){const k=ease((t-E.face)/1.1);setCam(C,lerp3([-0.06,1.52,-1.45],[-0.1,1.54,-1.15],k),[-0.12,1.66,0.75],46)}
    else{const k=ease((t-E.poj)/3.4);setCam(C,lerp3([0.05,1.5,-2.5],[-0.08,1.55,-1.95],k),lerp3([0.12,1.6,1.1],[0.06,1.68,1.1],k),52)}
    flashCut(fl,t,t>=E.hv?(t>=E.face?9e9:E.hv):9e9,0.55);caption(si,t);renderer.render(scene,C)};
};

// ===== 3. 한 달 후: 텅 빈 마을 → 독방 줄 → 사또 "…빈방, 없다." =====
const TP=[{kind:'cv',col:0x8fc4a0},{kind:'gat',col:0xf0ece0},{kind:'gr',col:0xf6d27a,skirt:0xd8604a,belt:0xd8604a},{kind:'cv',col:0xe8a07a},{kind:'gat',col:0x8fb4e0},{kind:'gr',col:0xa8d8c8,skirt:0x4f6fb0,belt:0x4f6fb0}];
function leaf(){const m=new THREE.Mesh(new THREE.CircleGeometry(0.16,6),new THREE.MeshLambertMaterial({color:0xe08a3a,side:THREE.DoubleSide}));m.scale.set(1,1.6,1);return m}
function quiltBody(p){const u=p.userData;[...u.arms,...u.legs].forEach(a=>a.visible=false);u.skirt.visible=false;const g=new THREE.Group();const pts=[[0.0,-0.36],[0.62,-0.36],[0.7,-0.2],[0.66,0.1],[0.52,0.42],[0.36,0.62],[0.24,0.72]].map(a=>new THREE.Vector2(...a));const b=new THREE.Mesh(new THREE.LatheGeometry(pts,40),new THREE.MeshLambertMaterial({color:0x8b74c0,side:THREE.DoubleSide}));g.add(b);
  for(const [y,rad,c] of[[0.66,0.3,0xffffff],[-0.3,0.67,0xffffff],[-0.12,0.695,0xf6d86a]]){const o=new THREE.Mesh(new THREE.TorusGeometry(rad,y>0.5?0.085:0.05,12,44),smooth(c));o.rotation.x=Math.PI/2;o.position.y=y;g.add(o)}u.hip.add(g);return g}
S[3]=()=>{
  const si=3,E=EV(si),r=rng(8303);const scene=new THREE.Scene();morning(scene,1);const C=cam(50),fl=div('flash');
  // A 텅 빈 마을
  const A=new THREE.Group();scene.add(A);{const g=new THREE.Mesh(new THREE.PlaneGeometry(80,80),lamb(0xe6d2a6));g.rotation.x=-Math.PI/2;A.add(g);
    for(const s of[-1,1])for(let i=0;i<5;i++){const h=i%2?hut({lean:0}):hanok(2.4,1.35,1.7);h.position.set(s*(3.7+(i%2)*0.3),0,2-i*4.1);h.rotation.y=-s*Math.PI/2*0.75;h.scale.setScalar(1.25);A.add(h)}
    const s1=stall(0xe8504a);s1.position.set(-1.9,0,2.6);s1.rotation.y=0.6;s1.scale.setScalar(1.1);A.add(s1);const s2=stall(0x4f7fc4);s2.position.set(2.0,0,-1.6);s2.rotation.y=-0.6;s2.scale.setScalar(1.1);A.add(s2);for(const [x,z,k,c] of[[-7,-6,2,0x8fbf74],[7,-9,2.2,0xf2a9bd],[0.5,-24,3,0x8fbf74]])tree(A,x,z,k,c)}
  const Lf=[0,1,2].map(()=>{const l=leaf();A.add(l);return l});
  // B 독방 건물과 줄
  const B=new THREE.Group();scene.add(B);{const g=new THREE.Mesh(new THREE.PlaneGeometry(160,160),lamb(0xe2cfa2));g.rotation.x=-Math.PI/2;B.add(g);const N=7,w=1.9;
    const bd=new THREE.Mesh(new THREE.BoxGeometry(N*w+0.6,2.7,2),lamb(0xe9d6b0));bd.position.set(0,1.35,-1);B.add(bd);roof(B,0,2.65,-0.9,N*w+2.4,4);
    for(let i=0;i<N;i++){const x=(i-(N-1)/2)*w;const d=new THREE.Mesh(new THREE.BoxGeometry(1.15,1.95,0.1),lamb(0x8f5a36));d.position.set(x,0.98,0.05);B.add(d);for(const y of[0.4,1.6]){const b=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.1,0.13),lamb(0x6a4226));b.position.set(x,y,0.06);B.add(b)}const wn=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.34),basic(0xffdf8a));wn.position.set(x,1.32,0.115);B.add(wn);for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.36,0.03),lamb(0x4a3020));b.position.set(x-0.14+k*0.14,1.32,0.125);B.add(b)}
      const c=new THREE.Mesh(new THREE.BoxGeometry(0.16,2.7,0.16),smooth(0xb8382c));c.position.set(x+w/2,1.35,0.1);B.add(c);const tg=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.24),new THREE.MeshBasicMaterial({map:signTex('사용 중','#e2483a','#ffffff')}));tg.position.set(x,2.18,0.13);B.add(tg)}
    const sg=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.0,0.1),[0,0,0,0,1,0].map(q=>q?new THREE.MeshBasicMaterial({map:signTex('독방')}):lamb(0x2a2024)));sg.position.set(0,3.35,1.55);B.add(sg)}
  const pos=[];for(let row=0;row<14;row++)for(let i=0;i<7;i++){const dir=row%2?1:-1;pos.push([dir*(i-3)*1.85,2.7+row*2.5])}
  {const pm=smooth(0xb8382c),rp=smooth(0xf0c850);for(let row=0;row<13;row++){const z=3.95+row*2.5,o=row%2?1:-1;const x0=o>0?-6.6:-4.9,x1=o>0?4.9:6.6;const b=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,0.07,0.07),rp);b.position.set((x0+x1)/2,0.78,z);B.add(b);for(let k=0;k<5;k++){const q=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,0.95,10),pm);q.position.set(x0+(x1-x0)*k/4,0.47,z);B.add(q)}}}
  const PL=[[],[],[],[],[],[]];pos.forEach(([x,z],i)=>PL[(i*5+Math.floor(i/7)*2)%6].push([x,z,((i*47)%63)/10]));PL.forEach((q,i)=>{const p=person(rng(90+i),{...TP[i],skin:SKIN[i%3]});eyeSet(p,1);p.userData.head.rotation.x=0.18;inst(B,p,q)});
  // C 독방 안 사또
  const D=new THREE.Group();scene.add(D);const R=cellRoom(D);lit(R,0.85);R.goods.children.forEach((c,i)=>{if(i<4)c.position.x-=0.12});{const g=new THREE.Mesh(new THREE.PlaneGeometry(30,24),lamb(0xe6d2a6));g.rotation.x=-Math.PI/2;g.position.set(0,0,12);D.add(g);gateBack(D,12)}
  const S0=person(r,SATT);D.add(S0);glossy(S0);quiltBody(S0);const I=person(r,IBA);D.add(I);glossy(I,false);
  const op=new THREE.Group();const ob=rbox(0.62,0.07,0.44,0.05,0x4f7fc4);op.add(ob);const pg=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.03,0.4),lamb(0xfffaf0));pg.position.y=0.045;op.add(pg);op.position.set(0.05,0.08,-0.95);op.rotation.y=0.15;D.add(op);
  const tag=new THREE.Mesh(new THREE.PlaneGeometry(1.25,0.49),new THREE.MeshBasicMaterial({map:signTex('사용 중','#e2483a','#ffffff')}));tag.position.set(0.25,1.62,0.24);D.add(tag);
  const mo=chip('한 달 후',230),c1=chip('독방 대기 3,000명',230),c2=chip('대화 0건',350);c1.style.fontSize=c2.style.fontSize='64px';c2.style.background='#8b6fd8';c2.style.color='#fff';
  return t=>{setSky(...YS);const a=t<E.line,b=!a&&t<E.iba,d=t>=E.iba;A.visible=a;B.visible=b;D.visible=d;
    Lf.forEach((l,i)=>{const q=t*1.5+i*1.7;l.position.set(-3+((q*1.3)%6),0.25+0.45*Math.abs(Math.sin(q*2.2)),3.2-i*2.2);l.rotation.set(q*3,q*2,q)});
    if(d){const o=ease((t-E.iba-0.04)/0.24),cs=ease((t-E.close-0.05)/0.55);R.door.position.x=2.45*o*(1-cs);
      S0.position.set(-0.05,0.02,-1.75);const u=S0.userData;u.hip.position.y=0.42;u.hip.rotation.set(0,0,0);const tn=ease((t-E.turn)/0.35);S0.rotation.y=Math.PI*0.86*(1-tn);setFace(S0,false);brow(S0,-0.15);eyeSet(S0,(t<E.turn?1:0.7)*blink(t,0.35));u.head.rotation.set(0.04,0,0.05*tn);mouth(S0,si,['s8'],t);u.hip.position.y=0.42+0.012*Math.sin(t*3);
      const out=t>=E.close;I.position.set(out?-0.98:-0.62,0,out?1.2:0.95);standPose(I);I.rotation.y=out?0.35:Math.PI;setFace(I,false);brow(I,out?-0.9:0.6);eyeSet(I,out?1.35:1.15);mouth(I,si,['b1'],t);if(!out){I.userData.arms[1].rotation.set(-1.5,0,0.2);I.userData.arms[0].rotation.set(-1.7+0.15*Math.sin(t*14),0,-0.2)}else{I.userData.arms[1].rotation.set(-0.35,0,0.1);I.userData.arms[0].rotation.set(-0.35,0,-0.1)}
      I.visible=!(t>=E.sat&&t<E.close);op.visible=true;const lb=t>=E.lab;tag.visible=lb;if(lb){const k=pop((t-E.lab)/0.2);tag.scale.setScalar(k);tag.rotation.z=0.12*Math.sin((t-E.lab)*14)*Math.max(0,1-(t-E.lab)/0.7)}}
    if(a){const k=ease(t/1.6);setCam(C,lerp3([0,1.9,9.6],[0,1.7,8.0],k),[0,2.0,-4],50)}
    else if(b){const k=ease((t-E.line)/2.1);setCam(C,lerp3([0.4,3.6,10.5],[0,12.5,30],k),lerp3([0,2.7,0],[0,0.8,7.5],k),48)}
    else if(t<E.sat){const k=ease((t-E.iba)/2.2);setCam(C,lerp3([0.35,1.35,-3.0],[0.25,1.4,-2.75],k),[-0.42,1.68,1],50);S0.visible=false;R.beam1.visible=R.glow.visible=false}
    else if(t<E.close){S0.visible=true;R.beam1.visible=R.glow.visible=true;const k=ease((t-E.sat)/2.2);setCam(C,lerp3([0.12,1.35,2.5],[0.02,1.25,1.5],k),[-0.03,1.12,-1.75],48)}
    else{S0.visible=true;setCam(C,[-0.2,1.6,6.1],[-0.24,1.75,0],50)}
    vis(mo,a);if(a)chipPop(mo,t,0.05);const co=b&&t>=E.chip;vis(c1,co);vis(c2,co&&t>=E.chip+0.25);if(co){chipPop(c1,t,E.chip);chipPop(c2,t,E.chip+0.25)}
    flashCut(fl,t,t>=E.close?9e9:t>=E.sat?9e9:E.line,0.2);caption(si,t);renderer.render(scene,C)};
};

// ===== 4. 진짜 무서운 벌: 잔치 + 자기소개 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(8404);const scene=new THREE.Scene();const hm=new THREE.HemisphereLight(0xfff6ea,0xa08878,1.7),dl=new THREE.DirectionalLight(0xfff0d8,1.3),d2=new THREE.DirectionalLight(0xfff0e0,0.95);dl.position.set(4,10,7);d2.position.set(-3,5,-8);scene.add(hm,dl,d2);
  const yg=new THREE.Group();scene.add(yg);const Y=yard(yg,{day:true});Y.sg.visible=false;gateBack(scene,14);const g0=new THREE.Mesh(new THREE.PlaneGeometry(120,120),lamb(0xe6d2a6));g0.rotation.x=-Math.PI/2;g0.position.y=-0.03;scene.add(g0);for(const [x,z,k,c] of[[-9,12,2.3,0xf2a9bd],[9.4,11,2.2,0x8fbf74],[-9.5,5,2,0x8fbf74],[9.6,4,2,0xf2a9bd]])tree(scene,x,z,k,c);const Z0=0.6;
  const K=oldKing(r),I=person(r,IBA),P=person(r,PRI),S0=person(r,SATT),J=person(r,POJ);scene.add(K,I,P,S0,J);[P,S0,J,K,I].forEach(p=>glossy(p));
  const M=[[P,0],[S0,-0.95],[J,0.95]];M.forEach(([p,x])=>{p.position.set(x,0,Z0);p.rotation.y=Math.PI});
  // 군중: 무릎 / 엎드림 / 만세 / 걷기
  const GN={st:new THREE.Group(),kn:new THREE.Group(),bw:new THREE.Group(),bz:new THREE.Group()};Object.values(GN).forEach(g=>scene.add(g));const WK=TP.map(()=>{const g=new THREE.Group();scene.add(g);return g});
  const ps=[];for(let row=0;row<8;row++)for(let i=0;i<8;i++){const x=(i-3.5)*1.12+(row%2?0.3:-0.2),z=1.8+row*1.3;ps.push([x,z])}
  const PL=TP.map(()=>[]);ps.forEach((q,i)=>PL[(i*5+Math.floor(i/8))%6].push(q));const dirs=[-1.35,1.5,0.35,-0.5,2.0,-2.2];
  PL.forEach((q,i)=>{const mk=f=>{const p=person(rng(90+i),{...TP[i],skin:SKIN[i%3]});setFace(p,false);brow(p,-0.9);f(p);return p};const at0=q.map(([x,z])=>[x,z,Math.PI]);
    inst(GN.kn,mk(p=>kneel(p,0)),at0);inst(GN.bw,mk(p=>{kneel(p,1)}),at0);inst(GN.bz,mk(p=>{standPose(p);armUp(p,0,1);armUp(p,1,1);setFace(p,true);p.userData.head.rotation.x=-0.1}),at0);inst(GN.st,mk(p=>{standPose(p);p.userData.head.rotation.y=i%2?0.7:-0.7;eyeSet(p,1.3)}),at0);inst(WK[i],mk(p=>{walkPose(p,0.9,0.5);p.userData.head.rotation.x=0.22}),q.map(([x,z])=>[x,z,dirs[i]]))});
  const rain=new THREE.Group();const C=cam(50),fl=div('flash'),dk=div('dim');dk.style.background='rgba(24,18,60,.55)';const dm=div('dim'),e1=div('end1 out','다음 조선시대편은?'),e2=div('end2 out','팔로우하고 기다려 주세요');
  const conf=[];const cr=rng(9);for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.11,0.16),new THREE.MeshBasicMaterial({color:[0xff7a9a,0xffd84d,0x7fd8a0,0x8fb4ff,0xc9a8ff][i%5],side:THREE.DoubleSide}));scene.add(m);conf.push({m,x:(cr()-0.5)*7,z:-1.5+cr()*7,y:3+cr()*4,v:1.1+cr()*0.9,ph:cr()*6})}
  return t=>{const th=t>=E.th&&t<E.b2;const dkk=t>=E.th?Math.min(1,(t-E.th)/0.15)*clamp01(1-(t-E.b2)/0.3):0;setSky(lerpCol('#5fb0f0','#2a2358',dkk),lerpCol('#dff1fd','#6a5a90',dkk));hm.intensity=1.7-0.75*dkk;dl.intensity=1.3-0.8*dkk;d2.intensity=0.95-0.25*dkk;vis(dk,false);
    const bow=t>=E.bow&&t<E.cB,jy=t>=E.cB&&t<E.go,sc=t>=E.go;GN.kn.visible=t<E.bow;GN.bw.visible=bow;GN.bz.visible=jy&&t<E.drop;GN.st.visible=jy&&t>=E.drop;WK.forEach((g,i)=>{g.visible=sc;const q=Math.max(0,t-E.go);g.position.set(Math.sin(dirs[i])*q*1.7,0.05*Math.abs(Math.sin(t*11+i)),Math.cos(dirs[i])*q*1.7)});
    if(jy)GN.bz.position.y=t<E.eye?0.22*Math.abs(Math.sin((t-E.cB)*9)):0;
    // 왕
    const u=K.userData;K.position.set(0,0.9,-5.4);K.rotation.y=0;const fr=t>=E.fr;const back=(t>=E.pale&&t<E.k2)||(t>=E.th&&t<E.b2)||t>=E.cB;yg.visible=!back;K.visible=!back||sc;
    if(t<E.cA)shout(K,t,si,['k1','k2','k3']);else{standPose(K);setFace(K,false);mouth(K,si,['k4'],t);brow(K,fr?-0.8:0.6);u.arms[0].rotation.set(0.15,0,-0.45);u.arms[1].rotation.set(0.15,0,0.45);if(t>=E.b2)u.head.rotation.set(0,-0.12,0);
      if(fr){const f=t<E.k4;u.head.rotation.set(0,f?0:0.5,0);eyeSet(K,f?1.45:1.05*blink(t,0.2),f?0:0.03,0);u.arms[0].rotation.set(0,0,0);u.arms[1].rotation.set(t>=E.k4?-1.2:0,0,t>=E.k4?-0.62:0)}else eyeSet(K,1.05)}
    sweat(K,t,fr&&t<E.cB?1:0);if(t>=E.k1&&t<E.pale&&t>vt(LN(si,'k1')[0]+1.2)){u.arms[1].rotation.x=-2.7}
    if(t>=E.cB){u.arms[1].rotation.set(0.1,0,0.1);if(sc){const q=t-E.go;K.rotation.y=-1.35;K.position.set(0.9-1.3*q,0,-1.5+0.3*q);walkPose(K,t*11,0.35);eyeSet(K,1.1,0.03)}}
    // 이방
    I.position.set(0.98,0.9,-5.3);standPose(I);setFace(I,false);eyeSet(I,1.05*blink(t,0.6));const wh=t>=E.b2&&t<E.fr;I.rotation.y=wh?-0.85:-0.1;I.userData.hip.rotation.z=wh?0.12:0;I.userData.arms[0].rotation.set(wh?-2.3:0,0,wh?0.5:0);mouth(I,si,['b2'],t);I.visible=t>=E.b2&&t<E.fr;
    // 앞줄 셋
    M.forEach(([p,x],i)=>{const v=p.userData;standPose(p);v.hip.rotation.set(0,0,0);v.hip.position.set(0,0.8,0);v.skirt.scale.y=1;v.skirt.position.y=p===S0?-0.34:-0.14;v.head.rotation.set(0,0,0);p.position.set(x,0,Z0);p.rotation.y=Math.PI;v.arms.forEach(a=>a.rotation.set(0,0,0));
      if(t<E.cB){const bk=t>=E.bow?ease((t-E.bow)/0.18):0;kneel(p,bk*0.72);setFace(p,false);const pl=t>=E.pale;brow(p,pl?-1:-0.4);eyeSet(p,pl?1.4:1.05*blink(t,i*0.3));sweat(p,t,pl&&t<E.bow?1:0);tears(p,t,t>=E.th+0.25?1.1:0);if(t>=E.th&&t<E.bow){const s=Math.sin(t*60)*0.02;v.head.rotation.z=s;v.arms[0].rotation.set(-2.75,0,0.02);v.arms[1].rotation.set(-2.75,0,-0.02)}
        if(bk>0){v.head.rotation.x=-0.75;eyeSet(p,0.15);const s=Math.sin(t*16+i);v.hip.rotation.x+=0.05*s}mouth(p,si,p===P?['p6','cA']:['cA'],t);if(p===P&&t>=E.pale&&t<E.k2){v.arms[1].rotation.set(-1.9,0,-0.25)}}
      else if(!sc){tears(p,t,0);sweat(p,t,0);const ey=t>=E.eye,dn=ease((t-E.drop)/0.4);armUp(p,0,1-0.97*dn);armUp(p,1,1-0.97*dn);if(!ey){p.position.y=0.25*Math.abs(Math.sin((t-E.cB)*9+i*0.4));setFace(p,true);brow(p,-0.4);eyeSet(p,0.15);mouth(p,si,['cB'],t)}else{mouth(p,si,[],t);setFace(p,false);brow(p,-0.7);const tn=pop((t-E.eye-0.08-i*0.05)/0.18);const dr=p===P?1:p===S0?-1:1;const aw=t>=E.drop+0.15;v.head.rotation.y=(aw?-0.6:0.62)*dr*(aw?ease((t-E.drop-0.15)/0.2):tn);eyeSet(p,1.35*(Math.abs(t-E.eye-0.42)<0.05?0.1:1),0,0)}}
      else{const q=t-E.go,ry=[Math.PI+1.25,Math.PI-1.45,Math.PI*0.5][i]+(i===2?0.1:0);const dir=i===0?0.0:i===1?1:-1;const R0=[0.25,-1.75,1.75][i];p.rotation.y=Math.PI+(R0-Math.PI-0)*0+0;const a=[0.35,-1.7,1.7][i];p.rotation.y=a;p.position.set(x+Math.sin(a)*q*1.5,0,Z0+Math.cos(a)*q*1.5);walkPose(p,t*11+i,0.5);v.head.rotation.x=0.25;setFace(p,false);brow(p,-0.4);eyeSet(p,1)}
    });
    conf.forEach(q=>{const s=t-E.cB;q.m.visible=s>0&&!sc;const y=q.y-((s*q.v)%5);q.m.position.set(q.x+0.2*Math.sin(t*2+q.ph),Math.max(0.03,y),q.z);q.m.rotation.set(t*3+q.ph,t*2,q.ph)});
    // 카메라
    if(t<E.pale){const s=t<0.35?Math.sin(t*95)*0.08*(1-t/0.35):0,k=ease(t/2.4);setCam(C,lerp3([0.5+s,1.95,-2.3],[0.25+s,2.15,-3.3],k),[0.1,2.72,-5.4],54)}
    else if(t<E.k2){const k=ease((t-E.pale)/2.3);setCam(C,lerp3([0,1.25,-2.5],[0,1.2,-1.9],k),[0,1.28,Z0],50)}
    else if(t<E.th){const k=ease((t-E.k2)/2.6);setCam(C,lerp3([-0.35,2.1,-3.1],[-0.12,2.3,-3.65],k),[0.02,2.72,-5.4],50)}
    else if(t<E.cA){const q=t-E.th,s=q<0.3?Math.sin(q*95)*0.06*(1-q/0.3):0;setCam(C,[0+s,1.4,-3.6+0.35*q],[0,1.4,Z0],52)}
    else if(t<E.b2){const k=ease((t-E.cA)/3.2);setCam(C,lerp3([0,2.3,-2.9],[0,3.3,-4.0],k),lerp3([0,1.0,1.0],[0,1.0,2.2],k),54)}
    else if(!fr){const k=ease((t-E.b2)/4);setCam(C,lerp3([0.5,1.45,-1.5],[0.46,1.5,-1.85],k),[0.45,2.62,-5.4],50)}
    else if(t<E.cB){const k=t<E.k4?ease((t-E.fr)/0.12)*0.5+0.5*clamp01((t-E.fr)/1):1;setCam(C,lerp3([0.2,1.65,-2.5],[0.05,1.75,-3.1],k),[0,2.68,-5.4],48)}
    else if(t<E.eye){const k=ease((t-E.cB)/1.8);setCam(C,lerp3([0,2.2,-3.6],[0,2.7,-4.9],k),[0,1.8,2],54)}
    else if(!sc){const k=ease((t-E.eye)/1.2);setCam(C,lerp3([0,1.65,-4.6],[0,1.65,-4.2],k),[0,1.6,Z0],50)}
    else{const k=ease((t-E.go)/1.6);setCam(C,lerp3([0,4.0,-6.0],[0,6.6,-8.6],k),[0,1.7,3.2],54)}
    const en=t>=E.end;[dm,e1,e2].forEach(e=>vis(e,en));if(en){dm.style.opacity=0.55*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    flashCut(fl,t,t>=E.th&&t<E.cA?(t<E.th+0.16?E.th:E.th+0.2):t<0.2?0:9e9,0.9);caption(si,t);if(en){const c=ui.querySelector('.cap');if(c)c.style.opacity=0}renderer.render(scene,C)};
};
// ===== 커버: 독방 앞에서 감격한 죄인 =====
S[5]=()=>{ui.classList.add('cover');const r=rng(8101);const scene=new THREE.Scene();const Y=gwana(scene,r);const S0=person(r,SATT),P=person(r,PRI);ropes(P);scene.add(S0,P);glossy(P);glossy(S0,false);const C=cam(50);titleUI();const [q]=qm(scene);
  return t=>{setSky(...YS);P.position.set(0.46,0,-0.95);P.rotation.y=Math.PI-0.1;tied(P,0);setFace(P,false);brow(P,-0.4);eyeSet(P,1.3);P.userData.head.rotation.set(-0.05,0,0.14);S0.position.set(-0.68,0,0.5);S0.rotation.y=Math.PI+0.1;shout(S0,0.2,0,['s1']);S0.userData.mo.visible=true;S0.userData.mo.scale.set(1.25,1.2,0.4);S0.userData.flat.visible=false;putQ(q,P,1,0,-0.42,0.42);setCam(C,[0,0.95,-4.6],[0,1.78,0],50);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
window.TXT_=n=>TXT[n].map(x=>Array.isArray(x)?x[0]:x);window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
