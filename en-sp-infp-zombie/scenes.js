// ---------- INTJ 좀비편 전용 ----------
const IB='#e3e8ff',IBF='#2a3570';
function bubI(p,text,o={}){return topB(bub(p,text,{y:o.y??2.3,bg:o.bg||IB,fg:o.fg||IBF,fs:o.fs||64,size:o.size||0.0026}))}
const IC=[0x3a3f55,0x4a4f6a,0x2f3448,0x5a5f78,0x3d4a5c,0x55506a,0x2c3e50,0x4b5563];
function glasses(p){const h=p.userData.head;const m=basic(0x1a1a22);
  for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.TorusGeometry(0.052,0.009,6,18),m);f.position.set(s*0.09,0.25,0.25);h.add(f)}
  const br=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.01,0.01),m);br.position.set(0,0.255,0.255);h.add(br);return p}
function brows(p){const h=p.userData.head;const a=[];for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.016,0.012),basic(0x1a1a1a));b.position.set(s*0.09,0.315,0.236);h.add(b);a.push(b)}p.userData.brows=a;return p}
function browTw(p,k,t){const B=p.userData.brows;if(!B)return;B[0].rotation.z=-0.35*k+Math.sin(t*40)*0.12*k;B[1].rotation.z=0.35*k-Math.sin(t*40)*0.12*k;B.forEach(b=>b.position.y=0.315-0.012*k)}
function intj(r,o={}){const p=addFace(makePerson(r,{shirt:o.shirt??pick(r,IC),pants:o.pants??0x2a2d3a,hair:o.hair}));setFace(p,false);if(o.glasses)glasses(p);brows(p);return p}
function hero(){const p=intj(rng(4242),{shirt:0x2f3550,pants:0x24263a,hair:0x1d1d24,glasses:true});return p}
function zm(r,o){const z=zombie(r,o);const h=z.userData.head;z.userData.zm=h.children[h.children.length-1];return z}
function mouthOpen(z,k){const m=z.userData.zm;m.scale.set(1+0.4*k,1+5*k,1);m.position.y=0.15-0.04*k}
function cut(el,t,ts){el.style.background=`rgba(255,255,255,${0.6*clamp01(1-(t-ts)/0.15)*(t>=ts?1:0)})`}
function card(text){const d=div('yr out',text);return d}
function face(p,tx,tz){p.rotation.y=Math.atan2(tx-p.position.x,tz-p.position.z)}
function lerpAng(a,b,k){let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*k}
function dashLine(sc,x0,z0,x1,z1,col=0x7d8cff,w=0.09){const g=new THREE.Group();const L=Math.hypot(x1-x0,z1-z0),n=Math.max(2,Math.floor(L/0.5));const segs=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,0.3),basic(col));m.rotation.x=-Math.PI/2;const k=(i+0.5)/n;m.position.set(x0+(x1-x0)*k,0.03,z0+(z1-z0)*k);m.rotation.z=-Math.atan2(x1-x0,-(z1-z0));g.add(m);segs.push(m)}
  sc.add(g);g.userData.segs=segs;return g}
function growDash(g,k){const s=g.userData.segs;s.forEach((m,i)=>m.visible=i<s.length*k)}
function polyDash(sc,pts,col,w){const gs=[];for(let i=0;i<pts.length-1;i++)gs.push(dashLine(sc,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],col,w));return gs}
function growPoly(gs,k){const n=gs.length;gs.forEach((g,i)=>growDash(g,clamp01(k*n-i)))}
function pathAt(pts,k){// 꺾은선 위 위치(0~1)
  let tot=0;const L=[];for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);L.push(l);tot+=l}
  let d=clamp01(k)*tot;for(let i=0;i<L.length;i++){if(d<=L[i]||i==L.length-1){const u=L[i]?Math.min(1,d/L[i]):0;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u,pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]]}d-=L[i]}}
function titleEls(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#e0b3ff;color:#3d1f5c">INFP × ZOMBIES</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:${C_T}">was INFP</div><div class="title3 out">and zombies attacked?</div>`);
  const E=['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s));
  return (t,TA)=>{const T0=0.05,out=clamp01((t-TA+0.25)/0.25),os=1-out;const [tag,t1,t2,t3]=E;
    tag.style.transform=`translateX(-50%) scale(${pop((t-T0)/0.3)*os})`;tag.style.opacity=os;
    t1.style.transform=`scale(${pop((t-T0-0.1)/0.35)*os})`;t1.style.opacity=clamp01((t-T0-0.1)/0.1)*os;
    t2.style.transform=`scale(${pop((t-T0-0.35)/0.4)*os})`;t2.style.opacity=clamp01((t-T0-0.35)/0.1)*os;
    t3.style.transform=`scale(${pop((t-T0-0.7)/0.4)*os})`;t3.style.opacity=clamp01((t-T0-0.7)/0.1)*os}}
function signTex(text,bg,fg,w=512,h=160,fs=88){return canvasTex(w,h,(c,W2,H2)=>{c.fillStyle=bg;c.fillRect(0,0,W2,H2);c.fillStyle=fg;c.font=`900 ${fs}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W2/2,H2/2+4)})}
function signPlane(sc,text,bg,fg,x,y,z,w,h,ry=0,fs=88){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:signTex(text,bg,fg,Math.round(160*w/h),160,fs)}));m.position.set(x,y,z);m.rotation.y=ry;sc.add(m);return m}


// ---------- INFP 좀비편 전용 ----------
const PB='#f1e4ff',PBF='#4a2a6b';
function bubP(p,text,o={}){return topB(bub(p,text,{y:o.y??2.3,bg:o.bg||PB,fg:o.fg||PBF,fs:o.fs||64,size:o.size||0.0026}))}
const PC=[0xc9b3f2,0xf2b8d0,0xb8e6d0,0xb8d4f2,0xf2e2b8,0xe0c8f0,0xd8c0e8,0xf2c8b8];
const cvs=document.getElementById('c');
function sepia(on){cvs.style.filter=on?'sepia(0.85) contrast(0.92) brightness(1.05)':''}
function sadBrows(p){const h=p.userData.head;const a=[];for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.016,0.012),basic(0x3a2a2a));b.position.set(s*0.09,0.32,0.236);b.rotation.z=-s*0.32;h.add(b);a.push(b)}p.userData.brows=a;return p}
function tearsOf(p){const u=p.userData;if(u.tears)return u.tears;const h=u.head;u.tears=[];
  for(const s of[-1,1])for(let i=0;i<3;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(0.022,10,8),smooth(0x8fd0ff));d.scale.y=1.4;h.add(d);u.tears.push({d,s,ph:i/3})}return u.tears}
function cry(p,t,k){const T=tearsOf(p);T.forEach(q=>{q.d.visible=k>0.05;const lt=(t*1.6+q.ph)%1;q.d.position.set(q.s*(0.1+lt*0.03),0.22-lt*0.22,0.24-lt*0.03);q.d.scale.setScalar(k*(1-lt*0.4));q.d.scale.y*=1.4})}
function infp(r,o={}){const p=addFace(makePerson(r,{shirt:o.shirt??pick(r,PC),pants:o.pants??pick(r,[0x5a5470,0x6a6080,0x4a4f66,0x7a6a8a])}));setFace(p,false);sadBrows(p);p.userData.ph=r()*6;return p}
function longHair(p,col=0x3a2a2a){const h=p.userData.head;const m=smooth(col);
  h.children[1].material=m;
  // 등까지 내려오는 긴 머리
  const back=new THREE.Mesh(new THREE.CapsuleGeometry(0.235,0.42,12,32),m);back.scale.set(1.12,1,0.62);back.position.set(0,0.0,-0.12);h.add(back);
  // 얼굴 옆으로 내려오는 옆머리
  for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.CapsuleGeometry(0.075,0.34,8,16),m);l.position.set(sx*0.215,0.04,0.06);l.rotation.z=sx*0.08;h.add(l)}
  // 옆으로 넘긴 앞머리
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.265,40,20,0,Math.PI*2,0,Math.PI*0.32),m);bang.position.set(0.0,0.28,0.035);bang.rotation.set(0.55,0,-0.25);bang.scale.set(1.02,1,1.05);h.add(bang);
  // 분홍 머리핀
  const clip=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.035,0.03),smooth(0xff8fbf));clip.position.set(-0.16,0.41,0.16);clip.rotation.z=0.35;h.add(clip);
  // 속눈썹
  eyesOf(p).forEach((e,i)=>{const l=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.014,0.01),basic(0x1a1a1a));l.position.set(i?0.008:-0.008,0.045,0.003);l.rotation.z=i?-0.25:0.25;e.add(l)});
  return p}
// 머리 시안 3종 (A 포니테일 · B 단발 · C 양갈래 땋은 머리)
function bangs(h,m){const g=new THREE.Mesh(new THREE.SphereGeometry(0.272,40,16,Math.PI/2-1.0,2.0,Math.PI*0.2,Math.PI*0.2),m);g.position.y=0.24;h.add(g);return g}
function capTop(h,m){const c=new THREE.Mesh(new THREE.SphereGeometry(0.27,40,24,0,Math.PI*2,0,Math.PI*0.45),m);c.position.y=0.24;h.add(c)}
function hairA(p,col=0x3a2a2a){const h=p.userData.head;const m=smooth(col);h.children[1].material=m;capTop(h,m);bangs(h,m);
  const tie=new THREE.Mesh(new THREE.TorusGeometry(0.055,0.022,8,16),smooth(0xff8fbf));tie.position.set(0,0.4,-0.24);tie.rotation.x=1.1;h.add(tie);
  const tail=new THREE.Mesh(new THREE.CapsuleGeometry(0.085,0.36,8,16),m);tail.position.set(0,0.2,-0.33);tail.rotation.x=0.3;h.add(tail);return p}
function hairB(p,col=0x3a2a2a){const h=p.userData.head;const m=smooth(col);h.children[1].material=m;capTop(h,m);bangs(h,m);
  const side=new THREE.Mesh(new THREE.CylinderGeometry(0.29,0.31,0.3,40,1,true,0.95,Math.PI*2-1.9),new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));side.position.y=0.16;h.add(side);
  const clip=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.035,0.03),smooth(0xff8fbf));clip.position.set(-0.17,0.4,0.18);clip.rotation.z=0.3;h.add(clip);return p}
function hairC(p,col=0x3a2a2a){const h=p.userData.head;const m=smooth(col);h.children[1].material=m;capTop(h,m);bangs(h,m);
  for(const sx of[-1,1]){const g=new THREE.Group();g.position.set(sx*0.22,0.12,-0.06);g.rotation.z=sx*0.15;
    for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.07-k*0.007,16,12),m);b.position.y=-k*0.095;g.add(b)}
    const tie=new THREE.Mesh(new THREE.SphereGeometry(0.035,10,8),smooth(0xff8fbf));tie.position.y=-0.37;g.add(tie);h.add(g)}
  return p}
function lashes(p){eyesOf(p).forEach((e,i)=>{const l=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.014,0.01),basic(0x1a1a1a));l.position.set(i?0.008:-0.008,0.045,0.003);l.rotation.z=i?-0.25:0.25;e.add(l)})}
[hairA,hairB,hairC].forEach((f,i)=>{S[6+i]=()=>{const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x9a90b0,1.7));const d=new THREE.DirectionalLight(0xffffff,0.9);d.position.set(2,5,6);sc.add(d);
  bgEl.style.background='linear-gradient(#efe6ff,#fbf8ff)';const p=infp(rng(5151),{shirt:0xd9c2ff,pants:0x5a5470});f(p);lashes(p);p.rotation.y=0.8;sc.add(p);
  const c=cam(40);const d2=div('chip2',['A ponytail','B bob','C braids'][i]);d2.style.top='1250px';d2.style.fontSize='60px';d2.style.transform='translateX(-50%)';
  return t=>{c.position.set(0,1.9,2.6);c.lookAt(0,1.7,0);renderer.render(sc,c)}}});
function heroine(){const p=infp(rng(5151),{shirt:0xd9c2ff,pants:0x5a5470});hairA(p);lashes(p);return p}
function mouthOpen0(p){const h=p.userData.head;if(!p.userData.om){const m=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.08,0.02),basic(0x5a1a1a));m.position.set(0,0.13,0.245);h.add(m);p.userData.om=m}p.userData.om.visible=true}
function eyesK(p,k){eyesOf(p).forEach(e=>e.scale.y=k)}
function eyesBig(p,k){eyesOf(p).forEach(e=>e.scale.set(1+0.5*k,1+0.6*k,1))}
function tremble(p,t,k=1){p.userData.hip.rotation.z=Math.sin(t*41+(p.userData.ph||0))*0.03*k}
function batMesh(){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.CylinderGeometry(0.024,0.06,0.82,12),lamb(0xd8a868));m.position.y=-0.36;g.add(m);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,8),lamb(0xd8a868));cap.position.y=-0.77;g.add(cap);
  const knob=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.03,10),lamb(0x6a4a2a));knob.position.y=0.06;g.add(knob);
  const grip=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.18,10),lamb(0x3a3a44));grip.position.y=-0.02;g.add(grip);return g}
function panMesh(){const g=new THREE.Group();const h=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.32,0.04),lamb(0x3a3030));h.position.y=-0.16;g.add(h);
  const d=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.17,0.05,16),lamb(0x55555f));d.rotation.x=Math.PI/2;d.position.y=-0.48;g.add(d);return g}
function hold(p,mesh){const a=p.userData.arms[1];mesh.position.y=-0.6;a.add(mesh);p.userData.prop=mesh;return mesh}
// 좀비 + 아이스크림 두 개 + 사원증
function iceCone(col){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.18,10),lamb(0xe0b070));c.rotation.x=-Math.PI/2;g.add(c);
  const s=new THREE.Mesh(new THREE.SphereGeometry(0.075,16,12),smooth(col));s.position.z=0.1;g.add(s);
  const dr=new THREE.Mesh(new THREE.SphereGeometry(0.025,10,8),smooth(col));dr.scale.y=1.6;g.add(dr);g.userData.dr=dr;return g}
function badge(p){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.17,0.012),new THREE.MeshBasicMaterial({map:canvasTex(130,170,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#4a6fb5';x.fillRect(0,0,w,40);x.fillStyle='#c9d3e0';x.fillRect(35,52,60,60);x.fillStyle='#333';x.font=`900 22px ${FONT}`;x.textAlign='center';x.fillText('STAFF ID',w/2,145)})}));
  c.position.set(0,0.18,0.172);g.add(c);for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.4,0.01),basic(0x3a5a9a));l.position.set(s*0.07,0.42,0.168);l.rotation.z=s*0.3;g.add(l)}
  p.userData.hip.add(g);return p}
function iceZombie(seed=777){const z=zm(rng(seed),{shirt:0x8899aa});badge(z);const u=z.userData;u.ice=[];
  [0xffb3cf,0xb3f0d4].forEach((c,i)=>{const ic=iceCone(c);ic.scale.setScalar(1.5);ic.position.y=-0.68;u.arms[i].add(ic);u.ice.push(ic)});return z}
function drip(z,t){z.userData.ice.forEach((ic,i)=>{const lt=(t*0.7+i*0.5)%1;ic.userData.dr.position.set(0.04,0,0.05-lt*0.22);ic.userData.dr.visible=lt<0.9})}
// 꽁꽁 묶인 좀비 (의자째)
function chairMesh(){const g=new THREE.Group();const m=lamb(0x8a6a4e);
  const seat=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.07,0.55),m);seat.position.y=0.5;g.add(seat);
  const back=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.75,0.06),m);back.position.set(0,0.9,-0.26);g.add(back);
  for(const x of[-0.26,0.26])for(const z of[-0.23,0.23]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.5,0.05),m);l.position.set(x,0.25,z);g.add(l)}return g}
function tied(seed,o={}){const g=new THREE.Group();const ch=chairMesh();g.add(ch);
  const z=o.z||zm(rng(seed),o);sitPose(z);z.position.set(0,-0.04,-0.05);g.add(z);const u=z.userData;
  u.arms.forEach((a,i)=>{a.rotation.x=0;a.rotation.z=i?0.06:-0.06});
  const rope=lamb(0xc9a46b),tape=lamb(0x9a9aa2),wire=lamb(0x222228),hose=lamb(0x4caf6a);
  for(let i=0;i<6;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(0.43,0.035,6,22),i==2?wire:i==4?hose:rope);r.rotation.x=Math.PI/2;r.position.set(0,0.08+i*0.095,0);r.rotation.y=(i%2?0.1:-0.1);u.hip.add(r)}
  for(const s of[-1,1]){const tp=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.62,0.02),tape);tp.position.set(0,0.32,0.178);tp.rotation.z=s*0.6;u.hip.add(tp)}
  for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.03,6,18),i==1?tape:rope);r.rotation.x=Math.PI/2;r.position.set(0,0.12+i*0.08,0.1);g.add(r)}
  const legR=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.03,6,18),rope);legR.position.set(0,0.3,0.28);legR.rotation.y=Math.PI/2;legR.scale.set(1,0.6,1);g.add(legR);
  g.userData={z,ch};return g}
function ribbon(p,col=0xff8fc0){const h=p.userData.head;const g=new THREE.Group();for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.13,8),smooth(col));c.rotation.z=s*Math.PI/2;c.position.x=s*0.07;g.add(c)}
  const k=new THREE.Mesh(new THREE.SphereGeometry(0.035,10,8),smooth(col));g.add(k);g.position.set(0.14,0.47,0.06);g.rotation.z=-0.4;h.add(g);return g}
function nameTag(p,text){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.13),new THREE.MeshBasicMaterial({map:canvasTex(300,130,(x,w,h)=>{x.fillStyle='#fff7fb';rr(x,0,0,w,h,24);x.fill();x.strokeStyle='#ff8fc0';x.lineWidth=8;rr(x,4,4,w-8,h-8,20);x.stroke();x.fillStyle='#d0407a';x.font=`900 64px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2+4)}),transparent:true}));
  m.position.set(0,0.47,0.19);p.userData.hip.add(m);return m}
function earphone(p){const h=p.userData.head;const e=new THREE.Mesh(new THREE.SphereGeometry(0.035,10,8),smooth(0xffffff));e.position.set(0.25,0.22,0.02);h.add(e);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,0.5,6),basic(0xf0f0f0));c.position.set(0.25,-0.02,0.04);h.add(c);return e}
function darkCircles(p){eyesOf(p).forEach(e=>{const d=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.03,0.01),basic(0x4a3a5a));d.position.set(0,-0.055,-0.004);e.add(d)})}
// 무대: 벚꽃 공원
function cherry(sc,x,z,s=1){const t=tree(sc,x,z,s,0xf7bcd4);const c2=new THREE.Mesh(new THREE.IcosahedronGeometry(0.65,0),lamb(0xfad0e0));c2.position.set(0.4,2.3,0.1);t.add(c2);
  const c3=new THREE.Mesh(new THREE.IcosahedronGeometry(0.6,0),lamb(0xf2a8c6));c3.position.set(-0.45,2.2,-0.1);t.add(c3);return t}
function benchMesh(){const g=new THREE.Group();const m=lamb(0xb07a4e);for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.06,0.16),m);s.position.set(0,0.48,-0.18+i*0.18);g.add(s)}
  for(let i=0;i<2;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.12,0.05),m);s.position.set(0,0.75+i*0.18,-0.3);g.add(s)}
  for(const x of[-0.8,0.8]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.48,0.5),lamb(0x4a4a52));l.position.set(x,0.24,-0.05);g.add(l)}return g}
function park(sc,r,o={}){sc.add(new THREE.HemisphereLight(0xfff4f8,0x8a9a7a,1.7));const d=new THREE.DirectionalLight(0xfff0e0,1.3);d.position.set(5,10,7);sc.add(d);const d2=new THREE.DirectionalLight(0xfff4f0,0.9);d2.position.set(-3,6,-8);sc.add(d2);
  ground(sc,0x9fd08a,300);const path=new THREE.Mesh(new THREE.PlaneGeometry(5,300),lamb(0xeadcc0));path.rotation.x=-Math.PI/2;path.position.y=0.01;sc.add(path);
  for(const s of[-1,1])for(let z=12;z>-60;z-=5.5){cherry(sc,s*(5.2+r()*2.5),z+r()*2,0.9+r()*0.5);if(r()<0.6)cherry(sc,s*(10+r()*4),z+r()*3,1+r()*0.4)}
  if(o.bench!==false)for(const s of[-1,1])for(let z=6;z>-30;z-=9){const b=benchMesh();b.position.set(s*3.2,0,z);b.rotation.y=-s*Math.PI/2;sc.add(b)}
  const n=500,pos=[],ph=[];for(let i=0;i<n;i++){pos.push((r()-0.5)*24,r()*7,4-r()*40);ph.push(r())}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffb6d0,size:0.09}));sc.add(pts);
  const base=pos.slice();return {upd:t=>{const P=geo.attributes.position;for(let i=0;i<n;i++){P.setY(i,((base[i*3+1]-t*0.7)%7+7)%7);P.setX(i,base[i*3]+Math.sin(t*1.3+ph[i]*6)*0.3)}P.needsUpdate=true}}}
function popIn(b,t,t0,t1=99){scaleBubble(b,t>=t0&&t<t1?pop((t-t0)/0.25):0)}
function hideCap(){const c=ui.querySelector('.cap');if(c)c.style.opacity=0}

// ===== 0. 벚꽃 공원: 좀비 떼 질주(타이틀) → 방망이 번쩍 → 아이스크림 두 개 → 세피아 사연 3컷 → 오열 → 방망이 툭툭툭 → 좀비 돌진, 울면서 도망 =====
function vest(p,o={}){const u=p.userData;const g=new THREE.Group();
  const v=new THREE.Mesh(new THREE.BoxGeometry(0.58,0.5,0.37),lamb(0xff7a1a));v.position.y=0.38;g.add(v);
  for(const y of[0.24,0.46]){const st=new THREE.Mesh(new THREE.BoxGeometry(0.59,0.045,0.375),lamb(0xeaf2f2));st.position.y=y;g.add(st)}
  const bk=new THREE.Mesh(new THREE.PlaneGeometry(0.46,0.17),new THREE.MeshBasicMaterial({map:signTex('RESCUE','#1d2a5a','#ffffff',420,160,110)}));bk.position.set(0,0.35,-0.19);bk.rotation.y=Math.PI;g.add(bk);
  const fr=new THREE.Mesh(new THREE.PlaneGeometry(0.2,0.08),new THREE.MeshBasicMaterial({map:signTex('RESCUE','#1d2a5a','#ffffff',300,120,80)}));fr.position.set(0.13,0.5,0.19);g.add(fr);
  u.hip.add(g);if(o.helmet){const h=new THREE.Mesh(new THREE.SphereGeometry(0.29,32,16,0,Math.PI*2,0,Math.PI*0.5),smooth(0xffd23a));h.position.y=0.3;u.head.add(h);u.helmet=h}
  return p}
function rescueZombie(seed=777){const z=zm(rng(seed),{shirt:0x4a5a7a,pants:0x2e3648});vest(z);return z}
function rescuer(o={}){const p=addFace(makePerson(rng(777),{shirt:0x4a5a7a,pants:0x2e3648}));setFace(p,false);sadBrows(p);vest(p,{helmet:o.helmet!==false});return p}
function flashSet(sc,r){// 상상 속 사연 3컷 (x=0 무너진 건물 / x=30 대피소 문 / x=60 문 밖)
  sc.add(new THREE.HemisphereLight(0xfff2e0,0x806a5a,1.7));const d=new THREE.DirectionalLight(0xfff0e0,0.9);d.position.set(3,8,6);sc.add(d);
  // 1. 무너진 건물에서 아이 업고 나옴
  const g1=new THREE.Mesh(new THREE.PlaneGeometry(14,14),lamb(0x8a8078));g1.rotation.x=-Math.PI/2;sc.add(g1);
  for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.4+r()*1.4,0.3+r()*0.8,0.4+r()*1.0),lamb(pick(r,[0x9a9088,0xb0a498,0x7a7068])));b.position.set((r()-0.5)*6,0.2,-1.5-r()*3);b.rotation.set(r()*0.6,r()*3,r()*0.6);sc.add(b)}
  const wall=new THREE.Mesh(new THREE.BoxGeometry(3.5,3.2,0.4),lamb(0xa89888));wall.position.set(-1.6,1.3,-3.2);wall.rotation.z=0.35;sc.add(wall);
  const dust=glowSprite('rgba(220,210,190,1)',6);dust.position.set(0,1.5,-2.5);sc.add(dust);
  const R1=rescuer();R1.position.set(0,0,-0.3);sc.add(R1);R1.userData.arms.forEach(a=>{a.rotation.x=-0.6});
  const kid=addFace(makePerson(rng(31),{shirt:0xffd36b,pants:0x6a8acb}));setFace(kid,false);kid.scale.setScalar(0.55);kid.position.set(0,0.75,-0.55);sc.add(kid);kid.userData.arms.forEach(a=>a.rotation.x=-1.4);sitPose(kid);
  // 2. 마지막 시민을 대피소 안으로 밀어 넣고 문 닫음
  const g2=new THREE.Mesh(new THREE.PlaneGeometry(14,14),lamb(0x9a9a9a));g2.rotation.x=-Math.PI/2;g2.position.x=30;sc.add(g2);
  const fw=new THREE.Mesh(new THREE.BoxGeometry(6,3.4,0.3),lamb(0xd0c8c0));fw.position.set(30,1.7,-1.6);sc.add(fw);
  const hole=new THREE.Mesh(new THREE.PlaneGeometry(1.3,2.3),basic(0x2a2a30));hole.position.set(30,1.15,-1.44);sc.add(hole);
  signPlane(sc,'SHELTER','#3a5a9a','#ffffff',30,2.75,-1.43,1.6,0.42,0,100);
  const dr=new THREE.Group();const dm=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.3,0.08),lamb(0x7a8aa6));dm.position.x=0.65;dr.add(dm);dr.position.set(29.35,1.15,-1.4);dr.rotation.y=-0.9;sc.add(dr);
  const cit=infp(rng(55));cit.position.set(30,0,-1.35);cit.rotation.y=Math.PI;sc.add(cit);
  const R2=rescuer();R2.position.set(30,0,-0.55);R2.rotation.y=Math.PI;sc.add(R2);R2.userData.arms.forEach(a=>a.rotation.x=-1.4);
  const zs=[];for(let i=0;i<3;i++){const z=zm(rng(70+i));z.position.set(27.6-i*0.7,0,0.4+i*0.5);z.rotation.y=Math.PI/2;zPose(z,i,0);sc.add(z);zs.push(z)}
  // 3. 문 밖에 혼자 남아 문에 기대 주저앉음
  const g3=new THREE.Mesh(new THREE.PlaneGeometry(14,14),lamb(0x9a9a9a));g3.rotation.x=-Math.PI/2;g3.position.x=60;sc.add(g3);
  const fw3=new THREE.Mesh(new THREE.BoxGeometry(6,3.4,0.3),lamb(0xd0c8c0));fw3.position.set(60,1.7,-1.6);sc.add(fw3);
  const d3=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.3,0.08),lamb(0x7a8aa6));d3.position.set(60,1.15,-1.42);sc.add(d3);
  signPlane(sc,'SHELTER','#3a5a9a','#ffffff',60,2.75,-1.43,1.6,0.42,0,100);
  const R3=rescuer({helmet:false});sitPose(R3);R3.position.set(60,-0.3,-1.05);sc.add(R3);R3.userData.head.rotation.x=0.5;R3.userData.arms.forEach(a=>{a.rotation.x=-0.3});eyesK(R3,0.15);
  const hm=new THREE.Mesh(new THREE.SphereGeometry(0.29,32,16,0,Math.PI*2,0,Math.PI*0.5),smooth(0xffd23a));hm.position.set(60.7,0.12,-0.6);hm.rotation.z=1.3;sc.add(hm);
  const zarm=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.15,0.9),lamb(0x8fb07a));zarm.position.set(59.3,1.3,-0.95);zarm.rotation.y=-1.0;sc.add(zarm);
  const zh=zm(rng(81));zh.position.set(58.6,0,-0.4);zh.rotation.y=1.2;zPose(zh,0,0);sc.add(zh);
  return {dr,R2,zs}}
// 꽃놀이하다 아수라장이 된 공원: 연기 기둥·불빛·버려진 소품·재·도망치는 사람
const SKY_CHAOS='linear-gradient(#5e5258,#9a7f78 40%,#d9a888 75%,#e8c0a0)';
function chaos(sc,r){
  sc.fog=new THREE.Fog(0xb8a09a,14,55);
  const amb=new THREE.DirectionalLight(0xff9a60,0.7);amb.position.set(-8,4,-20);sc.add(amb);
  const smokes=[];[[-16,-55,1.2],[12,-60,1.5],[-4,-75,1.8],[24,-45,1.0]].forEach(([x,z,s])=>{
    const g=new THREE.Group();g.position.set(x,0,z);sc.add(g);const fire=glowSprite('rgba(255,120,40,1)',6*s);fire.position.y=1.5;g.add(fire);
    const pf=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshBasicMaterial({color:pick(r,[0x3a3434,0x4a4242,0x2e2a2c]),transparent:true,opacity:0.82,fog:false}));g.add(m);pf.push({m,ph:i/14,k:s*(0.9+r()*0.5),dx:(r()-0.5)*2})}
    smokes.push({g,pf,fire})});
  const stuff=[];const mats=[0xff9fb8,0x9fd8ff,0xfff09f,0xb8f0c8];
  [[-1.8,-3,0.2],[2.3,-6,-0.4],[-2.6,-10,0.5],[1.2,-14,0.1],[-0.6,-8,-0.3]].forEach(([x,z,ry],i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.02,1.2),lamb(mats[i%4]));m.position.set(x,0.02,z);m.rotation.y=ry;sc.add(m);
    const box=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.12,0.25),lamb(0xd84a4a));box.position.set(x+0.3,0.07,z+0.2);box.rotation.set(0,ry,0.6);sc.add(box);
    for(let k=0;k<4;k++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.05,6,5),lamb(pick(r,[0xffe08a,0xf2f2f2,0x9fd88a,0xff8a8a])));f.position.set(x+0.4+r()*0.5,0.04,z+0.1+r()*0.5);sc.add(f)}});
  const bike=new THREE.Group();for(const x of[-0.45,0.45]){const w=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.04,6,16),lamb(0x222228));w.position.x=x;bike.add(w)}
  const fr=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.05,0.05),lamb(0x3aa0e0));fr.position.y=0.15;bike.add(fr);bike.rotation.x=-Math.PI/2;bike.position.set(2.8,0.06,-4.5);bike.rotation.z=0.5;sc.add(bike);
  const st=new THREE.Group();const sb=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.45,0.8),lamb(0xa8d8f0));sb.position.y=0.5;st.add(sb);
  for(const x of[-0.25,0.25])for(const z of[-0.3,0.3]){const w=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.03,6,12),lamb(0x222));w.position.set(x,0.12,z);w.rotation.y=Math.PI/2;st.add(w)}
  st.rotation.z=1.4;st.position.set(-3.0,0.35,-6.5);sc.add(st);
  const balloons=[];for(let i=0;i<2;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,14,10),smooth(pick(r,[0xff6b8a,0xffd36b,0x6bc8ff,0xb88aff])));b.scale.y=1.2;sc.add(b);
    const str=new THREE.Mesh(new THREE.CylinderGeometry(0.005,0.005,0.7,4),basic(0xeeeeee));str.position.y=-0.55;b.add(str);balloons.push({b,x:(r()-0.5)*6,z:-2-r()*10,ph:r()})}
  const n=380,pos=[],ph=[];for(let i=0;i<n;i++){pos.push((r()-0.5)*24,r()*8,4-r()*40);ph.push(r())}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  sc.add(new THREE.Points(geo,new THREE.PointsMaterial({color:0x5a5252,size:0.07})));const base=pos.slice();
  const run=[];for(let i=0;i<10;i++){const p=addFace(makePerson(r));setFace(p,false);const mo=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.08,0.02),basic(0x5a1a1a));mo.position.set(0,0.13,0.245);p.userData.head.add(mo);const s=i%2?1:-1;sc.add(p);
    run.push({p,x:s*(3.6+r()*3),z0:-14-r()*10,t0:r()*0.8,sp:6+r()*2})}
  return {upd:t=>{
    smokes.forEach(q=>{q.pf.forEach(f=>{const lt=(t*0.12+f.ph)%1;f.m.position.set(f.dx*0.6+Math.sin(lt*5+f.ph*9)*0.5+lt*3,1+lt*14,0);f.m.scale.setScalar(f.k*(0.5+lt*1.4));f.m.material.opacity=0.85*(1-lt*0.6)});q.fire.material.opacity=0.6+0.4*Math.abs(Math.sin(t*7+q.g.position.x))});
    balloons.forEach(q=>{q.b.position.set(q.x+Math.sin(t+q.ph*6)*0.3,1.2+((t*0.5+q.ph)%1)*7,q.z)});
    const P=geo.attributes.position;for(let i=0;i<n;i++){P.setY(i,((base[i*3+1]-t*0.5)%8+8)%8);P.setX(i,base[i*3]+Math.sin(t*1.1+ph[i]*6)*0.4)}P.needsUpdate=true;
    run.forEach(q=>{const lt=Math.max(0,t-q.t0);const z=q.z0+lt*q.sp;q.p.visible=z<16;q.p.position.set(q.x,0,z);q.p.rotation.y=0;walkPose(q.p,lt*14,0.9);
      q.p.userData.arms.forEach((a,k)=>{a.rotation.x=-2.8;a.rotation.z=(k?1:-1)*0.3+Math.sin(lt*20+k)*0.2})})}}}
S[0]=()=>{
  const E=EV(0);const r=rng(4101);sepia(false);
  const sc=new THREE.Scene();const P=park(sc,r,{bench:false});const CH=chaos(sc,rng(4242));const red=div('redp');
  const line=[];const xs=[-3,-2,-1,0,1,2,3];
  xs.forEach((x,i)=>{const p=x===0?infp(rng(9090),{shirt:0xc9b3f2,pants:0x5a5470}):infp(r);p.position.set(x,0,2+Math.abs(x)*0.25);p.rotation.y=Math.PI;sc.add(p);
    const isPan=Math.abs(x)<=1||i%2;const prop=hold(p,isPan?panMesh():batMesh());const b=bubP(p,'INFP',{size:0.0034});const g=(isPan?panMesh():batMesh());sc.add(g);g.visible=false;
    line.push({p,b,prop,g,x,i})});
  const hero=line[3].p;
  // 덮쳐지는 시민 2명
  const vic=[[-1.9,-0.6,E.grab,-1],[2.1,-1.2,E.grab2,1]].map(([x,z,tg,s],i)=>{const p=infp(rng(60+i));p.position.set(x,0,z);p.rotation.y=Math.PI;sc.add(p);
    const z2=zm(rng(90+i));sc.add(z2);return {p,z2,x,z,tg,s}});
  const R=rescueZombie();sc.add(R);
  const Z=[];for(let i=0;i<24;i++){const z=zm(r);const x=(r()-0.5)*9;if(Math.abs(x)<0.8)continue;const z0=-5-r()*10;sc.add(z);Z.push({z,x,z0,stop:-1.8-r()*6,sp:2.2+r()*1.2})}
  const FB=new THREE.Scene();const F=flashSet(FB,r);
  const c=cam(50),cf=cam(45);
  const title=titleEls();const fl=div('flash');const vig=div('vig');
  const film=div('chip2','Imagined <b>backstory</b>');film.style.top='240px';film.style.background='#5a4630';
  const fc=div('chip2','');fc.style.top='330px';fc.style.background='rgba(60,45,30,.85)';
  const ch1=div('chip2','Attacks: <b>0</b>');ch1.style.top='300px';const ch2=div('chip2','Backstories: <b>1,204</b>');ch2.style.top='400px';
  return t=>{
    const TH=at(0,'h1'),TS=E.swing,TF=E.freeze,T1=E.f1,TB=E.back,TD=E.drop,TZ=E.charge,TR=E.flee;
    const frozen=t>=TF&&t<TB;const ta=t<TF?t:t<TB?TF:t-(TB-TF);
    bgEl.style.background=SKY_CHAOS;P.upd(ta);CH.upd(ta);
    red.style.opacity=frozen||(t>=T1&&t<TB)?0:(0.25+0.35*Math.max(0,Math.sin(ta*9)));
    // 좀비 떼
    Z.forEach((q,i)=>{const z=q.z;let zz=Math.min(q.stop,q.z0+q.sp*ta);const moving=zz<q.stop-0.01;
      if(t>=TZ){zz=q.stop+(t-TZ)*3.2}
      z.position.set(q.x,0,zz);z.rotation.y=0;zPose(z,ta,moving||t>=TZ?1.6:0.3);mouthOpen(z,0.5+0.3*Math.sin(ta*6+i));
      if(t>=TZ)z.userData.arms.forEach(a=>a.rotation.x=-1.7)});
    // 덮치기
    vic.forEach(q=>{const k=clamp01((ta-q.tg+0.25)/0.25),f=clamp01((ta-q.tg)/0.35);
      q.z2.position.set(q.x+q.s*0.3,0,q.z-1.6+1.3*k);q.z2.rotation.y=0;zPose(q.z2,ta,0);q.z2.userData.arms.forEach(a=>a.rotation.x=-1.6);mouthOpen(q.z2,k>0.9?1:0.5);
      q.p.rotation.y=Math.PI;q.p.rotation.x=0;q.p.position.set(q.x,0,q.z);standPose(q.p);q.p.userData.arms.forEach(a=>a.rotation.x=-2.8);cry(q.p,ta,1);
      if(f>0){q.p.rotation.z=-q.s*1.3*ease(f);q.p.position.y=0;q.z2.rotation.z=-q.s*0.9*ease(f);q.z2.position.x+=q.s*0.2*f}});
    // 구조대원 좀비: 2.3초부터 주인공에게 돌진
    {const k=clamp01((ta-E.lunge)/(TH-E.lunge));R.position.set(0.15*(1-k),0,-5+(5.75)*ease(k));R.rotation.y=0;
      zPose(R,ta,k<1?1.8:0.2);R.userData.arms.forEach(a=>a.rotation.x=-1.5);mouthOpen(R,0.6+0.4*Math.abs(Math.sin(ta*10)))}
    // INFP 줄
    line.forEach(q=>{const p=q.p;standPose(p);const u=p.userData;
      if(t<TZ+0.15){p.rotation.y=Math.PI;p.position.z=2+Math.abs(q.x)*0.25+Math.min(ta,2.5)*0.12;
        u.arms[1].rotation.x=-2.0;u.arms[0].rotation.x=-1.8;u.arms[0].rotation.z=0.35;u.hip.rotation.y=0;
        if(q.x===0&&t>=TH-0.15&&t<TS){const w=ease((t-TH+0.15)/0.3);u.arms[1].rotation.x=-2.0-1.05*w;u.arms[0].rotation.x=-1.8-1.2*w;u.arms[0].rotation.z=0.35-0.25*w}
        if(q.x===0&&t>=TS){const w=ease((Math.min(ta,TF)-TS)/0.25),sw=clamp01((Math.min(ta,TF)-TS-0.25)/(TF-TS-0.25));const a=-2.0-1.1*w+1.25*(sw*sw*(3-2*sw));
          u.arms[1].rotation.x=a;u.arms[0].rotation.x=a+0.1;u.arms[0].rotation.z=0.1;u.hip.rotation.y=0.35*w-0.6*sw}
        tremble(p,ta,t<TB?0.6:1.4)}
      else{const lt=t-TZ-0.15;p.rotation.y=lerpAng(Math.PI,0,ease(lt/0.25));if(lt>0.25){walkPose(p,lt*13,0.8);p.position.z=2.3+Math.abs(q.x)*0.25+(lt-0.25)*3.6}}
      const crying=t>=TB||(q.x!==0&&t>=TD-0.4);cry(p,ta,crying?1:0);
      const td=TD+q.i*0.13;q.prop.visible=t<td;q.g.visible=t>=td&&t<TZ+0.5;
      if(t>=td){const k=clamp01((t-td)/0.35);q.g.position.set(p.position.x+0.25,1.2*(1-k*k)+0.05,p.position.z-0.2);q.g.rotation.set(0,0,k*Math.PI/2)}
      if(t>=TD&&t<TZ){u.arms.forEach(a=>{a.rotation.x=-0.3;a.rotation.z=0});u.head.rotation.x=0.25;u.hip.rotation.y=0}
      popIn(q.b,t,0.35+q.i*0.06,TH-0.1)});
    title(t,TH-0.2);
    // 카메라
    let S2=sc,C=c;const fb=t>=T1&&t<TB;sepia(fb);if(frozen&&!fb)cvs.style.filter='contrast(1.08)';
    const shk=(frozen?0:1)*(t<TH?0.012:0.006);const jx=Math.sin(t*7)*shk,jy=Math.sin(t*5.3)*shk;
    if(t<1.35){const k=ease(t/1.35);c.position.set(-3.6+k*0.3+jx,1.6+jy,1.3);c.lookAt(-1.6,1.0,-0.8)}
    else if(t<TH){const k=ease((t-1.35)/(TH-1.35));c.position.set(jx,2.7-k*0.3+jy,6.6-k*1.2);c.lookAt(0,2.35,-3)}
    else if(t<TS+0.2){const k=ease((t-TH)/(TS+0.2-TH));c.position.set(0.75+jx,1.8+jy,0.05+k*0.15);c.lookAt(-0.05,1.8,2.3)}
    else if(t<TF){const k=ease((t-TS-0.2)/(TF-TS-0.2));c.position.set(2.9-k*0.6,0.75+k*0.2,1.6);c.lookAt(0,1.65,1.45)}
    else if(t<TF+0.9){const k=ease((t-TF)/0.9);c.position.set(1.3-k*0.15,1.95,1.05);c.lookAt(0,1.95,0.95)}
    else if(t<T1){const k=ease((t-TF-0.9)/0.5);c.position.set(0.15,1.45,-1.9+k*0.9);c.lookAt(0,1.25,0.75)}
    else if(fb){S2=FB;C=cf;const seg=t<E.f2?0:t<E.f3?1:2;const lt=t-[E.f1,E.f2,E.f3][seg];const X=seg*30;
      if(seg==0){cf.position.set(-1.7,1.6,-1.9+lt*0.15);cf.lookAt(0,1.2,-0.4)}
      else if(seg==1){cf.position.set(X+1.25,1.55,1.3-lt*0.2);cf.lookAt(X-0.1,1.3,-0.95);F.dr.rotation.y=-0.9+lt*0.9}
      else{cf.position.set(X+0.8,1.05,0.55-lt*0.15);cf.lookAt(X-0.05,0.75,-1.05)}
      fc.textContent=['Collapsed building · carrying a kid','Last civilian inside the shelter','Left outside, alone'][seg]}
    else if(t<TD){const k=ease((t-TB)/(TD-TB));c.position.set(1.1,1.85,0.0+k*0.2);c.lookAt(0,1.6,1.9)}
    else if(t<TZ){const k=ease((t-TD)/(TZ-TD));c.position.set(4.6+k*0.6,3.0,7.4+k*0.6);c.lookAt(0,1.1,0.6)}
    else{const k=ease((t-TZ)/1.2);c.position.set(0,2.0,10.5+k*1.2);c.lookAt(0,1.4,0)}
    sh(film,fb);sh(fc,fb);if(fb){film.style.transform='translateX(-50%)';fc.style.transform='translateX(-50%)'}
    vig.style.opacity=t<TF?(0.25+0.6*beatPulse(0,t)):(frozen&&!fb)?0.95:(t>=TZ?0.5:0);
    cut(fl,t,[1.35,TH,TS+0.2,TF,TF+0.9,T1,E.f2,E.f3,TB,TD,TZ].filter(x=>t>=x).pop()??-9);
    chipPop(ch1,t,E.chip);chipPop(ch2,t,E.chip+0.3);if(t<E.chip||t>=TZ){ch1.style.opacity=0;ch2.style.opacity=0}
    caption(0,t);renderer.render(S2,C);
  };
};

// ===== 1. 대피소: 문 부서지고 난입 → 다들 물리는데 나만 킁킁 지나침 → 혼자 남음 → 밤 이불 속 검색 =====
function shelter(sc,r){sc.add(new THREE.HemisphereLight(0xf4f0ff,0x7a7090,1.5));const d=new THREE.DirectionalLight(0xfff4e8,0.8);d.position.set(2,8,6);sc.add(d);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0xc99a6a));fl.rotation.x=-Math.PI/2;sc.add(fl);
  for(let i=-6;i<=6;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(0.03,30),basic(0xb08458));l.rotation.x=-Math.PI/2;l.position.set(i*1.2,0.005,0);sc.add(l)}
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(30,8),lamb(0xd8d0e8));bw.position.set(0,4,-6);sc.add(bw);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(30,8),lamb(0xcfc6e0));w.rotation.y=-s*Math.PI/2;w.position.set(s*7,4,0);sc.add(w)}
  signPlane(sc,'SHELTER','#3a5a9a','#ffffff',0,4.3,-5.95,3.2,0.8,0,110);
  const doors=[];for(const s of[-1,1]){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(1.0,2.4,0.1),lamb(0x7a8aa6));m.position.set(s*0.5,1.2,0);g.add(m);g.position.set(s*0.02,0,-5.9);sc.add(g);doors.push({g,s})}
  for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.08,1.9),lamb(pick(r,[0x7fa8d8,0x8fc8b8,0xb8a8e0])));m.position.set(-3.6+i*1.45,0.04,0.2+(i%2)*0.3);sc.add(m)}
  return {doors}}
S[1]=()=>{
  const E=EV(1);const r=rng(5202);sepia(false);
  const sc=new THREE.Scene();const SH=shelter(sc,r);
  const H=heroine();sitPose(H);H.position.set(0,-0.3,0.4);sc.add(H);
  const ppl=[[-1.35,-0.35],[1.45,-0.3],[-0.78,0.45],[0.78,0.45],[-1.7,-0.95],[1.7,-0.9]].map(([x,z],i)=>{const p=infp(r);sitPose(p);p.position.set(x,-0.3,z);p.rotation.y=Math.atan2(-x,2-z)*0.4;sc.add(p);
    const zz=zm(rng(300+i),{shirt:p.userData.hip.children[0].material.color.getHex()});sitPose(zz);zz.position.copy(p.position);zz.rotation.y=p.rotation.y;zz.visible=false;sc.add(zz);return {p,zz,x,z,tb:99}});
  // 좀비 경로 [시각,x,z] + 무는 시각·대상, 킁킁 구간
  const plan=[
    {k:[[0.15,-0.6,-5.4],[0.47,-1.35,-0.8]],tb:E.b1,v:0},
    {k:[[0.15,0.6,-5.4],[0.87,1.45,-0.75]],tb:E.b2,v:1},
    {k:[[0.2,0.35,-5.4],[E.s1,0.58,0.62],[E.c1-0.12,0.58,0.62],[E.c1,-0.78,0.92]],tb:E.c1,v:2,sn:[E.s1,E.c1-0.12]},
    {k:[[0.3,0.5,-5.4],[E.s2,0.35,0.98],[E.c2-0.1,0.35,0.98],[E.c2,0.78,0.92]],tb:E.c2,v:3,sn:[E.s2,E.c2-0.1]},
    {k:[[0.35,-1.0,-5.4],[E.s3,-0.45,-0.05],[E.c3-0.1,-0.45,-0.05],[E.c3,-1.7,-0.3]],tb:E.c3,v:4,sn:[E.s3,E.c3-0.1]},
  ];
  plan.forEach(q=>{ppl[q.v].tb=q.tb});
  const Z=plan.map((q,i)=>{const z=zm(rng(410+i));sc.add(z);return Object.assign({z},q)});
  function pth(k,t){if(t<=k[0][0])return[k[0][1],k[0][2],0];for(let i=1;i<k.length;i++){if(t<=k[i][0]){const f=(t-k[i-1][0])/(k[i][0]-k[i-1][0]);return[k[i-1][1]+(k[i][1]-k[i-1][1])*f,k[i-1][2]+(k[i][2]-k[i-1][2])*f,1]}}const l=k[k.length-1];return[l[1],l[2],0]}
  const c=cam(50);const fl=div('flash');const bf=div('flash');const vig=div('vig');
  const ch=div('chip2','Bitten: <b>47</b> · Not bitten: <b>1</b>');ch.style.top='300px';
  // 밤 이불 속
  const N=new THREE.Scene();N.add(new THREE.HemisphereLight(0x8a90d0,0x2a2440,0.9));bed(N,0,-0.95);const bl=blanket(N,0xd9c2ff);
  const room=new THREE.Mesh(new THREE.PlaneGeometry(10,6),lamb(0x3a3660));room.position.set(0,3,-2.3);N.add(room);
  const fl2=new THREE.Mesh(new THREE.PlaneGeometry(10,10),lamb(0x4a4060));fl2.rotation.x=-Math.PI/2;N.add(fl2);
  const H2=heroine();lie(H2,0.68,-0.4);N.add(H2);const pg=glowSprite('rgba(190,220,255,1)',1.4);pg.position.set(0,1.05,-0.6);N.add(pg);
  const cn=cam(45);
  const ph=div('phone','<div class="screen" style="background:#fff"><div class="sbar"><span>2:14</span><span>▮▮▮</span></div><div style="padding:30px 36px"><div class="sbox" style="border:5px solid #9b6bff;border-radius:44px;padding:18px 30px;font-size:44px;font-weight:800;color:#222;min-height:60px"></div><div class="res" style="margin-top:44px;line-height:1.5;color:#333;font-weight:800;font-size:42px"></div></div></div>');
  ph.style.top='260px';const sbox=ph.querySelector('.sbox'),res=ph.querySelector('.res');
  return t=>{
    const TA=E.alone,TN=E.night;bgEl.style.background='linear-gradient(#e8e0f6,#f6f0ff)';
    const shk=t<0.6?Math.max(0,1-(t-0.15)/0.4)*(t>=0.15?1:0):0;
    SH.doors.forEach(q=>{const k=t>=E.burst?clamp01((t-E.burst)/0.3):0;q.g.rotation.x=Math.PI/2*k*k;q.g.position.z=-5.9+k*0.2});
    // 주인공
    const u=H.userData;eyesK(H,t<TA?0.12:1);setFace(H,false);if(t>=at(1,'y1')-0.1)H.userData.head.rotation.z=0.25;else H.userData.head.rotation.z=0;u.head.rotation.y=t<TA?0.5:Math.sin(t*1.2)*0.25;u.arms.forEach(a=>a.rotation.x=-0.9);tremble(H,t,t<TA?1:0);
    if(t>=TA)u.head.rotation.y=(t<TA+0.8)?Math.sin((t-TA)*8)*0.4:0;
    // 좀비: 걸어와서 → (킁킁) → 덮쳐서 목덜미를 콱
    Z.forEach((q,i)=>{const z=q.z;const [x,zz,mv]=pth(q.k,t);z.position.set(x,0,zz);const v=ppl[q.v];
      const sniff=q.sn&&t>=q.sn[0]&&t<q.sn[1];const tgx=sniff?0:v.x,tgz=sniff?0.62:v.z;z.rotation.y=Math.atan2(tgx-x,tgz-zz);
      zPose(z,t,mv?1.5:0);const u=z.userData;
      if(sniff){u.head.rotation.x=0.6+Math.sin(t*28)*0.08;u.hip.rotation.x=0.45;u.arms.forEach(a=>{a.rotation.x=-0.35;a.rotation.z=0});mouthOpen(z,0.4)}
      else if(t>=q.tb-0.12){u.hip.rotation.x=0.45;u.head.rotation.x=0.7;u.arms.forEach(a=>{a.rotation.x=-1.0});mouthOpen(z,t<q.tb+0.1?1:0.6)}
      else{u.hip.rotation.x=0;mouthOpen(z,0.5)}
      z.visible=t<TA});
    ppl.forEach(q=>{const bit=t>=q.tb,turned=t>=q.tb+0.55;q.p.visible=!turned;q.zz.visible=turned&&t<TA;const u=q.p.userData;
      if(bit&&!turned){u.hip.rotation.x=-0.4;u.hip.rotation.z=Math.sin(t*38)*0.18;u.arms.forEach((a,k)=>{a.rotation.x=-2.6+Math.sin(t*30+k*2)*0.5;a.rotation.z=(k?1:-1)*0.4});mouthOpen0(q.p)}
      else{u.hip.rotation.x=0;tremble(q.p,t,1);u.arms.forEach(a=>{a.rotation.x=-0.9;a.rotation.z=0})}
      if(t>=TA){q.p.visible=false;q.zz.visible=false}cry(q.p,t,1);eyesK(q.p,bit?1.3:0.6);
      if(q.zz.visible){q.zz.userData.arms.forEach(a=>a.rotation.x=-1.4);mouthOpen(q.zz,0.6);q.zz.userData.hip.rotation.z=Math.sin(t*20)*0.05}});
    let S2=sc,C=c;
    if(t<E.s1-0.05){c.position.set(0.1+shk*0.2,2.9,6.4);c.lookAt(0,0.7,-1.0)}
    else if(t<E.c1+0.05){const k=ease((t-E.s1)/(E.c1-E.s1));c.position.set(-0.7,1.5,3.0-k*0.35);c.lookAt(0.2,1.0,0.5)}
    else if(t<TA){const k=ease((t-E.c1)/(TA-E.c1));c.position.set(0.9-k*0.3,2.1,3.7-k*0.3);c.lookAt(0,0.8,0.1)}
    else if(t<TN){const k=ease((t-TA)/(TN-TA));c.position.set(0,4.8-k*1.4,8.5-k*2.8);c.lookAt(0,0.6,-0.5)}
    else{S2=N;C=cn;const k=ease((t-TN)/0.8);cn.position.set(1.6,2.6-k*0.4,1.6);cn.lookAt(0,0.8,-0.6);bl(0.85);bgEl.style.background='linear-gradient(#1a1830,#2a2648)'}
    vig.style.opacity=t<TA?(0.25+0.5*beatPulse(1,t)):0;
    cut(fl,t,[E.s1,E.c1,TA,TN].filter(x=>t>=x).pop()??-9);{const bt=[E.b1,E.b2,E.c2,E.c3].filter(x=>t>=x).pop()??-9;bf.style.opacity=Math.max(0,0.55-(t-bt)*5)}
    chipPop(ch,t,E.chip);if(t<E.chip||t>=TN)ch.style.opacity=0;
    const showPh=t>=TN+0.45;sh(ph,showPh);if(showPh){ph.style.transform=`scale(${pop((t-TN-0.45)/0.3)})`;
      const q='why zombies won\'t bite me';const n=Math.floor(clamp01((t-E.type)/1.3)*q.length);sbox.textContent=q.slice(0,n)+((t*2|0)%2&&n<q.length?'|':'');
      const rr2=t>=E.type+1.6;res.innerHTML=rr2?'<b style="color:#4a6fb5">r/zombies</b> Why am I the only one not bitten?<br><span style="color:#888">↳ maybe you just taste bad?</span><br><br><b style="color:#4a6fb5">r/zombies</b> Are zombies picky eaters?':'';}
    if(t>=TN){const c2=ui.querySelector('.cap');}
    caption(1,t);renderer.render(S2,C);
  };
};

// ===== 2. 창고: 꽁꽁 묶인 좀비와 상담 → 물려다 실패 → 지침 '으어.' → 털어놓기 몽타주(의자째 콩콩 탈출, 질질 끌려옴) → 새벽 =====
S[2]=()=>{
  const E=EV(2);const r=rng(6303);sepia(false);
  const sc=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xb8b0e0,0x4a4058,1.7);sc.add(hemi);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0x6a6070));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(20,8),lamb(0x6a6488));bw.position.set(0,4,-2.6);sc.add(bw);
  const wnd=new THREE.Mesh(new THREE.PlaneGeometry(1.4,0.8),basic(0x1a1d3a));wnd.position.set(-1.6,2.7,-2.58);sc.add(wnd);
  const wf=new THREE.Mesh(new THREE.BoxGeometry(1.52,0.92,0.04),lamb(0xd0c8e0));wf.position.set(-1.6,2.7,-2.6);sc.add(wf);
  for(const x of[1.8,3.2]){for(let j=0;j<3;j++){const s=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.05,0.5),lamb(0x8a7a66));s.position.set(x,0.6+j*0.7,-2.3);sc.add(s);
    for(let k=0;k<2;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.32,0.36),lamb(pick(r,[0xc9a46b,0xb89060,0xd8b880])));b.position.set(x-0.3+k*0.55,0.8+j*0.7,-2.3);sc.add(b)}}}
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.1,12,10),basic(0xfff2c0));bulb.position.set(0,2.9,0);sc.add(bulb);
  const cord=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,1.2,6),basic(0x222));cord.position.set(0,3.55,0);sc.add(cord);
  const bg=glowSprite('rgba(255,230,170,1)',2.6);bg.position.copy(bulb.position);sc.add(bg);const L=new THREE.PointLight(0xffd9a0,10,10,1.3);L.position.set(0,2.8,0.2);sc.add(L);
  const dawnL=new THREE.DirectionalLight(0xffb070,0);dawnL.position.set(-3,4,-4);sc.add(dawnL);
  const T=tied(0,{z:iceZombie(812)});const TZ=T.userData.z;TZ.userData.ice.forEach(i=>i.visible=false);
  T.position.set(0.6,0,0);T.rotation.y=-Math.PI/2;sc.add(T);
  const H=heroine();H.position.set(-0.55,0,0);H.rotation.y=Math.PI/2;sc.add(H);
  const hu=H.userData;
  const topics=['Work stuff','Friend stuff','Crush stuff','Childhood stuff','Mom stuff','MBTI stuff'];const tb=topics.map((s,i)=>{const b=bubP(H,s,{y:2.0,size:0.0016});return b});
  const sp=textSprite('✦',90,'#fff6a8',0.004);sp.position.set(0.25,0.45,0.25);hu.head.add(sp);
  const c=cam(48);const fl2=div('flash');
  const ch=div('chip2','Rope: <b>40 ft</b> · Duct tape: <b>3 rolls</b>');ch.style.top='300px';
  const clk=chip('AM 2:00',200);clk.style.opacity=0;
  const m1=div('chip2','Talking: <b>6 hrs</b>');m1.style.top='250px';const m2=div('chip2','Zombie replies: Urgh <b>1,312</b>');m2.style.top='335px';const m3=div('chip2','Escape attempts: <b>48</b>');m3.style.top='420px';
  return t=>{
    const TS=E.snap,TT=E.tired,TY4=at(2,'y4'),TM=E.mont,TY5=at(2,'y5'),TD=E.dawn,HP=EV(2).hops;
    // 새벽 빛
    const dk=clamp01((t-TM)/(TD+0.5-TM));const dc=new THREE.Color(0x1a1d3a).lerp(new THREE.Color(0xffb680),dk);wnd.material.color.copy(dc);dawnL.intensity=dk*1.6;
    bgEl.style.background='#1a1830';
    // 의자 위치: 탈출 시도 몽타주
    let off=0,dragK=0,lastDrag=-9;HP.forEach((h,i)=>{if(t>=h){if(i%4==3){lastDrag=h;off=0}else off+=0.35}});
    let x=0.6+off;if(t>=lastDrag&&t<lastDrag+0.45){dragK=1;}
    let hopy=0;HP.forEach((h,i)=>{if(i%4!=3){const d=t-h;if(d>=0&&d<0.25)hopy=Math.sin(d/0.25*Math.PI)*0.18}});
    T.position.set(x,hopy,0);
    // 좀비 상태
    const zu=TZ.userData;zu.head.rotation.set(0,0,0);T.rotation.z=0;T.rotation.x=0;
    if(t<TS-0.2){T.rotation.z=Math.sin(t*23)*0.04;zu.head.rotation.y=Math.sin(t*9)*0.4;mouthOpen(TZ,0.5+0.5*Math.abs(Math.sin(t*12)))}
    else if(t<TS+0.5){const k=Math.sin(clamp01((t-TS+0.2)/0.6)*Math.PI);T.rotation.z=0.22*k;zu.head.rotation.x=-0.3*k;mouthOpen(TZ,Math.abs(Math.sin(t*28)))}
    else if(t<TT){T.rotation.z=Math.sin(t*15)*0.02;mouthOpen(TZ,0.4)}
    else{const k=ease((t-TT)/0.5);zu.head.rotation.x=0.45*k;zu.head.rotation.z=0.25*k;mouthOpen(TZ,0.2)}
    if(t>=TM&&t<TY5)zu.head.rotation.y=0.6;
    // 주인공: 바닥에 무릎 끌어안고
    standPose(H);hu.hip.position.y=0.28;hu.legs.forEach(l=>l.rotation.x=-1.25);hu.arms.forEach(a=>{a.rotation.x=-1.05;a.rotation.z=0});
    eyesBig(H,t>=TY4-0.25?ease((t-TY4+0.25)/0.25):0);sp.visible=t>=E.eyes&&t<E.eyes+0.8;
    cry(H,t,(t>=TY5-0.3)?1:0);setFace(H,t>=TY4);
    if(dragK){hu.hip.position.y=0.5;hu.arms[1].rotation.x=-1.4;hu.hip.rotation.x=-0.2}else hu.hip.rotation.x=0;
    H.position.x=dragK?-0.2:-0.55;
    tb.forEach((b,i)=>{const t0=TM+0.05+i*(TY5-TM-0.2)/topics.length;const on=t>=t0&&t<TY5;scaleBubble(b,on?pop((t-t0)/0.2):0);b.position.set(0,[2.05,2.2,2.45,2.6,2.85,3.0][i],[-0.1,0.55,0.05,0.7,-0.05,0.6][i])})
    // 카메라
    let C=c;
    if(t<TS-0.3){const k=ease(t/(TS-0.3));c.position.set(1.7-k*0.3,2.1,4.9-k*0.5);c.lookAt(0.05,0.85,0)}
    else if(t<TT){c.position.set(-1.6,1.35,1.2);c.lookAt(0.6,1.15,0)}
    else if(t<TM){const k=ease((t-TT)/(TM-TT));c.position.set(2.3-k*0.2,1.65,1.7);c.lookAt(-0.45,0.8,0)}
    else if(t<TY5){c.position.set(0.45,2.3,5.6);c.lookAt(0.45,1.85,0)}
    else{const k=ease((t-TY5)/3);c.position.set(0.25,1.55,4.4-k*0.7);c.lookAt(0.02,0.9,0)}
    cut(fl2,t,[TS-0.3,TT,TM,TY5].filter(x=>t>=x).pop()??-9);
    chipPop(ch,t,E.chip);if(t<E.chip||t>=TS-0.3)ch.style.opacity=0;
    const mon=t>=TM&&t<TY5+2.5;[m1,m2,m3].forEach((m,i)=>{chipPop(m,t,E.chip2+i*0.25);if(!mon||t<E.chip2+i*0.25)m.style.opacity=0});
    clk.style.opacity=(t>=TM&&t<TD+2)?1:0;clk.style.top='190px';const hr=2+Math.floor(clamp01((t-TM)/(TD-TM))*4);clk.textContent=`AM ${hr}:00`;
    if(mon){clk.style.opacity=0}
    if(t>=TY5+2.5)clk.style.opacity=0;
    caption(2,t);renderer.render(sc,C);
  };
};

// ===== 3. 전국: 거실마다 묶인 좀비와 상담(리본·이름표·이어폰) → 아파트 창문 풀백 → '좀비 상담소 · 대기 3,000명' =====
function pairTex(){return canvasTex(160,200,(x,w,h)=>{x.fillStyle='#ffe9b0';x.fillRect(0,0,w,h);x.fillStyle='#f6d090';x.fillRect(0,h*0.72,w,h);
  // 사람
  x.fillStyle='#c9b3f2';x.fillRect(26,96,34,52);x.fillStyle='#f3cfae';x.beginPath();x.arc(43,80,18,0,7);x.fill();
  // 묶인 좀비
  x.fillStyle='#8a6a4e';x.fillRect(96,120,44,40);x.fillStyle='#8899aa';x.fillRect(100,92,36,52);x.fillStyle='#a6c494';x.beginPath();x.arc(118,76,18,0,7);x.fill();
  x.strokeStyle='#c9a46b';x.lineWidth=5;for(let i=0;i<4;i++){x.beginPath();x.moveTo(94,98+i*12);x.lineTo(142,98+i*12);x.stroke()}
  x.fillStyle='#ff8fc0';x.beginPath();x.moveTo(124,60);x.lineTo(138,54);x.lineTo(138,68);x.fill();
  x.fillStyle='#fff';x.font=`900 26px ${FONT}`;x.fillText('…',40,40);x.fillText('urgh',94,40)})}
S[3]=()=>{
  const E=EV(3);const r=rng(7404);sepia(false);
  const sc=new THREE.Scene();warmLights(sc);const RM=room(sc,{floor:0xc9a888,wall:0xf3e2ef,wall2:0xe9d2e2});
  const sofa=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.45,0.8),lamb(0xa890d0));sofa.position.set(-1.4,0.22,-0.6);sc.add(sofa);
  const sb=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.6,0.2),lamb(0x9880c0));sb.position.set(-1.4,0.6,-0.95);sc.add(sb);
  const lampG=glowSprite('rgba(255,220,180,1)',1.8);lampG.position.set(-2.6,1.6,-1.6);sc.add(lampG);
  const P3=infp(rng(9393),{shirt:0xb8d4f2});sitPose(P3);P3.position.set(-1.2,-0.08,-0.5);P3.rotation.y=0.9;sc.add(P3);
  const T=tied(0,{z:zm(rng(931),{shirt:0x9a8a78})});const z=T.userData.z;ribbon(z);nameTag(z,'Mochi');earphone(z);T.position.set(0.7,0,0.3);T.rotation.y=-0.85;sc.add(T);
  // 아파트 외벽
  const A=new THREE.Scene();A.add(new THREE.HemisphereLight(0xc8c0ff,0x30283a,1.3));
  const fac=new THREE.Mesh(new THREE.BoxGeometry(14,22,1),lamb(0x6a6390));fac.position.set(0,11,-1);A.add(fac);
  const pt=pairTex();for(let i=0;i<6;i++)for(let j=0;j<9;j++){const w=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.75),new THREE.MeshBasicMaterial({map:pt}));w.position.set(-5.5+i*2.2,1.6+j*2.4,-0.48);A.add(w)}
  // 상담소 앞 줄
  const Q=new THREE.Scene();Q.add(new THREE.HemisphereLight(0xfff4f8,0x8a8a7a,1.6));const qd=new THREE.DirectionalLight(0xffffff,1.0);qd.position.set(4,8,6);Q.add(qd);
  ground(Q,0xbfb8c8,200);const bld=new THREE.Mesh(new THREE.BoxGeometry(8,5,4),lamb(0xe8e0f0));bld.position.set(0,2.5,-3);Q.add(bld);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(5.4,1.1),new THREE.MeshBasicMaterial({map:signTex('ZOMBIE THERAPY','#9b6bff','#ffffff',900,180,80)}));sg.position.set(0,4.1,-0.98);Q.add(sg);
  const sg2=new THREE.Mesh(new THREE.PlaneGeometry(1.9,0.6),new THREE.MeshBasicMaterial({map:signTex('3,000 WAITING','#ff5a7a','#ffffff',600,160,58)}));sg2.position.set(2.0,1.9,-0.97);Q.add(sg2);
  const dr=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.4),basic(0x3a3050));dr.position.set(-0.6,1.2,-0.98);Q.add(dr);
  const TQ=tied(0,{z:zm(rng(945),{shirt:0x7f9483})});darkCircles(TQ.userData.z);ribbon(TQ.userData.z,0xffd36b);TQ.position.set(0.7,0,-0.4);Q.add(TQ);
  const line=[];for(let i=0;i<40;i++){const p=infp(r);p.position.set(-1.8-i*0.15+Math.sin(i)*0.1,0,0.2+i*0.95);p.rotation.y=Math.PI+0.15;Q.add(p);line.push(p)}
  const c=cam(48),ca=cam(48),cq=cam(50);const fl=div('flash');
  const ch=div('chip2','Venting per zombie: <b>14 hrs/day</b>');ch.style.top='300px';
  return t=>{
    const TZ3=at(3,'z3'),TB=endOf(3,'z3',0.1),TQ0=E.queue;bgEl.style.background=t<TB?'#2a2440':t<TQ0?'linear-gradient(#20183a,#3a2e60)':'linear-gradient(#ffd6e8,#fff2f8)';
    const zu=z.userData;zu.head.rotation.x=t>=TZ3?0.1:0;zu.head.rotation.z=0.2+Math.sin(t*2)*0.05;mouthOpen(z,t>=TZ3&&t<TZ3+0.6?0.6:0.2);
    P3.userData.head.rotation.x=0.1;cry(P3,t,0.6);P3.userData.arms.forEach(a=>a.rotation.x=-0.7);
    line.forEach((p,i)=>{standPose(p);p.userData.hip.position.y=0.8+Math.sin(t*2+i)*0.01});
    T.rotation.z=Math.sin(t*12)*0.012;TQ.rotation.z=Math.sin(t*40)*0.03;
    let S2=sc,C=c;
    if(t<TB){const k=ease(t/TB);c.position.set(-0.25,2.1,5.4-k*0.6);c.lookAt(-0.25,0.95,-0.1)}
    else if(t<TQ0){S2=A;C=ca;const k=ease((t-TB)/(TQ0-TB));ca.position.set(-3.3*(1-k),2.0+k*6,0.8+k*20);ca.lookAt(-3.3*(1-k),2.0+k*7,-1)}
    else{S2=Q;C=cq;const k=ease((t-TQ0)/3);cq.position.set(6.2-k*0.6,3.8,13-k*1.5);cq.lookAt(0,2.0,0.5)}
    cut(fl,t,[TB,TQ0].filter(x=>t>=x).pop()??-9);
    chipPop(ch,t,E.chip);if(t<E.chip)ch.style.opacity=0;
    caption(3,t);renderer.render(S2,C);
  };
};

// ===== 4. 1년 후 벚꽃 공원: 치료제 확성기 차 지나감, 아무도 안 봄 → 벤치의 주인공과 사원증 좀비, 아이스크림 → 와이드 풀백 → 엔딩 =====
S[4]=()=>{
  const E=EV(4);const r=rng(8505);sepia(false);
  const sc=new THREE.Scene();sc.fog=new THREE.Fog(0xf6e6f0,26,80);const P=park(sc,r);
  // 확성기 차
  const truck=new THREE.Group();const tb=new THREE.Mesh(new THREE.BoxGeometry(3.6,1.6,1.7),lamb(0xf2f2f6));tb.position.y=1.1;truck.add(tb);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.2,1.7),lamb(0x3a7ad8));cab.position.set(2.3,0.9,0);truck.add(cab);
  const tx=new THREE.Mesh(new THREE.PlaneGeometry(3.4,0.7),new THREE.MeshBasicMaterial({map:signTex('FREE CURE · GET VACCINATED','#e2332d','#ffffff',900,180,56)}));tx.position.set(0,1.2,0.86);truck.add(tx);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.2,12),lamb(0x222));w.rotation.x=Math.PI/2;w.position.set(s*1.1,0.3,0.86);truck.add(w)}
  const horn=new THREE.Mesh(new THREE.ConeGeometry(0.25,0.5,10,1,true),lamb(0xdddddd));horn.rotation.z=Math.PI/2;horn.position.set(0.8,2.15,0);truck.add(horn);
  truck.position.set(-20,0,-14);sc.add(truck);
  // 벤치 커플들
  const pairs=[];[[3.2,6],[-3.2,-3],[3.2,-3],[-3.2,-12],[3.2,-12],[-3.2,-21]].forEach(([x,z],i)=>{const p=infp(r);sitPose(p);const zz=zm(rng(600+i));sitPose(zz);ribbon(zz,pick(r,[0xff8fc0,0xffd36b,0x9fd8ff]));
    const s=x>0?1:-1;p.rotation.y=-s*Math.PI/2;zz.rotation.y=-s*Math.PI/2;p.position.set(x+s*0.1,-0.3+0.02,z+0.45*s);zz.position.set(x+s*0.1,-0.3+0.02,z-0.45*s);
    for(let k=0;k<2;k++){const rr2=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.03,6,18),lamb(0xffb3d0));rr2.rotation.x=Math.PI/2;rr2.position.y=0.15+k*0.15;zz.userData.hip.add(rr2)}
    zz.userData.arms.forEach(a=>a.rotation.x=-0.3);sc.add(p);sc.add(zz);pairs.push({p,zz})});
  // 주인공 벤치 (가운데)
  const B=benchMesh();B.position.set(0,0,0);sc.add(B);
  const hero=infp(rng(9090),{shirt:0xc9b3f2,pants:0x5a5470});sitPose(hero);hero.position.set(-0.45,-0.28,0.05);sc.add(hero);
  const zI=rescueZombie();sitPose(zI);zI.position.set(0.45,-0.28,0.05);sc.add(zI);ribbon(zI);
  for(let k=0;k<3;k++){const rr2=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.03,6,18),lamb(k==1?0xff8fc0:0xffb3d0));rr2.rotation.x=Math.PI/2;rr2.position.y=0.12+k*0.14;zI.userData.hip.add(rr2)}
  const leash=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,1,6),basic(0xff8fc0));sc.add(leash);
  const leg=hero.userData.legs[0];const scr=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.09,0.01),basic(0xd86a6a));scr.position.set(0,-0.55,0.125);leg.add(scr);
  const band=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.13,0.02),basic(0xffd9b0));band.position.set(0,-0.55,0.135);leg.add(band);
  const c=cam(50);const card=div('yr out','1 YEAR LATER');const fl=div('flash');
  const ch=div('chip2','Cure sign-ups: <b>0</b>');ch.style.top='300px';
  const e1=div('endt1 out','Which type is next?');const e2=div('endt2 out','Tell us in the comments');
  const _a=new THREE.Vector3(),_b=new THREE.Vector3();
  return t=>{
    const TK=at(4,'k1'),TBN=E.bench,TO=E.offer,TN=at(4,'n6'),TW=TN+1.4;
    bgEl.style.background='linear-gradient(#ffd6e8,#ffeef5 50%,#fff8fb)';P.upd(t);
    card.style.opacity=t<0.55?1:0;
    truck.position.x=-14+(t-0.3)*6.5;
    pairs.forEach((q,i)=>{q.p.userData.head.rotation.y=0;q.zz.userData.head.rotation.z=0.25;q.p.userData.head.rotation.x=0.15;setFace(q.p,true)});
    // 주인공 & 좀비
    const hu=hero.userData,zu=zI.userData;hu.head.rotation.y=-0.35;hu.arms[0].rotation.x=-0.5;hu.arms[1].rotation.x=-0.7;hu.arms[1].rotation.z=0.3;
    zu.head.rotation.z=0.2;zu.head.rotation.y=0.4;mouthOpen(zI,0.15);zu.arms[0].rotation.x=-0.4;
    const ko=Math.sin(clamp01((t-TO)/1.4)*Math.PI);zu.arms[1].rotation.x=-0.4-0.6*ko;zu.arms[1].rotation.z=0.5*ko;zI.rotation.y=-0.6*ko;zu.head.rotation.x=0.35*ko;band.visible=t>=E.stick;scr.visible=t<E.stick;band.scale.setScalar(t>=E.stick?pop((t-E.stick)/0.2):0);if(t>=at(4,'h5')+1.3){const dk=ease((t-at(4,'h5')-1.3)/0.4);zu.head.rotation.x=0.6*dk;zu.head.rotation.z=0.2+0.2*dk;zu.head.rotation.y=0.4*(1-dk)}hu.head.rotation.x=t<at(4,'h5')?0.45:0.1;
    cry(hero,t,t>=at(4,'h5')-0.2?1:0);setFace(hero,t>=TN);
    // 리드줄: 좀비 허리 → 주인공 손
    zu.hip.getWorldPosition(_a);_a.y+=0.15;hu.arms[1].children[1].getWorldPosition(_b);hero.updateMatrixWorld(true);zI.updateMatrixWorld(true);
    zu.hip.getWorldPosition(_a);_a.y+=0.2;hu.arms[1].children[1].getWorldPosition(_b);
    leash.position.copy(_a).add(_b).multiplyScalar(0.5);leash.scale.y=_a.distanceTo(_b);leash.lookAt(_b);leash.rotateX(Math.PI/2);
    if(t<TBN){const k=ease(t/TBN);c.position.set(0,2.6,11-k*1.5);c.lookAt(0,1.6,-6)}
    else if(t<TW){const k=ease((t-TBN)/(TW-TBN));c.position.set(0.05,2.25,2.8-k*0.3);c.lookAt(0,0.72,0.25)}
    else{const k=ease((t-TW)/3.2);c.position.set(0,1.5+k*9,2.5+k*15);c.lookAt(0,0.8-k*0.5,-4*k)}
    cut(fl,t,[0.55,TBN,TW].filter(x=>t>=x).pop()??-9);
    chipPop(ch,t,E.chip);if(t<E.chip||t>=E.end)ch.style.opacity=0;
    const eo=t>=E.end;popEl(e1,t,E.end);popEl(e2,t,E.end+0.2);if(!eo){e1.style.opacity=0;e2.style.opacity=0}
    if(!eo)caption(4,t);else hideCap();
    renderer.render(sc,c);
  };
};


// ===== 커버(썸네일) =====
S[5]=()=>{
  const r=rng(4101);sepia(false);const sc=new THREE.Scene();const P=park(sc,r,{bench:false});P.upd(2);const CH=chaos(sc,rng(4242));CH.upd(3.5);const red=div('redp');red.style.opacity=0.45;
  const hero=infp(rng(9090),{shirt:0xc9b3f2,pants:0x5a5470});hold(hero,panMesh());hero.position.set(-0.62,0,0.3);hero.rotation.y=Math.PI/2-0.45;sc.add(hero);
  const u=hero.userData;u.arms[1].rotation.x=-2.4;u.arms[0].rotation.x=-2.35;u.arms[0].rotation.z=0.15;
  const zI=rescueZombie();zI.position.set(0.55,0,0.1);zI.rotation.y=-Math.PI/2+0.55;sc.add(zI);zPose(zI,1,0);mouthOpen(zI,0.3);
  for(let i=0;i<14;i++){const z=zm(r);z.position.set((r()-0.5)*7,0,-3-r()*9);z.rotation.y=(r()-0.5)*0.4;sc.add(z);zPose(z,i,0)}
  const c=cam(50);
  ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#e0b3ff;color:#3d1f5c">INFP × ZOMBIES</div><div class="title1 out">If everyone</div><div class="title2 out" style="color:${C_T}">was INFP</div><div class="title3 out">and zombies attacked?</div>`);
  const q=div('chip2','…wait. <b>That vest…?</b>');q.style.top='800px';
  zI.rotation.y=-Math.PI/2+0.9;
  return t=>{bgEl.style.background=SKY_CHAOS;cry(hero,1.2,0);
    c.position.set(0.2,1.7,5.2);c.lookAt(0,1.95,0.1);q.style.transform='translateX(-50%)';renderer.render(sc,c)}};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);sepia(false);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
