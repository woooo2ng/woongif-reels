// ---------- 등장인물: ISTJ 남자 + 좋아하는 여자(살구색 블라우스) + 친구들 + 머릿속 시간표 공장 ----------
function mkL(o={}){ // 친구·동료 여자: 분홍 블라우스 + 흰 치마, 긴 흑갈색 머리 + 앞머리, MBTI 안 밝힘
  const p=makePerson(rng(31),{shirt:o.shirt||0xffb9a6,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(o.skirt||0xfff3dc));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smoothM(o.hair||0x6e4632);m.side=THREE.DoubleSide;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(1.0,0.25,0.42);bang.position.set(0,0.378,0.145);h.add(bang);const lbg=new THREE.Mesh(new THREE.SphereGeometry(0.275,44,24,Math.PI/2-1.0,2.0,0,Math.PI*0.5),m);lbg.position.y=0.262;lbg.visible=false;h.add(lbg);u.bang=k=>{lbg.visible=k>0};
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,24,Math.PI,Math.PI,0,Math.PI*0.72),m);bk.position.y=0.25;h.add(bk);
  const lb=new THREE.Mesh(new THREE.CapsuleGeometry(0.2,0.34,8,24),m);lb.scale.set(1.2,1,0.6);lb.position.set(0,0.04,-0.13);h.add(lb);u.lb=lb;u.sd=[];for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.055,0.36,6,16),m);s.position.set(sx*0.238,0.1,0.045);s.rotation.z=sx*0.05;h.add(s);u.sd.push(s)}
  for(let i=0;i<2;i++){const c=new THREE.Mesh(new THREE.CapsuleGeometry(0.014,0.07,6,12),smooth(i?0xffffff:(o.pin||0xff7f8f)));c.rotation.z=1.1;c.position.set(0.175,0.4-i*0.045,0.17);h.add(c)}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;
  
  const op=new THREE.Mesh(new THREE.CircleGeometry(0.058,24,Math.PI,Math.PI),basic(0x9a2f4a));op.position.set(0,0.18,0.25);h.add(op);u.open=op;const tg=new THREE.Mesh(new THREE.CircleGeometry(0.028,16,Math.PI,Math.PI),basic(0xff8fa8));tg.position.set(0,-0.028,0.001);op.add(tg);
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.032,14,10),basic(0x9a3050));om.scale.set(1,1.2,0.4);om.position.set(0,0.152,0.24);h.add(om);u.oh=om;
  const pt=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.013,0.012),basic(0xb8506a));pt.position.set(0,0.155,0.248);h.add(pt);u.pt=pt;
  u.arcs=[-1,1].map(s=>{const a=new THREE.Mesh(new THREE.TorusGeometry(0.038,0.012,8,18,Math.PI),basic(0x2a1a14));a.position.set(s*0.095,0.238,0.243);h.add(a);return a});
  u.hearts=[-1,1].map(s=>{const q=textSprite('♥',90,'#ff4f8b',0.0017);q.position.set(s*0.095,0.255,0.29);h.add(q);return q});
  u.tears=[-1,1].map(s=>{const d=drop();d.scale.set(0.5,0.95,0.4);d.visible=false;h.add(d);return d});
  addShadow(p);eFace(p,'smile');return p}
function eFace(p,m){const u=p.userData;u.smile.visible=m==='smile';u.open.visible=m==='grin'||m==='joy'||m==='heart';u.oh.visible=m==='oh';u.frown.visible=m==='frown'||m==='puff';u.pt.visible=m==='flat';
  u.arcs.forEach(e=>e.visible=m==='joy');u.hearts.forEach(e=>e.visible=m==='heart');u.eyes.forEach(e=>e.visible=m!=='joy'&&m!=='heart');if(u.br)u.br.forEach((b,i)=>{b.rotation.z=m==='flat'?0:m==='frown'?(i?-0.35:0.35):m==='oh'?(i?-0.1:0.1):0;b.position.y=m==='oh'||m==='joy'?0.352:0.337});u.ck.forEach(c=>c.scale.setScalar(m==='puff'?1.8:m==='heart'||m==='joy'?1.45:1.1))}
function eTears(p,t,on){p.userData.tears.forEach((d,i)=>{d.visible=on;d.position.set((i?1:-1)*0.12,0.18-((t*1.6+i*0.5)%1)*0.11,0.24)})}
const FC=[[0xf2c45a,0x4a3426],[0x9ad19a,0x2a2220],[0xc9a8ff,0x6b4a2f],[0xff9f7a,0x1d1d24],[0x8ab4e8,0x4a3426],[0xf2a7b8,0x3a2f2a],[0xd8d2c0,0x2a2220],[0x7fd0c4,0x6b4a2f]];
function friend(i){const [s,hr]=FC[i%8];const g=i%2;const p=makePerson(rng(100+i*7),{shirt:s,pants:[0x4a5266,0x6b6257,0x55506a][i%3],hair:hr});const h=p.userData.head;if(g){h.children[1].visible=false;const hm=smoothM(hr);hm.side=THREE.DoubleSide;hairBob(h,hm);h.children.forEach(o=>{if(o.geometry.parameters.width===0.11)o.visible=false})}h.children[0].material=skinMat([0xffdcc0,0xf6cfae,0xffe3cf][i%3]);p.scale.setScalar(0.8+(i%3)*0.03);h.scale.setScalar(1.3);const m=new THREE.Mesh(new THREE.CircleGeometry(0.045,20,Math.PI,Math.PI),basic(0xa8384e));m.position.set(0,0.165,0.249);h.add(m);addShadow(p);return p}
function street(o={}){const R=new THREE.Scene();R.fog=new THREE.Fog(o.fog||0xdff0ff,18,60);addLights(R,{sky:0xffffff,ground:0xb8b0a0,hemi:2.5,dir:1.5,dpos:[4,7,8],sun:o.sun||0xffffff});const r=rng(o.seed||21);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(60,80),lamb(o.ground||0xb7d3a0));g.rotation.x=-Math.PI/2;g.position.z=-20;R.add(g);sidewalk(R,0.4,40,4.6);
  for(let i=0;i<7;i++){const b=makeBuilding(r,3,3+r()*4,3,{lit:o.lit||0.05,win:o.win||'#8fb0cc',wall:pick(r,o.walls||['#f3e3cf','#dfe6ee','#f6d9cf','#e3ecd9'])});b.position.set(-10+i*3.4,b.position.y,-24);R.add(b)}
  for(const [x,z] of[[-2.1,-2.6],[2.1,-2.8],[-3.3,-6],[3.3,-6.4]])tree(R,x,z,1.1,o.leaf||0x7cbf74);return R}
function redden(p,k){const m=p.userData.head.children[0].material;if(!p.userData.sk){p.userData.sk=m.color.clone();p.userData.rd=new THREE.Color(0xff8f80)}m.color.copy(p.userData.sk).lerp(p.userData.rd,k);if(p.userData.lids)p.userData.lids.forEach(l=>l.material.color.copy(m.color))}
function heart3(){const s=new THREE.Shape();s.moveTo(0,-0.16);s.bezierCurveTo(-0.05,-0.1,-0.19,-0.02,-0.19,0.07);s.bezierCurveTo(-0.19,0.17,-0.05,0.19,0,0.09);s.bezierCurveTo(0.05,0.19,0.19,0.17,0.19,0.07);s.bezierCurveTo(0.19,-0.02,0.05,-0.1,0,-0.16);const g=new THREE.ExtrudeGeometry(s,{depth:0.06,bevelEnabled:true,bevelSize:0.035,bevelThickness:0.04,bevelSegments:8,curveSegments:24});g.translate(0,0,-0.03);const m=new THREE.Mesh(g,smooth(0xff4f6e));const h=new THREE.Group();h.add(m);return h}
function chair(col){const g=new THREE.Group();const c=smooth(col);const s=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.08,0.5),c);s.position.y=0.44;g.add(s);const b=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.62,0.07),c);b.position.set(0,0.78,-0.24);g.add(b);for(const x of[-0.23,0.23])for(const z of[-0.2,0.2]){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.028,0.028,0.42,10),smooth(0x8a6a4a));l.position.set(x,0.21,z);g.add(l)}return g}
const beatK=(t,T)=>{let k=0;T.forEach(b=>{const l=t-b;if(l>0&&l<0.6)k=Math.max(k,Math.exp(-l*5)*Math.abs(Math.cos(l*13)))});return k};
function chestHeart(p){const h=heart3();h.position.set(0,0.36,0.18);p.userData.hip.add(h);h.visible=false;return(k,on=1)=>{h.visible=k>0.03&&on;h.position.z=0.17+k*0.5;h.scale.setScalar(0.45+k*1.5)}}
function bench(R){const bn=new THREE.Group();for(const y of[0.46,0.78,0.98]){const m=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.1,y<0.5?0.5:0.08),lamb(0xc98f52));m.position.set(0,y,y<0.5?0:-0.24);bn.add(m)}for(const s of[-0.85,0.85]){const m=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.46,0.4),lamb(0x4a5266));m.position.set(s,0.23,0);bn.add(m)}R.add(bn);return bn}
function pFace(p,m,blush=0){const u=p.userData;u.smirk.visible=m==='smirk';u.open.visible=m==='grin'||m==='joy';u.smile.visible=m==='smile';u.oh.visible=m==='oh';u.flat.visible=m==='flat';u.frown.visible=m==='frown';u.arcs.forEach(e=>e.visible=m==='joy');u.dots.forEach(e=>e.visible=m!=='joy');
  u.br.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=m==='flat'?s*0.1:m==='frown'?-s*0.3:m==='smirk'?(i?0.18:0.1):m==='oh'?-s*0.12:-s*0.1;b.position.y=m==='flat'?0.318:m==='smirk'&&i?0.335:m==='oh'?0.338:0.324});u.ck.forEach(c=>c.material.opacity=blush*0.8)}
function partyHat(p){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(0.15,0.34,32),smooth(0xff7fa8));c.position.y=0.17;g.add(c);for(const [y,q] of[[0.08,0xffe14d],[0.18,0x7fd0ff]]){const t=new THREE.Mesh(new THREE.TorusGeometry(0.15*(1-y/0.34)+0.004,0.012,10,32),smooth(q));t.rotation.x=Math.PI/2;t.position.y=y;g.add(t)}const b=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,14),smooth(0xffffff));b.position.y=0.35;g.add(b);g.position.set(0,0.49,0);g.rotation.z=-0.12;p.userData.head.add(g);return g}
function cafe(){const R=new THREE.Scene();R.background=new THREE.Color(0xf6ead6);addLights(R,{hemi:2.6,dir:1.4,dpos:[3,8,8]});niceRoom(R,{wall:'#f6ead6',wacc:'rgba(255,255,255,0.5)',pat:'stripe',floor:'#c99f78',wz:-1.8,wains:0xc98f6a});return R}
function bungeo(){const g=new THREE.Group();const m=lamb(0xd9963a),d=lamb(0xb8762a);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.1,16,12),m);b.scale.set(1.45,0.85,0.4);g.add(b);
  const tl=new THREE.Mesh(new THREE.ConeGeometry(0.075,0.11,4),m);tl.rotation.z=Math.PI/2;tl.position.x=-0.17;tl.scale.z=0.4;g.add(tl);
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.006,4,8,Math.PI),d);l.position.set(-0.03+i*0.045,0,0.04);l.rotation.z=-Math.PI/2;g.add(l)}
  const e=new THREE.Mesh(new THREE.SphereGeometry(0.013,8,6),basic(0x3a2010));e.position.set(0.1,0.02,0.04);g.add(e);return g}
function mkCrush(o={}){ // 좋아하는 남자: 연보라 니트 + 짙은 갈색 머리, MBTI 안 밝힘. suit=턱시도
  const p=makePerson(rng(58),{shirt:0xbfe0f5,pants:0x4a5266});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(0xffdcc0);u.arms.forEach(a=>a.children[1].material=lamb(0xffdcc0));h.children[1].visible=false;hideDefaultFace(h);
  const m=smooth(0x4a3228);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.264,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.25;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.64),m);bk.position.y=0.25;h.add(bk);
  cap.rotation.x=-0.46;const tp=new THREE.Mesh(new THREE.SphereGeometry(0.27,44,26,0,Math.PI*2,0,Math.PI*0.44),m);tp.scale.set(1.02,1.08,1.02);tp.position.set(0,0.248,-0.012);tp.rotation.x=-0.38;h.add(tp);
  u.arcs=[];u.dots=[];u.ck=[];for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.TorusGeometry(0.036,0.012,8,18,Math.PI),basic(0x2a1c18));e.position.set(sx*0.095,0.24,0.242);h.add(e);u.arcs.push(e);
    const o=new THREE.Mesh(new THREE.SphereGeometry(0.04,20,16),basic(0x2a1c18));o.scale.set(0.85,1.15,0.5);o.position.set(sx*0.095,0.25,0.234);h.add(o);const hl=new THREE.Mesh(new THREE.SphereGeometry(0.013,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.013,0.268,0.254);h.add(hl);u.dots.push(o,hl);
    const br=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.012),basic(0x4a3228));br.position.set(sx*0.1,0.325,0.238);br.rotation.z=-sx*0.35;h.add(br);u.dots.push(br);(u.bw=u.bw||[]).push([br,sx]);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.042,20),new THREE.MeshBasicMaterial({color:0xffa9a0,transparent:true,opacity:0.7}));ck.position.set(sx*0.155,0.18,0.214);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const mo=new THREE.Mesh(new THREE.CircleGeometry(0.05,24,Math.PI,Math.PI),basic(0xa8384e));mo.position.set(0,0.178,0.253);h.add(mo);u.mo=mo;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.033,0.011,8,16,Math.PI),basic(0xa8384e));fr.position.set(0,0.135,0.247);h.add(fr);u.fr=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.03,14,10),basic(0x9a3048));om.scale.set(1,1.2,0.4);om.position.set(0,0.15,0.242);h.add(om);u.om=om;
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.035,8,20),lamb(o.suit?0x2c3040:0xf4efe2));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  const hem=new THREE.Mesh(new THREE.BoxGeometry(0.54,0.08,0.34),lamb(o.suit?0x2c3040:0xf4efe2));hem.position.y=0.04;u.hip.add(hem);
  const kn=new THREE.MeshLambertMaterial({color:0xb59cf0,emissive:0x0c0618,flatShading:true});p.traverse(o=>{if(o.isMesh&&o.material===lamb(0xbfe0f5))o.material=kn});
  p.scale.setScalar(0.86);h.scale.setScalar(1.28);h.position.y=0.64;if(o.suit){const sh=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.5,0.02),lamb(0xffffff));sh.position.set(0,0.4,0.172);u.hip.add(sh);for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.09,4),lamb(0xff7f9c));w.rotation.z=s*Math.PI/2;w.position.set(s*0.045,0.6,0.2);u.hip.add(w)}}addShadow(p);cFace(p,'happy');return p}
function cFace(p,m){const u=p.userData;u.bw.forEach(([b,s])=>b.rotation.z=-s*(m==='sad'?0.4:0.1));u.arcs.forEach(e=>e.visible=m==='happy');u.dots.forEach(e=>e.visible=m!=='happy');u.mo.visible=m==='happy';u.fr.visible=m==='sad';u.om.visible=m==='oh'}
function cBlush(p,k){p.userData.ck.forEach(c=>{c.scale.setScalar(1+k*0.7);c.material.opacity=0.7+0.25*k})}
function smile2(p){const u=p.userData;u.arcs.forEach(e=>e.visible=false);u.dots.forEach(e=>e.visible=true);u.mo.visible=true;u.fr.visible=u.om.visible=false}
function mkI(o={}){ // ISFJ 여자: 연두 가디건 + 흰 블라우스 + 베이지 치마, 짙은 갈색 머리를 한쪽으로 묶어 내림(노란 방울). pj=잠옷, mini=창고지기(초록 모자 + 앞치마)
  const p=mkL({shirt:o.pj?0xfff0c8:0xa8d8a0,skirt:o.pj?0xfff0c8:o.mini?0x7a9a6a:0xf1dfc0,hair:0x4a3029,pin:0xffd23d});const u=p.userData,h=u.head,m=smoothM(0x4a3029);
  u.lb.visible=false;u.sd.forEach(s=>s.scale.set(0.85,0.62,0.85));u.sd.forEach(s=>s.position.y=0.17);
  const nk=new THREE.Mesh(new THREE.SphereGeometry(0.2,30,20),m);nk.scale.set(1.15,0.8,0.6);nk.position.set(0,0.1,-0.13);h.add(nk);
  if(!o.mini){const t=new THREE.Group();const sc=new THREE.Mesh(new THREE.SphereGeometry(0.048,22,16),smooth(0xffd23d));t.add(sc);[[0.066,-0.075],[0.074,-0.165],[0.064,-0.255],[0.042,-0.33]].forEach(([r,y])=>{const b=new THREE.Mesh(new THREE.SphereGeometry(r,26,18),m);b.scale.y=1.05;b.position.y=y;t.add(b)});t.position.set(0.235,0.07,0.06);t.rotation.z=0.1;h.add(t);u.tail=t}
  const box=(w,hh,d,x,y,z,c)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),lamb(c));q.position.set(x,y,z);u.hip.add(q);return q};
  if(!o.pj&&!o.mini){box(0.15,0.6,0.02,0,0.32,0.163,0xfffdf6);for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.018,14,10),smooth(0x7a5a3c));b.position.set(0.1,0.48-i*0.15,0.17);u.hip.add(b)}for(const s of[-1,1]){const c=box(0.12,0.05,0.03,s*0.07,0.62,0.165,0xffffff);c.rotation.z=-s*0.5}}
  if(o.pj)for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.02,14,10),smooth(0xf2a65a));b.position.set(0,0.5-i*0.16,0.168);u.hip.add(b)}
  if(o.mini){box(0.36,0.46,0.02,0,0.2,0.168,0x4f9a52);p.scale.setScalar(0.62);h.scale.setScalar(1.95);h.position.y=0.58;const G=smooth(0x4fae57);const c=new THREE.Mesh(new THREE.SphereGeometry(0.285,40,20,0,Math.PI*2,0,Math.PI/2),G);c.position.set(0,0.31,-0.01);h.add(c);const br=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.026,40),G);br.scale.set(1.15,1,0.8);br.position.set(0,0.325,0.2);h.add(br)}
  return p}
function boss(){ // 냉면집 사장님: 흰 두건 + 빨간 앞치마 + 웃는 눈
  const p=makePerson(rng(12),{shirt:0xffffff,pants:0x5a6272,hair:0x55504c});const u=p.userData,h=u.head;hideDefaultFace(h);h.children[0].material=skinMat(0xf6cfae);u.arms.forEach(a=>a.children[1].material=lamb(0xf6cfae));
  for(const s of[-1,1]){const a=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.013,8,20,Math.PI),basic(0x2a1c18));a.position.set(s*0.1,0.235,0.243);h.add(a);const b=new THREE.Mesh(new THREE.CapsuleGeometry(0.013,0.06,6,12),basic(0x55504c));b.rotation.z=Math.PI/2-s*0.15;b.position.set(s*0.1,0.32,0.237);h.add(b);const c=new THREE.Mesh(new THREE.CircleGeometry(0.046,20),new THREE.MeshBasicMaterial({color:0xff9a8a,transparent:true,opacity:0.8}));c.position.set(s*0.16,0.17,0.212);c.rotation.y=s*0.35;h.add(c)}
  const m=new THREE.Mesh(new THREE.CircleGeometry(0.075,26,Math.PI,Math.PI),basic(0xa8384e));m.position.set(0,0.17,0.253);h.add(m);
  const w=smooth(0xffffff);const c=new THREE.Mesh(new THREE.SphereGeometry(0.28,40,20,0,Math.PI*2,0,Math.PI*0.46),w);c.position.set(0,0.27,-0.01);c.rotation.x=-0.25;h.add(c);const k=new THREE.Mesh(new THREE.SphereGeometry(0.06,20,14),w);k.position.set(0,0.3,-0.3);h.add(k);
  const ap=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.75,0.02),lamb(0xe2574c));ap.position.set(0,0.1,0.172);u.hip.add(ap);p.scale.setScalar(0.88);h.scale.setScalar(1.3);h.position.y=0.64;addShadow(p);return p}
const mFace=(p,m)=>m==='smile'?(cFace(p,'happy'),smile2(p)):cFace(p,m);
