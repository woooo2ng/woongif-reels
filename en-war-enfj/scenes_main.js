// ================= 온 세상이 ENFJ인데, 전쟁이 난다면? (v5 이별 버전 · 편지 공수 작전) =================
const HP=canvasTex(128,116,(x,w,h)=>{x.fillStyle='#ff7a8a';x.font=`900 110px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('♥',w/2,h/2+6)});
function hpatch(p){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.16,0.15),new THREE.MeshBasicMaterial({map:HP,transparent:true}));m.position.set(0.12,0.46,0.165);p.userData.hip.add(m);return p}
function eS(r){const p=hpatch(soldier(r,ALLY));setFace(p,true);tearsFor(p);return p}
function eF(r){const p=hpatch(soldier(r,FOE));setFace(p,true);tearsFor(p);return p}
function eG(r){const p=hpatch(general(r,GEN));setFace(p,true);tearsFor(p);return p}
function eE(r){const p=hpatch(general(r,ENEMYG));setFace(p,true);tearsFor(p);return p}
function gfP(r){const p=addFace(makePerson(r,{shirt:0xf4a3bf,pants:0x6f86b8}));setFace(p,false);tearsFor(p);
  const h=p.userData.head,hc=0x3a2a24;h.children[1].material=smooth(hc);
  const back=new THREE.Mesh(new THREE.SphereGeometry(0.27,40,24,Math.PI,Math.PI,0,Math.PI*0.62),smooth(hc));back.position.y=0.25;back.scale.set(1,1.55,1);h.add(back);
  for(const s of[-1,1]){const sd=new THREE.Mesh(new THREE.CapsuleGeometry(0.06,0.32,6,12),smooth(hc));sd.position.set(s*0.23,0.08,-0.02);h.add(sd)}
  return p}
function radioSet(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.3,0.09),lamb(0x2f3a2a));g.add(b);
  const an=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.25,5),lamb(0x111111));an.position.set(0.035,0.26,0);g.add(an);return g}
function handset(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.3,0.07),lamb(0x1d1d22));g.add(b);
  for(const y of[-0.15,0.15]){const c=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.08,0.11),lamb(0x1d1d22));c.position.set(0,y,0.03);g.add(c)}return g}
function fieldRadio(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.42,0.4),lamb(0x4a5a38));b.position.y=0.21;g.add(b);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.2),basic(0x1f2a18));p.position.set(0,0.25,0.201);g.add(p);
  for(let i=0;i<3;i++){const k=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.04,10),lamb(0xd8c070));k.rotation.x=Math.PI/2;k.position.set(-0.15+i*0.15,0.12,0.21);g.add(k)}
  const led=new THREE.Mesh(new THREE.SphereGeometry(0.025,8,6),basic(0x6cff6c));led.position.set(0.22,0.34,0.205);g.add(led);
  const an=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.9,5),lamb(0x111111));an.position.set(0.24,0.85,-0.1);g.add(an);return g}
function cord(scene){const n=48;const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));const l=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0x111111}));scene.add(l);l.frustumCulled=false;return l}
const _a=new THREE.Vector3(),_b=new THREE.Vector3();
function setCord(l,obj,anchor){obj.updateMatrixWorld(true);obj.getWorldPosition(_a);_a.y-=0.13;anchor.updateMatrixWorld(true);anchor.getWorldPosition(_b);
  const P=l.geometry.attributes.position;const n=P.count;for(let i=0;i<n;i++){const k=i/(n-1);const x=_a.x+(_b.x-_a.x)*k,z=_a.z+(_b.z-_a.z)*k;let y=_a.y+(_b.y-_a.y)*k-Math.sin(k*Math.PI)*0.25;
    const c=Math.sin(k*Math.PI*14)*0.03,d=Math.cos(k*Math.PI*14)*0.03;P.setXYZ(i,x+c,y,z+d)}P.needsUpdate=true}
function talkPose(p,side=1,k=1){const TP=window.TP||[-1.9,0.35];const a=p.userData.arms[side];a.rotation.x=TP[0]*k;a.rotation.z=(side?-TP[1]:TP[1])*k}
function callPose(p,k=1){const a=p.userData.arms[1];a.rotation.x=-2.75*k;a.rotation.z=-0.55*k}
function hugPose(p,k=1){const u=p.userData;u.arms[0].rotation.x=-1.35*k;u.arms[1].rotation.x=-1.35*k;u.arms[0].rotation.z=0.55*k;u.arms[1].rotation.z=-0.55*k}
function readPose(p,k=1){const u=p.userData;u.arms[0].rotation.x=-1.15*k;u.arms[1].rotation.x=-1.15*k;u.arms[0].rotation.z=0.3*k;u.arms[1].rotation.z=-0.3*k;u.head.rotation.x=0.3*k}
function slamPose(p,k=1){const u=p.userData;u.arms[0].rotation.x=-0.75*k;u.arms[1].rotation.x=-0.75*k;u.hip.rotation.x=0.25*k}
function room(scene,col=0xd8c49a,floor=0x8a6e50){const f=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(floor));f.rotation.x=-Math.PI/2;scene.add(f);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(30,12),lamb(col));bw.position.set(0,6,-4.5);scene.add(bw);
  for(const s of[-1,1]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(14,12),lamb(new THREE.Color(col).multiplyScalar(0.88).getHex()));sw.rotation.y=-s*Math.PI/2;sw.position.set(s*6,6,1);scene.add(sw)}
  for(const x of[-3,0,3]){const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,6,8),lamb(0x6b5238));pole.position.set(x,3,-4.4);scene.add(pole)}}
function lamp(scene,x,y,z){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,1.5,5),lamb(0x333333));c.position.set(x,y+0.75,z);scene.add(c);
  const sh=new THREE.Mesh(new THREE.ConeGeometry(0.4,0.32,12,1,true),new THREE.MeshLambertMaterial({color:0x3d4a33,side:THREE.DoubleSide}));sh.position.set(x,y,z);scene.add(sh);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),basic(0xfff0b0));b.position.set(x,y-0.12,z);scene.add(b);
  const gl=glowSprite('rgba(255,225,150,1)',3.2);gl.position.set(x,y-0.3,z);gl.material.opacity=0.55;scene.add(gl);const L=new THREE.PointLight(0xffd8a0,6,9,1.4);L.position.set(x,y-0.3,z);scene.add(L);return L}
const MAP_T=canvasTex(512,320,(x,w,h)=>{x.fillStyle='#e9e1c4';x.fillRect(0,0,w,h);x.fillStyle='#b9cf98';x.beginPath();x.ellipse(150,150,120,90,0.3,0,7);x.fill();x.fillStyle='#c4b2e0';x.beginPath();x.ellipse(380,170,110,100,-0.2,0,7);x.fill();
  x.strokeStyle='#7a6a4a';x.setLineDash([10,8]);x.lineWidth=5;x.beginPath();x.moveTo(265,10);x.bezierCurveTo(240,120,290,200,262,310);x.stroke();x.setLineDash([]);
  x.strokeStyle='#e23b3b';x.lineWidth=7;for(const [a,b] of[[120,120],[180,200]]){x.beginPath();x.moveTo(a-14,b-14);x.lineTo(a+14,b+14);x.moveTo(a+14,b-14);x.lineTo(a-14,b+14);x.stroke()}
  x.beginPath();x.arc(395,160,34,0,7);x.stroke();x.fillStyle='#e23b3b';x.font=`900 34px ${FONT}`;x.fillText('#7?',360,225)});
function mapTable(scene,z=0){const T=table(scene,0,z,2.8,1.5);const m=new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.3),new THREE.MeshLambertMaterial({map:MAP_T}));m.rotation.x=-Math.PI/2;m.position.set(0,0.905,z);scene.add(m);return T}
const ENV_T=canvasTex(128,88,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.strokeStyle='#d9c9a8';x.lineWidth=4;x.strokeRect(2,2,w-4,h-4);x.beginPath();x.moveTo(2,2);x.lineTo(w/2,h*0.55);x.lineTo(w-2,2);x.stroke();x.fillStyle='#ff6f8a';x.beginPath();x.arc(w/2,h*0.55,11,0,7);x.fill()});
const ENV_M=new THREE.MeshBasicMaterial({map:ENV_T,side:THREE.DoubleSide});
function envelope(s=1){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.3*s,0.21*s),ENV_M);return m}
const CRATE_T=canvasTex(256,160,(x,w,h)=>{x.fillStyle='#c99a62';x.fillRect(0,0,w,h);x.strokeStyle='#8a6438';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#fff';x.font=`900 58px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.font=`900 44px ${FONT}`;x.fillText('LETTERS ♥',w/2,h/2+4)});
function jet(col){const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.22,4,12),lamb(col));b.rotation.z=Math.PI/2;g.add(b);
  const n=new THREE.Mesh(new THREE.ConeGeometry(0.32,0.9,12),lamb(0xe8e8ee));n.rotation.z=-Math.PI/2;n.position.x=2.45;g.add(n);
  const ck=new THREE.Mesh(new THREE.SphereGeometry(0.26,12,8,0,Math.PI*2,0,Math.PI/2),lamb(0x8fd0ff));ck.position.set(1.2,0.18,0);ck.scale.set(1.8,1,1);g.add(ck);
  const w=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.07,4.2),lamb(col));w.position.set(0.1,-0.05,0);g.add(w);
  const tw=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.06,1.6),lamb(col));tw.position.set(-1.8,0.05,0);g.add(tw);
  const fin=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.8,0.07),lamb(col));fin.position.set(-1.8,0.42,0);g.add(fin);
  const cr=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.6,0.7),[lamb(0xc99a62),lamb(0xc99a62),lamb(0xc99a62),lamb(0xc99a62),new THREE.MeshLambertMaterial({map:CRATE_T}),new THREE.MeshLambertMaterial({map:CRATE_T})]);cr.position.set(0.2,-0.6,0);g.add(cr);
  const hp=textSprite('♥',120,'#ff7a8a',0.004);hp.position.set(-0.6,0.05,0.4);g.add(hp);
  const fl=glowSprite('rgba(255,170,80,1)',1.4);fl.position.set(-2.2,0,0);g.add(fl);return g}
function trail(scene,col='rgba(255,255,255,1)',n=40){const a=[];for(let i=0;i<n;i++){const s=glowSprite(col,0.9);s.material.blending=THREE.NormalBlending;s.material.opacity=0;scene.add(s);a.push(s)}return a}
function setTrail(a,pts,op=0.8){a.forEach((s,i)=>{const p=pts[i];if(!p){s.material.opacity=0;return}s.position.copy(p);s.material.opacity=op*(0.4+0.6*i/a.length)})}
{const st=document.createElement('style');st.textContent=`
.rep{position:absolute;left:50%;top:190px;transform:translateX(-50%);width:760px;background:#fffdf3;border-radius:26px;padding:34px 46px;box-sizing:border-box;box-shadow:0 24px 60px rgba(0,0,0,.35);border:6px solid #3d4a33}
.rep h2{margin:0 0 6px;font-size:44px;font-weight:900;color:#3d4a33;letter-spacing:4px}
.rep .ln{height:4px;background:#3d4a33;margin:10px 0 22px}
.rep p{margin:0 0 12px;font-size:48px;font-weight:800;color:#2a2a2a;white-space:nowrap}
.rep p b{color:#e2552d}
.rep .seal{position:absolute;right:30px;top:24px;border:6px solid #e23b3b;color:#e23b3b;font-size:40px;font-weight:900;padding:2px 16px;border-radius:12px;transform:rotate(10deg)}
.insta{position:absolute;left:50%;top:170px;transform:translateX(-50%);width:720px;background:#fff;border-radius:40px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.4)}
.insta .hd{display:flex;align-items:center;gap:18px;padding:22px 28px;font-size:38px;font-weight:900;color:#222}
.insta .hd b{width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,#ffb36b,#ff5fa8 60%,#9a6bff);padding:5px;box-sizing:border-box}
.insta .hd b i{display:block;width:100%;height:100%;border-radius:50%;background:#f6c9d6;border:4px solid #fff;box-sizing:border-box}
.insta .ph{height:620px;background:linear-gradient(170deg,#9fd8ff,#ffe7c4 60%,#ffc2d4);display:flex;align-items:center;justify-content:center;text-align:center;font-size:66px;font-weight:900;color:#3a4a6a;line-height:1.35;position:relative}
.insta .ft{padding:20px 28px 28px;font-size:40px;font-weight:800;color:#222}
.insta .ft span{color:#e2557a}
.mark{position:absolute;border:12px solid #e23b3b;border-radius:50%;width:150px;height:150px;pointer-events:none}
.defcon{position:absolute;left:50%;top:300px;transform:translateX(-50%);background:#1d1d26;border:12px solid #ff3b3b;border-radius:30px;color:#ff4d4d;font-size:150px;font-weight:900;padding:6px 50px;white-space:nowrap;letter-spacing:6px;box-shadow:0 0 60px rgba(255,60,60,.7)}
.split{position:absolute;left:0;right:0;top:958px;height:8px;background:#fff;box-shadow:0 0 12px rgba(0,0,0,.4)}
.lbl{position:absolute;left:40px;background:rgba(0,0,0,.55);color:#fff;font-size:40px;font-weight:900;padding:8px 24px;border-radius:999px;white-space:nowrap}
.cover .title1{top:250px}.cover .title2{top:390px;font-size:200px}.cover .title3{top:620px}
`;document.head.appendChild(st)}

// ===== 0. 작전실 — 적의 약점 보고 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(3101);
  const scene=new THREE.Scene();addLights(scene,{hemi:1.1,dir:0.9});room(scene);lamp(scene,0,3.3,0);mapTable(scene,0);
  const flg=flag(scene,-4.2,-3.6,0x7f9b5a,4.2);
  const G=eG(r);G.position.set(0,0,-1.25);scene.add(G);
  const R=eS(r);R.position.set(1.85,0,0.35);R.rotation.y=-1.35;scene.add(R);const rp=paper('#fffdf2',null,0.32,0.42);holdIn(R,rp,0,0,-0.65,0.12);
  const ss=[[-1.85,0.35,1.35],[-1.2,-2.2,0.4],[1.25,-2.2,-0.4],[-2.4,-1.0,1.0]].map(([x,z,ry])=>{const p=eS(r);p.position.set(x,0,z);p.rotation.y=ry;scene.add(p);return p});
  const C=cam(50);
  const [tag,t1,t2,t3]=titleUI();
  const rep=div('rep',`<div class="seal">SECRET</div><h2>Recon Report</h2><div class="ln"></div><p>Target: <b>Enemy Soldier #7</b></p><p>Weakness: <b>Dumped yesterday</b></p><p>Relationship: 3 years</p>`);vis(rep,false);
  const tEnd=endOf(si,'n1',0.15);
  return t=>{
    setSky('#2a2420','#4a3a2a');
    [tag,t1,t2,t3].forEach((el,k)=>{const t0=0.05+k*0.12;el.style.opacity=t<tEnd?clamp01((t-t0)/0.1):clamp01(1-(t-tEnd)/0.2);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${pop((t-t0)/0.35)})`});
    [G,R,...ss].forEach(p=>{standPose(p);setFace(p,true);updTears(p,t,false)});
    // 장군: 작전 지도 앞에서 손가락질 → 쾅
    const sl=at(si,'g1');
    if(t<sl)point(G,0.7+0.2*Math.sin(t*3));
    else if(t<endOf(si,'g1',0.3)){const k=clamp01((t-sl)/0.12);slamPose(G,k);setFace(G,false)}
    else if(t<at(si,'g2'))hips(G,1);
    else{slamPose(G,0.6);G.userData.hip.rotation.x=0.35*ease((t-at(si,'g2'))/0.4)}
    mouth(G,si,['g1','g2'],t);mouth(R,si,['s1'],t);
    readPose(R,t>=at(si,'s1',-0.3)?1:0.4);R.userData.head.rotation.x=0.1;
    ss.forEach((p,i)=>{if(t>=E.lean){p.userData.hip.rotation.x=0.2;}});
    vis(rep,t>=E.chip&&t<at(si,'g2',0.2));if(t>=E.chip)popX(rep,t,E.chip);
    // 카메라
    const sh=t>=sl&&t<sl+0.3?Math.sin(t*90)*0.05*(1-(t-sl)/0.3):0;
    if(t<sl-0.2){const k=ease(t/(sl-0.2));setCam(C,lerp3([0,4.6,7.2],[0,3.2,5.0],k),[0,1.3,-0.6],50)}
    else if(t<at(si,'s1',-0.2))setCam(C,[sh,2.7,3.9],[0,1.7,-1.0],50);
    else if(t<at(si,'g2',-0.1)){const k=ease((t-at(si,'s1'))/3);setCam(C,lerp3([4.2,2.5,3.6],[3.8,2.4,3.0],k),[1.2,1.6,-0.4],50)}
    else{const k=ease((t-at(si,'g2'))/2.2);setCam(C,lerp3([0,2.3,2.7],[0,2.15,1.9],k),[0,2.05,-1.0],50)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 1. 사연 — 다 같이 울어 버림 =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(3202);
  const scene=new THREE.Scene();addLights(scene,{hemi:0.9,dir:0.6});room(scene,0xcbb58a);lamp(scene,0,3.3,0);mapTable(scene,0);
  const G=eG(r);G.position.set(0,0,-1.25);scene.add(G);
  const R=eS(r);R.position.set(1.85,0,0.35);R.rotation.y=-1.35;scene.add(R);const rp=paper('#fffdf2',null,0.32,0.42);holdIn(R,rp,0,0,-0.65,0.12);
  const ss=[[-1.85,0.35,1.35],[-1.2,-2.2,0.4],[1.25,-2.2,-0.4],[-2.4,-1.0,1.0],[2.4,-1.0,-1.0]].map(([x,z,ry])=>{const p=eS(r);p.position.set(x,0,z);p.rotation.y=ry;scene.add(p);return p});
  const all=[G,R,...ss];
  const C=cam(50);
  const ch=chip('Letters written: 1,095 · Sent: 0',230);ch.style.fontSize='46px';vis(ch,false);
  const ch2=chip('Army searching Instagram…',230);vis(ch2,false);
  return t=>{
    setSky('#241e1a','#3a2e22');
    all.forEach((p,i)=>{standPose(p);setFace(p,false);const on=t>=E.tears+(i===0?0.5:i*0.25);updTears(p,t,on);p.userData.head.rotation.x=on?0.15:0});
    readPose(R,1);R.userData.head.rotation.x=0.25;mouth(R,si,['s2'],t);mouth(G,si,['g3'],t);
    vis(ch,t>=E.chip&&t<E.phones);if(t>=E.chip)popX(ch,t,E.chip);
    vis(ch2,t>=E.phones);if(t>=E.phones)popX(ch2,t,E.phones);
    // 장군: 눈물 닦기 → 훌쩍 → 폰
    if(t>=E.sniff-0.3&&t<E.sniff+0.5){const a=G.userData.arms[0];a.rotation.x=-2.5;a.rotation.z=0.35}
    all.forEach((p,i)=>{if(t>=E.phones+i*0.08)phoneUp(p,1,ease((t-E.phones-i*0.08)/0.25));else if(p.userData.phone)p.userData.phone.visible=false});
    if(t<at(si,'g3',-0.2)){const k=ease(t/5);setCam(C,lerp3([0,3.4,5.4],[0,3.0,4.6],k),[0,1.6,-0.8],50)}
    else if(t<E.phones-0.1){const k=ease((t-at(si,'g3'))/3);setCam(C,lerp3([0,2.35,2.4],[0,2.25,1.9],k),[0,2.1,-1.2],50)}
    else{const k=ease((t-E.phones)/1);setCam(C,lerp3([0,3.0,4.6],[0,3.3,5.2],k),[0,1.6,-0.8],50)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 2. 분할 무전 — 적장도 이미 보고 있었음 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(3303);
  const A=new THREE.Scene();addLights(A,{hemi:1.0,dir:0.7});room(A);lamp(A,0,3.3,0);mapTable(A,0.2);
  const G=eG(r);G.position.set(0,0,-0.7);A.add(G);const FR=fieldRadio();FR.position.set(0.85,0.9,0.05);FR.rotation.y=-0.35;A.add(FR);const hs=handset();holdIn(G,hs,1,0.02,-0.66,0.06);hs.rotation.set(0.25,0,0.1);const cA=cord(A);
  const as=[[-1.6,-0.4,0.6],[1.6,-0.4,-0.6]].map(([x,z,ry])=>{const p=eS(r);p.position.set(x,0,z);p.rotation.y=ry;A.add(p);return p});
  const B=new THREE.Scene();addLights(B,{hemi:1.0,dir:0.7});room(B,0xc9c0e0,0x6a6080);lamp(B,0,3.3,0);
  const F=eE(r);F.position.set(0,0,-0.4);B.add(F);const rd2=radioSet();F.userData.hip.add(rd2);rd2.position.set(0.36,0.12,0.12);const hs2=handset();holdIn(F,hs2,0,-0.02,-0.66,0.06);hs2.rotation.set(0.25,0,-0.1);const cB=cord(B);
  const fs=[[-1.35,-0.9,0.5],[1.35,-0.9,-0.5],[-2.2,-1.6,0.6],[2.2,-1.6,-0.6]].map(([x,z,ry])=>{const p=eF(r);p.position.set(x,0,z);p.rotation.y=ry;B.add(p);return p});
  const CA=cam(50,W/H),CB=cam(40,W/(H/2));
  const sp=div('split');vis(sp,false);const la=div('lbl','ALLIED WAR ROOM');la.style.top='880px';const lb=div('lbl','ENEMY WAR ROOM');lb.style.top='990px';vis(la,false);vis(lb,false);
  return t=>{
    setSky('#2a2420','#4a3a2a');
    const split=t>=E.split;
    [G,...as].forEach(p=>{standPose(p);setFace(p,true);updTears(p,t,false)});talkPose(G,1,1);mouth(G,si,['g4'],t);setCord(cA,hs,FR);
    if(split&&t>=E.reveal)setFace(G,false);
    [F,...fs].forEach((p,i)=>{standPose(p);setFace(p,false);updTears(p,t,true);phoneUp(p,1,1);p.userData.head.rotation.x=0.35});
    talkPose(F,0,1);if(t>=at(si,'e1',-0.1)){F.userData.head.rotation.x=0.05;mouth(F,si,['e1','e2'],t)}setCord(cB,hs2,rd2);
    if(t>=at(si,'e2',0.3)){F.userData.arms[1].rotation.x=-2.0;F.userData.phone.rotation.y=Math.PI*ease((t-at(si,'e2',0.3))/0.3)}
    vis(sp,split);vis(la,split);vis(lb,split);
    renderer.setScissorTest(true);
    if(!split){renderer.setViewport(0,0,W,H);renderer.setScissor(0,0,W,H);
      const k=ease(t/3.5);setCam(CA,lerp3([0,2.7,4.4],[0,2.4,3.4],k),[0,1.9,-0.7],50);caption(si,t);renderer.render(A,CA)}
    else{const k=pop((t-E.split)/0.35);
      // 위: 아군
      renderer.setViewport(0,H/2,W,H/2);renderer.setScissor(0,H/2,W,H/2);CA.aspect=W/(H/2);setCam(CA,[0,2.3,3.2],[0,2.0,-0.7],40);renderer.render(A,CA);
      // 아래: 적군 (밀려 들어옴)
      const off=(1-k)*(-H/2);renderer.setViewport(0,off,W,H/2);renderer.setScissor(0,0,W,H/2);
      const k2=ease((t-E.reveal)/1.2);setCam(CB,lerp3([0,2.5,3.6],[0,2.7,4.4],k2),[0,1.8,-0.6],40);renderer.render(B,CB);
      caption(si,t)}
    renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);
  };
};

// ===== 3. 공동 정찰 → 국경 악수 =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(3404);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xe8f2ff,30,90);addLights(scene);field(scene,r,{mz:0});
  const G=eG(r);G.position.set(0,0,4.0);G.rotation.y=Math.PI;scene.add(G);
  const F=eE(r);F.position.set(0,0,-4.0);scene.add(F);
  const army=[],foes=[];
  for(let row=0;row<3;row++)for(let i=0;i<8;i++){const p=eS(r);p.position.set(-5.6+i*1.6+(row%2)*0.5,0,6+row*1.5);p.rotation.y=Math.PI;scene.add(p);army.push(p)}
  for(let row=0;row<3;row++)for(let i=0;i<8;i++){const p=eF(r);p.position.set(-5.6+i*1.6+(row%2)*0.5,0,-6-row*1.5);scene.add(p);foes.push(p)}
  const fA=flag(scene,-8,8,0x7f9b5a,5),fF=flag(scene,8,-8,0x9a8fd0,5);
  const hearts=sprinkleHearts(scene,14,r,{x:0,z:0,w:3,dz:1,col:'#ff8fb3',size:0.006});
  const C=cam(50);
  const ins=div('insta',`<div class="hd"><b><i></i></b>#7’s ex</div><div class="ph">Finally feel<br>like I can breathe</div><div class="ft"><span>♥</span> 2,341 likes</div>`);vis(ins,false);
  const ch=chip('Reunion Alliance formed ♥',230);vis(ch,false);
  return t=>{
    setSky('#8fc8ff','#eaf5ff');waveFlag(fA,t);waveFlag(fF,t);
    const insOn=t<at(si,'g5',-0.15);vis(ins,insOn);if(insOn)popX(ins,t,0.1);
    const wk=clamp01((t-E.walk)/(E.shake-E.walk));
    [G,F].forEach(p=>{standPose(p);setFace(p,t>=E.shake);updTears(p,t,t<E.shake)});
    if(t>=E.walk&&t<E.shake){walkPose(G,t*7,0.45);walkPose(F,t*7+1,0.45)}
    G.position.z=4.0-3.55*ease(wk);F.position.z=-4.0+3.55*ease(wk);G.position.x=0.25;F.position.x=-0.25;
    if(t>=E.shake){const k=ease((t-E.shake)/0.2);for(const p of[G,F]){const a=p.userData.arms[1];a.rotation.x=-1.25*k;a.rotation.z=0.15*k;a.rotation.x+=Math.sin((t-E.shake)*14)*0.12*k}}
    mouth(G,si,['g5'],t);mouth(F,si,['e3'],t);
    army.forEach((p,i)=>{standPose(p);if(t>=E.shake){armUp(p,i%2,1);p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*7+i))*0.12}setFace(p,true);updTears(p,t,t<E.shake)});
    foes.forEach((p,i)=>{standPose(p);if(t>=E.shake){armUp(p,i%2,1);p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*7+i+1))*0.12}setFace(p,true);updTears(p,t,t<E.shake)});
    updHearts(hearts,t,E.shake,2.3,2.2);
    vis(ch,t>=E.chip);if(t>=E.chip)popX(ch,t,E.chip);
    if(t<at(si,'g5',-0.15))setCam(C,[6,3.5,9],[0,1.2,0],50);
    else if(t<E.walk)setCam(C,[0.9,2.3,1.4],[0.2,1.95,4.0],50);
    else if(t<E.shake+0.1){const k=ease((t-E.walk)/(E.shake-E.walk));setCam(C,lerp3([15,3.6,0.6],[9,2.9,0.6],k),[0,1.6,0],50)}
    else{const k=ease((t-E.shake)/3.5);setCam(C,lerp3([9,2.9,0.6],[9,6.5,8],k),[0,1.4,0],50)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 4. 답장 '응 잘 지내.' → 마침표 → 데프콘 투 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(3505);
  const scene=new THREE.Scene();addLights(scene,{hemi:1.1,dir:0.8});room(scene,0xe6cfa8);lamp(scene,0,3.3,0);mapTable(scene,0.3);
  const banT=canvasTex(1024,150,(x,w,h)=>{x.fillStyle='#ffe1c4';rr(x,0,0,w,h,30);x.fill();x.fillStyle='#c25a2d';x.font=`900 86px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.font=`900 62px ${FONT}`;x.fillText('REUNION ALLIANCE HQ ♥',w/2,h/2+6)});
  const ban=new THREE.Mesh(new THREE.PlaneGeometry(5.4,0.8),new THREE.MeshBasicMaterial({map:banT,transparent:true}));ban.position.set(0,3.9,-4.3);scene.add(ban);
  const G=eG(r);G.position.set(-0.7,0,-0.9);G.rotation.y=0.2;scene.add(G);
  const F=eE(r);F.position.set(0.7,0,-0.9);F.rotation.y=-0.2;scene.add(F);
  const Cm=eS(r);Cm.position.set(-1.9,0,0.4);Cm.rotation.y=1.1;scene.add(Cm);
  const ext=[[1.9,0.4,-1.1,1],[-2.3,-1.5,0.7,0],[2.3,-1.5,-0.7,1]].map(([x,z,ry,f])=>{const p=f?eF(r):eS(r);p.position.set(x,0,z);p.rotation.y=ry;scene.add(p);return p});
  const red=new THREE.PointLight(0xff2020,0,20,1.2);red.position.set(0,3,2);scene.add(red);
  const C=cam(50);
  const P=kphone('#7’s Ex','',{top:170});const rows=[kmsg(P,'','…how are you? (sent for #7)',{me:true,tm:'11:58 PM',un:''}),kmsg(P,'#7’s Ex','I’m fine.',{av:'#f6a5c0',ini:'',tm:'12:02 AM'})];
  vis(P.el,false);const mk=div('mark');vis(mk,false);
  const dc=div('defcon','DEFCON 2');vis(dc,false);const rf=div('redf');rf.style.opacity=0;
  return t=>{
    const alarm=t>=E.alarm;
    setSky(alarm?'#3a0a0a':'#2a2420',alarm?'#6a1a1a':'#4a3a2a');
    [G,F,Cm,...ext].forEach(p=>{standPose(p);setFace(p,!alarm);updTears(p,t,false)});
    phoneUp(Cm,1,alarm?0:1);mouth(Cm,si,['c2'],t);
    const phOn=t>=E.notif-0.4&&t<E.alarm;vis(P.el,phOn);
    if(phOn){P.el.style.transform=`scale(${0.85+0.15*pop((t-E.notif+0.4)/0.3)})`;showRow(rows[0],t,E.notif-0.4);showRow(rows[1],t,E.notif)}
    const dot=t>=E.dot&&t<E.alarm;vis(mk,dot);
    if(dot){const b=rows[1].querySelector('.b').getBoundingClientRect();mk.style.left=(b.right-118)+'px';mk.style.top=(b.top+b.height/2-75)+'px';mk.style.transform=`scale(${pop((t-E.dot)/0.3)})`;
      P.el.style.transform=`scale(${1+0.25*ease((t-E.dot)/0.6)})`;P.el.style.transformOrigin='70% 60%'}
    vis(dc,alarm);if(alarm){dc.style.transform=`translateX(-50%) scale(${pop((t-E.alarm)/0.3)})`;rf.style.opacity=(0.16+0.14*Math.sin((t-E.alarm)*9))}
    red.intensity=alarm?10+8*Math.sin((t-E.alarm)*9):0;
    if(alarm){armUp(G,1,1);armUp(F,0,1);mouth(G,si,['g7'],t);mouth(F,si,['e4'],t);[Cm,...ext].forEach((p,i)=>{salute(p,ease((t-E.alarm-0.2-i*0.06)/0.2))})}
    else{mouth(G,si,['g6'],t);if(t>=E.dot){G.userData.head.rotation.x=0.1}}
    if(!alarm){const k=ease(t/4);setCam(C,lerp3([0,2.9,4.6],[0,2.6,3.8],k),[0,1.7,-0.6],50)}
    else{const k=ease((t-E.alarm)/0.5);const sh=Math.sin(t*70)*0.04*(1-clamp01((t-E.alarm)/0.6));setCam(C,lerp3([sh,2.4,3.0],[sh,2.2,2.5],k),[0,2.1,-0.9],50)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 5. 편지 공수 작전 =====
S[5]=()=>{
  const si=5,E=EV(si),r=rng(3606);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffd7c0,40,140);addLights(scene,{sun:0xffe0c0});
  ground(scene,0x9cb97a,400);
  const rw=new THREE.Mesh(new THREE.PlaneGeometry(6,120),lamb(0x55585f));rw.rotation.x=-Math.PI/2;rw.position.set(0,0.01,-30);scene.add(rw);
  for(let z=20;z>-90;z-=6){const l=new THREE.Mesh(new THREE.PlaneGeometry(0.25,2.6),basic(0xf2f2f2));l.rotation.x=-Math.PI/2;l.position.set(0,0.02,z);scene.add(l)}
  for(let i=0;i<10;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(14+r()*6,8+r()*6,6),lamb(pick(r,[0x86a874,0x7d9f6c,0x93b07e])));h.position.set((i-4.5)*18,0,-110-r()*20);scene.add(h)}
  const jets=[];const COL=[0x7f9b5a,0x9a8fd0,0x7f9b5a,0x9a8fd0,0x7f9b5a];
  COL.forEach((c,i)=>{const j=jet(c);j.rotation.y=Math.PI/2;scene.add(j);const tr=trail(scene,i%2?'rgba(230,220,255,1)':'rgba(255,255,255,1)',36);jets.push({j,tr,dx:(i-2)*3.2,dz:Math.abs(i-2)*3,dl:Math.abs(i-2)*0.25})});
  const C=cam(55);
  const ch=chip('1,095 letters · 3 years',230);vis(ch,false);
  const pts=[];
  return t=>{
    setSky('#ffb88a','#ffe9d0');
    jets.forEach(q=>{const lt=Math.max(0,t-E.go-q.dl);const z=10-lt*lt*3.2-lt*6;const y=1.2+Math.max(0,lt-1.0)**1.6*2.2;
      q.j.position.set(q.dx,y,z+q.dz);q.j.rotation.z=0;q.j.rotation.x=0;q.j.children[0].parent.rotation.set(0,Math.PI/2,Math.min(0.35,Math.max(0,lt-1.0)*0.25));
      const P=[];for(let k=0;k<36;k++){const lt2=lt-k*0.06;if(lt2<0.9)break;const z2=10-lt2*lt2*3.2-lt2*6,y2=1.2+Math.max(0,lt2-1.0)**1.6*2.2;P.push(new THREE.Vector3(q.dx,y2,z2+q.dz+2.4))}
      setTrail(q.tr,P.reverse(),0.75)});
    vis(ch,t>=E.chip);if(t>=E.chip)popX(ch,t,E.chip);
    const k=ease(t/3.8);setCam(C,lerp3([13,3,24],[6,7,4],k),lerp3([0,1.5,4],[0,8,-14],k),55);
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 6. 집 앞 — 하늘에서 편지가 쏟아짐 → 재회 =====
S[6]=()=>{
  const si=6,E=EV(si),r=rng(3707);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x6a5a8a,25,80);addLights(scene,{hemi:1.0,dir:0.8,sun:0xffd0b0});
  ground(scene,0x8aa070,200);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(60,4),lamb(0x6a6d74));road.rotation.x=-Math.PI/2;road.position.set(0,0.01,3);scene.add(road);
  const H=makeHouse(r,{w:3.2,h:2.6,wall:0xf3e3c8,roof:0xc2667a});H.position.set(0,0,-2.6);scene.add(H);
  const door=new THREE.Mesh(new THREE.PlaneGeometry(0.75,1.4),basic(0x8a5a3a));door.position.set(0,0.7,-1.49);scene.add(door);
  for(const x of[-6,-3.8,3.8,6]){const hh=makeHouse(r,{w:2.4,h:2.0});hh.position.set(x*1.3,0,-4.5);scene.add(hh)}
  const hedge=[];for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.0,0.8),lamb(0x5f8f55));h.position.set(s*3.4,0.5,1.0);scene.add(h);hedge.push(h)}
  tree(scene,-5.5,-0.5,1.2,0x76a866);tree(scene,5.5,-0.5,1.2,0x76a866);
  const GF=gfP(r);GF.position.set(0,0,-1.1);scene.add(GF);
  const S7=eF(r);S7.position.set(-4.2,0,2.0);S7.rotation.y=1.3;scene.add(S7);
  const pushers=[eS(r),eF(r)];pushers.forEach((p,i)=>{p.position.set(-5.0-i*0.6,0,2.3+i*0.5);p.rotation.y=1.3;scene.add(p)});
  const hid=[];for(const s of[-1,1])for(let i=0;i<4;i++){const p=(i%2?eF:eS)(r);p.position.set(s*(2.6+i*0.55),0,1.7);p.rotation.y=-s*0.4;scene.add(p);hid.push({p,s,i})}
  const held=envelope(1.4);GF.userData.arms[1].add(held);held.position.set(-0.15,-0.68,0.12);held.rotation.x=-0.6;held.visible=false;
  const L=[];for(let i=0;i<110;i++){const e=envelope(1.0);scene.add(e);L.push({e,x:(r()-0.5)*12,z:-1.5+r()*6,y0:9+r()*8,v:1.6+r()*1.2,ph:r()*6,rz:r()*6})}
  const sky=textSprite('♥',300,'#ffffff',0.014);sky.position.set(0,6.4,-7);scene.add(sky);scaleBubble(sky,0);sky.material.opacity=0.85;
  const hearts=sprinkleHearts(scene,10,r,{x:-0.3,z:-0.4,w:1.2,dz:0.4,col:'#ff7aa0',size:0.006});
  const C=cam(50);
  const ch=chip('PM 7:30 · Outside her house',230);ch.style.fontSize='48px';vis(ch,true);
  return t=>{
    setSky('#7a6aa8','#ffc6a8');
    popX(ch,t,0.1);vis(ch,t<E.push+1.5);
    L.forEach(q=>{const lt=t-E.rain;const y=q.y0-lt*q.v;q.e.visible=lt>0;q.e.position.set(q.x+Math.sin(t*2+q.ph)*0.3,Math.max(0.03,y),q.z);
      if(y>0.03){q.e.rotation.set(Math.sin(t*3+q.ph)*0.8,t+q.ph,Math.cos(t*2.5+q.rz)*0.6)}else q.e.rotation.set(-Math.PI/2,0,q.rz)});
    // 7번: 떠밀려 나옴
    const pk=clamp01((t-E.push)/0.9);standPose(S7);setFace(S7,false);updTears(S7,t,t>=at(si,'f1'));
    S7.position.x=-4.2+3.6*ease(pk);S7.position.z=2.0-0.9*ease(pk);if(pk>0&&pk<1)walkPose(S7,t*6,0.4);
    S7.rotation.y=pk<1?1.3:Math.PI*0.95;
    pushers.forEach((p,i)=>{standPose(p);setFace(p,true);p.position.x=-5.0-i*0.6+1.4*ease(clamp01((t-E.push)/0.6));const a=p.userData.arms;if(t>=E.push&&t<E.push+0.9){a[0].rotation.x=-1.4;a[1].rotation.x=-1.4}});
    if(t>=at(si,'f1',-0.2)&&t<E.hug){S7.rotation.y=Math.PI;S7.userData.head.rotation.x=0.25}
    mouth(S7,si,['f1'],t);
    // 여자친구: 편지 줍고 읽음 → 눈물 → 안김
    standPose(GF);setFace(GF,t>=E.hug);updTears(GF,t,t>=at(si,'w1',-0.3)&&t<E.hug+2);
    const rk=clamp01((t-E.read)/0.5);held.visible=t>=E.read&&t<E.hug;
    if(t>=E.read-0.5&&t<E.read){GF.userData.hip.position.y=0.8-0.35*Math.sin(clamp01((t-E.read+0.5)/0.5)*Math.PI);GF.userData.arms[1].rotation.x=-0.6}
    if(t>=E.read&&t<E.hug)readPose(GF,ease(rk));
    mouth(GF,si,['w1'],t);
    let hk=0;if(t>=E.hug){hk=ease((t-E.hug)/0.45);GF.position.z=-1.1+1.85*hk;GF.position.x=-0.25*hk;hugPose(GF,hk);hugPose(S7,hk);setFace(S7,true);GF.rotation.y=0;S7.rotation.y=Math.PI;S7.userData.head.rotation.x=0;if(hk<1)walkPose(GF,t*8,0.5)}
    updHearts(hearts,t,E.hug+0.3,2.5,1.6);
    scaleBubble(sky,t>=E.hug+0.4?pop((t-E.hug-0.4)/0.6)*(1+Math.sin(t*2)*0.03):0);
    hid.forEach(q=>{standPose(q.p);setFace(q.p,true);updTears(q.p,t,t>=E.read);q.p.userData.hip.position.y=t>=E.cry?0.8+Math.abs(Math.sin(t*8+q.i))*0.2:0.5;if(t>=E.cry)armUp(q.p,q.i%2,1)});
    if(t<at(si,'f1',-0.3)){const k=ease(t/3);setCam(C,lerp3([0,6.5,13],[0,3.4,9],k),lerp3([0,4,-3],[-0.5,1.5,0],k),50)}
    else if(t<E.read)setCam(C,[3.0,2.0,4.4],[-0.3,1.5,-0.1],50);
    else if(t<E.hug)setCam(C,[0.9,2.0,1.6],[0,1.85,-1.1],50);
    else{const k=ease((t-E.hug)/2.5);setCam(C,lerp3([1.2,2.2,4.6],[0,3.6,10.5],k),lerp3([0,1.6,0.4],[0,3.2,-2],k),50)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 7. 3년 뒤 → 60번 =====
S[7]=()=>{
  const si=7,E=EV(si),r=rng(3808);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xfff0f5,30,90);addLights(scene);ground(scene,0xa8d08a,300);fence(scene,0,60);
  const bT=canvasTex(1024,150,(x,w,h)=>{x.fillStyle='#ffd8e6';rr(x,0,0,w,h,30);x.fill();x.fillStyle='#c2367a';x.font=`900 84px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.font=`900 76px ${FONT}`;x.fillText('REUNION PARK ♥',w/2,h/2+6)});
  for(const x of[-4.5,4.5]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,4.4,8),lamb(0xffffff));p.position.set(x,2.2,-0.5);scene.add(p)}
  const ban=new THREE.Mesh(new THREE.PlaneGeometry(8.6,1.26),new THREE.MeshBasicMaterial({map:bT,transparent:true,side:THREE.DoubleSide}));ban.position.set(0,3.8,-0.45);scene.add(ban);
  const couples=[];for(let i=0;i<14;i++){const a=(i%2?eS:eF)(r),b=tourist(r);const x=(r()-0.5)*16,z=-4+r()*9;a.position.set(x-0.32,0,z);b.position.set(x+0.32,0,z);a.rotation.y=b.rotation.y=(r()-0.5)*0.8;scene.add(a);scene.add(b);couples.push({a,b,ph:r()*3})}
  const hearts=sprinkleHearts(scene,24,r,{x:0,z:0,w:16,dz:9,col:'#ff8fb3',size:0.006});
  const G=eG(r);G.position.set(0.5,0,6.2);G.rotation.y=Math.PI*0.9;scene.add(G);
  const R=eS(r);scene.add(R);const spk=textSprite('✦ ✦',110,'#ffe15a',0.004);spk.position.y=2.75;G.add(spk);scaleBubble(spk,0);
  const C=cam(50);
  const sbx=div('statbox','<div><small>War</small><b style="color:#555">Year 3</b></div><div><small>Casualties</small><b>0</b></div>');sbx.style.top='230px';vis(sbx,false);
  const ch=chip('4,821 couples reunited ♥',470);ch.style.fontSize='56px';vis(ch,false);
  const e1=div('end1 out','Which type is next?'),e2=div('end2 out','Tell us in the comments');vis(e1,false);vis(e2,false);const dim=div('dim');vis(dim,false);ui.appendChild(e1);ui.appendChild(e2);
  return t=>{
    setSky('#9fd4ff','#fff0f5');
    couples.forEach((q,i)=>{standPose(q.a);standPose(q.b);setFace(q.a,true);updTears(q.a,t,false);const a=q.a.userData.arms[0],b=q.b.userData.arms[1];a.rotation.z=-0.35;b.rotation.z=0.35;q.a.userData.hip.position.y=q.b.userData.hip.position.y=0.8+Math.abs(Math.sin(t*2.4+q.ph))*0.04});
    updHearts(hearts,t,0,1.5,3);
    vis(sbx,t>=E.stat&&t<E.run);if(t>=E.stat)popX(sbx,t,E.stat);
    vis(ch,t>=E.stat+1.6&&t<E.run);if(t>=E.stat+1.6)popX(ch,t,E.stat+1.6);
    // 병사 달려옴 → 장군 즉시 돌아봄
    const rk=clamp01((t-E.run)/0.9);R.position.set(5.5-3.3*ease(rk),0,9.5-1.9*ease(rk));R.rotation.y=-2.26;standPose(R);setFace(R,true);updTears(R,t,false);if(rk>0&&rk<1)runPose(R,t*12);
    if(rk>=1){handUp(R,0.6+0.2*Math.sin(t*10),1)}mouth(R,si,['s3'],t);
    standPose(G);setFace(G,true);updTears(G,t,false);
    if(t>=E.turn){const k=ease((t-E.turn)/0.18);G.rotation.y=Math.PI*0.9*(1-k)+0.88*k;G.userData.hip.rotation.x=0.2*k;scaleBubble(spk,pop((t-E.turn-0.1)/0.25))}else scaleBubble(spk,0);
    mouth(G,si,['g8'],t);
    const endOn=t>=E.end;vis(dim,endOn);vis(e1,endOn);vis(e2,endOn);if(endOn){dim.style.opacity=clamp01((t-E.end)/0.3)*0.7;popEl(e1,t,E.end+0.1);popEl(e2,t,E.end+0.3)}
    if(t<E.run-0.1){const k=ease(t/(E.run-0.1));setCam(C,lerp3([0,9,20],[0,6,15],k),[0,1.2,0],50)}
    else{const k=ease((t-E.run)/1.5);setCam(C,lerp3([1.0,2.6,14.2],[1.0,2.4,13.0],k),[1.35,1.8,6.9],50)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 8. 커버 =====
S[8]=()=>{
  const r=rng(3909);
  const scene=new THREE.Scene();addLights(scene,{hemi:1.1,dir:0.9});room(scene);lamp(scene,0,3.3,0);mapTable(scene,0);
  const G=eG(r);G.position.set(0,0,-1.0);scene.add(G);
  const ss=[[-1.5,-0.4,0.6],[1.5,-0.4,-0.6],[-2.3,-1.6,0.6],[2.3,-1.6,-0.6]].map(([x,z,ry])=>{const p=eS(r);p.position.set(x,0,z);p.rotation.y=ry;scene.add(p);return p});
  const L=[];for(let i=0;i<40;i++){const e=envelope(1.1);const ex=(r()-0.5)*6,ez=-1.5+r()*3;if(Math.abs(ex)<1.1&&ez>-1.3)continue;e.position.set(ex,0.6+r()*3.5,ez);e.rotation.set(r()*2,r()*6,r()*2);scene.add(e)}
  const C=cam(50);
  ui.classList.add('cover');
  const [tag,t1,t2,t3]=titleUI();
  return t=>{setSky('#2a2420','#4a3a2a');
    [G,...ss].forEach((p,i)=>{standPose(p);setFace(p,false);updTears(p,0.3+i*0.2,true)});
    readPose(G,1);G.userData.head.rotation.x=0.05;mouth(G,0,[],0);
    setCam(C,[0,2.3,2.9],[0,2.45,-0.8],50);renderer.render(scene,C)};
};


// ===== 9·10. 커버 v2 (볼만하게) =====
{const st=document.createElement('style');st.textContent=`
.cv .tag{top:120px;font-size:56px}.cv .title1{top:200px!important;font-size:124px}.cv .title2{top:318px!important;font-size:210px;letter-spacing:-6px}.cv .title3{top:600px!important;font-size:118px}
.stk{position:absolute;left:50%;white-space:nowrap;font-weight:900;border-radius:28px;box-shadow:0 14px 34px rgba(0,0,0,.35)}
.stk1{top:1420px;transform:translateX(-50%) rotate(-5deg);background:#fff;color:#222;font-size:64px;padding:18px 44px;border:8px solid #e23b3b}
.stk1 b{color:#e23b3b}
.stk2{top:1585px;transform:translateX(-50%) rotate(3deg);background:#ffe14d;color:#3a2a00;font-size:62px;padding:14px 38px}
.dm{position:absolute;left:50%;top:1400px;transform:translateX(-50%) rotate(-3deg);background:#fff;border-radius:40px;padding:26px 44px;box-shadow:0 18px 40px rgba(0,0,0,.4);font-size:84px;font-weight:900;color:#222;white-space:nowrap}
.dm small{display:block;font-size:38px;color:#888;font-weight:800;margin-bottom:6px}
.dm span{position:relative;display:inline-block}.dm span:after{content:'';position:absolute;left:-16px;top:28px;width:56px;height:56px;border:9px solid #e23b3b;border-radius:50%}
.vign{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,rgba(0,0,0,0) 45%,rgba(0,0,0,.45) 100%)}
`;document.head.appendChild(st)}
function coverBase(seed,o){const r=rng(seed);
  const scene=new THREE.Scene();addLights(scene,{hemi:1.15,dir:1.0});
  const G=eG(r);G.position.set(o.gx,0,0);G.rotation.y=o.gry||0;scene.add(G);
  const F=eE(r);F.position.set(o.fx,0,-0.3);F.rotation.y=o.fry||0;scene.add(F);
  const ss=[[-2.3,-1.6,0.5,0],[2.3,-1.6,-0.5,1],[-1.2,-2.6,0.3,1],[1.2,-2.6,-0.3,0]].map(([x,z,ry,f])=>{const p=f?eF(r):eS(r);p.position.set(x,0,z);p.rotation.y=ry;scene.add(p);return p});
  for(let i=0;i<70;i++){const ex=(r()-0.5)*7,ez=-3+r()*4.2;if(Math.abs(ex)<1.6&&ez>-0.8)continue;const e=envelope(1.2+r()*0.6);e.position.set(ex,0.3+r()*4.2,ez);e.rotation.set(r()*2-1,r()*6,r()*2-1);scene.add(e)}
  const hs=[];for(let i=0;i<16;i++){const h=textSprite('♥',90,i%3?'#ff7aa0':'#ffb3c8',0.003+r()*0.002);h.position.set((r()-0.5)*5,1.2+r()*3.2,-2.5+r()*1.2);scene.add(h)}
  return {scene,G,F,ss}}
S[9]=()=>{const {scene,G,F,ss}=coverBase(4001,{gx:-0.55,fx:0.75,gry:0.25,fry:-0.3});
  const C=cam(46);ui.classList.add('cover','cv');const [tag,t1,t2,t3]=titleUI();
  div('vign');div('stk stk1','Weakness: <b>got dumped</b> 💔');div('stk stk2','→ Both generals sobbing');
  return t=>{setSky('#ff9a6b','#ffd9b8');
    [G,F,...ss].forEach((p,i)=>{standPose(p);setFace(p,false);updTears(p,0.15+i*0.23,true)});
    readPose(G,1);G.userData.head.rotation.x=0.05;const hv=G.userData.held||(G.userData.held=(()=>{const e=envelope(1.6);G.userData.arms[1].add(e);e.position.set(-0.15,-0.68,0.12);e.rotation.x=-0.6;return e})());readPose(F,0.6);F.userData.head.rotation.x=0.1;mouth(G,0,[],0);
    const u=G.userData;if(!u.mo2){const m=new THREE.Mesh(new THREE.SphereGeometry(0.06,20,12),basic(0x6a1f2a));m.position.set(0,0.15,0.236);m.scale.set(1.3,0.7,0.35);u.head.add(m);u.mo2=m;u.smile.visible=false;u.flat.visible=false}
    setCam(C,[0.05,2.6,4.6],[0.05,2.05,-0.6],46);renderer.render(scene,C)}};
S[10]=()=>{const {scene,G,F,ss}=coverBase(4002,{gx:-0.65,fx:0.65,gry:0.2,fry:-0.2});
  const red=new THREE.PointLight(0xff3030,14,20,1.2);red.position.set(0,3,2.5);scene.add(red);
  const C=cam(46);ui.classList.add('cover','cv');const [tag,t1,t2,t3]=titleUI();
  div('vign');const d=div('dm','<small>Her reply</small>I’m fine<span>.</span>');div('stk stk2','→ DEFCON 2!!').style.top='1640px';
  return t=>{setSky('#5a1020','#d0485a');
    [G,F,...ss].forEach((p,i)=>{standPose(p);setFace(p,false);updTears(p,0.15+i*0.23,true)});
    armUp(G,1,1);armUp(F,0,1);ss.forEach(p=>salute(p,1));
    for(const p of[G,F]){const u=p.userData;if(!u.mo2){const m=new THREE.Mesh(new THREE.SphereGeometry(0.06,20,12),basic(0x6a1f2a));m.position.set(0,0.15,0.236);m.scale.set(1.2,1.1,0.35);u.head.add(m);u.mo2=m;u.smile.visible=false;u.flat.visible=false}}
    setCam(C,[0,2.6,4.8],[0,2.1,-0.6],46);renderer.render(scene,C)}};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover','cv');bgEl.style.background='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
