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
  const l=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.1),new THREE.MeshBasicMaterial({map:canvasTex(140,100,(x,w,h)=>{x.fillStyle='#fff5e0';x.fillRect(0,0,w,h);x.fillStyle='#b8541a';x.font=`900 34px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('붕어빵',w/2,h/2)})}));l.scale.setScalar(1.7);l.position.set(0,-0.1,0.082);g.add(l);return g}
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

// ---------- ISTJ 남자 · ENFJ 여자 ----------
function mkI(){ // ISTJ 남자: 포마드 올백(검정), 흰 셔츠 + 남색 니트 조끼, 남색 넥타이, 일자 입
  const p=makePerson(rng(77),{shirt:0xf4f2ec,pants:0x2c3448});const u=p.userData,h=u.head;
  h.children[1].visible=false;
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&g.width===0.07&&g.height===0.035)c.visible=false});
  const m=smooth(0x1d1d24);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.263,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.27;cap.rotation.x=-0.38;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.6),m);bk.position.y=0.25;h.add(bk);
  const quiff=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);quiff.scale.set(0.96,0.24,0.55);quiff.position.set(0.02,0.47,0.06);quiff.rotation.x=-0.55;quiff.rotation.z=-0.12;h.add(quiff);
  for(const sx of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.085,0.018,0.012),lamb(0x1d1d24));b.position.set(sx*0.09,0.335,0.238);h.add(b)}
  const ln=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.01),basic(0x8a3a4a));ln.position.set(0,0.16,0.247);h.add(ln);u.line=ln;
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.01,8,16,Math.PI),basic(0x8a3a4a));sm.rotation.z=Math.PI;sm.position.set(0,0.17,0.245);sm.visible=false;h.add(sm);u.smile=sm;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.026,12,10),basic(0x6a2a3a));om.scale.set(1,1.2,0.4);om.position.set(0,0.155,0.242);om.visible=false;h.add(om);u.oh=om;
  u.blush=[];for(const sx of[-1,1]){const c=new THREE.Mesh(new THREE.CircleGeometry(0.05,20),new THREE.MeshBasicMaterial({color:0xff7a90,transparent:true,opacity:0}));c.position.set(sx*0.15,0.18,0.218);c.rotation.y=sx*0.35;h.add(c);u.blush.push(c)}
  u.ears=[];for(const sx of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.05,16,12),smooth(0xf3cfae));e.scale.set(0.5,1,0.8);e.position.set(sx*0.25,0.24,0);h.add(e);u.ears.push(e)}
  const vest=new THREE.Mesh(new THREE.BoxGeometry(0.545,0.5,0.345),lamb(0x34406a));vest.position.y=0.28;u.hip.add(vest);
  const vn=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.12,0.01),lamb(0xf4f2ec));vn.position.set(0,0.5,0.174);vn.rotation.z=Math.PI/4;u.hip.add(vn);
  const tie=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.3,0.012),lamb(0x223060));tie.position.set(0,0.47,0.18);u.hip.add(tie);u.tie=tie;
  for(const sx of[-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.05,0.02),lamb(0xffffff));c.position.set(sx*0.07,0.63,0.16);c.rotation.z=sx*-0.5;u.hip.add(c)}
  u.arms.forEach(a=>a.children[0].material=lamb(0xf4f2ec));
  addShadow(p);return p}
function iFace(p,mode){const u=p.userData;u.line.visible=mode==='flat'||!mode;u.smile.visible=mode==='smile';u.oh.visible=mode==='oh'}
function iBlush(p,k){const u=p.userData;u.blush.forEach(b=>b.material.opacity=0.8*clamp01(k));const c=new THREE.Color(0xf3cfae).lerp(new THREE.Color(0xff6a7a),clamp01(k));u.ears.forEach(e=>e.material=smooth(c.getHex()))}
function mkF(){ // ENFJ 여자: 옆으로 넘긴 긴 갈색 머리, 연분홍 블라우스 + 로즈 세일러 칼라·리본, 남색 플리츠 치마
  const p=makePerson(rng(88),{shirt:0xfff1f4,pants:SKIN_P});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(SKIN_P);u.arms.forEach(a=>a.children[1].material=lamb(SKIN_P));
  h.children[1].visible=false;hideDefaultFace(h);u.hip.children[0].scale.x=0.9;
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.012,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.03,12,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.155,0.24);om.visible=false;h.add(om);u.oh=om;
  u.tears=[];for(const sx of[-1,1]){const d=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),new THREE.MeshBasicMaterial({color:0x8fd3ff,transparent:true}));d.scale.set(0.8,1.3,0.6);d.visible=false;d.position.set(sx*0.1,0.2,0.24);h.add(d);u.tears.push(d)}
  const hm=smooth(0x6b4530);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),hm);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),hm);bang.scale.set(1.0,0.22,0.42);bang.position.set(0.05,0.4,0.14);bang.rotation.z=0.38;h.add(bang);
  const back=new THREE.Mesh(new THREE.SphereGeometry(0.27,40,24,Math.PI*0.75,Math.PI*1.5,0,Math.PI*0.75),hm);back.position.y=0.23;back.scale.set(1.06,1,1.02);h.add(back);
  const longH=new THREE.Mesh(new THREE.SphereGeometry(0.25,32,20),hm);longH.scale.set(1.08,1.5,0.62);longH.position.set(0,0.02,-0.1);h.add(longH);
  const side=new THREE.Mesh(new THREE.CapsuleGeometry(0.07,0.32,8,16),hm);side.position.set(-0.22,0.02,0.07);side.rotation.z=0.12;h.add(side);
  const side2=new THREE.Mesh(new THREE.CapsuleGeometry(0.06,0.22,8,16),hm);side2.position.set(0.23,0.08,0.02);side2.rotation.z=-0.1;h.add(side2);
  const col=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.035,0.3),lamb(0xff8fa8));col.position.set(0,0.62,-0.01);u.hip.add(col);
  const colf=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.16,0.02),lamb(0xff8fa8));colf.position.set(0,0.55,0.162);u.hip.add(colf);
  const vn=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.11,0.01),lamb(0xfff1f4));vn.position.set(0,0.57,0.174);vn.rotation.z=Math.PI/4;u.hip.add(vn);
  for(const sx of[-1,1]){const r=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.1,10),lamb(0xd8506e));r.rotation.z=sx*Math.PI/2;r.position.set(sx*0.05,0.47,0.18);u.hip.add(r)}
  const kn=new THREE.Mesh(new THREE.SphereGeometry(0.025,10,8),lamb(0xd8506e));kn.position.set(0,0.47,0.185);u.hip.add(kn);
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.38,16),lamb(0x4a5078));skirt.position.y=-0.15;u.hip.add(skirt);
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;addShadow(p);
  return p}
function fFace(p,mode){const u=p.userData;u.smile.visible=mode==='smile'||mode==='cry';u.frown.visible=mode==='frown'||mode==='puff';u.oh.visible=mode==='oh';
  u.ck.forEach(c=>{c.scale.setScalar(mode==='puff'?1.8:1);c.material.opacity=mode==='puff'?0.95:0.75})}
function fTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;if(on){const k=((t*1.3)+i*0.5)%1;d.position.y=0.21-k*0.16}})}
const bI=(txt,o={})=>makeBubble(txt,{...EB,fs:o.fs||64,size:o.size||0.0026});
const bF=(txt,o={})=>makeBubble(txt,{...WB,fs:o.fs||64,size:o.size||0.0026});
function phoneUI(top=230,h=960){return el(`<div class="kphone" style="top:${top}px;height:${h}px"><div class="kscr"></div></div>`)}
{const st=document.createElement('style');st.textContent=`
.cal{position:absolute;inset:0;background:#fbfbff;display:flex;flex-direction:column}
.cal .ch{height:120px;background:#3a4a8a;color:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 40px;font-size:40px;font-weight:900}
.cal .ch small{font-size:30px;font-weight:700;opacity:.85}
.cal .rw{display:flex;align-items:center;gap:22px;padding:0 34px;height:108px;border-bottom:2px solid #eceef6;font-size:40px;font-weight:800;color:#333;transform-origin:50% 50%}
.cal .rw .tm{width:120px;font-size:36px;color:#6a7090;font-weight:900}
.cal .rw .bar{width:10px;height:62px;border-radius:6px;background:#9cc9ff}
.cal .rw.hl{background:#ffe3ea}
.cal .rw.hl .bar{background:#ff8fa8}
.cal .rw.hl .tm{color:#c23a5e}
.detail{position:absolute;left:190px;right:190px;top:520px;background:#fff;border-radius:34px;box-shadow:0 30px 70px rgba(30,30,80,.45);padding:34px 40px;font-size:44px;font-weight:800;color:#333;line-height:1.6;transform-origin:50% 50%}
.detail .dt{font-size:54px;font-weight:900;color:#c23a5e;margin-bottom:8px}
.detail .ln{display:flex;justify-content:space-between;border-top:2px solid #f0f0f6;padding:6px 0}
.detail .ln b{color:#e2455a;font-size:52px}
.link{display:flex;gap:16px;align-items:center;background:#fff;border-radius:24px;padding:16px 20px;font-size:36px;font-weight:900;color:#2a3a7a;max-width:470px}
.link i{width:80px;height:80px;border-radius:18px;background:#3a4a8a;color:#fff;font-style:normal;font-size:34px;display:flex;align-items:center;justify-content:center;flex:none}
.tm2{font-size:24px;color:#556;align-self:flex-end;margin:0 6px}
.toast{position:absolute;left:70px;right:70px;top:210px;background:rgba(255,255,255,.96);border-radius:30px;box-shadow:0 18px 40px rgba(0,0,0,.25);padding:22px 30px;display:flex;gap:20px;align-items:center;font-size:40px;font-weight:800;color:#333;transform-origin:50% 0}
.toast i{width:76px;height:76px;border-radius:20px;background:#ffe14d;flex:none;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:28px;color:#3a2a00}
.toast small{display:block;font-size:28px;color:#777;font-weight:700}
.ledger{position:absolute;left:150px;right:150px;top:300px;background:#fff;border-radius:34px;box-shadow:0 30px 70px rgba(30,30,80,.4);overflow:hidden;transform-origin:50% 50%}
.ledger .lh{background:#2f8a6a;color:#fff;font-size:44px;font-weight:900;padding:26px 36px}
.ledger .lr{display:flex;justify-content:space-between;padding:22px 36px;font-size:42px;font-weight:800;color:#333;border-bottom:2px solid #eef2f0}
.ledger .lr b{font-weight:900}
.call{position:absolute;inset:0;background:linear-gradient(#2a3a6a,#151d3a);display:flex;flex-direction:column;align-items:center;color:#fff}
.call .av{width:220px;height:220px;border-radius:50%;background:#9cc9ff;margin-top:150px;display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:900;color:#23395b}
.call .nm{font-size:64px;font-weight:900;margin-top:40px}
.call .st{font-size:38px;font-weight:700;opacity:.8;margin-top:14px}
.call .say{margin-top:70px;background:rgba(255,255,255,.95);color:#23395b;border-radius:30px;padding:22px 34px;font-size:46px;font-weight:900;transform-origin:50% 0}
.call .btns{position:absolute;bottom:90px;display:flex;gap:170px}
.call .btns i{width:130px;height:130px;border-radius:50%;display:block}
.logl{position:absolute;inset:0;background:#fff;overflow:hidden}
.logl .lgh{height:110px;background:#f2f4fa;display:flex;align-items:center;padding:0 40px;font-size:42px;font-weight:900;color:#333}
.logl .lgr{display:flex;justify-content:space-between;align-items:center;height:96px;padding:0 40px;border-bottom:2px solid #f0f0f4;font-size:36px;font-weight:800;color:#333}
.logl .lgr span{color:#2f8a6a;font-weight:900}
`;document.head.appendChild(st)}
// ---------- 소품 ----------
function deskSet(scene,x,z){const tb=table(scene,x,z,1.5,0.8,0.76,0xf6efe4);
  const lap=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.025,0.34),lamb(0xcfd4de));lap.add(b);
  const sc=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.34,0.02),lamb(0xcfd4de));sc.position.set(0,0.17,-0.17);sc.rotation.x=-0.2;lap.add(sc);
  const sp=new THREE.Mesh(new THREE.PlaneGeometry(0.46,0.3),basic(0xbfe0ff));sp.position.set(0,0.17,-0.157);sp.rotation.x=-0.2;lap.add(sp);
  lap.position.set(x-0.25,0.79,z-0.05);scene.add(lap);const mg=mug(0xff8fa8);mg.position.set(x+0.45,0.79,z+0.1);scene.add(mg);return tb}
function wallClock(scene,x,y,z,s=0.45){const g=new THREE.Group();const f=new THREE.Mesh(new THREE.CylinderGeometry(s,s,0.06,32),lamb(0xffffff));f.rotation.x=Math.PI/2;g.add(f);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(s,0.04,8,32),lamb(0x3a4a8a));g.add(rim);
  for(let i=0;i<12;i++){const k=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.08,0.01),basic(0x333344));const a=i/12*Math.PI*2;k.position.set(Math.sin(a)*s*0.8,Math.cos(a)*s*0.8,0.035);k.rotation.z=-a;g.add(k)}
  const hh=new THREE.Group(),mh=new THREE.Group();hh.position.z=0.04;mh.position.z=0.045;
  const hm=new THREE.Mesh(new THREE.BoxGeometry(0.04,s*0.5,0.01),basic(0x222233));hm.position.y=s*0.25;hh.add(hm);
  const mm=new THREE.Mesh(new THREE.BoxGeometry(0.025,s*0.75,0.01),basic(0xe2455a));mm.position.y=s*0.37;mh.add(mm);g.add(hh,mh);
  g.position.set(x,y,z);scene.add(g);g.userData={hh,mh};return g}
function setClock(c,hours){c.userData.hh.rotation.z=-hours/12*Math.PI*2;c.userData.mh.rotation.z=-(hours%1)*Math.PI*2}
function kmsg(box,html,me,extra=''){const r=document.createElement('div');r.className='krw'+(me?' me':'');r.innerHTML=(me?'':`<div class="kav" style="background:${C_E}"></div>`)+(me?`<div class="tm2">${extra}</div>`:'')+html+(!me?`<div class="tm2">${extra}</div>`:'');box.appendChild(r);r.style.opacity=0;return r}
function popRow(r,t,t0){r.style.opacity=clamp01((t-t0)/0.06);r.style.transform=`scale(${t<t0?0.6:pop((t-t0)/0.25)})`}

// ---------- S0: '뭐 해?' 한 시간마다 → 일정표 공유 → 22:00 여자친구 전화 · 종료일 없음 (타이틀) ----------
S[0]=()=>{
  const r=rng(4001);
  bgEl.style.background='linear-gradient(#cfe6ff,#eaf3ff 60%,#f6f9ff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.45,dir:1.1,dpos:[3,9,7]});
  niceRoom(scene,{wall:'#f3e6f0',wacc:'rgba(255,255,255,0.45)',pat:'dot',floor:'#d2ad86',wz:-1.8});
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.3),new THREE.MeshBasicMaterial({map:canvasTex(320,260,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8cc4ff');g.addColorStop(1,'#d8ecff');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#fff';[[60,70],[200,50]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,26,0,7);x.arc(a+28,b+6,22,0,7);x.arc(a-26,b+8,18,0,7);x.fill()});x.fillStyle='#b9c9dc';for(let i=0;i<6;i++)x.fillRect(i*56+6,h-60-(i%3)*30,44,80);x.strokeStyle='#fff';x.lineWidth=12;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()})}));
  win.position.set(-1.5,2.0,-1.78);scene.add(win);
  const clk=wallClock(scene,1.1,1.75,-1.76,0.28);
  pottedPlant(scene,1.9,-1.2,1.1);
  deskSet(scene,-1.25,-0.2);
  const ch1=stool(scene,0.2,0.2,0xff8fa8,0.48);
  const F=mkF();F.position.set(0.2,0,0.25);F.rotation.y=-0.15;sitPose(F);F.userData.hip.position.y=0.62;scene.add(F);
  const ph=holdObj(F,1,phoneMesh(),-0.62,0.1);
  const bubs=[0,1,2,3].map(()=>{const b=bF('What are you doing? ♥',{fs:52,size:0.0017});b.material.depthTest=false;b.renderOrder=10;scene.add(b);return b});
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const [tag,t1,t2]=titleUI();[tag,t1,t2].forEach(e=>e.style.zIndex=5);tag.style.top='150px';t1.style.top='215px';t1.style.fontSize='112px';t2.style.top='335px';t2.style.fontSize='118px';t1.querySelectorAll('span[style*="90px"]').forEach(x=>x.style.fontSize='76px');
  const tc=chip('AM 10:00',230);tc.style.opacity=0;
  // v2(12/20): 0초에 '뭐 해?' 4개가 이미 쌓인 채 시작 → 1초에 캘린더 초대 → 열어 봄 → 종료일 없음
  const C1=capAt(0,1),C2=capAt(0,2);
  const phn=phoneUI(480,750);const scr=phn.querySelector('.kscr');
  scr.innerHTML=`<div class="khd"><div class="kav" style="background:${C_E}"></div>ISTJ ♥</div><div class="kms"></div>`;
  const box=scr.querySelector('.kms');
  const TM=['AM 10:00','AM 11:00','PM 12:00','PM 1:00'];
  const mine=TM.map(s=>kmsg(box,'<div class="kb" style="font-size:34px">What are you doing? ♥</div>',true,s));
  const lk=kmsg(box,'<div class="link"><i>31</i><div>Shared calendar<br><span style="font-size:30px;color:#666">ISTJ’s Day</span></div></div>',false,'PM 1:02');
  const tx=kmsg(box,'<div class="kb">See for yourself.</div>',false,'PM 1:02');
  const dot=kmsg(box,'<div class="kb">…?</div>',true,'PM 1:03');
  const cal=document.createElement('div');cal.className='cal';cal.style.opacity=0;scr.appendChild(cal);
  const ROWS=[['07:00','Wake up'],['08:30','Work'],['12:00','Lunch · Turkey sandwich'],['18:30','Gym'],['21:00','Reading'],['22:00','Call girlfriend']];
  cal.innerHTML=`<div class="ch">ISTJ’s Day<small>Shared</small></div>`+ROWS.map((q,i)=>`<div class="rw${i===5?' hl':''}"><div class="bar"></div><div class="tm">${q[0]}</div><div>${q[1]}</div></div>`).join('');
  const rws=[...cal.querySelectorAll('.rw')];
  const det=el(`<div class="detail"><div class="dt">Call girlfriend</div><div class="ln"><span>Time</span><span>PM 10:00</span></div><div class="ln"><span>Repeat</span><span>Daily</span></div><div class="ln"><span>End date</span><b>None</b></div></div>`);det.style.opacity=0;
  const ch=chip('Questions asked: 0',120);ch.style.opacity=0;
  const hearts=[0,1,2,3,4,5].map(i=>{const h=el(`<div class="out" style="position:absolute;font-size:${70+i%3*20}px;color:#ff8fa8">♥</div>`);h.style.opacity=0;return h});
  const M4=0.12,LK=0.95,TX=1.45,DOT=2.2,CAL=C1-0.1,HL=C1+2.0,DT=C2-0.15,CH=C2+0.55;
  ev(0,M4,'msgJ',0.9);ev(0,LK,'msg2',1);ev(0,TX,'msg2',0.8);ev(0,DOT,'pop',0.5);
  ev(0,CAL,'swoosh',0.7);ROWS.forEach((q,i)=>ev(0,CAL+0.2+i*0.14,'tick',0.5));ev(0,HL,'sparkle',0.9);ev(0,DT,'popup',1);ev(0,DT+0.45,'stamp2',1);ev(0,CH,'ping',1);
  return t=>{
    titleOut(tag,t1,t2,t,C1-0.35);
    const fu=F.userData;fu.arms[1].rotation.x=-1.25;fu.arms[0].rotation.x=-0.9;fu.head.rotation.x=0.15;fFace(F,'smile');
    bubs.forEach(b=>scaleBubble(b,0));setClock(clk,13.05);
    cam.position.set(0.05+Math.sin(t*0.3)*0.08,1.45,3.9-t*0.05);cam.lookAt(0.05,1.6,-0.4);
    mine.forEach((m,i)=>{if(i<3){m.style.opacity=1;m.style.transform=''}else popRow(m,t,M4)});
    popRow(lk,t,LK);popRow(tx,t,TX);popRow(dot,t,DOT);
    cal.style.opacity=t>CAL?1:0;cal.style.transform=`translateX(${(1-ease((t-CAL)/0.25))*100}%)`;
    rws.forEach((rw,i)=>{const t0=CAL+0.2+i*0.14;rw.style.opacity=clamp01((t-t0)/0.08);rw.style.transform=i===5&&t>HL?`scale(${1+0.06*pop((t-HL)/0.3)})`:''});
    if(t>HL){rws[5].style.boxShadow=`0 0 0 ${4+3*Math.sin(t*8)}px #ff8fa8 inset`}
    popEl(det,t,DT);det.style.opacity=t>DT?1:0;const nb=det.querySelector('b');nb.style.display='inline-block';nb.style.transform=`scale(${t>DT+0.45?1+0.6*(1-pop((t-DT-0.45)/0.25)):0})`;
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    hearts.forEach((h,i)=>{const lt=t-CH-i*0.1;h.style.opacity=lt>0?clamp01(1-lt/1.1):0;h.style.left=(200+i*130)+'px';h.style.top=(1150-lt*300)+'px';h.style.transform=`scale(${pop(lt/0.3)})`});
    caption(0,t);renderer.render(scene,cam);
  };
};
// ---------- S1: 기념일 스티커 폭탄 → "왜 이렇게 많아?" → 밤에 전부 등록 → '처음 손잡은 지 300일.' ----------
function calTex(marks){return canvasTex(600,560,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#ff8fa8';x.fillRect(0,0,w,90);
  x.fillStyle='#fff';x.font=`900 56px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('DEC',w/2,48);
  x.font=`800 26px ${FONT}`;['S','M','T','W','T','F','S'].forEach((d,i)=>{x.fillStyle=i===0?'#e2455a':'#556';x.fillText(d,43+i*85,115)});
  for(let k=0;k<31;k++){const c=(k+1)%7,rw=Math.floor((k+1)/7);const cx=43+c*85,cy=165+rw*80;x.fillStyle='#445';x.font=`800 26px ${FONT}`;x.fillText(String(k+1),cx-22,cy-22);
    x.strokeStyle='#eee';x.lineWidth=2;x.strokeRect(cx-42,cy-40,85,80);
    const HL=[2,5,9,13,16,20,23,24,27,30];if(HL.indexOf(k)>=0&&HL.indexOf(k)<marks){x.fillStyle='#ff6f91';x.font=`900 46px ${FONT}`;x.fillText('♥',cx+6,cy+10)}}})}
function flower(){const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.4,6),lamb(0x5a9a5a));st.position.y=-0.2;g.add(st);
  for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,8),smooth(0xff8fa8));p.scale.set(1,0.5,1);const a=i/6*Math.PI*2;p.position.set(Math.cos(a)*0.055,0.02,Math.sin(a)*0.055);g.add(p)}
  const c=new THREE.Mesh(new THREE.SphereGeometry(0.035,12,8),smooth(0xffd84d));c.position.y=0.04;g.add(c);
  const wrap=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.28,12,1,true),new THREE.MeshLambertMaterial({color:0xf4ead8,side:THREE.DoubleSide}));wrap.rotation.x=Math.PI;wrap.position.y=-0.12;g.add(wrap);return g}
S[1]=()=>{
  const r=rng(4101);
  bgEl.style.background='linear-gradient(#ffe9ef,#fff6f8)';
  const scene=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xffffff,0x8a8070,1.5);scene.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(3,9,7);scene.add(dl);
  niceRoom(scene,{wall:'#fbe9d8',wacc:'rgba(255,255,255,0.4)',pat:'stripe',floor:'#c89c74',wz:-1.6});
  let mk=0;let calM=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.4),new THREE.MeshLambertMaterial({map:calTex(0)}));calM.position.set(-0.1,2.05,-1.55);scene.add(calM);
  const nail=new THREE.Mesh(new THREE.SphereGeometry(0.03,8,6),lamb(0x666666));nail.position.set(-0.1,2.8,-1.54);scene.add(nail);
  sofa(scene,1.7,-0.9,0xa8c8e8,1.8);pottedPlant(scene,-1.9,-1.1,1.0);rug(scene,0,0.3,3,2,'#f7d9e3','#ffffff');
  const lampD=floorLamp(scene,2.4,-1.2,true);
  const F=mkF();F.position.set(-0.5,0,-0.75);scene.add(F);
  const I=mkI();I.position.set(0.6,0,-0.3);I.rotation.y=-0.35;scene.add(I);
  const fb=['Day 22!','Day 50!','Day 100!','First movie!'].map(s=>{const b=bF(s,{fs:66,size:0.0018});b.material.depthTest=false;b.renderOrder=10;scene.add(b);return b});
  const ib=bI('…Why so many?!',{fs:60,size:0.0018});ib.material.depthTest=false;ib.renderOrder=11;scene.add(ib);
  const fd=bF('…',{fs:70,size:0.0024});scene.add(fd);
  const fl=flower();fl.visible=false;scene.add(fl);
  const kb=bF('…I forgot that one too?!',{fs:62,size:0.0018});kb.material.depthTest=false;kb.renderOrder=12;scene.add(kb);
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,100);
  const C1=capAt(1,1),C2=capAt(1,2),C3=capAt(1,3);
  const ST=[0.3,0.75,1.2,1.65],IB=C1+0.35,FD=C1+1.4,NIGHT=C2-0.1,DAY=C3-0.1,TOAST=DAY+0.35,FLW=DAY+1.2,KB=DAY+1.7,CH=DAY+2.6;
  // 밤: 등록 체크리스트
  const chk=el(`<div class="check" style="left:90px;right:90px;width:auto;top:230px;padding:26px 36px"><div class="ct" style="font-size:44px"><span>Anniversaries saved</span><span class="cnt">0 / 37</span></div></div>`);chk.style.opacity=0;
  const LST=['Day 22','Day 50','Day 100','First movie','Hand-holding +300 days','First trip','…'];
  const lns=LST.map(s=>{const d=document.createElement('div');d.className='ln';d.style.fontSize='40px';d.innerHTML=`<div class="bx"></div>${s}<span style="margin-left:auto;font-size:30px;color:#7a8cff">Alert ON</span>`;chk.appendChild(d);return d});
  const cnt=chk.querySelector('.cnt');
  const toast=el(`<div class="toast" style="top:330px"><i>ISTJ</i><div><small>ISTJ ♥ · now</small>300 days since we held hands.</div></div>`);toast.style.opacity=0;
  const ch=chip('37 anniversaries saved · 0 missed',230);ch.style.fontSize='48px';ch.style.opacity=0;
  ST.forEach(x=>ev(1,x,'pop',0.7));ev(1,IB,'pop',0.6);ev(1,FD,'boing',0.5);ev(1,NIGHT,'switch',1);LST.forEach((s,i)=>ev(1,NIGHT+0.5+i*0.33,'tick',0.7));
  ev(1,TOAST,'msg2',1);ev(1,FLW,'swoosh',0.6);ev(1,KB,'gasp',0.8);ev(1,CH,'ping',1);
  return t=>{
    const fu=F.userData,iu=I.userData;
    if(t<NIGHT){ // 낮: 스티커 붙이기
      bgEl.style.background='linear-gradient(#ffe9ef,#fff6f8)';hemi.intensity=1.5;dl.intensity=1.1;
      const m=Math.min(10,Math.floor(clamp01(t/2.2)*12));if(m!==mk){mk=m;calM.material.map=calTex(m*1.0);calM.material.needsUpdate=true}
      F.rotation.y=t<2.2?Math.PI*0.92:0.5;armUp(F,1,t<2.2?0.75+Math.sin(t*14)*0.12:0);if(t>2.2){standPose(F)}
      fb.forEach((b,i)=>{b.position.set(-0.5+[-0.2,0.2,-0.12,0.15][i],1.6+i*0.24,-0.6);scaleBubble(b,t>ST[i]&&t<FD?pop((t-ST[i])/0.2):0)});
      fFace(F,t>FD-0.1?'frown':'smile');iFace(I,'flat');
      scaleBubble(ib,t>IB&&t<NIGHT?pop((t-IB)/0.22):0);ib.position.set(0.45,1.98,-0.2);
      fd.position.set(-0.5,1.55,-0.6);scaleBubble(fd,t>FD&&t<NIGHT?pop((t-FD)/0.2):0);
      I.position.set(0.6,0,-0.3);I.rotation.y=-0.35;standPose(I);
      chk.style.opacity=0;toast.style.opacity=0;fl.visible=false;scaleBubble(kb,0);
      cam.position.set(0.05,1.55,4.7-t*0.08);cam.lookAt(0.05,1.55,-0.8);
    }else if(t<DAY){ // 밤: ISTJ가 소파에서 하나씩 등록
      bgEl.style.background='linear-gradient(#20244a,#363c6e)';hemi.intensity=0.6;dl.intensity=0.35;
      fb.forEach(b=>scaleBubble(b,0));scaleBubble(ib,0);scaleBubble(fd,0);F.visible=false;
      I.position.set(1.55,0,-0.75);I.rotation.y=0;sitPose(I);iu.hip.position.y=0.6;iu.arms.forEach(a=>a.rotation.x=-1.2);iu.head.rotation.x=0.3;iFace(I,'flat');
      if(!iu.ph){iu.ph=holdObj(I,1,phoneMesh(),-0.62,0.1)}
      const lt=t-NIGHT;chk.style.opacity=1;popEl(chk,lt,0.1);
      let n=0;lns.forEach((d,i)=>{const on=lt>0.5+i*0.33;d.querySelector('.bx').classList.toggle('on',on);d.style.opacity=lt>0.3+i*0.33?1:0.25;if(on)n=i+1});
      cnt.textContent=`${Math.min(37,Math.round(n/LST.length*37))} / 37`;
      cam.position.set(1.4,1.5,2.4);cam.lookAt(1.5,1.2,-0.6);
    }else{ // 몇 달 뒤 낮: 꽃 + 카톡
      bgEl.style.background='linear-gradient(#ffe9ef,#fff6f8)';hemi.intensity=1.5;dl.intensity=1.1;chk.style.opacity=0;fb.forEach(b=>scaleBubble(b,0));scaleBubble(ib,0);scaleBubble(fd,0);
      if(iu.ph){iu.ph.visible=false}
      const lt=t-DAY;F.visible=true;F.position.set(-0.45,0,0);F.rotation.y=0.35;standPose(F);
      I.position.set(0.5,0,0.05);I.rotation.y=-0.5;standPose(I);iu.head.rotation.x=0;
      popEl(toast,t,TOAST);toast.style.opacity=t>TOAST?1:0;
      fl.visible=t>FLW;if(t>FLW){const k=ease((t-FLW)/0.4);fl.position.set(0.32-k*0.32,1.05,0.35);iu.arms[0].rotation.x=-1.2*k}
      fFace(F,t>KB?'oh':'smile');if(t>KB+0.9)fFace(F,'cry');fTears(F,t,t>KB+0.9);fu.arms[1].rotation.x=t>FLW+0.4?-1.2:0;
      scaleBubble(kb,t>KB?pop((t-KB)/0.22):0);kb.position.set(-0.45,1.78,0.1);
      iFace(I,'flat');iBlush(I,t>KB?0.7:0);
      if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
      cam.position.set(0,1.45,3.6-lt*0.1);cam.lookAt(0,1.45,0);
    }
    caption(1,t);renderer.render(scene,cam);
  };
};
// ---------- S2: 주말 약속 3탕 → ISTJ 배터리 방전 → ENFJ가 '아무도 안 만나는 날' → 국밥집 충전 ----------
function battTex(pct,blink){return canvasTex(320,150,(x,w,h)=>{const col=pct>50?'#4cc46a':pct>20?'#ffb02e':'#ff4a5a';
  x.fillStyle='rgba(0,0,0,0.2)';rr(x,6,10,260,130,26);x.fill();x.fillStyle='#fff';rr(x,0,4,260,130,26);x.fill();x.fillStyle='#fff';rr(x,262,44,40,56,10);x.fill();
  x.strokeStyle='#333';x.lineWidth=8;rr(x,10,14,240,110,18);x.stroke();
  if(!blink){x.fillStyle=col;rr(x,20,24,Math.max(14,220*pct/100),90,12);x.fill()}
  x.fillStyle='#222';x.font=`900 64px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(pct+'%',130,72)})}
function battSprite(){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:battTex(80,false),transparent:true,depthTest:false}));s.renderOrder=20;s.center.set(0.5,0);s.scale.set(0.6,0.28,1);s.userData.k='';return s}
function setBatt(s,pct,blink){const k=pct+'_'+blink;if(s.userData.k===k)return;s.userData.k=k;s.material.map=battTex(pct,blink);s.material.needsUpdate=true}
function bowl(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(0.17,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new THREE.MeshLambertMaterial({color:0xeee6da,side:THREE.DoubleSide}));b.position.y=0.17;g.add(b);
  const so=new THREE.Mesh(new THREE.CircleGeometry(0.155,20),lamb(0xe8d2b0));so.rotation.x=-Math.PI/2;so.position.y=0.15;g.add(so);return g}
S[2]=()=>{
  const r=rng(4201);
  const scene=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xffffff,0x8a8070,1.5);scene.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(3,9,7);scene.add(dl);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0xe8dccb));floor.rotation.x=-Math.PI/2;scene.add(floor);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(14,7),lamb(0xffffff));back.position.set(0,3.5,-2.2);scene.add(back);
  // 무대 세 개: 결혼식 · 동창 모임 · 생일 파티
  const sets=[new THREE.Group(),new THREE.Group(),new THREE.Group(),new THREE.Group()];sets.forEach(g=>scene.add(g));
  const SB=[['결혼식','#fff4f6','#c2557a',0xfff0f4],['동창 모임','#2f6a8a','#ffffff',0xe6f0f6],['생일 파티','#ffd84d','#7a4a00',0xfff7dc]];
  SB.forEach(([txt,bg,fg,wall],i)=>{const g=sets[i];const bn=bannerMesh(txt,1.9,0.5,bg,fg);bn.position.set(0,2.95,-2.15);g.add(bn);g.userData.wall=wall;
    if(i===0){const arch=new THREE.Mesh(new THREE.TorusGeometry(1.3,0.08,10,30,Math.PI),lamb(0xffffff));arch.position.set(0,0,-2.0);g.add(arch);for(let k=0;k<9;k++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),smooth([0xff8fa8,0xffffff,0xffd0dc][k%3]));const a=k/8*Math.PI;f.position.set(Math.cos(a)*1.3,Math.sin(a)*1.3,-1.95);g.add(f)}}
    if(i===1){const tb=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.08,0.8),lamb(0xb08a62));tb.position.set(0,0.74,-1.3);g.add(tb);for(let k=0;k<5;k++){const gl=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.035,0.14,10),lamb(0xffd36a));gl.position.set(-1+k*0.5,0.85,-1.3);g.add(gl)}}
    if(i===2){[[-1.6,2.2,0xff8fa8],[-1.3,2.5,0x9cc9ff],[1.4,2.3,0xffd84d],[1.7,2.05,0x9df2c8]].forEach(([x,y,c])=>{const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,20,16),smooth(c));b.scale.y=1.18;b.position.set(x,y,-1.6);g.add(b)})}
    const gs=[];for(let k=0;k<6;k++){const p=guestPerson(r,k+i*3);p.position.set(-2.1+k*0.84+(k>2?0.9:0)-0.45,0,-1.1-(k%2)*0.35);p.rotation.y=(k<3?0.5:-0.5);g.add(p);gs.push(p)}g.userData.gs=gs});
  // 밤길
  const night=sets[3];night.userData.wall=0x2a3060;
  for(let i=0;i<4;i++){const b=makeBuilding(r,2.6,3+r()*3,2.5,{lit:0.4,wall:'#3e4670'});b.position.set(-4+i*2.8,b.position.y,-3.2);night.add(b)}
  // 국밥집
  const shop=new THREE.Group();scene.add(shop);
  const tb=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.06,0.8),lamb(0xc9a27a));tb.position.set(0,0.75,-0.4);shop.add(tb);
  const bw1=bowl();bw1.position.set(-0.4,0.78,-0.3);shop.add(bw1);const bw2=bowl();bw2.position.set(0.4,0.78,-0.3);shop.add(bw2);
  const stm=[steamPuffs(shop,-0.4,1.0,-0.3),steamPuffs(shop,0.4,1.0,-0.3)];
  const ms=bannerMesh('국밥 · 순대국 · 수육',2.2,0.42,'#fff6e0','#5a3a1a');ms.position.set(0,2.25,-2.15);shop.add(ms);
  const I=mkI();scene.add(I);const F=mkF();scene.add(F);
  const bt=battSprite();scene.add(bt);
  const fx=bF('!',{fs:80,size:0.0028});scene.add(fx);
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,100);
  const C1=capAt(2,1),C2=capAt(2,2),C3=capAt(2,3);
  const SW=[0,0.95,1.9],NT=C1-0.15,PH=C2-0.1,SHOP=C3-0.1,CH1=NT+0.9,CH2=SHOP+0.8,EX=C1+1.6;
  const phn=phoneUI(330,760);phn.style.opacity=0;const scr=phn.querySelector('.kscr');
  scr.innerHTML=`<div class="cal"><div class="ch">공유 캘린더<small>다음 주</small></div><div class="rw"><div class="bar"></div><div class="tm">금</div><div>야근</div></div><div class="rw hl" style="height:170px;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px"><div style="display:flex;gap:22px;align-items:center"><div class="bar"></div><div class="tm">토</div><div>아무도 안 만나는 날</div></div><div style="font-size:30px;color:#c23a5e;margin-left:154px">약속 금지 · ENFJ가 추가함</div></div><div class="rw"><div class="bar"></div><div class="tm">일</div><div>(비워 둠)</div></div></div>`;
  const hlr=scr.querySelector('.rw.hl');
  const ch1=chip('만난 사람 64명 · 남은 배터리 1%',230);ch1.style.fontSize='48px';ch1.style.opacity=0;
  const ch2=chip('약속 0개 · 충전 100%',230);ch2.style.opacity=0;
  SW.forEach((x,i)=>{ev(2,x+0.05,'swoosh',0.5);ev(2,x+0.25,'cheer',0.5)});ev(2,NT,'switch',0.7);ev(2,CH1,'beep',0.8);ev(2,NT+0.3,'steps',0.5);ev(2,EX,'boing',0.6);
  ev(2,PH,'swoosh',0.7);ev(2,PH+0.6,'key',1);ev(2,PH+0.8,'key',1);ev(2,PH+1.0,'sparkle',0.8);ev(2,SHOP,'swoosh',0.5);ev(2,CH2,'ping',1);
  return t=>{
    const iu=I.userData,fu=F.userData;
    sets.forEach(g=>g.visible=false);scaleBubble(fx,0);shop.visible=false;phn.style.opacity=0;
    let stage=t<NT?(t<SW[1]?0:t<SW[2]?1:2):t<SHOP?3:4;
    if(stage<=2){const g=sets[stage];g.visible=true;back.material.color.setHex(g.userData.wall);bgEl.style.background='linear-gradient(#fff,#f3f0ff)';hemi.intensity=1.5;dl.intensity=1.1;
      const lt=t-SW[stage];
      g.userData.gs.forEach((p,k)=>{clapPose(p,t,k);p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*7+k))*0.03});
      F.position.set(-0.4,0,0.1);F.rotation.y=Math.sin(t*5)*0.6;F.userData.hip.position.y=0.8+Math.abs(Math.sin(t*9))*0.05;armUp(F,1,0.8);fu.arms[1].rotation.z=2.4+Math.sin(t*12)*0.4;fFace(F,'smile');
      I.position.set(0.5,0,0.15);I.rotation.y=0;standPose(I);iFace(I,'flat');iu.head.rotation.x=0.05*stage;
      const pct=[80,40,10][stage]-Math.round(clamp01(lt/0.9)*[20,20,6][stage]);setBatt(bt,pct,false);bt.position.set(0.5,2.12,0.15);
      cam.position.set(0,1.6,3.6-lt*0.4);cam.lookAt(0,1.6,-0.5);
    }else if(stage===3){ // 밤길: 터벅터벅
      const lt=t-NT;sets[3].visible=true;back.material.color.setHex(0x232850);bgEl.style.background='linear-gradient(#141a3a,#2a3068)';hemi.intensity=0.7;dl.intensity=0.4;
      const z=-lt*0.35;I.position.set(0.35,0,z);I.rotation.y=Math.PI;walkPose(I,lt*3,0.25);iu.head.rotation.x=0.45;iu.hip.position.y=0.74;iu.arms.forEach(a=>a.rotation.z=0);iFace(I,'flat');
      F.position.set(-0.45,0,z+0.1);F.rotation.y=lt>1.3?Math.PI-0.9:Math.PI;walkPose(F,lt*3,0.3);fFace(F,lt>1.3?'oh':'smile');
      const bl=Math.floor(t*4)%2===0;setBatt(bt,1,bl);bt.position.set(0.35,2.05,z);
      fx.position.set(-0.45,1.65,z+0.1);scaleBubble(fx,t>EX&&t<PH?pop((t-EX)/0.2):0);
      if(t>CH1&&t<SHOP)chipPop(ch1,t,CH1);
      // 휴대폰(ENFJ가 캘린더에 입력)
      if(t>PH){phn.style.opacity=1;phn.style.transform=`translateY(${(1-ease((t-PH)/0.3))*900}px)`;hlr.style.transform=`scale(${t>PH+0.9?1+0.05*pop((t-PH-0.9)/0.3):0.001})`}
      cam.position.set(0,1.55,z-3.2);cam.lookAt(0,1.45,z+1);
    }else{ // 국밥집
      const lt=t-SHOP;shop.visible=true;back.material.color.setHex(0xf4e4cc);bgEl.style.background='linear-gradient(#fff3e2,#fffaf2)';hemi.intensity=1.4;dl.intensity=1.0;ch1.style.opacity=0;
      I.position.set(0.4,0,0.15);I.rotation.y=Math.PI;sitPose(I);iu.hip.position.y=0.56;iu.arms.forEach(a=>a.rotation.x=-1.1);iu.head.rotation.x=0;iu.legs.forEach(l=>l.rotation.x=-Math.PI/2);
      F.position.set(-0.4,0,0.15);F.rotation.y=Math.PI;sitPose(F);fu.hip.position.y=0.62;fu.arms.forEach(a=>a.rotation.x=-1.1);
      // 카메라는 테이블 너머(앞쪽)에서 둘을 봄 → 둘을 테이블 뒤로 돌려 앉힘
      I.position.z=-0.95;F.position.z=-0.95;I.rotation.y=0;F.rotation.y=0;
      iFace(I,'smile');fFace(F,'smile');
      const pct=Math.min(100,1+Math.round(ease(lt/1.2)*99));setBatt(bt,pct,false);bt.position.set(0.72,1.55,-0.95);
      stm.forEach(f=>f(t));if(t>CH2)chipPop(ch2,t,CH2);
      cam.position.set(0,1.45,3.1-lt*0.1);cam.lookAt(0,1.25,-0.8);
    }
    caption(2,t);renderer.render(scene,cam);
  };
};
// ---------- S3: 남 선물 쇼핑백 폭탄 → 가계부 → '너만 쓰는 돈' 봉투 ----------
function shopBag(col,label){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.42,0.14),lamb(col));b.position.y=0.21;g.add(b);
  const h=new THREE.Mesh(new THREE.TorusGeometry(0.08,0.012,6,14,Math.PI),lamb(0x444444));h.position.y=0.42;g.add(h);
  const l=labelSprite(label,{fs:54,bg:'#ffffff',fg:'#a8304e',size:0.0011});l.center.set(0.5,0);l.position.y=0.5;l.material.depthTest=false;l.renderOrder=9;g.add(l);g.userData.l=l;return g}
function envelope(){const g=new THREE.Group();
  const m=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.38,0.02),[lamb(0xf6e7c8),lamb(0xf6e7c8),lamb(0xf6e7c8),lamb(0xf6e7c8),new THREE.MeshLambertMaterial({map:canvasTex(620,380,(x,w,h)=>{x.fillStyle='#fff4dc';x.fillRect(0,0,w,h);
    x.strokeStyle='#e8c98a';x.lineWidth=10;x.beginPath();x.moveTo(0,0);x.lineTo(w/2,h*0.45);x.lineTo(w,0);x.stroke();
    x.fillStyle='#c23a5e';x.font=`900 52px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('JUST FOR YOU',w/2,h*0.62);
    x.fillStyle='#555';x.font=`800 40px ${FONT}`;x.fillText('(no gifts for others)',w/2,h*0.84);x.fillStyle='#ff8fa8';x.font=`900 50px ${FONT}`;x.fillText('♥',w*0.88,h*0.2)})}),lamb(0xf6e7c8)]);
  g.add(m);return g}
function wallet(){const g=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.2,0.03),lamb(0xd8506e));a.rotation.x=-0.2;g.add(a);
  const b=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.2,0.03),lamb(0xc23a5e));b.position.set(0,0,0.04);g.add(b);g.userData.b=b;return g}
S[3]=()=>{
  const r=rng(4301);
  bgEl.style.background='linear-gradient(#e9f3ff,#f8fbff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.45,dir:1.05,dpos:[3,9,7]});
  niceRoom(scene,{wall:'#e6eef8',wacc:'rgba(255,255,255,0.4)',pat:'dot',floor:'#c89c74',wz:-1.6,wains:0xc9d6e8});
  wallFrame(scene,-0.9,2.3,-1.57,0.7,0.5,artSun);wallFrame(scene,0.6,2.4,-1.57,0.5,0.62,artWave);
  sofa(scene,0.2,-1.05,0xf2c4cf,2.2);pottedPlant(scene,-1.9,-1.1,1.0);rug(scene,0,0,3,2.2,'#dde8f6','#ffffff');
  const F=mkF();scene.add(F);const I=mkI();scene.add(I);
  const BG=[[0xff8fa8,'B-DAY'],[0x9cc9ff,'PROMO'],[0xffd84d,'MOVING'],[0x9df2c8,'BOSS'],[0xc9a8ff,'PARTY']];
  const bags=BG.map(([c,l],i)=>{const b=shopBag(c,l);scene.add(b);return b});
  const wl=wallet();scene.add(wl);
  const moth=labelSprite('EMPTY',{fs:60,bg:'#ffffff',fg:'#888',size:0.0022});moth.material.depthTest=false;moth.renderOrder=12;scene.add(moth);
  const hk=bF('Oh no…',{fs:72,size:0.0026});hk.material.depthTest=false;hk.renderOrder=12;scene.add(hk);
  const env=envelope();env.visible=false;scene.add(env);
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const C1=capAt(3,1),C2=capAt(3,2),C3=capAt(3,3);
  const LD=C1-0.05,HK=C1+1.3,ENV=C2-0.1,CH=C3+0.8;
  const led=el(`<div class="ledger"><div class="lh">Budget · Dec</div><div class="lr"><span>Spent on others</span><b style="color:#e2455a" class="v1">$0</b></div><div class="lr"><span>Spent on me</span><b class="v2">$0</b></div><div class="lr" style="font-size:34px;color:#777"><span>Coworker B-day · promotion · housewarming …</span><span></span></div></div>`);led.style.opacity=0;
  const v1=led.querySelector('.v1');
  const ch=chip('For others: $650 → For herself: new budget',230);ch.style.fontSize='46px';ch.style.opacity=0;
  bags.forEach((b,i)=>ev(3,0.25+i*0.28,'thudk',0.5));ev(3,1.9,'pop',0.6);ev(3,LD,'popup',1);ev(3,LD+0.3,'tick',0.8);ev(3,HK,'gasp',0.9);ev(3,ENV,'swoosh',0.7);ev(3,ENV+0.9,'sparkle',0.9);ev(3,CH,'ping',1);
  return t=>{
    const fu=F.userData,iu=I.userData;
    if(t<ENV){
      F.position.set(-0.35,0,0.1);F.rotation.y=0.25;standPose(F);
      bags.forEach((b,i)=>{const t0=0.2+i*0.28;const k=ease((t-t0)/0.25);b.visible=t>t0;b.position.set(-0.95+(i%3)*0.36+(i>2?0.18:0),(1-k)*0.8+(i>2?0.42:0),0.25+(i>2?0:0.05));b.userData.l.visible=true});
      wl.position.set(-0.05,1.12,0.4);wl.rotation.set(0,0.3,0);wl.visible=t>1.6;wl.userData.b.rotation.x=t>1.8?-1.2:0;
      moth.position.set(0.05,1.42,0.4);scaleBubble(moth,t>1.9&&t<LD?pop((t-1.9)/0.2):0);
      armUp(F,1,0);fu.arms[1].rotation.x=-1.0;fFace(F,t<HK?'smile':'oh');
      I.position.set(0.65,0,0.0);I.rotation.y=-0.45;standPose(I);iFace(I,'flat');
      if(t>LD){iu.arms[1].rotation.x=-1.4;if(!iu.ph)iu.ph=holdObj(I,1,phoneMesh(),-0.62,0.1);iu.ph.visible=true}
      popEl(led,t,LD);led.style.opacity=t>LD?1:0;
      const n=Math.round(ease((t-LD-0.3)/0.9)*650);v1.textContent='$'+n.toLocaleString();
      hk.position.set(-0.35,1.62,0.2);scaleBubble(hk,t>HK?pop((t-HK)/0.2):0);
      cam.position.set(0,1.45,3.9-t*0.06);cam.lookAt(0,1.35,-0.2);
    }else{ // 봉투 클로즈업
      led.style.opacity=0;scaleBubble(hk,0);scaleBubble(moth,0);bags.forEach(b=>b.visible=false);wl.visible=false;if(iu.ph)iu.ph.visible=false;
      const lt=t-ENV;F.position.set(-0.32,0,0.1);F.rotation.y=0.45;I.position.set(0.38,0,0.1);I.rotation.y=-0.45;standPose(I);standPose(F);
      const k=ease(lt/0.6);iu.arms[0].rotation.x=-1.25*k;fu.arms[1].rotation.x=lt>1.2?-1.1:0;
      env.visible=true;env.position.set(0.12-k*0.05,1.12+k*0.12,0.52);env.rotation.set(-0.1,-0.15,0.05);
      iFace(I,'flat');iBlush(I,lt>1.0?0.6:0);fFace(F,lt>1.6?'cry':'oh');fTears(F,t,lt>1.6);
      if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
      cam.position.set(0.05,1.35,2.6-lt*0.08);cam.lookAt(0.05,1.12,0.2);
    }
    caption(3,t);renderer.render(scene,cam);
  };
};
// ---------- S4: "나 사랑해?" → "…말 안 해도 알잖아." → 화장실 거울 앞 47번 연습 → 수건 ----------
S[4]=()=>{
  const r=rng(4401);
  // 장면 A: 밤 소파
  const sA=new THREE.Scene();addLights(sA,{sky:0xc8c8ff,ground:0x40385a,hemi:1.0,dir:0.55,sun:0xffe0c0});
  niceRoom(sA,{wall:'#5a5f96',wacc:'rgba(255,255,255,0.08)',pat:'dot',floor:'#8a6a52',wz:-1.6});
  sofa(sA,0,-0.75,0xf2c4cf,2.4);floorLamp(sA,1.6,-1.1,true);pottedPlant(sA,-1.7,-1.1,1.0);
  const tv=new THREE.Mesh(new THREE.PlaneGeometry(1.0,0.6),basic(0x9cc9ff));tv.position.set(-0.9,2.2,-1.57);sA.add(tv);
  const Fa=mkF();Fa.position.set(-0.45,0,-0.55);sitPose(Fa);Fa.userData.hip.position.y=0.66;Fa.rotation.y=0.35;sA.add(Fa);
  const Ia=mkI();Ia.position.set(0.45,0,-0.55);sitPose(Ia);Ia.userData.hip.position.y=0.56;Ia.rotation.y=-0.2;sA.add(Ia);
  const q=bF('Do you love me?',{fs:64,size:0.0018});q.material.depthTest=false;q.renderOrder=10;sA.add(q);
  const a=bI('…You already know.',{fs:62,size:0.0017});a.material.depthTest=false;a.renderOrder=11;sA.add(a);
  const d=bF('…',{fs:72,size:0.0024});sA.add(d);
  // 장면 B: 화장실 거울 (거울 속 ISTJ = 정면을 보는 복제)
  const sB=new THREE.Scene();addLights(sB,{hemi:1.35,dir:0.9,dpos:[2,8,6]});
  const tile=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#dff3f0';x.fillRect(0,0,w,h);x.strokeStyle='#ffffff';x.lineWidth=6;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(w,i*64);x.stroke()}});
  tile.wrapS=tile.wrapT=THREE.RepeatWrapping;tile.repeat.set(6,3);
  const wm=new THREE.MeshLambertMaterial({map:tile});const wall={position:{}};
  [[-2.84,3,4.32,6],[2.84,3,4.32,6],[0,4.34,1.36,3.32],[0,0.61,1.36,1.22]].forEach(([x,y,w,h])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),wm);m.position.set(x,y,-0.3);sB.add(m)});
  const side=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.46),basic(0xbfdcdf));side.rotation.y=Math.PI/2;side.position.set(-0.68,1.95,-1.0);sB.add(side);
  const side2=side.clone();side2.rotation.y=-Math.PI/2;side2.position.x=0.68;sB.add(side2);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(10,10),lamb(0xe8eef2));fl.rotation.x=-Math.PI/2;sB.add(fl);
  [[0,2.72,1.5,0.08],[0,1.18,1.5,0.08],[-0.72,1.95,0.08,1.6],[0.72,1.95,0.08,1.6]].forEach(([x,y,w,h])=>{const f=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.06),lamb(0xffffff));f.position.set(x,y,-0.27);sB.add(f)});
  // 거울 속 방(거울 뒤 공간)
  const mroom=new THREE.Mesh(new THREE.PlaneGeometry(1.36,1.46),basic(0xcfe9ee));mroom.position.set(0,1.95,-1.6);sB.add(mroom);
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(1.36,1.46),new THREE.MeshBasicMaterial({color:0xe8fbff,transparent:true,opacity:0.18}));glass.position.set(0,1.95,-0.235);sB.add(glass);
  // 거울 밖은 벽으로 가림(거울 속 공간이 벽 뒤에 있음) → 벽에 구멍 대신 프레임 안쪽만 보이게 마스크
  const sink=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.12,0.55),lamb(0xffffff));sink.position.set(0,0.9,0.0);sB.add(sink);
  const ped=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.85,0.4),lamb(0xf2f4f6));ped.position.set(0,0.43,-0.05);sB.add(ped);
  const Ir=mkI();Ir.position.set(0.3,0,-1.25);sB.add(Ir); // 거울 속(정면)
  const Ib=mkI();Ib.position.set(0.3,0,0.95);Ib.rotation.y=Math.PI;sB.add(Ib); // 실제(뒷모습)
  const bb=bI('I l…',{fs:76,size:0.0024});bb.material.depthTest=false;bb.renderOrder=10;sB.add(bb);
  const towel=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.5,0.08),lamb(0xffffff));towel.visible=false;sB.add(towel);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(0.61,0.06,0.085),lamb(0x9cc9ff));towel.add(stripe);
  const camA=new THREE.PerspectiveCamera(46,W/H,0.1,100),camB=new THREE.PerspectiveCamera(42,W/H,0.1,100);
  const cnt=chip('Practice #1',230);cnt.style.opacity=0;
  const ch=chip('Practice #47 · Success: 0',230);ch.style.opacity=0;
  const C1=capAt(4,1),C2=capAt(4,2),Q=0.35,A=1.7,D=2.55,B=C1+0.1,TW=vEnd(4)-0.9,CH=TW+0.35;
  const SAY=['I l…','I lo…','I l…','I lov…','I love y…','…'];
  ev(4,Q,'pop',0.7);ev(4,A,'pop',0.6);ev(4,D,'boing',0.5);ev(4,B,'swoosh',0.6);
  for(let i=0;i<9;i++)ev(4,B+0.4+i*((TW-B-0.6)/9),'tick',0.5);ev(4,TW,'swoosh',0.7);ev(4,CH,'ping',1);
  return t=>{
    if(t<B){
      bgEl.style.background='linear-gradient(#1e2246,#343a70)';
      fFace(Fa,t>D?'frown':'smile');iFace(Ia,'flat');Fa.userData.arms.forEach(x=>x.rotation.x=-0.9);Ia.userData.arms.forEach(x=>x.rotation.x=-0.8);
      Ia.userData.head.rotation.y=t>A&&t<A+0.9?0.25:0;
      q.position.set(-0.3,1.62,-0.4);scaleBubble(q,t>Q&&t<D?pop((t-Q)/0.22):0);
      a.position.set(0.3,1.98,-0.4);scaleBubble(a,t>A?pop((t-A)/0.22):0);
      d.position.set(-0.45,1.55,-0.4);scaleBubble(d,t>D?pop((t-D)/0.2):0);
      cnt.style.opacity=0;ch.style.opacity=0;
      camA.position.set(0,1.45,3.5-t*0.1);camA.lookAt(0,1.45,-0.6);
      caption(4,t);renderer.render(sA,camA);return}
    bgEl.style.background='linear-gradient(#dff3f0,#f4fbfa)';
    const lt=t-B,span=TW-B,n=Math.min(47,1+Math.floor(lt/span*47));
    cnt.textContent=`Practice #${n}`;if(t<TW+0.3)chipPop(cnt,lt,0);else cnt.style.opacity=0;
    [Ir,Ib].forEach(P=>{const u=P.userData;standPose(P);
      // 넥타이 고쳐 매기 → 입만 뻐끔
      const tieK=lt<0.9?1:0;u.arms[1].rotation.x=-1.9*tieK-0.1;u.arms[0].rotation.x=-1.9*tieK-0.1;u.arms[0].rotation.z=0.35*tieK;u.arms[1].rotation.z=-0.35*tieK;
      const mouth=Math.floor(lt*5)%2===0;iFace(P,lt>0.9&&mouth?'oh':'flat');iBlush(P,clamp01(lt/span*1.4));u.head.rotation.x=lt>span*0.8?0.25:0});
    const si=Math.floor((lt-0.9)/0.75);bb.position.set(0.3,2.45,-1.2);
    if(lt>0.9&&t<TW){setBubble(bb,SAY[si%SAY.length],{...EB,fs:76,size:0.0024});scaleBubble(bb,pop(((lt-0.9)%0.75)/0.18))}else scaleBubble(bb,0);
    // 수건으로 얼굴 가림
    if(t>TW){const k=ease((t-TW)/0.35);towel.visible=true;towel.position.set(0.3,1.0+k*0.75,-1.0);Ir.userData.arms.forEach(x=>x.rotation.x=-2.6*k)}else towel.visible=false;
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    camB.position.set(-0.55,1.85,3.0);camB.lookAt(0.15,1.85,-1.0);
    caption(4,t);renderer.render(sB,camB);
  };
};
// ---------- S5: 해외 출장 호텔 PM 9:59 → 10:00 정각 전화 → 통화 기록 1,095일 → 서울 AM 6:00 · 현지 PM 10:00 → "…내일도 10시에 전화할게." ----------
function skylineTex(){return canvasTex(512,420,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#141a40');g.addColorStop(1,'#3a3a78');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#fff';for(let i=0;i<30;i++)x.fillRect((i*97)%w,(i*53)%(h*0.5),2,2);
  x.fillStyle='#22264a';for(let i=0;i<9;i++)x.fillRect(i*58,h-90-(i%3)*35,50,140);
  x.strokeStyle='#ffd27a';x.lineWidth=7;x.beginPath();x.moveTo(330,h-10);x.lineTo(375,110);x.lineTo(420,h-10);x.stroke();x.beginPath();x.moveTo(345,h-120);x.lineTo(405,h-120);x.stroke();x.beginPath();x.moveTo(358,h-210);x.lineTo(392,h-210);x.stroke();
  x.fillStyle='#ffe39a';for(let i=0;i<40;i++)x.fillRect((i*37)%w,h-60+(i%5)*10,4,4);x.strokeStyle='#fff';x.lineWidth=14;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()})}
S[5]=()=>{
  const r=rng(4501);
  // 호텔(현지)
  const sH=new THREE.Scene();addLights(sH,{sky:0xd0c8ff,ground:0x40385a,hemi:1.0,dir:0.6,sun:0xffd8b0});
  niceRoom(sH,{wall:'#d9c7b0',wacc:'rgba(255,255,255,0.15)',pat:'stripe',floor:'#7a5a48',wz:-1.8,wains:0x9a7a62});
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.25),new THREE.MeshBasicMaterial({map:skylineTex()}));win.position.set(-1.1,2.05,-1.77);sH.add(win);curtains(sH,-1.1,2.05,-1.72,1.9,1.6,0xc98a6a);
  bed(sH,0.55,-0.55,0xffffff,1.9);pendant(sH,1.8,2.6,-1.2,0xffd27a);
  const sc=suitcase(0x4a5aa8,1);sc.position.set(-1.4,0,-0.4);sH.add(sc);
  const F=mkF();sH.add(F);
  const bph=phoneMesh();bph.rotation.x=-Math.PI/2;bph.position.set(1.05,0.63,0.3);sH.add(bph);const glow=glowSprite('rgba(170,210,255,1)',0.9);glow.position.set(1.05,0.7,0.3);sH.add(glow);
  // 서울(ISTJ 방, 새벽)
  const sS=new THREE.Scene();addLights(sS,{sky:0xb8c8ff,ground:0x30304a,hemi:0.9,dir:0.5,sun:0xc8d8ff});
  niceRoom(sS,{wall:'#4a5486',wacc:'rgba(255,255,255,0.08)',pat:'dot',floor:'#6a5a50',wz:-1.6});
  const wS=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.0),new THREE.MeshBasicMaterial({map:canvasTex(240,200,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3a7a');g.addColorStop(1,'#ffb08a');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=10;x.strokeRect(0,0,w,h)})}));wS.position.set(0.9,2.1,-1.57);sS.add(wS);
  bed(sS,-0.3,-0.5,0x9cc9ff,1.9);
  const I=mkI();I.position.set(-0.3,0,-0.2);sitPose(I);I.userData.hip.position.y=0.62;sS.add(I);const iph=holdObj(I,1,phoneMesh(),-0.62,0.1);
  const ib=bI('…I’ll call you again at ten tomorrow.',{fs:60,size:0.0018});ib.material.depthTest=false;ib.renderOrder=10;sS.add(ib);
  const fq=bF('Do you love me?',{fs:60,size:0.0018});fq.material.depthTest=false;fq.renderOrder=10;sH.add(fq);
  const camH=new THREE.PerspectiveCamera(46,W/H,0.1,100),camS=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const C1=capAt(5,1),C2=capAt(5,2),C3=capAt(5,3);
  const RING=1.35,CALL=2.0,LOG=C1+1.0,SPL=C2-0.1,FQ=C3-0.7,CH=C3+1.6;
  const clk=chip('Local PM 9:59',230);clk.style.opacity=0;
  const phn=phoneUI(300,900);phn.style.opacity=0;const scr=phn.querySelector('.kscr');
  scr.innerHTML=`<div class="call"><div class="av">ISTJ</div><div class="nm">ISTJ ♥</div><div class="st">Incoming call</div><div class="say">…How was your day?</div><div class="btns"><i style="background:#ff4a5a"></i><i style="background:#3ccf6a"></i></div></div><div class="logl" style="opacity:0"><div class="lgh">Recent · ISTJ ♥</div><div class="lgs"></div></div>`;
  const st=scr.querySelector('.st'),say=scr.querySelector('.say'),btns=scr.querySelector('.btns'),logl=scr.querySelector('.logl'),lgs=scr.querySelector('.lgs');
  const DAYS=[];for(let i=0;i<12;i++){const d=document.createElement('div');d.className='lgr';lgs.appendChild(d);DAYS.push(d)}
  const ch=chip('1,095 days of calls · 0 missed',1450);ch.style.fontSize='48px';ch.style.opacity=0;
  const sl=el(`<div class="split" style="opacity:0"></div>`);
  const lb1=el(`<div class="slab" style="top:200px;opacity:0">Seoul AM 6:00</div>`),lb2=el(`<div class="slab" style="top:1000px;opacity:0">Local PM 10:00</div>`);
  ev(5,0.3,'thud',0.8);ev(5,RING,'buzz2',1);ev(5,RING+0.5,'buzz2',1);ev(5,CALL,'popup',0.9);ev(5,CALL+0.5,'pop',0.6);
  for(let i=0;i<10;i++)ev(5,LOG+i*0.18,'tick',0.45);ev(5,SPL,'swoosh',0.7);ev(5,FQ,'pop',0.6);ev(5,C3+0.1,'pop',0.6);ev(5,CH,'ping',1);
  return t=>{
    const fu=F.userData;
    // 호텔 상태
    const fl=ease(t/0.4);F.position.set(0.55,0,0.45);F.rotation.y=0;
    if(t<RING+0.3){sitPose(F);fu.hip.position.y=0.66-fl*0.04;fu.head.rotation.x=0.45*fl;fu.arms.forEach(a=>a.rotation.x=-0.3);fFace(F,'frown');}
    else{fu.head.rotation.x=0;sitPose(F);fu.hip.position.y=0.66;fFace(F,t>CALL+0.6?'cry':'oh');fu.arms[1].rotation.x=-2.0;fTears(F,t,t>CALL+0.8&&t<SPL)}
    if(!fu.hp){fu.hp=holdObj(F,1,phoneMesh(),-0.62,0.1);}fu.hp.visible=t>RING+0.3;bph.visible=t<RING+0.3;
    const vib=t>RING&&t<RING+0.3+0.6;bph.position.x=1.05+(vib?Math.sin(t*90)*0.01:0);glow.visible=vib;glow.material.opacity=0.6+0.4*Math.sin(t*20);
    clk.textContent=t<RING?'Local PM 9:59':'Local PM 10:00';if(t<LOG)chipPop(clk,t,0.1);else clk.style.opacity=0;
    // 폰 UI
    const pv=t>CALL&&t<SPL;phn.style.opacity=pv?1:0;phn.style.transform=`translateY(${(1-ease((t-CALL)/0.3))*900}px)`;
    st.textContent=t<CALL+0.45?'Incoming call':'On call 00:0'+Math.min(9,Math.floor(t-CALL-0.45));btns.style.opacity=t<CALL+0.45?1:0;
    say.style.opacity=t>CALL+0.5?1:0;say.style.transform=`scale(${pop((t-CALL-0.5)/0.25)})`;
    logl.style.opacity=t>LOG?1:0;
    if(t>LOG){const n=Math.min(1095,Math.round(ease((t-LOG)/(SPL-LOG-0.2))*1094)+1);DAYS.forEach((d,i)=>{const k=n-i;d.innerHTML=k>0?`<div>Day ${k} · PM 10:00</div><span>Call ✔</span>`:'';d.style.opacity=k>0?1:0})}
    if(t<SPL){scaleBubble(fq,0);scaleBubble(ib,0);sl.style.opacity=0;lb1.style.opacity=0;lb2.style.opacity=0;
      camH.position.set(0.4,1.5,3.4-t*0.08);camH.aspect=W/H;camH.updateProjectionMatrix();camH.lookAt(0.5,1.3,0.0);caption(5,t);renderer.render(sH,camH);return}
    // 분할: 위 서울 새벽 / 아래 현지 밤
    sl.style.opacity=1;lb1.style.opacity=1;lb2.style.opacity=1;
    const iu=I.userData;iu.arms[1].rotation.x=-2.5;iu.arms[1].rotation.z=-0.2;iFace(I,t>C3?'flat':'flat');iBlush(I,t>C3?0.85:0.2);
    fu.arms[1].rotation.x=-2.5;fu.arms[1].rotation.z=0.3;fTears(F,t,false);fFace(F,t>C3+0.6?'cry':'smile');
    fq.position.set(0.55,1.62,0.45);scaleBubble(fq,t>FQ&&t<C3+0.2?pop((t-FQ)/0.2):0);
    ib.position.set(-0.3,1.72,-0.2);scaleBubble(ib,t>C3?pop((t-C3)/0.22):0);
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    camS.aspect=W/(H/2);camS.updateProjectionMatrix();camS.position.set(-0.3,1.45,2.7);camS.lookAt(-0.3,1.5,-0.3);
    camH.aspect=W/(H/2);camH.updateProjectionMatrix();camH.position.set(0.55,1.35,2.9);camH.lookAt(0.55,1.45,0.3);
    renderSplit(sS,camS,sH,camH);caption(5,t);
  };
};
// ---------- S6: 밤 골목, 둘이 손 흔들기 (질문 엔딩) ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#121735,#28306a 60%,#3e3f7a)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a3068,14,40);addLights(scene,{sky:0x9aa8ff,ground:0x202040,hemi:1.2,dir:0.6,sun:0xd0d8ff});
  const r=rng(4601);stars(scene,220,r,{y0:4,h:22,z:-24,w:60});
  const moon=new THREE.Mesh(new THREE.CircleGeometry(1.0,24),basic(0xfff0c0));moon.position.set(3.0,8.5,-22);scene.add(moon);const mg=glowSprite('rgba(255,240,190,1)',6);mg.position.copy(moon.position);scene.add(mg);
  for(let i=0;i<7;i++){const h=makeHouse(r,{w:2+r()*0.8,h:1.8+r()*0.8});h.position.set(-7+i*2.4,0,-5-(i%2)*0.8);scene.add(h)}
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(0x3a4060));gr.rotation.x=-Math.PI/2;scene.add(gr);
  sidewalk(scene,0);streetLamp(scene,-1.8,-1.2);
  const I=mkI();I.position.set(-0.45,0,0);I.rotation.y=0.15;scene.add(I);const iph=holdObj(I,0,phoneMesh(),-0.62,0.1);
  const F=mkF();F.position.set(0.45,0,0.05);F.rotation.y=-0.15;scene.add(F);
  const hb=makeBubble('♥',{bg:'#ffe0f0',fg:'#e2557a',fs:80,size:0.0036});hb.position.set(0,1.9,0.1);scene.add(hb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:96px">Do you know any<br><span style="color:${C_E}">ISTJ</span>×<span style="color:${C_W}">ENFJ</span><br>couples?</div><div class="end2 out" style="top:800px">Tag them in the comments!</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');const T2=capAt(6,1);
  ev(6,0.1,'pop',0.6);ev(6,0.45,'sparkle',0.5);ev(6,T2,'pop',0.6);
  return t=>{
    armUp(F,1,1);F.userData.arms[1].rotation.z=2.6+Math.sin(t*9)*0.35;F.userData.hip.position.y=0.8+Math.abs(Math.sin(t*6))*0.05;fFace(F,'smile');
    armUp(I,1,0.85);I.userData.arms[1].rotation.z=-0.2+Math.sin(t*3)*0.15;iFace(I,'smile');iBlush(I,0.5);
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