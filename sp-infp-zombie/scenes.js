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
function titleEls(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#e0b3ff;color:#3d1f5c">INFP × 좀비편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">INFP인데</div><div class="title3 out">좀비 사태가 터진다면?</div>`);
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
  const back=new THREE.Mesh(new THREE.SphereGeometry(0.27,40,30),m);back.scale.set(1.02,1.35,0.8);back.position.set(0,0.12,-0.08);h.add(back);
  h.children[1].material=m;return p}
function heroine(){const p=infp(rng(5151),{shirt:0xd9c2ff,pants:0x5a5470});longHair(p);return p}
function eyesK(p,k){eyesOf(p).forEach(e=>e.scale.y=k)}
function eyesBig(p,k){eyesOf(p).forEach(e=>e.scale.set(1+0.5*k,1+0.6*k,1))}
function tremble(p,t,k=1){p.userData.hip.rotation.z=Math.sin(t*41+(p.userData.ph||0))*0.03*k}
function batMesh(){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.025,0.8,10),lamb(0xd8a868));m.position.y=-0.38;g.add(m);
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.055,10,8),lamb(0xd8a868));cap.position.y=-0.78;g.add(cap);return g}
function panMesh(){const g=new THREE.Group();const h=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.32,0.04),lamb(0x3a3030));h.position.y=-0.16;g.add(h);
  const d=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.17,0.05,16),lamb(0x55555f));d.rotation.x=Math.PI/2;d.position.y=-0.48;g.add(d);return g}
function hold(p,mesh){const a=p.userData.arms[1];mesh.position.y=-0.6;a.add(mesh);p.userData.prop=mesh;return mesh}
// 좀비 + 아이스크림 두 개 + 사원증
function iceCone(col){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.18,10),lamb(0xe0b070));c.rotation.x=-Math.PI/2;g.add(c);
  const s=new THREE.Mesh(new THREE.SphereGeometry(0.075,16,12),smooth(col));s.position.z=0.1;g.add(s);
  const dr=new THREE.Mesh(new THREE.SphereGeometry(0.025,10,8),smooth(col));dr.scale.y=1.6;g.add(dr);g.userData.dr=dr;return g}
function badge(p){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.17,0.012),new THREE.MeshBasicMaterial({map:canvasTex(130,170,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#4a6fb5';x.fillRect(0,0,w,40);x.fillStyle='#c9d3e0';x.fillRect(35,52,60,60);x.fillStyle='#333';x.font=`900 22px ${FONT}`;x.textAlign='center';x.fillText('사원증',w/2,145)})}));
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
function flashSet(sc,r){// 지어낸 사연 3컷 (x=0 사무실 / x=30 편의점 / x=60 현관)
  sc.add(new THREE.HemisphereLight(0xfff2e0,0x806a5a,1.6));const d=new THREE.DirectionalLight(0xfff0e0,0.9);d.position.set(3,8,6);sc.add(d);
  const man=()=>{const p=addFace(makePerson(rng(777),{shirt:0x8899aa,pants:0x4a4f5a}));setFace(p,false);badge(p);eyesK(p,0.55);return p};
  // 사무실 새벽
  const f1=new THREE.Mesh(new THREE.PlaneGeometry(12,12),lamb(0x6a6478));f1.rotation.x=-Math.PI/2;sc.add(f1);
  const w1=new THREE.Mesh(new THREE.PlaneGeometry(12,6),lamb(0x3e3a55));w1.position.set(0,3,-2.5);sc.add(w1);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.4),basic(0x1a1d3a));win.position.set(0,2.2,-2.48);sc.add(win);
  const mo=new THREE.Mesh(new THREE.PlaneGeometry(1.0,0.36),basic(0xfff3c0));mo.position.set(0.7,2.4,-2.47);sc.add(mo);
  const dk=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.08,0.8),lamb(0x8a7a66));dk.position.set(0,0.78,-0.9);sc.add(dk);
  const mon=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.5,0.05),lamb(0x222));mon.position.set(0,1.15,-1.15);sc.add(mon);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.72,0.42),basic(0xbfe0ff));scr.position.set(0,1.15,-1.12);sc.add(scr);
  const g1=glowSprite('rgba(190,220,255,1)',1.8);g1.position.set(0,1.15,-1.0);sc.add(g1);
  const m1=man();sitPose(m1);m1.position.set(0,-0.3,-0.2);m1.rotation.y=Math.PI;m1.userData.arms.forEach(a=>a.rotation.x=-1.25);sc.add(m1);
  // 편의점
  const f2=new THREE.Mesh(new THREE.PlaneGeometry(12,12),lamb(0xe8e8ee));f2.rotation.x=-Math.PI/2;f2.position.x=30;sc.add(f2);
  const w2=new THREE.Mesh(new THREE.PlaneGeometry(12,6),lamb(0xf2f2f6));w2.position.set(30,3,-2.5);sc.add(w2);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.2,0.7),lamb(0xdde3ea));fr.position.set(30,1.1,-2.1);sc.add(fr);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.8),basic(0xd8f0ff));gl.position.set(30,1.2,-1.74);sc.add(gl);
  for(let i=0;i<12;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.14,0.05),lamb(pick(r,[0xff9fc0,0x9fe0c0,0xffd88a,0xa8c8ff])));b.position.set(29.1+(i%6)*0.36,0.7+Math.floor(i/6)*0.5,-1.72);sc.add(b)}
  signPlane(sc,'아이스크림','#ff8fb3','#ffffff',30,2.5,-1.73,1.6,0.36,0,96);
  const m2=man();m2.position.set(30,0,-0.6);m2.rotation.y=0.25;sc.add(m2);const u2=m2.userData;u2.arms.forEach(a=>a.rotation.x=-1.3);
  [0xffb3cf,0xb3f0d4].forEach((c,i)=>{const ic=iceCone(c);ic.position.y=-0.66;u2.arms[i].add(ic)});setFace(m2,true);eyesK(m2,0.8);
  // 현관
  const f3=new THREE.Mesh(new THREE.PlaneGeometry(12,12),lamb(0xc9a888));f3.rotation.x=-Math.PI/2;f3.position.x=60;sc.add(f3);
  const w3=new THREE.Mesh(new THREE.PlaneGeometry(12,6),lamb(0xf0dcc8));w3.position.set(60,3,-2.5);sc.add(w3);
  const dr=new THREE.Mesh(new THREE.BoxGeometry(1.2,2.3,0.08),lamb(0x8a6a4e));dr.position.set(60,1.15,-2.44);sc.add(dr);
  const kid=addFace(makePerson(rng(31),{shirt:0xffd36b,pants:0x6a8acb}));setFace(kid,true);kid.scale.setScalar(0.58);kid.position.set(60,0,-1.2);sc.add(kid);
  armUp(kid,0,1);armUp(kid,1,1);kid.userData.arms[0].rotation.z=-0.6;kid.userData.arms[1].rotation.z=0.6;
  const shoes=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.08,0.2),lamb(0xffffff));shoes.position.set(59.5,0.04,-1.6);sc.add(shoes);
  const hearts=[];for(let i=0;i<4;i++){const h=textSprite('♥',80,'#ff8fb3',0.0016);h.position.set(59.6+i*0.28,1.3,-1.0);sc.add(h);hearts.push(h)}
  return {kid,hearts}}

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
  const balloons=[];for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,14,10),smooth(pick(r,[0xff6b8a,0xffd36b,0x6bc8ff,0xb88aff])));b.scale.y=1.2;sc.add(b);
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
    const prop=hold(p,i%2?panMesh():batMesh());const b=bubP(p,'INFP',{size:0.0034});const g=(i%2?panMesh():batMesh());sc.add(g);g.visible=false;
    line.push({p,b,prop,g,x,i})});
  const hero=line[3].p;
  const Z=[];const zI=iceZombie();zI.position.set(0,0,-16);sc.add(zI);Z.push({z:zI,x:0,z0:-16,stop:0.75,sp:4.6});
  for(let i=0;i<22;i++){const z=zm(r);const x=(r()-0.5)*7.5;const z0=-15-r()*12;sc.add(z);Z.push({z,x,z0,stop:-0.6-r()*7,sp:4.4+r()*1.2})}
  const FB=new THREE.Scene();FB.background=null;const F=flashSet(FB,r);
  const c=cam(50),cf=cam(45);
  const title=titleEls();const fl=div('flash');const vig=div('vig');
  const al=div('alertb','<div class="h"><i>긴급재난문자</i> 지금</div><div class="m">좀비를 보면 망설이지 말고<br>머리를 공격하십시오</div>');
  const film=div('chip2','INFP가 지어낸 <b>이 좀비의 이야기</b>');film.style.top='240px';film.style.background='#5a4630';
  const fc=div('chip2','');fc.style.top='330px';fc.style.background='rgba(60,45,30,.85)';
  const ch1=div('chip2','공격 <b>0회</b>');ch1.style.top='300px';const ch2=div('chip2','지어낸 좀비 사연 <b>1,204편</b>');ch2.style.top='400px';
  return t=>{
    const TH=at(0,'h1'),TC=E.close,TF=E.f1,TB=E.back,TD=E.drop,TZ=E.charge,TR=E.flee;
    bgEl.style.background=SKY_CHAOS;P.upd(t);CH.upd(t);
    red.style.opacity=(t<TF||t>=TB)?(0.25+0.35*Math.max(0,Math.sin(t*9))):0;
    // 좀비
    Z.forEach((q,i)=>{const z=q.z;let zz=Math.min(q.stop,q.z0+q.sp*t);const moving=zz<q.stop-0.01;
      if(t>=TZ){zz=q.stop+(t-TZ)*3.2;}
      z.position.set(q.x+Math.sin(t*2+i)*0.08*(moving?1:0.3),0,zz);z.rotation.y=0;zPose(z,t,moving||t>=TZ?1.6:0);
      if(t>=TZ){mouthOpen(z,0.8);z.userData.arms.forEach(a=>a.rotation.x=-1.7)}else mouthOpen(z,i==0?0.15:0.4)});
    drip(zI,t);
    // 사람
    line.forEach(q=>{const p=q.p;standPose(p);const u=p.userData;
      if(t<TZ+0.15){p.rotation.y=Math.PI;p.position.z=2+Math.abs(q.x)*0.25;
        u.arms[1].rotation.x=-2.0;u.arms[0].rotation.x=-1.8;u.arms[0].rotation.z=0.35;
        if(q.x===0&&t>=E.raise){const k=ease((t-E.raise)/0.3);u.arms[1].rotation.x=-2.0-0.95*k;u.arms[0].rotation.x=-1.8-1.1*k;u.arms[0].rotation.z=0.35-0.2*k}
        tremble(p,t,t<TB?0.6:1.4)}
      else{const lt=t-TZ-0.15;p.rotation.y=lerpAng(Math.PI,0,ease(lt/0.25));if(lt>0.25){walkPose(p,lt*13,0.8);p.position.z=2+Math.abs(q.x)*0.25+(lt-0.25)*3.6}}
      const crying=t>=TB||(q.x!==0&&t>=TD-0.4);cry(p,t,crying?1:0);
      // 방망이 떨어뜨리기
      const td=TD+q.i*0.13;q.prop.visible=t<td;q.g.visible=t>=td&&t<TZ+0.5;
      if(t>=td){const k=clamp01((t-td)/0.35);const k2=k*k;q.g.position.set(p.position.x+0.25,1.2*(1-k2)+0.05,p.position.z-0.2);q.g.rotation.set(0,0,k*Math.PI/2)}
      if(t>=TD&&t<TZ){u.arms.forEach(a=>{a.rotation.x=-0.3;a.rotation.z=0});u.head.rotation.x=0.25}
      popIn(q.b,t,0.35+q.i*0.06,TH-0.1)});
    title(t,TH-0.2);
    al.style.top='980px';al.style.display=(t>=E.alert&&t<TH)?'':'none';popEl(al,t,E.alert);al.style.transform=`scale(${pop((t-E.alert)/0.3)})`;
    // 카메라
    let S2=sc,C=c;const fb=t>=TF&&t<TB;sepia(fb);
    if(t<TH){const k=ease(t/TH);const sk=0.05*k;c.position.set(Math.sin(t*37)*sk,5.2-k*0.6+Math.sin(t*29)*sk,12.5-k*2.0);c.lookAt(0,0.2,-12)}
    else if(t<TC){const k=ease((t-TH)/(TC-TH));c.position.set(1.5-k*0.2,2.05,-1.3+k*0.3);c.lookAt(0,1.55,2.0)}
    else if(t<TF){const k=ease((t-TC)/(TF-TC));c.position.set(0.95-k*0.15,1.22,2.35-k*0.25);c.lookAt(-0.05,1.32,0.95)}
    else if(fb){S2=FB;C=cf;const seg=t<E.f2?0:t<E.f3?1:2;const lt=t-[E.f1,E.f2,E.f3][seg];const X=seg*30;
      if(seg==0){cf.position.set(1.9-lt*0.3,1.6,-1.45);cf.lookAt(0,1.25,-0.45)}
      else if(seg==1){cf.position.set(X+0.2,1.6,2.0-lt*0.3);cf.lookAt(X,1.35,-0.6)}
      else{cf.position.set(X+0.6,1.4,1.6-lt*0.2);cf.lookAt(X-0.2,0.8,-1.2);F.hearts.forEach((h,i)=>{h.position.y=1.2+((lt*1.2+i*0.25)%1)*0.8})}
      fc.textContent=['새벽 2시 · 야근 끝','편의점 · 아이스크림 두 개','집 · 기다리는 아이'][seg]}
    else if(t<TD){const k=ease((t-TB)/(TD-TB));c.position.set(0.5,1.95,0.35+k*0.3);c.lookAt(0,1.55,2.1)}
    else if(t<TZ){const k=ease((t-TD)/(TZ-TD));c.position.set(4.6+k*0.6,3.0,7.4+k*0.6);c.lookAt(0,1.1,0.6)}
    else{const k=ease((t-TZ)/1.2);c.position.set(0,2.0,10.5+k*1.2);c.lookAt(0,1.4,0)}
    sh(film,fb);sh(fc,fb);if(fb){film.style.transform='translateX(-50%)';fc.style.transform='translateX(-50%)'}
    vig.style.opacity=t<TC?(0.2+0.6*beatPulse(0,t)):(t>=TZ?0.5:0);
    cut(fl,t,[TH,TC,TF,E.f2,E.f3,TB,TD,TZ].filter(x=>t>=x).pop()??-9);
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
  signPlane(sc,'임시 대피소','#3a5a9a','#ffffff',0,4.3,-5.95,3.2,0.8,0,110);
  const doors=[];for(const s of[-1,1]){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(1.0,2.4,0.1),lamb(0x7a8aa6));m.position.set(s*0.5,1.2,0);g.add(m);g.position.set(s*0.02,0,-5.9);sc.add(g);doors.push({g,s})}
  for(let i=0;i<6;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.08,1.9),lamb(pick(r,[0x7fa8d8,0x8fc8b8,0xb8a8e0])));m.position.set(-3.6+i*1.45,0.04,0.2+(i%2)*0.3);sc.add(m)}
  return {doors}}
S[1]=()=>{
  const E=EV(1);const r=rng(5202);sepia(false);
  const sc=new THREE.Scene();const SH=shelter(sc,r);
  const H=heroine();sitPose(H);H.position.set(0,-0.3,0.4);sc.add(H);
  const ppl=[[-2.2,0.1],[2.2,0.2],[-1.1,-0.6],[1.1,-0.5],[-3.2,0.8],[3.2,0.7]].map(([x,z],i)=>{const p=infp(r);sitPose(p);p.position.set(x,-0.3,z);p.rotation.y=Math.atan2(-x,2-z)*0.4;sc.add(p);
    const zz=zm(rng(300+i),{shirt:p.userData.hip.children[0].material.color.getHex()});sitPose(zz);zz.position.copy(p.position);zz.rotation.y=p.rotation.y;zz.visible=false;sc.add(zz);return {p,zz,x,z}});
  // 좀비 5: A→ppl0(b1), B→ppl1(b2), C,D,E → 주인공 킁킁 후 ppl2,3,4
  const plan=[[0,E.b1,null],[1,E.b2,null],[2,E.s1+0.35,E.s1],[3,E.s2+0.35,E.s2],[4,E.s3+0.35,E.s3]];
  const Z=plan.map(([pi,tb,ts],i)=>{const z=zm(rng(410+i));z.position.set((i-2)*0.6,0,-5.6);sc.add(z);return {z,pi,tb,ts}});
  const c=cam(50);const fl=div('flash');const vig=div('vig');
  const ch=div('chip2','물린 사람 <b>47명</b> · 안 물린 사람 <b>1명</b>');ch.style.top='300px';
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
    const u=H.userData;eyesK(H,t<TA?0.12:1);setFace(H,t>=at(1,'y1')-0.1);u.head.rotation.y=t<TA?0.5:Math.sin(t*1.2)*0.25;u.arms.forEach(a=>a.rotation.x=-0.9);tremble(H,t,t<TA?1:0);
    if(t>=TA)u.head.rotation.y=(t<TA+0.8)?Math.sin((t-TA)*8)*0.4:0;
    // 좀비 이동
    Z.forEach((q,i)=>{const z=q.z;const tgt=ppl[q.pi];const t0=0.3+i*0.12;let x=z.position.x,zz;
      if(q.ts==null){const k=clamp01((t-t0)/(q.tb-t0-0.1));x=(i-2)*0.6+(tgt.x-(i-2)*0.6)*k;zz=-5.6+(tgt.z-0.6+5.6)*k}
      else{const k1=clamp01((t-t0)/(q.ts-t0));const k2=clamp01((t-q.ts-0.15)/0.3);x=(i-2)*0.6*(1-k1)+(0+(tgt.x)*k2)*1;zz=-5.6+(0.4-0.65+5.6)*k1;if(k2>0)zz=-0.25+(tgt.z-0.6+0.25)*k2;x=(i-2)*0.6*(1-k1)+((0.05)*(1-k2)+tgt.x*k2)*k1}
      z.position.set(x,0,zz);z.rotation.y=Math.atan2(tgt.x-x,tgt.z-zz);
      const sniff=q.ts!=null&&t>=q.ts-0.1&&t<q.ts+0.2;if(sniff){z.rotation.y=Math.atan2(0-x,0.4-zz);z.userData.head.rotation.x=0.4+Math.sin(t*30)*0.12}
      zPose(z,t,(t<q.tb-0.1)?1.4:0);if(sniff)z.userData.head.rotation.x=0.45+Math.sin(t*30)*0.12;
      mouthOpen(z,t>=q.tb-0.15&&t<q.tb+0.3?1:0.3);
      if(t>=q.tb){tgt.p.visible=false;tgt.zz.visible=true}else{tgt.p.visible=true;tgt.zz.visible=false}
      z.visible=t<TA});
    ppl.forEach(q=>{if(t>=TA){q.p.visible=false;q.zz.visible=false}cry(q.p,t,1);tremble(q.p,t,1);eyesK(q.p,0.6);if(q.zz.visible){q.zz.userData.arms.forEach(a=>a.rotation.x=-1.4);mouthOpen(q.zz,0.5)}});
    let S2=sc,C=c;
    if(t<E.s1-0.3){c.position.set(shk*0.15,3.4,7.2);c.lookAt(0,1.0,-1.5)}
    else if(t<TA){const k=ease((t-E.s1+0.3)/1.2);c.position.set(1.6-k*0.4,1.5,2.9-k*0.3);c.lookAt(-0.1,0.95,0.1)}
    else if(t<TN){const k=ease((t-TA)/(TN-TA));c.position.set(0,4.8-k*1.4,8.5-k*2.8);c.lookAt(0,0.6,-0.5)}
    else{S2=N;C=cn;const k=ease((t-TN)/0.8);cn.position.set(1.6,2.6-k*0.4,1.6);cn.lookAt(0,0.8,-0.6);bl(0.85);bgEl.style.background='linear-gradient(#1a1830,#2a2648)'}
    vig.style.opacity=t<TA?(0.25+0.5*beatPulse(1,t)):0;
    cut(fl,t,[E.s1-0.3,TA,TN].filter(x=>t>=x).pop()??-9);
    chipPop(ch,t,E.chip);if(t<E.chip||t>=TN)ch.style.opacity=0;
    const showPh=t>=TN+0.45;sh(ph,showPh);if(showPh){ph.style.transform=`scale(${pop((t-TN-0.45)/0.3)})`;
      const q='좀비가 나만 안 무는 이유';const n=Math.floor(clamp01((t-E.type)/1.3)*q.length);sbox.textContent=q.slice(0,n)+((t*2|0)%2&&n<q.length?'|':'');
      const rr2=t>=E.type+1.6;res.innerHTML=rr2?'<b style="color:#2db400">지식iN</b> 좀비한테 안 물리는 사람 특징<br><span style="color:#888">ㄴ 혹시… 맛이 없어서?</span><br><br><b style="color:#2db400">지식iN</b> 좀비도 사람 가려 무나요?':'';}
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
  const topics=['회사 얘기','친구 얘기','썸 얘기','어릴 때 얘기','엄마 얘기','MBTI 얘기'];const tb=topics.map((s,i)=>{const b=bubP(H,s,{y:2.0,size:0.0021});return b});
  const sp=textSprite('✦',90,'#fff6a8',0.004);sp.position.set(0.25,0.45,0.25);hu.head.add(sp);
  const c=cam(48);const fl2=div('flash');
  const ch=div('chip2','포박: 밧줄 <b>12m</b> · 청테이프 <b>3롤</b>');ch.style.top='300px';
  const clk=chip('AM 2:00',200);clk.style.opacity=0;
  const m1=div('chip2','대화 <b>6시간</b>');m1.style.top='250px';const m2=div('chip2','좀비 대답: 으어 <b>1,312회</b>');m2.style.top='335px';const m3=div('chip2','탈출 시도 <b>48회</b>');m3.style.top='420px';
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
  x.fillStyle='#fff';x.font=`900 26px ${FONT}`;x.fillText('…',40,40);x.fillText('으어',94,40)})}
S[3]=()=>{
  const E=EV(3);const r=rng(7404);sepia(false);
  const sc=new THREE.Scene();warmLights(sc);const RM=room(sc,{floor:0xc9a888,wall:0xf3e2ef,wall2:0xe9d2e2});
  const sofa=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.45,0.8),lamb(0xa890d0));sofa.position.set(-1.4,0.22,-0.6);sc.add(sofa);
  const sb=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.6,0.2),lamb(0x9880c0));sb.position.set(-1.4,0.6,-0.95);sc.add(sb);
  const lampG=glowSprite('rgba(255,220,180,1)',1.8);lampG.position.set(-2.6,1.6,-1.6);sc.add(lampG);
  const P3=infp(rng(9393),{shirt:0xb8d4f2});sitPose(P3);P3.position.set(-1.2,-0.08,-0.5);P3.rotation.y=0.9;sc.add(P3);
  const T=tied(0,{z:zm(rng(931),{shirt:0x9a8a78})});const z=T.userData.z;ribbon(z);nameTag(z,'몽실이');earphone(z);T.position.set(0.7,0,0.3);T.rotation.y=-0.85;sc.add(T);
  // 아파트 외벽
  const A=new THREE.Scene();A.add(new THREE.HemisphereLight(0xc8c0ff,0x30283a,1.3));
  const fac=new THREE.Mesh(new THREE.BoxGeometry(14,22,1),lamb(0x6a6390));fac.position.set(0,11,-1);A.add(fac);
  const pt=pairTex();for(let i=0;i<6;i++)for(let j=0;j<9;j++){const w=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.75),new THREE.MeshBasicMaterial({map:pt}));w.position.set(-5.5+i*2.2,1.6+j*2.4,-0.48);A.add(w)}
  // 상담소 앞 줄
  const Q=new THREE.Scene();Q.add(new THREE.HemisphereLight(0xfff4f8,0x8a8a7a,1.6));const qd=new THREE.DirectionalLight(0xffffff,1.0);qd.position.set(4,8,6);Q.add(qd);
  ground(Q,0xbfb8c8,200);const bld=new THREE.Mesh(new THREE.BoxGeometry(8,5,4),lamb(0xe8e0f0));bld.position.set(0,2.5,-3);Q.add(bld);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(5.4,1.1),new THREE.MeshBasicMaterial({map:signTex('좀비 상담소','#9b6bff','#ffffff',900,180,120)}));sg.position.set(0,4.1,-0.98);Q.add(sg);
  const sg2=new THREE.Mesh(new THREE.PlaneGeometry(2.2,0.6),new THREE.MeshBasicMaterial({map:signTex('대기 3,000명','#ff5a7a','#ffffff',600,160,96)}));sg2.position.set(2.6,1.9,-0.97);Q.add(sg2);
  const dr=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.4),basic(0x3a3050));dr.position.set(-0.6,1.2,-0.98);Q.add(dr);
  const TQ=tied(0,{z:zm(rng(945),{shirt:0x7f9483})});darkCircles(TQ.userData.z);ribbon(TQ.userData.z,0xffd36b);TQ.position.set(0.7,0,-0.4);Q.add(TQ);
  const line=[];for(let i=0;i<40;i++){const p=infp(r);p.position.set(-1.8-i*0.15+Math.sin(i)*0.1,0,0.2+i*0.95);p.rotation.y=Math.PI+0.15;Q.add(p);line.push(p)}
  const c=cam(48),ca=cam(48),cq=cam(50);const fl=div('flash');
  const ch=div('chip2','좀비 1마리당 고민 상담 <b>하루 14시간</b>');ch.style.top='300px';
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
  const tx=new THREE.Mesh(new THREE.PlaneGeometry(3.4,0.7),new THREE.MeshBasicMaterial({map:signTex('치료제 접종 안내','#e2332d','#ffffff',900,180,110)}));tx.position.set(0,1.2,0.86);truck.add(tx);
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
  const zI=iceZombie();sitPose(zI);zI.position.set(0.45,-0.28,0.05);sc.add(zI);ribbon(zI);
  for(let k=0;k<3;k++){const rr2=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.03,6,18),lamb(k==1?0xff8fc0:0xffb3d0));rr2.rotation.x=Math.PI/2;rr2.position.y=0.12+k*0.14;zI.userData.hip.add(rr2)}
  const leash=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,1,6),basic(0xff8fc0));sc.add(leash);
  zI.userData.ice[0].visible=false;
  const c=cam(50);const card=div('yr out','1년 후');const fl=div('flash');
  const ch=div('chip2','치료제 신청자: <b>0명</b>');ch.style.top='300px';
  const e1=div('endt1 out','다음 좀비편은?');const e2=div('endt2 out','팔로우하고 기다려 주세요');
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
    const ko=ease((t-TO)/0.8);zu.arms[1].rotation.x=-0.4-1.0*ko;zu.arms[1].rotation.z=0;zI.rotation.y=-0.5*ko;drip(zI,t);
    cry(hero,t,t>=at(4,'h5')-0.2?1:0);setFace(hero,t>=TN);
    // 리드줄: 좀비 허리 → 주인공 손
    zu.hip.getWorldPosition(_a);_a.y+=0.15;hu.arms[1].children[1].getWorldPosition(_b);hero.updateMatrixWorld(true);zI.updateMatrixWorld(true);
    zu.hip.getWorldPosition(_a);_a.y+=0.2;hu.arms[1].children[1].getWorldPosition(_b);
    leash.position.copy(_a).add(_b).multiplyScalar(0.5);leash.scale.y=_a.distanceTo(_b);leash.lookAt(_b);leash.rotateX(Math.PI/2);
    if(t<TBN){const k=ease(t/TBN);c.position.set(0,2.6,11-k*1.5);c.lookAt(0,1.6,-6)}
    else if(t<TW){const k=ease((t-TBN)/(TW-TBN));c.position.set(0.15,1.45,3.0-k*0.5);c.lookAt(0,1.1,0)}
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
  const hero=infp(rng(9090),{shirt:0xc9b3f2,pants:0x5a5470});hold(hero,batMesh());hero.position.set(-0.62,0,0.3);hero.rotation.y=Math.PI/2-0.45;sc.add(hero);
  const u=hero.userData;u.arms[1].rotation.x=-2.95;u.arms[0].rotation.x=-2.9;u.arms[0].rotation.z=0.15;
  const zI=iceZombie();zI.position.set(0.55,0,0.1);zI.rotation.y=-Math.PI/2+0.55;sc.add(zI);zPose(zI,1,0);mouthOpen(zI,0.3);
  for(let i=0;i<14;i++){const z=zm(r);z.position.set((r()-0.5)*7,0,-3-r()*9);z.rotation.y=(r()-0.5)*0.4;sc.add(z);zPose(z,i,0)}
  const c=cam(50);
  ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#e0b3ff;color:#3d1f5c">INFP × 좀비편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">INFP인데</div><div class="title3 out">좀비 사태가 터진다면?</div>`);
  const q=div('chip2','…아이스크림이 <b>왜 두 개지?</b>');q.style.top='800px';
  return t=>{bgEl.style.background=SKY_CHAOS;cry(hero,1.2,1);drip(zI,0.4);
    c.position.set(0.2,1.7,5.2);c.lookAt(0,1.95,0.1);q.style.transform='translateX(-50%)';renderer.render(sc,c)}};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);sepia(false);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
