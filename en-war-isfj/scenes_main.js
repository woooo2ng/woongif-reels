
// ================= [EN] What if everyone was INTJ… and a war broke out? =================
// 한국판 war-intj 영상(84초)을 보고 장면을 새로 짬. 아군 초록 / 적군 보라.
const AB2={bg:'#f2ffd0',fg:'#2b3a10'},FB2={bg:'#e4e0ff',fg:'#2d2766'};
function talker(p){if(p.userData.mouth)return p.userData.mouth;const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,16,10),basic(0x5a2a2a));m.position.set(0,0.155,0.236);m.scale.set(1,0.5,0.35);m.visible=false;p.userData.head.add(m);p.userData.mouth=m;return m}
function talk(p,si,names,t){const m=talker(p);let k=0;for(const nm of names){const L=LN(si,nm),e=TM[si].env&&TM[si].env[nm];if(!L||!e)continue;const lt=t-(LEAD+L[0]);if(lt>=0&&lt<L[1]){k=e[Math.min(e.length-1,Math.floor(lt*30))]||0;k=Math.max(k,0.08)}}
  const u=p.userData;if(k>0.05){if(!u._sm)u._sm=[u.smile.visible,u.flat.visible];u.smile.visible=false;u.flat.visible=false;m.visible=true;m.scale.y=0.25+0.95*k}
  else{m.visible=false;if(u._sm){u.smile.visible=u._sm[0];u.flat.visible=u._sm[1];u._sm=null}}}
function sol(r,side){const p=brows(soldier(r,side),-0.18);setFace(p,false);return p}
function gen(r,side){const p=brows(general(r,side),-0.3);setFace(p,false);return p}
function binocUp(p,k=1){const u=p.userData;u.arms[0].rotation.x=-1.75*k;u.arms[0].rotation.z=0.5*k;u.arms[1].rotation.x=-1.75*k;u.arms[1].rotation.z=-0.5*k;
  if(!u.bino){const b=binoc();b.scale.setScalar(1.25);u.head.add(b);u.bino=b;b.position.set(0,0.25,0.33)}u.bino.visible=k>0.5}
function noBino(p){if(p.userData.bino)p.userData.bino.visible=false}
function hedgehog(sc,x,z,s=1){const g=new THREE.Group();const m=lamb(0x5a4a3a);
  for(const [rx,rz] of [[0,0.75],[0,-0.75],[1.2,0]]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.12,1.5,0.12),m);b.rotation.set(rx,0,rz);g.add(b)}
  g.position.set(x,0.5*s,z);g.scale.setScalar(s);g.rotation.y=x*0.7;sc.add(g);return g}
function wire(sc,z,w=40,x0=0){const g=new THREE.Group();for(let x=-w/2;x<=w/2;x+=1.6){const p=new THREE.Mesh(new THREE.BoxGeometry(0.08,1.0,0.08),lamb(0x6b5a48));p.position.set(x,0.5,0);p.rotation.z=((x*13)%5-2)*0.03;g.add(p)}
  for(const y of[0.3,0.55,0.8]){const l=new THREE.Mesh(new THREE.BoxGeometry(w,0.02,0.02),lamb(0x7d7d84));l.position.y=y;g.add(l)}g.position.set(x0,0,z);sc.add(g);return g}
function cannonM(len=1.6,r0=0.2){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(r0*0.85,r0,len,16),lamb(0x2a2a30));b.rotation.x=Math.PI/2;b.position.z=len/2;g.add(b);
  const mz=new THREE.Mesh(new THREE.TorusGeometry(r0*0.85,0.04,8,18),lamb(0x1c1c22));mz.position.z=len;g.add(mz);
  const hole=new THREE.Mesh(new THREE.CircleGeometry(r0*0.72,18),basic(0x0c0c10));hole.position.z=len+0.005;g.add(hole);return g}
function smokeCol(sc,x,z,h=14,s=1){const g=new THREE.Group();for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1.2+i*0.35,1),new THREE.MeshLambertMaterial({color:0x5a5450,transparent:true,opacity:0.55-i*0.05,flatShading:true}));m.position.set(Math.sin(i*1.7)*0.6,i*h/7,0);g.add(m)}
  g.position.set(x,0,z);g.scale.setScalar(s);sc.add(g);return g}
function updSmoke(g,t){g.children.forEach((m,i)=>{m.position.x=Math.sin(i*1.7+t*0.3)*0.7;m.rotation.y=t*0.1+i})}
function tower(sc,x,z,col=0x8a6a4e){const g=new THREE.Group();const m=lamb(col);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.15,4,0.15),m);l.position.set(a*0.8,2,b*0.8);g.add(l)}
  const fl=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.15,2.0),m);fl.position.y=4;g.add(fl);const rf=new THREE.Mesh(new THREE.ConeGeometry(1.6,1.0,4),lamb(0x6d62ad));rf.rotation.y=Math.PI/4;rf.position.y=5.4;g.add(rf);
  g.position.set(x,0,z);sc.add(g);return g}
function textPlane(text,w,h,o={}){const t=canvasTex(Math.round(256*w/h),256,(x,W2,H2)=>{if(o.bg){x.fillStyle=o.bg;x.fillRect(0,0,W2,H2)}x.fillStyle=o.fg||'#fff';x.font=`900 ${o.fs||150}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(text,W2/2,H2/2+8)});
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:!o.bg,depthWrite:false}))}
function mapTex(pin){return canvasTex(512,360,(x,w,h)=>{x.fillStyle='#f4efe0';x.fillRect(0,0,w,h);
  x.fillStyle='#9cc489';for(const [cx,cy] of [[90,120],[130,90],[110,170],[150,140],[80,200],[140,210]]){x.beginPath();x.arc(cx,cy,34,0,7);x.fill()}
  x.strokeStyle='#6a8fd0';x.lineWidth=8;x.beginPath();x.moveTo(300,0);x.bezierCurveTo(280,120,340,220,300,h);x.stroke();
  x.fillStyle='#7c74b8';x.fillRect(360,60,110,60);x.fillStyle='#667f48';x.fillRect(360,260,110,50);
  x.setLineDash([14,10]);x.strokeStyle='#d23a3a';x.lineWidth=7;x.beginPath();x.moveTo(400,280);x.bezierCurveTo(200,300,90,240,120,150);x.bezierCurveTo(150,90,300,70,370,90);x.stroke();x.setLineDash([]);
  x.font=`900 34px ${FONT}`;x.fillStyle='#3a3a3a';x.fillText('FOREST',60,260)})}
function mapTable(sc,x,z,ry=0){const g=new THREE.Group();const top=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.06,1.05),lamb(0x8a6a4e));top.position.y=0.95;g.add(top);
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.95,0.06),lamb(0x6b5238));l.position.set(sx*0.65,0.475,sz*0.45);g.add(l)}
  const mp=new THREE.Mesh(new THREE.PlaneGeometry(1.4,0.98),new THREE.MeshLambertMaterial({map:mapTex()}));mp.rotation.x=-Math.PI/2;mp.position.y=0.985;g.add(mp);
  const pin=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.16,6),lamb(0xcccccc));st.position.y=0.08;pin.add(st);const hd=new THREE.Mesh(new THREE.SphereGeometry(0.045,12,8),smooth(0xe23b3b));hd.position.y=0.17;pin.add(hd);
  pin.position.set(-0.45,0.99,-0.12);g.add(pin);g.userData.pin=pin;g.position.set(x,0,z);g.rotation.y=ry;sc.add(g);return g}
function pinDrop(T,t,t0){const k=clamp01((t-t0+0.25)/0.25);T.userData.pin.visible=t>=t0-0.25;T.userData.pin.position.y=0.99+0.5*(1-k)*(1-k)}
function catLoaf(col=0xf2a65a,s=1){const g=new THREE.Group();const m=smooth(col);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.3,32,20),m);b.scale.set(1,0.72,1.25);b.position.y=0.21;g.add(b);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.22,32,20),m);h.position.set(0,0.42,0.26);g.add(h);
  for(const sx of[-1,1]){const e=new THREE.Mesh(new THREE.ConeGeometry(0.075,0.14,12),m);e.position.set(sx*0.12,0.6,0.24);e.rotation.z=-sx*0.25;g.add(e);
    const ei=new THREE.Mesh(new THREE.ConeGeometry(0.04,0.08,10),smooth(0xffb5c5));ei.position.set(sx*0.12,0.59,0.28);ei.rotation.z=-sx*0.25;g.add(ei);
    const ey=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.009,6,14,Math.PI),basic(0x2a1a1a));ey.position.set(sx*0.08,0.44,0.47);g.add(ey);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.03,12),basic(0xff9fb0));ck.position.set(sx*0.13,0.38,0.465);g.add(ck)}
  const mu=new THREE.Mesh(new THREE.SphereGeometry(0.07,16,10),smooth(0xfff1e0));mu.scale.set(1.3,0.8,0.6);mu.position.set(0,0.37,0.45);g.add(mu);
  const n=new THREE.Mesh(new THREE.SphereGeometry(0.018,10,8),basic(0xff7f9a));n.position.set(0,0.395,0.49);g.add(n);
  const tl=new THREE.Mesh(new THREE.TorusGeometry(0.28,0.045,8,20,Math.PI*1.1),m);tl.rotation.x=Math.PI/2;tl.position.set(0,0.06,0.02);g.add(tl);
  g.scale.setScalar(s);g.userData.body=b;return g}
function breathe(c,t,ph=0){const b=c.userData.body;const k=1+0.04*Math.sin(t*2.2+ph);b.scale.set(1*k,0.72*k,1.25)}
function zzz(sc){const a=[];for(let i=0;i<3;i++){const z=textSprite('z',90,'#ffffff',0.004);sc.add(z);a.push(z)}return a}
function updZ(a,t,x,y,z,s=1){a.forEach((q,i)=>{const lt=(t*0.5+i/3)%1;q.position.set(x+lt*0.35*s,y+lt*0.6*s,z);const k=Math.sin(lt*Math.PI);q.scale.set(q.userData.base[0]*k*s*(0.6+i*0.25),q.userData.base[1]*k*s*(0.6+i*0.25),1);q.visible=k>0.02})}
function sweat(){const m=new THREE.Mesh(new THREE.SphereGeometry(0.06,16,12),smooth(0x5ab8ff));m.scale.set(1,1.5,1);return m}
function cut(el,t,ts){el.style.background=`rgba(255,255,255,${0.55*clamp01(1-(t-ts)/0.15)*(t>=ts?1:0)})`}
function chipX(el,t,t0,t1=1e9){if(t<t0||t>=t1){el.style.opacity=0;return}chipPop(el,t,t0)}
function vig(){return div('vig2')}
{const st=document.createElement('style');st.textContent=`
.tag{white-space:nowrap}
.clock{font-size:46px !important;padding:8px 28px !important}
.vig2{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(40,20,10,.45) 100%)}
.who3{position:absolute;left:30px;background:#2a2a2a;color:#fff;font-weight:900;font-size:40px;padding:6px 22px;border-radius:999px;white-space:nowrap}
.splitl{position:absolute;left:0;right:0;top:957px;height:6px;background:#fff}
.endbig{position:absolute;left:40px;right:40px;top:300px;text-align:center;font-size:92px;line-height:1.18;letter-spacing:-2px}
.endsub{position:absolute;left:0;right:0;top:840px;text-align:center;font-size:56px}
.doc2{position:absolute;left:50%;top:1500px;transform:translateX(-50%);background:#fffdf5;color:#2a2a2a;border-radius:14px;padding:14px 34px;font-size:54px;font-weight:900;box-shadow:0 14px 30px rgba(0,0,0,.35);white-space:nowrap}
`;document.head.appendChild(st)}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#9ee6c1;color:#12402c">ISFJ × WAR</div><div class="title1 out" style="top:300px;font-size:104px;letter-spacing:-3px">What if everyone</div><div class="title2 out" style="color:${C_T};top:420px;font-size:170px;letter-spacing:-5px">was ISFJ…</div><div class="title3 out" style="top:640px;font-size:88px">and a war broke out?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
function titleAnim(E,t,TA){const out=clamp01((t-TA+0.25)/0.25),os=1-out;const [tag,t1,t2,t3]=E;
  tag.style.transform=`translateX(-50%) scale(${pop(t/0.3)*os})`;tag.style.opacity=os;
  [[t1,0.05],[t2,0.15],[t3,0.25]].forEach(([e,d])=>{e.style.transform=`scale(${pop((t-d)/0.3)*os})`;e.style.opacity=clamp01((t-d)/0.1)*os})}
// ---------- ISFJ 소품 ----------
function box(w,h,d,c,x=0,y=0,z=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lamb(c));m.position.set(x,y,z);return m}
function cyl(r,h,c,x=0,y=0,z=0){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,14),lamb(c));m.position.set(x,y,z);return m}
function bigPack(s=1){const g=new THREE.Group();const b=new THREE.Group();g.add(b);
  b.add(box(0.8,0.95,0.5,0x7b8a4e,0,0.5,0));b.add(box(0.84,0.22,0.54,0x68763f,0,1.05,0));
  b.add(box(0.22,0.5,0.42,0x6a7a42,-0.5,0.4,0));b.add(box(0.22,0.5,0.42,0x6a7a42,0.5,0.4,0));
  const mat=cyl(0.14,0.9,0xf2994a,0,1.28,0);mat.rotation.z=Math.PI/2;b.add(mat);
  const um=cyl(0.04,1.0,0xff8fb3,0.62,0.7,0.2);um.rotation.z=0.15;b.add(um);
  const pot=cyl(0.14,0.2,0xc8c8d0,-0.2,1.25,0.35);b.add(pot);
  b.add(box(0.5,0.1,0.52,0xf0e0b0,0,0.28,0));
  g.userData.b=b;g.scale.setScalar(s);return g}
function itemMesh(k){const g=new THREE.Group();
  if(k==='kit'){g.add(box(0.34,0.24,0.14,0xffffff));g.add(box(0.16,0.05,0.15,0xe23b3b));g.add(box(0.05,0.16,0.15,0xe23b3b))}
  if(k==='heat'){g.add(box(0.26,0.16,0.06,0xff7a45));g.add(box(0.2,0.1,0.07,0xffb347))}
  if(k==='wipes'){g.add(cyl(0.11,0.22,0x5ab8ff));g.add(cyl(0.12,0.04,0xffffff,0,0.12,0))}
  if(k==='bank'){g.add(box(0.26,0.12,0.06,0x2a2a30));g.add(box(0.05,0.04,0.07,0x66ff99,0.08,0,0))}
  if(k==='umb'){const u=cyl(0.03,0.85,0xff8fb3);u.rotation.z=1.2;g.add(u);const c=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.3,8),lamb(0xff8fb3));c.rotation.z=1.2;c.position.set(0.32,0.1,0);g.add(c)}
  if(k==='socks'){g.add(box(0.12,0.22,0.08,0xffe14d,-0.07,0,0));g.add(box(0.12,0.22,0.08,0x7ad0ff,0.07,0,0.01))}
  return g}
function tub(col,food,lidCol=0xffffff){const g=new THREE.Group();const base=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.17,0.2,14),lamb(0xf4f4f8));g.add(base);
  const f=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.18,0.06,14),lamb(food));f.position.y=0.1;g.add(f);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.215,0.215,0.045,14),lamb(lidCol));lid.position.y=0.12;g.add(lid);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(0.205,0.18,0.05,14),lamb(col));band.position.y=-0.02;g.add(band);
  g.userData={lid,food:f};f.visible=false;return g}
function cakeMesh(){const g=new THREE.Group();g.add(cyl(0.34,0.18,0xfff0f5,0,0.09,0));g.add(cyl(0.24,0.16,0xff9fc0,0,0.26,0));g.add(cyl(0.015,0.12,0xffe14d,0,0.4,0));
  const fl=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),basic(0xffa63a));fl.scale.set(1,1.5,1);fl.position.y=0.48;g.add(fl);g.userData.fl=fl;
  for(let i=0;i<8;i++){const a=i/8*6.283;g.add(cyl(0.035,0.04,0xff4d8a,Math.cos(a)*0.3,0.2,Math.sin(a)*0.3))}return g}
function partyHat(p,c){const h=new THREE.Mesh(new THREE.ConeGeometry(0.14,0.34,10),lamb(c));h.position.y=0.62;p.userData.head.add(h);const b=new THREE.Mesh(new THREE.SphereGeometry(0.04,8,6),lamb(0xffe14d));b.position.y=0.8;p.userData.head.add(b);return h}
function hero(r,sm=true){const p=brows(soldier(r,ALLY),0.38);setFace(p,sm);return p}
function arc(a,b,k,h){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+4*h*k*(1-k),a[2]+(b[2]-a[2])*k]}
function tearDrops(p,t,t0){const u=p.userData;if(!u.tears){u.tears=[0,1].map(i=>{const m=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),basic(0x7ad0ff));m.scale.set(1,1.6,1);u.head.add(m);return m})}
  u.tears.forEach((m,i)=>{const lt=((t-t0)*1.6+i*0.5)%1;m.visible=t>t0;m.position.set((i?0.1:-0.1),0.22-lt*0.3,0.245);m.scale.setScalar(0.6+0.4*Math.sin(lt*3.14))})}
function skyDome(sc,c){const m=new THREE.Mesh(new THREE.SphereGeometry(150,16,12),new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide,fog:false}));sc.add(m);return m}

// ================= 장면 1: 국경 선전포고 =================
const C0=cam(50);
S[0]=()=>{
  const E=EV(0),r=rng(2101);setSky('#bfe3f5','#f7ecd8');
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x7a8a5a,1.6));const d=new THREE.DirectionalLight(0xfff0d8,1.0);d.position.set(-6,10,5);sc.add(d);
  sc.fog=new THREE.Fog(0xe8f0e8,40,130);ground(sc,0xa8c984,300);
  for(let i=0;i<9;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(10+r()*7,6+r()*5,6),lamb(pick(r,[0x93b076,0x86a067,0x9cb87a])));h.position.set((i-4)*16+r()*5,0,-55-r()*15);sc.add(h)}
  const bl=new THREE.Mesh(new THREE.PlaneGeometry(80,0.35),basic(0xffffff));bl.rotation.x=-Math.PI/2;bl.position.set(0,0.02,0);sc.add(bl);
  const sg=textPlane('BORDER',1.6,0.5,{bg:'#fff8e6',fg:'#4a3a20',fs:140});sg.position.set(4.5,1.3,0);sc.add(sg);const sp=cyl(0.05,1.1,0x6b5238,4.5,0.55,0);sc.add(sp);
  flag(sc,-9,3.2,0x7f9b5a,5,1.8);flag(sc,9,-3.2,0x7c74b8,5,1.8);
  const al=[],fo=[];
  for(let row=0;row<6;row++)for(let col=0;col<15;col++){const x=(col-7)*1.15+(row%2)*0.4,z=3.2+row*1.2;if(row<5&&x>-4.6&&x<-1.8&&!(row===0&&false))continue;const p=sol(r,ALLY);p.rotation.y=Math.PI;p.position.set(x,0,z);sc.add(p);al.push({p,ph:r()*6,row})}
  for(let row=0;row<6;row++)for(let col=0;col<15;col++){const x=(col-7)*1.15+(row%2)*0.4,z=-3.2-row*1.2;const p=sol(r,FOE);p.position.set(x,0,z);sc.add(p);fo.push({p,ph:r()*6})}
  const AG=gen(rng(55),GEN);AG.position.set(-1.4,0,1.9);AG.rotation.y=Math.PI;sc.add(AG);
  const EG=gen(rng(77),ENEMYG);EG.position.set(1.5,0,-1.9);sc.add(EG);const mg=megaphone();holdIn(EG,mg,1,0,-0.55,0.1);
  const H=hero(rng(31));H.position.set(-3.2,0,2.7);H.rotation.y=Math.PI;sc.add(H);const hp=bigPack(0.55);H.userData.hip.add(hp);hp.position.set(0,0.0,-0.4);hp.rotation.y=Math.PI;
  const T=titleUI();const fl=div('flash');vig();const ch=chip('Army morale: 100%');ch.style.top='300px';
  const bs=sb(sc,'Did I turn off the stove?',-3.2,2.9,2.7,{c:AB2,fs:60,size:0.0026});
  const TA=3.0;
  return t=>{
    al.forEach(q=>{standPose(q.p);aim(q.p);if(t>=at(0,'s1',-0.3)&&t<at(0,'s1',1.0)){const k=Math.abs(Math.sin(t*9+q.ph));handUp(q.p,1,1);q.p.userData.hip.position.y=0.8+k*0.1;q.p.userData.arms[0].rotation.x=-2.8}})
    fo.forEach(q=>{standPose(q.p);aim(q.p);q.p.userData.hip.position.y=0.8;if(t>=at(0,'e1',-0.2)&&t<at(0,'g1',0)){q.p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*8+q.ph))*0.08}})
    standPose(AG);standPose(EG);EG.userData.arms[1].rotation.x=-2.0;EG.userData.arms[1].rotation.z=0.1;
    if(t>=at(0,'g1',0.9)){AG.userData.arms[1].rotation.x=-2.7;AG.userData.arms[1].rotation.z=0.3;AG.userData.hip.rotation.z=Math.sin(t*5)*0.04}
    standPose(H);H.userData.arms[0].rotation.x=-0.3;aim(H);
    if(t>=at(0,'s1',-0.3)){H.rotation.y=Math.PI+Math.min(1,(t-at(0,'s1',-0.3))/0.4)*Math.PI;standPose(H);handUp(H,1,1);H.userData.arms[0].rotation.x=-2.8;H.userData.hip.position.y=0.8+Math.abs(Math.sin(t*9))*0.1;H.userData.head.rotation.z=0;if(t>=at(0,'s1',1.5)){H.userData.arms[0].rotation.x=0;H.userData.arms[1].rotation.x=-0.6;H.userData.head.rotation.x=0.2;setFace(H,false)}}
    talk(EG,0,['e1'],t);talk(AG,0,['g1'],t);talk(H,0,['s1'],t);
    titleAnim(T,t,TA);
    show(bs,t,at(0,'s1',1.6),at(0,'s1',3.4));
    if(t<TA){const k=t/TA;setCam(C0,[-9+k*3,6.5-k*1.2,12-k*2],[0,1.2,-1],52)}
    else if(t<at(0,'e1',-0.15)){setCam(C0,[2.4,2.6,2.6],[1.5,1.7,-1.9],46)}
    else if(t<at(0,'g1',-0.1)){const k=(t-at(0,'e1',-0.15))/3.5;setCam(C0,[3.0-k*0.5,2.0,1.6-k*0.4],[1.5,1.75,-1.9],38)}
    else if(t<at(0,'s1',-0.4)){setCam(C0,[-2.9,2.0,-1.3],[-1.4,1.85,1.9],40)}
    else{setCam(C0,[-3.0,1.7,5.4],[-3.2,1.45,2.7],38)}
    cut(fl,t,[TA,at(0,'e1',-0.15),at(0,'g1',-0.1),at(0,'s1',-0.4)].filter(x=>t>=x).pop()??-9);
    chipX(ch,t,E.chip);
    caption(0,t);renderer.render(sc,C0);
  };
};

// ================= 장면 2: 군장 싸기 =================
S[1]=()=>{
  const E=EV(1),r=rng(2102);setSky('#f6e7cf','#fbf3e6');
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff6e6,0x9a8a6a,1.6));const d=new THREE.DirectionalLight(0xffe9c8,0.9);d.position.set(3,7,6);sc.add(d);
  ground(sc,0xd8c6a2,60);
  sc.add(box(14,6,0.2,0xe9dcc0,0,3,-2.6));sc.add(box(0.2,6,10,0xe3d5b6,-6,3,2));
  // 벙커침대
  const bed=new THREE.Group();bed.add(box(2.0,0.12,1.0,0x6b8a52,0,0.55,0));bed.add(box(2.0,0.1,0.9,0xf2f2f0,0,0.66,0));for(const x of[-0.95,0.95])for(const z of[-0.45,0.45])bed.add(box(0.07,0.55,0.07,0x555560,x,0.27,z));bed.add(box(0.45,0.12,0.7,0xffffff,-0.7,0.74,0));bed.position.set(-1.7,0,-1.9);sc.add(bed);
  const RF=rifle();RF.position.set(-1.7,0.82,-1.8);RF.rotation.set(0,1.2,0);sc.add(RF);
  const TB=table(sc,-1.0,0.4,1.3,0.7);
  const names=['kit','heat','wipes','bank','umb','socks'];const items=names.map((n,i)=>{const m=itemMesh(n);m.position.set(-1.5+i*0.19,0.98,0.4);sc.add(m);return m});
  const PF=bigPack(1);PF.position.set(1.05,0,0.4);sc.add(PF);PF.userData.b.scale.set(0.8,0.6,0.8);PF.userData.b.children.forEach(c=>{});
  const H=hero(rng(31));H.position.set(0.0,0,0.8);sc.add(H);H.rotation.y=0.3;
  const hp=bigPack(0.7);H.userData.hip.add(hp);hp.position.set(0,0.0,-0.42);hp.rotation.y=Math.PI;hp.visible=false;hp.userData.b.scale.set(1.25,1.15,1.25);
  const ch=chip('Pack weight: 85 lb · Weapon weight: 0 lb');ch.style.top='260px';const fl=div('flash');vig();
  const C=cam(50);const t0=E.pack,dt=0.95;
  return t=>{
    standPose(H);
    const worn=t>=E.zip+0.9;
    items.forEach((m,i)=>{const s=t0+i*dt,k=clamp01((t-s)/0.55);const A=[-1.5+i*0.19,0.98,0.4],B=[1.05,1.5,0.4];
      if(t<s){m.visible=true;m.position.set(...A);m.rotation.set(0,0,0)}else{m.visible=k<1;const p=arc(A,B,ease(k),0.9);m.position.set(...p);m.rotation.z=k*6;m.rotation.y=k*3}});
    const got=items.filter((_,i)=>t>=t0+i*dt+0.5).length;const bulge=1+got*0.1;
    PF.visible=!worn;hp.visible=worn;
    PF.userData.b.scale.set(0.8*bulge,0.6*(1+got*0.12),0.8*bulge);
    // 손짓: 물건 집어 던지기
    for(let i=0;i<6;i++){const s=t0+i*dt-0.25;if(t>=s&&t<s+0.6){const k=Math.sin((t-s)/0.6*Math.PI);H.userData.arms[1].rotation.x=-1.0*k;H.userData.arms[1].rotation.z=0.5*k;H.rotation.y=0.3-0.5*k}}
    if(t>=t0+6*dt-0.2&&t<E.zip-0.2){H.rotation.y=0.3}
    // 걸터앉아 지퍼 잠그기
    if(t>=E.zip-0.5&&t<E.zip+0.9){sitPose(H);const k=Math.abs(Math.sin((t-E.zip+0.5)*8));H.position.set(1.05,0.5+k*0.12,0.4);H.rotation.y=0;H.userData.arms[0].rotation.x=-0.5;H.userData.arms[1].rotation.x=-0.5;PF.userData.b.scale.y=0.6*bulge*(1-0.06*k)}
    else{H.position.set(0.0,0,0.8)}
    if(worn){const w=Math.sin(t*3)*0.04;H.userData.hip.rotation.x=0.18;H.rotation.y=0.2+w;H.userData.head.rotation.x=0.15;
      const s3=at(1,'s3',0);if(t>=s3-0.2){const k=Math.sin((t-s3)*5);H.userData.arms[1].rotation.x=-2.0;H.userData.arms[1].rotation.z=0.4+0.4*k;H.rotation.y=-0.5}}
    talk(H,1,['s2','s3'],t);
    let cc;
    if(t<t0){setCam(C,[0.0,1.7,6.2],[-0.2,1.1,0.4],56)}
    else if(t<E.zip-0.6){setCam(C,[0.0,1.7,5.6],[0.0,1.15,0.4],58)}
    else if(t<E.zip+0.9){setCam(C,[3.0,1.9,3.8],[1.0,0.9,0.4],52)}
    else{const k=clamp01((t-at(1,'s3',-0.4))/2);setCam(C,[0.0,1.5,5.4-k*0.4],[0.0,1.0,0.6],52)}
    cut(fl,t,[t0,E.zip-0.6,E.zip+0.9].filter(x=>t>=x).pop()??-9);
    chipX(ch,t,E.chip);
    caption(1,t);renderer.render(sc,C);
  };
};

// ================= 장면 3: 철조망 · 응급처치 =================
S[2]=()=>{
  const E=EV(2),r=rng(2103);setSky('#bfe3f5','#f7ecd8');
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x7a8a5a,1.6));const d=new THREE.DirectionalLight(0xfff0d8,1.0);d.position.set(-4,9,8);sc.add(d);
  sc.fog=new THREE.Fog(0xe8f0e8,40,120);ground(sc,0xa8c984,300);
  const wr=wire(sc,0,40,0);wr.rotation.y=Math.PI/2;
  const mud=new THREE.Mesh(new THREE.PlaneGeometry(6,40),lamb(0xb9a47a));mud.rotation.x=-Math.PI/2;mud.position.set(0,0.01,0);sc.add(mud);
  const al=[],fo=[];
  for(let row=0;row<4;row++)for(let col=0;col<9;col++){const z=(col-4)*1.2+(row%2)*0.4,x=-6.5-row*1.2;const p=sol(r,ALLY);p.rotation.y=Math.PI/2;p.position.set(x,0,z);sc.add(p);al.push(p);
    const q=sol(r,FOE);q.rotation.y=-Math.PI/2;q.position.set(-x,0,z);sc.add(q);fo.push(q)}
  const F=brows(soldier(rng(8),FOE),0.3);setFace(F,false);F.rotation.order='YXZ';sc.add(F);
  const H=hero(rng(31));H.rotation.order='YXZ';sc.add(H);const hp=bigPack(0.55);H.userData.hip.add(hp);hp.position.set(0,0,-0.4);hp.rotation.y=Math.PI;
  const kit=itemMesh('kit');kit.scale.setScalar(1.5);sc.add(kit);kit.visible=false;
  const band=box(0.2,0.14,0.2,0xffffff);sc.add(band);band.visible=false;
  const sorry=sb(sc,'So sorry!',0,2.3,0,{c:AB2,fs:60,size:0.0017});
  const ch=chip('Casualties: 1 · Treated in 3 sec');ch.style.top='260px';const fl=div('flash');vig();
  const C=cam(50);
  return t=>{
    standPose(F);standPose(H);al.forEach(p=>{standPose(p);aim(p)});fo.forEach(p=>{standPose(p);aim(p)});
    // 적 병사: 걸어오다 걸려 넘어짐
    F.rotation.y=-Math.PI/2;
    if(t<E.trip+0.1){const x=4.4-Math.min(t,E.trip)*1.5;F.position.set(x,0,0);walkPose(F,t*7,0.5);F.rotation.x=0}
    else{const k=clamp01((t-E.trip-0.1)/0.3);F.position.set(2.6,0.15*k,0);F.rotation.x=1.5*k;F.userData.arms.forEach(a=>{a.rotation.x=-0.3;a.rotation.z=0.5});setFace(F,false)}
    // 아군 영웅: 달려와 철조망 넘기
    const s0=E.trip+0.45,hopT=E.hop-0.25;
    if(t<s0){H.position.set(-5.2,0,0.6);H.rotation.y=Math.PI/2;H.rotation.x=0;standPose(H);H.userData.arms[0].rotation.x=-1.5}
    else if(t<hopT){const k=(t-s0)/(hopT-s0);H.position.set(-5.2+k*4.6,0,0.6-0.3*k);H.rotation.y=Math.PI/2;runPose(H,t*12)}
    else if(t<hopT+0.55){const k=(t-hopT)/0.55;H.position.set(-0.6+k*2.2,Math.sin(k*Math.PI)*1.3,0.3);H.rotation.y=Math.PI/2;H.userData.legs.forEach(l=>l.rotation.x=-1.0);H.userData.arms.forEach(a=>{a.rotation.x=-2.5})}
    else{const k=clamp01((t-hopT-0.55)/0.4);H.position.set(1.6+k*0.5,0,0.6);H.rotation.y=Math.PI/2+0.6;sitPose(H);H.userData.hip.position.y=0.5;H.userData.arms[0].rotation.x=-1.0;H.userData.arms[1].rotation.x=-1.2;H.userData.head.rotation.x=0.4}
    kit.visible=t>=hopT+0.7;kit.position.set(2.0,0.15,1.2);band.visible=t>=hopT+1.3;band.position.set(2.5,0.15,0);
    // So sorry 반복
    {const lt=t-at(2,'s4',0.9);const k=lt>=0&&lt<3.0?pop((lt%1.0)/0.25):0;const P=headPos(H,0.55);sorry.position.set(P.x,P.y+0.05,P.z+0.1);scaleBubble(sorry,k)}
    talk(F,2,['f1'],t);talk(H,2,['s4'],t);
    // 카메라
    if(t<s0-0.1){setCam(C,[-8.5,3.0,3.0],[1.5,1.0,0],46)}
    else if(t<hopT-0.1){setCam(C,[-3.2,1.8,3.2],[0.8,0.7,0],46)}
    else if(t<hopT+0.75){setCam(C,[0.8,1.6,5.0],[0.8,0.8,0],42)}
    else if(t<at(2,'n3',-0.2)){setCam(C,[4.2,1.7,3.8],[2.0,0.5,0.2],46)}
    else{const k=clamp01((t-at(2,'n3',-0.2))/3);setCam(C,[1.8,3.2+k*1.5,8+k*4],[1.8,0.8,0],42)}
    cut(fl,t,[s0-0.1,hopT-0.1,hopT+0.75,at(2,'n3',-0.2)].filter(x=>t>=x).pop()??-9);
    chipX(ch,t,E.chip);
    caption(2,t);renderer.render(sc,C);
  };
};

// ================= 장면 4: 작전회의 · 생일 =================
S[3]=()=>{
  const E=EV(3),r=rng(2104);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff0d0,0x5a4a30,1.5));const sun=new THREE.SpotLight(0xffe2a0,9,14,0.6,0.6,1);sun.position.set(0,6,2);sun.target.position.set(0,0.9,0);sc.add(sun);sc.add(sun.target);
  setSky('#d9c7a0','#efe2c4');ground(sc,0xb39e78,40);
  const wm=0xcdb98f;sc.add(box(12,5,0.1,wm,0,2.5,-3.2));sc.add(box(0.1,5,8,wm,-4.2,2.5,0.5));sc.add(box(0.1,5,8,wm,4.2,2.5,0.5));
  const MT=mapTable(sc,0,0,0);MT.userData.pin.visible=false;
  const stick=textPlane('ATTACK\n05:00',0.6,0.3,{bg:'#e23b3b',fg:'#fff',fs:90});stick.rotation.x=-Math.PI/2;stick.position.set(0.2,1.0,0.1);sc.add(stick);
  const stamp=textPlane('POSTPONED',0.9,0.3,{bg:'#fff8e6',fg:'#d8322c',fs:100});stamp.rotation.x=-Math.PI/2;stamp.position.set(0.2,1.0,0.1);sc.add(stamp);stamp.visible=false;
  const cake=cakeMesh();cake.position.set(0.1,0.98,0);cake.scale.setScalar(0);sc.add(cake);
  const AGp=gen(rng(55),GEN);AGp.position.set(0,0,-1.1);AGp.rotation.y=0;sc.add(AGp);
  const offs=[[-1.6,0.2],[1.6,0.2],[-1.2,-1.0],[1.2,-1.0]];const off=offs.map(([x,z],i)=>{const p=sol(rng(10+i),ALLY);setFace(p,false);p.position.set(x,0,z);p.rotation.y=Math.atan2(-x,-z)+Math.PI;sc.add(p);return p});
  const H=hero(rng(31));H.position.set(-0.9,0,1.1);H.rotation.y=Math.PI;sc.add(H);
  // 달력(벽)
  const cv=document.createElement('canvas');cv.width=420;cv.height=520;const cx=cv.getContext('2d');const ct=new THREE.CanvasTexture(cv);ct.colorSpace=THREE.SRGBColorSpace;
  function drawCal(n){cx.fillStyle='#fffdf5';cx.fillRect(0,0,420,520);cx.fillStyle='#e23b3b';cx.fillRect(0,0,420,110);cx.fillStyle='#fff';cx.font=`900 64px ${FONT}`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText('BIRTHDAY',210,58);
    cx.fillStyle='#2a2a2a';cx.font=`900 150px ${FONT}`;cx.fillText(String(n),210,270);cx.font=`900 50px ${FONT}`;cx.fillStyle='#666';cx.fillText('day '+n+' of 365',210,380);
    cx.fillStyle='#ff9fc0';cx.fillRect(160,420,100,50);cx.fillStyle='#fff0f5';cx.fillRect(150,455,120,35);cx.fillStyle='#ffe14d';cx.fillRect(205,395,10,28);ct.needsUpdate=true}
  drawCal(1);const cal=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.86),new THREE.MeshBasicMaterial({map:ct}));cal.position.set(1.5,2.7,-3.1);sc.add(cal);
  const hats=[];const ch=chip("Reason: enemy's birthday × 365 days");ch.style.top='260px';const fl=div('flash');vig();
  const C=cam(50);const sw=sweat();AGp.userData.head.add(sw);sw.position.set(0.28,0.3,0.15);
  return t=>{
    standPose(AGp);off.forEach(p=>standPose(p));standPose(H);
    // 장군: 지도 내리침
    if(t>=E.plan-0.3&&t<E.plan+0.5){AGp.userData.arms[1].rotation.x=-1.3;AGp.userData.arms[1].rotation.z=0}
    pinDrop(MT,t,E.plan+0.8);
    if(t>=at(3,'s5',-0.2)){handUp(H,1,1);H.userData.hip.rotation.z=0}
    if(t>=at(3,'s5',2.2)){H.userData.arms[1].rotation.x=0;H.userData.arms[1].rotation.z=0}
    sw.visible=t>=at(3,'s5',2.4)&&t<E.cake;
    // 케이크
    const ck=clamp01((t-E.cake-1.0)/0.4);cake.scale.setScalar(pop(ck)*1.3);cake.userData.fl.scale.y=1.5+Math.sin(t*20)*0.2;
    stick.visible=t<E.cake+1.2;stamp.visible=t>=E.cake+1.2;
    // 파티 모자
    if(!hats.length&&t>=E.song-0.2){[AGp,...off,H].forEach((p,i)=>hats.push(partyHat(p,[0xff6fa8,0x66ccff,0xffd84d,0x9ee6c1,0xff9f5a][i%5])))}
    hats.forEach((h,i)=>{h.visible=t>=E.song-0.2});
    if(t>=E.song){const k=Math.sin((t-E.song)*7);[AGp,...off,H].forEach((p,i)=>{p.userData.hip.position.y=0.8+Math.abs(Math.sin((t-E.song)*6+i))*0.08;setFace(p,true)});AGp.userData.arms[0].rotation.x=-2.5;AGp.userData.arms[1].rotation.x=-2.5}
    // 달력 넘김
    if(t>=E.song){const n=Math.min(365,1+Math.floor((t-E.song)/(4.2/36))*10);if(cal.userData.n!==n){cal.userData.n=n;drawCal(n)}}
    talk(AGp,3,['g2','g3'],t);talk(H,3,['s5'],t);
    if(t<at(3,'s5',-0.35)){setCam(C,[0.0,2.2,3.6],[0.0,1.3,-0.8],50)}
    else if(t<at(3,'g3',-0.15)){setCam(C,[-0.2,1.8,-0.7],[-0.9,1.5,1.1],44)}
    else if(t<E.cake+1.5){setCam(C,[0.8,2.0,2.4],[0.0,1.2,-0.8],42)}
    else if(t<E.chip){setCam(C,[0.2,2.4,4.6],[0.3,1.3,-0.5],54)}
    else{setCam(C,[0.0,2.6,5.2],[0.8,1.8,-1],56)}
    cut(fl,t,[at(3,'s5',-0.35),at(3,'g3',-0.15),E.cake+1.5,E.song,E.chip].filter(x=>t>=x).pop()??-9);
    chipX(ch,t,E.chip);
    caption(3,t);renderer.render(sc,C);
  };
};

// ================= 장면 5: 포격 → 반찬통(캐서롤) =================
// 세로 화면이라 깊이(z) 방향으로 배치: 아군 진지(카메라 쪽, z=+5) → 적 진지(멀리, z=-9)
S[4]=()=>{
  const E=EV(4),r=rng(2105);setSky('#bfe3f5','#f7ecd8');
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x7a8a5a,1.6));const d=new THREE.DirectionalLight(0xfff0d8,1.0);d.position.set(-6,10,8);sc.add(d);
  sc.fog=new THREE.Fog(0xe8f0e8,50,150);ground(sc,0xa8c984,300);
  for(let i=0;i<9;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(10+r()*7,6+r()*5,6),lamb(pick(r,[0x93b076,0x86a067,0x9cb87a])));h.position.set((i-4)*16+r()*5,0,-45-r()*15);sc.add(h)}
  const sb1=sandbags(sc,0,6.3,8,2);const sb2=sandbags(sc,0,-9.8,8,2);
  const cans=[];for(const [z,ry] of [[5.2,Math.PI],[-8.6,0]])for(let i=0;i<3;i++){const g=new THREE.Group();g.position.set(-1.8+i*1.8,0.5,z);g.rotation.y=ry;const c=cannonM(1.4,0.26);c.rotation.x=-0.3;g.add(c);sc.add(g);cans.push({g,side:z>0?0:1,i})}
  const AG=gen(rng(55),GEN);AG.position.set(2.6,0,7.2);AG.rotation.y=Math.PI;sc.add(AG);
  const H=hero(rng(31));H.position.set(1.2,0,7.0);H.rotation.y=Math.PI;sc.add(H);
  const fo=[];for(let i=0;i<5;i++){const p=sol(rng(40+i),FOE);setFace(p,false);p.position.set(-2.4+i*1.2,0,-10.8-(i%2)*1.0);sc.add(p);fo.push(p)}
  const F1=brows(soldier(rng(8),FOE),0.3);F1.position.set(0.3,0,-7.4);sc.add(F1);setFace(F1,false);
  const blasts=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshLambertMaterial({color:0xffb347,transparent:true,flatShading:true}));sc.add(m);blasts.push(m)}
  const shells=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,8),lamb(0x222226));sc.add(m);shells.push(m)}
  const foods=[0xff7a45,0xffd84d,0x8a5a3a,0x6fbf5a,0xff9f5a,0xf2e3c0];
  const mk=(cols)=>cols.map((c,i)=>{const t=tub([0xe23b3b,0x4a9ad4,0x6fbf5a][i%3],c);sc.add(t);t.visible=false;return t});
  const tubsA=mk([foods[0],foods[1],foods[2],foods[0],foods[1],foods[2]]),tubsB=mk([foods[3],foods[4],foods[5],foods[3],foods[4],foods[5]]);
  const hearts=sprinkleHearts(sc,6,r,{x:0.3,z:-7.0,w:0.8,col:'#ff8fb3',size:0.004});
  const ch=chip('Shells fired: 0 · Dishes exchanged: 1,240');ch.style.top='260px';const fl=div('flash');vig();
  const C=cam(50);
  const lx=i=>-1.8+(i%3)*1.8;
  return t=>{
    standPose(AG);standPose(H);fo.forEach(p=>{standPose(p)});standPose(F1);
    // 진짜 포격
    shells.forEach((m,i)=>{const s=E.fire+i*0.5,k=(t-s)/0.9;m.visible=k>=0&&k<1;if(m.visible){m.position.set(...arc([lx(i),1.1,4.0],[lx(i)*0.8,0.3,-10.0],k,3.5))}});
    blasts.forEach((m,i)=>{const s=E.fire+i*0.5+0.9,k=t-s;m.visible=k>0&&k<1.0;if(m.visible){m.position.set(lx(i)*0.8,0.5+k*1.2,-10.0);m.scale.setScalar(0.4+k*1.8);m.material.opacity=clamp01(1-k/1.0)*0.85}});
    fo.forEach((p,i)=>{if(t>=E.fire+0.9+i*0.1&&t<E.fire+3.2){p.userData.arms.forEach(a=>{a.rotation.x=-2.7});p.userData.hip.position.y=0.65}});
    cans.forEach(c=>{if(c.side===0){const k=t-E.fire-c.i*0.15;c.g.position.z=5.2+(k>0&&k<0.25?0.25*(1-k/0.25):0)}});
    if(t>=at(4,'s6',-0.1)){H.userData.arms[0].rotation.x=-2.0;H.userData.head.rotation.z=0.2}
    if(t>=at(4,'g5',0)){AG.userData.arms[1].rotation.x=-1.8;AG.userData.arms[1].rotation.z=0.2}
    // 반찬통 발사 (슬로모션 아크)
    tubsA.forEach((m,i)=>{const s=E.launch+i*0.28,k=(t-s)/1.9;if(k>=0&&k<1){m.visible=true;m.position.set(...arc([lx(i),1.0,4.2],[lx(i)*0.7+0.2,0.15,-7.6-(i%2)*0.7],ease(k),2.8));m.rotation.set(k*4,k*3,k*5);m.userData.lid.position.set(0,0.12,0)}
      else if(k>=1){m.visible=t<E.back+1.0;const kk=clamp01((t-s-1.9)/0.4);m.position.set(lx(i)*0.7+0.2,0.12,-7.6-(i%2)*0.7);m.rotation.set(0,0,0);m.userData.lid.position.set(0.15*kk,0.12+Math.sin(kk*3.14)*0.6,0);m.userData.lid.rotation.z=kk*3;m.userData.food.visible=true}
      else m.visible=false});
    if(t>=E.land+1.2){F1.userData.arms.forEach(a=>{a.rotation.x=-1.1});F1.userData.head.rotation.x=0.35;setFace(F1,true);tearDrops(F1,t,E.land+1.2)}
    updHearts(hearts,t,E.land+1.4,2.4,0.8);hearts.forEach(q=>{if(t<E.land+1.4)q.h.visible=false});
    // 되돌려 보내기 (카메라 쪽으로 날아옴)
    tubsB.forEach((m,i)=>{const s=E.back+i*0.25,k=(t-s)/1.4;if(k>=0&&k<1){m.visible=true;m.userData.food.visible=true;m.userData.lid.position.set(0,0.12,0);m.position.set(...arc([lx(i)*0.7,1.0,-7.8],[lx(i)*0.9,0.15,3.6+(i%2)*0.6],ease(k),2.4));m.rotation.set(k*3,k*4,0)}
      else if(k>=1){m.visible=true;const kk=clamp01((t-s-1.4)/0.35);m.position.set(lx(i)*0.9,0.12,3.6+(i%2)*0.6);m.rotation.set(0,0,0);m.userData.lid.position.set(0.1*kk,0.12+Math.sin(kk*3.14)*0.5,0);m.userData.food.visible=true}
      else m.visible=false});
    talk(H,4,['s6'],t);talk(AG,4,['g4','g5'],t);talk(F1,4,['f2','f3'],t);
    if(t<at(4,'s6',-0.3)){const k=clamp01((t-E.fire)/2);setCam(C,[0.6,3.4,10.8],[0,1.5,-5.5],50);if(t>=E.fire&&t<E.fire+1.8){C.position.y+=Math.sin(t*50)*0.05}}
    else if(t<E.launch){setCam(C,[1.4,1.7,3.6],[1.9,1.5,7.0],40)}
    else if(t<E.land-0.2){const k=(t-E.launch)/1.9;setCam(C,[0.2,3.0,10.0-k*4],[0,1.6,-3-k*2],50)}
    else if(t<E.back-0.1){setCam(C,[1.4,1.5,-4.4],[0.3,0.95,-7.5],42)}
    else if(t<E.land2-0.1){setCam(C,[0,2.3,9.6],[0,1.3,-2.5],52)}
    else if(t<at(4,'f3',-0.1)){setCam(C,[1.6,1.9,8.8],[1.9,1.2,6.4],44)}
    else if(t<at(4,'n5',-0.2)){setCam(C,[-1.0,1.5,-4.4],[0.2,1.0,-7.6],38)}
    else{const k=clamp01((t-at(4,'n5',-0.2))/3);setCam(C,[5.5+k*2,4.2+k*2,9.5+k*2],[0,1.2,-2.5],50)}
    cut(fl,t,[at(4,'s6',-0.3),E.launch,E.land-0.2,E.back-0.1,E.land2-0.1,at(4,'f3',-0.1),at(4,'n5',-0.2)].filter(x=>t>=x).pop()??-9);
    const cnt=Math.round(1240*clamp01((t-E.chip)/1.4));ch.textContent='Shells fired: 0 · Dishes exchanged: '+fmt(cnt);chipX(ch,t,E.chip);
    caption(4,t);renderer.render(sc,C);
  };
};

// ================= 장면 6: 부탁 · 일기 =================
S[5]=()=>{
  const E=EV(5),r=rng(2106);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x6a7a5a,1.5));const d=new THREE.DirectionalLight(0xfff0d8,1.0);d.position.set(-4,9,8);sc.add(d);
  ground(sc,0xa8c984,400);
  // --- A1: 국경 (x=0) 부탁
  const EGa=gen(rng(77),ENEMYG);EGa.position.set(0,0,-0.65);sc.add(EGa);
  const AGa=gen(rng(55),GEN);AGa.position.set(0,0,0.65);AGa.rotation.y=Math.PI;sc.add(AGa);
  const clip=box(0.3,0.4,0.03,0xf0e0b0,0,-0.58,0.12);EGa.userData.arms[0].add(clip);
  sc.add(box(0.2,3.2,12,0x9a92b8,-3.5,1.6,0));
  // --- B: 밤 경계 (x=30)
  const BX=30;sc.add(box(10,4.2,0.4,0x8a82b8,BX,2.1,-3));sc.add(box(2.4,3.0,0.5,0x6a4a38,BX,1.5,-2.75));
  const moon=glowSprite('rgba(255,250,210,1)',5);moon.position.set(BX+3,5.8,-6);sc.add(moon);
  const gd=[-1.6,0,1.6].map((x,i)=>{const p=sol(rng(50+i),ALLY);setFace(p,false);p.position.set(BX+x,0,-0.4);p.rotation.y=Math.PI;sc.add(p);return p});
  const thermos=cyl(0.07,0.26,0xe23b3b);gd[1].userData.arms[1].add(thermos);thermos.position.set(0,-0.6,0.05);
  const zs=zzz(sc);
  // --- C: 벽 페인트 (x=60)
  const CX=60;sc.add(box(9,3.6,0.3,0x7c74b8,CX,1.8,-3));
  const paint=new THREE.Mesh(new THREE.PlaneGeometry(1,1.6),new THREE.MeshLambertMaterial({color:0xffc2d6}));paint.position.set(CX-4.5,1.2,-2.83);sc.add(paint);
  const pt=[-2.5,0,2.5].map((x,i)=>{const p=sol(rng(60+i),ALLY);p.position.set(CX+x,0,-1.6);sc.add(p);const rl=box(0.28,0.12,0.12,0xffc2d6);p.userData.arms[1].add(rl);rl.position.set(0,-0.55,0.1);return p});
  // --- D: 일기 분할 (위 x=100, 아래 x=130)
  const TX=100,BX2=130;
  sc.add(box(9,0.1,6,0xd8c6a2,TX,0.03,0));sc.add(box(9,0.1,6,0xd8c6a2,BX2,0.03,0));sc.add(box(7,4,0.2,0x4a4a66,TX,2,-2.4));sc.add(box(7,4,0.2,0x3a4a6a,BX2,2,-2.4));
  const desk=table(sc,TX,-0.6,1.8,0.8,0x7a5a3c);const diary=box(0.5,0.05,0.38,0xfff6dc,TX,0.93,-0.55);sc.add(diary);
  const lamp=box(0.1,0.5,0.1,0x444444,TX+0.6,1.15,-0.8);sc.add(lamp);const lglow=glowSprite('rgba(255,236,150,1)',1.6);lglow.position.set(TX+0.6,1.5,-0.7);sc.add(lglow);
  const Gt=gen(rng(55),GEN);Gt.position.set(TX,0,0.2);Gt.rotation.y=Math.PI;sc.add(Gt);const chr=chair(sc,TX,0.25,0);
  const bed=new THREE.Group();bed.add(box(1.4,0.4,2.6,0x6a5a8a,0,0.2,0));bed.add(box(1.3,0.14,2.4,0xffffff,0,0.45,0));bed.add(box(0.9,0.12,0.5,0xffffff,0,0.58,-1.0));bed.position.set(BX2,0,-0.5);sc.add(bed);
  const Ge=gen(rng(77),ENEMYG);Ge.rotation.order='YXZ';Ge.rotation.x=-Math.PI/2;Ge.position.set(BX2,0.72,0.6);sc.add(Ge);
  const blk=box(1.3,0.5,1.5,0x9a92d8,BX2,0.88,0.45);sc.add(blk);
  const thk=bubF(Ge,'Thank you…',{y:0.6,size:0.0022});Ge.remove(thk);sc.add(thk);
  const tag1=div('who3','OUR GENERAL'),tag2=div('who3','ENEMY GENERAL');tag1.style.top='40px';tag2.style.top='1000px';const sl=div('splitl');
  const chA=chip('Hurt feelings: 87%');chA.style.top='130px';const chB=chip('Unsaid thank-yous: 87');chB.style.top='1090px';
  const ch=chip('Enemy facilities repaired: 100%');ch.style.top='260px';const fl=div('flash');vig();
  const C=cam(44),C2=cam(40,W/(H/2)),C3=cam(40,W/(H/2));
  return t=>{
    const sp=t>=E.split;
    [EGa,AGa,Gt].forEach(standPose);standPose(Ge);Ge.rotation.x=-Math.PI/2;gd.forEach(standPose);pt.forEach(standPose);
    // A1
    EGa.userData.head.rotation.x=0.25;EGa.userData.arms[0].rotation.x=-1.2;EGa.userData.hip.rotation.x=0.12;setFace(EGa,false);
    setFace(AGa,true);const sw1=t>=at(5,'e2',3.3);
    talk(EGa,5,['e2'],t);talk(AGa,5,['g6','g7'],t);
    if(t>=at(5,'g6',-0.1)&&t<at(5,'g6',1.5)){AGa.userData.arms[1].rotation.x=-0.7;AGa.userData.hip.position.y=0.8+Math.abs(Math.sin(t*14))*0.02;AGa.userData.arms[1].rotation.z=0.3+Math.sin(t*20)*0.05}
    // B
    gd.forEach((p,i)=>{p.userData.head.rotation.x=0.2+0.1*Math.sin(t*2+i);p.userData.head.rotation.z=0.12*Math.sin(t*1.3+i)});gd[1].userData.arms[1].rotation.x=-1.0;
    updZ(zs,t,BX+1.7,2.5,-0.2,1.0);
    // C
    pt.forEach((p,i)=>{const k=Math.sin(t*5+i*1.5);p.userData.arms[1].rotation.x=-2.2+0.3*k;p.userData.arms[0].rotation.x=-0.4;p.userData.hip.position.y=0.8});
    {const k=clamp01((t-E.paint)/1.7);paint.scale.set(0.1+k*8,1,1);paint.position.x=CX-4.5+0.05+k*4}
    // D
    sitPose(Gt);Gt.position.y=0.0;Gt.userData.hip.position.y=0.56;setFace(Gt,false);Gt.userData.arms[1].rotation.x=-1.0+Math.sin(t*6)*0.05;Gt.userData.arms[0].rotation.x=-1.0;Gt.userData.head.rotation.x=0.3;
    Ge.position.y=0.72;Ge.rotation.z=Math.sin(t*2.2)*0.06;setFace(Ge,false);Ge.userData.head.rotation.x=0;
    {const bb=Ge.userData;}
    thk.position.set(BX2,1.2,-1.0);scaleBubble(thk,sp&&t>=at(5,'e3',0.6)?pop(((t-at(5,'e3',0.6))%1.6)/0.3)*(1):0);
    talk(Gt,5,['g8'],t);talk(Ge,5,['e3'],t);
    sl.style.display=tag1.style.display=tag2.style.display=sp?'':'none';
    chipX(ch,t,E.chip,E.split);chipX(chA,t,E.chipA);chipX(chB,t,E.chipB);if(!sp){chA.style.opacity=0;chB.style.opacity=0}
    // 하늘색: 밤 장면
    const night=(t>=at(5,'g6',-0.3)&&t<at(5,'g7',-0.3))||sp;setSky(night?'#1f2a55':'#bfe3f5',night?'#46528a':'#f7ecd8');
    if(sp){
      setCam(C2,[TX-0.6,1.9,-2.1],[TX,1.3,0.2],46);C2.aspect=W/(H/2);C2.updateProjectionMatrix();
      setCam(C3,[BX2+1.5,2.5,1.9],[BX2,0.8,-0.6],46);C3.aspect=W/(H/2);C3.updateProjectionMatrix();
      renderer.setScissorTest(true);
      renderer.setViewport(0,H/2,W,H/2);renderer.setScissor(0,H/2,W,H/2);renderer.render(sc,C2);
      renderer.setViewport(0,0,W,H/2);renderer.setScissor(0,0,W,H/2);renderer.render(sc,C3);
      renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);
    }else{
      if(t<at(5,'g6',-0.3)){const k=clamp01(t/4.5);setCam(C,[5.2-k*0.4,1.75,0.3],[0,1.6,0],44)}
      else if(t<at(5,'g7',-0.3)){setCam(C,[BX,1.7,5.5],[BX,1.5,-1],48)}
      else{setCam(C,[CX-1.5,1.9,2.4],[CX-0.5,1.5,-2.5],50)}
      cut(fl,t,[at(5,'g6',-0.3),at(5,'g7',-0.3)].filter(x=>t>=x).pop()??-9);
      renderer.render(sc,C);
    }
    caption(5,t);
  };
};

// ================= 장면 7: 평화 회담 · 엔딩 =================
S[6]=()=>{
  const E=EV(6),r=rng(2107);setSky('#cfe9f6','#fbf1dc');
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x7a8a5a,1.6));const d=new THREE.DirectionalLight(0xfff0d8,1.0);d.position.set(-5,10,6);sc.add(d);
  sc.fog=new THREE.Fog(0xf0f0e8,40,130);ground(sc,0xa8c984,300);
  for(let i=0;i<9;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(10+r()*7,6+r()*5,6),lamb(pick(r,[0x93b076,0x86a067,0x9cb87a])));h.position.set((i-4)*16+r()*5,0,-50-r()*15);sc.add(h)}
  const tb=table(sc,0,0,1.5,0.6,0xb08a60);
  const flagp=cyl(0.02,0.9,0xdddddd,0,1.3,0);sc.add(flagp);const fp=box(0.5,0.32,0.02,0xffffff,0.26,1.6,0);sc.add(fp);
  const AG=gen(rng(55),GEN);AG.position.set(0,0,0.95);AG.rotation.y=Math.PI;sc.add(AG);
  const EG=gen(rng(77),ENEMYG);EG.position.set(0,0,-0.95);sc.add(EG);
  const H=hero(rng(31));H.position.set(-0.9,0,1.9);H.rotation.y=Math.PI;sc.add(H);const F1=brows(soldier(rng(8),FOE),0.3);F1.position.set(0.9,0,-1.9);sc.add(F1);setFace(F1,false);
  const tA=tub(0xe23b3b,0xff7a45);tA.userData.food.visible=true;sc.add(tA);const tB=tub(0x6fbf5a,0xffd84d);tB.userData.food.visible=true;sc.add(tB);
  // 피크닉 군중
  const crowd=[];for(let i=0;i<40;i++){const side=i%2;const a=(i/40)*Math.PI*2,rr=3.4+(i%3)*1.1;const p=sol(r,side?FOE:ALLY);sc.add(p);const tx=Math.cos(a)*rr,tz=Math.sin(a)*rr*0.9;crowd.push({p,tx,tz,sx:tx*3,sz:tz*3,d:r()*0.8})}
  const dishes=[];for(let i=0;i<10;i++){const a=i/10*6.28;const t2=tub([0xe23b3b,0x4a9ad4,0x6fbf5a][i%3],[0xff7a45,0xffd84d,0x8a5a3a,0x6fbf5a][i%4]);t2.userData.food.visible=true;t2.position.set(Math.cos(a)*2.4,0.12,Math.sin(a)*2.2);t2.visible=false;sc.add(t2);dishes.push(t2)}
  const hearts=sprinkleHearts(sc,8,r,{x:0,z:0,w:3,col:'#ff8fb3',size:0.005});
  const ch=chip('Hurt feelings: 87% → 0%');ch.style.top='260px';const fl=div('flash');vig();
  const e1=div('endbig out','Five years in.<br>Zero casualties.<br>Nobody has ever<br>returned a dish empty.');e1.style.fontSize='80px';e1.style.top='260px';const e2=div('endsub out','Which type goes to war next?');e2.style.top='880px';
  const C=cam(44);
  return t=>{
    standPose(AG);standPose(EG);standPose(H);standPose(F1);
    EG.userData.head.rotation.x=0.3;EG.userData.hip.rotation.x=0.1;setFace(EG,false);setFace(AG,false);
    if(t>=E.tear){tearDrops(AG,t,E.tear);AG.userData.hip.position.y=0.8+Math.sin(t*14)*0.015;AG.userData.arms[1].rotation.x=-1.9;AG.userData.arms[1].rotation.z=0.5;setFace(AG,false);AG.userData.head.rotation.x=0.25}
    if(t>=E.offer){const k=ease(clamp01((t-E.offer)/0.4));AG.userData.arms[0].rotation.x=-1.4*k;EG.userData.arms[0].rotation.x=-1.4*k;EG.userData.arms[1].rotation.x=-0.2;if(t>=E.offer+0.4){setFace(AG,true);setFace(EG,true)}}
    tA.visible=t>=E.offer;tB.visible=t>=E.offer;
    {const P=new THREE.Vector3(),Q=new THREE.Vector3();const k=ease(clamp01((t-E.offer)/0.4));tA.position.set(0.12,1.12,0.95-0.2-k*0.5+0.5*(1-k)*0);tA.position.set(0.15,0.95+k*0.0,0.4+(1-k)*0.5);tB.position.set(-0.15,0.95,-0.4-(1-k)*0.5)}
    talk(EG,6,['e4','e5'],t);talk(AG,6,['g9','g10'],t);
    // 군중
    const gk=E.end-0.3;crowd.forEach(q=>{const k=ease(clamp01((t-gk-q.d)/1.6));q.p.visible=t>=gk;q.p.position.set(q.sx+(q.tx-q.sx)*k,0,q.sz+(q.tz-q.sz)*k);q.p.rotation.y=Math.atan2(-q.p.position.x,-q.p.position.z);if(k<1){walkPose(q.p,t*6+q.d*9,0.3)}else{sitPose(q.p);q.p.position.y=-0.3;setFace(q.p,true)}});
    dishes.forEach(m=>m.visible=t>=gk+1.4);
    updHearts(hearts,t,E.end+0.5,0.8,2.4);hearts.forEach(q=>{if(t<E.end+0.5)q.h.visible=false});
    const P=headPos(AG);
    if(t<at(6,'e4',-0.1)+1.9){setCam(C,[1.5,1.8,2.3],[0,1.65,-0.8],38)}
    else if(t<at(6,'e5',-0.2)){setCam(C,[-1.5,1.75,-1.5],[0,1.65,0.9],36)}
    else if(t<E.offer-0.3){setCam(C,[1.5,1.8,-1.6],[0,1.65,0.8],36)}
    else if(t<E.end-0.4){setCam(C,[3.6,1.5,0.1],[0,1.0,0],42)}
    else{const k=ease(clamp01((t-E.end)/4));setCam(C,[0,5.5+k*3,9+k*3],[0,0.6,-0.6],52)}
    cut(fl,t,[at(6,'e4',-0.1)+1.9,at(6,'e5',-0.2),E.offer-0.3,E.end-0.4].filter(x=>t>=x).pop()??-9);
    chipX(ch,t,E.chip,E.end);
    const eo=t>=E.end;popEl(e1,t,E.end);popEl(e2,t,E.sub);if(!eo)e1.style.opacity=0;if(t<E.sub)e2.style.opacity=0;
    if(!eo)caption(6,t);else{const c=ui.querySelector('.cap');if(c)c.style.opacity=0}
    renderer.render(sc,C);
  };
};
