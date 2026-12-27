// ---------- 등장인물: INFP 여자(라벤더·포니테일) + 좋아하는 남자(초록 니트) + 머릿속 영화관 ----------
function mkF(o={}){ // INFP 여자: 라벤더 옷 + 높은 포니테일(분홍 머리끈), 앞머리
  const p=makePerson(rng(31),{shirt:o.bride?0xffffff:0xd3bcff,pants:0x55506a});const u=p.userData,h=u.head;
  const SK=0xffe3cf;h.children[0].material=new THREE.MeshLambertMaterial({color:SK,emissive:0x2a1a10});u.arms.forEach(a=>a.children[1].material=lamb(SK));
  h.children[1].visible=false;u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(o.bride?0xffffff:0x8d7cc4));skirt.position.y=-0.14;u.hip.add(skirt);
  h.children.forEach(c=>{const g=c.geometry&&c.geometry.parameters;if(g&&((g.width===0.05&&g.height===0.07)||(g.width===0.07&&g.height===0.035)))c.visible=false});
  u.ck=[];u.eyes=[];
  for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.SphereGeometry(0.045,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.015,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.015,0.27,0.252);h.add(hl);u.eyes.push(hl);
    const la=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.012,0.012),basic(0x2a1a14));la.position.set(sx*0.135,0.29,0.226);la.rotation.z=sx*0.6;h.add(la);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.045,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.75}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.011,8,16,Math.PI),basic(0xd8506e));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);u.smile=sm;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xd8506e));fr.position.set(0,0.135,0.245);fr.visible=false;h.add(fr);u.frown=fr;
  const m=smooth(0x4a3230);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.262,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.22;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,16),m);bang.scale.set(1.0,0.26,0.42);bang.position.set(0,0.375,0.145);h.add(bang);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.7),m);bk.position.y=0.25;h.add(bk);
  for(const sx of[-1,1]){const s=new THREE.Mesh(new THREE.CapsuleGeometry(0.03,0.17,6,16),m);s.position.set(sx*0.24,0.21,0.075);s.rotation.z=sx*0.08;h.add(s)}
  const pt0=new THREE.Group();pt0.position.set(0.1,0.485,-0.13);h.add(pt0);u.pony=pt0;
  const tie=new THREE.Mesh(new THREE.TorusGeometry(0.055,0.026,10,24),smooth(0xff8fbf));tie.rotation.set(Math.PI/2-0.4,0.5,0);pt0.add(tie);
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,0,0),new THREE.Vector3(0.1,0.09,-0.05),new THREE.Vector3(0.215,0.02,-0.08),new THREE.Vector3(0.26,-0.17,-0.07),new THREE.Vector3(0.24,-0.36,-0.04)]);
  {const n=44,sg=28,rad=k=>Math.max(0.012,(0.045+0.055*Math.sin(Math.min(1,k*1.6)*Math.PI/2))*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(k-0.45)/0.55),2.2))));const tg=new THREE.TubeGeometry(curve,n,1,sg,false),ps=tg.attributes.position,v=new THREE.Vector3();for(let i=0;i<=n;i++){const q=curve.getPointAt(i/n),r=rad(i/n);for(let j=0;j<=sg;j++){const d=i*(sg+1)+j;v.fromBufferAttribute(ps,d).sub(q).multiplyScalar(r).add(q);ps.setXYZ(d,v.x,v.y,v.z)}}tg.computeVertexNormals();pt0.add(new THREE.Mesh(tg,new THREE.MeshLambertMaterial({color:0x4a3230,side:THREE.DoubleSide})))}
  if(o.bride){const vm=new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:0.62,side:THREE.DoubleSide});const v=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.46,0.85,32,1,true,Math.PI*0.62,Math.PI*0.76),vm);v.position.set(0,0.02,-0.02);h.add(v);for(let i=0;i<7;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.04,14,10),smooth([0xffb3cc,0xffffff,0xffd9e6][i%3]));const q=(i-3)*0.36;f.position.set(Math.sin(q)*0.25,0.47-Math.abs(q)*0.05,0.1+Math.cos(q)*0.05);h.add(f)}
    const dr=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.56,0.86,24),lamb(0xffffff));dr.position.y=-0.36;u.hip.add(dr);const bq=new THREE.Group();for(let i=0;i<8;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.06,14,10),smooth([0xff9fb8,0xffd9e6,0xffffff][i%3]));f.position.set(Math.cos(i*2.4)*0.075*(i>0),Math.sin(i*2.4)*0.075*(i>0),i?0:0.04);bq.add(f)}bq.position.set(0,0.2,0.36);u.hip.add(bq)}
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
function mkCrush(o={}){ // 좋아하는 남자: 세이지 초록 니트 + 진한 갈색 머리, MBTI 안 밝힘. suit=턱시도
  const p=makePerson(rng(58),{shirt:0xbfe0f5,pants:o.suit?0x2c3040:0x6a5a4a});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(0xffdcc0);u.arms.forEach(a=>a.children[1].material=lamb(0xffdcc0));h.children[1].visible=false;hideDefaultFace(h);
  const m=smooth(0x4f3222);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.264,40,20,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.25;h.add(cap);
  const bk=new THREE.Mesh(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.64),m);bk.position.y=0.25;h.add(bk);
  for(const [x,rz] of [[-0.1,0.3],[0.09,-0.35]]){const b=new THREE.Mesh(new THREE.SphereGeometry(0.13,32,16),m);b.scale.set(1.05,0.42,0.5);b.position.set(x,0.415,0.15);b.rotation.z=rz;h.add(b)}
  u.arcs=[];u.dots=[];u.ck=[];for(const sx of[-1,1]){
    const e=new THREE.Mesh(new THREE.TorusGeometry(0.036,0.012,8,18,Math.PI),basic(0x3a2418));e.position.set(sx*0.095,0.24,0.242);h.add(e);u.arcs.push(e);
    const o=new THREE.Mesh(new THREE.SphereGeometry(0.04,20,16),basic(0x3a2418));o.scale.set(0.85,1.15,0.5);o.position.set(sx*0.095,0.25,0.234);h.add(o);const hl=new THREE.Mesh(new THREE.SphereGeometry(0.013,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.013,0.268,0.254);h.add(hl);u.dots.push(o,hl);
    const br=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.012),basic(0x4f3222));br.position.set(sx*0.1,0.327,0.235);br.rotation.z=-sx*0.35;h.add(br);u.dots.push(br);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.042,20),new THREE.MeshBasicMaterial({color:0xffa9a0,transparent:true,opacity:0.7}));ck.position.set(sx*0.155,0.18,0.214);ck.rotation.y=sx*0.35;h.add(ck);u.ck.push(ck)}
  const mo=new THREE.Mesh(new THREE.CircleGeometry(0.05,24,Math.PI,Math.PI),basic(0xa8384e));mo.position.set(0,0.178,0.253);h.add(mo);u.mo=mo;
  const fr=new THREE.Mesh(new THREE.TorusGeometry(0.033,0.011,8,16,Math.PI),basic(0xa8384e));fr.position.set(0,0.135,0.247);h.add(fr);u.fr=fr;
  const om=new THREE.Mesh(new THREE.SphereGeometry(0.03,14,10),basic(0x9a3048));om.scale.set(1,1.2,0.4);om.position.set(0,0.15,0.242);h.add(om);u.om=om;
  const col=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.035,8,20),lamb(o.suit?0x2c3040:0x78ad86));col.rotation.x=Math.PI/2;col.position.set(0,0.64,0);u.hip.add(col);
  const hem=new THREE.Mesh(new THREE.BoxGeometry(0.54,0.08,0.34),lamb(o.suit?0x2c3040:0x78ad86));hem.position.y=0.04;u.hip.add(hem);
  const kn=new THREE.MeshLambertMaterial({color:o.suit?0x343a50:0xa6d3b0,emissive:o.suit?0:0x10241a,flatShading:true});p.traverse(o=>{if(o.isMesh&&o.material===lamb(0xbfe0f5))o.material=kn});
  p.scale.setScalar(0.86);h.scale.setScalar(1.28);h.position.y=0.64;if(o.suit){const sh=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.5,0.02),lamb(0xffffff));sh.position.set(0,0.4,0.172);u.hip.add(sh);for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.09,4),lamb(0xff7f9c));w.rotation.z=s*Math.PI/2;w.position.set(s*0.045,0.6,0.2);u.hip.add(w)}}addShadow(p);cFace(p,'happy');return p}
function cFace(p,m){const u=p.userData;u.arcs.forEach(e=>e.visible=m==='happy');u.dots.forEach(e=>e.visible=m!=='happy');u.mo.visible=m==='happy';u.fr.visible=m==='sad';u.om.visible=m==='oh'}
const FC=[[0xf2c45a,0x4a3426],[0x9ad19a,0x2a2220],[0xc9a8ff,0x6b4a2f],[0xff9f7a,0x1d1d24],[0x8ab4e8,0x4a3426],[0xf2a7b8,0x3a2f2a],[0xd8d2c0,0x2a2220],[0x7fd0c4,0x6b4a2f]];
function friend(i){const [s,hr]=FC[i%8];const g=i%2;const p=makePerson(rng(100+i*7),{shirt:s,pants:[0x4a5266,0x6b6257,0x55506a][i%3],hair:hr});const h=p.userData.head;if(g){h.children[1].visible=false;hairBob(h,smoothM(hr));h.children.forEach(o=>{if(o.geometry.parameters.width===0.11)o.visible=false})}h.children[0].material=skinMat([0xffdcc0,0xf6cfae,0xffe3cf][i%3]);p.scale.setScalar(0.8+(i%3)*0.03);h.scale.setScalar(1.3);const m=new THREE.Mesh(new THREE.CircleGeometry(0.045,20,Math.PI,Math.PI),basic(0xa8384e));m.position.set(0,0.165,0.249);h.add(m);addShadow(p);return p}
function street(o={}){const R=new THREE.Scene();R.fog=new THREE.Fog(o.fog||0xdff0ff,18,60);addLights(R,{sky:0xffffff,ground:0xb8b0a0,hemi:2.5,dir:1.5,dpos:[4,7,8],sun:o.sun||0xffffff});const r=rng(o.seed||21);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(60,80),lamb(o.ground||0xb7d3a0));g.rotation.x=-Math.PI/2;g.position.z=-20;R.add(g);sidewalk(R,0.4,40,4.6);
  for(let i=0;i<7;i++){const b=makeBuilding(r,3,3+r()*4,3,{lit:o.lit||0.05,win:o.win||'#8fb0cc',wall:pick(r,o.walls||['#f3e3cf','#dfe6ee','#f6d9cf','#e3ecd9'])});b.position.set(-10+i*3.4,b.position.y,-24);R.add(b)}
  for(const [x,z] of[[-2.1,-2.6],[2.1,-2.8],[-3.3,-6],[3.3,-6.4]])tree(R,x,z,1.1,o.leaf||0x7cbf74);return R}


function penMesh(s=1){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,0.24,18),smooth(0xa883f0));g.add(b);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.026,0.026,0.1,18),smooth(0xff8fbf));c.position.y=0.13;g.add(c);const n=new THREE.Mesh(new THREE.ConeGeometry(0.022,0.06,18),smooth(0xffe3a0));n.rotation.x=Math.PI;n.position.y=-0.15;g.add(n);const h=textSprite('♥',60,'#ff5a92',0.0014);h.position.set(0,0.24,0);g.add(h);g.scale.setScalar(s);return g}
function mini(){const p=mkF();const u=p.userData,h=u.head;p.scale.setScalar(0.6);h.scale.setScalar(2.0);h.position.y=0.58;return p}
function seat(M,x,y,z){const g=new THREE.Group();const c=lamb(0xb83a52),b=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.62,0.12),c);b.position.set(0,0.52,-0.24);g.add(b);const s=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.14,0.5),c);s.position.set(0,0.2,0);g.add(s);for(const k of[-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.42,0.5),lamb(0x7a2438));a.position.set(k*0.34,0.24,0);g.add(a)}g.position.set(x,y,z);M.add(g);return g}
// 머릿속 영화관: screen=관객 뒤통수 너머 스크린, crowd=관객석 정면
function cinema(){const RT=new THREE.WebGLRenderTarget(1000,560,{type:THREE.HalfFloatType,samples:4});
  const A=new THREE.Scene();A.background=new THREE.Color(0x3a2440);addLights(A,{hemi:1.5,dir:0.5,dpos:[0,6,-6]});
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0x4a2c48));fl.rotation.x=-Math.PI/2;A.add(fl);
  const sm=new THREE.MeshBasicMaterial({map:RT.texture});const sc=new THREE.Mesh(new THREE.PlaneGeometry(3.5,1.96),sm);sc.position.set(0,1.72,-1.4);A.add(sc);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(3.66,2.12,0.05),lamb(0x1a1220));fr.position.set(0,1.72,-1.44);A.add(fr);
  for(const s of[-1,1])for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,3.4,14),smooth(i%2?0xc23a55:0xd9506a));c.position.set(s*(1.92+i*0.19),1.7,-1.3);A.add(c)}
  const vl=new THREE.Mesh(new THREE.BoxGeometry(6,0.3,0.3),smooth(0xc23a55));vl.position.set(0,2.95,-1.25);A.add(vl);
  const bk=[-1.35,-0.45,0.45,1.35].map(x=>{const p=mini();p.rotation.y=Math.PI;p.position.set(x*0.92,-0.31,0.7);A.add(p);return p});
  const ca=new THREE.PerspectiveCamera(36,916/576,0.1,60);ca.position.set(0,1.66,3.45);ca.lookAt(0,1.56,-1.4);
  const B=new THREE.Scene();B.background=new THREE.Color(0x6a4668);addLights(B,{hemi:2.5,dir:1.3,dpos:[0,4,8]});const f2=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0x5a3858));f2.rotation.x=-Math.PI/2;B.add(f2);
  const wl=new THREE.Mesh(new THREE.PlaneGeometry(12,6),lamb(0x7d5478));wl.position.set(0,2.4,-2.4);B.add(wl);for(const s of[-1,1]){const l=glowSprite('rgba(255,214,140,1)',0.8);l.position.set(s*1.75,2.3,-2.2);B.add(l)}
  const pj=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.26,0.1),lamb(0x2a1c30));pj.position.set(0,2.45,-2.35);B.add(pj);const pg=glowSprite('rgba(255,245,210,1)',0.7);pg.position.set(0,2.45,-2.2);B.add(pg);
  const cr=[];[[4,0.62,-1.15,0.9,0],[3,0,0.15,1.12,0]].forEach(([n,y,z,g])=>{for(let i=0;i<n;i++){const x=(i-(n-1)/2)*g;const s=seat(B,x,y,z-0.1);const p=mini();p.position.set(x,y-0.12,z);B.add(p);cr.push({p,x,y:y-0.12,i:cr.length})}const st=new THREE.Mesh(new THREE.BoxGeometry(9,y||0.01,1.1),lamb(0x4a2c48));st.position.set(0,y/2,z-0.05);B.add(st)});
  const tis=cr.map(q=>{const t=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,8),lamb(0xffffff));t.scale.set(1.2,0.9,0.5);holdObj(q.p,1,t,-0.66,0.05);return t});
  const cb=new THREE.PerspectiveCamera(36,916/576,0.1,60);cb.position.set(0,1.75,4.4);cb.lookAt(0,1.12,-0.4);const pb=partyBits(B,60,{seed:9,w:4.4,z:0.2,y:3.0});const pbv=B.children.slice(-60);
  return {A,B,RT,movie(M,cam){renderer.setRenderTarget(RT);renderer.render(M,cam);renderer.setRenderTarget(null)},
    screen(pn,t,amp=0.03){bk.forEach((p,i)=>{standPose(p);p.userData.head.rotation.z=Math.sin(t*2.4+i)*amp;p.userData.pony.rotation.z=Math.sin(t*3+i)*0.08});pn.draw(A,ca)},
    crowd(pn,t,m){cr.forEach((q,i)=>{const p=q.p,u=p.userData;sitPose(p);u.head.rotation.set(0,0,0);u.arms.forEach((a,j)=>a.rotation.set(-0.7,0,j?-0.2:0.2));p.position.set(q.x,q.y,p.position.z);tis[i].visible=m==='cry';eTears(p,t+i*0.23,m==='cry');
        if(m==='cry'){eFace(p,i%3===1?'frown':'joy');u.arms[1].rotation.set(-2.2,0,-0.45);u.head.rotation.z=Math.sin(t*9+i)*0.07}
        else if(m==='freeze'){eFace(p,'oh')}
        else if(m==='clap'){standPose(p);eFace(p,'joy');u.hip.position.y+=Math.abs(Math.sin(t*7+i))*0.12;const c=Math.sin(t*26+i);if(i%2)u.arms.forEach((a,j)=>a.rotation.set(0,0,(j?1:-1)*(2.5+Math.sin(t*11+i)*0.2)));else u.arms.forEach((a,j)=>a.rotation.set(-1.5,0,(j?-1:1)*(0.42+c*0.14)));u.head.rotation.z=Math.sin(t*6+i)*0.08}
        else eFace(p,'smile')});pbv.forEach(o=>o.visible=m==='clap');if(m==='clap')pb(t);pn.draw(B,cb)}}}
// ---- 상영작 ----
const mcam=(z=4.6,y=1.35,l=1.12)=>{const c=new THREE.PerspectiveCamera(34,1000/560,0.1,60);c.position.set(0,y,z);c.lookAt(0,l,0);return c};
function movieWedding(){const M=new THREE.Scene();M.background=new THREE.Color(0xffe3ea);addLights(M,{hemi:2.8,dir:1.4,dpos:[2,6,8]});const f=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0xfff1ea));f.rotation.x=-Math.PI/2;M.add(f);const rg=new THREE.Mesh(new THREE.PlaneGeometry(1.7,8),lamb(0xff9fb5));rg.rotation.x=-Math.PI/2;rg.position.y=0.01;M.add(rg);
  const r=rng(8);for(let i=0;i<34;i++){const a=Math.PI*i/33;const b=new THREE.Mesh(new THREE.SphereGeometry(0.11+r()*0.05,14,10),smooth([0xff9fb8,0xffffff,0xffc9d8,0x9fd0a0][i%4]));b.position.set(Math.cos(a)*1.25,0.75+Math.sin(a)*1.35,-0.7+r()*0.1);M.add(b)}for(const s of[-1,1])for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.13,14,10),smooth(i%2?0xffffff:0xff9fb8));b.position.set(s*1.25,i*0.17,-0.7);M.add(b)}
  const F=mkF({bride:1}),K=mkCrush({suit:1});F.position.set(-0.36,0,0.1);K.position.set(0.38,0,0);F.rotation.y=0.25;K.rotation.y=-0.25;M.add(F,K);const pb=partyBits(M,46,{seed:4,w:4.4,z:0.1,y:2.6});const hs=sprinkleHearts(M,8,rng(4),{x:0,z:-0.4,w:2.4,size:0.004});
  return {M,cam:mcam(4.3,1.35,1.12),up(t){eFace(F,'joy');cFace(K,'happy');F.userData.arms.forEach((a,i)=>a.rotation.set(-0.95,0,i?-0.38:0.38));F.userData.head.rotation.z=0.1+Math.sin(t*3)*0.03;K.userData.arms[0].rotation.set(-0.2,0,-0.5);K.userData.head.rotation.z=0.08;pb(t);updHearts(hs,t,-3,0.8,1.4)}}}
function movieDate(){const M=new THREE.Scene();addLights(M,{hemi:2.7,dir:1.4,dpos:[2,6,8]});const gm=new THREE.MeshLambertMaterial({color:0xffffff});const f=new THREE.Mesh(new THREE.PlaneGeometry(40,20),gm);f.rotation.x=-Math.PI/2;M.add(f);
  const sets=[new THREE.Group(),new THREE.Group(),new THREE.Group()];sets.forEach(s=>M.add(s));for(let i=0;i<6;i++){tree(sets[0],-3.4+i*1.4,-1.6,0.95,[0xffb3cc,0xffc9da][i%2]);tree(sets[2],-3.4+i*1.4,-1.6,0.95,[0xf0a040,0xe06a3a][i%2])}
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(30,3),basic(0x4fb4e8));sea.position.set(0,0.15,-3);sets[1].add(sea);const sun=new THREE.Mesh(new THREE.CircleGeometry(0.42,40),basic(0xfff2b0));sun.position.set(1.4,2.05,-3.1);sets[1].add(sun);const pr=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,1.7,8),lamb(0xffffff));pr.position.set(-1.5,0.85,-0.9);sets[1].add(pr);const pc=new THREE.Mesh(new THREE.ConeGeometry(0.75,0.35,10),lamb(0xff7f8f));pc.position.set(-1.5,1.75,-0.9);sets[1].add(pc);
  const r=rng(5),bits=[...Array(34)].map((_,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(0.08,0.06),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));M.add(m);return{m,x:(r()-0.5)*4.6,p:r(),v:0.25+r()*0.25,q:r()*6}});
  const F=mkF(),K=mkCrush();F.position.set(-0.3,0,0.2);K.position.set(0.34,0,0.15);M.add(F,K);const bg=[0xffe9f1,0xbfe6ff,0xffe6c4],gr=[0xcfe3b4,0xf6e2b0,0xdcb27a],bc=[0xff9fc0,0xffffff,0xe8803a];
  return {M,cam:mcam(4.2,1.3,1.1),up(t,k){sets.forEach((s,i)=>s.visible=i===k);M.background=new THREE.Color(bg[k]);gm.color.set(gr[k]);bits.forEach(b=>{const q=(t*b.v+b.p)%1;b.m.visible=k!==1;b.m.material.color.set(bc[k]);b.m.position.set(b.x+Math.sin(t*2+b.q)*0.2,2.7-q*2.7,-0.6+b.p*1.4);b.m.rotation.set(t*3+b.q,t*2,b.q)});sets[0].position.x=sets[2].position.x=-((t*0.5)%1.4);
    F.rotation.y=0.5;K.rotation.y=0.35;walkPose(F,t*8,0.4);walkPose(K,t*8+0.4,0.4);F.userData.arms[1].rotation.set(-0.1,0,0.5);K.userData.arms[0].rotation.set(-0.1,0,-0.5);eFace(F,'joy');cFace(K,'happy');F.userData.head.rotation.y=0.2;K.userData.head.rotation.y=-0.7}}}
function movieTalk(){const M=new THREE.Scene();M.background=new THREE.Color(0xffe2c9);addLights(M,{hemi:2.7,dir:1.4,dpos:[2,6,8]});niceRoom(M,{wall:'#ffe2c9',wacc:'rgba(255,255,255,0.4)',pat:'dot',floor:'#d6a67c',wz:-1.4});pendant(M,0,2.6,-0.6);const F=mkF(),K=mkCrush();F.position.set(-0.62,0,0.1);K.position.set(0.62,0,0.1);F.rotation.y=0.6;K.rotation.y=-0.6;M.add(F,K);table(M,0,0.35,0.8,0.5,0.62,0xffffff);
  const b=['저희 잘 맞네요','그쵸? 운명인가 봐요'].map((s,i)=>{const q=makeBubble(s,{...(i?MB:WB),fs:58,size:0.0034});q.material.depthTest=false;q.renderOrder=8;q.position.set(i?0.3:-0.35,1.74,0.5);M.add(q);return q});return {M,cam:mcam(4.4,1.4,1.2),up(t){standPose(F);standPose(K);eFace(F,'joy');cFace(K,'happy');F.userData.arms[1].rotation.set(-1.2+Math.sin(t*6)*0.2,0,0.2);F.userData.head.rotation.z=Math.sin(t*5)*0.05;K.userData.head.rotation.x=Math.sin(t*6)*0.06;scaleBubble(b[0],pop((t-0.35)/0.22)*(t<1.05?1:0));scaleBubble(b[1],pop((t-1.05)/0.22))}}}
function moviePen(){const M=new THREE.Scene();M.background=new THREE.Color(0xffc9dc);addLights(M,{hemi:2.8,dir:1.4,dpos:[2,6,8]});const gl=glowSprite('rgba(255,250,220,1)',3.6);gl.position.set(0,1.3,-1.2);M.add(gl);const K=mkCrush();K.position.set(-0.32,-0.2,0.6);M.add(K);const pn=penMesh(3.0);pn.position.set(0.62,1.15,0.8);M.add(pn);const hs=sprinkleHearts(M,14,rng(4),{x:0,z:-0.2,w:3,size:0.0055});
  return {M,cam:mcam(3.7,1.3,1.15),up(t){standPose(K);cFace(K,'happy');K.userData.arms[1].rotation.set(-1.9,0,0.5);K.userData.head.rotation.z=0.1+Math.sin(t*2)*0.03;pn.rotation.set(0,t*1.5,-0.35+Math.sin(t*2)*0.1);updHearts(hs,t,-3,0.6,1.7)}}}
function movieCount(){const cv=document.createElement('canvas');cv.width=1000;cv.height=560;const c=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const M=new THREE.Scene();const p=new THREE.Mesh(new THREE.PlaneGeometry(2,1.12),new THREE.MeshBasicMaterial({map:tx}));M.add(p);const cam=new THREE.OrthographicCamera(-1,1,0.56,-0.56,0.1,10);cam.position.z=2;
  return {M,cam,up(t,mode,n){c.textAlign='center';c.textBaseline='middle';if(mode==='count'){c.fillStyle='#e9dcc4';c.fillRect(0,0,1000,560);c.fillStyle='rgba(120,90,70,.25)';c.beginPath();c.moveTo(500,280);c.arc(500,280,700,-Math.PI/2,-Math.PI/2+(t%1)*Math.PI*2);c.fill();c.strokeStyle='#6a5040';c.lineWidth=8;[170,210].forEach(r=>{c.beginPath();c.arc(500,280,r,0,7);c.stroke()});c.beginPath();c.moveTo(0,280);c.lineTo(1000,280);c.moveTo(500,0);c.lineTo(500,560);c.stroke();c.fillStyle='#4a3428';c.font=`900 260px ${FONT}`;c.fillText(n,500,292)}
    else{c.fillStyle='#fff';c.fillRect(0,0,1000,560);c.fillStyle='#4a3428';c.font=`900 100px ${FONT}`;c.fillText('필름 없음',500,215);c.font=`900 62px ${FONT}`;c.fillStyle='#c23a55';c.fillText('대본에 없는 장면입니다',500,365)}tx.needsUpdate=true}}}
