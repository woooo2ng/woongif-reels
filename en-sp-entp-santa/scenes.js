// ===== ENTP 산타편 전용 소품 =====
const RED=0xff2a3a;
function beam(a,b,o={}){
  const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);const d=B.clone().sub(A);const len=d.length();const g=new THREE.Group();
  const core=new THREE.Mesh(new THREE.CylinderGeometry(o.r||0.012,o.r||0.012,len,6),basic(o.col??RED));
  const glow=new THREE.Mesh(new THREE.CylinderGeometry((o.r||0.012)*4.5,(o.r||0.012)*4.5,len,8),new THREE.MeshBasicMaterial({color:o.col??RED,transparent:true,opacity:0.22,blending:THREE.AdditiveBlending,depthWrite:false}));
  g.add(core,glow);g.position.copy(A).add(B).multiplyScalar(0.5);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());g.userData={A,B};return g;
}
function emitter(p){const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,Math.max(0.05,p[1]),6),lamb(0x3a3a44));st.position.y=Math.max(0.05,p[1])/2-p[1];g.add(st);
  const bx=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.12,0.16),lamb(0x2b2b33));g.add(bx);const dot=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),basic(RED));dot.position.z=0.08;g.add(dot);
  const gl=glowSprite('rgba(255,60,70,1)',0.35);g.add(gl);g.position.set(...p);return g}
const WEB=[
 [[-4.3,0.35,-1.0],[1.8,0.35,-1.3]],
 [[-4.3,0.8,-0.6],[1.8,1.1,-2.4]],
 [[-4.3,1.35,-2.2],[1.8,0.6,-0.3]],
 [[-4.3,1.9,-1.4],[1.8,1.6,-1.0]],
 [[-4.3,1.1,0.2],[1.8,1.9,-2.0]],
 [[-4.3,0.55,-2.0],[1.8,0.45,0.3]],
 [[-4.3,1.6,0.1],[1.8,1.25,-2.6]],
 [[-4.3,0.2,-2.5],[1.8,0.9,0.4]],
];
function laserWeb(scene,list=WEB,o={}){const bs=list.map(([a,b])=>{const m=beam(a,b,o);scene.add(m);return m});
  bs.em=[];list.forEach(([a,b])=>{const e1=emitter(a),e2=emitter(b);scene.add(e1);scene.add(e2);bs.em.push(e1,e2)});return bs}
function flourBoard(){const m=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.05,1.3),new THREE.MeshLambertMaterial({map:canvasTex(380,260,(x,w,h)=>{x.fillStyle='#fbfaf6';x.fillRect(0,0,w,h);x.fillStyle='rgba(200,190,170,0.35)';for(let i=0;i<140;i++){x.beginPath();x.arc((i*53)%w,(i*97)%h,3+(i%4),0,7);x.fill()}
  x.strokeStyle='#d8343c';x.lineWidth=6;x.strokeRect(6,6,w-12,h-12);x.fillStyle='#c93a3a';x.font='900 30px "Inter"';x.textAlign='center';x.fillText('Leaves footprints',w/2,h-24)})}));m.position.y=0.025;return m}
function duck(s=1){const g=new THREE.Group();const y=smooth(0xffd23a);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.16,24,18),y);b.scale.set(1.15,0.8,1);b.position.y=0.12;g.add(b);
  const tl=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.12,12),y);tl.rotation.x=-1.0;tl.position.set(0,0.2,-0.16);g.add(tl);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.1,24,18),y);h.position.set(0,0.3,0.08);g.add(h);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.05,16,12),smooth(0xff8a1a));bk.scale.set(1.2,0.5,1.4);bk.position.set(0,0.28,0.18);g.add(bk);
  for(const s2 of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.018,8,6),basic(0x1a1a1a));e.position.set(s2*0.045,0.33,0.165);g.add(e)}
  g.scale.setScalar(s);return g}
function carrot(){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.32,12),lamb(0xff8a2a));c.rotation.z=Math.PI/2;g.add(c);
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.ConeGeometry(0.02,0.12,6),lamb(0x4caf50));l.position.set(-0.19,0.0,0);l.rotation.z=Math.PI/2+(i-1)*0.5;g.add(l)}return g}
function ornament(){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.SphereGeometry(0.1,24,18),new THREE.MeshLambertMaterial({color:0xdfe6f2,emissive:0x555c66}));g.add(s);
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.04,8),lamb(GOLD));cap.position.y=0.11;g.add(cap);const gl=glowSprite('rgba(255,255,255,1)',0.4);g.add(gl);return g}
function sensorTable(o={}){const g=new THREE.Group();const top=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.06,20),lamb(0xf2ebe0));top.position.y=0.7;g.add(top);
  const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.08,0.7,8),lamb(0x8a6a4a));leg.position.y=0.35;g.add(leg);
  const pad=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.05,0.42),lamb(0x3a3a44));pad.position.y=0.755;g.add(pad);
  const led=new THREE.Mesh(new THREE.SphereGeometry(0.025,8,6),basic(0x5fd38a));led.position.set(0.17,0.79,0.2);g.add(led);
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.16,0.04,20),lamb(0xffffff));pl.position.y=0.8;g.add(pl);
  const lab=textPlane('WEIGHT SENSOR ON',0.5,0.13,{bg:'#2b2b33',fg:'#ff5a5f',r:8});lab.position.set(0,0.68,0.43);if(o.label!==false)g.add(lab);
  g.userData={led,pl};return g}
function trapTable(){const g=new THREE.Group();const top=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.06,20),lamb(0xf2ebe0));top.position.y=0.7;g.add(top);
  const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.08,0.7,8),lamb(0x8a6a4a));leg.position.y=0.35;g.add(leg);
  const tr=new THREE.Group();tr.position.y=0.73;tr.rotation.y=Math.PI;g.add(tr);
  const base=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.04,0.3),lamb(0xd9a865));base.position.y=0.02;tr.add(base);
  const lab=textPlane('TRAP',0.2,0.08,{bg:'#d9a865',fg:'#7a4a1a',r:4,tr:true});lab.rotation.x=-Math.PI/2;lab.position.set(0.17,0.042,0.06);tr.add(lab);
  const bait=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.015,0.1),lamb(0xf2c84a));bait.position.set(-0.13,0.048,0);tr.add(bait);
  const spr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.012,8,16),lamb(0x9aa3ad));spr.rotation.y=Math.PI/2;spr.position.set(0,0.06,0);tr.add(spr);
  const ham=new THREE.Group();ham.position.set(0,0.045,0);tr.add(ham);const wm=lamb(0xb8c0c8);
  [[-0.125,0,0.11,0.25,0.016,0.016],[-0.125,0,-0.11,0.25,0.016,0.016],[-0.245,0,0,0.016,0.016,0.236]].forEach(([x,y,z,w,h,d])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wm);m.position.set(x,y,z);ham.add(m)});
  ham.rotation.z=-Math.PI;
  const ck=cookie();ck.position.set(-0.13,0.07,0);tr.add(ck);
  g.userData={tr,ham,ck,bait};return g}
function marbles(w=2.6,d=1.6,n=260){const g=new THREE.Group();const geo=new THREE.SphereGeometry(0.04,10,8);const cols=[0x6fb7ff,0xff7a9a,0xffd23a,0x7ad88a,0xb48cff,0xffffff];
  cols.forEach((c,ci)=>{const im=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:0.15}),Math.ceil(n/cols.length));const m=new THREE.Matrix4();const rr=rng(77+ci);
    for(let i=0;i<im.count;i++){m.makeTranslation((rr()-0.5)*w,0.04,(rr()-0.5)*d);im.setMatrixAt(i,m)}g.add(im)});
  const lab=textPlane('MARBLES!',0.9,0.24,{bg:'#ffffff',fg:'#c93a3a',r:10,tr:true});lab.rotation.x=-Math.PI/2;lab.position.set(0,0.09,d/2+0.25);g.add(lab);return g}
function cctv(){const g=new THREE.Group();const mt=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.3,0.08),lamb(0xdddddd));mt.position.y=0.15;g.add(mt);
  const head=new THREE.Group();g.add(head);const bd=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.22,0.5),lamb(0xf2f2f2));bd.position.z=0.12;head.add(bd);
  const ln=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,0.06,16),lamb(0x22252c));ln.rotation.x=Math.PI/2;ln.position.z=0.4;head.add(ln);
  const led=new THREE.Mesh(new THREE.SphereGeometry(0.03,8,6),basic(0xff2030));led.position.set(0.08,0.08,0.38);head.add(led);const lg=glowSprite('rgba(255,40,50,1)',0.3);lg.position.copy(led.position);head.add(lg);
  const cone=new THREE.Mesh(new THREE.ConeGeometry(1.3,4.2,24,1,true),new THREE.MeshBasicMaterial({color:0xff3040,transparent:true,opacity:0.13,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));
  cone.rotation.x=-Math.PI/2;cone.position.z=0.4+2.1;head.add(cone);
  g.userData={head,cone,led:[led,lg]};return g}
function ornaHang(p){const cols=[0xff5a6a,0x5fb0ff,0xffd23a,0x7ad88a,0xc89cff];const u=p.userData;const list=[];
  [[u.arms[0],0,-0.45,0.1],[u.arms[1],0,-0.45,0.1],[u.arms[0],0,-0.2,0.1],[u.arms[1],0,-0.2,0.1],[u.hip,-0.15,0.35,0.2],[u.hip,0.18,0.2,0.2],[u.hip,0.0,0.05,0.2]].forEach(([par,x,y,z],i)=>{
    const o=new THREE.Mesh(new THREE.SphereGeometry(0.06,14,10),smooth(cols[i%cols.length]));o.position.set(x,y,z);par.add(o);list.push(o)});
  const st=new THREE.Mesh(new THREE.OctahedronGeometry(0.12,0),new THREE.MeshLambertMaterial({color:0xffd23a,emissive:0x806000}));st.position.set(0,0.78,0);u.head.add(st);list.push(st);return list}
function boardTex(lines,o={}){return canvasTex(o.w||640,o.h||420,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.strokeStyle='#b8c0cc';x.lineWidth=12;x.strokeRect(0,0,w,h);
  let y=o.y0||62;lines.forEach(L=>{x.fillStyle=L.c||'#2b4a9a';x.font=`900 ${L.fs||40}px "Inter"`;x.textAlign=L.al||'left';x.fillText(L.t,L.al==='center'?w/2:(L.x||32),y);y+=L.dy||56})})}
function whiteboard(lines,w=2.1,h=1.4,o={}){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:boardTex(lines,o)}));g.add(m);
  if(o.easel){for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,h+0.9,0.06),lamb(0x8a6a4a));l.position.set(sx*(w/2-0.15),-0.35,-0.06);l.rotation.x=-0.08;g.add(l)}}
  g.userData.m=m;return g}
const DEBATE=[{t:'8B homes ÷ 1 night',fs:26},{t:'0.0000x sec / home',fs:24},{t:'Mach 3,000',fs:32,c:'#c93a3a'},{t:'38%: no chimney',fs:26},{t:'400,000 tons',fs:30},{t:'Time zones? ✖',fs:30,c:'#c93a3a'}];
function telescope(){const g=new THREE.Group();const tb=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.09,0.75,16),smooth(0x9a6a3a));tb.rotation.x=Math.PI/2;g.add(tb);
  const r1=new THREE.Mesh(new THREE.TorusGeometry(0.09,0.015,8,16),smooth(GOLD));r1.position.z=0.37;g.add(r1);const r2=r1.clone();r2.position.z=-0.2;g.add(r2);return g}
function kidPhone(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.26,0.025),lamb(0x1d1d22));g.add(b);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.11,0.21),basic(0x9cc3ec));sc.position.z=-0.014;sc.rotation.y=Math.PI;g.add(sc);
  const rec=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),basic(0xff2030));rec.position.set(0,0.17,0);g.add(rec);const rg=glowSprite('rgba(255,40,50,1)',0.22);rg.position.copy(rec.position);g.add(rg);g.userData.rec=[rec,rg];return g}
function crouch(p,k=1){const u=p.userData;u.hip.position.y=0.8-0.32*k;u.legs.forEach(l=>l.rotation.x=-1.0*k);u.hip.rotation.x=0.25*k}
function kidsCrew(){const main=makeKid();main.scale.setScalar(0.8);mood(main,'smile');const k2=makeKid2({shirt:0xf7b3c8});const k3=makeKid2({shirt:0xa8dcb4,pig:false,hair:0x2a2220,dot:0x5fa86a,s:0.78});k2.scale.setScalar(0.76);return [main,k2,k3]}
function grin(p){mood(p,'smile');eyesK(p,0.55)}

// ===== S0 타이틀: 어두운 레이저 거실 → 소파 뒤 매복 아이들 속삭임 → 화이트보드 =====
S[0]=()=>{
  sky('#141a38','#24305e','#3a4a80');
  const scene=roomScene();const r=rng(5001);const Ls=sceneLights(scene);
  const R=livingRoom(scene,{wall:0xe6dcf0});R.tv.visible=false;R.tvg.visible=false;R.fireOff=true;
  R.sofa.position.set(2.4,0,0.6);R.sofa.rotation.y=-Math.PI/2;R.sofa.scale.set(1,0.72,1);
  const web=laserWeb(scene);
  const mb=marbles();mb.position.set(-1.4,0,-0.6);scene.add(mb);
  const cam0=cctv();cam0.position.set(0.45,3.2,-2.75);scene.add(cam0);cam0.userData.head.lookAt(-1.0,0.8,1.0);cam0.userData.cone.visible=false;
  const wb=whiteboard([{t:'Santa Test v3',fs:46,c:'#4b2a9a'},{t:'8B homes ÷ 1 night = ?',fs:40},{t:'12 traps set up ✔',fs:38,c:'#2f8a4f'},{t:'Conclusion (TBD): impossible',fs:34,c:'#c93a3a'}],2.3,1.5);wb.position.set(0.45,2.3,-2.98);scene.add(wb);
  const kids=kidsCrew();const KP=[[3.35,0.15],[3.35,0.85],[3.35,1.4]];
  const kb=kids.map((p,i)=>{scene.add(p);p.position.set(KP[i][0],0,KP[i][1]);p.rotation.y=-Math.PI/2;return bubE(p,{y:i===0?2.45:2.5,size:0.0019})});
  const ph=kidPhone();kids[1].userData.arms[1].add(ph);ph.position.set(0,-0.66,0.1);
  const ck=chip('Traps <b>12</b> · Sleeping kids <b>0</b>');
  const SCR=MK('scr'),N2=MK('n2'),CK=MK('t_chip');const K1=ln(0,'k1'),LN2=ln(0,'n2');const PU=N2+(LN2.t1-LN2.t0)*0.56;
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);const tl=title();
  return t=>{updRoom(R,t);dimLights(Ls,0.38);
    web.forEach((b,i)=>{b.children[1].material.opacity=0.18+0.08*Math.sin(t*6+i)});
    kids.forEach((p,i)=>{resetP(p);crouch(p,t<SCR?0.7:0.3);p.userData.head.rotation.y=Math.sin(t*1.5+i)*0.15;showB(kb[i],t,SCR+0.15+i*0.1,N2+0.6)});
    const m=kids[0];if(speaking(0,'k1',t)){talkMouth(m,t,true);m.userData.arms[1].rotation.x=-1.6;m.userData.arms[1].rotation.z=0.4}else{grin(m)}
    kids[1].userData.arms[1].rotation.x=-1.4;eyesK(kids[2],0.5);mood(kids[2],'smile');
    chipPop(ck,t,CK);
    if(t<SCR){cam.position.set(3.8-t*0.12,3.3,7.6-t*0.25);cam.lookAt(-0.8,1.35,-1.4)}
    else if(t<N2){const d=t-SCR;cam.position.set(-0.5+d*0.04,1.9,0.8+d*0.03);cam.lookAt(3.3,1.4,0.78)}
    else if(t<PU){const d=t-N2;cam.position.set(-0.2+d*0.1,2.6,5.0-d*0.12);cam.lookAt(-0.4,1.4,-1.6)}
    else{const k=ease((t-PU)/0.9);const p0=new THREE.Vector3(-0.2+(PU-N2)*0.1,2.6,5.0-(PU-N2)*0.12),p1=new THREE.Vector3(0.45,2.15,2.3);cam.position.copy(p0.lerp(p1,k));const l0=new THREE.Vector3(-0.4,1.4,-1.6),l1=new THREE.Vector3(0.45,2.05,-2.98);cam.lookAt(l0.lerp(l1,k))}
    tl(t,t>SCR-0.1);caption(0,t);renderer.render(scene,cam);
  };
};

// ===== S1 함정 깨기: 착지 → '오?' → 자루 툭 → 스트레칭 → 몽타주 4컷 =====
S[1]=()=>{
  sky('#141a38','#24305e','#3a4a80');
  const scene=roomScene();const r=rng(5101);const Ls=sceneLights(scene);
  const R=livingRoom(scene,{wall:0xe6dcf0});R.tv.visible=false;R.tvg.visible=false;R.fireOff=true;R.sofa.position.set(2.4,0,0.6);R.sofa.rotation.y=-Math.PI/2;R.sofa.scale.set(1,0.72,1);
  const web=laserWeb(scene);
  const mb=marbles();mb.position.set(-1.4,0,-0.6);scene.add(mb);
  const cc=cctv();cc.position.set(0.45,3.2,-2.75);scene.add(cc);
  const st=trapTable();st.visible=false;st.position.set(-0.6,0,-2.3);st.scale.setScalar(1.35);scene.add(st);const TU=st.userData;const wc=cookie();wc.scale.setScalar(1.35);scene.add(wc);wc.visible=false;
  const car=carrot();scene.add(car);car.visible=false;const tip=new THREE.Mesh(new THREE.ConeGeometry(0.045,0.1,12),lamb(0xff8a2a));tip.rotation.z=Math.PI/2;scene.add(tip);tip.visible=false;
  const crumbs=[];for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(0.025,0.025,0.025),lamb(0x8a5a2a));scene.add(c);c.visible=false;crumbs.push(c)}
  const sa=makeSanta();scene.add(sa);const sb=bubT(sa,'!',{y:2.55,size:0.0022,bg:'#fff3b0',fg:'#a35a00'});
  const ON=ornaHang(sa);
  const sack=new THREE.Mesh(new THREE.SphereGeometry(0.36,24,18),smooth(0x8a5a3a));scene.add(sack);
  const orn=ornament();scene.add(orn);orn.visible=false;
  // 반사용 레이저(오너먼트 컷 전용)
  const rb1=beam([-4.3,1.45,-1.0],[1.8,1.45,-1.0]);scene.add(rb1);const P0=new THREE.Vector3(-1.6,1.45,-1.0);
  const rbA=beam([-4.3,1.45,-1.0],[-1.6,1.45,-1.0]);const rbB=beam([-1.6,1.45,-1.0],[-0.6,4.6,-1.6]);scene.add(rbA,rbB);rbA.visible=rbB.visible=false;
  const low=beam([-4.3,1.0,0.9],[1.8,1.0,0.9]);scene.add(low);const lowE=[emitter([-4.3,1.0,0.9]),emitter([1.8,1.0,0.9])];lowE.forEach(e=>scene.add(e));
  const ck=chip('');
  const LD=MK('land'),SE=MK('see'),DR=MK('drop'),STR=MK('str'),N3=MK('n3'),C=MK('cuts'),CC=MK('c_chip');const S1=ln(1,'s1');const G1=gaugeEl(660,760),GF1=MK('g1full');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  const FX=-2.4,FZ=-2.75;
  return t=>{updRoom(R,t);dimLights(Ls,0.42);web.forEach((b,i)=>{b.children[1].material.opacity=0.18+0.08*Math.sin(t*6+i)});
    resetP(sa);const u=sa.userData;eyesK(sa,0.75);mood(sa,'smile');u.hip.rotation.set(0,0,0);
    const cut=t<N3?-1:t<C[1]?0:t<C[2]?1:t<C[3]?2:3;
    web.forEach(b=>b.visible=cut<1);web.em.forEach(e=>e.visible=cut!==3);lowE.forEach(e=>e.visible=cut!==3);rb1.visible=cut===0&&t<C[0]+0.45;rbA.visible=rbB.visible=cut===0&&t>=C[0]+0.45;low.visible=cut===1;
    sack.visible=cut<0;orn.visible=cut===0;car.visible=false;tip.visible=false;wc.visible=false;crumbs.forEach(c=>c.visible=false);if(cut!==3)ON.forEach(o=>o.visible=false);cc.userData.cone.visible=cut===3;
    if(cut<0){
      if(t<LD){const k=clamp01(t/LD);sa.position.set(FX,1.4*(1-k),FZ);u.arms.forEach(a=>a.rotation.x=-2.9);sack.position.set(FX+0.35,1.3*(1-k)+0.9,FZ)}
      else{sa.position.set(FX,0,FZ+0.35*ease((t-LD)/0.4));if(t<LD+0.25)u.hip.position.y=0.8-0.15*Math.sin((t-LD)/0.25*Math.PI);
        if(t>SE){eyesW(sa,t<SE+0.4?1.6:1.3)}
        if(t<DR){sack.position.set(sa.position.x+0.38,0.95,sa.position.z+0.05);u.arms[1].rotation.x=-0.5}
        else{const k=clamp01((t-DR)/0.25);sack.position.set(sa.position.x+0.55,0.95-0.62*k*k,sa.position.z+0.2)}
        if(t>STR){const k=Math.sin((t-STR)*7);armUp(sa,0,1);armUp(sa,1,1);u.arms[0].rotation.z=-0.2-0.3*k;u.arms[1].rotation.z=0.2+0.3*k;u.hip.rotation.z=0.12*k}}
      talkBeard(sa,t,speaking(1,'s1',t));showB(sb,t,SE,S1.t0+0.1);
      {let gv=0;if(t>SE)gv=0.45*ease((t-SE)/0.25);if(t>S1.t0)gv=0.45+0.55*ease((t-S1.t0)/(GF1-S1.t0));setGauge(G1,gv,t>SE&&t<STR+0.3,GF1,t)}
      cam.position.set(-1.3,1.75,1.6);cam.lookAt(-2.3,1.45,-2.4);
      if(t>=STR+0.3)G1.el.style.opacity=0;
    } else if(cut===0){ // 오너먼트로 레이저 반사
      const d=t-C[0];sa.position.set(-1.0,0,-1.0);sa.rotation.y=-Math.PI/2;eyesW(sa,1.2);
      armUp(sa,1,0);u.arms[1].rotation.x=-1.55;u.arms[1].rotation.z=0;const hand=new THREE.Vector3(0,-0.6,0);u.arms[1].localToWorld(hand);
      const k=ease(d/0.45);orn.position.set(hand.x+( P0.x-hand.x)*k,hand.y+(P0.y-hand.y)*k,hand.z+(P0.z-hand.z)*k);
      cam.position.set(-2.5,1.75,1.1);cam.lookAt(-1.35,1.45,-1.0);
    } else if(cut===1){ // 림보
      const d=t-C[1];const k=clamp01(d/1.5);sa.position.set(-2.6+3.0*k,0,0.9);sa.rotation.y=Math.PI/2;
      u.hip.position.y=0.45;u.hip.rotation.x=-1.25;u.legs.forEach((l,i)=>l.rotation.x=1.25+Math.sin(d*10+i*3)*0.15);u.arms.forEach(a=>{a.rotation.x=-0.2;a.rotation.z=(a===u.arms[0]?-1:1)*1.3});eyesW(sa,1.2);
      cam.position.set(sa.position.x-0.4,1.2,4.6);cam.lookAt(sa.position.x-0.45,0.75,0.9);
    } else if(cut===2){ // 구슬 바닥 스케이트
      const d=t-C[2];const k=clamp01(d/1.35);sa.position.set(-2.7+2.6*ease(k),0.04,-0.6+0.25*Math.sin(k*Math.PI));sa.rotation.y=Math.PI/2+Math.PI*2*ease(clamp01((k-0.25)/0.5));
      u.hip.rotation.z=0.18*Math.sin(d*8);u.legs[0].rotation.x=-0.35;u.legs[1].rotation.x=0.45;armUp(sa,0,0.55);armUp(sa,1,0.55);u.arms[0].rotation.z=-1.3;u.arms[1].rotation.z=1.3;grin(sa);eyesW(sa,1.2);
      if(d>1.35){sa.position.y=0;u.hip.rotation.z=0;armUp(sa,0,1);armUp(sa,1,1)}
      cam.position.set(0.9,2.1,3.8);cam.lookAt(-1.4,0.75,-0.6);
    } else { // 감시 카메라 → 트리인 척
      const d=t-C[3];const H=cc.userData.head;
      const sw=d<0.45?ease(d/0.45):d<1.45?1:1-ease((d-1.45)/0.45);const tg=new THREE.Vector3(-1.2+(1.9+1.2)*sw+0.05*Math.sin(d*6)*(sw>0.99?1:0),1.2,-1.6);cc.updateMatrixWorld();H.lookAt(tg);
      const frozen=d>0.42&&d<1.55;cc.userData.led.forEach(o=>o.visible=Math.sin(t*10)>0);
      sa.rotation.y=0.15;
      if(d<0.42){const k=d/0.42;sa.position.set(1.3+0.6*k,0,-1.75);walkPose(sa,d*9,0.35);eyesK(sa,0.6);mood(sa,'smile')}
      else if(frozen){sa.position.set(1.9,0,-1.75);standPose(sa);armUp(sa,0,0.55);armUp(sa,1,0.55);u.arms[0].rotation.z=-0.75;u.arms[1].rotation.z=0.75;eyesK(sa,0.12);mood(sa,'flat')}
      else{const k=(d-1.55)/0.6;sa.position.set(1.9-0.7*k,0,-1.75);walkPose(sa,d*9,0.35);grin(sa);eyesK(sa,0.5)}
      ON.forEach(o=>o.visible=d>0.38);
      cam.position.set(1.2,2.0,3.7);cam.lookAt(1.4,1.95,-2.0);
    }
    if(cut>=0)G1.el.style.opacity=0;
    const n=t<CC?0:cut<=0?(t<C[0]+0.5?1:3):cut===1?6:cut===2?9:11;
    chipSet(ck,`Traps <b>${n} / 12</b> · Delivered <b>0</b>`+(cut===3?' · <b>1 hr</b>':''));chipPop(ck,t,CC);
    caption(1,t);renderer.render(scene,cam);
  };
};

// ===== S2 '후… 쉽네' → 고무 오리 '삑!!' → 불 탁 → 아이들 =====
S[2]=()=>{
  sky('#141a38','#24305e','#3a4a80');
  const scene=roomScene();const r=rng(5201);const Ls=sceneLights(scene);
  const R=livingRoom(scene,{wall:0xe6dcf0});R.tv.visible=false;R.tvg.visible=false;R.fireOff=true;R.sofa.position.set(2.4,0,0.6);R.sofa.rotation.y=-Math.PI/2;R.sofa.scale.set(1,0.72,1);
  const web=laserWeb(scene);const mb=marbles();mb.position.set(-1.4,0,-0.6);scene.add(mb);const cc2=cctv();cc2.position.set(0.45,3.2,-2.75);cc2.userData.cone.visible=false;scene.add(cc2);cc2.userData.head.lookAt(-1.0,0.8,1.0);
  const sa=makeSanta();scene.add(sa);const db=bubT(sa,'!!',{y:2.55,size:0.0024,bg:'#fff3b0',fg:'#a35a00'});
  const dk=duck(1.3);dk.position.set(0.55,0,1.65);dk.rotation.y=-0.6;scene.add(dk);
  const kids=kidsCrew();const kb=kids.map((p,i)=>{scene.add(p);p.position.set(3.25,0,0.1+i*0.65);p.rotation.y=-Math.PI/2;return bubE(p,{y:2.5,size:0.0022})});
  const ph=kidPhone();kids[1].userData.arms[1].add(ph);ph.position.set(0,-0.66,0.1);
  const ck=chip('<b>12</b> traps cleared · beaten by <b>1</b> duck');ck.style.fontSize='48px';
  const WIN=MK('win'),BK=MK('back'),SQ=MK('sq'),LT=MK('lit'),KD=MK('kids'),CK=MK('d_chip');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  return t=>{updRoom(R,t);dimLights(Ls,t<LT?0.42:1.05);web.forEach((b,i)=>{b.children[1].material.opacity=(t<LT?0.2:0.1)+0.06*Math.sin(t*6+i)});
    resetP(sa);const u=sa.userData;sa.rotation.y=0.25;
    if(t<WIN){const k=clamp01(t/WIN);sa.position.set(-0.2+0.4*k,Math.sin(k*Math.PI)*0.6,0.4+0.3*k);u.legs.forEach(l=>l.rotation.x=-0.6)}
    else if(t<BK){sa.position.set(0.2,0,0.7);const k=pop((t-WIN)/0.3);armUp(sa,0,k);armUp(sa,1,k);u.arms[0].rotation.z=-0.5;u.arms[1].rotation.z=0.5;grin(sa)}
    else if(t<SQ){const k=ease((t-BK)/(SQ-BK));sa.position.set(0.2+0.25*k,0,0.7+0.85*k);walkPose(sa,(t-BK)*9,0.3);u.arms.forEach(a=>{a.rotation.x=0.2;a.rotation.z=0});u.head.rotation.x=-0.1;grin(sa)}
    else{sa.position.set(0.45,0,1.55);eyesW(sa,1.6);mood(sa,'open');u.legs[1].rotation.x=0.25;u.hip.position.y=0.8+0.03*Math.sin(clamp01((t-SQ)/0.2)*Math.PI);if(t>LT)u.head.rotation.y=0.7*ease((t-LT)/0.3)}
    talkBeard(sa,t,speaking(2,'s2',t));showB(db,t,SQ+0.05,LT+1.2);
    const sq=t>SQ&&t<SQ+0.35?1-0.4*Math.sin((t-SQ)/0.35*Math.PI):1;dk.scale.set(1.3*(2-sq),1.3*sq,1.3*(2-sq));
    kids.forEach((p,i)=>{resetP(p);const k=t>KD?pop((t-KD-i*0.06)/0.3):0;p.visible=t>KD-0.05;crouch(p,1-k);p.position.y=0.25*k;lookAt2(p,sa.position.x,sa.position.z);showB(kb[i],t,KD+0.1+i*0.06)});
    const m=kids[0];if(speaking(2,'k2',t)){talkMouth(m,t,true);armUp(m,1,1);m.userData.arms[1].rotation.z=0.3}else grin(m);
    kids[1].userData.arms[1].rotation.x=-1.5;ph.userData.rec.forEach(o=>o.visible=Math.sin(t*8)>0);mood(kids[1],'smile');mood(kids[2],'smile');
    chipPop(ck,t,CK);
    if(t<SQ){cam.position.set(1.7,1.7,4.6);cam.lookAt(0.2,1.45,0.6)}
    else if(t<LT){const d=t-SQ;cam.position.set(1.7,1.0,3.9-d*0.15);cam.lookAt(0.5,0.85,1.6)}
    else{const d=t-LT;cam.position.set(-0.6-d*0.05,2.0,4.6+d*0.08);cam.lookAt(1.9,1.4,0.9)}
    caption(2,t);renderer.render(scene,cam);
  };
};

// ===== S3 밤샘 증명 타임랩스 → '증명 끝' → '가짜예요' → '…' → 산타 =====
S[3]=()=>{
  sky('#141a38','#24305e','#3a4a80');
  const scene=roomScene();const r=rng(5301);const Ls=sceneLights(scene);
  const R=livingRoom(scene,{wall:0xe6dcf0});R.tv.visible=false;R.tvg.visible=false;R.fireOff=true;R.sofa.position.set(2.6,0,0.6);R.sofa.rotation.y=-Math.PI/2;
  const sa=makeSanta();scene.add(sa);sa.position.set(2.65,0,0.7);sa.rotation.y=-Math.PI/2;const qb=bubT(sa,'…',{y:2.55,size:0.0024});
  const wb=whiteboard(DEBATE,2.0,1.5,{easel:true,y0:70,dy:62});wb.position.set(-0.3,1.55,0.2);wb.rotation.y=0.55;scene.add(wb);
  const cover=new THREE.Mesh(new THREE.PlaneGeometry(1.96,1.46),basic(0xffffff));cover.position.z=0.005;wb.add(cover);
  const concl=textPlane('∴ Santa = impossible',1.6,0.28,{fg:'#c93a3a',bg:'#ffffff',r:6});concl.position.set(0,-0.9,0.01);wb.add(concl);
  const ul=new THREE.Mesh(new THREE.PlaneGeometry(1.4,0.05),basic(0xc93a3a));ul.position.set(0,-1.07,0.012);wb.add(ul);
  const extra=[0,1].map(i=>{const b=whiteboard(DEBATE.map(d=>({...d,t:d.t.replace(/\d/g,c=>String((+c+i+3)%10))})),1.6,1.2,{easel:true});b.position.set(-2.1-i*1.4,1.35,-0.6-i*0.4);b.rotation.y=0.45;scene.add(b);return b});
  const st=sensorTable({label:false});st.position.set(2.2,0,-0.6);scene.add(st);const CKS=[];for(let i=0;i<6;i++){const c=cookie();c.position.set(2.2+Math.cos(i*1.1)*0.09,0.84+i*0.025,-0.6+Math.sin(i*1.1)*0.09);scene.add(c);CKS.push(c)}
  const kids=kidsCrew();const KP=[[0.55,0.95],[-0.1,1.5],[-0.9,0.85]];kids.forEach((p,i)=>{scene.add(p);p.position.set(KP[i][0],0,KP[i][1])});
  const pen=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.18,8),lamb(0x2b4a9a));kids[0].userData.arms[1].add(pen);pen.position.set(0,-0.7,0);
  const clk=chip('AM 1:00');const ck=chip('Santa real: <b>0%</b> · Now in: <b>living room</b>');ck.style.fontSize='46px';
  const TL1=MK('tl1'),B2=MK('b2'),B3=MK('b3'),UN=MK('under'),TP=MK('tap'),LK=MK('look'),DT=MK('dots'),CK=MK('e_chip');const K3=ln(3,'k3'),K4=ln(3,'k4'),S3=ln(3,'s3');
  const winN=new THREE.Color(0x2a3a6a),winD=new THREE.Color(0xffc9a0);
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  return t=>{updRoom(R,t);const dawn=clamp01(t/TL1);dimLights(Ls,1.0);R.winMat.color.copy(winN).lerp(winD,dawn);
    sky(mixc('#141a38','#f3b48a',dawn),mixc('#24305e','#f7d3b0',dawn),mixc('#3a4a80','#fbe6cf',dawn));
    // 타임랩스: 보드 채우기, 보드 추가, 쿠키 줄어듦
    const fill=clamp01(t/(TL1*0.45));cover.scale.y=Math.max(0.001,1-fill);cover.position.y=-0.73*fill;
    concl.visible=t>K3.t0+0.55;ul.scale.x=Math.max(0.001,ease((t-UN)/0.35));ul.position.x=-0.7+0.7*ul.scale.x;ul.visible=t>UN;
    extra[0].visible=t>B2;extra[1].visible=t>B3;extra.forEach((b,i)=>b.scale.setScalar(pop((t-[B2,B3][i])/0.3)));
    const nck=Math.max(0,6-Math.floor(t/TL1*6));CKS.forEach((c,i)=>c.visible=i<nck);
    const hr=Math.min(5.67,1+t/TL1*4.67);chipSet(clk,`AM ${Math.floor(hr)}:${String(Math.floor((hr%1)*60)).padStart(2,'0')}`);chipPop(clk,t,0.05);if(t>TL1+0.2)clk.style.opacity=0;
    // 산타
    resetP(sa);sitPose(sa);const u=sa.userData;u.legs.forEach(l=>l.rotation.x=-1.45);u.hip.position.y=0.62;u.arms.forEach(a=>a.rotation.x=-0.7);
    if(t<TL1){eyesK(sa,0.6+0.3*Math.sin(t*3));u.head.rotation.x=0.1*Math.sin(t*4);if(Math.sin(t*5)>0.6){u.arms[1].rotation.x=-1.4}}
    else if(t<DT){eyesK(sa,0.8);mood(sa,'smile')}
    else{eyesW(sa,1.5);mood(sa,'flat');u.head.rotation.x=0.05}
    talkBeard(sa,t,speaking(3,'s3',t));showB(qb,t,DT,S3.t0+0.3);
    // 아이들
    kids.forEach((p,i)=>{resetP(p);lookAt2(p,wb.position.x,wb.position.z);
      if(t<TL1){if(i===0){armUp(p,1,0.75);p.userData.arms[1].rotation.z=0.2+0.25*Math.sin(t*14)}else{p.userData.arms[0].rotation.x=-1.2;p.userData.arms[1].rotation.x=-1.0+0.3*Math.sin(t*10+i)}}
      eyesK(p,0.8);mood(p,'smile')});
    const m=kids[0];
    if(t>TL1&&t<LK){if(t<UN+0.4){armUp(m,1,0.55)}else if(t<TP+0.15){armUp(m,1,0.3)}}
    if(t>LK){const k=ease((t-LK)/0.7);const a0=Math.atan2(wb.position.x-m.position.x,wb.position.z-m.position.z),a1=Math.atan2(sa.position.x-m.position.x,sa.position.z-m.position.z);m.rotation.y=a0+(a1-a0)*k;eyesK(m,0.7);mood(m,'flat')}
    if(speaking(3,'k3',t)||speaking(3,'k4',t))talkMouth(m,t,true);
    if(t>K4.t0)[kids[1],kids[2]].forEach(p=>{lookAt2(p,sa.position.x,sa.position.z)});
    chipPop(ck,t,CK);
    // 카메라
    if(t<TL1){cam.position.set(1.0,2.6,6.2);cam.lookAt(0.6,1.4,0.0)}
    else if(t<LK){cam.position.set(1.6,1.6,3.3);cam.lookAt(0.0,1.35,0.6)}
    else if(t<DT){const d=t-LK;cam.position.set(2.1,1.35,2.6-d*0.05);cam.lookAt(0.55,1.05,0.95)}
    else if(t<S3.t1+0.3){const d=t-DT;cam.position.set(0.9,1.65,1.35-d*0.04);cam.lookAt(2.65,1.55,0.7)}
    else{cam.position.set(-0.4,2.4,5.6);cam.lookAt(1.3,1.2,0.6)}
    caption(3,t);renderer.render(scene,cam);
  };
};

// ===== S4 새벽 '…내년에 보자.' → 북극 작업장 함정 생산 + 달력 1년 =====
S[4]=()=>{
  const scene=nightScene();const r=rng(5401);snowGround(scene);const Ls=sceneLights(scene);
  // A: 새벽 집 앞 썰매
  const A=new THREE.Group();scene.add(A);
  const hs=makeXHouse(r,{w:3.4,h:2.3,lit:0xffd98a});hs.position.set(-3.2,0,-2.2);hs.rotation.y=0.5;A.add(hs);
  for(let i=0;i<4;i++){const h=makeXHouse(r,{w:2.8,h:2.0});h.position.set(-7+i*4.2,0,-9-(i%2)*2);A.add(h)}
  const sl=makeSleigh();sl.position.set(0.8,0,0);sl.rotation.y=-0.35;A.add(sl);sl.userData.sack.visible=false;
  const deer=[[-0.5,2.4],[0.5,2.4],[-0.5,4.0],[0.5,4.0]].map(([x,z])=>{const d=makeDeer();d.position.set(x,0,z);d.scale.setScalar(0.85);sl.add(d);return d});
  const sa=makeSanta();seatInSleigh(sa,sl);
  const spk=sprk(scene,6,r,{x:0.8,y:2.0,z:0.2,w:0.6,h:0.4,d:0.2,col:'#fff7c2',size:0.0011});
  // B: 북극 작업장 내부
  const B=new THREE.Group();B.position.set(0,0,-60);scene.add(B);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0xb98a5a));fl.rotation.x=-Math.PI/2;fl.position.y=0.01;B.add(fl);
  const wl=new THREE.Mesh(new THREE.BoxGeometry(30,8,0.2),new THREE.MeshLambertMaterial({map:canvasTex(512,256,(x,w,h)=>{x.fillStyle='#9a5a3a';x.fillRect(0,0,w,h);x.fillStyle='rgba(110,60,36,0.55)';for(let i=1;i<12;i++)x.fillRect(i*w/12-3,0,6,h)})}));wl.position.set(0,4,-3.5);B.add(wl);
  const sign=textPlane('TRAP LAB',2.4,0.6,{bg:'#c9303a',fg:'#fff'});sign.position.set(0.1,4.2,-3.35);B.add(sign);
  const plan=whiteboard([{t:'Trap Plan v1',fs:44,c:'#c93a3a'},{t:'47 lasers',fs:40},{t:'3 flour boards',fs:40},{t:'Rubber duck!!',fs:40,c:'#c98a00'}],2.4,1.6);plan.position.set(2.6,2.6,-3.35);B.add(plan);
  const belt=new THREE.Mesh(new THREE.BoxGeometry(9,0.5,1.0),lamb(0x4a4a55));belt.position.set(0,0.6,0);B.add(belt);
  const beltTop=new THREE.Mesh(new THREE.BoxGeometry(9,0.04,0.92),lamb(0x2b2b33));beltTop.position.set(0,0.87,0);B.add(beltTop);
  for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.6,0.9),lamb(0x7a7a85));l.position.set(-4+i,0.3,0);B.add(l)}
  const items=[];for(let i=0;i<10;i++){const k=i%3;let m;if(k===0){m=duck(1.0)}else if(k===1){m=new THREE.Group();const bx=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.22,0.3),lamb(0x2b2b33));bx.position.y=0.11;m.add(bx);const dt=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),basic(RED));dt.position.set(0,0.11,0.16);m.add(dt);const g2=glowSprite('rgba(255,60,70,1)',0.4);g2.position.copy(dt.position);m.add(g2)}else{m=flourBoard();m.scale.setScalar(0.3)}
    B.add(m);items.push({m,k:i/10})}
  const elves=[0,1,2].map(i=>{const e=makeElf({shirt:[0x4caf6a,0xd94848,0x5fb0ff][i],long:i===1});e.position.set(-2.4+i*2.4,0,-1.0);e.rotation.y=0;B.add(e);return e});
  const ws=makeSanta();ws.position.set(3.4,0,-2.4);ws.rotation.y=-0.5;B.add(ws);
  const cal=document.createElement('div');cal.style.cssText='position:absolute;right:70px;top:1020px;width:220px;border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 14px 34px rgba(0,0,0,.3);text-align:center;opacity:0';
  cal.innerHTML='<div class="cm" style="background:#e2335a;color:#fff;font-weight:900;font-size:42px;padding:6px 0">JAN</div><div class="cd" style="font-weight:900;font-size:110px;color:#2b2b3a;line-height:1.15">1</div>';ui.appendChild(cal);const cm=cal.querySelector('.cm'),cd=cal.querySelector('.cd');
  const ck=chip('<b>1 year</b> of prep · <b>8B</b> trap sets, zero gifts');ck.style.fontSize='52px';
  const WS=MK('ws'),CA=MK('cal'),CE=MK('cale'),CK=MK('f_chip');const S4=ln(4,'s4');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,300);
  return t=>{
    const inB=t>=WS;A.visible=!inB;B.visible=inB;
    if(!inB){sky('#7b8fd0','#f0b4b4','#ffd9a8');dimLights(Ls,1.0);scene.fog=new THREE.Fog(0xf3c9b8,20,70);
      deer.forEach((d,i)=>gallop(d,t,i,0.05));const u=sa.userData;eyesK(sa,0.7);mood(sa,'smile');
      const k=ease((t-0.3)/0.5);u.head.rotation.y=-0.95*k;u.head.rotation.x=0.05;talkBeard(sa,t,speaking(4,'s4',t));
      if(t>S4.t1-0.1){eyesK(sa,0.45);mood(sa,'smile')}
      updSprk(spk,t,S4.t1,WS);
      cam.position.set(-1.6,2.3,4.0);cam.lookAt(0.5,1.7,0.0);
    } else {const d=t-WS;scene.fog=null;sky('#5a3a2a','#7a5444','#9a6a4a');
      items.forEach(q=>{const x=-4.3+((q.k+d*0.12)%1)*8.6;q.m.position.set(x,0.89,0);q.m.rotation.y=d*0.5+q.k*6});
      elves.forEach((e,i)=>{resetP(e);const ph=(d*2.2+i*0.33)%1;const s=ph<0.2?1-ph/0.2:0;armUp(e,1,0.8);e.userData.arms[1].rotation.x=-1.2-0.9*(1-s)+0.9;e.userData.arms[0].rotation.x=-0.8;mood(e,'smile')});
      resetP(ws);armUp(ws,1,0.8);ws.userData.arms[1].rotation.z=0.3+0.15*Math.sin(d*6);grin(ws);
      cal.style.opacity=d>CA-WS-0.2?1:0;const sp=clamp01((t-CA)/(CE-CA));const mi=Math.min(11,Math.floor(sp*11.999));const mt=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][mi],dt=t>=CE?'24':String(1+Math.floor((sp*12-Math.floor(sp*12))*28));
      if(cm.textContent!==mt)cm.textContent=mt;if(cd.textContent!==dt)cd.textContent=dt;cal.style.transform=`scale(${t>CE?1+0.2*pop((t-CE)/0.3):1})`;cd.style.color=t>CE?'#e2335a':'#2b2b3a';
      cam.position.set(2.2-d*0.1,2.7,5.6-60);cam.lookAt(0.9,1.7,-61.2);
    }
    chipPop(ck,t,CK);caption(4,t);renderer.render(scene,cam);
  };
};

// ===== S5 다음 해 아침: 함정 47개 → 도파민 게이지 100% → 망원경 시점 → 북극 산타도 100% → 엔딩 =====
function bigScope(){const g=new THREE.Group();const brass=smooth(0xd4a84a);
  [[0.05,0.0,0.34],[0.064,0.32,0.34],[0.08,0.64,0.42]].forEach(([r,z,l])=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,24),brass);c.rotation.x=Math.PI/2;c.position.z=z+l/2;g.add(c);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(r+0.006,0.012,8,24),smooth(0x8a5a20));ring.position.z=z+l;g.add(ring)});
  const lens=new THREE.Mesh(new THREE.CircleGeometry(0.075,24),new THREE.MeshBasicMaterial({color:0xbfe8ff}));lens.position.z=1.065;g.add(lens);
  const eye=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.04,0.08,16),smooth(0x3a2a20));eye.rotation.x=Math.PI/2;eye.position.z=-0.03;g.add(eye);return g}
function gaugeEl(left,top){const el=document.createElement('div');el.style.cssText=`position:absolute;left:${left}px;top:${top}px;width:330px;padding:16px 20px 18px;border-radius:28px;background:rgba(255,255,255,.95);box-shadow:0 12px 30px rgba(0,0,0,.25);opacity:0;transform-origin:50% 100%`;
  el.innerHTML='<div style="display:flex;justify-content:space-between;align-items:baseline;font-weight:900;color:#3a2a6a"><span style="font-size:40px">Dopamine</span><span class="gp" style="font-size:46px;color:#e2337a">0%</span></div><div style="margin-top:10px;height:34px;border-radius:999px;background:#ece6f6;overflow:hidden"><div class="gf" style="height:100%;width:0%;border-radius:999px;background:linear-gradient(90deg,#ffb84d,#ff5a9a,#b04dff)"></div></div><div class="gm" style="position:absolute;right:-26px;top:-34px;background:#ffd84d;color:#3a2a00;font-weight:900;font-size:40px;padding:4px 18px;border-radius:14px;transform:rotate(10deg) scale(0)">MAX!</div>';
  ui.appendChild(el);return {el,p:el.querySelector('.gp'),f:el.querySelector('.gf'),m:el.querySelector('.gm')}}
function setGauge(G,v,show,tFull,t){G.el.style.opacity=show?1:0;const pct=Math.round(v*100);G.p.textContent=pct+'%';G.f.style.width=(v*100)+'%';
  const k=t>tFull?pop((t-tFull)/0.3):0;G.m.style.transform=`rotate(10deg) scale(${k})`;G.el.style.transform=`scale(${show?(0.9+0.1*pop(1)+(t>tFull?0.08*Math.max(0,1-(t-tFull)/0.4):0)):0.8})`;
  G.el.style.boxShadow=t>tFull&&t<tFull+0.6?'0 0 0 10px rgba(255,90,154,.35),0 12px 30px rgba(0,0,0,.25)':'0 12px 30px rgba(0,0,0,.25)'}
S[5]=()=>{
  const scene=roomScene();const r=rng(5501);const Ls=sceneLights(scene);
  const R=livingRoom(scene,{wall:0xf6ead8});R.tv.visible=false;R.tvg.visible=false;R.fireOff=true;R.sofa.visible=false;R.winMat.color.setHex(0xbfe4ff);
  const L2=[];for(let i=0;i<22;i++){const y1=0.15+r()*2.0,y2=0.15+r()*2.0;L2.push([[-4.3,y1,-2.6+r()*3.6],[3.6,y2,-2.6+r()*3.6]])}
  const web=laserWeb(scene,L2,{r:0.011});
  [[-2.0,-0.2],[0.6,0.9],[1.8,-1.3]].forEach(([x,z])=>{const f=flourBoard();f.position.set(x,0,z);scene.add(f)});
  for(let i=0;i<14;i++){const d=duck(0.9);d.position.set(-3.8+r()*7.4,0,-2.2+r()*3.6);d.rotation.y=r()*6;scene.add(d)}
  const gift=giftBox(0xd8343c,GOLD,1.0);gift.position.set(-1.6,0,-2.3);scene.add(gift);
  const note=textPlane('Beat it. — Santa',1.1,0.32,{bg:'#fff8ee',fg:'#c93a3a',r:12,tr:true});note.position.set(-1.6,1.25,-1.95);note.rotation.x=-0.1;scene.add(note);
  const kid=makeKid();scene.add(kid);kid.position.set(4.6,0,1.4);const kb=bubE(kid,{y:2.6,size:0.0021});
  const ksp=sprk(scene,8,r,{x:4.45,y:1.3,z:1.4,w:0.5,h:0.25,d:0.2,col:'#fff7c2',size:0.0009});
  // 북극
  const N=new THREE.Group();N.position.set(0,0,-80);scene.add(N);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(0xeef3ff));sg.rotation.x=-Math.PI/2;N.add(sg);
  const wsx=workshop();wsx.position.set(2.0,0,-4.5);N.add(wsx);
  const sa=makeSanta();sa.position.set(0.6,0,0);sa.rotation.y=-Math.PI/2+0.2;N.add(sa);
  const tel=bigScope();sa.userData.head.add(tel);
  const ssp=sprk(scene,8,r,{x:0.6,y:2.0,z:-79.8,w:0.7,h:0.4,d:0.3,col:'#fff7c2',size:0.0012});
  const ck=chip('Traps <b>47</b> · Dopamine <b>100%</b>');
  const GK=gaugeEl(650,600),GS2=gaugeEl(620,520);
  const pov=document.createElement('div');pov.style.cssText='position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,rgba(0,0,0,0) 0 400px,rgba(10,10,20,.85) 412px,#05050a 430px);opacity:0';ui.appendChild(pov);
  const cross=document.createElement('div');cross.style.cssText='position:absolute;left:540px;top:806px;width:810px;height:810px;margin:-405px 0 0 -405px;border-radius:50%;border:14px solid #8a6a2a;box-sizing:border-box;opacity:0';ui.appendChild(cross);
  const dim=document.createElement('div');dim.className='fl';dim.style.background='rgba(18,22,48,1)';ui.appendChild(dim);
  const e0=document.createElement('div');e0.className='end0';e0.textContent='Christmas Special';ui.appendChild(e0);
  const e1=document.createElement('div');e1.className='end1 out';e1.textContent='Which type is next?';ui.appendChild(e1);
  const e2=document.createElement('div');e2.className='end2 out';e2.textContent='Tell us in the comments.';ui.appendChild(e2);
  [e0,e1,e2].forEach(e=>e.style.opacity=0);
  const DR=MK('door'),GA=MK('gasp'),NT=MK('note'),K5S=MK('k5'),GF=MK('g_chip'),PV=MK('pov'),NO=MK('no'),LO=MK('low'),SF=MK('sfill'),SU=MK('sfull'),CD=MK('card');const K5=ln(5,'k5');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,300);
  return t=>{updRoom(R,t);
    const north=t>=NO;
    // 아이 게이지
    let gv=0;if(t>GA)gv=0.55*ease((t-GA)/0.5);if(t>K5S)gv=0.55+0.45*ease((t-K5S)/(GF-K5S));
    const kidClose=(t>GA&&t<NT)||(t>K5.t0-0.15&&t<PV);
    setGauge(GK,gv,kidClose&&!north,GF,t);
    if(!north){sky('#9fd0ff','#d8eeff','#f3f9ff');dimLights(Ls,1.1);web.forEach((b,i)=>{b.visible=!(t>NT&&t<K5.t0-0.15);b.children[1].material.opacity=0.12+0.06*Math.sin(t*6+i)});
      resetP(kid);const u=kid.userData;kid.rotation.y=-Math.PI/2-0.25;
      if(t<GA){eyesK(kid,0.35+0.1*Math.sin(t*3));mood(kid,'flat');u.arms[0].rotation.x=-1.6;u.head.rotation.x=0.1}
      else{eyesW(kid,1.6);mood(kid,t>K5.t0?'open':'flat');if(t>K5.t1){grin(kid);eyesW(kid,1.3);armUp(kid,0,pop((t-GF)/0.3));armUp(kid,1,pop((t-GF)/0.3))}}
      talkMouth(kid,t,speaking(5,'k5',t));showB(kb,t,K5.t0-0.2,PV);updSprk(ksp,t,GA,NO);
      if(t<GA){const k=ease((t-DR)/0.6);cam.position.set(5.6-k*0.4,1.9,3.3);cam.lookAt(0.5,0.9,-1.4)}
      else if(t<NT){cam.position.set(2.7,1.6,2.3);cam.lookAt(4.6,1.4,1.4)}
      else if(t<K5.t0-0.15){const d=t-NT;cam.position.set(-0.9,1.6,0.6-d*0.08);cam.lookAt(-1.6,0.95,-2.1)}
      else if(t<PV){const d=t-K5.t0;cam.position.set(2.5-d*0.05,1.7,2.4);cam.lookAt(4.6,1.45,1.4)}
      else{const d=t-PV;cam.position.set(2.7,1.4,2.05);cam.lookAt(4.6,1.0,1.4)}
      chipPop(ck,t,GF+0.1);if(t>PV)ck.style.opacity=0;
      const pk=t>PV?clamp01((t-PV)/0.12):0;pov.style.opacity=pk;cross.style.opacity=pk;
    } else {const d=t-NO;nightSky();dimLights(Ls,0.8);pov.style.opacity=0;cross.style.opacity=0;ck.style.opacity=0;
      resetP(sa);const u=sa.userData;
      const lw=ease((t-LO)/0.4);
      tel.position.set(0.1,0.25-0.55*lw,0.22);tel.rotation.set(-0.08+1.2*lw,0,0);
      u.arms.forEach((a,i)=>{a.rotation.x=-1.75+1.0*lw;a.rotation.z=(i?-1:1)*0.25});
      if(lw<0.5){eyesK(sa,0.5);mood(sa,'flat')}else{grin(sa);eyesW(sa,1.2)}
      updSprk(ssp,t,SU);
      setGauge(GS2,ease((t-SF)/(SU-SF)),t>SF-0.15&&t<CD,SU,t);
      cam.position.set(-0.7,1.85,2.7-80);cam.lookAt(0.1,1.7,-80);
    }
    const ek=clamp01((t-CD)/0.3);dim.style.opacity=ek*0.82;e0.style.opacity=ek;e0.style.transform=`translateX(-50%) scale(${pop((t-CD)/0.3)})`;
    e1.style.opacity=clamp01((t-CD-0.15)/0.15);e1.style.transform=`scale(${pop((t-CD-0.15)/0.35)})`;e2.style.opacity=clamp01((t-CD-0.45)/0.2);e2.style.transform=`scale(${pop((t-CD-0.45)/0.35)})`;
    caption(5,t,CD);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
