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
