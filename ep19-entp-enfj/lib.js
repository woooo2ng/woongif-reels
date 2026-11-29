// ---------- 궁합편 공용 (한 커플: ENTP 남 · ENFJ 여) ----------
const S=[];
renderer.setClearColor(0x000000,0);
function addEyes(p,col=0x2a1a14){ // 큰 눈 + 하이라이트 + 볼 + 입 (표정 바꾸기용)
  const u=p.userData,h=u.head;
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.eyes=[];u.ck=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.042,20,16),basic(col));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.014,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.014,0.27,0.252);h.add(hl);
    u.eyes.push(e,hl);
    const sq=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.01,8,16,Math.PI),basic(col));sq.position.set(sx*0.095,0.24,0.24);sq.visible=false;h.add(sq);(u.sq=u.sq||[]).push(sq);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.7}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xc8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.032,0.011,8,16,Math.PI),basic(0xc8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.042,16,12),basic(0x8a2a3a));om.scale.set(1.1,0.8,0.3);om.position.set(0,0.15,0.24);om.visible=false;h.add(om);u.open=om;
  const fl=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.012,0.01),basic(0x9a4a4a));fl.position.set(0,0.155,0.248);fl.visible=false;h.add(fl);u.flat=fl;
}
// mode: smile | frown | open(웃음 터짐) | flat | puff(볼 빵빵) | squint(눈 감고 웃음) | tired
function face(p,mode){const u=p.userData;
  u.smile.visible=mode==='smile'||mode==='squint';u.frown.visible=mode==='frown'||mode==='tired';u.open.visible=mode==='open'||mode==='laugh';u.flat.visible=mode==='flat'||mode==='puff';
  const sq=mode==='squint'||mode==='laugh';u.eyes.forEach(e=>e.visible=!sq);u.sq.forEach(s=>s.visible=sq);
  u.eyes.forEach((e,i)=>{if(i%2===0)e.scale.y=mode==='tired'?0.55:1.2});
  u.ck.forEach(c=>c.scale.setScalar(mode==='puff'?1.9:1));}
function mkT(){ // ENTP 남자: 주황 후드, 삐죽 머리 (#010 디자인)
  const p=makePerson(rng(42),{shirt:0xffb84d,pants:0x2f3b4a});const u=p.userData,h=u.head;
  h.children[0].material=smooth(0xf3cfae);h.children[1].material=smooth(0x2a2220);
  for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.ConeGeometry(0.065,0.17,16),smooth(0x2a2220));s.position.set(-0.15+i*0.075,0.49,0.05);s.rotation.z=(i-2)*-0.33;s.rotation.x=0.35;h.add(s)}
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,24,Math.PI,Math.PI,0,Math.PI*0.62),smooth(0x2a2220));bk.position.y=0.25;h.add(bk);
  const hood=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.13,0.2),lamb(0xf5a742));hood.position.set(0,0.63,-0.17);u.hip.add(hood);
  for(const sx of[-1,1]){const st=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.2,6),lamb(0xffffff));st.position.set(sx*0.07,0.48,0.17);u.hip.add(st)}
  const pk=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.12,0.02),lamb(0xf0a030));pk.position.set(0,0.14,0.165);u.hip.add(pk);
  addEyes(p);u.ck.forEach(c=>c.material.opacity=0.45);
  return p}
function mkF(){ // ENFJ 여자: 세일러 칼라 흰 블라우스 + 로즈 리본·치마, 옆으로 넘긴 긴 머리
  const p=makePerson(rng(91),{shirt:0xfdfbff,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.37,0.38,20),lamb(0xff8fa8));skirt.position.y=-0.14;u.hip.add(skirt);
  const col=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.05,0.34),lamb(0x2f3f7a));col.position.set(0,0.63,0);u.hip.add(col);
  const cb=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.22,0.02),lamb(0x2f3f7a));cb.position.set(0,0.53,-0.17);u.hip.add(cb);
  for(const sx of[-1,1]){const v=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.24,0.02),lamb(0x2f3f7a));v.position.set(sx*0.09,0.52,0.165);v.rotation.z=sx*0.55;u.hip.add(v)}
  const rb=new THREE.Group();rb.position.set(0,0.43,0.18);u.hip.add(rb);
  for(const sx of[-1,1]){const w=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.11,4),lamb(0xff6f91));w.rotation.z=sx*Math.PI/2;w.position.x=sx*0.055;rb.add(w)}
  const kn=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),lamb(0xff6f91));rb.add(kn);
  addEyes(p);
  for(const sx of[-1,1]){const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.13,0.29,0.226);la.rotation.z=sx*0.6;h.add(la)}
  const m=smooth(0x3a2420);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.264,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.2;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(0.9,0.24,0.42);bang.position.set(-0.05,0.4,0.14);bang.rotation.z=-0.32;h.add(bang);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.268,40,24,Math.PI,Math.PI,0,Math.PI*0.75),m);bk.position.y=0.25;h.add(bk);
  const cg=(r,l)=>new THREE.CapsuleGeometry(r,l,8,20);
  const back=new THREE.Mesh(cg(0.2,0.52),m);back.scale.set(1.25,1,0.5);back.position.set(0,-0.04,-0.14);h.add(back);
  const sd=new THREE.Mesh(cg(0.085,0.5),m);sd.position.set(0.22,0.0,0.06);sd.rotation.z=0.08;h.add(sd);
  const sd2=new THREE.Mesh(cg(0.06,0.3),m);sd2.position.set(-0.235,0.12,0.02);h.add(sd2);
  const pin=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.016,8,16),smooth(0xff6f91));pin.position.set(-0.17,0.43,0.15);pin.rotation.y=-0.5;h.add(pin);
  p.scale.setScalar(0.86);h.scale.setScalar(1.25);h.position.y=0.64;
  return p}
function mkDad(){ const p=makePerson(rng(5),{shirt:0x8a6a52,pants:0x4a4a52});const u=p.userData,h=u.head;
  h.children[0].material=smooth(0xebb995);h.children[1].material=smooth(0xb8b8bc);
  addEyes(p);face(p,'flat');
  const gm=lamb(0x3a3a40);for(const sx of[-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(0.058,0.011,8,24),gm);r.position.set(sx*0.095,0.25,0.258);h.add(r)}
  const br=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.011,0.011),gm);br.position.set(0,0.26,0.262);h.add(br);
  const mu=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.03,0.03),smooth(0x6a6a70));mu.position.set(0,0.19,0.245);h.add(mu);
  for(const sx of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.02,0.012),lamb(0x8a8a90));b.position.set(sx*0.09,0.33,0.24);h.add(b)}
  const cd=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.6,0.02),lamb(0xf2ead8));cd.position.set(0,0.32,0.165);u.hip.add(cd);
  for(let i=0;i<3;i++){const bt=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.01,10),lamb(0x3a2a20));bt.rotation.x=Math.PI/2;bt.position.set(0.05,0.15+i*0.15,0.168);u.hip.add(bt)}
  return p}
function mkMom(){ const p=makePerson(rng(6),{shirt:0xc79ac0,pants:0x55506a});const u=p.userData,h=u.head;
  h.children[0].material=smooth(0xf0c8a8);h.children[1].visible=false;
  addEyes(p);
  const m=smooth(0x3a2a24);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,20,0,Math.PI*2,0,Math.PI*0.55),m);cap.position.y=0.25;cap.rotation.x=-0.15;h.add(cap);
  const r=rng(9);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const c=new THREE.Mesh(new THREE.SphereGeometry(0.075,16,12),m);c.position.set(Math.sin(a)*0.21,0.32+Math.cos(i*1.7)*0.04+(Math.cos(a)<0?0.05:0.12),Math.cos(a)*0.19-0.03);if(Math.cos(a)>0.6)c.position.y=0.44;h.add(c)}
  const ap=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.6,0.02),lamb(0xfff2c2));ap.position.set(0,0.1,0.168);u.hip.add(ap);
  const apk=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.12,0.01),lamb(0xffd36a));apk.position.set(0,0.05,0.18);u.hip.add(apk);
  p.scale.setScalar(0.92);return p}
function shadowDisc(scene,x,z,s=0.55,o=0.22){const t=canvasTex(64,64,(x_,w,h)=>{const g=x_.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,`rgba(40,30,40,${o})`);g.addColorStop(1,'rgba(40,30,40,0)');x_.fillStyle=g;x_.fillRect(0,0,64,64)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(s*2,s*2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.012,z);scene.add(m);return m}
function holdObj(p,side,obj,y=-0.62,z=0.12){obj.position.set(0,y,z);p.userData.arms[side].add(obj);return obj}
function phoneMesh(){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(0.15,0.3,0.03),lamb(0x22222a)));const s=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.25),basic(0x9fc8ff));s.position.z=0.017;g.add(s);return g}
function liveTex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return {c,x:c.getContext('2d'),t}}
function texPlaneL(w,h,res,draw,o={}){const t=canvasTex(Math.round(w*res),Math.round(h*res),draw);return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:t,transparent:!!o.tr,side:THREE.DoubleSide}))}
function box(w,h,d,c,x=0,y=0,z=0,parent){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lamb(c));m.position.set(x,y,z);if(parent)parent.add(m);return m}
function cyl(rt,rb,h,c,x=0,y=0,z=0,parent,seg=16){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),lamb(c));m.position.set(x,y,z);if(parent)parent.add(m);return m}
function plank(x_,w,h,base,line){x_.fillStyle=base;x_.fillRect(0,0,w,h);x_.strokeStyle=line;x_.lineWidth=3;for(let y=0;y<h;y+=40){x_.beginPath();x_.moveTo(0,y);x_.lineTo(w,y);x_.stroke();const o=(y/40%2)*90;for(let xx=o;xx<w;xx+=180){x_.beginPath();x_.moveTo(xx,y);x_.lineTo(xx,y+40);x_.stroke()}}}
function floorTex(scene,w,d,draw,o={}){const t=canvasTex(1024,1024,draw);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(o.rx||3,o.ry||3);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set(o.x||0,0,o.z||0);scene.add(m);return m}
function wallTex(scene,w,h,z,draw,o={}){const t=canvasTex(1024,512,draw);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(o.rx||2,o.ry||1);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:t}));m.position.set(o.x||0,h/2,z);if(o.ry_)m.rotation.y=o.ry_;scene.add(m);return m}
function frame(w,h,draw,fc=0xffffff){const g=new THREE.Group();box(w+0.08,h+0.08,0.04,fc,0,0,0,g);const pic=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*200),Math.round(h*200),draw)}));pic.position.z=0.022;g.add(pic);return g}
function plant(scene,x,z,s=1,pot=0xd98c6a){const g=new THREE.Group();cyl(0.22,0.17,0.42,pot,0,0.21,0,g,12);
  const lc=[0x6fb26a,0x7cc27a,0x5fa05e];for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.IcosahedronGeometry(0.2+0.05*(i%2),0),lamb(lc[i%3]));l.position.set(Math.sin(i*1.3)*0.15,0.6+i*0.09,Math.cos(i*1.9)*0.12);g.add(l)}
  g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);return g}
function pendant(scene,x,y,z,col=0xffcf7a){const g=new THREE.Group();cyl(0.008,0.008,1.4,0x333333,0,0.7,0,g,4);
  const sh=new THREE.Mesh(new THREE.ConeGeometry(0.22,0.22,16,1,true),new THREE.MeshLambertMaterial({color:0x2f3a36,side:THREE.DoubleSide}));sh.position.y=-0.02;g.add(sh);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.07,12,10),basic(0xfff2cc));b.position.y=-0.1;g.add(b);
  const gl=glowSprite('rgba(255,214,140,1)',1.1);gl.position.y=-0.15;g.add(gl);g.position.set(x,y,z);scene.add(g);
  const L=new THREE.PointLight(col,1.2,5,1.6);L.position.set(x,y-0.3,z);scene.add(L);return g}
function fairyLights(scene,x0,x1,y,z,n=14,sag=0.25){const a=[];for(let i=0;i<n;i++){const k=i/(n-1);const x=x0+(x1-x0)*k,yy=y-Math.sin(k*Math.PI)*sag;
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),basic([0xfff0a0,0xffc0d8,0xc8f0ff][i%3]));b.position.set(x,yy,z);scene.add(b);const g=glowSprite('rgba(255,230,160,1)',0.3);g.position.copy(b.position);scene.add(g);a.push(g)}
  const pts=[];for(let i=0;i<=30;i++){const k=i/30;pts.push(new THREE.Vector3(x0+(x1-x0)*k,y-Math.sin(k*Math.PI)*sag+0.02,z))}
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x444444})));return a}
function sofa(scene,x,z,col=0xa8c8e8,w=2.4,ry=0){const g=new THREE.Group();const dk=new THREE.Color(col).multiplyScalar(0.88).getHex();
  box(w,0.42,0.85,col,0,0.3,0,g);box(w,0.72,0.22,dk,0,0.82,-0.34,g);
  for(const s of[-1,1])box(0.22,0.62,0.85,dk,s*(w/2-0.11),0.5,0,g);
  for(const s of[-1,1])box(w/2-0.25,0.12,0.7,new THREE.Color(col).multiplyScalar(1.06).getHex(),s*(w/4-0.03),0.56,0.03,g);
  const cu=box(0.42,0.36,0.12,0xffe0a8,-w/2+0.42,0.82,-0.18,g);cu.rotation.z=0.2;
  g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);return g}
function chair(scene,x,z,ry,col=0xa0703e){const g=new THREE.Group();box(0.46,0.06,0.46,col,0,0.5,0,g);for(const a of[-0.19,0.19])for(const b of[-0.19,0.19])box(0.05,0.5,0.05,col,a,0.25,b,g);
  box(0.46,0.5,0.05,col,0,0.78,-0.21,g);g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);return g}
function table(scene,x,z,w,d,col=0xf4efe6,legc=0x7a5a3c,h=0.78){const g=new THREE.Group();box(w,0.06,d,col,0,h,0,g);for(const a of[-1,1])for(const b of[-1,1])box(0.06,h,0.06,legc,a*(w/2-0.08),h/2,b*(d/2-0.08),g);g.position.set(x,0,z);scene.add(g);return g}
function mug(col,x,y,z,parent){const g=new THREE.Group();cyl(0.06,0.055,0.12,col,0,0.06,0,g,14);const h=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.012,6,12),lamb(col));h.position.set(0.07,0.06,0);g.add(h);g.position.set(x,y,z);(parent||null)?.add(g);return g}
function windowView(scene,x,y,z,w,h,draw,o={}){ // 창문: 바깥 풍경 그림 + 흰 창틀
  const g=new THREE.Group();const pic=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*220),Math.round(h*220),draw)}));g.add(pic);
  const fc=o.fc??0xffffff;box(w+0.16,0.1,0.12,fc,0,h/2,0.03,g);box(w+0.16,0.12,0.18,fc,0,-h/2,0.06,g);for(const s of[-1,0,1])if(s||o.mid!==false)box(0.08,h,0.1,fc,s*w/2,0,0.03,g);
  g.position.set(x,y,z);if(o.ry)g.rotation.y=o.ry;scene.add(g);return g}
function skyDraw(top,bot,extra){return(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,w,h);extra&&extra(x,w,h)}}
function cityDraw(r,lit,dark){return(x,w,h)=>{for(let i=0;i<9;i++){const bw=w*(0.09+r()*0.08),bh=h*(0.25+r()*0.45),bx=i*w/8-bw/3;x.fillStyle=dark?['#2c3260','#363c70','#283058'][i%3]:['#c9d3e6','#e3d6c6','#d0c8de'][i%3];x.fillRect(bx,h-bh,bw,bh);
  for(let yy=h-bh+12;yy<h-10;yy+=22)for(let xx=bx+8;xx<bx+bw-10;xx+=18){x.fillStyle=r()<lit?'#ffe7a0':(dark?'#1d2244':'#8fa6c4');x.fillRect(xx,yy,9,12)}}}}
function titleUI(tagTxt){
  ui.innerHTML=`<div class="tag">${tagTxt}</div><div class="title1 out" style="font-size:132px;top:330px;letter-spacing:-4px"><span style="color:${C_T}">ENTP</span><span style="font-size:90px">♂</span>×<span style="color:${C_F}">ENFJ</span><span style="font-size:90px">♀</span></div><div class="title2 out" style="font-size:150px;top:500px;color:#fff">커플이라면?</div>`;
  return [ui.querySelector('.tag'),ui.querySelector('.title1'),ui.querySelector('.title2')]}
const bT=(txt,o={})=>makeBubble(txt,{...TB,fs:o.fs||64,size:o.size||0.0042});
const bF=(txt,o={})=>makeBubble(txt,{...FB,fs:o.fs||64,size:o.size||0.0042});
const bG=(txt,o={})=>makeBubble(txt,{bg:o.bg||'#ffffff',fg:o.fg||'#333',fs:o.fs||64,size:o.size||0.0042});
function show(b,t,t0,t1=1e9,d=0.25){scaleBubble(b,pop((t-t0)/d)*(1-ease((t-t1)/0.2)))}
function sparkles(scene,n,r,o){const a=[];for(let i=0;i<n;i++){const s=textSprite('✦',80,o.col||'#ffe066',o.size||0.004);scene.add(s);a.push({s,x:o.x+(r()-0.5)*(o.w||1),y:o.y+(r()-0.5)*(o.h||0.6),z:o.z||0,ph:r()*0.4})}return a}
function updSparkles(a,t,t0){a.forEach(q=>{const k=clamp01((t-t0-q.ph)/0.6);q.s.visible=k>0&&k<1;q.s.position.set(q.x,q.y+k*0.25,q.z);const sc=Math.sin(k*Math.PI);q.s.scale.set(q.s.userData.base[0]*sc,q.s.userData.base[1]*sc,1)})}
function clapPose(p,t,on){const u=p.userData;if(!on)return;const s=Math.abs(Math.sin(t*14));u.arms[0].rotation.set(-1.35,0,0.25+0.25*s);u.arms[1].rotation.set(-1.35,0,-0.25-0.25*s)}
function lerp(a,b,k){return a+(b-a)*k}
function camAt(cam,p,l){cam.position.set(...p);cam.lookAt(...l)}
function camLerp(cam,A,B,k){const e=ease(k);cam.position.set(lerp(A[0][0],B[0][0],e),lerp(A[0][1],B[0][1],e),lerp(A[0][2],B[0][2],e));cam.lookAt(lerp(A[1][0],B[1][0],e),lerp(A[1][1],B[1][1],e),lerp(A[1][2],B[1][2],e))}
