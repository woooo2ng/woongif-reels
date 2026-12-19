// ---------- ENFJ 남자 + 소품 ----------
function mkE(){ // ENFJ 남자: 코랄 니트, 따뜻한 갈색 옆으로 넘긴 머리, 늘 웃는 입, 분홍 볼
  const p=makePerson(rng(58),{shirt:0xf29a8a,pants:0x3a4058});const u=p.userData,h=u.head;
  h.children[1].visible=false;const m=smooth(0x5a3a26);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.28;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.265,40,24,Math.PI,Math.PI,0,Math.PI*0.62),m);bk.position.y=0.25;h.add(bk);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(1.0,0.26,0.44);bang.position.set(-0.05,0.43,0.12);bang.rotation.z=-0.3;h.add(bang);
  for(const sx of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.016,0.012),lamb(0x4a2e1e));b.position.set(sx*0.09,0.34,0.238);b.rotation.z=sx*-0.18;h.add(b)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.012,8,16,Math.PI),basic(0xb8405a));sm.rotation.z=Math.PI;sm.position.set(0,0.17,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xb8405a));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,12,10),basic(0x8a2a40));om.scale.set(1,1.2,0.4);om.position.set(0,0.155,0.242);om.visible=false;h.add(om);u.oh=om;
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.035,8,20),lamb(0xe8857a));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  u.tears=[];for(const sx of[-1,1]){const d=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),new THREE.MeshBasicMaterial({color:0x8fd3ff}));d.scale.set(0.8,1.3,0.6);d.visible=false;d.position.set(sx*0.1,0.2,0.24);h.add(d);u.tears.push(d)}
  addShadow(p);return p}
function eFace(p,mode){const u=p.userData;u.smile.visible=mode==='smile'||mode==='cry';u.frown.visible=mode==='frown';u.oh.visible=mode==='oh'}
function eTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;if(on){const k=((t*1.3)+i*0.5)%1;d.position.y=0.21-k*0.16;d.material.opacity=1}})}
const bE=(txt,o={})=>makeBubble(txt,{...EB,fs:o.fs||64,size:o.size||0.0026});
function clapPose(p,t,ph=0){const u=p.userData,k=0.25+0.22*Math.abs(Math.sin(t*9+ph));u.arms.forEach(a=>a.rotation.x=-1.25);u.arms[0].rotation.z=k;u.arms[1].rotation.z=-k}
function guitar(){const g=new THREE.Group();const bm=lamb(0xd99a5a);
  const b1=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.09,20),bm);b1.rotation.x=Math.PI/2;g.add(b1);
  const b2=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.09,20),bm);b2.rotation.x=Math.PI/2;b2.position.x=0.22;g.add(b2);
  const hole=new THREE.Mesh(new THREE.CircleGeometry(0.06,16),basic(0x3a2010));hole.position.set(0.08,0,0.047);g.add(hole);
  const nk=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.05,0.04),lamb(0x6a4020));nk.position.set(0.6,0,0);g.add(nk);
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.08,0.04),lamb(0x4a2a14));hd.position.set(0.9,0,0);g.add(hd);return g}
function candle(){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.14,10),lamb(0xfff6e0));g.add(c);
  const f=new THREE.Mesh(new THREE.SphereGeometry(0.022,8,6),basic(0xffd27a));f.scale.y=1.6;f.position.y=0.1;g.add(f);
  const gl=glowSprite('rgba(255,200,120,1)',0.55);gl.position.y=0.1;g.add(gl);g.userData.f=f;g.userData.gl=gl;return g}
function balloon(scene,x,y,z,col){const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,20,16),smooth(col));b.scale.y=1.18;b.position.set(x,y,z);scene.add(b);
  const s=new THREE.Mesh(new THREE.CylinderGeometry(0.004,0.004,0.9,4),lamb(0xffffff));s.position.set(x,y-0.7,z);scene.add(s);return b}
function cake(n=3){const g=new THREE.Group();const a=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.16,24),lamb(0xfff3e8));a.position.y=0.08;g.add(a);
  const cr=new THREE.Mesh(new THREE.TorusGeometry(0.21,0.025,8,24),lamb(0xff9fb8));cr.rotation.x=Math.PI/2;cr.position.y=0.16;g.add(cr);
  const st=new THREE.Mesh(new THREE.CylinderGeometry(0.215,0.215,0.012,24),lamb(0xff8fa8));st.position.y=0.165;g.add(st);
  const fl=[];for(let i=0;i<n;i++){const c=candle();c.scale.setScalar(0.7);const a2=i/n*Math.PI*2;c.position.set(Math.cos(a2)*0.1,0.21,Math.sin(a2)*0.1);g.add(c);fl.push(c)}
  g.userData.fl=fl;return g}
function bannerMesh(text,w,h,bg,fg){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({transparent:true,map:canvasTex(Math.round(w*300),Math.round(h*300),(x,W2,H2)=>{
  const n=9;for(let i=0;i<n;i++){x.fillStyle=i%2?bg:'#ffffff';x.beginPath();x.moveTo(i*W2/n,0);x.lineTo((i+1)*W2/n,0);x.lineTo((i+0.5)*W2/n,H2*0.95);x.closePath();x.fill()}
  x.fillStyle=fg;x.font=`900 ${H2*0.42}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=H2*0.08;x.strokeStyle='#ffffff';x.strokeText(text,W2/2,H2*0.36);x.fillText(text,W2/2,H2*0.36)})}))}
function bulbs(scene,x0,x1,y,z,sag=0.25){const a=[];for(let i=0;i<=14;i++){const k=i/14;const b=glowSprite(['rgba(255,220,140,1)','rgba(255,170,190,1)','rgba(170,230,200,1)'][i%3],0.32);b.position.set(x0+(x1-x0)*k,y-Math.sin(k*Math.PI)*sag,z);scene.add(b);a.push(b)}return a}
function tableCloth(scene,x,z,w,d,hh,col=0xffffff,top=0xffd6e0){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),lamb(col));b.position.y=hh/2;g.add(b);
  const t=new THREE.Mesh(new THREE.BoxGeometry(w+0.04,0.03,d+0.04),lamb(top));t.position.y=hh+0.01;g.add(t);
  const hem=new THREE.Mesh(new THREE.BoxGeometry(w+0.02,0.1,d+0.02),lamb(top));hem.position.y=0.05;g.add(hem);g.position.set(x,0,z);scene.add(g);contact(scene,x,z,w*0.6,d*0.6);return g}
function bagMesh(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.3,0.16),lamb(0xf2e2c4));b.position.y=-0.1;g.add(b);
  [[-0.09,0.17,0.45],[0.03,0.21,-0.15],[0.11,0.15,0.3]].forEach(([x,y,rz])=>{const f=bungeo();f.scale.setScalar(1.25);f.rotation.set(0,0,Math.PI/2+rz);f.position.set(x,y,0.03);g.add(f)});
  const st=[0,1,2].map(i=>{const s=glowSprite('rgba(255,255,255,1)',0.2);s.material.opacity=0.5;g.add(s);return s});g.userData.steam=st;
  const l=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.1),new THREE.MeshBasicMaterial({map:canvasTex(140,100,(x,w,h)=>{x.fillStyle='#fff5e0';x.fillRect(0,0,w,h);x.fillStyle='#b8541a';x.font=`900 34px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('TAIYAKI',w/2,h/2)})}));l.scale.setScalar(1.7);l.position.set(0,-0.1,0.082);g.add(l);return g}
function steamBag(bg,t){bg.userData.steam.forEach((s,i)=>{const k=(t*0.6+i/3)%1;s.position.set(-0.08+i*0.08+Math.sin(k*6+i)*0.02,0.2+k*0.3,0.02);s.material.opacity=0.55*(1-k);s.scale.setScalar(0.12+k*0.15)})}
function bungeo(){const g=new THREE.Group();const m=lamb(0xd9963a),d=lamb(0xb8762a);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.1,16,12),m);b.scale.set(1.45,0.85,0.4);g.add(b);
  const tl=new THREE.Mesh(new THREE.ConeGeometry(0.075,0.11,4),m);tl.rotation.z=Math.PI/2;tl.position.x=-0.17;tl.scale.z=0.4;g.add(tl);
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.006,4,8,Math.PI),d);l.position.set(-0.03+i*0.045,0,0.04);l.rotation.z=-Math.PI/2;g.add(l)}
  const e=new THREE.Mesh(new THREE.SphereGeometry(0.013,8,6),basic(0x3a2010));e.position.set(0.1,0.02,0.04);g.add(e);return g}
function confetti(scene,n,r,o={}){const a=[];const cols=[0xff8fa8,0x9df2c8,0xffd84d,0x9cc9ff,0xc9a8ff];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.07,0.04),new THREE.MeshBasicMaterial({color:cols[i%5],side:THREE.DoubleSide}));
  scene.add(m);a.push({m,x:(r()-0.5)*(o.w||4),z:(o.z||0)+(r()-0.5)*2,v:0.4+r()*0.6,ph:r()*6,y0:(o.y||3.2)+r()*0.8})}
  return (t,t0)=>a.forEach(q=>{const lt=t-t0;q.m.visible=lt>0;if(lt<=0)return;q.m.position.set(q.x+Math.sin(lt*2+q.ph)*0.15,q.y0-lt*q.v,q.z);q.m.rotation.set(lt*5+q.ph,lt*3,q.ph)})}
function guestPerson(r,i){const p=makePerson(r,{});if(i%2){const h=p.userData.head;h.children[1].visible=false;hairBob(h,smoothM(pick(r,[0x2a2220,0x6b4a2f,0x4a3426])));p.userData.hip.children[0].scale.x=0.9}addShadow(p);return p}
function titleOut(tag,t1,t2,t,T0){const tout=clamp01((t-T0)/0.25);
  tag.style.transform=`translateX(-50%) scale(${pop(t/0.3)})`;tag.style.opacity=1-tout;
  t1.style.transform=`scale(${pop((t-0.1)/0.35)})`;t1.style.opacity=clamp01((t-0.1)/0.1)*(1-tout);
  t2.style.transform=`scale(${pop((t-0.35)/0.4)})`;t2.style.opacity=clamp01((t-0.35)/0.1)*(1-tout)}

// ---------- S0: 100일 카페 이벤트 → ISFP 테이블 밑으로 스르륵 (타이틀) ----------
S[0]=()=>{
  const r=rng(3001);
  bgEl.style.background='linear-gradient(#2c2236,#4a3550 60%,#5c4256)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xffd8b8,ground:0x3a2a30,hemi:0.95,dir:0.55,sun:0xffc8a0,dpos:[2,8,6]});
  niceRoom(scene,{wall:'#b98f7c',wacc:'rgba(255,230,210,0.18)',pat:'dot',floor:'#8a6248',wz:-2.2,wains:0x8a5a50});
  const bn=bannerMesh('ISFP ♥ DAY 100',2.4,0.6,'#ff8fa8','#a8304e');bn.position.set(-0.1,2.75,-2.15);scene.add(bn);
  const bl=bulbs(scene,-2.4,2.2,3.2,-2.1,0.2);
  [[-1.7,2.3,-1.9,0xff8fa8],[-1.4,2.55,-2.0,0x9df2c8],[1.5,2.4,-1.9,0xffd84d],[1.8,2.15,-2.0,0xff8fa8]].forEach(([x,y,z,c])=>balloon(scene,x,y,z,c));
  pendant(scene,0.6,3.1,-0.1);
  tableCloth(scene,0.45,1.25,1.0,0.7,0.72);
  const ck=cake(3);ck.position.set(0.78,0.74,1.25);ck.scale.setScalar(0.9);scene.add(ck);
  const Wm=mkW();Wm.position.set(0.45,0,0.62);sitPose(Wm);Wm.userData.hip.position.y=0.56;scene.add(Wm);
  const E=mkE();E.position.set(-0.75,0,1.45);E.rotation.y=0.75;scene.add(E);
  const gt=guitar();gt.position.set(-0.32,0.28,0.24);gt.rotation.set(0,0,0.45);gt.scale.setScalar(0.95);E.userData.hip.add(gt);
  const guests=[];const gx=[-1.6,-0.95,-0.25,1.25,1.85,-1.3,0.5,1.55];
  gx.forEach((x,i)=>{const p=guestPerson(r,i);const back=i>=5;p.position.set(x,0,back?-1.75:-1.1-(i%2)*0.2);p.rotation.y=(0.55-x)*-0.12;scene.add(p);
    const c=candle();holdObj(p,1,c,-0.66,0.08);guests.push({p,c,ph:r()*6})});
  const notes=[0,1,2].map(i=>{const s=textSprite(['♪','♫','♪'][i],70,'#ffe08a',0.005);scene.add(s);return s});
  const hearts=sprinkleHearts(scene,6,r,{x:0.45,z:0.6,w:0.9,col:'#ff8fb3',size:0.005});
  const hide=bW('…Just us next time?',{fs:62,size:0.0019});hide.position.set(0.4,1.42,1.75);hide.material.depthTest=false;hide.renderOrder=10;scene.add(hide);
  const dots=bW('……',{fs:72,size:0.0026});scene.add(dots);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const [tag,t1,t2]=titleUI();
  const ch=chip('Clapped: 23 · Wants to hide: 1',230);ch.style.fontSize='46px';
  const C1=capAt(0,1),C2=capAt(0,2),C3=capAt(0,3),SINK=C3+0.15,CH=C3+1.0,HB=C3+1.6;
  ev(0,0.0,'clap',1);ev(0,0.05,'strum',1);ev(0,1.4,'strum',0.9);ev(0,C1+0.2,'clap',1.2);ev(0,C1+0.3,'strum',1);ev(0,C1+1.8,'strum',0.9);ev(0,C2,'sparkle',0.8);ev(0,C2+0.3,'clap',1);
  ev(0,SINK,'slide',1);ev(0,CH,'ping');ev(0,HB,'pop',0.7);
  return t=>{
    titleOut(tag,t1,t2,t,C1-0.35);
    bl.forEach((b,i)=>b.material.opacity=0.7+0.3*Math.sin(t*4+i));
    guests.forEach((q,i)=>{const u=q.p.userData;const clap=t>C1&&t<SINK+0.6;
      if(clap)clapPose(q.p,t,q.ph);else{standPose(q.p);u.arms[1].rotation.x=-1.0;u.arms[0].rotation.x=-0.2+Math.sin(t*3+q.ph)*0.1}
      q.c.visible=!clap;q.c.userData.f.scale.y=1.6+Math.sin(t*20+i)*0.3;u.head.rotation.z=Math.sin(t*2+q.ph)*0.06});
    // ENFJ: 기타 치며 노래
    const eu=E.userData;eu.arms[1].rotation.x=-0.75+Math.sin(t*14)*0.25;eu.arms[1].rotation.z=0.35;eu.arms[0].rotation.x=-1.15;eu.arms[0].rotation.z=-0.55;eu.head.rotation.z=Math.sin(t*3)*0.08;eFace(E,t%1.2<0.6?'oh':'smile');
    notes.forEach((s,i)=>{const k=((t*0.6)+i/3)%1;s.position.set(-0.5+Math.sin(k*6+i)*0.25,1.9+k*1.0,0.6);const kk=Math.sin(k*Math.PI);s.scale.set(s.userData.base[0]*kk,s.userData.base[1]*kk,1)});
    ck.userData.fl.forEach((c,i)=>c.userData.f.scale.y=1.5+Math.sin(t*18+i)*0.3);
    // ISFP: 행복 → 얼굴 빨개짐 → 테이블 밑으로
    const wu=Wm.userData;
    wFace(Wm,t>C2&&t<SINK?'smile':(t>=SINK?'puff':'smile'));wu.ck.forEach(c=>c.scale.setScalar(t>C2-0.2?1.6+Math.sin(t*8)*0.15:1.1));
    wu.arms.forEach(a=>a.rotation.x=t<SINK?-1.3:-2.2);wu.arms[0].rotation.z=t<SINK?0.35:0.6;wu.arms[1].rotation.z=t<SINK?-0.35:-0.6;
    const sk=ease((t-SINK)/1.0);const peek=t>HB-0.3?ease((t-HB+0.3)/0.4)*0.18:0;Wm.position.y=-sk*1.12+peek;
    updHearts(hearts,t,C2,1.7,0.8);hearts.forEach(q=>{if(t>SINK)q.h.visible=false});
    dots.position.set(0.45,1.8-sk*0.9,0.6);scaleBubble(dots,t>SINK-0.3&&t<SINK+0.5?pop((t-SINK+0.3)/0.2):0);
    scaleBubble(hide,t>HB?pop((t-HB)/0.25):0);
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    const zk=ease((t-SINK)/1.2);
    cam.position.set(-0.1+zk*0.25,1.6,6.6-t*0.05-zk*0.8);cam.lookAt(-0.1+zk*0.3,1.62-zk*0.1,0.0);
    caption(0,t);renderer.render(scene,cam);
  };
};

// ---------- S1: 칭찬 폭격 → "아 아니야~" → 밤에 이불 위에서 곱씹기 ----------
S[1]=()=>{
  const r=rng(3101);
  bgEl.style.background='linear-gradient(#9fd4ff,#dff0ff 60%,#f6fbff)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdff0ff,16,45);addLights(scene,{hemi:1.5,dir:1.15,dpos:[4,9,7]});
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,80),lamb(0xa9c89a));gr.rotation.x=-Math.PI/2;gr.position.z=-20;scene.add(gr);
  const path=new THREE.Mesh(new THREE.PlaneGeometry(3.2,80),new THREE.MeshLambertMaterial({map:(()=>{const t=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#ece2d0';x.fillRect(0,0,w,h);x.strokeStyle='rgba(120,100,80,0.25)';x.lineWidth=3;x.strokeRect(0,0,w,h)});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,80);return t})()}));
  path.rotation.x=-Math.PI/2;path.position.set(0,0.01,-20);scene.add(path);
  for(let z=6;z>-40;z-=3.2){tree(scene,-2.4,z,1.05,0x7cbf74);tree(scene,2.4,z-1.6,1.0,0xf2b8c8)}
  for(let i=0;i<6;i++){const b=makeBuilding(r,3,6+r()*6,3,{lit:0});b.position.set(-8+i*3.2,b.position.y,-34);scene.add(b)}
  const E=mkE();scene.add(E);const Wm=mkW();scene.add(Wm);
  const CM=['Your hair looks great','Love your voice','Your hands are so cute','Best smile ever'];
  const cb=CM.map(s=>{const b=bE(s,{fs:64,size:0.0021});scene.add(b);return b});
  const nb=[0,1,2,3].map(()=>{const b=bW('Oh, stop~',{fs:64,size:0.0021});scene.add(b);return b});
  // 밤 방
  const s2=new THREE.Scene();addLights(s2,{sky:0xb8c0ff,ground:0x302848,hemi:1.0,dir:0.5,sun:0xd8d8ff});
  niceRoom(s2,{wall:'#4a4f86',wacc:'rgba(255,255,255,0.08)',pat:'dot',floor:'#7a5a48',wz:-1.8});
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.1),new THREE.MeshBasicMaterial({map:canvasTex(260,220,(x,w,h)=>{x.fillStyle='#1c2250';x.fillRect(0,0,w,h);x.fillStyle='#fff0c0';x.beginPath();x.arc(w*0.7,h*0.35,26,0,7);x.fill();x.fillStyle='#fff';for(let i=0;i<14;i++){x.fillRect((i*53)%w,(i*37)%h,3,3)}x.strokeStyle='#fff';x.lineWidth=10;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()})}));
  win.position.set(-1.3,2.1,-1.78);s2.add(win);
  bed(s2,0.3,-0.4,0x9df2c8,1.9);
  const lamp=pendant(s2,1.7,2.6,-0.9,0xffd27a);
  const W2=mkW();W2.position.set(0.3,0.42,0.05);sitPose(W2);W2.userData.hip.position.y=0.56;s2.add(W2);
  const pil=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.38,0.2),smooth(0xffe0ea));pil.position.set(0,0.42,0.24);W2.userData.hip.add(pil);
  const rp=CM.slice(0,3).map((s,i)=>{const b=bE(s,{fs:60,size:0.0019});s2.add(b);return b});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200),cam2=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  const ch=chip('Outside: "stop" · Inside: 3 hrs replay',230);ch.style.fontSize='48px';
  const clk=chip('PM 11:00',330);
  const CT=[0.25,1.25,2.3,3.3],NOT=CT.map(x=>x+0.5),TB=LEAD+CAPT[1][1]+3.35,CH=TB+0.9;
  CT.forEach(x=>ev(1,x,'pop',0.7));NOT.forEach(x=>ev(1,x,'boing',0.55));ev(1,TB,'swoosh',0.8);ev(1,CH,'ping');ev(1,TB+0.4,'kick',0.8);ev(1,TB+1.0,'kick',0.8);ev(1,TB+1.6,'kick',0.8);
  return t=>{
    if(t<TB){
      const z=-t*1.15;E.position.set(-0.42,0,z);Wm.position.set(0.42,0,z);E.rotation.y=0.18;Wm.rotation.y=-0.12;
      walkPose(E,t*7.5,0.45);walkPose(Wm,t*7.5+1,0.4);eFace(E,'smile');
      let ci=-1;CT.forEach((x,i)=>{if(t>=x)ci=i});
      cb.forEach((b,i)=>{b.position.set(-0.3,2.12,z+0.1);scaleBubble(b,i===ci&&t<CT[i]+0.98?pop((t-CT[i])/0.2):0)});
      nb.forEach((b,i)=>{b.position.set(0.55,1.72,z+0.1);scaleBubble(b,i===ci&&t>NOT[i]?pop((t-NOT[i])/0.2):0)});
      const wu=Wm.userData;const inNo=ci>=0&&t>NOT[ci]&&t<NOT[ci]+0.5;
      if(inNo){wu.arms[1].rotation.x=-2.0;wu.arms[1].rotation.z=-0.3+Math.sin(t*28)*0.35;wu.head.rotation.y=Math.sin(t*20)*0.25}else wu.head.rotation.y=0;
      wFace(Wm,'puff');wu.ck.forEach(c=>c.scale.setScalar(1.3+Math.max(0,ci)*0.25));
      ch.style.opacity=0;clk.style.opacity=0;
      cam.position.set(0,1.5,z+5.0);cam.lookAt(0,1.85,z-1.2);
      caption(1,t);renderer.render(scene,cam);return}
    const lt=t-TB,wu=W2.userData;
    // 베개 끌어안고 발 동동 + 좌우로 흔들
    W2.rotation.y=Math.sin(lt*5)*0.18;wu.head.rotation.z=Math.sin(lt*5)*0.15;wu.legs.forEach((l,i)=>l.rotation.x=-Math.PI/2+Math.sin(lt*16+i*Math.PI)*0.35);
    wu.arms.forEach(a=>{a.rotation.x=-1.4});wu.arms[0].rotation.z=0.55;wu.arms[1].rotation.z=-0.55;wFace(W2,'smile');wu.ck.forEach(c=>c.scale.setScalar(2.0+Math.sin(lt*6)*0.2));
    rp.forEach((b,i)=>{const s=0.25+i*0.32;b.position.set(0.3+[-0.35,0.35,-0.2][i],2.05+i*0.33+Math.sin(lt*2+i)*0.03,0.1);scaleBubble(b,pop((lt-s)/0.25))});
    const hr=Math.min(2,Math.floor(lt/0.55)),mm=['11:00','12:00','1:00','2:00'][Math.min(3,Math.floor(lt/0.5))];clk.textContent=(mm==='11:00'?'PM ':'AM ')+mm;chipPop(clk,lt,0);
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    cam2.position.set(0.3,1.55,4.6-lt*0.15);cam2.lookAt(0.3,1.95,-0.4);
    caption(1,t);renderer.render(s2,cam2);
  };
};

// ---------- S2: 3년 단골 소품샵 → ENFJ 5분 만에 사장님이랑 맞팔 + 서비스 ----------
S[2]=()=>{
  const r=rng(3201);
  const scene=new THREE.Scene();addLights(scene,{hemi:1.5,dir:1.05,dpos:[3,9,7]});
  bgEl.style.background='linear-gradient(#f4e6d8,#fbf3ea)';
  niceRoom(scene,{wall:'#f7ecdf',wacc:'rgba(220,180,150,0.25)',pat:'stripe',floor:'#c99f7a',wz:-1.8,wains:0xe8d2bc});
  shopSign(scene,'Garden Gifts',-0.6,2.75,-1.75,2.2,'#9df2c8','#1f6b4a');
  // 선반 + 소품
  for(const sx of[-2.2,-0.9]){for(const y of[0.8,1.35,1.9]){const sh=new THREE.Mesh(new THREE.BoxGeometry(1.15,0.05,0.4),lamb(0xffffff));sh.position.set(sx,y,-1.55);scene.add(sh);
    for(let i=0;i<4;i++){const k=r();const x=sx-0.42+i*0.28;const it=k<0.35?new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.16,12),lamb(pick(r,[0xfff0d0,0xffd6e0,0xd8f5e6]))):k<0.7?new THREE.Mesh(new THREE.BoxGeometry(0.16,0.2,0.05),lamb(pick(r,[0xffc9d9,0xc9e8ff,0xfff0a8,0xd9f7e6]))):new THREE.Mesh(new THREE.SphereGeometry(0.08,12,10),lamb(pick(r,[0xffb8c8,0xffe08a,0xb8e0ff])));
      it.position.set(x,y+0.11,-1.5);scene.add(it)}}}
  for(const [x,c] of [[-2.9,0xe8a0b0],[1.9,0xf2d08a]]){const v=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.14,0.4,12),lamb(0xd8e8f0));v.position.set(x,0.2,-1.3);scene.add(v);
    for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),lamb(c));f.position.set(x+(i-2)*0.06,0.6+(i%2)*0.1,-1.3);scene.add(f)}}
  
  // 계산대 + 사장님
  const ct=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.95,0.6),lamb(0xb88a62));ct.position.set(1.2,0.475,-0.85);scene.add(ct);
  const ctt=new THREE.Mesh(new THREE.BoxGeometry(1.56,0.05,0.66),lamb(0xffffff));ctt.position.set(1.2,0.97,-0.85);scene.add(ctt);
  const cdl=candle();cdl.position.set(1.7,1.06,-0.8);scene.add(cdl);
  const O=guestPerson(rng(77),1);O.position.set(1.35,0,-1.45);O.rotation.y=-0.75;scene.add(O);
  const apron=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.5,0.02),lamb(0x7fb7c9));apron.position.set(0,0.24,0.17);O.userData.hip.add(apron);
  const E=mkE();E.position.set(0.0,0,-0.55);E.rotation.y=1.25;scene.add(E);
  const Wm=mkW();Wm.position.set(-1.05,0,-0.2);Wm.rotation.y=0.35;scene.add(Wm);
  const wc=candle();holdObj(Wm,1,wc,-0.62,0.1);
  const pE=phoneMesh(),pO=phoneMesh();holdObj(E,0,pE,-0.62,0.08);holdObj(O,1,pO,-0.62,0.08);
  const post=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.06,0.15),lamb(0xffd6e0));scene.add(post);
  const q1=bE('Wow, did you make this?',{fs:60,size:0.0021}),q2=makeBubble('Oh yes~! How did you know?',{bg:'#e6f4fb',fg:'#2a5a72',fs:60,size:0.0021});scene.add(q1);scene.add(q2);
  const fol=labelSprite('Followed ✔',{bg:'#ff8fa8',fg:'#fff',fs:64,size:0.0028});fol.center.set(0.5,0);scene.add(fol);
  const sv=labelSprite('Free postcard ♥',{bg:'#fff0a8',fg:'#8a5a00',fs:58,size:0.0024});sv.center.set(0.5,0);scene.add(sv);
  const wq=bW('…?',{fs:80,size:0.0028});wq.position.set(-1.05,1.8,-0.2);scene.add(wq);
  const hearts=sprinkleHearts(scene,5,r,{x:0.75,z:-1.0,w:1.2,col:'#ff8fb3',size:0.005});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  const ch1=chip('ISFP: 3 yrs a regular · 0 words',230);ch1.style.fontSize='46px';
  const ch2=chip('ENFJ: 5 min · follow + freebie',330);ch2.style.fontSize='50px';
  const C1=capAt(2,1),A1=1.3,Q1=C1+0.05,Q2=C1+1.25,FL=C1+2.2,SV=C1+3.3,WQ=C1+3.9,CH2=C1+4.4;
  ev(2,0.1,'bell',0.8);ev(2,A1,'ping');ev(2,Q1,'pop',0.7);ev(2,Q2,'pop',0.7);ev(2,Q2+0.3,'sparkle',0.6);ev(2,FL,'msg2',1);ev(2,FL+0.1,'ping',0.7);ev(2,SV,'swoosh',0.6);ev(2,SV+0.25,'sparkle',0.7);ev(2,WQ,'boing',0.7);ev(2,CH2,'ping');
  return t=>{
    const eu=E.userData,ou=O.userData,wu=Wm.userData;
    // ENFJ: 처음엔 구경 → 계산대로 다가가 수다
    const ak=ease((t-0.4)/1.0);E.position.set(-0.3+ak*0.4,0,-0.25-ak*0.35);E.rotation.y=0.6+ak*0.75;
    if(t>0.4&&t<1.4){walkPose(E,t*8,0.35)}else standPose(E);
    eFace(E,t>Q1&&t<Q1+1.0?'oh':'smile');
    if(t>Q1&&t<FL){eu.arms[1].rotation.x=-1.2+Math.sin(t*7)*0.25;eu.arms[1].rotation.z=-0.3}
    const phUp=t>FL-0.2&&t<SV;pE.visible=phUp;pO.visible=phUp;
    if(phUp){eu.arms[0].rotation.x=-1.5;ou.arms[1].rotation.x=-1.5}else{ou.arms[1].rotation.x=-0.3+Math.sin(t*2)*0.05}
    ou.head.rotation.z=t>Q2?Math.sin(t*5)*0.08:0;
    // 서비스 엽서: 사장님 → ENFJ 손
    const sk=ease((t-SV)/0.5);post.visible=t>SV-0.4;post.position.set(1.2-sk*0.75,1.02+Math.sin(sk*Math.PI)*0.25,-1.0+sk*0.3);
    if(t>SV)eu.arms[1].rotation.x=-1.0;
    q1.position.set(0.15,2.1,-0.6);scaleBubble(q1,t>Q1&&t<Q2+0.2?pop((t-Q1)/0.22):0);
    q2.position.set(0.9,2.15,-1.45);scaleBubble(q2,t>Q2&&t<FL?pop((t-Q2)/0.22):0);
    fol.position.set(0.75,2.05,-0.9);scaleBubble(fol,t>FL&&t<SV+0.2?pop((t-FL)/0.25):0);
    sv.position.set(0.55,2.0,-0.7);scaleBubble(sv,t>SV+0.1?pop((t-SV-0.1)/0.25):0);
    updHearts(hearts,t,Q2+0.2,1.7,0.8);
    // ISFP: 조용히 캔들 구경 → 둘을 보며 '…?'
    const turn=ease((t-WQ+0.3)/0.4);Wm.rotation.y=0.35+turn*0.9;wu.arms[1].rotation.x=-1.0;wu.head.rotation.z=t>WQ?0.2:Math.sin(t*1.5)*0.05;wFace(Wm,t>WQ?'oh':'smile');
    scaleBubble(wq,t>WQ?pop((t-WQ)/0.22):0);
    if(t>A1)chipPop(ch1,t,A1);else ch1.style.opacity=0;
    if(t>CH2)chipPop(ch2,t,CH2);else ch2.style.opacity=0;
    cam.position.set(0.15,1.55,5.4);cam.lookAt(0.15,1.85,-0.6);
    caption(2,t);renderer.render(scene,cam);
  };
};

// ---------- S3: 답장 '웅' 해석 메모 → '응.' 비상 → 12분 만에 현관 ----------
S[3]=()=>{
  bgEl.style.background='linear-gradient(#ffe3ea,#fff6f8)';
  const ph=el(`<div class="kphone" style="top:230px;height:960px"><div class="kscr"><div class="khd"><div class="kav" style="background:${C_W}"></div>ISFP ♥</div><div class="kms"></div></div></div>`);
  const ms=ph.querySelector('.kms');
  const add=(me,txt,big)=>{const d=document.createElement('div');d.className='krw'+(me?' me':'');d.innerHTML=(me?'':'<div class="kav" style="background:#9df2c8"></div>')+`<div class="kb" style="${big?'font-size:72px;font-weight:900;padding:16px 34px':''}">${txt}</div>`;d.style.transform='scale(0)';ms.appendChild(d);return d};
  const R=[[1,'What did you eat for lunch?'],[0,'yup hehe'],[1,'Walk after work?'],[0,'yup!'],[1,'Busy day?'],[0,'yup...']].map(([m,s])=>add(m,s));
  const last=add(1,'How was your day?'),eung=add(0,'k.',true);
  const memo=el(`<div class="check" style="left:110px;top:300px;width:860px;padding:30px 44px;border:6px solid ${C_E}"><div class="ct" style="font-size:48px;color:#a8304e">ISFP reply decoder <span>ENFJ notes</span></div></div>`);
  const ML=[['yup hehe','happy','#2a8a5a'],['yup!','excited','#2a8a5a'],['yup...','tired','#8a6a2a'],['k.','ALERT','#e2455a']].map(([a,b,c])=>{const d=document.createElement('div');d.className='ln';d.style.cssText='font-size:56px;padding:12px 0;gap:26px';
    d.innerHTML=`<b style="width:290px;color:#333">${a}</b><span>→</span><b style="color:${c}">${b}</b>`;memo.appendChild(d);return d});
  const siren=el(`<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,rgba(255,60,80,0) 30%,rgba(255,40,60,.55));pointer-events:none"></div>`);
  const alarm=el(`<div class="out" style="position:absolute;left:0;right:0;top:560px;text-align:center;font-size:170px;color:#ff5a6e">ALERT!!</div>`);
  // 3D: 밤길 달리기 / 현관
  const sA=new THREE.Scene();sA.fog=new THREE.Fog(0x2a3068,10,40);addLights(sA,{sky:0xc8d0ff,ground:0x404060,hemi:1.6,dir:0.9,sun:0xffe8d0,dpos:[1,6,10]});
  const r=rng(3301);const gA=new THREE.Mesh(new THREE.PlaneGeometry(40,80),lamb(0x5b5f68));gA.rotation.x=-Math.PI/2;gA.position.z=-20;sA.add(gA);
  for(const s of[-1,1])for(let z=4;z>-40;z-=5){streetLamp(sA,s*2.6,z);const g=glowSprite('rgba(255,230,170,1)',2);g.position.set(s*2.6,3.25,z);sA.add(g)}
  for(const s of[-1,1]){let z=6;while(z>-40){const b=makeBuilding(r,3,5+r()*7,4,{lit:0.5,wall:'#5d6585'});b.position.set(s*5.2,b.position.y,z);sA.add(b);z-=4.4}}
  const E=mkE();sA.add(E);const bag=bagMesh();holdObj(E,1,bag,-0.62,0.1);
  const sB=new THREE.Scene();addLights(sB,{hemi:1.3,dir:0.9,dpos:[2,8,6],sun:0xfff0d8});
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,10),lamb(0xbfb8ac));fl.rotation.x=-Math.PI/2;sB.add(fl);
  const wl=new THREE.Mesh(new THREE.BoxGeometry(12,4,0.2),lamb(0xe8e2d8));wl.position.set(0,2,-0.6);sB.add(wl);
  const hole=new THREE.Mesh(new THREE.PlaneGeometry(1.1,2.2),basic(0xfff1d8));hole.position.set(0.35,1.1,-0.49);sB.add(hole);
  const dg=new THREE.Group();dg.position.set(-0.2,0,-0.45);sB.add(dg);const dr=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.2,0.08),lamb(0x8a9ab8));dr.position.set(0.55,1.1,0);dg.add(dr);
  const kn=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),lamb(0xd8c070));kn.position.set(1.0,1.05,0.06);dg.add(kn);
  const num=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.2),new THREE.MeshBasicMaterial({map:canvasTex(160,80,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#333';x.font=`900 50px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('302',w/2,h/2)})}));num.position.set(-0.7,1.9,-0.49);sB.add(num);
  const Wm=mkW();Wm.position.set(0.35,0,-0.7);sB.add(Wm);
  const E2=mkE();E2.position.set(-0.6,0,0.55);E2.rotation.y=0.9;sB.add(E2);const bag2=bagMesh();holdObj(E2,1,bag2,-0.62,0.1);
  const bl2=labelSprite('Hot taiyaki',{bg:'#fff0a8',fg:'#8a5a00',fs:60,size:0.0021});bl2.center.set(0.5,0);sB.add(bl2);
  const pant=bE('huff… huff…',{fs:64,size:0.0023});pant.position.set(-0.7,1.98,0.55);sB.add(pant);
  const wq=bW('…How did you know?',{fs:64,size:0.0023});wq.position.set(0.5,1.82,-0.6);sB.add(wq);
  const camA=new THREE.PerspectiveCamera(50,W/H,0.1,200),camB=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  const ch=chip('1-letter reply · 12 min away',230);ch.style.fontSize='52px';const tm=chip('',330);
  const C1=capAt(3,1),C2=capAt(3,2),C3=capAt(3,3),RT=[0.3,0.85,1.4,1.95,2.5,3.0],RUN=C3-0.1,DOOR=C3+1.15,OPEN=DOOR+0.3,WQ=DOOR+1.0,CH=DOOR+1.6;
  RT.forEach((x,i)=>ev(3,x,i%2?'msg2':'msgJ',0.8));ML.forEach((d,i)=>ev(3,C1+0.25+i*0.45,'pop',0.6));ev(3,C2,'msg2',1.2);ev(3,C2+0.35,'alarm',1);ev(3,RUN,'whoosh_up',0.8);ev(3,RUN+0.1,'run',1);
  ev(3,DOOR,'dingdong',1);ev(3,OPEN,'door',0.9);ev(3,WQ,'pop',0.6);ev(3,CH,'ping');
  return t=>{
    if(t<RUN){
      ph.style.display='block';R.forEach((d,i)=>{d.style.transform=`scale(${pop((t-RT[i])/0.22)})`});
      last.style.display=t>C2-0.6?'flex':'none';last.style.transform=`scale(${pop((t-C2+0.6)/0.22)})`;
      eung.style.display=t>C2?'flex':'none';eung.style.transform=`scale(${pop((t-C2)/0.25)})`;
      const mIn=t>C1-0.1&&t<C2-0.7;memo.style.display=mIn||t>C2+0.3?'block':'none';memo.style.transform=`scale(${pop((t-C1+0.1)/0.3)})`;
      ML.forEach((d,i)=>{d.style.opacity=clamp01((t-C1-0.25-i*0.45)/0.1);d.style.background=i===3&&t>C2+0.3?'rgba(255,90,110,.18)':'none'});
      if(t>C2+0.3)memo.style.display='none';
      const sp=t>C2+0.35?(0.5+0.5*Math.sin((t-C2)*14)):0;siren.style.opacity=sp;alarm.style.opacity=t>C2+0.35?1:0;alarm.style.transform=`scale(${pop((t-C2-0.35)/0.25)*(1+0.05*Math.sin(t*20))})`;
      ch.style.opacity=0;tm.style.opacity=0;renderer.clear();caption(3,t);return}
    ph.style.display='none';memo.style.display='none';siren.style.opacity=0;alarm.style.opacity=0;
    if(t<DOOR){const lt=t-RUN;E.position.set(0,0,-6+lt*4.2);E.rotation.y=0;walkPose(E,lt*16,0.95);E.userData.hip.position.y+=0.04;eFace(E,'oh');
      tm.textContent='Arriving in '+Math.min(12,Math.floor(lt/0.11))+' min';chipPop(tm,lt,0);tm.style.top='330px';
      camA.position.set(0.6,1.4,E.position.z+3.6);camA.lookAt(0,1.4,E.position.z-1);ch.style.opacity=0;caption(3,t);renderer.render(sA,camA);return}
    tm.style.opacity=0;
    const ok=ease((t-OPEN)/0.5);dg.rotation.y=-ok*1.7;hole.visible=true;
    Wm.position.z=-0.7+ok*0.35;wFace(Wm,t>WQ?'oh':'frown');Wm.userData.eyes.forEach(e=>{});
    const eu=E2.userData;standPose(E2);eu.hip.position.y=0.8-Math.abs(Math.sin(t*6))*0.04;eu.arms[0].rotation.x=-0.2;const lift=ease((t-OPEN-0.2)/0.4);eu.arms[1].rotation.x=-0.5-lift*0.7;eu.arms[1].rotation.z=lift*0.15;eFace(E2,t>WQ+0.4?'smile':'oh');steamBag(bag2,t);steamBag(bag,t);
    {const wp=new THREE.Vector3();bag2.getWorldPosition(wp);bl2.position.set(wp.x,wp.y+0.28,wp.z+0.05)}scaleBubble(bl2,t>OPEN+0.5?pop((t-OPEN-0.5)/0.25):0);
    scaleBubble(pant,t<WQ?pop((t-DOOR-0.05)/0.22):0);scaleBubble(wq,t>WQ?pop((t-WQ)/0.25):0);
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    camB.position.set(-0.2,1.4,4.9-(t-DOOR)*0.15);camB.lookAt(-0.2,1.22,-0.2);
    caption(3,t);renderer.render(sB,camB);
  };
};

// ---------- S4: ENFJ 생일 "괜찮아!" → ISFP가 연 첫 파티 → 눈물 ----------
S[4]=()=>{
  const r=rng(3401);
  bgEl.style.background='linear-gradient(#1c1f3a,#2e3260)';
  // A: 혼자 소파
  const sA=new THREE.Scene();addLights(sA,{sky:0xc0c8ff,ground:0x404060,hemi:1.45,dir:0.8,sun:0xffe0b8,dpos:[2,6,8]});
  niceRoom(sA,{wall:'#565a86',wacc:'rgba(255,255,255,0.06)',pat:'stripe',floor:'#6a5040',wz:-1.6});
  sofa(sA,0,-0.6,0x8a9ac8,2.4);const lampA=pendant(sA,1.6,2.5,-0.6,0xffd27a);
  const E=mkE();E.position.set(0,0,-0.45);sitPose(E);E.userData.hip.position.y=0.62;sA.add(E);const pE=phoneMesh();holdObj(E,1,pE,-0.62,0.1);
  const pscr=labelSprite('No new notifications',{bg:'#2a2a33',fg:'#cfd6e6',fs:46,size:0.0018});pscr.center.set(0.5,0);sA.add(pscr);
  const cl=cloudSprite('…Everyone must be busy?','#c8ccd8',0.0016,'#4a4a5a');cl.position.set(0.75,1.55,-0.5);sA.add(cl);
    // B: 깜깜한 가게 → 불 켜짐 → 서프라이즈
  const sB=new THREE.Scene();addLights(sB,{hemi:1.35,dir:1.0,dpos:[2,8,6],sun:0xffe8d0});
  niceRoom(sB,{wall:'#ffe3d6',wacc:'rgba(255,255,255,0.4)',pat:'dot',floor:'#c89c74',wz:-2.0,wains:0xffc9b8});
  const bn=bannerMesh('HAPPY BIRTHDAY',2.6,0.6,'#ff8fa8','#a8304e');bn.position.set(0,2.75,-1.95);sB.add(bn);
  bulbs(sB,-2.4,2.4,3.25,-1.9,0.2);[[-1.8,2.3,-1.8,0xff8fa8],[-1.5,2.55,-1.85,0xffd84d],[1.6,2.4,-1.8,0x9df2c8],[1.9,2.15,-1.85,0xc9a8ff]].forEach(([x,y,z,c])=>balloon(sB,x,y,z,c));
  const guests=[];[-1.5,-0.8,-0.1,0.7,1.4,-1.15,0.35,1.1].forEach((x,i)=>{const p=guestPerson(r,i);p.position.set(x,0,i>=5?-1.55:-1.0-(i%2)*0.15);p.rotation.y=-x*0.1;sB.add(p);guests.push(p)});
  const Wm=mkW();Wm.position.set(0.45,0,0.1);Wm.rotation.y=-0.9;sB.add(Wm);const ck=cake(3);Wm.userData.hip.add(ck);ck.position.set(0,0.45,0.42);ck.scale.setScalar(1.25);
  const E2=mkE();E2.position.set(-1.6,0,0.6);E2.rotation.y=1.0;sB.add(E2);
  const sup=[0,1,2].map(i=>{const b=makeBubble('SURPRISE!',{bg:'#fff0a8',fg:'#8a5a00',fs:66,size:0.0023});sB.add(b);return b});
  const wsay=bW('…Thought you would like it.',{fs:62,size:0.0017});wsay.position.set(0.5,1.72,0.1);sB.add(wsay);
  const conf=confetti(sB,70,r,{w:5,z:-0.8});
  const dark=el(`<div style="position:absolute;inset:0;background:#05060c"></div>`);
  const camA=new THREE.PerspectiveCamera(50,W/H,0.1,100),camB=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  const c0=chip('ENFJ birthday · messages: 0',230);c0.style.fontSize='52px';
  const cc=chip('Calls ISFP made: 1',230);cc.style.fontSize='52px';const c2=chip('ISFP hosts first party ever',330);c2.style.fontSize='50px';
  const CB=capAt(4,1),C1=capAt(4,2),C2=capAt(4,3),OK=1.0,CL=CB,DOOR=C1,LT=C1+1.5,SAY=LT+1.4,CNT=C2,C2T=C2+1.3;
  ev(4,0.6,'tick',0.6);ev(4,2.2,'tick',0.6);ev(4,CL,'boing',0.5);ev(4,DOOR+0.1,'door',0.8);ev(4,LT,'switch',1);ev(4,LT+0.05,'popper',1);ev(4,LT+0.15,'cheer',1);ev(4,SAY,'pop',0.6);
  for(let i=0;i<8;i++)ev(4,CNT+0.1+i*0.12,'tick',0.7);ev(4,CNT+1.1,'ping');ev(4,CNT+0.5,'sniff',0.9);ev(4,C2T,'sparkle',0.7);
  return t=>{
    if(t<DOOR){dark.style.opacity=0;
      const eu=E.userData;const look=(t>0.5&&t<1.6)||(t>2.1&&t<3.2);eu.arms[1].rotation.x=look?-1.45:-0.7;eu.arms[0].rotation.x=-0.6;eFace(E,t>CL?'frown':'smile');eu.head.rotation.x=look?0.3:0;eu.head.rotation.z=t>CL?-0.12:0;
      pscr.position.set(0.35,1.5,0.1);scaleBubble(pscr,look?pop((t-(t>2.1?2.1:0.5))/0.2):0);
      scaleBubble(cl,t>CL?pop((t-CL)/0.3):0);cl.position.set(0.1,2.05+Math.sin(t*2)*0.03,-0.45);
      chipPop(c0,t,0.15);cc.style.opacity=0;c2.style.opacity=0;
      camA.position.set(0,1.45,3.6-t*0.08);camA.lookAt(0,1.35,-0.5);caption(4,t);renderer.render(sA,camA);return}
    c0.style.opacity=0;
    const lit=t>LT;dark.style.opacity=lit?Math.max(0,1-(t-LT)/0.12):(0.82);
    const lt=t-DOOR;
    E2.position.x=-1.6+ease(lt/1.0)*0.55;if(lt<1.0)walkPose(E2,lt*6,0.3);else standPose(E2);
    const eu=E2.userData;eFace(E2,t>CNT?'cry':(lit?'oh':'frown'));eTears(E2,t,t>CNT+0.2);
    if(lit&&t<CNT){eu.arms.forEach(a=>a.rotation.x=-0.5);eu.arms[0].rotation.z=-0.5;eu.arms[1].rotation.z=0.5}
    if(t>CNT){eu.arms[1].rotation.x=-2.3;eu.arms[1].rotation.z=0.3}
    guests.forEach((p,i)=>{if(lit&&t<LT+1.4){armUp(p,0,1);armUp(p,1,1);p.userData.hip.position.y=0.8+hop(t,LT+i*0.04,LT+0.4+i*0.04,0.12)}else if(lit)clapPose(p,t,i);else standPose(p)});
    sup.forEach((b,i)=>{b.position.set([-1.0,0.15,1.15][i],2.2+(i===1?0.22:0),-1.1);scaleBubble(b,lit&&t<LT+1.5?pop((t-LT-i*0.08)/0.22):0)});
    conf(t,LT);
    // ISFP: 케이크 들고 덜덜 + 빨간 볼
    const wu=Wm.userData;wu.arms.forEach(a=>a.rotation.x=-1.25);Wm.position.x=lit?Math.sin(t*40)*0.012:0;wFace(Wm,'puff');wu.ck.forEach(c=>c.scale.setScalar(2.0));
    ck.userData.fl.forEach((c,i)=>c.userData.f.scale.y=1.5+Math.sin(t*18+i)*0.3);
    scaleBubble(wsay,t>SAY&&t<CNT+0.2?pop((t-SAY)/0.25):0);
    if(t>CNT){cc.textContent='Calls ISFP made: '+Math.min(21,1+Math.floor((t-CNT)/0.045));chipPop(cc,t,CNT)}else cc.style.opacity=0;
    if(t>C2T)chipPop(c2,t,C2T);else c2.style.opacity=0;
    // 카메라: 문 쪽(ENFJ 등 뒤)에서 파티 정면 → 눈물 때 ENFJ 얼굴로
    const fk=ease((t-CNT)/0.7);
    const p0=[0.0,1.55,5.6],p1=[-0.15,1.6,3.9];const l0=[0,1.95,-0.6],l1=[-0.45,1.5,0.4];
    camB.position.set(p0[0]+(p1[0]-p0[0])*fk,p0[1]+(p1[1]-p0[1])*fk,p0[2]+(p1[2]-p0[2])*fk);camB.lookAt(l0[0]+(l1[0]-l0[0])*fk,l0[1]+(l1[1]-l0[1])*fk,l0[2]+(l1[2]-l0[2])*fk);
    caption(4,t);renderer.render(sB,camB);
  };
};

// ---------- S5: 1주년, 둘만 베란다 (질문 엔딩) ----------
S[5]=()=>{
  bgEl.style.background='linear-gradient(#121735,#28306a 60%,#3e3f7a)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a3068,14,40);addLights(scene,{sky:0x9aa8ff,ground:0x202040,hemi:1.2,dir:0.6,sun:0xd0d8ff});
  const r=rng(3501);stars(scene,220,r,{y0:4,h:22,z:-24,w:60});
  const moon=new THREE.Mesh(new THREE.CircleGeometry(1.0,24),basic(0xfff0c0));moon.position.set(-3.0,8.5,-22);scene.add(moon);const mg=glowSprite('rgba(255,240,190,1)',6);mg.position.copy(moon.position);scene.add(mg);
  for(let i=0;i<7;i++){const b=makeBuilding(r,3,4+r()*6,3,{lit:0.5,wall:'#3e4670'});b.position.set(-9+i*3,b.position.y-3,-12);scene.add(b)}
  const fl=new THREE.Mesh(new THREE.BoxGeometry(5,0.2,2.6),lamb(0xa89888));fl.position.set(0,-0.1,0);scene.add(fl);
  for(let x=-2.4;x<=2.41;x+=0.3){const b=new THREE.Mesh(new THREE.BoxGeometry(0.04,0.9,0.04),lamb(0xffffff));b.position.set(x,0.45,1.25);scene.add(b)}
  const rail=new THREE.Mesh(new THREE.BoxGeometry(5,0.06,0.08),lamb(0xffffff));rail.position.set(0,0.92,1.25);scene.add(rail);
  const bl=bulbs(scene,-2.4,2.4,2.4,-0.9,0.2);
  const tb=table(scene,0,-0.3,0.6,0.5,0.6,0xffffff);const ck=cake(1);ck.position.set(0,0.63,-0.3);ck.scale.setScalar(0.8);scene.add(ck);
  const E=mkE();E.position.set(-0.6,0,0.05);E.rotation.y=0.15;scene.add(E);
  const Wm=mkW();Wm.position.set(0.55,0,0.1);Wm.rotation.y=-0.15;scene.add(Wm);
  const hb=makeBubble('♥',{bg:'#ffe0f0',fg:'#e2557a',fs:80,size:0.0036});hb.position.set(0,1.85,0.1);scene.add(hb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:96px">Do you know any<br><span style="color:${C_E}">ENFJ</span>×<span style="color:${C_W}">ISFP</span><br>couples?</div><div class="end2 out" style="top:850px">Tag them in the comments!</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');const T2=capAt(5,1);
  ev(5,0.1,'pop',0.6);ev(5,0.45,'sparkle',0.5);ev(5,T2,'pop',0.6);
  return t=>{
    armUp(Wm,1,1);Wm.userData.arms[1].rotation.z=2.6+Math.sin(t*9)*0.35;Wm.userData.hip.position.y=0.8+Math.abs(Math.sin(t*6))*0.05;wFace(Wm,'smile');
    armUp(E,0,1);E.userData.arms[0].rotation.z=-2.5+Math.sin(t*7)*0.3;eFace(E,'smile');
    bl.forEach((b,i)=>b.material.opacity=0.7+0.3*Math.sin(t*4+i));ck.userData.fl.forEach(c=>c.userData.f.scale.y=1.5+Math.sin(t*18)*0.3);
    scaleBubble(hb,pop((t-0.4)/0.25));
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-T2)/0.3)})`;e2.style.opacity=clamp01((t-T2)/0.1);
    cam.position.set(0,1.4,6.0-t*0.12);cam.lookAt(0,2.25,0);
    renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
