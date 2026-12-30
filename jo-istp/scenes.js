// ===== 온 세상이 ISTP인데, 조선시대라면? (봉화·과거시험편) =====
const BDJ={kind:'reb',col:0x2f5f9a,skin:0xf3cfae},BSU={kind:'cv',col:0xd8b27a,pants:0xc49a62,skin:0xebb995,belt:0x8a5a34},BS2={kind:'cv',col:0x8fb890,pants:0x7aa27c,skin:0xf3cfae,belt:0x4f7a5a};
const JEK={kind:'lead',col:0x5b2f6e,skin:0xdfa882,pants:0x2a2036},ESO={kind:'reb',col:0x6d4585,skin:0xdfa882,pants:0x2f2440};
const SEON=[{kind:'gat',col:0xf4f0e6},{kind:'gat',col:0xbcd6ea},{kind:'gat',col:0xe9d3b0},{kind:'gat',col:0xc4dfc4}];
const JANG={kind:'gat',col:0x5f9fd6,skin:0xf3cfae},DEUNG2={kind:'gat',col:0xe8c27a,skin:0xebb995};
const DAY=['#5fb0f0','#dff1fd'];
function titleAnim(T,t,tEnd){T.forEach((el,k)=>{el.style.opacity=t<tEnd?1:clamp01(1-(t-tEnd)/0.15);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${t<0.22?1.16-0.16*ease(t/0.22):1})`})}
function shout(K,t,si,n){standPose(K);setFace(K,false);brow(K,1);eyeSet(K,1.05);const s=Math.sin(t*46)*0.03;K.userData.arms[1].rotation.set(-1.62+s,0,-0.12);K.userData.arms[0].rotation.set(0.25,0,-0.7);K.userData.head.rotation.set(0.06,0,0);mouth(K,si,n,t)}
function lazy(p,t,ph=0,o=0.62){setFace(p,false);brow(p,0);eyeSet(p,o*blink(t,ph))}
function reset(p){const u=p.userData;u.hip.rotation.set(0,0,0);u.hip.position.set(0,0.8,0);u.head.rotation.set(0,0,0);u.skirt.scale.y=1;u.skirt.position.y=p.userData.sy;u.arms.forEach(a=>a.rotation.set(0,0,0));u.legs.forEach(l=>l.rotation.set(0,0,0))}
function mk(scene,r,o){const p=person(r,o);p.userData.sy=p.userData.skirt.position.y;glossy(p);scene.add(p);return p}
function dash(p,q,ph=0){walkPose(p,q*19+ph,0.95);p.userData.hip.rotation.x=0.22;p.position.y=0.06*Math.abs(Math.sin(q*19+ph))}
function dust(scene,n=8,col=0xfff8e8){const a=steam(scene,n);a.forEach(s=>s.material.color.set(col));return a}
function updDust(a,q,x,z,dx=0,dz=0,on=true){a.forEach((s,i)=>{const k=(i/a.length)*0.5,l=(q-k)/0.75;const v=on&&l>0&&l<1;s.visible=v;if(!v)return;s.position.set(x+dx*k+Math.sin(i*2.4)*0.25,0.15+l*0.5,z+dz*k+Math.cos(i*1.7)*0.2);s.material.opacity=0.85*(1-l);const w=0.45+l*1.0;s.scale.set(w,w,1)})}
// 봉수대(돌 굴뚝)
function bongsu(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(0.72,1.05,2.1,18),lamb(0x8d8798));b.position.y=1.05;g.add(b);const R=rng(23);for(let i=0;i<46;i++){const a=R()*6.28,y=0.15+R()*1.8,rad=1.05-0.157*y;const s=ball(0.17+R()*0.07,0.1+R()*0.04,0.07,[0xa39db0,0x7b7588,0x958fa3][i%3]);s.position.set(Math.sin(a)*rad,y,Math.cos(a)*rad);s.rotation.y=a;g.add(s)}
  const t=new THREE.Mesh(new THREE.TorusGeometry(0.72,0.13,10,28),lamb(0x6f697c));t.rotation.x=Math.PI/2;t.position.y=2.1;g.add(t);const h=new THREE.Mesh(new THREE.CircleGeometry(0.66,24),basic(0x15121e));h.rotation.x=-Math.PI/2;h.position.y=2.11;g.add(h);
  const d=new THREE.Mesh(new THREE.CircleGeometry(0.27,20),basic(0x15121e));d.position.set(0,0.42,1.02);d.rotation.x=-0.15;g.add(d);for(let i=0;i<5;i++){const l=logM();l.scale.setScalar(0.75);l.position.set(-0.24+i*0.12,0.1+(i%2)*0.12,1.35);g.add(l)}return g}
function peak(scene,x,y,z,s=1,col=0x3d4a66){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.CylinderGeometry(2.6,11,14,9),lamb(col));m.position.y=-7;g.add(m);const gr=new THREE.Mesh(new THREE.CylinderGeometry(2.62,2.9,0.22,9),lamb(0x55688a));gr.position.y=-0.05;g.add(gr);g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);return g}
// 횃불 든 대군(멀리)
function horde(scene,n,x0,x1,z0,z1,yf,size=0.5,seed=3){const R=rng(seed),P=[],B=[];for(let i=0;i<n;i++){const x=x0+(x1-x0)*R(),z=z0+(z1-z0)*R();P.push(x,yf(x,z)+1.5,z);B.push([x,z,0,1,yf(x,z)])}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const m=new THREE.PointsMaterial({map:glowTex('rgba(255,176,84,1)'),size,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true});const G=new THREE.Group();G.add(new THREE.Points(g,m));scene.add(G);G.userData={B,m};return G}
function sitDown(p,k){const u=p.userData;kneel(p,0);const y=0.3;u.hip.position.y=0.8+(y-0.8)*k;u.hip.rotation.x=0.1*k;u.legs.forEach(l=>l.rotation.x=-1.35*k);u.arms.forEach((a,i)=>a.rotation.set(-0.85*k,0,(i?-1:1)*0.35*k));u.skirt.scale.y=1-0.4*k;u.skirt.position.y=u.sy+0.0*k}
function stick(p){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.035,0.8,8),lamb(0x7a5030));g.add(s);const f1=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.34,10),basic(0xff9a3a));f1.position.y=0.55;g.add(f1);const f2=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.2,10),basic(0xffe9a0));f2.position.set(0,0.5,0.06);g.add(f2);const gl=glowSprite('rgba(255,170,80,1)',1.7);gl.position.y=0.55;gl.material.opacity=0.55;g.add(gl);g.position.set(0,-0.62,0.05);g.rotation.x=1.5;p.userData.arms[1].add(g);return g}

// ===== 0. 봉화를 피워라!! → 옆 산에서 피우겠지 ×2 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(7101);const scene=new THREE.Scene();nightL(scene,1.08);moonS(scene,-3.4,15,-60,3);stars(scene,150,r,{w:110,y0:9,h:40,z:-70,size:0.3});
  const pk=peak(scene,0,0,0);const b0=bongsu();b0.position.set(1.05,0,-0.9);scene.add(b0);
  const vy=(x,z)=>-9.2+0.0*x;const gd=new THREE.Mesh(new THREE.PlaneGeometry(400,400),lamb(0x333c5c));gd.rotation.x=-Math.PI/2;gd.position.y=-9.3;scene.add(gd);
  for(const [x,z,s,h] of[[-22,-62,1,13],[-6,-72,1.2,12],[12,-66,1.1,14],[30,-70,1.3,15]]){const m=new THREE.Mesh(new THREE.ConeGeometry(17*s,h*2,7),lamb(0x2c3557));m.position.set(x,-11+h*0.15,z);scene.add(m)}
  const H=horde(scene,1500,-26,26,-58,-13,vy,0.95);const so=person(rng(5),ESO);inst(H,so,H.userData.B.filter(b=>b[1]>-34).slice(0,420));
  const B=mk(scene,r,BDJ),W=mk(scene,r,BSU);const tc=stick(W);
  // 옆 산
  const G2=new THREE.Group();scene.add(G2);G2.position.set(60,0,0);peak(G2,0,0,0,1,0x45506a);const b2=bongsu();b2.position.set(-1.05,0,-0.9);G2.add(b2);const Y=mk(G2,r,BS2);const tc2=stick(Y);
  // 줌아웃: 봉우리들
  const G3=new THREE.Group();scene.add(G3);G3.position.set(-200,0,0);{const g=new THREE.Mesh(new THREE.PlaneGeometry(500,500),lamb(0x333c5c));g.rotation.x=-Math.PI/2;g.position.y=-9.3;G3.add(g);const P=[],R=rng(12);for(let row=0;row<8;row++)for(let i=0;i<=5+(row%2);i++){P.push([(i-(5+(row%2))/2)*(9.5+row*0.6)+R()*2-1,-row*11.5,R()*2.2-1+row*0.7])}
    const tp=new THREE.Group();const m=new THREE.Mesh(new THREE.CylinderGeometry(2.6,7.4,11,9),lamb(0x46536f));m.position.y=-5.5;tp.add(m);const c=new THREE.Mesh(new THREE.CylinderGeometry(2.62,2.8,0.2,9),lamb(0x6d80a4));tp.add(c);const bb=bongsu();bb.scale.setScalar(1.35);bb.position.set(0.9,0,-0.6);tp.add(bb);inst(G3,tp,P.map(([x,z,y])=>[x,z,0,1,y]));
    [BSU,BS2,{...BSU,col:0x9ab0d8,pants:0x8496ba},{...BS2,col:0xd89a8a,pants:0xb87e70}].forEach((o,k)=>{const p=person(rng(40+k),o);p.userData.sy=p.userData.skirt.position.y;sitDown(p,1);lazy(p,1,0.4);inst(G3,p,P.filter((_,i)=>i%4===k).map(([x,z,y])=>[x-1.0,z+0.9,0.15,1.7,y]))});
    const h3=horde(G3,1100,-42,42,-88,2,()=>-9.2,1.3,8);G3.userData.h=h3}
  const C=cam(50),T=titleUI(),fl=div('flash'),tEnd=endOf(si,'n1',0.05);const c1=chip('봉수대 47곳',230),c2=chip('피운 봉화 0개',350);[c1,c2].forEach(c=>c.style.fontSize='68px');c2.style.background='#ff6a3c';c2.style.color='#fff';
  const guard=(p,t,t1,tl,ph,tk)=>{reset(p);const k=pop((t-t1)/0.28),d=clamp01(k);sitDown(p,Math.max(0,d));if(d<=0){p.userData.arms[1].rotation.set(-1.05,0,-0.1)}lazy(p,t,ph,0.62);tk.visible=d<0.4;return d};
  return t=>{setSky('#0b1033','#5a4a80');titleAnim(T,t,tEnd);H.position.z=t*0.5;H.children[0].material.size=0.95+0.08*Math.sin(t*17);G3.userData.h.position.z=t*0.6;
    G2.visible=t>=E.m2&&t<E.out;G3.visible=t>=E.out;const A=t<E.m2;[pk,b0,B,W].forEach(o=>o.visible=A);
    B.position.set(-0.75,0,0.55);B.rotation.y=0.1;shout(B,t,si,['b1']);if(t<0.16){const u=B.userData;u.mo.visible=true;u.mo.scale.set(1.25,1.1,0.4);u.flat.visible=false}B.visible=A&&t<E.cut;
    W.position.set(t<E.cut?0.62:-0.35,0,t<E.cut?0.35:0.9);W.rotation.y=t<E.cut?Math.PI+0.3:0.05;
    if(A){const d=guard(W,t,E.down,0,0.6,tc);if(t<E.cut){W.userData.arms[1].rotation.set(-1.5,0,-0.1)}else{const k=ease((t-E.look)/0.3);W.userData.head.rotation.set(0.02,0.75*k*(1-d*0.6),0);eyeSet(W,0.62*blink(t,0.6),0.03*k);mouth(W,si,['w1'],t)}}
    if(G2.visible){Y.position.set(0.35,0,0.9);Y.rotation.y=-0.05;const d=guard(Y,t,E.down2,0,0.25,tc2);const k=ease((t-E.m2-0.12)/0.3);Y.userData.head.rotation.set(0.02,0.75*k*(1-d*0.6),0);eyeSet(Y,0.62*blink(t,0.25),0.03*k);mouth(Y,si,['w2'],t)}
    if(t<E.wide){const s=t<0.3?Math.sin(t*95)*0.05*(1-t/0.3):t>=E.hit?Math.sin((t-E.hit)*90)*0.05*Math.max(0,1-(t-E.hit)/0.25):0,k=ease(t/E.wide);setCam(C,lerp3([-0.45+s,1.42,2.95],[-0.55+s,1.5,2.4],k),[-0.72,1.95,0.55],56-4*k)}
    else if(t<E.cut){const k=ease((t-E.wide)/3.2);setCam(C,lerp3([0.2,3.1,7.4],[0.1,3.7,8.6],k),lerp3([0,-0.6,-14],[0,-0.9,-16],k),54)}
    else if(A){const k=ease((t-E.cut)/2.4),z=ease((t-E.down)/0.3);setCam(C,lerp3([-0.15,1.5,3.9],[-0.22,1.4,3.6],k),[-0.2,1.42-0.62*z,0.9],50)}
    else if(G2.visible){const k=ease((t-E.m2)/2.4),z=ease((t-E.down2)/0.3);setCam(C,lerp3([60.15,1.5,3.9],[60.22,1.4,3.6],k),[60.2,1.42-0.62*z,0.9],50)}
    else{const k=ease((t-E.out)/1.3);setCam(C,lerp3([-200,5,12],[-200,17,27],k),lerp3([-200,1.5,0],[-200,-3,-24],k),50)}
    const co=t>=E.chip;vis(c1,co);vis(c2,t>=E.chip+0.22);if(co){chipPop(c1,t,E.chip);chipPop(c2,t,E.chip+0.22)}
    flashCut(fl,t,t>=E.wide?E.wide:E.hit,0.3);caption(si,Math.max(t,0.06));renderer.render(scene,C)};
};

// ===== 1. …누구세요? → …쳐들어왔는데요 → …안 막아요? =====
function spoon(p){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.016,0.34,8),smooth(GOLD));g.add(s);const b=ball(0.055,0.02,0.07,GOLD);b.position.set(0,-0.18,0.0);b.rotation.x=1.5;g.add(b);g.position.set(0,-0.68,0.08);g.rotation.x=-1.2;p.userData.arms[1].add(g);return g}
function chew(p,t,on=true){if(!on)return;const u=p.userData;if(!u.mo)return;const k=0.5+0.5*Math.sin(t*13);u.mo.visible=true;u.mo.scale.set(0.8-0.15*k,0.22+0.25*k,0.4);u.flat.visible=u.smile.visible=false}
function eatPose(p,t,sp=1.1){const u=p.userData;kneel(p,0);u.hip.position.y=0.36;const k=Math.max(0,Math.sin(t*Math.PI*2*sp/2));u.arms[1].rotation.set(-0.95-1.25*k,0,-0.42-0.25*k);u.arms[0].rotation.set(-0.95,0,0.35);u.head.rotation.set(0.18-0.1*k,0,0)}
S[1]=()=>{
  const si=1,E=EV(si),r=rng(7202);const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xffe8d2,0x8a5a58,1.45));const d=new THREE.DirectionalLight(0xffd8a8,1.35);d.position.set(3,7,8);scene.add(d);const d3=new THREE.DirectionalLight(0xffc890,1.0);d3.position.set(-3,5,-7);scene.add(d3);
  hall(scene,{hw:3.6});const Tc=[];for(const s of[-1,1])for(const z of[-3.2,2.2,7])Tc.push(torch(scene,s*3.05,2.4,z,z<0||z>5,1.1));
  // 문 쪽
  const DZ=11;for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(4.2,9),new THREE.MeshLambertMaterial({color:0x8a3a30,side:THREE.DoubleSide}));w.position.set(s*3.7,4.5,DZ);scene.add(w);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,5,14),smooth(0xb8382c));c.position.set(s*1.6,2.5,DZ-0.1);scene.add(c);const dr=doorP(1.5,3.9);dr.position.set(s*2.05,0,DZ-0.75);dr.rotation.y=s*1.15;scene.add(dr)}
  const tp=new THREE.Mesh(new THREE.PlaneGeometry(4,5),new THREE.MeshLambertMaterial({color:0x8a3a30,side:THREE.DoubleSide}));tp.position.set(0,6.6,DZ);scene.add(tp);const g=new THREE.Mesh(new THREE.PlaneGeometry(80,60),lamb(0x5a5a7c));g.rotation.x=-Math.PI/2;g.position.set(0,-0.03,DZ+30);scene.add(g);
  const es=person(rng(5),ESO);holdSword(es);es.userData.arms[1].rotation.set(-0.5,0,0);brow(es,1);setFace(es,false);const EP=[];for(let row=0;row<5;row++)for(let i=0;i<6;i++)EP.push([(i-2.5)*1.0+(row%2?0.3:-0.2),DZ+2.5+row*1.5,Math.PI]);const EG=new THREE.Group();scene.add(EG);inst(EG,es,EP);const et=[-2.6,2.6].map(x=>torch(scene,x,2.3,DZ+2.2,false,1.2));moonS(scene,1.4,9,60,2.4);
  const K=mk(scene,r,KNG),J=mk(scene,r,JEK);const sw=holdSword(J);const ml=meal('국밥',r);ml.scale.setScalar(1.05);ml.position.set(0,0,-1.8);scene.add(ml);const st=steam(scene,5);const spn=spoon(K);
  const C=cam(50),fl=div('flash'),c1=chip('한양까지 400리',230),c2=chip('막은 사람 0명',350);[c1,c2].forEach(c=>c.style.fontSize='68px');c2.style.background='#7a4fd0';c2.style.color='#fff';
  return t=>{setSky(...NIGHT);[...Tc,...et].forEach(q=>flick(q,t));reset(K);reset(J);const u=K.userData,v=J.userData;
    K.position.set(0,0.06,-2.75);const up=0,bite=t>=E.bite;const eat=t<E.k1||bite;
    if(up>0){const h=0.36+(0.8-0.36)*up;kneel(K,0);u.hip.position.y=h;u.hip.rotation.x=0.1*(1-up)+0.18*Math.sin(up*Math.PI);u.legs.forEach(l=>l.rotation.x=1.45*(1-up));u.skirt.scale.y=0.6+0.4*up;u.skirt.position.y=-0.16+(u.sy+0.16)*up;u.arms[0].rotation.set(-0.5*(1-up),0,0);u.arms[1].rotation.set(-0.5*(1-up),0,0)}
    else{eatPose(K,bite?Math.min(t-E.bite,0.95):eat?t:0,1.1);if(!eat){u.arms[1].rotation.set(-1.25,0,-0.5);u.head.rotation.set(-0.04,0,0)}}
    lazy(K,t,0.3,eat?0.5:0.72);if(eat&&!bite)eyeSet(K,0.55,0,-0.02);if(bite){eyeSet(K,0.72*blink(t,0.3));u.head.rotation.set(0.04,0,0);const kb=0.62*Math.sin(clamp01((t-E.bite)/0.95)*Math.PI);u.arms[1].rotation.set(-0.95-1.25*kb,0,-0.42-0.25*kb)}mouth(K,si,['k1','k2','k3'],t);if(t<E.k1||t>=E.bite+0.5)chew(K,t);else if(t>=E.e2&&t<E.k2-0.05)chew(K,t);
    spn.visible=true;updSteam(st,t,0.05,0.8,-1.7,true);st.forEach(s=>{s.material.opacity*=0.45;s.scale.multiplyScalar(0.7)});
    J.position.set(0,0,2.1);J.rotation.y=Math.PI;const awk=t>=E.e2;setFace(J,false);mouth(J,si,['e1','e2','e3'],t);
    if(!awk){brow(J,1);eyeSet(J,1.05);wideLegs(J,1);v.arms[1].rotation.set(t<E.hit?-2.5+0.05*Math.sin(t*40):-1.55,0,-0.1);v.arms[0].rotation.set(0.2,0,-0.6);if(t<0.4){const k=ease(t/0.35);J.position.z=3.4-1.3*k}
      if(t>=E.king)v.arms[1].rotation.set(-1.45,0,-0.1)}
    else{brow(J,-0.6);eyeSet(J,1.1*blink(t,0.5),t<E.k2?0.012:0);v.arms[1].rotation.set(-0.35,0,0.05);v.arms[0].rotation.set(-0.0,0,-0.1);v.head.rotation.set(0.05,0,0.1);const lk=t>=E.look?ease((t-E.look)/0.25)*(1-ease((t-E.look-0.75)/0.25)):0;v.head.rotation.y=2.0*lk;v.hip.rotation.y=0.6*lk;if(t>=E.look+0.8)v.head.rotation.z=0.16}
    if(t<E.king){const s=t<0.35?Math.sin(t*95)*0.08*(1-t/0.35):t>=E.hit?Math.sin((t-E.hit)*90)*0.05*Math.max(0,1-(t-E.hit)/0.25):0,k=ease(t/2);setCam(C,lerp3([-0.5+s,1.3,-0.9],[-0.3+s,1.35,-0.15],k),[0,1.72,2.1],54)}
    else if(t<E.e2){const k=ease((t-E.king)/1.8);setCam(C,lerp3([0.1,1.5,0.6],[0.05,1.42,-0.05],k),[0,1.17,-2.75],48)}
    else if(t<E.k2){const k=ease((t-E.e2)/1.7);setCam(C,lerp3([0.35,1.55,-0.45],[0.28,1.55,-0.15],k),[0,1.6,2.1],48)}
    else if(t<E.look){const k=ease((t-E.k2)/1);setCam(C,lerp3([0,1.3,-0.55],[0,1.28,-0.75],k),[0,1.3,-2.75],46)}
    else if(t<E.k3){const k=ease((t-E.look)/1.4);setCam(C,lerp3([1.9,2.4,-4.6],[2.1,2.6,-5.3],k),[-0.15,1.35,1.6],56)}
    else{const k=ease((t-E.k3)/1.8);setCam(C,lerp3([0,1.4,0.35],[0,1.38,-0.15],k),[0,1.24,-2.75],48)}
    const co=t>=E.chip&&t<E.k3;vis(c1,co);vis(c2,co&&t>=E.chip+0.22);if(co){chipPop(c1,t,E.chip);chipPop(c2,t,E.chip+0.22)}
    flashCut(fl,t,t<0.2?0:E.hit,0.4);caption(si,Math.max(t,0.06));renderer.render(scene,C)};
};

// ===== 2. 과거시험: 1초 만에 '잘.' =====
{const st=document.createElement('style');st.textContent=`
.ans{position:absolute;left:115px;top:165px;width:850px;height:1000px;background:linear-gradient(100deg,#fff8e6,#f7ebcd);border-radius:14px;box-shadow:0 34px 80px rgba(40,24,8,.55);overflow:hidden}
.ans .bar{position:absolute;left:0;right:0;height:26px;background:#7a4a2c}.ans .q{position:absolute;top:62px;left:0;right:0;text-align:center;font-size:50px;font-weight:900;color:#8a6a48;letter-spacing:-1px}
.ans .n{position:absolute;right:52px;bottom:62px;font-size:46px;font-weight:900;color:#8a6a48}
.ans .a{position:absolute;left:0;right:0;top:150px;bottom:130px;display:flex;align-items:center;justify-content:center;font-family:'Noto Serif CJK KR','Noto Serif KR',serif;font-weight:900;color:#1b1614;line-height:1.1;letter-spacing:-6px;text-align:center;white-space:nowrap}
`;document.head.appendChild(st)}
function ansCard(a,n,fs){const d=div('ans',`<div class="bar" style="top:0"></div><div class="bar" style="bottom:0"></div><div class="q">나라를 다스리는 도리를 논하라</div><div class="a" style="font-size:${fs}px">${a}</div><div class="n">${n}</div>`);vis(d,false);return d}
const SIJE=canvasTex(1024,440,(x,w,h)=>{x.fillStyle='#fff6df';x.fillRect(0,0,w,h);x.strokeStyle='#b23a3a';x.lineWidth=16;x.strokeRect(20,20,w-40,h-40);x.fillStyle='#1b1614';x.textAlign='center';x.textBaseline='middle';x.font=`900 124px ${FONT}`;x.fillText('나라를 다스리는',w/2,148);x.fillText('도리를 논하라',w/2,300)});
function paperPile(scene,x,z,n,seed,y0=0){const R=rng(seed),a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.075,0.8),lamb(i%3?0xfffaf0:0xf1e6cc));m.position.set(x+(R()-0.5)*0.12,y0+0.04+i*0.076,z+(R()-0.5)*0.1);m.rotation.y=(R()-0.5)*0.3;scene.add(m);a.push(m)}return a}
function brushP(p){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(0.028,0.028,0.62,8),lamb(0x8a5a34));g.add(s);const b=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.2,10),lamb(0x1d1a20));b.position.y=0.4;g.add(b);g.position.set(0,-0.72,0.04);g.rotation.x=1.2;p.userData.arms[1].add(g);return g}
function exYard(scene){morning(scene,1);const Y=yard(scene,{day:true,sign:'대궐'});gateBack(scene,17);const g=new THREE.Mesh(new THREE.PlaneGeometry(140,140),lamb(0xe6d2a6));g.rotation.x=-Math.PI/2;g.position.y=-0.03;scene.add(g);return Y}
S[2]=()=>{
  const si=2,E=EV(si),r=rng(7303);const scene=new THREE.Scene();const Y=exYard(scene);Y.sg.visible=false;
  const K=mk(scene,r,KNG),J=mk(scene,r,JEK);const sw=holdSword(J);
  const sc=new THREE.Group();const sm=new THREE.Mesh(new THREE.PlaneGeometry(4.7,2.02),new THREE.MeshBasicMaterial({map:SIJE,side:THREE.DoubleSide}));sm.position.y=-1.01;sc.add(sm);const rods=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,5.1,14),smooth(0x7a4a2c));m.rotation.z=Math.PI/2;scene.add(m);return m});sc.position.set(0,5.35,-4.0);scene.add(sc);
  // 선비 군중
  const ps=[];for(let row=0;row<10;row++)for(let i=0;i<7;i++)ps.push([(i-3)*1.28+(row%2?0.2:-0.2),-1.2+row*1.35]);
  const G={up:new THREE.Group(),wr:new THREE.Group(),wa:new THREE.Group(),wb:new THREE.Group(),pp:new THREE.Group()};Object.values(G).forEach(g=>scene.add(g));
  const PL=SEON.map(()=>[]);ps.forEach((q,i)=>PL[(i*3+Math.floor(i/7))%4].push(q));
  PL.forEach((q,i)=>{const mm=f=>{const p=person(rng(70+i),{...SEON[i],skin:SKIN[i%3]});p.userData.sy=p.userData.skirt.position.y;setFace(p,false);f(p);return p};const at=q.map(([x,z])=>[x,z,Math.PI]);
    inst(G.up,mm(p=>{kneel(p,0);brow(p,1);brushP(p);p.userData.arms[1].rotation.set(-2.75,0,-0.1)}),at);inst(G.wr,mm(p=>{kneel(p,0.22);brow(p,0);eyeSet(p,0.6);brushP(p);p.userData.arms[1].rotation.set(-0.9,0,-0.1);p.userData.head.rotation.x=0.35}),at);
    for(const [g,ph] of[[G.wa,0.9],[G.wb,-0.9]])inst(g,mm(p=>{walkPose(p,ph,0.5);eyeSet(p,0.6)}),q.map(([x,z])=>[x,z,0]))});
  {const pp=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.02,0.52),lamb(0xffffff));m.position.y=0.03;pp.add(m);const k=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.07,0.26),lamb(0x2a2630));k.position.set(0.52,0.04,0);pp.add(k);inst(G.pp,pp,ps.map(([x,z])=>[x,z-0.82,0]))}
  const ink=new THREE.Group();{const a=new THREE.Group();const m=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.3),new THREE.MeshBasicMaterial({map:canvasTex(128,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#1b1614';x.font=`900 100px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('잘.',w/2+6,h/2+8)})}));m.rotation.x=-Math.PI/2;m.rotation.z=Math.PI;m.position.y=0.045;a.add(m);inst(ink,a,ps.map(([x,z])=>[x,z-0.82,0]));scene.add(ink)}
  // 채점 자리
  const DK2=new THREE.Group();scene.add(DK2);{const t=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.1,0.8),smooth(0x8a4a2a));t.position.set(0,0.62,-1.2);DK2.add(t);for(const [x,z] of[[-0.9,-1.5],[0.9,-1.5],[-0.9,-0.9],[0.9,-0.9]]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.62,0.1),lamb(0x6a3a20));l.position.set(x,0.31,z);DK2.add(l)}
    paperPile(DK2,-1.75,-1.5,24,1);paperPile(DK2,-1.95,-0.6,13,2);paperPile(DK2,1.75,-2.2,28,3);paperPile(DK2,2.1,-3.0,34,4);paperPile(DK2,-2.0,-2.6,34,5);paperPile(DK2,-0.72,-1.2,7,6,0.67)}
  const fly=[];{const R=rng(4);for(let i=0;i<34;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.52),new THREE.MeshLambertMaterial({color:0xfffaf0,side:THREE.DoubleSide,emissive:0x333028}));scene.add(m);fly.push({m,x:(R()-0.5)*4.4,z:-3.4+R()*2.6,v:3.2+R()*2.2,ph:R()*6,d:R()*0.18})}}
  const A=[ansCard('잘.','답안 1번',470),ansCard('잘.','답안 2번',470),ansCard('알아서,<br>잘.','답안 3번',245)],ts=[E.p1,E.p2,E.p3];
  const C=cam(50),fl=div('flash'),c1=chip('시험 시간 1초',230),c2=chip('답안 3,000장',230);[c1,c2].forEach(c=>c.style.fontSize='68px');
  return t=>{setSky(...DAY);reset(K);reset(J);const u=K.userData,v=J.userData;const desk=t>=E.p1-0.2;DK2.visible=desk;
    const op=ease((t-E.roll)/0.42);sc.visible=rods[0].visible=rods[1].visible=!desk&&t<E.ready;sc.scale.y=Math.max(0.02,op);rods.forEach((m,i)=>m.position.set(0,5.35-(i?2.02*Math.max(0.05,op):0),-3.98));
    G.up.visible=t<E.wr;G.wr.visible=t>=E.wr&&t<E.go;const q=t-E.go;const w=q>=0&&!desk;G.wa.visible=w&&Math.floor(q*7)%2===0;G.wb.visible=w&&!G.wa.visible;G.wa.position.z=G.wb.position.z=Math.max(0,q)*3.4;G.wa.position.y=G.wb.position.y=0.04*Math.abs(Math.sin(q*22));G.pp.visible=!desk;ink.visible=t>=E.wr+0.2&&!desk;if(G.wr.visible)G.wr.position.x=0.02*Math.sin(t*70)*(t<E.done?1:0);
    if(!desk){K.position.set(0,0.9,-5.4);shout(K,t,si,['k4'])}
    else{K.position.set(0,0,-2.0);kneel(K,0);u.hip.position.y=0.55;lazy(K,t,0.2,0.75);u.head.rotation.set(0.2,0,0);u.arms[0].rotation.set(-1.3,0,0.2);u.arms[1].rotation.set(-1.3,0,-0.2);
      if(t>=E.k8){u.head.rotation.set(-0.06,0,0.05);brow(K,-0.9);eyeSet(K,1.25*blink(t,0.55));tears(K,t,t>=E.k8+0.1&&t<E.k9?0.75:0);u.arms[0].rotation.set(-1.45,0,0.55);u.arms[1].rotation.set(-1.45,0,-0.55);mouth(K,si,['k8'],t)}else tears(K,t,0);
      if(t>=E.k9){shout(K,t,si,['k9']);u.arms[0].rotation.set(-2.7,0,-0.35);u.arms[1].rotation.set(-2.7,0,0.35);brow(K,0.8);K.position.set(0,0.1,-2.0);tears(K,t,0)}}
    // 구석에서 기다리는 적장
    J.position.set(desk?1.15:3.0,desk?0:0.9,desk?-2.75:-4.9);J.rotation.y=desk?-0.2:0;kneel(J,0);v.hip.position.y=0.4;v.arms[1].rotation.set(-0.75,0,0.1);v.arms[0].rotation.set(-0.75,0,0.2);lazy(J,t,0.8,0.85);if(t>=E.k8)v.head.rotation.x=0.05+0.16*Math.abs(Math.sin((t-E.k8)*5));if(t>=E.k9){eyeSet(J,1.4)}
    fly.forEach(f=>{const s=t-E.k9-f.d;f.m.visible=s>0;if(s>0){f.m.position.set(f.x,0.9+f.v*s-3.2*s*s,f.z);f.m.rotation.set(s*5+f.ph,s*3,f.ph)}});
    A.forEach((d,i)=>{const on=t>=ts[i]&&t<(i<2?ts[i+1]+0.16:E.k8);vis(d,on);if(on){const k=ease((t-ts[i])/0.18);d.style.transform=`translateY(${(1-k)*1500}px) rotate(${(i===1?1.6:-1.4)+(1-k)*7}deg)`}});
    if(t<E.wide){const k=ease(t/E.wide),s=t<0.3?Math.sin(t*95)*0.05*(1-t/0.3):0;setCam(C,lerp3([0.32+s,1.95,-3.0],[0.16+s,2.2,-3.6],k),[0.06,2.74,-5.4],54)}
    else if(t<E.ready){const k=ease((t-E.wide)/1.9);setCam(C,lerp3([0,4.6,9.4],[0,4.1,8.2],k),[0,2.75,-3],52)}
    else if(t<E.wr){const k=ease((t-E.ready)/0.5);setCam(C,lerp3([0,2.3,-4.5],[0,2.4,-4.3],k),[0,1.25,0.6],56)}
    else if(!desk){const k=ease((t-E.wr)/0.25),k2=ease((t-E.go)/0.5);setCam(C,lerp3(lerp3([0,2.7,-4.4],[0,3.5,-4.3],k),[0,4.7,-6.4],k2),lerp3(lerp3([0,1.0,0],[0,0.55,-0.6],k),[0,1.5,3],k2),56)}
    else if(t<E.k8){setCam(C,[0,1.75,1.6],[0,1.35,-2.0],50)}
    else if(t<E.k9){const k=ease((t-E.k8)/1.8);setCam(C,lerp3([0.3,1.6,0.35],[0.25,1.55,0.0],k),[0.28,1.42,-2.2],50)}
    else{const k=ease((t-E.k9)/0.5);setCam(C,lerp3([0.1,1.6,0.9],[0.1,1.75,1.7],k),[0.1,1.75,-2.2],54)}
    const co=t>=E.chip&&t<E.p1-0.1,co2=t>=E.k8+0.15;vis(c1,co);vis(c2,co2);if(co)chipPop(c1,t,E.chip);if(co2)chipPop(c2,t,E.k8+0.15);
    flashCut(fl,t,t>=E.k9?E.k9:E.wide,0.3);caption(si,Math.max(t,0.06));renderer.render(scene,C)};
};

// ===== 3. 장원급제를 축하하노라 → 매일 출근해요? → 도망 =====
function eosa(){const g=new THREE.Group();for(const s of[-1,1]){const cv=new THREE.CatmullRomCurve3([[0,0,0],[s*0.12,0.42,0.02],[s*0.3,0.72,0.1],[s*0.5,0.78,0.26]].map(a=>new THREE.Vector3(...a)));g.add(new THREE.Mesh(new THREE.TubeGeometry(cv,24,0.016,8),smooth(0x4f9a5a)));for(let i=1;i<=8;i++){const p=cv.getPoint(i/8);const f=ball(0.06,0.06,0.06,[0xff6f91,0xffd84d,0xffffff,0x7fd0ff][i%4]);f.position.copy(p);f.position.y+=0.03;g.add(f);const l=ball(0.05,0.016,0.03,0x6fc06a);l.position.copy(p);l.position.x+=s*0.05;l.position.y-=0.04;g.add(l)}}return g}
function mark(scene,x,z,txt,c){const m=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.42,0.08),[0,0,0,0,1,0].map(q=>q?new THREE.MeshBasicMaterial({map:signTex(txt,c,'#ffffff')}):lamb(0x5a3a24)));m.position.set(x,0.3,z);m.rotation.x=-0.25;scene.add(m);const p=new THREE.Mesh(new THREE.CylinderGeometry(0.52,0.56,0.12,28),smooth(0xc8483a));p.position.set(x,0.06,z-0.75);scene.add(p);return m}
S[3]=()=>{
  const si=3,E=EV(si),r=rng(7404);const scene=new THREE.Scene();const Y=exYard(scene);Y.sg.visible=false;
  const K=mk(scene,r,KNG),J1=mk(scene,r,JANG),J2=mk(scene,r,DEUNG2),J=mk(scene,r,JEK);const sw=holdSword(J);const X1=0.55,X2=2.0,X3=3.45,Z=0;
  mark(scene,X1,Z+0.8,'장원','#c8372f');mark(scene,X2,Z+0.8,'2등','#3f67a8');mark(scene,X3,Z+0.8,'3등','#3f8a72');
  const f=eosa();const fh=new THREE.Group();scene.add(fh);J1.userData.head.add(f);f.position.set(0,0.42,-0.16);const f2=eosa();f2.scale.setScalar(0.9);K.userData.arms[1].add(f2);f2.position.set(0,-0.62,0.05);f2.rotation.x=Math.PI*0.62;
  const D1=dust(scene,10),D2=dust(scene,10),D3=dust(scene,7);const conf=[];const cr=rng(9);for(let i=0;i<90;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.1,0.15),new THREE.MeshBasicMaterial({color:[0xff7a9a,0xffd84d,0x7fd8a0,0x8fb4ff,0xc9a8ff][i%5],side:THREE.DoubleSide}));scene.add(m);conf.push({m,x:(cr()-0.5)*7,z:-3+cr()*5,y:1+cr()*5,v:1.0+cr()*0.8,ph:cr()*6})}
  const C=cam(50),fl=div('flash'),c1=chip('합격 3명',230),c2=chip('출근 0명',350);[c1,c2].forEach(c=>c.style.fontSize='72px');c2.style.background='#e2483a';c2.style.color='#fff';
  const hat=new THREE.Group();gat(hat);hat.children.forEach(c=>c.position.y-=0.3);hat.children[2].visible=false;scene.add(hat);
  const J3=mk(scene,r,{kind:'gat',col:0x8fc4a0,skin:0xf3cfae});
  return t=>{setSky(...DAY);[K,J1,J2,J,J3].forEach(reset);const u=K.userData,a=J1.userData,b=J2.userData;const wd=t>=E.wide;
    K.position.set(-0.6,0,-0.55);K.rotation.y=0.55;J1.position.set(X1,0.12,Z);J1.rotation.y=-0.3;J2.position.set(X2,0.12,Z);J2.rotation.y=-0.12;J1.visible=J2.visible=true;
    const has=t>=E.put&&t<E.give+0.12;f.visible=has;f2.visible=t<E.put||t>=E.give+0.12;if(has&&t<E.put+0.4){f.scale.setScalar(pop((t-E.put)/0.25))}else f.scale.setScalar(1);
    // 왕
    setFace(K,true);brow(K,0.2);eyeSet(K,1.0*blink(t,0.4));mouth(K,si,['k10','k11','k12'],t);
    if(t<E.j1){const k=ease((t-E.put+0.45)/0.4)*(1-ease((t-E.put-0.25)/0.3));u.arms[1].rotation.set(-0.5-1.9*k,0,-0.35);u.arms[0].rotation.set(-0.5-1.4*k,0,0.1);if(t>=E.put+0.3){u.arms[0].rotation.set(-2.6,0,-0.4);u.arms[1].rotation.set(-2.6,0,0.4)}}
    else{u.arms[0].rotation.set(0.1,0,-0.1);u.arms[1].rotation.set(0.1,0,0.1);if(t>=E.k11&&t<E.give)u.head.rotation.x=0.22*Math.sin(clamp01((t-E.k11)/0.5)*Math.PI)}
    if(t>=E.give){setFace(K,false);const s=t>=E.run;brow(K,s?-0.6:0);eyeSet(K,(s?1.25:1)*blink(t,0.2),s?0.02:0);u.arms[1].rotation.set(-1.25,0,-0.2);mouth(K,si,['k12'],t);if(s&&t<E.k12)K.rotation.y=0.55+0.5*ease((t-E.run)/0.4);if(t>=E.k12)K.rotation.y=1.05}
    // 장원
    setFace(J1,false);brow(J1,0);const q=t-E.run;if(t<E.j1){lazy(J1,t,0.7,0.7);a.arms[0].rotation.set(-0.7,0,0.45);a.arms[1].rotation.set(-0.7,0,-0.45)}else if(q<0){eyeSet(J1,(t<E.k11?0.95:1.3)*blink(t,0.7));brow(J1,-0.5);a.head.rotation.z=t<E.k11?0.12:0;mouth(J1,si,['j1'],t);if(t>=E.give){const k=ease((t-E.give)/0.15);a.arms[0].rotation.set(-1.45*k,0,0.15);a.head.rotation.z=0}}
    else{J1.rotation.y=2.75;J1.position.set(X1+Math.sin(2.75)*q*7,0,Z+Math.cos(2.75)*q*7);J1.rotation.y=0.62;J1.position.set(X1+q*1.5,0,Z+q*4.4);dash(J1,q);J1.visible=q<1.2&&!wd;brow(J1,-0.4);eyeSet(J1,1.3)}
    // 2등
    lazy(J2,t,0.1,0.68);const q2=t-E.r2;if(q>=0&&q2<0){eyeSet(J2,0.9,-0.03);b.head.rotation.y=-0.5*ease((t-E.k12)/0.25);if(t>=E.r2-0.35)eyeSet(J2,1.35)}if(q2>=0){J2.rotation.y=0.5;J2.position.set(X2+q2*1.2,0,Z+q2*4.6);dash(J2,q2,1);J2.visible=t<E.r3&&!wd;eyeSet(J2,1.3)}
    J3.visible=t<E.k11&&t<E.j1;J3.position.set(X3,0.12,Z);J3.rotation.y=-0.15;lazy(J3,t,0.5,0.65);
    updDust(D1,q,X1,Z+0.2,2.5,5);updDust(D2,q2,X2,Z+0.2,2.5,5);const q3=t-E.r3+0.05;updDust(D3,q3*0.9,X3,Z+0.1,0.3,0.4,!wd);{const h=clamp01((q3+0.12)/0.42);hat.visible=t>=E.k11;hat.position.set(X3,0.14+1.5*(1-h*h),Z+0.05);hat.rotation.set(0.25*(1-h),h<1?h*7:7,h<1?0.5*(1-h):0.12*Math.sin((q3-0.3)*22)*Math.max(0,1-(q3-0.3)/0.4));if(t<E.r3-0.1)hat.visible=false}
    J.position.set(-2.3,0,-2.3);J.rotation.y=0.35;kneel(J,0);J.userData.hip.position.y=0.4;lazy(J,t,0.9,0.85);J.visible=true;
    conf.forEach(c=>{const s=t;c.m.visible=t<E.j1;const y=c.y-((s*c.v)%5);c.m.position.set(c.x+0.2*Math.sin(t*2+c.ph),y<0.03?y+5:y,c.z);c.m.rotation.set(t*3+c.ph,t*2,c.ph)});
    if(t<E.j1){const k=ease(t/2.3);setCam(C,lerp3([0.12,1.75,5.3],[0.12,1.7,4.8],k),[0.12,1.6,-0.2],50)}
    else if(t<E.k11){const k=ease((t-E.j1)/2.6);setCam(C,lerp3([0.25,1.75,2.75],[0.32,1.78,2.35],k),[X1,1.88,0],50)}
    else if(t<E.give){const k=ease((t-E.k11)/1);setCam(C,lerp3([-0.05,1.6,1.75],[-0.1,1.6,1.55],k),[-0.6,1.68,-0.55],48)}
    else if(t<E.k12){const k=ease((t-E.give)/0.5);setCam(C,lerp3([0.1,1.7,4.6],[0.35,1.9,6.2],k),[0.3,1.5,-0.2],52)}
    else if(t<E.r2-0.3){setCam(C,[0.75,1.8,6.0],[0.75,1.45,-0.2],50)}
    else if(t<E.r3){const k=ease((t-E.r2+0.3)/0.25);setCam(C,lerp3([1.6,1.75,5.6],[2.2,1.8,6.2],k),lerp3([1.6,1.5,0],[2.2,1.5,0],k),48)}
    else if(!wd){const k=ease((t-E.r3)/0.22);setCam(C,lerp3([2.2,1.8,6.2],[3.45,1.45,4.0],k),lerp3([2.2,1.5,0],[3.45,1.15,0],k),48)}
    else{const k=ease((t-E.wide)/3.3);setCam(C,lerp3([0.8,3.2,9.8],[0.8,4.6,12.2],k),[0.8,0.9,-1.2],50)}
    const co=t>=E.chip;vis(c1,co);vis(c2,t>=E.chip+0.22);if(co){chipPop(c1,t,E.chip);chipPop(c2,t,E.chip+0.22)}
    flashCut(fl,t,t<0.2?0:E.wide,0.35);caption(si,Math.max(t,0.06));renderer.render(scene,C)};
};

// ===== 4. …그쪽이, 하실래요? → 적장도, 적군도 도망 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(7505);const scene=new THREE.Scene();const A=new THREE.Group();scene.add(A);const Y=yard(A,{day:true,sign:'대궐'});Y.sg.visible=false;gateBack(A,17);morning(scene,1);const g0=new THREE.Mesh(new THREE.PlaneGeometry(140,140),lamb(0xe6d2a6));g0.rotation.x=-Math.PI/2;g0.position.y=-0.03;A.add(g0);
  const K=mk(A,r,KNG),J=mk(A,r,JEK);const sw=holdSword(J);const f2=eosa();f2.scale.setScalar(0.9);K.userData.arms[1].add(f2);f2.position.set(0,-0.62,0.05);f2.rotation.x=Math.PI*0.62;const sg=sword();A.add(sg);const D1=dust(A,12);
  const lf=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(0.16,6),new THREE.MeshLambertMaterial({color:0xe08a3a,side:THREE.DoubleSide}));A.add(m);return m});
  const ml=meal('국밥',r);ml.scale.setScalar(1.05);A.add(ml);const st=steam(A,5);const spn=spoon(K);
  // 도망가는 대군
  const B=new THREE.Group();scene.add(B);B.position.set(300,0,0);{const g=new THREE.Mesh(new THREE.PlaneGeometry(400,400),lamb(0xb4cc84));g.rotation.x=-Math.PI/2;B.add(g);const rd=new THREE.Mesh(new THREE.PlaneGeometry(9,220),lamb(0xe2cd9c));rd.rotation.x=-Math.PI/2;rd.position.set(0,0.02,-70);B.add(rd);for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(15+i%3*4,20+(i*7)%12,7),lamb([0x8fb878,0x7fab70,0x9cc388][i%3]));m.position.set((i-4)*17,4,-125-(i%2)*14);B.add(m)}const R=rng(6);for(let i=0;i<22;i++)tree(B,(i%2?1:-1)*(7.5+R()*9),-6-R()*85,1.6+R()*0.9,[0x7fb56a,0x8fc47a,0xf2a9bd][i%3])}
  const ga=new THREE.Group(),gb=new THREE.Group();B.add(ga,gb);{const P=[],R=rng(8);for(let row=0;row<44;row++)for(let i=0;i<7;i++)P.push([(i-3)*1.15+R()*0.5,-row*1.35+R()*0.6-3,Math.PI+R()*0.3-0.15]);const half=k=>P.filter((_,i)=>i%2===k);
    for(const [g,s] of[[ga,1],[gb,-1]])for(const k of[0,1]){const p=person(rng(5),ESO);walkPose(p,(k?-1:1)*s*1.4,0.95);p.userData.hip.rotation.x=0.25;p.userData.arms.forEach((a,i)=>a.rotation.set(-2.6+0.3*s*(i?1:-1),0,(i?-0.3:0.3)));inst(g,p,half(k))}}
  const JB=mk(B,r,JEK);const BD=[];{const R=rng(15);for(let i=0;i<46;i++){const s=glowSprite('rgba(255,255,255,1)',1);s.material.blending=THREE.NormalBlending;s.material.color.set(0xecd9ae);B.add(s);BD.push({s,x:(R()-0.5)*9,z:-R()*58,ph:R()})}}
  const C=cam(50),fl=div('flash'),dm=div('dim'),e1=div('end1 out','다음 조선시대편은?'),e2=div('end2 out','팔로우하고 기다려 주세요'),c1=chip('출근 희망자 0명',230);c1.style.fontSize='68px';
  return t=>{setSky(...DAY);[K,J].forEach(reset);const u=K.userData,v=J.userData;const ar=t>=E.army&&t<E.eat,et=t>=E.eat;A.visible=!ar;B.visible=ar;
    const xK=-0.8,xJ=0.95;ml.visible=et;st.forEach(s=>s.visible=false);spn.visible=et;f2.visible=!et;lf.forEach((l,i)=>{const q=t*1.4+i*2;l.visible=t<E.k13||et;l.position.set(-3.5+((q*1.2)%7),0.2+0.35*Math.abs(Math.sin(q*2.1)),1.6-i*3.2);l.rotation.set(q*3,q*2,q)});
    if(!et){K.position.set(xK,0,-1.0);const lk=ease((t-E.look)/0.7);K.rotation.y=0.05+0.75*lk;lazy(K,t,0.35,t<E.k13?0.72:0.8);u.arms[1].rotation.set(-1.05,0,-0.15);u.head.rotation.set(t<E.look?0.35:0.35*(1-lk),0,0);if(t>=E.k13)u.arms[1].rotation.set(-1.05-0.4*ease((t-E.k13)/0.4),0,-0.05);mouth(K,si,['k13','k14'],t);if(t>=E.k14&&t<E.drop+0.1)u.head.rotation.x=0.25*Math.sin(clamp01((t-E.k14)/0.45)*Math.PI)}
    else{K.rotation.y=0;K.position.set(0,0.0,-1.4);eatPose(K,t-E.eat,1.1);lazy(K,t,0.35,0.6);chew(K,t,true);ml.position.set(0,0,-0.35);updSteam(st,t,0.05,0.8,-0.35,true);st.forEach(s=>{s.material.opacity*=0.45;s.scale.multiplyScalar(0.7)})}
    const q=t-E.run;J.visible=!et;sw.visible=false;sg.visible=!et;{const k=clamp01(q/0.4),h=q>0?Math.sin(k*Math.PI)*0.55:0;sg.position.set(-0.25,0.09+h,0.1);sg.rotation.set(0,1.35+(q>0?k*Math.PI*2:0),Math.PI/2)}
    if(q<0){J.position.set(xJ,0,-1.0);J.rotation.y=t<E.k13?0:-0.55*ease((t-E.k13)/0.4);kneel(J,0);v.hip.position.y=0.42;v.arms[0].rotation.set(-0.8,0,0.2);v.arms[1].rotation.set(-0.8,0,0);lazy(J,t,0.8,0.8);if(t>=E.k13+0.9)eyeSet(J,1.25,-0.012);if(t>=E.e4){brow(J,-1);eyeSet(J,1.45*blink(t,0.3),-0.01);sweat(J,t,1);v.head.rotation.x=-0.05}mouth(J,si,['e4'],t)}
    else{J.position.set(xJ+q*0.6,0,-1.0+q*5.6);J.rotation.y=0.07;dash(J,q);setFace(J,false);brow(J,-0.8);eyeSet(J,1.4)}updDust(D1,q,xJ,-0.8,0.3,6,!et);
    if(ar){const w=t-E.army;ga.visible=Math.floor(w*8)%2===0;gb.visible=!ga.visible;ga.position.z=gb.position.z=-w*6.5;ga.position.y=gb.position.y=0.1*Math.abs(Math.sin(w*25));reset(JB);dash(JB,w);JB.position.set(0.3,JB.position.y,1.2-w*7.2);JB.rotation.y=Math.PI;JB.userData.arms.forEach((a,i)=>a.rotation.set(-2.7+0.2*Math.sin(w*20+i*3),0,i?-0.3:0.3));BD.forEach(d=>{const l=(w*0.9+d.ph)%1;d.s.position.set(d.x,0.3+l*1.3,d.z-w*6.5+l*3);d.s.material.opacity=0.6*Math.sin(l*Math.PI);const z=1.4+l*2.2;d.s.scale.set(z,z,1)})}
    if(t<E.k13){const k=ease(t/1.6);setCam(C,lerp3([0.05,2.0,5.6],[0.05,1.7,4.5],k),[0.05,1.55,-1.0],50)}
    else if(t<E.e4){const k=ease((t-E.k13)/2);setCam(C,lerp3([0.45,1.6,1.55],[0.4,1.62,1.25],k),[-0.72,1.68,-1.0],50)}
    else if(t<E.k14){const k=ease((t-E.e4)/0.2),z=t-E.e4;setCam(C,lerp3([0.35,1.3,1.5],[0.45,1.28,0.95],k),[xJ-0.02,1.32,-1.0],48)}
    else if(t<E.drop){setCam(C,[0.2,1.6,0.95],[-0.78,1.7,-1.0],46)}
    else if(!ar&&!et){setCam(C,[0.1,1.9,6.6],[0.15,1.5,-1.0],52)}
    else if(ar){const w=ease((t-E.army)/2.7);setCam(C,lerp3([300.6,2.6,6.8],[300.2,8.5,8.5],w),lerp3([300,1.4,-10],[300,0.5,-26],w),54)}
    else{const k=ease((t-E.eat)/3.4);setCam(C,lerp3([0,1.45,2.0],[0,2.3,5.2],k),lerp3([0,1.12,-1.2],[0,2.0,-1.6],k),50)}
    const co=ar&&t>=E.chip;vis(c1,co);if(co)chipPop(c1,t,E.chip);
    const en=t>=E.end;[dm,e1,e2].forEach(e=>vis(e,en));if(en){dm.style.opacity=0.45*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    flashCut(fl,t,et?E.eat:E.army,0.35);caption(si,t);if(en){const c=ui.querySelector('.cap');if(c)c.style.opacity=0}renderer.render(scene,C)};
};

// ===== 5. 커버 =====
S[5]=()=>{window.noCap=true;ui.classList.add('cover');const r=rng(7101);const scene=new THREE.Scene();nightL(scene,1.2);stars(scene,120,r,{w:100,y0:9,h:40,z:-70,size:0.3});peak(scene,0,0,0);const b=bongsu();b.position.set(0.98,0,-0.85);b.scale.setScalar(0.85);scene.add(b);const gd=new THREE.Mesh(new THREE.PlaneGeometry(400,400),lamb(0x333c5c));gd.rotation.x=-Math.PI/2;gd.position.y=-9.3;scene.add(gd);horde(scene,1700,-28,28,-60,-12,()=>-9.2,1.05);const W=mk(scene,r,BSU);titleUI();const C=cam(50);
  return()=>{setSky('#0b1033','#5a4a80');reset(W);W.position.set(-0.28,0,0.8);W.rotation.y=0.08;sitDown(W,1);lazy(W,1,0.6,0.62);W.userData.head.rotation.set(-0.12,0.08,0.12);eyeSet(W,0.62);setCam(C,[-0.12,2.5,3.35],[-0.1,1.72,0],52);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>document.fonts.load(`900 100px "Noto Serif CJK KR"`)).then(()=>{window.ready=true});
window.TXT_=n=>TXT[n].map(x=>Array.isArray(x)?x[0]:x);window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
