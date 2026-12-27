// ---------- 등장인물: INFJ 여자 + 좋아하는 남자(하늘색 니트) + 친구 + 머릿속 탐정 사무소 ----------
function mkJ(o={}){ // INFJ 여자: 초록 가디건 + 아이보리 치마, 밤색 매끈한 머리 + 어깨 땋은 머리. det=머릿속 탐정(모자·망토)
  const p=makePerson(rng(31),{shirt:0x6fb892,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(0xfff0d2));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smoothM(0x6b3d2a);m.side=THREE.DoubleSide;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.266,44,26,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.46;h.add(cap);
  const tp=new THREE.Mesh(new THREE.SphereGeometry(0.27,44,26,0,Math.PI*2,0,Math.PI*0.44),m);tp.scale.set(1.02,1.07,1.02);tp.position.set(0,0.248,-0.012);tp.rotation.x=-0.4;h.add(tp);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.268,44,28,Math.PI,Math.PI,0,Math.PI*0.76),m);bk.position.y=0.25;h.add(bk);
  for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.036,0.2,8,20),m);s.position.set(sx*0.243,0.2,0.05);s.rotation.z=sx*0.06;h.add(s)}
  if(!o.det){const br=new THREE.Group();[[0.235,0.06,0.03,0.07],[0.25,-0.01,0.09,0.068],[0.25,-0.08,0.13,0.064],[0.243,-0.145,0.15,0.058],[0.236,-0.2,0.16,0.05]].forEach(([x,y,z,r])=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),m);s.scale.set(1,0.82,0.9);s.position.set(x,y,z);br.add(s)});const tie=new THREE.Mesh(new THREE.TorusGeometry(0.036,0.014,10,24),smooth(0xffd36e));tie.rotation.x=Math.PI/2;tie.position.set(0.234,-0.238,0.163);br.add(tie);const tl=new THREE.Mesh(new THREE.SphereGeometry(0.04,24,18),m);tl.scale.set(0.9,1.25,0.8);tl.position.set(0.233,-0.275,0.165);br.add(tl);h.add(br);u.braid=br}
  const inn=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.6,0.02),lamb(0xfff6e2));inn.position.set(0,0.33,0.165);u.hip.add(inn);
  if(o.det){const hm=smooth(0xb98a56),h2=smooth(0x8e6438);const ht=new THREE.Mesh(new THREE.SphereGeometry(0.29,40,24,0,Math.PI*2,0,Math.PI*0.5),hm);ht.scale.set(1,0.95,1);ht.position.set(0,0.32,-0.01);ht.rotation.x=-0.16;h.add(ht);const bd=new THREE.Mesh(new THREE.TorusGeometry(0.283,0.022,12,44),h2);bd.rotation.x=Math.PI/2-0.16;bd.position.set(0,0.33,-0.01);h.add(bd);const bm=new THREE.Mesh(new THREE.SphereGeometry(0.2,36,20),h2);bm.scale.set(1.0,0.12,0.72);bm.position.set(0,0.375,0.25);bm.rotation.x=0.12;h.add(bm);
    const cp=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.42,0.34,28),smooth(0xb98a56));cp.scale.z=0.72;cp.position.y=0.47;u.hip.add(cp);const bt=new THREE.Mesh(new THREE.SphereGeometry(0.025,14,10),smooth(0x5a3c20));bt.position.set(0,0.5,0.27);u.hip.add(bt)}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  if(o.mini){p.scale.setScalar(0.62);h.scale.setScalar(1.9);h.position.y=0.6}addShadow(p);eFace(p,'smile');return p}
function mkG(){ // 친구·동료 여자: 분홍 블라우스 + 흰 치마, 긴 흑갈색 머리 + 앞머리, MBTI 안 밝힘
  const p=makePerson(rng(31),{shirt:0xffb3cb,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(0xffffff));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smoothM(0x3a2c30);m.side=THREE.DoubleSide;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(1.0,0.25,0.42);bang.position.set(0,0.378,0.145);h.add(bang);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,24,Math.PI,Math.PI,0,Math.PI*0.72),m);bk.position.y=0.25;h.add(bk);
  const lb=new THREE.Mesh(new THREE.CapsuleGeometry(0.2,0.34,8,24),m);lb.scale.set(1.2,1,0.6);lb.position.set(0,0.04,-0.13);h.add(lb);for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.055,0.36,6,16),m);s.position.set(sx*0.238,0.1,0.045);s.rotation.z=sx*0.05;h.add(s)}
  for(let i=0;i<2;i++){const c=new THREE.Mesh(new THREE.CapsuleGeometry(0.014,0.07,6,12),smooth(i?0xffffff:0xffd84d));c.rotation.z=1.1;c.position.set(0.175,0.4-i*0.045,0.17);h.add(c)}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  addShadow(p);eFace(p,'smile');return p}
function eFace(p,m){const u=p.userData;u.smile.visible=m==='smile';u.open.visible=m==='grin'||m==='joy'||m==='heart';u.oh.visible=m==='oh';u.frown.visible=m==='frown'||m==='puff';u.pt.visible=m==='flat';
  u.arcs.forEach(e=>e.visible=m==='joy');u.hearts.forEach(e=>e.visible=m==='heart');u.eyes.forEach(e=>e.visible=m!=='joy'&&m!=='heart');u.ck.forEach(c=>c.scale.setScalar(m==='puff'?1.8:m==='heart'||m==='joy'?1.45:1.1))}
function eTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;d.position.set((i?1:-1)*0.12,0.18-((t*1.6+i*0.5)%1)*0.11,0.24)})}
const FC=[[0xf2c45a,0x4a3426],[0x9ad19a,0x2a2220],[0xc9a8ff,0x6b4a2f],[0xff9f7a,0x1d1d24],[0x8ab4e8,0x4a3426],[0xf2a7b8,0x3a2f2a],[0xd8d2c0,0x2a2220],[0x7fd0c4,0x6b4a2f]];
function friend(i){const [s,hr]=FC[i%8];const g=i%2;const p=makePerson(rng(100+i*7),{shirt:s,pants:[0x4a5266,0x6b6257,0x55506a][i%3],hair:hr});const h=p.userData.head;if(g){h.children[1].visible=false;const hm=smoothM(hr);hm.side=THREE.DoubleSide;hairBob(h,hm);h.children.forEach(o=>{if(o.geometry.parameters.width===0.11)o.visible=false})}h.children[0].material=skinMat([0xffdcc0,0xf6cfae,0xffe3cf][i%3]);p.scale.setScalar(0.8+(i%3)*0.03);h.scale.setScalar(1.3);const m=new THREE.Mesh(new THREE.CircleGeometry(0.045,20,Math.PI,Math.PI),basic(0xa8384e));m.position.set(0,0.165,0.249);h.add(m);addShadow(p);return p}
function street(o={}){const R=new THREE.Scene();R.fog=new THREE.Fog(o.fog||0xdff0ff,18,60);addLights(R,{sky:0xffffff,ground:0xb8b0a0,hemi:2.5,dir:1.5,dpos:[4,7,8],sun:o.sun||0xffffff});const r=rng(o.seed||21);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(60,80),lamb(o.ground||0xb7d3a0));g.rotation.x=-Math.PI/2;g.position.z=-20;R.add(g);sidewalk(R,0.4,40,4.6);
  for(let i=0;i<7;i++){const b=makeBuilding(r,3,3+r()*4,3,{lit:o.lit||0.05,win:o.win||'#8fb0cc',wall:pick(r,o.walls||['#f3e3cf','#dfe6ee','#f6d9cf','#e3ecd9'])});b.position.set(-10+i*3.4,b.position.y,-24);R.add(b)}
  for(const [x,z] of[[-2.1,-2.6],[2.1,-2.8],[-3.3,-6],[3.3,-6.4]])tree(R,x,z,1.1,o.leaf||0x7cbf74);return R}



function mkCrush(o={}){ // 좋아하는 남자: 세이지 초록 니트 + 진한 갈색 머리, MBTI 안 밝힘. suit=턱시도
  const p=makePerson(rng(58),{shirt:0xbfe0f5,pants:o.suit?0x2c3040:0x6a5a4a});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(0xffdcc0);u.arms.forEach(a=>a.children[1].material=lamb(0xffdcc0));h.children[1].visible=false;hideDefaultFace(h);
  const m=smooth(0x4f3222);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.264,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.25;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.64),m);bk.position.y=0.25;h.add(bk);
  cap.rotation.x=-0.46;const tp=new THREE.Mesh(new THREE.SphereGeometry(0.27,44,26,0,Math.PI*2,0,Math.PI*0.44),m);tp.scale.set(1.02,1.08,1.02);tp.position.set(0,0.248,-0.012);tp.rotation.x=-0.38;h.add(tp);
  u.arcs=[];u.dots=[];u.ck=[];for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.TorusGeometry(0.036,0.012,8,18,Math.PI),basic(0x3a2418));e.position.set(sx*0.095,0.24,0.242);h.add(e);u.arcs.push(e);
    const o=new THREE.Mesh(new THREE.SphereGeometry(0.04,20,16),basic(0x3a2418));o.scale.set(0.85,1.15,0.5);o.position.set(sx*0.095,0.25,0.234);h.add(o);const hl=new THREE.Mesh(new THREE.SphereGeometry(0.013,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.013,0.268,0.254);h.add(hl);u.dots.push(o,hl);
    const br=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.012),basic(0x4f3222));br.position.set(sx*0.1,0.325,0.238);br.rotation.z=-sx*0.35;h.add(br);u.dots.push(br);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.042,20),new THREE.MeshBasicMaterial({color:0xffa9a0,transparent:true,opacity:0.7}));ck.position.set(sx*0.155,0.18,0.214);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const mo=new THREE.Mesh(new THREE.CircleGeometry(0.05,24,Math.PI,Math.PI),basic(0xa8384e));mo.position.set(0,0.178,0.253);h.add(mo);u.mo=mo;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.033,0.011,8,16,Math.PI),basic(0xa8384e));fr.position.set(0,0.135,0.247);h.add(fr);u.fr=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.03,14,10),basic(0x9a3048));om.scale.set(1,1.2,0.4);om.position.set(0,0.15,0.242);h.add(om);u.om=om;
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.035,8,20),lamb(o.suit?0x2c3040:0xf4efe2));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  const hem=new THREE.Mesh(new THREE.BoxGeometry(0.54,0.08,0.34),lamb(o.suit?0x2c3040:0xf4efe2));hem.position.y=0.04;u.hip.add(hem);
  const kn=new THREE.MeshLambertMaterial({color:o.suit?0x343a50:0x86b6ee,emissive:o.suit?0:0x0a1424,flatShading:true});p.traverse(o=>{if(o.isMesh&&o.material===lamb(0xbfe0f5))o.material=kn});
  p.scale.setScalar(0.86);h.scale.setScalar(1.28);h.position.y=0.64;if(o.suit){const sh=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.5,0.02),lamb(0xffffff));sh.position.set(0,0.4,0.172);u.hip.add(sh);for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.09,4),lamb(0xff7f9c));w.rotation.z=s*Math.PI/2;w.position.set(s*0.045,0.6,0.2);u.hip.add(w)}}addShadow(p);cFace(p,'happy');return p}
function cFace(p,m){const u=p.userData;u.arcs.forEach(e=>e.visible=m==='happy');u.dots.forEach(e=>e.visible=m!=='happy');u.mo.visible=m==='happy';u.fr.visible=m==='sad';u.om.visible=m==='oh'}
function redden(p,k){const m=p.userData.head.children[0].material;if(!p.userData.sk){p.userData.sk=m.color.clone();p.userData.rd=new THREE.Color(0xff8f80)}m.color.copy(p.userData.sk).lerp(p.userData.rd,k)}
function cBlush(p,k){p.userData.ck.forEach(c=>{c.scale.setScalar(1+k*0.7);c.material.opacity=0.7+0.25*k})}
function smile2(p){const u=p.userData;u.arcs.forEach(e=>e.visible=false);u.dots.forEach(e=>e.visible=true);u.mo.visible=true;u.fr.visible=u.om.visible=false}
function lens(){const g=new THREE.Group();const r=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.022,12,36),smooth(0xffc44d));g.add(r);const gl=new THREE.Mesh(new THREE.CircleGeometry(0.12,32),new THREE.MeshBasicMaterial({color:0xcfeeff,transparent:true,opacity:0.55,side:THREE.DoubleSide}));g.add(gl);const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.022,0.17,6,14),smooth(0x7a4f30));s.position.y=-0.23;g.add(s);return g}
function extinguisher(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CapsuleGeometry(0.1,0.28,10,26),smooth(0xe23b3b));b.position.y=0.24;g.add(b);const l=new THREE.Mesh(new THREE.CylinderGeometry(0.102,0.102,0.12,26),smooth(0xffffff));l.position.y=0.22;g.add(l);const t=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.08,16),smooth(0x33343f));t.position.y=0.5;g.add(t);const hd=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.03,0.05),smooth(0x33343f));hd.position.set(0.03,0.55,0);g.add(hd);const hs=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.016,10,24,Math.PI),smooth(0x33343f));hs.rotation.z=-Math.PI/2;hs.position.set(0.05,0.42,0.02);g.add(hs);return g}
function flame(s=1){const g=new THREE.Group();[[0xff5a2e,0.2,0.62,0],[0xff9a2e,0.14,0.44,0.05],[0xffe14d,0.08,0.26,0.1]].forEach(([c,r,h,z])=>{const pts=[];for(let i=0;i<=18;i++){const k=i/18;pts.push(new THREE.Vector2(r*Math.sin(Math.PI*Math.pow(k,0.62))*(1-k*0.15)+0.0001,h*k))}const m=new THREE.Mesh(new THREE.LatheGeometry(pts,30),basic(c));m.position.z=z;g.add(m)});g.scale.setScalar(s);return g}
// 복도: 게시판 '소화기 사용법' + 소화기 + 문 + 창
function corridor(o={}){const R=new THREE.Scene();R.background=new THREE.Color(0xf3ead8);addLights(R,{hemi:2.6,dir:1.5,dpos:[3,8,8]});niceRoom(R,{wall:'#f3ead8',wacc:'rgba(255,255,255,0.5)',pat:'stripe',floor:'#cfa27a',wz:-1.2,wains:0xa9cdb4});
  const bd=boardMesh(1.0,1.0,(x,w,h)=>{x.fillStyle='#fffdf6';x.fillRect(0,0,w,h);x.fillStyle='#e23b3b';x.fillRect(0,0,w,h*0.26);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`900 62px ${FONT}`;x.fillText('소화기 사용법',w/2,h*0.135);x.fillStyle='#3a3f4a';x.textAlign='left';x.font=`800 46px ${FONT}`;['1. 안전핀을 뽑는다','2. 불을 향한다','3. 꽉 누른다'].forEach((s,i)=>x.fillText(s,30,h*(0.42+i*0.2)))},0xb98a56);bd.position.set(o.bx??0.55,1.72,-1.16);R.add(bd);const ex=extinguisher();ex.position.set((o.bx??0.55)+(o.ex??0.72),0,-0.95);ex.scale.setScalar(1.15);R.add(ex);
  const d=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(1.0,2.2,0.06),lamb(0xffffff));a.position.y=1.1;d.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(0.86,2.08,0.06),lamb(0x8fb8d8));b.position.set(0,1.04,0.02);d.add(b);const w=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.6),basic(0xdff2ff));w.position.set(0,1.55,0.055);d.add(w);const k=new THREE.Mesh(new THREE.SphereGeometry(0.04,18,14),smooth(0xffc44d));k.position.set(0.32,1.0,0.08);d.add(k);d.position.set(o.dx??-1.0,0,-1.17);R.add(d);return R}
// 머릿속 탐정 사무소: 마음 판독기 + 작은 INFJ 탐정 셋
function agency(){const M=mindRoom({bg:0xcfe3d2,wall:'#cfe3d2',wains:0xa57448});
  const cv=document.createElement('canvas');cv.width=960;cv.height=420;const x=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;let key='';
  const mc=new THREE.Group();const bx=new THREE.Mesh(new THREE.BoxGeometry(2.75,1.42,0.4),smooth(0x4d6a7c));bx.position.y=2.13;mc.add(bx);const fr=new THREE.Mesh(new THREE.BoxGeometry(2.52,1.18,0.05),smooth(0x2a3844));fr.position.set(0,2.15,0.2);mc.add(fr);const sc=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.05),new THREE.MeshBasicMaterial({map:tx}));sc.position.set(0,2.15,0.23);mc.add(sc);
  const st=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.45,0.34),smooth(0x3f5868));st.position.y=0.72;mc.add(st);const lp=[-0.8,-0.55,-0.3].map((q,i)=>{const l=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,14),basic([0xff6b6b,0xffd84d,0x7be38a][i]));l.position.set(q,1.33,0.2);mc.add(l);return l});mc.position.set(0,0,-0.95);M.add(mc);
  for(const s of[-1,1]){const c=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.72,1.7,0.4),smooth(0xc79a62));b.position.y=0.85;c.add(b);for(let i=0;i<4;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.34,0.03),smooth(0xdab27c));d.position.set(0,0.27+i*0.4,0.21);c.add(d);const k=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.035,0.03),smooth(0x7a4f30));k.position.set(0,0.3+i*0.4,0.24);c.add(k)}c.position.set(s*1.98,0,-1.05);M.add(c);const f=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.3,0.3),smooth(s>0?0xff9fb8:0xffe08a));f.position.set(s*1.98,1.86,-1.05);M.add(f)}
  function screen(t,o){const n=o.scan?Math.floor(t*12):0;const kk=JSON.stringify(o)+n;if(kk===key)return;key=kk;x.fillStyle=o.bg||'#0f2f2a';x.fillRect(0,0,960,420);x.textAlign='center';x.textBaseline='middle';x.fillStyle=o.c1||'#9df2c8';x.font=`900 62px ${FONT}`;x.fillText(o.a||'',480,82);let f=150;x.font=`900 ${f}px ${FONT}`;while(x.measureText(o.b||'').width>880){f-=4;x.font=`900 ${f}px ${FONT}`}x.fillStyle=o.c2||'#ffffff';x.fillText(o.b||'',480,226);if(o.scan){x.fillStyle='rgba(157,242,200,.9)';for(let i=0;i<24;i++){const h=12+Math.abs(Math.sin(i*1.7+n*0.9))*62;x.fillRect(50+i*36.4,392-h,22,h)}}if(o.bar!=null){x.fillStyle='rgba(255,255,255,.2)';x.fillRect(80,330,800,44);x.fillStyle=o.c1||'#9df2c8';x.fillRect(80,330,800*o.bar,44)}tx.needsUpdate=true}
  const X=[-1.35,0,1.35];const P=X.map((q,i)=>{const p=mkJ({mini:1,det:1});p.position.set(q,0,0.45);M.add(p);return p});const L=P.map(p=>{const l=lens();holdObj(p,1,l,-0.74,0.1);l.rotation.x=1.5;return l});
  const ex=[0,2].map(i=>{const e=extinguisher();e.scale.setScalar(1.05);M.add(e);return e});
  const sm=[...Array(16)].map((_,i)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(0.16,20,14),new THREE.MeshLambertMaterial({color:0x8a8f98,transparent:true,opacity:0.7}));M.add(s);return s});
  const fl=[[-1.98,1.72,-0.8,1.0],[-0.95,2.75,-0.72,0.9],[0.25,2.78,-0.72,1.15],[1.1,2.72,-0.72,0.8],[1.98,1.72,-0.8,1.1],[-0.72,0,-0.25,1.0],[0.72,0,-0.25,1.1]].map(([a,b,c,s])=>{const f=flame(s);f.position.set(a,b,c);f.userData.s=s;M.add(f);return f});
  const foam=[...Array(26)].map((_,i)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(0.07,16,12),basic(0xffffff));M.add(s);return s});
  const pap=[['관심','#ffd9e4','#c2355f'],['그냥 배고픔','#fff0c2','#8a5a10']].map(([s,b,f],i)=>{const m=boardMesh(1.05,0.62,(c,w,h)=>{c.fillStyle=b;c.fillRect(0,0,w,h);c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.font=`900 ${i?74:112}px ${FONT}`;c.fillText(s,w/2,h/2)});m.position.set(i?1.42:-1.42,0.9,0.95);m.rotation.x=-0.12;M.add(m);return m});
  const sp=new THREE.Group();{const a=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.13,0.12,26),smooth(0xd8483e));a.position.y=0.06;sp.add(a);const b=new THREE.Mesh(new THREE.CapsuleGeometry(0.05,0.16,8,18),smooth(0x7a4f30));b.position.y=0.22;sp.add(b)}M.add(sp);
  const sr=[siren(M,-1.15,2.93,-0.85),siren(M,1.15,2.93,-0.85)];const srg=M.children.filter(o=>o.userData.s&&o.type==='Group'&&o.userData.s.isSprite);const bg0=M.background.clone();
  const cam=new THREE.PerspectiveCamera(36,916/576,0.1,60);cam.position.set(0,1.62,5.15);cam.lookAt(0,1.5,0);
  return {M,cam,P,draw(pn,t,m,o={}){screen(t,o.s||{});lp.forEach((l,i)=>l.scale.setScalar(1+0.35*Math.max(0,Math.sin(t*8+i*2))));L.forEach((l,i)=>l.visible=m==='read');pap.forEach(q=>q.visible=m==='stamp');sp.visible=m==='stamp';ex.forEach(e=>e.visible=m==='fire');foam.forEach(e=>e.visible=m==='fire');fl.forEach((f,i)=>{f.visible=m==='fire';const s=f.userData.s;f.scale.set(s*(1+Math.sin(t*13+i*2)*0.1),s*(1+Math.sin(t*17+i)*0.2),s)});sm.forEach((s,i)=>{s.visible=m==='error'||m==='fire';const k=(t*0.8+i/16)%1;s.position.set((m==='fire'?-1.6+((i*7)%16)*0.21:-0.5+((i*5)%16)*0.066)+Math.sin(t*3+i)*0.06,2.6+k*0.75,-0.55);s.scale.setScalar(0.4+k*0.9);s.material.opacity=0.65*(1-k)});srg.forEach(g=>g.visible=m==='panic');if(m==='panic')sr.forEach(f=>f(t));
      P.forEach((p,i)=>{standPose(p);const u=p.userData;u.head.rotation.set(0,0,0);p.rotation.set(0,0,0);p.position.set(X[i],0,0.45);
        if(m==='read'){eFace(p,o.ok?'grin':'smile');u.arms[1].rotation.set(-1.7+Math.sin(t*5+i)*0.15,0,0.1);u.head.rotation.z=Math.sin(t*4+i)*0.06;if(o.ok){u.arms[0].rotation.set(0,0,-2.5+Math.sin(t*12+i)*0.15);u.hip.position.y+=Math.abs(Math.sin(t*9+i))*0.06}}
        else if(m==='error'){eFace(p,'oh');u.arms.forEach((a,j)=>a.rotation.set(-2.6,0,j?-0.35:0.35));u.head.rotation.z=Math.sin(t*14+i)*0.09}
        else if(m==='stamp'){p.visible=true;if(i===1){const s=Math.sin(t*3.4);p.position.set(s*0.62,0,0.5);p.rotation.y=s*0.45;eFace(p,'puff');u.arms[1].rotation.set(-2.2,0,0.2);sp.position.set(s*1.38,1.62+Math.sin(t*9)*0.05,1.0)}else{p.position.z=0.1;p.position.y=0.12;eFace(p,'flat');u.head.rotation.x=0.12+Math.sin(t*1.6+i)*0.1}}
        else if(m==='fire'){const s=i===0?1:-1;if(i===1){eFace(p,'oh');p.position.x=Math.sin(t*5)*0.35;p.rotation.y=Math.cos(t*5)*0.9;walkPose(p,t*20,0.7);u.arms.forEach((a,j)=>a.rotation.set(0,0,(j?1:-1)*(2.5+Math.sin(t*18)*0.3)))}else{eFace(p,'frown');p.rotation.y=s*0.35;u.arms.forEach((a,j)=>a.rotation.set(-1.35,0,j?-0.35:0.35));const e=ex[i?1:0];e.position.set(X[i]+s*0.12,0.5+Math.sin(t*22+i)*0.02,0.85);e.rotation.z=-s*0.35}}
        else if(m==='freeze'){eFace(p,'oh');u.arms.forEach((a,j)=>a.rotation.set(0,0,(j?1:-1)*0.55))}
        else if(m==='panic'){eFace(p,i===1?'oh':i?'puff':'frown');p.position.x=X[i]+Math.sin(t*6+i*2)*0.3;p.rotation.y=Math.cos(t*6+i*2)*0.8;walkPose(p,t*20+i,0.7);u.arms.forEach((a,j)=>a.rotation.set(-2.7,0,j?-0.3:0.3))}
        else if(m==='ctrl'){eFace(p,'flat');u.arms.forEach((a,j)=>a.rotation.set(-1.3+Math.sin(t*14+i+j*3)*0.25,0,0))}
        else{eFace(p,'joy');shyJ(p);u.arms.forEach((a,j)=>a.rotation.set(0,0,(j?1:-1)*(2.5+Math.sin(t*12+i)*0.2)));u.hip.position.y+=Math.abs(Math.sin(t*8+i))*0.1}});
      foam.forEach((f,i)=>{const s=i%2?1:-1,k=(t*1.7+i/26)%1;f.position.set(s*(1.12-k*0.42)+Math.sin(i*9)*0.05,0.98-k*0.72+Math.sin(i*5)*0.05,0.95-k*0.7);f.scale.setScalar(0.5+k*1.3)});pn.draw(M,cam)}}}
const shyJ=p=>p.userData.ck.forEach(c=>c.scale.setScalar(1.7));
