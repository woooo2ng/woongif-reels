// ---------- 相性編 ISFP彼氏 × ISFP彼女 (일본어판, 한국판 대본 v2.4 기반) ----------
const S=[];
// 캐릭터: 웅이프 궁합편 표준 디자인(char3d.js — bigEyes, 여자 몸 0.8배·머리 1.4배)
// 여자 ISFP = 검정 턱선 단발 + 민트/흰 헤어핀, 흰 티 + 민트 가디건 + 연청 치마 / 남자 ISFP = 민트 후드 + 헤드폰(목), 갈색 곱슬, 베이지 바지
const skinMat=(c)=>new THREE.MeshLambertMaterial({color:c,emissive:0x2a1a10});
const smoothM=(c)=>new THREE.MeshLambertMaterial({color:c});
const SKIN_P=0xffe3cf;
function hideDefaultFace(h){h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;
  if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  h.children.filter(c=>c.geometry&&c.geometry.type==='TorusGeometry').forEach(c=>c.visible=false)}
function bigEyes(h,o={}){
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);
    if(o.lash){const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la)}
    if(o.brow){const br=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.016,0.012),basic(o.brow));br.position.set(sx*0.095,0.33,0.236);h.add(br)}
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;ck.userData.cheek=1;h.add(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm)}
function blush(p,k){p.userData.head.children.forEach(c=>{if(c.userData.cheek){c.material.opacity=0.75+0.25*k;c.scale.setScalar(1+0.6*k)}})}
function glassesOn(h){const gm=lamb(0x8a6a4a);for(const sx of[-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(0.065,0.011,8,24),gm);r.position.set(sx*0.095,0.25,0.258);h.add(r)}
  const br=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.011,0.011),gm);br.position.set(0,0.26,0.262);h.add(br)}
function hairBob(h,m,pin=true){
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(0.95,0.2,0.42);bang.position.set(0,0.385,0.145);h.add(bang);
  const bob=new THREE.Mesh(new THREE.SphereGeometry(0.268,40,24,Math.PI*0.82,Math.PI*1.36,0,Math.PI*0.78),m);bob.position.y=0.25;bob.scale.set(1.06,1,1.02);h.add(bob);
  if(pin){for(const [i,c] of [[0,0x7fe3b4],[1,0xffffff]].entries()){const b=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.025,0.025),smoothM(c[1]));b.position.set(0.13+i*0.02,0.43-i*0.045,0.18);b.rotation.z=-0.5;h.add(b)}}}
function hairCurly(h,m){
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.268,40,20,0,Math.PI*2,0,Math.PI*0.52),m);cap.position.y=0.26;cap.rotation.x=-0.3;h.add(cap);
  const r=rng(77);for(let i=0;i<22;i++){const a=r()*Math.PI*2,b=0.15+r()*0.9;const c=new THREE.Mesh(new THREE.SphereGeometry(0.065+r()*0.025,12,10),m);
    c.position.set(Math.cos(a)*Math.sin(b)*0.27,0.26+Math.cos(b)*0.27,Math.sin(a)*Math.sin(b)*0.27-0.02);if(c.position.z>0.12&&c.position.y<0.4)c.position.y=0.42;h.add(c)}}
function headphones(p){const u=p.userData;const m=lamb(0x3d4652);
  const band=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.03,8,24,Math.PI),m);band.position.set(0,0.66,0.0);band.rotation.x=Math.PI/2;band.rotation.z=Math.PI;u.hip.add(band);
  for(const sx of[-1,1]){const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,0.06,16),lamb(0xffffff));cup.rotation.z=Math.PI/2;cup.position.set(sx*0.2,0.66,0.06);u.hip.add(cup)}}
function hoodOn(u,col){const dk=new THREE.Color(col).multiplyScalar(0.88).getHex();
  const hd=new THREE.Mesh(new THREE.SphereGeometry(0.2,24,16),lamb(dk));hd.scale.set(1.25,0.75,0.7);hd.position.set(0,0.62,-0.17);u.hip.add(hd);
  const pk=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.13,0.02),lamb(dk));pk.position.set(0,0.12,0.17);u.hip.add(pk);
  for(const sx of[-1,1]){const st=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.16,0.02),lamb(0xffffff));st.position.set(sx*0.06,0.5,0.17);u.hip.add(st)}}
function cardigan(u,col,inner){const f=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.6,0.02),lamb(inner));f.position.set(0,0.32,0.165);u.hip.add(f);
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.018,8,6),lamb(0xffffff));b.position.set(0.1,0.5-i*0.15,0.168);u.hip.add(b)}}
function socks(p,col=0xffffff){p.userData.legs.forEach(l=>{l.children[1].material=lamb(col);l.children[1].scale.set(1,0.9,0.95)})}
function addShadow(p){const s=new THREE.Mesh(new THREE.CircleGeometry(0.36,24),shMat);s.rotation.x=-Math.PI/2;s.position.y=0.012;p.add(s);p.userData.sh=s}
function mkW(old=false){ // ISFP 여자
  const p=makePerson(rng(31),{shirt:old?0xa9cbbb:0x9df2c8,pants:SKIN_P,hair:0x1e1a1c});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(SKIN_P);h.children[0].geometry=new THREE.SphereGeometry(0.25,40,30);u.arms.forEach(a=>a.children[1].material=lamb(SKIN_P));
  h.children[1].visible=false;hideDefaultFace(h);u.hip.children[0].scale.x=0.9;
  bigEyes(h,{lash:true});
  if(old){hairBob(h,smoothM(0xeeeeee),false);const bun=new THREE.Mesh(new THREE.SphereGeometry(0.1,20,16),smoothM(0xeeeeee));bun.position.set(0,0.36,-0.25);h.add(bun);
    const pin=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.32,8),smoothM(0x5fc79a));pin.rotation.z=Math.PI/2;pin.position.set(0,0.37,-0.27);h.add(pin);glassesOn(h)}
  else hairBob(h,smoothM(0x1e1a1c));
  cardigan(u,0,0xffffff);
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,old?0.34:0.36,old?0.7:0.36,16),lamb(old?0x8a9bb5:0xa9c8ea));skirt.position.y=old?-0.31:-0.14;u.hip.add(skirt);
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;addShadow(p);
  return p}
function mkM(old=false){ // ISFP 남자
  const p=makePerson(rng(42),{shirt:old?0xa9cbbb:0x7fe3b4,pants:old?0x8a8f9a:0xdcc8a6,hair:0x6b4a32});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(SKIN_P);h.children[0].geometry=new THREE.SphereGeometry(0.25,40,30);u.arms.forEach(a=>a.children[1].material=lamb(SKIN_P));
  hideDefaultFace(h);bigEyes(h,{brow:old?0xcccccc:0x4a3426});h.children[1].visible=false;
  if(old){const side=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,24,Math.PI*0.75,Math.PI*1.5,Math.PI*0.32,Math.PI*0.3),smoothM(0xf2f2f2));side.position.y=0.25;h.add(side);
    for(let i=0;i<2;i++){const w=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.008,0.01),basic(0xd9a88a));w.position.set(0,0.38+i*0.03,0.232);h.add(w)}glassesOn(h);cardigan(u,0,0xffffff)}
  else{hairCurly(h,smoothM(0x6b4a32));hoodOn(u,0x7fe3b4);headphones(p)}
  addShadow(p);return p}
function holdObj(p,side,obj,y=-0.62,z=0.12){obj.position.set(0,y,z);p.userData.arms[side].add(obj);return obj}
function phoneMesh(){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(0.16,0.3,0.03),lamb(0x2a2a33)));const s=new THREE.Mesh(new THREE.PlaneGeometry(0.13,0.26),basic(0xbfe8ff));s.position.z=0.017;g.add(s);return g}
function cloudSprite(text,tint,size,fg='#4a4a5a'){
  const fs=60;const c=document.createElement('canvas'),ctx=c.getContext('2d');ctx.font=`900 ${fs}px ${FONT}`;
  const tw=ctx.measureText(text).width;const w=Math.max(280,tw+130),h=210;c.width=w+20;c.height=h+20;ctx.translate(10,10);
  const puffs=[[0.15,0.6,0.34],[0.32,0.38,0.4],[0.5,0.34,0.42],[0.68,0.36,0.42],[0.86,0.58,0.34],[0.5,0.66,0.38],[0.28,0.7,0.3],[0.72,0.72,0.3]];
  ctx.fillStyle='rgba(0,0,0,0.18)';for(const[a,b,r2]of puffs){ctx.beginPath();ctx.arc(a*w,b*h+6,r2*h,0,7);ctx.fill()}
  ctx.fillStyle=tint;for(const[a,b,r2]of puffs){ctx.beginPath();ctx.arc(a*w,b*h,r2*h,0,7);ctx.fill()}
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${fs}px ${FONT}`;ctx.fillText(text,w/2,h*0.55);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.center.set(0.5,0);s.scale.set(c.width*size,c.height*size,1);s.userData.base=[c.width*size,c.height*size];return s}
function drop(){const d=new THREE.Mesh(new THREE.SphereGeometry(0.06,10,8),new THREE.MeshBasicMaterial({color:0x8fd3ff}));d.scale.set(0.8,1.3,0.8);return d}
function bed(scene,x,z,col=0x9df2c8,w=1.9){const g=new THREE.Group();const fr=new THREE.Mesh(new THREE.BoxGeometry(w,0.4,2.3),lamb(0xb08a62));fr.position.y=0.2;g.add(fr);
  const mat=new THREE.Mesh(new THREE.BoxGeometry(w-0.06,0.18,2.2),lamb(0xfffaf2));mat.position.y=0.49;g.add(mat);
  const bl=new THREE.Mesh(new THREE.BoxGeometry(w-0.02,0.1,1.2),lamb(col));bl.position.set(0,0.6,0.5);g.add(bl);
  for(const sx of[-0.45,0.45]){const pil=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.14,0.4),lamb(0xffffff));pil.position.set(sx*w/1.9,0.65,-0.85);g.add(pil)}
  const hb=new THREE.Mesh(new THREE.BoxGeometry(w,1.0,0.12),lamb(0x9a7552));hb.position.set(0,0.7,-1.15);g.add(hb);
  g.position.set(x,0,z);scene.add(g);contact(scene,x,z,1.2,1.4);return g}
// 눕히기: wrapper 그룹(dir 0 = 머리가 -z, π = 머리가 +z), 얼굴은 위로
function lie(scene,p,x,y,z,dir=0){const g=new THREE.Group();g.rotation.y=dir;g.position.set(x,y,z);p.rotation.x=-Math.PI/2;p.position.set(0,0,0);if(p.userData.sh)p.userData.sh.visible=false;g.add(p);scene.add(g);return g}
const bM=(txt,o={})=>makeBubble(txt,{...MB,fs:o.fs||64,size:o.size||0.0036});
const bW=(txt,o={})=>makeBubble(txt,{...WB,fs:o.fs||64,size:o.size||0.0036});
function titleUI(){
  ui.innerHTML=`<div class="tag">What if</div><div class="title1 out" style="font-size:140px;top:330px;letter-spacing:-4px"><span style="color:${C_M}">ISFP</span>×<span style="color:${C_W}">ISFP</span></div><div class="title2 out" style="font-size:112px;top:510px;color:#fff">were a couple?</div>`;
  return [ui.querySelector('.tag'),ui.querySelector('.title1'),ui.querySelector('.title2')]}
function canvasLive(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return {c,x:c.getContext('2d'),t}}
function utilityPole(scene,x,z){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.13,5.2,10),lamb(0x9a958c));p.position.set(x,2.6,z);scene.add(p);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.07,0.07),lamb(0x7a756c));arm.position.set(x,4.6,z);scene.add(arm);
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.45,10),lamb(0x8f9aa0));tr.position.set(x+0.25,4.0,z+0.12);scene.add(tr);
  for(const dy of[0,0.25]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,40,4),basic(0x2a2a30));w.rotation.z=Math.PI/2;w.position.set(0,4.55+dy,z);scene.add(w)}
  contact(scene,x,z,0.3)}
function shopFront(scene,x,z,w,h,wall,sign,signBg,signFg,awn){const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.6),lamb(wall));b.position.y=h/2;g.add(b);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(w*0.62,1.3),new THREE.MeshBasicMaterial({color:0xffe7b8}));win.position.set(-w*0.12,1.25,0.31);g.add(win);
  for(let i=0;i<3;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(0.05,1.3,0.04),lamb(0xffffff));f.position.set(-w*0.12-w*0.31+i*w*0.31,1.25,0.33);g.add(f)}
  const door=new THREE.Mesh(new THREE.PlaneGeometry(0.75,1.9),lamb(0x8a5a3a));door.position.set(w*0.32,0.95,0.31);g.add(door);
  if(awn){const t=canvasTex(256,64,(c,W2,H2)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#ffffff':awn;c.fillRect(i*32,0,32,H2)}});
    const a=new THREE.Mesh(new THREE.BoxGeometry(w*0.98,0.06,0.7),new THREE.MeshLambertMaterial({map:t}));a.position.set(0,2.2,0.55);a.rotation.x=0.35;g.add(a)}
  g.position.set(x,0,z);scene.add(g);
  if(sign)shopSign(scene,sign,x,h-0.35,z+0.32,Math.min(w*0.8,0.5+sign.length*0.36),signBg,signFg);return g}

// ---------- S0: 첫 데이트 — 같은 기둥 뒤에 둘 다 숨음 ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#bfe6ff,#e6f6ff 60%,#fff6ea)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.65,dir:1.2,dpos:[5,10,8]});
  const r=rng(2001);
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(80,40),lamb(0x8f949c));gr.rotation.x=-Math.PI/2;gr.position.z=8;scene.add(gr);
  sidewalk(scene,-0.2,80,6.4);
  shopFront(scene,-0.6,-3.2,4.6,3.4,0xf4e6d2,'SUNNY CAFE','#3d5a4a','#fff6e0','#7fc9a4');
  shopFront(scene,-5.4,-3.2,4.6,3.0,0xe9eef4,'BAKERY','#ffffff','#b0683a','#f2a46b');
  shopFront(scene,4.2,-3.2,4.2,3.6,0xf6e0e4,'FLOWERS','#ffffff','#c04a6e','#f3a5bb');
  utilityPole(scene,-3.2,1.9);vending(scene,2.6,-2.3,0);streetLamp(scene,3.4,1.6);
  pottedPlant(scene,-2.8,-2.5,1.1);pottedPlant(scene,1.7,-2.55,0.9,0xffffff);
  for(let i=0;i<6;i++){const b=makeBuilding(r,2.4,5+r()*3,1.5,{lit:0.1});b.position.set(-9+i*3.6,0,-6.5);scene.add(b)}
  // 기둥 (아케이드 기둥)
  const PX=0.2,PZ=0.3,PW=0.78;
  const pil=new THREE.Mesh(new THREE.BoxGeometry(PW,3.6,PW),lamb(0xe8e2d8));pil.position.set(PX,1.8,PZ);scene.add(pil);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(PW+0.12,0.16,PW+0.12),lamb(0xd5cec2));cap.position.set(PX,3.5,PZ);scene.add(cap);
  const base=new THREE.Mesh(new THREE.BoxGeometry(PW+0.1,0.18,PW+0.1),lamb(0xd5cec2));base.position.set(PX,0.09,PZ);scene.add(base);contact(scene,PX,PZ,0.7);
  const M=mkM();M.position.set(PX-PW/2-0.2,0,PZ);M.rotation.y=-Math.PI/2;scene.add(M);
  const Wm=mkW();Wm.position.set(PX+PW/2+0.17,0,PZ);Wm.rotation.y=Math.PI/2;scene.add(Wm);
  const phM=holdObj(M,1,phoneMesh(),-0.6,0.1),phW=holdObj(Wm,0,phoneMesh(),-0.6,0.1);
  const qM=bM('…!',{fs:80,size:0.0027}),qW=bW('…!',{fs:80,size:0.0027});scene.add(qM);scene.add(qW);
  const dr=drop();scene.add(dr);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const [tag,t1,t2]=titleUI();
  const dom=document.createElement('div');dom.innerHTML=`<div class="lchat"><div class="cht">‹ Emma</div><div class="rw me" id="m1"><div class="bb">Sorry! Running<br>a little late!</div><span class="tm">13:01</span></div><div class="rw" id="m2"><div class="av2" style="background:${C_W}"></div><div class="bb">Sorry! I might be<br>a little late too!</div><span class="tm">13:01</span></div></div>`;ui.appendChild(dom);
  const m1=dom.querySelector('#m1'),m2=dom.querySelector('#m2'),chat=dom.querySelector('.lchat');
  const ch=chip('',230);ch.style.fontSize='50px';
  const C1=capAt(0,1),C2=capAt(0,2),C3=capAt(0,3),C4=capAt(0,4),PK=C4+0.7;
  return t=>{
    const fo=1-clamp01((t-C1+0.3)/0.3);
    tag.style.transform=`translateX(-50%) scale(${pop(t/0.25)})`;tag.style.opacity=fo;
    t1.style.transform=`scale(${pop((t-0.05)/0.3)})`;t1.style.opacity=Math.min(clamp01((t-0.05)/0.08),fo);
    t2.style.transform=`scale(${pop((t-0.25)/0.35)})`;t2.style.opacity=Math.min(clamp01((t-0.25)/0.08),fo);
    // LINE
    const inChat=t>=C2-0.1&&t<C3+0.2;dom.style.display=inChat?'':'none';
    if(inChat){const o=1-ease((t-C3)/0.25);chat.style.opacity=Math.min(clamp01((t-C2+0.1)/0.15),o);chat.style.transform=`scale(${0.9+0.1*pop((t-C2+0.1)/0.25)})`;
      m1.style.opacity=clamp01((t-C2-0.25)/0.1);m1.style.transform=`scale(${0.6+0.4*pop((t-C2-0.25)/0.25)})`;
      const t2m=C2+1.3;m2.style.opacity=clamp01((t-t2m)/0.1);m2.style.transform=`scale(${0.6+0.4*pop((t-t2m)/0.25)})`}
    // 칩
    if(t<C1){ch.style.opacity=0}else if(t<C4+0.3){ch.textContent='1:00 PM · Date at 1:30';chipPop(ch,t,C1+0.1)}
    else{ch.textContent='30 min early · People who went in first: 0';chipPop(ch,t,C4+1.6)}
    // 포즈: 기둥에 등 붙이고 폰 보기 → 동시에 빼꼼
    const pk=ease((t-PK)/0.35);Wm.visible=t>=C4-0.05;
    const mu=M.userData,wu=Wm.userData;
    mu.arms[1].rotation.x=-1.3+0.9*pk;phM.rotation.x=0.5;wu.arms[0].rotation.x=-1.3+0.9*pk;phW.rotation.x=0.5;
    mu.head.rotation.x=0.3*(1-pk);wu.head.rotation.x=0.3*(1-pk);
    mu.head.rotation.y=0.5+0.9*pk;wu.head.rotation.y=-0.5-0.9*pk;
    M.position.z=PZ+0.55*pk;Wm.position.z=PZ+0.55*pk;M.position.x=PX-PW/2-0.2+0.12*pk;Wm.position.x=PX+PW/2+0.17-0.12*pk;
    M.rotation.y=-Math.PI/2+0.25*pk;Wm.rotation.y=Math.PI/2-0.25*pk;
    blush(M,pk);blush(Wm,pk);
    const qk=pop((t-PK-0.25)/0.25);qM.position.set(PX-0.62,2.3,PZ+0.75);qW.position.set(PX+0.62,2.05,PZ+0.75);scaleBubble(qM,qk);scaleBubble(qW,qk);
    // 땀방울 (숨어 있는 동안)
    const dt=((t-C3)%0.9)/0.9;dr.visible=t>C3&&t<PK;dr.position.set(PX-PW/2-0.38,2.05-dt*0.4,PZ+0.15);
    // 카메라: 타이틀(정면 넓게) → 남자만(기둥 왼쪽 클로즈업) → 뒤로 빠지며 둘 다
    let cp,lk;
    if(t<C1){cp=[-3.3,2.2,6.0-t*0.1];lk=[-0.3,1.4,0]}
    else if(t<C4){const k=ease((t-C1)/1.2);cp=[-0.8-1.6*k,1.85,4.6-1.2*k];lk=[PX-0.9,1.35,PZ]}
    else{const k=ease((t-C4)/0.7);cp=[-2.4+2.6*k,1.85+0.25*k,3.4+1.9*k];lk=[PX-0.9+0.9*k,1.35+0.15*k,PZ+0.3*k]}
    cam.position.set(...cp);cam.lookAt(...lk);
    caption(0,t);renderer.render(scene,cam);
  };
};

// ---------- S1: 노래방 — 마이크 핑퐁, 아무도 안 부름 → 연장 ----------
S[1]=()=>{
  bgEl.style.background='linear-gradient(#1d1540,#2e2160)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xc9b8ff,ground:0x3a2a5a,hemi:1.25,dir:0.8,sun:0xffe6f0,dpos:[2,8,8]});
  const r=rng(2101);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0x3a2f5c));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const wt=canvasTex(512,256,(x,w,h)=>{x.fillStyle='#2b2258';x.fillRect(0,0,w,h);for(let i=0;i<60;i++){x.fillStyle=['#ffd84d','#7fe3b4','#ff8fb3','#9fc5ff'][i%4];x.globalAlpha=0.7;const sx=(i*97)%w,sy=(i*53)%h;x.beginPath();x.arc(sx,sy,3+(i%3),0,7);x.fill()}});
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(14,6),new THREE.MeshLambertMaterial({map:wt}));wall.position.set(0,3,-1.8);scene.add(wall);
  for(const x of[-5,5]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(8,6),new THREE.MeshLambertMaterial({map:wt}));sw.position.set(x>0?3.6:-3.6,3,1);sw.rotation.y=x>0?-Math.PI/2:Math.PI/2;scene.add(sw)}
  // TV
  const tv=canvasLive(640,360);const tvf=new THREE.Mesh(new THREE.BoxGeometry(2.5,1.5,0.1),lamb(0x111118));tvf.position.set(0,2.75,-1.72);scene.add(tvf);
  const tvs=new THREE.Mesh(new THREE.PlaneGeometry(2.35,1.32),new THREE.MeshBasicMaterial({map:tv.t}));tvs.position.set(0,2.75,-1.66);scene.add(tvs);
  // LED 띠
  const led=new THREE.Mesh(new THREE.BoxGeometry(14,0.06,0.04),basic(0xff7fc8));led.position.set(0,4.3,-1.75);scene.add(led);
  // 소파(U자) + 테이블
  const sofa=lamb(0xd04a7a);const sb=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.45,0.8),sofa);sb.position.set(0,0.23,-0.6);scene.add(sb);
  const sbk=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.7,0.2),lamb(0xb83c69));sbk.position.set(0,0.65,-0.95);scene.add(sbk);
  for(const s of[-1,1]){const arm=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.45,1.8),sofa);arm.position.set(s*2.2,0.23,0.1);scene.add(arm)}
  const tb=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.08,0.9),lamb(0x2a2a36));tb.position.set(0,0.55,0.55);scene.add(tb);
  const tleg=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.5,0.7),lamb(0x22222c));tleg.position.set(0,0.27,0.55);scene.add(tleg);
  for(const[x,c] of [[-0.6,0xffd84d],[0.5,0x9fc5ff]]){const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.07,0.2,12),new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:0.85}));cup.position.set(x,0.69,0.55);scene.add(cup)}
  const tamb=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.035,8,20),lamb(0xffd84d));tamb.rotation.x=Math.PI/2;tamb.position.set(0.9,0.62,0.6);scene.add(tamb);
  const rem=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.04,0.5),lamb(0xeeeeee));rem.position.set(-0.1,0.61,0.45);rem.rotation.y=0.3;scene.add(rem);
  // 인터폰
  const ph=new THREE.Group();const pb=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.45,0.08),lamb(0xf0f0f0));ph.add(pb);const rc=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.38,0.08),lamb(0xdddddd));rc.position.set(-0.08,0,0.07);ph.add(rc);
  ph.position.set(1.5,1.55,-1.74);scene.add(ph);
  const ring=labelSprite('☎ FRONT DESK',{fs:46,size:0.0034,bg:'#fff',fg:'#333'});ring.position.set(0.65,1.85,-1.5);scene.add(ring);
  const ext=makeBubble('Want to extend?',{bg:'#ffffff',fg:'#333',fs:58,size:0.0032});ext.position.set(0.55,2.2,-1.0);scene.add(ext);
  // 둘
  const M=mkM();M.position.set(-0.55,0,-0.55);sitPose(M);M.rotation.y=0.25;scene.add(M);
  const Wm=mkW();Wm.position.set(0.55,0,-0.55);sitPose(Wm);Wm.rotation.y=-0.25;scene.add(Wm);
  const mic=new THREE.Group();const mh=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.025,0.32,10),lamb(0x222228));mic.add(mh);const mb=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,10),lamb(0x9a9aa8));mb.position.y=0.19;mic.add(mb);scene.add(mic);
  const bubs=[bM('You go first',{fs:60,size:0.003}),bW('No no, you go…',{fs:60,size:0.0026}),bM('No, really…',{fs:60,size:0.003}),bW('Nah, you…',{fs:60,size:0.003})];bubs.forEach(b=>scene.add(b));
  const eM=bM('…Extend.',{fs:62,size:0.003}),eW=bW('…Extend.',{fs:62,size:0.003});scene.add(eM);scene.add(eW);
  const fun=bW('That was fun…',{fs:60});scene.add(fun);
  const ballL=[];for(let i=0;i<5;i++){const g=glowSprite(['rgba(255,120,200,1)','rgba(120,220,255,1)','rgba(255,230,120,1)','rgba(150,255,190,1)','rgba(200,150,255,1)'][i],1.0);scene.add(g);ballL.push(g)}
  const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(0.22,1),new THREE.MeshLambertMaterial({color:0xdddddd,flatShading:true,emissive:0x333333}));ball.position.set(0,4.1,0.2);scene.add(ball);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('',230);ch.style.fontSize='50px';
  const C1=capAt(1,1),C2=capAt(1,2),END=LEAD+VOICE[1];
  const songs=[' Don\'t Stop Believin\'',' Sweet Caroline',' Mr. Brightside',' Bohemian Rhapsody',' Wonderwall',' Shallow',' Dancing Queen'];
  let lastN=-1;
  return t=>{
    const n=Math.min(24,1+Math.floor(Math.max(0,t-0.3)/((C2-0.5)/23)));
    if(n!==lastN){lastN=n;const x=tv.x;const g=x.createLinearGradient(0,0,640,360);g.addColorStop(0,'#3a2c8a');g.addColorStop(1,'#c04a8a');x.fillStyle=g;x.fillRect(0,0,640,360);
      x.fillStyle='rgba(255,255,255,.15)';for(let i=0;i<6;i++){x.beginPath();x.arc(80+i*110,300-(i%2)*40,40,0,7);x.fill()}
      x.fillStyle='#fff';x.font=`900 46px ${FONT}`;x.textAlign='left';x.fillText('♪ PLAYING',30,70);x.textAlign='right';x.fillStyle='#ffe36b';x.fillText(`#${n}`,610,70);
      x.textAlign='center';x.fillStyle='#fff';x.font=`900 50px ${FONT}`;x.fillText(songs[n%songs.length].trim(),320,190);
      x.font=`700 30px ${FONT}`;x.fillStyle='rgba(255,255,255,.8)';x.fillText('Singer: none',320,250);tv.t.needsUpdate=true}
    // 마이크 핑퐁
    const per=0.75,ph2=Math.max(0,t-0.3)/per,side=Math.floor(ph2)%2,fr=ph2%1;
    const toW=side===0;const mu=M.userData,wu=Wm.userData;
    const pm=new THREE.Vector3(-0.32,1.12,-0.15),pw=new THREE.Vector3(0.32,1.02,-0.15);
    const k=ease(clamp01((fr-0.35)/0.5));const a=toW?pm:pw,b=toW?pw:pm;
    const done=t>C2+0.2;
    if(!done){mic.position.lerpVectors(a,b,k);mic.position.y+=Math.sin(k*Math.PI)*0.15;mic.rotation.z=(toW?-1:1)*0.6}
    else{mic.position.set(0,0.64,0.65);mic.rotation.z=Math.PI/2}
    mu.arms[1].rotation.x=done?-0.9:(toW?-1.4+0.3*k:-0.9-0.5*k);wu.arms[0].rotation.x=done?-0.9:(toW?-0.9-0.5*k:-1.4+0.3*k);
    bubs.forEach((bb,i)=>{const t0=0.3+i*per*1.05;const on=t<C2-0.2;bb.position.set(i%2?0.42:-0.42,i%2?1.95:2.2,-0.4);scaleBubble(bb,on?pop((t-t0)/0.2)*(1-ease((t-t0-per*1.6)/0.2)):0)});
    // 미러볼
    ball.rotation.y=t*1.5;ballL.forEach((g,i)=>{const a2=t*0.9+i*1.26;g.position.set(Math.cos(a2)*2.6,2.4+Math.sin(a2*1.7)*1.0,-1.5+Math.sin(a2)*0.3)});
    // 인터폰 → 연장
    const rg=t>C2-0.1&&t<C2+1.6;ph.position.x=1.5+(rg?Math.sin(t*60)*0.015:0);scaleBubble(ring,rg?pop((t-C2+0.1)/0.2):0);
    scaleBubble(ext,pop((t-C2-0.1)/0.25)*(1-ease((t-C2-1.7)/0.2)));
    const ek=pop((t-C2-1.35)/0.25);eM.position.set(-0.45,2.2,-0.4);eW.position.set(0.45,1.92,-0.4);scaleBubble(eM,ek);scaleBubble(eW,ek);
    scaleBubble(fun,0);
    mu.head.rotation.y=done?0.6:0.35;wu.head.rotation.y=done?-0.6:-0.35;blush(M,0.5);blush(Wm,0.5);
    if(t<C1){ch.style.opacity=0}else{ch.textContent=t<C2+0.2?'Songs sung 0 · Songs played 24':'Songs sung 0 · Extensions 1';chipPop(ch,t<C2+0.2?t:t-C2-0.2,t<C2+0.2?C1+0.1:0)}
    cam.position.set(0.15,2.35,4.9-t*0.08);cam.lookAt(0.15,1.75,-0.5);
    caption(1,t);renderer.render(scene,cam);
  };
};

// ---------- S2: 여행 가자 → 숙소 87개 찜 → 3개월 뒤 동네 산책 ----------
S[2]=()=>{
  // A: 밤 공원 벤치
  const sA=new THREE.Scene();addLights(sA,{sky:0xa8b4ff,ground:0x203040,hemi:1.2,dir:0.7,sun:0xd8e0ff,dpos:[-3,8,6]});
  const r=rng(2201);stars(sA,160,r,{y0:5,h:20,z:-18,w:40});
  const gA=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(0x4a6a58));gA.rotation.x=-Math.PI/2;sA.add(gA);
  const moon=new THREE.Mesh(new THREE.CircleGeometry(0.8,24),basic(0xfff0c0));moon.position.set(-2.4,7.5,-14);sA.add(moon);
  for(const[x,z] of[[-2.8,-2],[2.9,-2.4],[-4.5,-5],[4.4,-5.5]])tree(sA,x,z,1.1,0x4f7f62);
  streetLamp(sA,2.0,-1.2);const lg=glowSprite('rgba(255,225,160,1)',2.2);lg.position.set(2.0,3.25,-1.2);sA.add(lg);
  const bench=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.08,0.55),lamb(0xb07a4a));seat.position.y=0.5;bench.add(seat);
  const bk=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.45,0.06),lamb(0xa06c3e));bk.position.set(0,0.85,-0.26);bench.add(bk);
  for(const x of[-0.9,0.9]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.5,0.5),lamb(0x3a3a44));l.position.set(x,0.25,0);bench.add(l)}sA.add(bench);contact(sA,0,0,1.2,0.5);
  const flies=[];for(let i=0;i<10;i++){const f=glowSprite('rgba(220,255,140,1)',0.25);sA.add(f);flies.push(f)}
  const MA=mkM();MA.position.set(-0.45,0,0);sitPose(MA);MA.rotation.y=0.2;sA.add(MA);
  const WA=mkW();WA.position.set(0.45,0,0);sitPose(WA);WA.rotation.y=-0.2;sA.add(WA);
  const phA=holdObj(WA,0,phoneMesh(),-0.6,0.1);
  const q1=bW('Let\'s take a trip!',{fs:58,size:0.0025}),q2=bM('Yes!!',{fs:70,size:0.0028});sA.add(q1);sA.add(q2);
  const sp=[];for(let i=0;i<6;i++){const s=textSprite('✦',90,'#fff6a8',0.0025);sA.add(s);sp.push(s)}
  const camA=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  // C: 낮 동네 (3개월 뒤)
  const sC=new THREE.Scene();addLights(sC,{hemi:1.7,dir:1.25,dpos:[5,10,6]});
  const rd=new THREE.Mesh(new THREE.PlaneGeometry(80,80),lamb(0x9a9ea6));rd.rotation.x=-Math.PI/2;sC.add(rd);
  sidewalk(sC,-1.0,80,2.6);
  for(let i=0;i<7;i++){const h=makeHouse(rng(300+i),{w:2.4,h:2.0+(i%3)*0.4,wall:[0xf6efe4,0xe8f0f6,0xf3e6ea,0xeef3e4][i%4],roof:[0x6a7a8a,0x8a5a4a,0x5a6a7a,0x7a6a5a][i%4]});h.position.set(-12+i*4,0,-5);sC.add(h);
    const fence=new THREE.Mesh(new THREE.BoxGeometry(3.2,0.9,0.12),lamb(0xd8d2c6));fence.position.set(-12+i*4,0.45,-3.2);sC.add(fence)}
  const kb=new THREE.Group();const kbd=new THREE.Mesh(new THREE.BoxGeometry(4.2,2.8,2),lamb(0xffffff));kbd.position.y=1.4;kb.add(kbd);
  for(const[y,c] of[[2.35,0x2aa36a],[2.15,0x4aa3e0],[1.95,0xf08a3a]]){const st=new THREE.Mesh(new THREE.BoxGeometry(4.22,0.18,2.02),lamb(c));st.position.y=y;kb.add(st)}
  const kw=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.4),basic(0xfff8e0));kw.position.set(0,0.85,1.01);kb.add(kw);kb.position.set(3.6,0,-3.6);sC.add(kb);
  shopSign(sC,'DELI',3.6,2.95,-2.55,1.9,'#2aa36a','#ffffff');
  utilityPole(sC,-1.8,-2.2);utilityPole(sC,7.0,-2.2);
  const MC=mkM();sC.add(MC);const WC=mkW();sC.add(WC);
  const ice=(c)=>{const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.12,6),lamb(0xe8d2a8));g.add(s);const b=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.18,0.06),lamb(c));b.position.y=0.14;g.add(b);return g};
  holdObj(MC,1,ice(0x9fd8ff),-0.6,0.12);holdObj(WC,0,ice(0x9df2c8),-0.6,0.12);
  const s1=bW('That trip was so fun.',{fs:62,size:0.0025}),s2=bM('Yeah…',{fs:66,size:0.0028});sC.add(s1);sC.add(s2);
  const camC=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  // DOM: 찜 목록
  const HOT=[['Maui beach resort','#7fd0ff'],['Vermont cabin','#f2b07a'],['Napa wine inn','#9ad6a8'],['Banff mountain lodge','#cfe3ff'],['Paris hotel','#ffb8c8'],['Tokyo hotel','#ffd27a'],['Savannah B&B','#d6c2ff'],['Lake Tahoe cottage','#b8e6c8']];
  const dom=document.createElement('div');dom.innerHTML=`<div class="fav"><div class="hd"><span>Saved stays</span><b id="fc">♡ 0</b></div><div style="height:800px;overflow:hidden"><div id="fl">${Array.from({length:20},(_,i)=>{const h=HOT[i%HOT.length];return `<div class="it"><div class="ph" style="background:${h[1]}"></div><div class="nm">${h[0]}</div><div class="hr">♥</div></div>`}).join('')}</div></div></div>`;ui.appendChild(dom);
  const fc=dom.querySelector('#fc'),fl2=dom.querySelector('#fl'),fav=dom.querySelector('.fav');
  const ch=chip('',230);ch.style.fontSize='50px';
  const C1=capAt(2,1),C2=capAt(2,2),C3=capAt(2,3);
  return t=>{
    const inA=t<C1-0.05,inB=t>=C1-0.05&&t<C2,inC=t>=C2;
    dom.style.display=inB?'':'none';
    if(inA){bgEl.style.background='linear-gradient(#141a3c,#283a6a 60%,#3a4a7a)';
      armUp(WA,1,clamp01((t-0.25)/0.2)*0.85);WA.userData.arms[0].rotation.x=-1.2;phA.rotation.x=0.4;
      scaleBubble(q1,pop((t-0.3)/0.22));q1.position.set(0.05,1.72,0.1);
      scaleBubble(q2,pop((t-1.25)/0.22));q2.position.set(-0.5,2.02,0.1);armUp(MA,0,clamp01((t-1.25)/0.2)*0.9);
      blush(MA,1);blush(WA,1);
      sp.forEach((s,i)=>{const k=pop((t-1.35-i*0.05)/0.25)*(0.7+0.3*Math.sin(t*12+i));s.position.set((i%2?0.45:-0.45)*(1+(i>>1)*0.35),1.2+(i>>1)*0.18,0.35);s.scale.set(s.userData.base[0]*k,s.userData.base[1]*k,1)});
      flies.forEach((f,i)=>{f.position.set(Math.sin(t*0.7+i*2)*2.5,0.6+Math.sin(t*1.3+i)*0.5+i*0.08,-1+Math.cos(t*0.5+i)*1.2)});
      ch.style.opacity=0;camA.position.set(0,1.75,4.6-t*0.15);camA.lookAt(0,1.3,0);caption(2,t);renderer.render(sA,camA)}
    else if(inB){bgEl.style.background='linear-gradient(#ffe8f0,#e8f4ff)';const lt=t-C1;
      const n=Math.min(87,Math.round(87*ease(lt/2.2)));fc.textContent=`♡ ${n}`;fl2.style.transform=`translateY(${-ease(lt/2.6)*1500}px)`;
      fav.style.transform=`scale(${0.9+0.1*pop(lt/0.25)})`;fav.style.opacity=clamp01(lt/0.12);
      ch.style.opacity=0;renderer.clear();caption(2,t)}
    else{bgEl.style.background='linear-gradient(#a8dcff,#dff2ff 60%,#fff8ea)';const lt=t-C2;
      const wx=-1.2+lt*0.55;for(const[p,dx] of[[MC,-0.35],[WC,0.35]]){p.position.set(wx+dx,0,-0.9);p.rotation.y=Math.PI/2-0.25*(dx>0?-1:1)*0;walkPose(p,lt*7.5,0.4)}
      MC.rotation.y=Math.PI/2;WC.rotation.y=Math.PI/2;MC.position.z=-1.5;WC.position.z=-0.7;MC.position.x=wx+0.4;WC.position.x=wx-0.4;
      MC.userData.arms[1].rotation.x=-1.0;WC.userData.arms[0].rotation.x=-1.0;
      const talk=t>=C3-0.1;if(talk){WC.userData.head.rotation.y=0.35;MC.userData.head.rotation.y=-0.75}
      s1.position.set(wx+0.05,1.78,-0.7);scaleBubble(s1,pop((t-C3+0.05)/0.22));s2.position.set(wx+0.45,2.2,-1.5);scaleBubble(s2,pop((t-C3-0.9)/0.22));
      ch.textContent=t<C3+0.3?'3 months later · "Adventurer" trip: nearby':'Saved stays 87 · Distance traveled 0.7 mi';chipPop(ch,t<C3+0.3?lt:t-C3-0.3,0.05);
      camC.position.set(wx+2.3,1.7,3.1);camC.lookAt(wx+0.15,1.25,-1.05);caption(2,t);renderer.render(sC,camC)}
  };
};

// ---------- S3: おうちデート — 6시간 침대에 나란히 ----------
S[3]=()=>{
  const scene=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xffffff,0x8a8070,1.6);scene.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(3,9,7);scene.add(dl);
  niceRoom(scene,{floor:'#d8b48a',wall:'#fdf1e4',wacc:'rgba(157,242,200,0.45)',pat:'dot',wz:-2.0});
  rug(scene,0,1.3,3.2,1.4,'#e8f8ef','#9df2c8');
  const BX=0,BZ=-0.75;bed(scene,BX,BZ,0x9df2c8,2.0);
  // 창문(낮→노을→밤)
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.2),new THREE.MeshBasicMaterial({color:0xbfe6ff}));win.position.set(-2.1,2.4,-1.98);scene.add(win);
  for(const x of[-2.85,-2.1,-1.35]){const f=new THREE.Mesh(new THREE.BoxGeometry(0.06,1.25,0.05),lamb(0xffffff));f.position.set(x,2.4,-1.96);scene.add(f)}
  for(const y of[1.8,3.0]){const f=new THREE.Mesh(new THREE.BoxGeometry(1.56,0.06,0.05),lamb(0xffffff));f.position.set(-2.1,y,-1.96);scene.add(f)}
  curtains(scene,-2.1,2.4,-1.9,1.8,1.6,0xc9f2dc);
  // 벽시계
  const clk=new THREE.Group();const face=new THREE.Mesh(new THREE.CircleGeometry(0.32,32),basic(0xffffff));clk.add(face);const rim=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.03,8,32),lamb(0x9df2c8));clk.add(rim);
  const hh=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.16,0.01),basic(0x333333));hh.geometry.translate(0,0.08,0);hh.position.z=0.01;clk.add(hh);
  const mm=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.25,0.01),basic(0x333333));mm.geometry.translate(0,0.125,0);mm.position.z=0.02;clk.add(mm);clk.position.set(1.3,3.0,-1.97);scene.add(clk);
  fairyLights(scene,-1.2,2.6,3.55,-1.95,14);const fls=[];scene.traverse(o=>{if(o.isSprite)fls.push(o)});
  shelfWithStuff(scene,2.3,1.9,-1.85,1.2);pottedPlant(scene,2.4,-1.4,1.0,0xffffff);
  const lampG=glowSprite('rgba(255,210,150,1)',1.6);lampG.position.set(-1.45,1.3,-1.3);scene.add(lampG);
  const ns=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.6,0.45),lamb(0xb08a62));ns.position.set(-1.45,0.3,-1.3);scene.add(ns);
  const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.16,0.25,12),lamb(0xfff1d6));lb.position.set(-1.45,0.78,-1.3);scene.add(lb);
  // 서 있는 둘 → 눕기
  const MS=mkM();socks(MS);MS.position.set(-0.5,0,0.9);MS.rotation.y=0.3;scene.add(MS);
  const WS=mkW();socks(WS);WS.position.set(0.5,0,0.9);WS.rotation.y=-0.3;scene.add(WS);
  const ML=mkM();socks(ML);const WL=mkW();socks(WL);
  const gM=lie(scene,ML,BX-0.42,0.62,BZ+0.92,0),gW=lie(scene,WL,BX+0.42,0.62,BZ+0.95,0);
  ML.userData.arms.forEach(a=>a.rotation.x=-1.25);WL.userData.arms.forEach(a=>a.rotation.x=-1.25);
  const pm=holdObj(ML,1,phoneMesh(),-0.6,0.1),pw=holdObj(WL,0,phoneMesh(),-0.6,0.1);pm.rotation.x=1.2;pw.rotation.x=1.2;
  const b1=bM('What should we do today?',{fs:56,size:0.0024}),b2=bM('…Stay in?',{fs:62,size:0.0028}),b3=bW('…Stay in?',{fs:62,size:0.0028});[b1,b2,b3].forEach(b=>scene.add(b));
  const e1=bW('Today was the best date',{fs:56,size:0.0022}),e2=bM('Yeah, best ever',{fs:60,size:0.0024});scene.add(e1);scene.add(e2);
  const hs=sprinkleHearts(scene,6,rng(2301),{x:0,w:1.2,z:-0.2,size:0.0032});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('',230);ch.style.fontSize='50px';
  const C1=capAt(3,1),C2=capAt(3,2),FL=1.55,T0=FL+0.3,T1=C2-0.1;
  const day=new THREE.Color(0xbfe6ff),dusk=new THREE.Color(0xffa070),night=new THREE.Color(0x1e2450);
  return t=>{
    const lying=t>=FL;MS.visible=WS.visible=!lying;gM.visible=gW.visible=lying;
    scaleBubble(b1,pop((t-0.05)/0.2)*(1-ease((t-0.75)/0.15)));b1.position.set(0.0,2.25,0.9);
    const bk=pop((t-0.8)/0.2)*(1-ease((t-FL+0.1)/0.15));b2.position.set(-0.45,2.25,0.9);b3.position.set(0.45,1.95,0.9);scaleBubble(b2,bk);scaleBubble(b3,bk);
    if(!lying){MS.userData.head.rotation.y=0.3;WS.userData.head.rotation.y=-0.3}
    // 시간 흐름
    const p=clamp01((t-T0)/(T1-T0));const hr=12+6*p;
    mm.rotation.z=-p*6*Math.PI*2;hh.rotation.z=-(hr/12)*Math.PI*2;
    win.material.color.copy(p<0.6?day.clone().lerp(dusk,p/0.6):dusk.clone().lerp(night,(p-0.6)/0.4));
    const dark=clamp01((p-0.55)/0.45);hemi.intensity=1.6-0.75*dark;dl.intensity=1.1-0.7*dark;
    bgEl.style.background=dark<0.5?'linear-gradient(#ffe9d6,#fff4ea)':'linear-gradient(#2a2550,#4a3a6a)';
    fls.forEach(s=>{if(s!==lampG)s.visible=dark>0.3});lampG.visible=dark>0.2;
    if(lying){ML.userData.head.rotation.x=0.15;WL.userData.head.rotation.x=0.15;
      ML.userData.legs[0].rotation.x=Math.sin(t*2)*0.08;WL.userData.legs[1].rotation.x=Math.sin(t*2+1)*0.08}
    const hh2=String(Math.floor(hr)).padStart(2,'0'),mi=String(Math.floor((hr%1)*60/10)*10).padStart(2,'0');
    if(t<T0){ch.style.opacity=0}else if(t<C2+0.2){ch.textContent=`Now ${((Math.floor(hr)+11)%12)+1}:${mi} ${Math.floor(hr)>=12?'PM':'AM'}`;ch.style.opacity=1;ch.style.transform='translateX(-50%) scale(1)'}
    else{ch.textContent='Outside 0 min · Talked 3x · Happy 100%';chipPop(ch,t,C2+0.25)}
    e1.position.set(0.3,1.3,-1.75);e2.position.set(-0.3,1.62,-1.75);scaleBubble(e1,pop((t-C2-0.05)/0.22));scaleBubble(e2,pop((t-C2-0.85)/0.22));
    updHearts(hs,t,C2+1.4,0.9,0.7);
    if(lying){cam.position.set(0.15,3.1,3.5-(t-FL)*0.06);cam.lookAt(0,1.05,-0.35)}else{cam.position.set(0.2,2.4,5.0-t*0.06);cam.lookAt(0,1.4,0.4)}
    caption(3,t);renderer.render(scene,cam);
  };
};

// ---------- S4: 싸운 날 → 편지 (불만 1줄, 좋은 점 3장) ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#e6e3ee,#f4f1f8)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.5,dir:1.0,dpos:[3,9,8]});
  niceRoom(scene,{floor:'#b88a64',wall:'#efe4d6',wacc:'rgba(255,255,255,0.4)',wains:0xa07a56,wz:-1.9});
  pendant(scene,0,3.8,0.0);pendant(scene,-2.2,3.6,-1.2,0x9df2c8);pendant(scene,2.2,3.6,-1.2,0x9df2c8);
  // 메뉴판·커피머신
  const mb=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.75),new THREE.MeshBasicMaterial({map:canvasTex(480,300,(x,w,h)=>{x.fillStyle='#2f3a34';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`900 46px ${FONT}`;x.textAlign='center';x.fillText('MENU',w/2,60);x.font=`700 34px ${FONT}`;x.textAlign='left';
    [['Drip','3.00'],['Latte','4.50'],['Cream soda','4.00'],['Pudding','3.50']].forEach((m,i)=>{x.fillText(m[0],40,120+i*46);x.textAlign='right';x.fillText('$'+m[1],440,120+i*46);x.textAlign='left'})})}));mb.position.set(1.25,2.75,-1.88);scene.add(mb);
  const cm=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.5,0.4),lamb(0xc0c4cc));cm.position.set(-2.0,1.3,-1.6);scene.add(cm);
  const ctr=new THREE.Mesh(new THREE.BoxGeometry(2.0,1.05,0.6),lamb(0x8a6040));ctr.position.set(-2.0,0.52,-1.55);scene.add(ctr);
  pottedPlant(scene,2.5,-1.4,1.1);
  const tb=new THREE.Group();const top=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.62,0.06,20),lamb(0xffffff));top.position.y=0.92;tb.add(top);
  const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.9,8),lamb(0x555560));leg.position.y=0.45;tb.add(leg);tb.position.set(0,0,0.15);scene.add(tb);contact(scene,0,0.15,0.7);
  const cups=[];for(const x of[-0.25,0.25]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.07,0.26,12),new THREE.MeshLambertMaterial({color:0xd8b48a,transparent:true,opacity:0.9}));c.position.set(x,1.08,0.25);scene.add(c);
    const st=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.3,6),lamb(x<0?0x7fe3b4:0xff9fb8));st.position.set(x,1.25,0.25);st.rotation.z=0.2;scene.add(st);cups.push(st)}
  const papers=[];for(const x of[-0.3,0.3]){const pp=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.46),lamb(0xfffdf6));pp.rotation.x=-Math.PI/2;pp.position.set(x,0.955,0.35);pp.rotation.z=x<0?0.2:-0.2;scene.add(pp);papers.push(pp)}
  for(const s of[-1,1]){const chr=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,0.5),lamb(0xa06c3e));chr.position.set(s*0.95,0.5,0.15);scene.add(chr)}
  const M=mkM();M.position.set(-0.95,0,0.15);M.rotation.y=Math.PI/2-0.35;sitPose(M);scene.add(M);
  const Wm=mkW();Wm.position.set(0.95,0,0.15);Wm.rotation.y=-Math.PI/2+0.35;sitPose(Wm);scene.add(Wm);
  const pens=[];for(const[p,s] of[[M,1],[Wm,0]]){const pn=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.18,6),lamb(0x333344));holdObj(p,s,pn,-0.62,0.08);pens.push(pn)}
  const cl=cloudSprite('…','#8d93a8',0.0032,'#ffffff');cl.position.set(0,2.55,0.1);scene.add(cl);
  const rain=[];for(let i=0;i<8;i++){const d=drop();d.scale.multiplyScalar(0.6);scene.add(d);rain.push(d)}
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const LIKE=['Your eyes crinkle when you laugh','You\'re kind to waiters','You match my walking pace','We like the same songs','Your voice when you answer','Your bedhead (so cute)','How you enjoy your food','The sunset photos you send','How politely you say goodnight','Your warm hands','How you talk to cats','Your tiny sneezes','You lent me your umbrella','Your handwriting','Your texting sticker game','You extend the karaoke','Your sleepy voice','How well you listen','You share new snacks with me','You\'re happy lying around with me','Your sock patterns','Your laugh','Everything','Everything','Everything'];
  const dom=document.createElement('div');dom.innerHTML=`<div class="letter"><div id="lp"><h3>What hurt</h3><p>You replied late yesterday.</p><h3 id="lh" style="margin-top:40px">Things I love</h3><div id="ll"></div></div><div class="pg" id="pg">1/3</div></div>`;ui.appendChild(dom);
  const lp=dom.querySelector('#lp'),ll=dom.querySelector('#ll'),pg=dom.querySelector('#pg'),lh=dom.querySelector('#lh'),let_=dom.querySelector('.letter');
  const ch=chip('',230);ch.style.fontSize='50px';
  const C1=capAt(4,1),C2=capAt(4,2),END=LEAD+VOICE[4];
  let last='';
  return t=>{
    const inL=t>=C2-0.05;dom.style.display=inL?'':'none';
    const mu=M.userData,wu=Wm.userData;
    if(t<C1){ // 정적
      cups.forEach((s,i)=>{s.rotation.y=t*3*(i?1:-1)});mu.arms[1].rotation.x=-1.1+Math.sin(t*6)*0.08;wu.arms[0].rotation.x=-1.1+Math.sin(t*6+1)*0.08;
      mu.head.rotation.x=0.35;wu.head.rotation.x=0.35;
      scaleBubble(cl,pop((t-0.15)/0.3));rain.forEach((d,i)=>{const k=((t*1.1+[0,.55,.2,.8,.35,.65,.1,.45][i])%1);d.visible=t>0.4;d.position.set(-0.5+((i*37)%8)*0.14,2.45-k*0.55,0.1)});
      ch.textContent=`Awkward silence ${Math.min(40,Math.round(5+t*14))} min`;chipPop(ch,t,0.1)}
    else{rain.forEach(d=>d.visible=false);scaleBubble(cl,1-ease((t-C1)/0.2));
      mu.head.rotation.x=0.5;wu.head.rotation.x=0.5;mu.arms[1].rotation.x=-1.15+Math.sin(t*14)*0.1;wu.arms[0].rotation.x=-1.15+Math.sin(t*13+1)*0.1;
      pens.forEach((p,i)=>p.rotation.z=Math.sin(t*20+i)*0.3);
      if(t<C2){ch.textContent='Decided to write it down';chipPop(ch,t,C1+0.1)}}
    if(inL){const lt=t-C2;bgEl.style.background='linear-gradient(#fff3e6,#ffe8ee)';
      let_.style.opacity=clamp01(lt/0.12);let_.style.transform=`scale(${0.92+0.08*pop(lt/0.25)})`;
      const L0=0.9,per=0.15;const n=Math.max(0,Math.floor((lt-L0)/per)+1);
      const page=n<=5?1:n<=13?2:3;const k0=page===1?0:page===2?5:13,cnt=Math.min(page===1?5:8,n-k0);
      const key=page+':'+cnt;
      if(key!==last){last=key;
        lp.innerHTML=(page===1?`<h3>What hurt</h3><p>You replied late yesterday.</p><h3 style="margin-top:40px">Things I love</h3>`:`<h3>Things I love (cont.)</h3>`)+
          Array.from({length:Math.max(0,cnt)},(_,q)=>`<p>• ${LIKE[(k0+q)%LIKE.length]}</p>`).join('');
        pg.textContent=`${page}/3`}
      ch.textContent=lt<3.2?'Complaints: 1 line · Things I love: 3 pages':'Reason for the fight: forgot';chipPop(ch,lt<3.2?lt:lt-3.2,0.05);renderer.clear()}
    else{cam.position.set(0,2.3,5.3-t*0.05);cam.lookAt(0,1.4,0);renderer.render(scene,cam)}
    caption(4,t);
  };
};

// ---------- S5: 50년 뒤 — 고타쓰에서 「…おうち？」 ----------
function washitsu(scene,night=false){
  const tt=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#d8d49a';x.fillRect(0,0,w,h);x.strokeStyle='rgba(90,90,40,.18)';x.lineWidth=1;for(let i=0;i<w;i+=4){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}x.fillStyle='#3a5a3a';x.fillRect(0,0,w,8);x.fillRect(0,0,8,h)});
  tt.wrapS=tt.wrapT=THREE.RepeatWrapping;tt.repeat.set(10,10);const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshLambertMaterial({map:tt}));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(20,7),lamb(0xe9dcc0));wall.position.set(0,3.5,-2.0);scene.add(wall);
  for(const x of[-3.4,-1.2,1.2,3.4]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.14,4.2,0.12),lamb(0x8a6a48));p.position.set(x,2.1,-1.94);scene.add(p)}
  const beam=new THREE.Mesh(new THREE.BoxGeometry(14,0.14,0.12),lamb(0x8a6a48));beam.position.set(0,3.2,-1.94);scene.add(beam);
  // 장지문(창)
  const sj=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.9),new THREE.MeshBasicMaterial({map:canvasTex(220,190,(x,w,h)=>{x.fillStyle=night?'#4a4a78':'#fff6e0';x.fillRect(0,0,w,h);x.strokeStyle='#8a6a48';x.lineWidth=4;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*w/4,0);x.lineTo(i*w/4,h);x.stroke()}for(let j=0;j<=5;j++){x.beginPath();x.moveTo(0,j*h/5);x.lineTo(w,j*h/5);x.stroke()}})}));sj.position.set(0,2.15,-1.95);scene.add(sj);
  // 액자: 젊은 시절 사진
  wallFrame(scene,2.3,2.4,-1.95,0.7,0.55,(x,w,h)=>{x.fillStyle='#bfe6ff';x.fillRect(0,0,w,h);x.fillStyle='#7fe3b4';x.beginPath();x.arc(w*0.35,h*0.62,w*0.13,0,7);x.fill();x.fillStyle='#9df2c8';x.beginPath();x.arc(w*0.65,h*0.62,w*0.12,0,7);x.fill();
    x.fillStyle='#ffe3cf';x.beginPath();x.arc(w*0.35,h*0.36,w*0.09,0,7);x.fill();x.beginPath();x.arc(w*0.65,h*0.38,w*0.09,0,7);x.fill();x.fillStyle='#ff6f91';x.font=`900 ${h*0.2}px ${FONT}`;x.textAlign='center';x.fillText('♥',w*0.5,h*0.3)},0x8a6a48);
  // 고타쓰
  const k=new THREE.Group();const fu=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.42,1.4),lamb(0xd96a6a));fu.position.y=0.21;k.add(fu);
  const fuT=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#d96a6a';x.fillRect(0,0,w,h);x.fillStyle='#f2c4a0';for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.beginPath();x.arc(16+i*32,16+j*32,7,0,7);x.fill()}});
  fu.material=new THREE.MeshLambertMaterial({map:fuT});
  const tp=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.06,1.0),lamb(0x9a7050));tp.position.y=0.45;k.add(tp);
  const bowl=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.14,0.08,16),lamb(0x6a8aa0));bowl.position.set(0,0.52,0);k.add(bowl);
  for(let i=0;i<4;i++){const mk=new THREE.Mesh(new THREE.SphereGeometry(0.075,12,10),lamb(0xffa030));mk.scale.y=0.85;mk.position.set(Math.cos(i*1.6)*0.09,0.6+(i===3?0.06:0),Math.sin(i*1.6)*0.09);k.add(mk)}
  const tea=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.05,0.12,12),lamb(0x7a9a7a));tea.position.set(0.38,0.54,0.2);k.add(tea);
  scene.add(k);contact(scene,0,0,1.1,0.9);
  for(const x of[-0.55,0.55]){const z=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.07,0.6),lamb(0x6a7ab0));z.position.set(x,0.035,-0.95);scene.add(z)}
  return k}
S[5]=()=>{
  bgEl.style.background='linear-gradient(#fff1dc,#ffe6cf)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.6,dir:1.1,dpos:[3,9,8],sun:0xfff0d8});
  washitsu(scene);
  // 할아버지·할머니: 앉아 있다가 → 고타쓰에 다리 넣고 눕기
  const MS=mkM(true);socks(MS,0x6a6a7a);MS.position.set(-0.55,0,-0.95);sitPose(MS);MS.userData.hip.position.y=0.22;scene.add(MS);
  const WS=mkW(true);socks(WS,0xd8c8e8);WS.position.set(0.55,0,-0.95);sitPose(WS);WS.userData.hip.position.y=0.2;scene.add(WS);
  const ML=mkM(true);socks(ML,0x6a6a7a);const WL=mkW(true);socks(WL,0xd8c8e8);
  const gM=lie(scene,ML,-0.42,0.14,0.25,0),gW=lie(scene,WL,0.42,0.14,0.2,0);
  const radio=new THREE.Group();const rb=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.2,0.12),lamb(0xc87a4a));radio.add(rb);const sp=new THREE.Mesh(new THREE.CircleGeometry(0.06,16),basic(0x5a3a2a));sp.position.set(-0.07,0,0.062);radio.add(sp);
  radio.position.set(-1.35,0.1,-0.9);scene.add(radio);
  const yarn=new THREE.Mesh(new THREE.SphereGeometry(0.1,12,10),lamb(0x9df2c8));yarn.position.set(1.3,0.1,-0.8);scene.add(yarn);
  const notes=[];for(let i=0;i<3;i++){const n=textSprite('♪',80,'#8a6a48',0.0035);scene.add(n);notes.push(n)}
  const b1=bM('What should we do today?',{fs:54,size:0.0022}),b2=bW('…Stay in?',{fs:62,size:0.0027});scene.add(b1);scene.add(b2);
  const hs=sprinkleHearts(scene,6,rng(2501),{x:0,w:1.6,z:-1.8,size:0.003});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const big=document.createElement('div');big.className='title2 out';big.style.cssText='font-size:104px;white-space:nowrap;top:600px;color:#fff';big.textContent='50 YEARS LATER';ui.appendChild(big);
  const yr=document.createElement('div');yr.className='end2 out';yr.style.cssText='top:800px;font-size:70px';ui.appendChild(yr);
  const ch=chip('',230);ch.style.fontSize='48px';
  const C1=capAt(5,1),INT=1.25,LY=INT+1.75;
  return t=>{
    const intro=t<INT;big.style.display=yr.style.display=intro?'':'none';
    if(intro){big.style.transform=`scale(${pop(t/0.3)})`;big.style.opacity=clamp01(t/0.1)*(1-ease((t-INT+0.2)/0.2));
      const y=Math.round(2026+50*ease((t-0.15)/0.75));yr.textContent=`2026 → ${y}`;yr.style.opacity=big.style.opacity}
    const lying=t>=LY;MS.visible=WS.visible=!lying;gM.visible=gW.visible=lying;
    scaleBubble(b1,pop((t-INT-0.05)/0.2)*(1-ease((t-LY+0.15)/0.15)));b1.position.set(0.0,2.05,-0.9);
    scaleBubble(b2,pop((t-INT-0.8)/0.2)*(1-ease((t-LY+0.15)/0.15)));b2.position.set(0.5,1.8,-0.9);
    if(!lying){MS.userData.head.rotation.y=0.35;WS.userData.head.rotation.y=-0.35;MS.userData.arms.forEach(a=>a.rotation.x=-1.1);WS.userData.arms.forEach(a=>a.rotation.x=-1.1)}
    else{ML.userData.head.rotation.y=0.45;WL.userData.head.rotation.y=-0.45;ML.userData.arms.forEach(a=>a.rotation.x=-0.2);WL.userData.arms[0].rotation.x=-1.0;blush(ML,0.6);blush(WL,0.6)}
    notes.forEach((n,i)=>{const lt=((t*0.6+i/3)%1);n.position.set(-1.35+lt*0.3,0.3+lt*0.6,-0.9);const k=Math.sin(lt*Math.PI);n.scale.set(n.userData.base[0]*k,n.userData.base[1]*k,1);n.visible=lying});
    updHearts(hs,t,C1+0.2,0.7,0.9);
    if(t<INT)ch.style.opacity=0;else if(t<C1+0.1){ch.textContent='Together 50 years';chipPop(ch,t,INT+0.05)}else{ch.textContent='Together 50 years · Lying around: ∞';chipPop(ch,t,C1+0.15)}
    if(lying){cam.position.set(0.1,3.9,2.0-(t-LY)*0.06);cam.lookAt(0,0.2,-1.05)}else{cam.position.set(0.1,2.0,4.0-t*0.08);cam.lookAt(0,1.0,-0.5)}
    if(intro){renderer.render(scene,cam)}else renderer.render(scene,cam);
    caption(5,t);
  };
};

// ---------- S6: 엔딩 — 밤, 고타쓰에서 손 흔들기 ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#1c1d40,#34306a 60%,#4a3f80)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xd0c8ff,ground:0x40384a,hemi:1.25,dir:0.8,sun:0xffe0b0,dpos:[3,8,7]});
  washitsu(scene,true);
  const lampG=glowSprite('rgba(255,210,150,1)',3.0);lampG.position.set(0,3.6,0.4);scene.add(lampG);
  const M=mkM(true);socks(M,0x6a6a7a);M.position.set(-0.55,0,-0.95);sitPose(M);M.userData.hip.position.y=0.22;scene.add(M);
  const Wm=mkW(true);socks(Wm,0xd8c8e8);Wm.position.set(0.55,0,-0.95);sitPose(Wm);Wm.userData.hip.position.y=0.2;scene.add(Wm);
  const hb=makeBubble('♥',{bg:'#fff0f5',fg:'#e2557a',fs:80,size:0.004});hb.position.set(0,2.0,-0.9);scene.add(hb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:92px;top:330px">Is your<br><span style="color:${C_W}">ISFP</span> couple<br>like this?</div><div class="end2 out" style="top:740px">Tag them in the comments!</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');
  const C1=LEAD+2.88;
  return t=>{
    // 앞(카메라)을 보고 손 흔들기: 몸을 돌려 카메라 쪽으로
        armUp(M,0,1);M.userData.arms[0].rotation.z=-2.5+Math.sin(t*8)*0.3;armUp(Wm,1,1);Wm.userData.arms[1].rotation.z=2.6+Math.sin(t*9)*0.35;
    blush(M,0.7);blush(Wm,0.7);
    scaleBubble(hb,pop((t-0.4)/0.25));
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-C1)/0.3)})`;e2.style.opacity=clamp01((t-C1)/0.1);
    cam.position.set(0,1.7,3.6-t*0.1);cam.lookAt(0,1.35,-0.6);
    renderer.render(scene,cam);
  };
};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
