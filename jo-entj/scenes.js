// ===== 0. 훅: 0초 호통 → '유배' 도장 쾅 → 태연한 죄인 "그래서, 몇 년이옵니까?" =====
const YS=['#5fb0f0','#dff1fd'];
function kingShout(K,t,si,n){standPose(K);setFace(K,false);brow(K,1);eyeSet(K,1.05);const s=Math.sin(t*46)*0.03;K.userData.arms[1].rotation.set(-1.62+s,0,-0.12);K.userData.arms[0].rotation.set(0.25,0,-0.7);K.userData.head.rotation.set(0.06,0,0);mouth(K,si,n,t)}
function shotKing(C,k,x=0,y=0.9,z=-5.4){setCam(C,lerp3([x+0.3,y+1.1,z+2.4],[x+0.18,y+1.32,z+1.8],ease(k)),[x+0.08,y+1.84,z],56-5*k)}
function shotCourt(C,q){const k=ease(q/1.6),sh=q<0.25?Math.sin(q*95)*0.06*(1-q/0.25):0;setCam(C,lerp3([0.95+sh,2.55,5.0],[0.8,2.35,4.3],k),lerp3([0.12,2.45,-3],[0.1,2.4,-3],k),50)}
S[0]=()=>{
  const si=0,E=EV(si),r=rng(7101);const scene=new THREE.Scene();const {Y,off}=court(scene,r);
  const K=oldKing(r);K.position.set(0,0.9,-5.4);scene.add(K);const P=person(r,PRS);ropes(P);P.position.set(0,0,0.3);P.rotation.y=Math.PI;scene.add(P);glossy(P);
  const G=[-1,1].map(s=>{const p=person(r,SOL);p.position.set(s*1.0,0,0.55);p.rotation.y=Math.PI;scene.add(p);return p});
  const C=cam(50),T=titleUI(),fl=div('flash'),sp=stampUI(),tEnd=endOf(si,'n1',0.05);const gl=glowSprite('rgba(255,255,255,1)',0.01);gl.material.depthTest=false;scene.add(gl);
  const q1=textSprite('?',150,'#ffd84d',0.0019);scene.add(q1);
  return t=>{setSky(...YS);
    T.forEach((el,k)=>{el.style.opacity=t<tEnd?1:clamp01(1-(t-tEnd)/0.15);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${t<0.22?1.16-0.16*ease(t/0.22):1})`});
    const cl=t<E.wide;Y.sg.visible=!cl;kingShout(K,t,si,['k1','k2']);if(t<0.16){const u=K.userData;u.mo.visible=true;u.mo.scale.set(1.25,1.1,0.4);u.flat.visible=false}
    if(t>=E.k2&&t<E.p1){const w=Math.sin(t*15);K.userData.arms[0].rotation.set(-1.4+0.35*w,0,-0.55);K.userData.arms[1].rotation.set(-1.75-0.35*w,0,0.35);K.userData.hip.position.y=0.8+0.05*Math.abs(w)}
    if(t>=E.k3){K.userData.arms[1].rotation.set(-0.25,0,0.1);K.userData.arms[0].rotation.set(-0.1,0,-0.12);brow(K,-0.7);eyeSet(K,1.15*blink(t,0.2),t<E.p2?0.02*Math.sin(t*8):0);mouth(K,si,['k3','k4'],t);if(t>=E.k4)K.userData.head.rotation.set(0,0,0.3*ease((t-E.k4)/0.15))}
    off.forEach(({p,s,i})=>{standPose(p);const sc=t>=E.wide;p.userData.hip.rotation.x=sc?0.32:0;p.userData.arms.forEach((a,j)=>a.rotation.set(-1.0,0,(j?-1:1)*0.4));p.userData.head.rotation.x=0.15;brow(p,-0.8);setFace(p,false);eyeSet(p,t>=E.lift&&t<E.k3?1.4:1);p.position.y=0;if(t>=E.lift&&t<E.k3)p.userData.head.rotation.y=(s<0?1:-1)*0.35*(p.position.z<0.3?-1:1)*(s<0?1:1)});
    G.forEach((p,i)=>{standPose(p);setFace(p,false);brow(p,0.4);p.userData.arms[i?0:1].rotation.set(-0.45,0,(i?1:-1)*0.5);if(t>=E.lift){brow(p,-0.8);eyeSet(p,1.3,(i?0.025:-0.025)*-1)}else eyeSet(p,1)});
    tied(P,0);const up=ease((t-E.lift)/0.22);P.userData.head.rotation.set(t<E.k2?0.12:0.38*(1-up)-0.06*up,0,0);setFace(P,t>=E.p2+0.9);brow(P,t>=E.p2?-0.25:0);eyeSet(P,(t>=E.k2&&t<E.lift?0.6:1.12)*blink(t,0.71));mouth(P,si,['p1','p2'],t);if(t>=E.gl)setFace(P,true);
    q1.visible=t>=E.k4;if(q1.visible){const h=headPos(K);const k=pop((t-E.k4)/0.2);q1.position.set(h.x+0.42,h.y+0.62,h.z+0.1);q1.scale.set(q1.userData.base[0]*k,q1.userData.base[1]*k,1)}
    {const s=t-E.gl;gl.visible=s>0&&s<0.45;if(gl.visible){const h=headPos(P);gl.position.set(h.x-0.17,h.y+0.33,h.z-0.3);gl.scale.setScalar(0.04+0.2*Math.sin(clamp01(s/0.45)*Math.PI))}}
    if(cl)shotKing(C,t/E.wide);
    else if(t<E.pri)shotCourt(C,t-E.wide);
    else if(t<E.k2){const k=ease((t-E.pri)/3);setCam(C,lerp3([0.12,1.12,-2.75],[0.06,1.12,-1.95],k),lerp3([0,1.24,0.3],[0,1.2,0.3],k),50)}
    else if(t<E.p1){const k=ease((t-E.k2)/2.9),s=t-E.k2,sh=Math.sin(t*70)*0.012;setCam(C,lerp3([-0.55+sh,2.0,-2.7],[-0.35+sh,2.15,-3.2],k),[0,2.4,-5.4],50)}
    else if(t<E.k3){const k=ease((t-E.p1)/2.3);setCam(C,lerp3([0,1.05,-1.95],[0,1.12,-1.45],k),lerp3([0,1.2,0.3],[0,1.22,0.3],k),48)}
    else if(t<E.p2){const k=ease((t-E.k3)/1.2);setCam(C,lerp3([0.3,2.5,-3.5],[0.2,2.5,-3.65],k),[0,2.5,-5.4],46)}
    else if(t<E.k4){const k=ease((t-E.p2)/2);setCam(C,lerp3([-0.2,1.15,-1.35],[-0.12,1.18,-1.05],k),[0,1.24,0.3],46)}
    else setCam(C,[0.15,2.5,-3.55],[0.06,2.62,-5.4],46);
    updStamp(sp,t,E.stamp,E.pri);flashCut(fl,t,t>=E.stamp+0.1&&t<E.pri?E.stamp+0.1:9e9,0.22);caption(si,Math.max(t,0.06));renderer.render(scene,C)};
};

// ===== 1. 섬: 우는 줄 알았는데 → …아깝다 → 사업 구상 7개 =====
function sitIsl(p,x,z,ry){kneel(p,0);p.position.set(x,GY,z);p.rotation.y=ry;p.userData.hip.position.y=0.36}
S[1]=()=>{
  const si=1,E=EV(si),r=rng(7202);const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xffe0d8,0x8a6a90,1.55));const d=new THREE.DirectionalLight(0xffc890,1.35);d.position.set(3,6,12);scene.add(d);
  const W=sea(scene,0xa58fdc,0xffe6c8);islandG(scene,{sand:0xf0cfa4,grass:0xb0b27c});const H=hut();H.position.set(-0.2,GY,-1.6);scene.add(H);tree(scene,3.6,-3,0.9,0x7f9a68);tree(scene,-3.9,-3.6,1.05,0x7f9a68);
  // 해
  const sun=new THREE.Mesh(new THREE.CircleGeometry(7,48),basic(0xffd27a));sun.position.set(2.5,5.2,90);sun.rotation.y=Math.PI;scene.add(sun);const sg=glowSprite('rgba(255,190,110,1)',40);sg.position.set(2.5,5.2,88);sg.material.opacity=0.6;scene.add(sg);for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(6.5-i*0.45,0.35),new THREE.MeshBasicMaterial({color:0xffdf9a,transparent:true,opacity:0.6}));m.rotation.x=-Math.PI/2;m.position.set(1.6+Math.sin(i*2)*0.4-i*0.02,0.05,60-i*5);scene.add(m)}
  const P=person(r,PRS);scene.add(P);glossy(P);const Bt=boat();const G=person(r,SOL);Bt.add(G);G.position.set(0,0.32,0);scene.add(Bt);
  const biz=placeBiz(scene,0,true);const C=cam(50),fl=div('flash'),pn=panel(),spk=sparkles(scene,8,r);spk.forEach(q=>q.s.userData.base=q.s.userData.base.map(v=>v*0.6));
  const q1=textSprite('?',150,'#ffd84d',0.0019);scene.add(q1);const price=labelSprite('1박 10냥',{fs:96,size:0.0125,bg:'#ffd84d',fg:'#5a2a00',r:30});price.material.depthTest=false;price.renderOrder=30;scene.add(price);
  return t=>{updSea(W,t);const vw=t>=E.view,ey=t>=E.eye;setSky(vw?'#8f7ad0':'#6a5ab0',vw?'#ffc9a0':'#ffb784');
    sitIsl(P,0,3.3,0);const u=P.userData;setFace(P,ey);brow(P,ey?-0.5:-0.2);eyeSet(P,ey?1.35:1);u.arms[0].rotation.set(-0.6,0,0.25);u.arms[1].rotation.set(-0.6,0,-0.25);
    const sob=t>=E.back&&t<at(si,'p3')-0.1;u.hip.rotation.x=0.22;u.head.rotation.set(sob?0.42:0.2,0,0);if(sob){u.hip.position.y=0.36+0.035*Math.abs(Math.sin((t-E.back)*15.7));u.arms.forEach((a,i)=>a.rotation.z=(i?-1:1)*(0.25+0.05*Math.sin(t*31)))}
    if(t>=at(si,'p3')-0.1)u.head.rotation.x=-0.05;mouth(P,si,['p3','p4','p4b'],t);
    if(ey){u.hip.rotation.x=0;u.arms[0].rotation.set(-1.5,0,0.5);u.arms[1].rotation.set(-1.5,0,-0.5);u.head.rotation.set(-0.1,0,0.05*Math.sin(t*6))}
    if(vw){standPose(P);P.position.set(-0.6,GY,3.6);const w=Math.sin(t*9)*0.12;u.arms[0].rotation.set(-0.4,0,-1.9+w);u.arms[1].rotation.set(-0.4,0,1.9-w);if(t>=E.real){standPose(P);u.arms[0].rotation.set(-1.2,0,0.5);u.arms[1].rotation.set(-1.2,0,-0.5)}}
    // 병사: 배 타고 멀어짐
    const go=t<E.real?Math.max(0,t-0.4)*0.32:0;Bt.position.set(vw?2.5:t<1.05?2.3:1.75,0.0+0.05*Math.sin(t*2),vw?7.7:7.4+go);Bt.rotation.set(0.02*Math.sin(t*1.7),vw?0.5:0.2,0.03*Math.sin(t*1.9));standPose(G);G.rotation.y=vw?Math.PI-0.2:Math.PI-0.1;setFace(G,false);brow(G,-0.8);eyeSet(G,1.05*blink(t,0.3));mouth(G,si,['s1','s2'],t);G.userData.head.rotation.z=t>=E.front&&!ey?0.28:0;if(t<E.back)G.userData.arms[1].rotation.set(-1.3,0,-0.1);
    q1.visible=t>=E.front&&!ey||t>=E.real+0.12;if(q1.visible){const h=headPos(G);const k=pop((t-(vw?E.real+0.12:E.front))/0.2)*(vw?5:1);q1.position.set(h.x-(vw?0:0.4),h.y+(vw?1.4:0.62),h.z);q1.scale.set(q1.userData.base[0]*k,q1.userData.base[1]*k,1)}
    popBiz(biz,t,E.view+0.12,E.dt,true,E.real);const pk=t>=E.tag&&t<E.real?pop((t-E.tag)/0.25):0;price.visible=pk>0.01;price.position.set(-0.5,GY+7.55,-5.2);price.scale.set(price.userData.base[0]*pk,price.userData.base[1]*pk,1);
    updSpk(spk,t,[headPos(P,0.42),headPos(P,0.2)],ey&&!vw?1:0);
    if(t<1.05){const k=ease(t/1.05);setCam(C,lerp3([4.2,5.6,17],[3.4,4.8,15],k),[0.5,2.4,0],46)}
    else if(t<E.front){const k=ease((t-1.05)/3.2);setCam(C,lerp3([-0.55,1.95,-0.2],[-0.35,1.75,0.7],k),lerp3([0.35,1.85,8],[0.25,1.75,8],k),50);H.visible=false}
    else if(!ey){H.visible=true;const h=Bt.position;setCam(C,[h.x-0.15,1.7,h.z-2.3],[h.x,1.95,h.z],46)}
    else if(!vw){const k=ease((t-E.eye)/1.2);H.visible=true;setCam(C,lerp3([0.12,1.6,6.3],[0.06,1.6,5.9],k),[0,1.5,3.3],48)}
    else{H.visible=true;const k=ease((t-E.view)/3.6);setCam(C,lerp3([0,8.6,18.8],[0,9.2,20.6],k),lerp3([0,4.3,-1],[0,4.6,-1],k),46)}
    const po=ey;vis(pn,po);if(po){const k=pop((t-E.panel)/0.3);pn.style.transform=`scale(${k})`;pn.L.textContent=Math.min(3,1+Math.floor((t-E.panel)/0.22))+'초';const n=vw?Math.max(0,Math.min(7,1+Math.floor((t-E.view-0.12)/E.dt))):0;pn.R.textContent=n+'개';const b=n?clamp01((t-E.view-0.12-(n-1)*E.dt)/0.18):1;pn.R.style.transform=`scale(${1+0.22*(1-b)})`}
    flashCut(fl,t,t>=E.real?E.real:t>=E.view?E.view:9e9,0.3);caption(si,t);renderer.render(scene,C)};
};

// ===== 2. 돌담: 천천히 쌓는 죄인 → 답답한 병사 → 비켜 봐라 =====
function stoneM(r,i){const s=ball(0.27+r()*0.05,0.19+r()*0.03,0.22,[0xa8a29a,0xbab2a8,0x98938e,0xc4bcb0][i%4]);s.material=lamb([0xa8a29a,0xbab2a8,0x98938e,0xc4bcb0][i%4]);s.geometry=new THREE.IcosahedronGeometry(1,1);return s}
S[2]=()=>{
  const si=2,E=EV(si),r=rng(7303);const scene=new THREE.Scene();morning(scene);const W=sea(scene,0x4fb4d8,0xffffff);islandG(scene);const H=hut();H.position.set(-0.4,GY,-4.4);H.scale.setScalar(1.15);scene.add(H);tree(scene,3.9,-4.2,1.1,0x6fae6a);tree(scene,-4.4,-3.4,1.1,0x7fbb70);
  const A=new THREE.Group();scene.add(A);A.position.set(0,GY,1.4);const st=[];for(let j=0;j<3;j++)for(let i=0;i<8;i++){if(j===1&&i>4||j===2&&i>-1)continue;const s=stoneM(r,i+j);s.position.set(-1.75+i*0.5+(j%2)*0.25,0.17+j*0.31,0);s.rotation.y=r()*3;A.add(s);st.push(s)}
  const hs=stoneM(r,1);A.add(hs);const fast=[];for(let i=0;i<9;i++){const s=stoneM(r,i);s.position.set(0.5+(i%3)*0.5-(i>2?1.4:0),0.48+Math.floor(i/3)*0.31,0);A.add(s);s.visible=false;fast.push(s)}
  const P=person(r,PRS),G=person(r,SOL);A.add(P,G);glossy(P);
  const bz=placeBiz(scene,0,false);const wk=[];for(let i=0;i<20;i++){const p=person(r,SOL);scene.add(p);const s=stoneM(r,i);s.position.set(0,0.42,0.42);p.userData.hip.add(s);const a=i/20*6.28;wk.push({p,s,a,rd:1.4+(i%4)*1.0,sp:(i%2?1:-1)*(0.5+0.12*(i%3)),ph:r()*6})}
  const bts=[0,1,2].map(i=>{const b=boat();scene.add(b);for(let k=0;k<3;k++){const p=person(r,SOL);p.position.set(0,0.32,-1+k);b.add(p)}return b});
  const C=cam(50),fl=div('flash'),c0=chip('한 달 후',230),ch=chip('감시하는 병사 0명',230),c2=chip('일하는 병사 300명',350);ch.style.fontSize=c2.style.fontSize='64px';c2.style.background='#ff6b5a';c2.style.color='#fff';const bb=bub(G,'답답…',{bg:'#ffe0dc',fg:'#a01f10',fs:72,size:0.0027,y:2.5});topB(bb);
  return t=>{setSky('#62b6f2','#e2f4fd');updSea(W,t);const wkk=t>=E.work,ps=t>=E.push;A.visible=!wkk;H.visible=!wkk;
    if(!wkk){bz.forEach(q=>{q.g.visible=q.L.visible=false});wk.forEach(q=>q.p.visible=false);bts.forEach(b=>b.visible=false);
      // 죄인: 아주 천천히 돌 하나
      standPose(P);const u=P.userData;P.position.set(ps?-0.55-0.75*ease((t-E.push)/0.2):-0.55,0,-0.55);P.rotation.y=ps?0.5:0;const sl=ps?1:clamp01((t-0.2)/6.6);const sy=1.28-0.45*sl;u.hip.rotation.x=0.18+0.12*sl;u.arms[0].rotation.set(-1.45+0.2*sl,0,0.32);u.arms[1].rotation.set(-1.45+0.2*sl,0,-0.32);u.head.rotation.set(0.2,0,0);setFace(P,false);brow(P,0);eyeSet(P,(t>=E.pri&&t<E.wait?1.1:0.75)*blink(t,0.4));mouth(P,si,['p5'],t);
      hs.position.set(-0.52,sy-0.03,0.05);hs.visible=!ps;if(ps){u.arms[0].rotation.set(-0.3,0,-0.2);u.arms[1].rotation.set(-0.3,0,0.2);u.hip.rotation.x=0;setFace(P,true);eyeSet(P,1.15,0.025);u.head.rotation.set(0,0.35,0)}
      // 병사
      standPose(G);const v=G.userData;G.position.set(ps?0.85-1.15*ease((t-E.push)/0.2):0.85,0,-0.6);G.rotation.y=ps?0:-0.45;setFace(G,false);
      if(!ps){v.arms[0].rotation.set(-1.15,0,0.75);v.arms[1].rotation.set(-1.15,0,-0.75);const wt=t>=E.wait;brow(G,wt?1:0.5);eyeSet(G,wt?0.85+0.15*Math.sin(t*22):1,-0.022);v.legs[1].rotation.x=wt?-0.22*Math.abs(Math.sin((t-E.wait)*18)):0;v.hip.position.y=0.8+(wt?0.012*Math.abs(Math.sin((t-E.wait)*18)):0);v.head.rotation.set(0.08,-0.2,wt?0.04*Math.sin(t*25):0)}
      else{const q=(t-E.push)*9;v.arms[0].rotation.set(-1.2+0.5*Math.sin(q),0,0.3);v.arms[1].rotation.set(-1.2-0.5*Math.sin(q),0,-0.3);v.hip.rotation.x=0.25;brow(G,0.8);eyeSet(G,1.1)}
      mouth(G,si,['s3','s4','s5'],t);sweat(G,t,t>=E.wait&&!ps?1:0);bb.position.x=-0.3;show(bb,t,E.wait+0.08,E.s4);
      fast.forEach((s,i)=>{const k=t-E.push-0.35-i*0.15;s.visible=k>0;if(k>0&&k<0.12)s.scale.setScalar(0.27*pop(k/0.12))});
      const Y=GY;if(t<E.pri){const k=ease(t/1.8);setCam(C,lerp3([0.25,Y+1.7,6.4],[0.2,Y+1.6,5.7],k),[0.12,Y+1.35,0.8],50)}
      else if(t<E.wait){const k=ease((t-E.pri)/2);setCam(C,lerp3([-0.75,Y+1.45,3.9],[-0.68,Y+1.45,3.6],k),[-0.5,Y+1.42,0.85],48)}
      else if(t<E.s4){const k=ease((t-E.wait)/0.9);setCam(C,lerp3([0.3,Y+1.6,5.7],[0.35,Y+1.6,5.3],k),[0.24,Y+1.5,0.8],50)}
      else if(!ps){const k=ease((t-E.s4)/2.6);setCam(C,lerp3([0.5,Y+1.75,3.6],[0.55,Y+1.75,3.0],k),lerp3([0.8,Y+1.85,0.8],[0.82,Y+1.82,0.8],k),48)}
      else{const s=t-E.push,sh=s<0.2?Math.sin(s*90)*0.04*(1-s/0.2):0;setCam(C,[-0.35+sh,Y+1.65,5.0],[-0.42,Y+1.4,0.85],50)}}
    else{const s=t-E.work;popBiz(bz,t,E.work+0.25,0.33,false);wk.forEach((q,i)=>{const on=s>i*0.09;q.p.visible=on;if(!on)return;const a=q.a+s*q.sp;const x=Math.cos(a)*(q.rd+0.6),z=-0.4+Math.sin(a)*q.rd*0.85;q.p.position.set(x,GY+0.02,z);q.p.rotation.y=Math.atan2(-Math.sin(a)*q.sp,Math.cos(a)*q.sp*0.85);standPose(q.p);walkPose(q.p,t*15+q.ph,0.75);q.p.userData.arms[0].rotation.set(-1.25,0,0.3);q.p.userData.arms[1].rotation.set(-1.25,0,-0.3);setFace(q.p,true);q.p.scale.setScalar(1.05)});
      bts.forEach((b,i)=>{b.visible=true;const k=clamp01((s-i*0.6)/1.8);b.position.set((i-1)*3.2+0.6,0.05*Math.sin(t*2+i),16-9.2*ease(k));b.rotation.y=Math.PI*0.02*i});
      P.visible=true;const k=ease(s/3.6);setCam(C,lerp3([0,8.4,16.4],[0,9.6,18.6],k),lerp3([0,2.7,-1],[0,3.3,-1],k),46)}
    vis(c0,t<E.wait);chipPop(c0,t,0.05);const co=t>=E.chip;vis(ch,co);vis(c2,co);if(co){chipPop(ch,t,E.chip);chipPop(c2,t,E.chip+0.18);c2.textContent=`일하는 병사 ${Math.round(300*ease((t-E.chip-0.18)/0.8))}명`}
    flashCut(fl,t,wkk?E.work:9e9,0.35);caption(si,t);renderer.render(scene,C)};
};

// ===== 3. 1년 후: 예약하셨사옵니까? =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(7404);const scene=new THREE.Scene();nightCity(scene);city(scene,r);const gd=new THREE.Mesh(new THREE.PlaneGeometry(60,16),lamb(0xb09a9a));gd.rotation.x=-Math.PI/2;gd.position.set(0,0.0,3);scene.add(gd);const se=new THREE.Mesh(new THREE.PlaneGeometry(300,200),lamb(0x3a3a80));se.rotation.x=-Math.PI/2;se.position.set(0,-0.1,110);scene.add(se);const GT=gateCity(scene);GT.position.set(0,0,-1.6);
  stars(scene,120,r,{z:80,y0:14,h:50,w:120,size:0.5});stars(scene,140,r,{z:-60,y0:18,h:40,w:110,size:0.35});
  const K=oldKing(r);scene.add(K);glossy(K,true);const G=[-1,1].map(s=>{const p=person(r,SOL);p.position.set(s*1.15,0,4.3);scene.add(p);return p});const ts=G.map((p,i)=>torch(scene,0,0,0,true,0.9));
  const Q=clerkP(r);Q.position.set(0,0,-0.6);scene.add(Q);const ds=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.95,0.6),lamb(0x9a4a38));ds.position.set(0,0.47,0.15);scene.add(ds);const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.5,0.5),new THREE.MeshBasicMaterial({map:canvasTex(600,200,(x,w,h)=>{x.fillStyle='#fff6dc';x.fillRect(0,0,w,h);x.fillStyle='#a8281c';x.font=`900 118px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('예약 확인',w/2,h/2+6)})}));sg.position.set(0,0.52,0.46);scene.add(sg);
  const bk=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.06,0.5),lamb(0xfffaf0));bk.position.set(0,0.99,0.12);bk.rotation.x=0.12;scene.add(bk);const pg=new THREE.Mesh(new THREE.PlaneGeometry(0.36,0.48),new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide}));const pv=new THREE.Group();pv.add(pg);pg.position.x=0.18;pg.rotation.x=-Math.PI/2;pv.position.set(0,1.04,0.12);scene.add(pv);
  // 줄 선 사람들(왕 뒤로)
  const col=[{kind:'cv',col:0x9fd0b8,pants:0xe8e0f0,skirt:0x7fb0e0},{kind:'gat',col:0xf0ece0},{kind:'gr',col:0xe8a0b8,skirt:0x8b74c0},{kind:'off'},{kind:'cv',col:0xf6c98a,pants:0xc8d8f0}];const ln=[[],[],[],[],[]];for(let i=0;i<90;i++){const row=Math.floor(i/3);const x=(i%3-1)*1.05+Math.sin(row*0.5)*0.9*Math.min(1,row/6),z=6.0+row*1.15;ln[(i*3+row)%5].push([x,z,Math.PI])}const qs=[];col.forEach((c,i)=>{const p=person(r,c);setFace(p,false);brow(p,0.8);const n0=scene.children.length;inst(scene,p,ln[i]);qs.push(...scene.children.slice(n0))});
  const fws=[firework(scene,-4.2,15,-26,'rgba(255,150,110,1)',E.rev+0.12),firework(scene,4.5,17.5,-28,'rgba(140,220,255,1)',E.rev+0.62),firework(scene,-1,19,-30,'rgba(255,225,120,1)',E.rev+1.0)];
  const C=cam(50),fl=div('flash'),c0=chip('1년 후',230),ch=chip('예약 대기 3,000명',230);ch.style.fontSize='66px';
  return t=>{setSky(...NS);fws.forEach(f=>f.upd(t));const cz=t>=E.clk;const ck=cz&&t<E.k6||t>=E.c2&&t<E.q;K.visible=!ck;G.forEach(p=>p.visible=!ck);qs.forEach(o=>o.visible=cz&&!ck);
    standPose(K);const wk=clamp01(t/0.75);K.position.set(0,0,cz?2.0:6.4-2.6*ease(wk));K.rotation.y=Math.PI;if(wk<1)walkPose(K,t*10,0.4);setFace(K,false);brow(K,t<E.rev?1:-0.9);eyeSet(K,t<E.rev?1:1.35*blink(t,0.35));if(t<E.rev&&t>0.35)K.userData.arms[1].rotation.set(-1.7,0,0);
    if(t>=E.rev&&!cz){K.userData.arms.forEach((a,i)=>a.rotation.set(-0.3,0,(i?1:-1)*0.45));K.userData.head.rotation.x=-0.3}
    if(t>=E.k6){K.userData.arms[1].rotation.set(-1.25,0,-0.75);K.userData.head.rotation.set(0.05,0,0.12)}if(t>=E.q){K.userData.arms.forEach((a,i)=>a.rotation.set(-0.2,0,(i?1:-1)*0.3));K.userData.head.rotation.set(-0.05,0.25*Math.sin(t*9),0);eyeSet(K,1.45)}mouth(K,si,['k5','k6'],t);sweat(K,t,t>=E.k6?1:0);
    G.forEach((p,i)=>{standPose(p);const z=cz?3.3:7.0-2.6*ease(wk);p.position.set((i?1:-1)*1.15,0,z);p.rotation.y=Math.PI;if(wk<1)walkPose(p,t*10+i,0.4);p.userData.arms[1].rotation.x=-1.5;setFace(p,false);brow(p,t<E.rev?0.7:-0.8);eyeSet(p,t<E.rev?1:1.3);ts[i].position.set((i?1:-1)*1.15+(i?-0.34:-0.34),1.75,z-0.55);flick(ts[i],t);ts[i].visible=!cz});
    standPose(Q);Q.userData.arms[0].rotation.set(-0.95,0,0.3);Q.userData.arms[1].rotation.set(-0.95,0,-0.3);setFace(Q,true);brow(Q,-0.35);eyeSet(Q,1.1*blink(t,0.1));Q.userData.head.rotation.set(0.05,0,0.09*Math.sin(t*3));mouth(Q,si,['c1','c2'],t);if(t>=E.c2&&t<E.c2+0.8){Q.userData.head.rotation.x=0.3;eyeSet(Q,0.8,0,-0.02)}pv.rotation.z=t>=E.c2?Math.PI*ease(((t-E.c2)*2.2)%1)*(t<E.c2+0.9?1:0):0;
    if(t<E.rev){const k=ease(t/2);setCam(C,lerp3([0.5,1.1,1.0],[0.35,1.25,1.55],k),lerp3([0,2.0,4.6],[0,1.95,3.8],k),52)}
    else if(!cz){const k=ease((t-E.rev)/1.2);setCam(C,lerp3([0,2.9,7.8],[0,4.6,11.2],k),lerp3([0,3.6,-2],[0,5.8,-12],k),54)}
    else if(t<E.k6){const k=ease((t-E.clk)/1.5);setCam(C,lerp3([0.1,1.65,2.5],[0.05,1.65,2.2],k),[0,1.62,-0.6],48)}
    else if(t<E.c2){const k=ease((t-E.k6)/1.6);setCam(C,lerp3([0.1,1.75,0.1],[0.06,1.75,0.35],k),[0,1.62,2.0],50)}
    else if(t<E.q){const k=ease((t-E.c2)/2);setCam(C,lerp3([-0.15,1.65,2.3],[-0.1,1.65,2.05],k),[0,1.6,-0.6],48)}
    else{const k=ease((t-E.q)/0.7);setCam(C,lerp3([0.3,2.0,-0.3],[0.8,5.4,-2.4],k),lerp3([0,1.9,2.2],[0,1.9,6.5],k),52)}
    GT.visible=t<E.clk;Q.visible=!(t>=E.k6&&t<E.c2);
    vis(c0,t<E.clk);chipPop(c0,t,0.05);const co=t>=E.q;vis(ch,co);if(co)chipPop(ch,t,E.q+0.05);flashCut(fl,t,t>=E.rev&&t<E.clk?E.rev:9e9,0.35);caption(si,t);renderer.render(scene,C)};
};

// ===== 4. 한양으로 유배 → …아깝다 → 죄인이 왕 → 또 유배 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(7505);
  // A: 섬 도시 광장
  const A=new THREE.Scene();nightCity(A);city(A,r);{const g=new THREE.Mesh(new THREE.PlaneGeometry(60,16),lamb(0xb09a9a));g.rotation.x=-Math.PI/2;g.position.set(0,0,3);A.add(g)}stars(A,120,r,{z:-60,y0:18,h:40,w:110,size:0.35});
  const K=oldKing(r);A.add(K);glossy(K,true);const P=person(r,PRS);A.add(P);glossy(P);const rp=ropes(P);const Ga=[-1,1].map(s=>{const p=person(r,SOL);p.position.set(s*1.0,0,2.0);A.add(p);return p});const spk=sparkles(A,8,r);spk.forEach(q=>q.s.userData.base=q.s.userData.base.map(v=>v*0.6));
  // B: 텅 빈 한양
  const B=new THREE.Scene();const cb=court(B,r,{off:false,k:0.72});const P2=person(r,PRS);B.add(P2);glossy(P2);const bd=bundle();bd.scale.setScalar(0.8);B.add(bd);const lv=[];for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.16,0.1),new THREE.MeshLambertMaterial({color:[0xc87a3a,0xa85a2c,0xd8a04a][i%3],side:THREE.DoubleSide}));B.add(m);lv.push({m,x:r()*12-6,y:r()*0.6,z:r()*9-4,s:r()*6,f:i<8})}
  const gh=[[hanok(3,1.4,1.6,0,1),-2.4,5.2,1],[tower(0),2.6,6.0,1],[stall(0xe8504a),-1.7,2.6,1],[stall(0x4f7fc4),1.9,2.8,1]].map(([g,x,z,s])=>{ghostify(g);g.position.set(x,0,z);g.rotation.y=Math.PI;B.add(g);return g});const spB=sparkles(B,8,r);spB.forEach(q=>q.s.userData.base=q.s.userData.base.map(v=>v*0.6));
  // D: 번쩍이는 한양 + 새 왕
  const D=new THREE.Scene();const cd=court(D,r);const N=person(r,KNG);glossy(N);D.add(N);const F=person(r,{kind:'off',col:0x3f67a8,skin:0xebb995});F.position.set(0,0,0.3);D.add(F);glossy(F);const Gd=[-1,1].map(s=>{const p=person(r,SOL);D.add(p);return p});lanterns(D,[[-5.2,5.9,-3.9,5.2,5.9,-3.9,9],[-5.5,4.6,1.5,-3.2,5.2,-4.0,5],[5.5,4.6,1.5,3.2,5.2,-4.0,5]],false);const spD=sparkles(D,8,r);
  const cf=[];for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.08),new THREE.MeshBasicMaterial({color:[0xff6b5a,0xffd84d,0x7fd0ff,0x9df2c8][i%4],side:THREE.DoubleSide}));D.add(m);cf.push({m,x:r()*8-4,z:r()*7-5,ph:r(),s:r()*6})}
  const C=cam(50),fl=div('flash'),sp=stampUI(),c0=chip('1년 후',230),cN=chip('텅 빈 한양',230),dm=div('dim'),e1=div('end1 out','다음 조선시대편은?'),e2=div('end2 out','팔로우하고 기다려 주세요');dm.style.cssText='position:absolute;inset:0;background:#000';
  return t=>{
    if(t<E.empty){setSky(...NS);const k8=t>=E.k8,p1=t>=E.p1;
      standPose(K);K.position.set(k8?0:-0.62,0,k8?0:2.0);K.rotation.y=k8?0:0.75;setFace(K,false);brow(K,-0.4);eyeSet(K,1.1);if(!k8){const s=t>=E.sp;K.rotation.y=s?0.15:0.75;K.userData.head.rotation.set(-0.12,s?0:0.5*Math.sin(t*4),0);eyeSet(K,s?1.4:1.15);setFace(K,s);K.userData.arms[0].rotation.set(-0.7,0,0.4);K.userData.arms[1].rotation.set(-0.7,0,-0.4);K.userData.hip.position.y=0.8-0.03*Math.sin(clamp01((t-E.gulp)/0.2)*Math.PI);mouth(K,si,['k7'],t)}else kingShout(K,t,si,['k8']);
      rp.forEach(m=>m.visible=k8);if(!k8){standPose(P);P.position.set(0.62,0,1.9);P.rotation.y=-0.75;setFace(P,true);brow(P,-0.2);eyeSet(P,1.1*blink(t,0.5));mouth(P,si,[],t)}else{tied(P);P.position.set(0,0,2.0);P.rotation.y=0;const up=ease((t-E.lift)/0.2);P.userData.head.rotation.set(0.38*(1-up)-0.06*up,0,0);setFace(P,false);brow(P,0);eyeSet(P,t<E.lift?0.6:1.12);mouth(P,si,['p1b'],t)}P.visible=!k8||p1;K.visible=!p1;
      Ga.forEach((p,i)=>{p.visible=p1;standPose(p);setFace(p,false);brow(p,-0.8);eyeSet(p,1.25,(i?-0.025:0.025));p.position.z=1.7});
      updSpk(spk,t,[headPos(K,0.45),headPos(K,0.2)],t>=E.sp&&!k8?1:0);
      if(t<E.sp){const k=ease(t/1.6);setCam(C,lerp3([0,1.75,7.5],[0,1.7,6.9],k),[0,1.85,1.9],48)}else if(!k8){const k=ease((t-E.sp)/1.5);setCam(C,lerp3([-0.5,1.75,4.7],[-0.55,1.75,4.3],k),[-0.6,1.66,2],46)}
      else if(!p1){const q=t-E.k8;if(t<E.stamp-0.6)shotKing(C,q/0.9,0,0,0);else{const s=t-E.stamp+0.6,sh=s<0.2?Math.sin(s*95)*0.05*(1-s/0.2):0;setCam(C,[0.3+sh,1.5,4.0],[0.05,2.1,0],52)}}
      else{const k=ease((t-E.p1)/2.3);setCam(C,lerp3([0,1.05,4.3],[0,1.12,3.8],k),[0,1.24,2.0],48)}
      renderer.render(A,C)}
    else if(t<E.year){const fr=t>=E.front;setSky('#a9b6c4','#e4dccb');standPose(P2);P2.position.set(0,0,0.6);P2.rotation.y=Math.PI;setFace(P2,fr);eyeSet(P2,fr?1.35:1);brow(P2,fr?-0.5:-0.2);mouth(P2,si,['p3b'],t);P2.userData.arms[1].rotation.set(-0.1,0,0.1);bd.position.set(0.52,0.28,0.55);
      if(fr){P2.userData.arms[0].rotation.set(-1.5,0,0.5);P2.userData.arms[1].rotation.set(-1.5,0,-0.5)}else{const s=t<at(si,'p3b')-0.1;P2.userData.head.rotation.x=s?0.35:-0.06;P2.userData.hip.position.y=0.8+(s?0.02*Math.abs(Math.sin(t*15)):0)}
      lv.forEach(q=>{const x=((q.x+(q.f?t*1.6:0)+6)%12)-6;q.m.position.set(x,q.f?0.35+0.3*Math.abs(Math.sin(t*2+q.s))+q.y:0.02,q.z);q.m.rotation.set(q.f?t*3+q.s:-Math.PI/2,q.s,0)});
      gh.forEach((g,i)=>{const t0=E.front+0.18+i*0.14,k=pop((t-t0)/0.26);g.visible=t>=t0;g.scale.set(0.5+0.5*k,Math.max(0.01,k),0.5+0.5*k)});updSpk(spB,t,[headPos(P2,0.42),headPos(P2,0.2)],fr?1:0);
      if(!fr){const k=ease((t-E.empty)/1.9);setCam(C,lerp3([0.9,2.0,6.6],[0.6,1.8,5.2],k),lerp3([0,2.5,-3],[0,2.3,-3],k),50)}else{const k=ease((t-E.front)/0.9);setCam(C,lerp3([0.05,1.75,-2.3],[0.05,1.8,-2.9],k),[0,1.95,0.6],50)}
      renderer.render(B,C)}
    else{setSky('#58b0f4','#e4f4ff');const p6=t>=E.p6,d1=t>=E.d1,sil=t>=E.sil,p7=t>=E.p7,wd=t>=E.stamp2-0.6,dr=t>=E.drag;
      N.position.set(0,0.9,-5.4);standPose(N);const tr=ease((t-E.turn)/0.3);N.rotation.y=Math.PI*(1-tr);setFace(N,!sil);brow(N,-0.3);eyeSet(N,1.15*blink(t,0.3));
      if(t>=E.turn&&!p6){N.userData.arms[0].rotation.set(0.15,0,-0.75);N.userData.arms[1].rotation.set(0.15,0,0.75);N.userData.head.rotation.set(-0.1,0,0.06*Math.sin(t*4))}
      if(p6&&!d1){const w=Math.sin(t*2.4);N.userData.arms[1].rotation.set(-1.15,0,-0.7);N.userData.arms[0].rotation.set(-1.2+0.2*w,0,-0.75);N.userData.head.rotation.set(-0.16,0.15*w,0.1);eyeSet(N,0.13);brow(N,-0.8)}
      if(sil&&!p7){setFace(N,false);brow(N,0);eyeSet(N,1.35*((t-E.sil)>0.25&&(t-E.sil)<0.33?0.1:1));N.userData.arms[1].rotation.set(-1.15,0,-0.7);N.userData.arms[0].rotation.set(-1.2,0,-0.75);N.userData.head.rotation.set(0,0,0)}
      if(p7)kingShout(N,t,si,['p7']);else mouth(N,si,['p6'],t);
      cd.off.forEach(({p,s,i})=>{standPose(p);p.userData.arms.forEach((a,j)=>a.rotation.set(-1.0,0,(j?-1:1)*0.4));setFace(p,!d1);brow(p,sil?-0.9:-0.2);eyeSet(p,sil?1.4:1.05);p.userData.hip.rotation.x=0.18});
      standPose(F);F.rotation.y=Math.PI;F.position.set(0,0,0.3);setFace(F,false);brow(F,0);eyeSet(F,0.85*blink(t,0.62));if(d1&&!p7){F.userData.arms[1].rotation.set(-2.9,0,0.12);F.userData.head.rotation.x=-0.05}mouth(F,si,['d1'],t);if(p7&&!dr){tied(F);F.position.set(0,0,0.3);F.userData.arms.forEach(a=>a.rotation.set(-0.3,0,0))}else if(dr){F.userData.skirt.scale.y=1;F.userData.skirt.position.y=-0.34}
      Gd.forEach((p,i)=>{p.visible=p7;standPose(p);p.position.set((i?1:-1)*0.95,0,0.5);p.rotation.y=Math.PI;setFace(p,false);brow(p,0.5);p.userData.arms[i?0:1].rotation.set(-0.5,0,(i?1:-1)*0.55)});
      if(dr){const s=t-E.drag,k=s*0.75;F.position.z=0.5+k;F.userData.hip.rotation.x=-0.22;F.userData.legs.forEach(l=>l.rotation.x=-0.45);F.userData.arms[0].rotation.set(0,0,-0.95);F.userData.arms[1].rotation.set(0,0,0.95);setFace(F,s>0.15);eyeSet(F,s>0.15?1.4:1);brow(F,-0.5);Gd.forEach((p,i)=>{p.position.z=0.75+k;walkPose(p,-t*9+i*3,0.4);p.userData.arms[i?0:1].rotation.set(-0.3,0,(i?1:-1)*0.8)})}
      updSpk(spD,t,dr?[headPos(F,0.42),headPos(F,0.2)]:[headPos(N,0.5),headPos(N,0.2)],dr&&t>E.drag+0.15||t>=E.turn&&t<E.p6?0.6:0);
      cf.forEach(q=>{const lt=(t*0.22+q.ph)%1;q.m.visible=t<E.d1;q.m.position.set(q.x+Math.sin(t*2+q.s)*0.3,5.5-lt*5.5,q.z);q.m.rotation.set(t*4+q.s,t*3,0)});
      if(!p6){const k=ease((t-E.year)/4.6),z=ease((t-E.turn+0.05)/0.26);setCam(C,lerp3(lerp3([-1.5,2.9,5.6],[-1.2,2.7,4.0],k),[0.05,2.35,-2.7],z),lerp3([0,2.75,-5],[0,2.62,-5.4],z),50)}
      else if(!d1){const k=ease((t-E.p6)/2.9);setCam(C,lerp3([0.4,2.35,-3.1],[0.25,2.4,-3.5],k),[0,2.5,-5.4],48)}
      else if(!sil){const k=ease((t-E.d1)/2.4);setCam(C,lerp3([0,1.7,-2.3],[0,1.72,-1.8],k),[0,1.66,0.3],48)}
      else if(!p7){const k=ease((t-E.sil)/0.7);setCam(C,lerp3([0.1,2.5,-3.7],[0.08,2.52,-4.0],k),[0,2.52,-5.4],44)}
      else if(!wd)shotKing(C,(t-E.p7)/0.8);else if(!dr)shotCourt(C,t-E.stamp2+0.6);
      else{const k=ease((t-E.drag)/2);setCam(C,lerp3([0.1,1.75,-1.9],[0.05,1.8,-1.3],k),lerp3([0,1.75,0.6],[0,1.85,1.8],k),50)}
      cd.Y.sg.visible=!(t>=E.turn&&!p6)&&!(p7&&!wd)&&!(sil&&!p7)&&!(p6&&!d1);renderer.render(D,C)}
    updStamp(sp,t,t<E.empty?E.stamp:E.stamp2,t<E.empty?E.p1:E.drag);
    vis(cN,t>=E.empty&&t<E.front);chipPop(cN,t,E.empty+0.1);vis(c0,t>=E.year&&t<E.p6);chipPop(c0,t,E.year+0.05);
    const en=t>=E.end;[dm,e1,e2].forEach(e=>vis(e,en));if(en){dm.style.opacity=0.42*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    const cu=[E.stamp+0.1,E.year,E.stamp2+0.1].filter(x=>t>=x&&t<x+0.2);flashCut(fl,t,cu.length?cu[0]:9e9,0.4);caption(si,t);if(en){const c=ui.querySelector('.cap');if(c)c.style.opacity=0}};
};
// ===== 커버 =====
S[5]=()=>{ui.classList.add('cover');const r=rng(7101);const scene=new THREE.Scene();const {Y}=court(scene,r);Y.sg.visible=false;const K=oldKing(r);K.position.set(-0.5,0.75,-3.3);scene.add(K);const P=person(r,PRS);ropes(P);scene.add(P);glossy(P);const C=cam(50);titleUI();
  return t=>{setSky(...YS);kingShout(K,0.4,0,[]);K.userData.mo.visible=true;K.userData.mo.scale.set(1.4,1.25,0.4);K.userData.flat.visible=false;K.scale.setScalar(1.12);tied(P);P.position.set(0.36,0.86,-1.95);P.rotation.y=-0.12;setFace(P,false);eyeSet(P,1.15);brow(P,0);setCam(C,[0.05,2.0,0.75],[0,2.95,-3.3],52);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
window.TXT_=n=>TXT[n].map(x=>Array.isArray(x)?x[0]:x);window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
