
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
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#a9b6ff;color:#1e2650">INTJ × WAR</div><div class="title1 out" style="top:300px;font-size:104px;letter-spacing:-3px">What if everyone</div><div class="title2 out" style="color:${C_T};top:420px;font-size:170px;letter-spacing:-5px">was INTJ…</div><div class="title3 out" style="top:640px;font-size:88px">and a war broke out?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
function titleAnim(E,t,TA){const out=clamp01((t-TA+0.25)/0.25),os=1-out;const [tag,t1,t2,t3]=E;
  tag.style.transform=`translateX(-50%) scale(${pop(t/0.3)*os})`;tag.style.opacity=os;
  [[t1,0.05],[t2,0.15],[t3,0.25]].forEach(([e,d])=>{e.style.transform=`scale(${pop((t-d)/0.3)*os})`;e.style.opacity=clamp01((t-d)/0.1)*os})}

// ---------- 전장 (1장면) ----------
function battlefield(r){const sc=new THREE.Scene();
  sc.add(new THREE.HemisphereLight(0xfff0dc,0x7a6a50,1.5));const d=new THREE.DirectionalLight(0xffd9b0,1.1);d.position.set(-8,10,6);sc.add(d);
  sc.fog=new THREE.Fog(0xf0d2b0,40,110);
  ground(sc,0x9fb46e,400);
  for(let i=0;i<9;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(10+r()*7,6+r()*5,6),lamb(pick(r,[0x93a86e,0x86a067,0x9cb07a])));h.position.set((i-4)*15+r()*5,0,-50-r()*15);sc.add(h)}
  // 적 기지: 나무 방벽 + 포구 + 대포
  const wall=new THREE.Mesh(new THREE.BoxGeometry(40,1.7,0.7),lamb(0xb08a55));wall.position.set(0,0.85,-10);sc.add(wall);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(40,0.12,0.9),lamb(0x8a6a40));cap.position.set(0,1.76,-10);sc.add(cap);
  const cans=[];for(let i=0;i<9;i++){const x=(i-4)*4.2;const h=new THREE.Mesh(new THREE.CircleGeometry(0.32,16),basic(0x1a1612));h.position.set(x,0.95,-9.64);sc.add(h);
    const c=cannonM(1.2,0.22);c.position.set(x,0.95,-10.4);sc.add(c);cans.push(c)}
  const army=[];for(let row=0;row<7;row++)for(let col=0;col<17;col++){const p=sol(r,FOE);const x=(col-8)*1.15+(row%2)*0.4,z=-11.2-row*1.15;if((Math.abs(x-2.2)<1||Math.abs(x-5.4)<1.4)&&row<1)continue;p.position.set(x,0,z);sc.add(p);army.push(p)}
  const pf=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.0,1.4),lamb(0x8a6a40));pf.position.set(2.2,0.5,-11.0);sc.add(pf);
  const EG=gen(rng(77),ENEMYG);EG.position.set(2.2,1.0,-11.0);sc.add(EG);
  tower(sc,-7,-12.5);tower(sc,9,-13);flag(sc,4.5,-11.5,0x7c74b8,5,1.6);
  // 정면 방어선: 철조망 3겹 + 대전차 장애물 + 지뢰 표지
  for(const z of[-7.6,-6.0,-4.4])wire(sc,z,38);
  for(let i=0;i<16;i++)hedgehog(sc,(i-7.5)*2.4+(r()-0.5),-2.5-r()*5.5,0.9+r()*0.3);
  for(let i=0;i<7;i++){const s=new THREE.Group();const p=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.7,0.05),lamb(0x6b5238));p.position.y=0.35;s.add(p);const b=textPlane('MINES',0.55,0.28,{bg:'#ffcc33',fg:'#c0201a',fs:120});b.position.y=0.7;s.add(b);s.position.set((i-3)*5.1+1.3,0,-3.0-(i%3)*1.4);sc.add(s)}
  // 포 사거리 끝 빨간 선
  const rl=new THREE.Mesh(new THREE.PlaneGeometry(44,0.18),basic(0xe23b3b));rl.rotation.x=-Math.PI/2;rl.position.set(0,0.02,0.4);sc.add(rl);
  for(const x of[-9,0.6,9]){const tx=textPlane('CANNON RANGE',3.0,0.5,{fg:'#d8322c',fs:150});tx.rotation.x=-Math.PI/2;tx.rotation.z=Math.PI;tx.position.set(x,0.025,-0.05);sc.add(tx)}
  // 아군 대군 (돌격 → 선 1m 앞에서 정지)
  const al=[];for(let row=0;row<11;row++)for(let col=0;col<17;col++){const x=(col-8)*1.12+(row%2)*0.35,z=1.4+row*1.2;if(row<3&&x>-4.8&&x<-0.6)continue;const p=sol(r,ALLY);p.rotation.y=Math.PI;sc.add(p);al.push({p,x,z,ph:r()*6,row})}
  const AG=gen(rng(55),GEN);AG.position.set(-1.6,0,2.0);AG.rotation.y=Math.PI;sc.add(AG);
  const MT=mapTable(sc,-3.4,2.3,Math.PI*0.5);MT.userData.pin.visible=false;
  const ET=mapTable(sc,5.4,-10.9,Math.PI);ET.userData.pin.visible=false;
  const sm=[smokeCol(sc,-14,-30,16,1.1),smokeCol(sc,6,-38,18,1.2),smokeCol(sc,20,-26,14,1)];
  const blasts=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshLambertMaterial({color:0x8a827a,transparent:true,flatShading:true}));sc.add(m);blasts.push(m)}
  return {sc,army,EG,AG,al,MT,ET,sm,blasts,cans}}

S[0]=()=>{
  const E=EV(0),r=rng(1401);setSky('#f2b98c','#f6dcc0');
  const B=battlefield(r);const C=cam(50),C2=cam(42,W/(H/2)),C3=cam(42,W/(H/2));
  const T=titleUI();const fl=div('flash');vig();
  const ch1=chip('Stopped: 1 m outside cannon range');const ch2=chip('Frontal assault success rate: 0.3%');const ch3=chip('Estimated time: 10 min');
  const sl=div('splitl');const w1=div('who3','OUR GENERAL');w1.style.top='40px';const w2=div('who3','ENEMY GENERAL');w2.style.top='1000px';
  const TH=E.halt,TA=2.6,TB=4.3;const VR=3.3;
  return t=>{
    // 아군 돌격
    B.al.forEach(q=>{const zz=q.z+Math.max(0,TH-t)*VR;q.p.position.set(q.x,0,zz);if(t<TH){runPose(q.p,t*10+q.ph);aim(q.p)}else{q.p.userData.hip.rotation.x=0;standPose(q.p);aim(q.p)}});
    const ag=B.AG;ag.position.z=2.0+Math.max(0,TH-t)*VR;if(t<TH){walkPose(ag,t*10,0.7)}else{standPose(ag)}
    const eg=B.EG;standPose(eg);binocUp(eg,1);
    if(t>=TH)binocUp(ag,t<E.wide?1:0);else noBino(ag);
    if(t>=E.wide){standPose(ag);noBino(ag);if(t>=E.pin-0.6){const a=ag.userData.arms[1];a.rotation.x=-0.9;}}
    B.sm.forEach(s=>updSmoke(s,t));
    E.booms.forEach((b0,i)=>{const m=B.blasts[i];const k=t-b0;m.visible=k>0&&k<1.6;if(m.visible){m.position.set(-8+i*5.5,0.5+k*1.5,-16-i*3);m.scale.setScalar(0.5+k*2.2);m.material.opacity=clamp01(1-k/1.6)*0.8}});
    pinDrop(B.MT,t,E.pin);pinDrop(B.ET,t,E.epin);B.MT.visible=t>=TH;
    titleAnim(T,t,TA);
    let split=false;
    if(t<TA){const k=t/TA;C.fov=50;C.updateProjectionMatrix();C.position.set(5,10-k*1.5,-24+k*2);C.lookAt(0,0,6)}
    else if(t<TB){setCam(C,[2.9,3.25,-8.0],[2.2,2.85,-11],42)}
    else if(t<TH+0.75){const k=ease((t-TB)/(TH+0.75-TB));setCam(C,[16-k*2,9,6],[0,0,0+k*2],46)}
    else if(t<E.scan){setCam(C,[0.9,1.55,-3.1],[0.6,0.5,1.6],50)}
    else if(t<E.split){const k=ease((t-E.scan)/(E.split-E.scan));setCam(C,[0,2.6,0.7],[-7+14*k,0.8,-8],50)}
    else if(t<E.wide){split=true}
    else if(t<E.pin-0.55){const k=(t-E.wide)/4;setCam(C,[0.5,5.5,16-k],[0,1,-8],48)}
    else if(t<E.epin){setCam(C,[-3.0,2.7,3.5],[-3.4,0.95,2.3],46)}
    else if(t<E.epin+0.9){setCam(C,[5.5,3.0,-12.6],[5.4,0.95,-10.9],46)}
    else{const k=(t-E.epin-0.9)/6;setCam(C,[-18+k*3,12,10],[0,0,-3],46)}
    cut(fl,t,[TA,TB,TH+0.75,E.scan,E.split,E.wide,E.pin-0.55,E.epin,E.epin+0.9].filter(x=>t>=x).pop()??-9);
    chipX(ch1,t,E.line,E.scan);chipX(ch2,t,E.scan+0.5,E.split);chipX(ch3,t,E.chipT,E.epin+0.9);
    sl.style.display=w1.style.display=w2.style.display=split?'':'none';
    if(split){
      setCam(C2,[-1.45,2.15,0.4],[-1.6,1.9,2.0],40);C2.aspect=W/(H/2);C2.updateProjectionMatrix();
      setCam(C3,[2.05,3.15,-9.4],[2.2,2.8,-11.0],40);C3.aspect=W/(H/2);C3.updateProjectionMatrix();
      talk(ag,0,['h2'],t);talk(eg,0,['h2'],t);
      renderer.setScissorTest(true);
      renderer.setViewport(0,H/2,W,H/2);renderer.setScissor(0,H/2,W,H/2);renderer.render(B.sc,C2);
      renderer.setViewport(0,0,W,H/2);renderer.setScissor(0,0,W,H/2);renderer.render(B.sc,C3);
      renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);
    }else{talk(ag,0,['g3'],t);talk(eg,0,[],t);renderer.render(B.sc,C)}
    caption(0,t);
  };
};

// ---------- 숲 다과회 (2장면) ----------
S[1]=()=>{
  const E=EV(1),r=rng(1402);setSky('#a9d3f2','#e6f2ea');
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x6a8a5a,1.6));const d=new THREE.DirectionalLight(0xfff2dc,0.8);d.position.set(4,9,5);sc.add(d);
  sc.fog=new THREE.Fog(0xdcebe0,18,60);ground(sc,0x8fbf6a,200);
  for(let i=0;i<46;i++){const x=(r()-0.5)*34,z=-12-r()*22;tree(sc,x,z,1.6+r()*0.8,pick(r,[0x5f9a52,0x6aa65a,0x4f8a48]))}
  for(let i=0;i<14;i++){const x=(i%2?1:-1)*(5+r()*9),z=-6+r()*16;tree(sc,x,z,1.7+r()*0.6,pick(r,[0x5f9a52,0x6aa65a]))}
  // 긴 테이블: 적군(보라)은 뒤에 앉고, 앞쪽엔 아군 몫 빈 의자 + 찻잔
  const tb=table(sc,0,-4,12,1.2,0x9a7652);const tops=[];
  const foes=[];for(let i=0;i<9;i++){const x=-5.2+i*1.3;chair(sc,x,-4.95,0);const p=sol(r,FOE);sitPose(p);p.position.set(x,-0.25,-4.95);sc.add(p);foes.push(p);
    const c=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.12,12),lamb(0xffffff));c.position.set(x,0.96,-4.35);sc.add(c);
    chair(sc,x,-3.05,Math.PI);const c2=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.12,12),lamb(0xffffff));c2.position.set(x,0.96,-3.65);sc.add(c2)}
  const sign=new THREE.Group();const sp=new THREE.Mesh(new THREE.BoxGeometry(0.08,1.4,0.08),lamb(0x6b5238));sp.position.y=0.7;sign.add(sp);
  const sb2=textPlane('WELCOME, ALLIES  ·  ETA 2:14',2.8,0.5,{bg:'#fff8e6',fg:'#4a3a20',fs:96});sb2.position.y=1.45;sign.add(sb2);sign.position.set(-6.9,0,-3.4);sign.rotation.y=0.35;sc.add(sign);
  // 오른쪽 두 번째 테이블(2소대)
  table(sc,10.5,-6,5,1.1,0x9a7652);for(let i=0;i<4;i++){const p=sol(r,FOE);sitPose(p);p.position.set(8.8+i*1.15,-0.25,-6.9);sc.add(p);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.12,12),lamb(0xffffff));c.position.set(8.8+i*1.15,0.96,-6.35);sc.add(c)}
  // 덤불
  const bush=[];for(const [x,s] of [[-1.6,1.6],[1.6,1.6],[-0.2,1.3]]){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(1,0),lamb(0x5a9a4a));b.scale.set(s,s*0.9,s*0.6);b.position.set(x,1.0,1.2);sc.add(b);bush.push({b,x})}
  // 아군
  const AG=gen(rng(55),GEN);AG.rotation.y=Math.PI;sc.add(AG);const MP=paper('#f4efe0',null,0.62,0.44);const mpt=new THREE.MeshLambertMaterial({map:mapTex(),side:THREE.DoubleSide});MP.material=mpt;holdIn(AG,MP,1,-0.2,-0.6,0.25);MP.rotation.set(-0.3,Math.PI,0);
  const halves=[0,1].map(i=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(0.31,0.44),mpt);sc.add(m);m.visible=false;return m});
  const al=[];for(let i=0;i<8;i++){const p=sol(r,ALLY);p.rotation.y=Math.PI;sc.add(p);al.push({p,x:-3+(i%4)*1.5+(i>3?0.7:0),z:3.6+Math.floor(i/4)*1.3})}
  const S1=al[1].p;
  const spk=foes[4];
  const C=cam(50);const fl=div('flash');vig();
  const rate=chip('');rate.style.top='300px';const cups=chip('Teacups ready: 312 (our headcount)');cups.style.top='200px';
  return t=>{
    const walkEnd=E.bush+0.3;const adv=Math.min(t,walkEnd);
    AG.position.set(-1.0,0,3.0-adv*0.6);if(t<walkEnd){walkPose(AG,t*7,0.5)}else standPose(AG);
    al.forEach((q,i)=>{q.p.position.set(q.x,0,q.z-adv*0.6);if(t<walkEnd)walkPose(q.p,t*7+i,0.5);else{standPose(q.p);aim(q.p)}});
    // 덤불 헤치기
    bush.forEach(q=>{const k=ease((t-E.bush)/0.5);q.b.position.x=q.x+Math.sign(q.x||1)*k*2.2;q.b.rotation.z=-Math.sign(q.x||1)*k*0.5});
    foes.forEach((p,i)=>{sitPose(p);const u=p.userData;if(i===4&&t>=E.sip&&t<E.sip+1.2){u.arms[1].rotation.x=-1.9}else u.arms[1].rotation.x=-0.9});
    // 적 병사(말하는 이) 2장면 후반엔 일어나 오른쪽을 가리킴
    if(t>=E.turn){standPose(spk);spk.position.set(spk.position.x,0,-4.95);const a=spk.userData.arms[1];a.rotation.x=-1.6;a.rotation.z=0;spk.rotation.y=Math.PI*0.42}
    talk(spk,1,['f1','f2'],t);talk(S1.userData?S1:S1,1,['s1'],t);
    if(t>=E.point&&t<E.turn){const a=S1.userData.arms[1];a.rotation.x=-1.5;a.rotation.z=-0.9}
    // 지도 찢기
    const tr=t>=E.tear;MP.visible=!tr;halves.forEach((m,i)=>{m.visible=tr;if(tr){const k=t-E.tear;const P=headPos(AG,-0.55);m.position.set(P.x+(i?0.25:-0.25)+(i?1:-1)*k*0.6,P.y-k*k*2.2+k*0.8,P.z-0.4);m.rotation.set(-0.4+k*2,(i?1:-1)*k*3,(i?1:-1)*k*2)}});
    if(t>=E.q){AG.userData.head.rotation.z=0.15}
    if(t>=E.tear-0.4&&t<E.tear+0.2){AG.userData.arms[0].rotation.x=-1.2;AG.userData.arms[1].rotation.x=-1.2}
    let cc;
    if(t<E.bush){const k=t/E.bush;setCam(C,[-1.9,3.0,6.6-k*0.6],[-0.6,1.5,-4],50)}
    else if(t<E.cups+0.3+0.35){const k=ease((t-E.bush)/1.4);setCam(C,[-0.6,2.2,3.6-k*1.0],[0,1.2,-4.6],50)}
    else if(t<LEAD+LN(1,'s1')[0]-0.15){setCam(C,[0.0,1.65,-1.3],[0.0,1.25,-5.2],50)}
    else if(t<E.turn){setCam(C,[0.4,1.75,-5.8],[-1.0,1.3,2.2],50)}
    else if(t<LEAD+LN(1,'n3')[0]-0.15){setCam(C,[-2.8,2.7,-9.0],[5,1.0,-4],52)}
    else{const P=headPos(AG,0);setCam(C,[P.x+0.3,P.y+0.15,P.z-2.9],[P.x,P.y-0.2,P.z],48)}
    cut(fl,t,[E.bush,E.cups+0.65,LEAD+LN(1,'s1')[0]-0.15,E.turn,LEAD+LN(1,'n3')[0]-0.15].filter(x=>t>=x).pop()??-9);
    rate.innerHTML=t<E.q-2.6?"General's rating of enemy: <b style='color:#e23b3b'>D-</b>":"General's rating of enemy: <b>…?</b>";
    chipX(rate,t,E.rateD);if(t>=E.q-2.6&&t<E.q-2.3)rate.style.transform='translateX(-50%) scale(1.12)';
    chipX(cups,t,E.cups);
    caption(1,t);renderer.render(sc,C);
  };
};

// ---------- 작전 텐트 → 혼자 출격 (3장면) ----------
S[2]=()=>{
  const E=EV(2),r=rng(1403);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff0d0,0x5a4a30,1.3));const sun=new THREE.SpotLight(0xffe2a0,8,12,0.5,0.6,1);sun.position.set(-1,5,1);sun.target.position.set(0,0.9,0);sc.add(sun);sc.add(sun.target);
  const wm=lamb(0xb9a27a);for(const [w,h,x,z,ry] of [[10,5,0,-3,0],[10,5,-3.5,0,Math.PI/2],[10,5,3.5,0,-Math.PI/2]]){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.1),wm);m.position.set(x,2.5,z);m.rotation.y=ry;sc.add(m)}
  ground(sc,0x8a7a5a,40);
  const MT=mapTable(sc,0,0,0);MT.userData.pin.visible=false;
  const G=gen(rng(55),GEN);G.position.set(0.75,0,-0.95);G.rotation.y=-0.45;sc.add(G);
  const S2=sol(rng(13),ALLY);S2.position.set(-0.8,0,-0.8);S2.rotation.y=0.5;sc.add(S2);
  const S3=sol(rng(14),ALLY);S3.position.set(-1.3,0,-1.8);S3.rotation.y=0.7;sc.add(S3);
  // 바깥: 탱크 두 대 + 1인 텐트들
  const so=new THREE.Scene();so.add(new THREE.HemisphereLight(0xffffff,0x7a8a60,1.6));const ds=new THREE.DirectionalLight(0xffffff,0.8);ds.position.set(5,9,6);so.add(ds);
  ground(so,0x9cc47a,300);for(let i=0;i<10;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(10+r()*6,6+r()*4,6),lamb(pick(r,[0x86a874,0x93b07e])));h.position.set((i-5)*14,0,-45-r()*10);so.add(h)}
  for(let i=0;i<14;i++)tree(so,(i-7)*4.5+r()*2,-14-r()*6,1.2,0x6faa5a);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(60,1.4),lamb(0xd8c49a));road.rotation.x=-Math.PI/2;road.position.set(0,0.01,-3);so.add(road);
  const TA=tank(0x667f48);so.add(TA);const GA=gen(rng(55),GEN);TA.add(GA);GA.position.set(0,1.98,-0.3);GA.scale.setScalar(1.15/1);
  const TB=tank(0x6d62ad);TB.traverse(o=>{if(o.isMesh&&o.geometry.type==='CylinderGeometry')o.material=lamb(0x463f7d)});so.add(TB);const GB=gen(rng(77),ENEMYG);TB.add(GB);GB.position.set(0,1.98,-0.3);
  const fB=flag(so,0,0,0x7c74b8,3,1);TB.add(fB);fB.position.set(-0.9,1.3,-1.4);
  const tents=[];const walkers=[];for(let i=0;i<10;i++){const side=i%2;const x=(side?6:-6)+(Math.floor(i/2)-2)*1.9,z=3+(i%3)*0.6;const tt=tent(so,x,z,side?0x7c74b8:0x667f48,0.45);tents.push(tt);
    const p=sol(r,side?FOE:ALLY);so.add(p);walkers.push({p,x,z,ph:r()*6})}
  const C=cam(50);const fl=div('flash');
  const cnt=chip('');cnt.style.top='300px';const tro=chip('Troops fighting: 2 (both armies)');tro.style.top='300px';
  const N=[1,2,18,47];
  return t=>{
    const outside=t>=E.tank1;bgEl.style.background=outside?'linear-gradient(#a9d3f2,#e6f2ea)':'#5a4a34';
    standPose(G);standPose(S2);standPose(S3);
    if(t>=E.hand&&t<LEAD+LN(2,'g5')[0])handUp(S2,ease((t-E.hand)/0.25));
    talk(S2,2,['s2','s3'],t);talk(G,2,['g4','g5'],t);
    if(t>=LEAD+LN(2,'s3')[0]+0.6){G.userData.head.rotation.x=0.15}
    // 바깥
    const lt=t-E.tank1;TA.position.set(-3.5,0,2-Math.max(0,lt)*1.4);TA.rotation.y=Math.PI;standPose(GA);
    TB.position.set(3.5,0,2-Math.max(0,t-E.tank2+1.4)*1.4);TB.rotation.y=Math.PI;standPose(GB);waveFlag(fB,t);
    walkers.forEach((q,i)=>{const k=clamp01((t-E.tents-0.1-i*0.12)/0.6);q.p.visible=k<0.98;q.p.position.set(q.x,0,q.z+1.8*(1-k)+0.2);q.p.rotation.y=Math.PI;walkPose(q.p,t*8+q.ph,0.5);q.p.scale.setScalar(1-0.4*k)});
    if(!outside){if(t<LEAD+LN(2,'g5')[0]-0.1){setCam(C,[0.0,2.3,4.4],[0,1.25,-0.9],52)}else{const P=headPos(G);setCam(C,[P.x-1.0,P.y+0.1,P.z+2.3],[P.x,P.y-0.1,P.z],46)}renderer.render(sc,C)}
    else{if(t<E.tank2)setCam(C,[TA.position.x+2.2,3.5,TA.position.z-4.2],[TA.position.x,2.9,TA.position.z],48);else if(t<E.tents)setCam(C,[TB.position.x-2.2,3.5,TB.position.z-4.2],[TB.position.x,2.9,TB.position.z],48);else{const k=(t-E.tents)/3;setCam(C,[0,6.5,14-k],[0,1.2,-3],50)}renderer.render(so,C)}
    cut(fl,t,[LEAD+LN(2,'g5')[0]-0.1,E.tank1,E.tank2,E.tents].filter(x=>t>=x).pop()??-9);
    let n=0;E.c.forEach((x,i)=>{if(t>=x)n=i});cnt.innerHTML=`Plans already ruled out: <b style="color:#e23b3b">${N[n]}</b>`;
    chipX(cnt,t,E.c[0],E.tank1);if(t>=E.c[0]&&t<E.tank1&&E.c.some(x=>t>=x&&t<x+0.25))cnt.style.transform='translateX(-50%) scale(1.12)';
    chipX(tro,t,E.tents+0.3);
    caption(2,t);
  };
};

// ---------- 밤: 계획 없이 (4장면) ----------
S[3]=()=>{
  const E=EV(3),r=rng(1404);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0x9aa6ff,0x22263a,1.0));const mn=new THREE.DirectionalLight(0xcfd8ff,0.7);mn.position.set(-4,8,6);sc.add(mn);
  ground(sc,0x3d5a3a,300);stars(sc,140,r,{w:120,y0:12,h:40,z:-50});
  const river=new THREE.Mesh(new THREE.PlaneGeometry(6,200),lamb(0x2a4a7a));river.rotation.x=-Math.PI/2;river.position.set(9,0.015,0);sc.add(river);
  for(let i=0;i<26;i++)tree(sc,(r()-0.5)*50,-8-r()*30,1.3+r()*0.6,0x2f5a3a);
  const T=tank(0x4f6a38);sc.add(T);const G=gen(rng(55),GEN);T.add(G);G.position.set(0,1.98,-0.3);
  const lamp=glowSprite('rgba(255,230,160,1)',1.2);T.add(lamp);lamp.position.set(-0.9,2.0,1.6);
  const pages=[];const L=['PLAN A','PLAN B','PLAN C','PLAN D','PLAN E'];for(let i=0;i<5;i++){const pp=paper('#fffdf2',(x,w,h)=>{x.fillStyle='#2a2a2a';x.font=`900 64px ${FONT}`;x.textAlign='center';x.fillText(L[i],w/2,90);x.fillStyle='#999';for(let j=0;j<8;j++)x.fillRect(40,140+j*34,w-80,10)},0.4,0.54);sc.add(pp);pages.push(pp)}
  const sw=sweat();sc.add(sw);
  // 적 본부
  const sh=new THREE.Scene();sh.add(new THREE.HemisphereLight(0xc8b8ff,0x2a2040,1.3));const lp=new THREE.PointLight(0xffd9a0,6,8,1.4);lp.position.set(0,2.6,1.2);sh.add(lp);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(10,6),lamb(0x5a4e7a));bw.position.set(0,3,-1.5);sh.add(bw);ground(sh,0x3a3048,30);
  table(sh,0,0.2,2.4,1.0,0x7a5a3e);const EG=gen(rng(77),ENEMYG);EG.position.set(0,0,-0.7);sh.add(EG);
  const doc=div('doc2','');
  // 성벽
  const wall=new THREE.Group();const wm=lamb(0x6d6690);const w0=new THREE.Mesh(new THREE.BoxGeometry(30,6,2),wm);w0.position.y=3;wall.add(w0);for(let i=0;i<15;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(1,0.8,2),wm);c.position.set(-14+i*2,6.4,0);wall.add(c)}
  const gate=new THREE.Mesh(new THREE.BoxGeometry(3,3.6,0.2),lamb(0x6a4a30));gate.position.set(0,1.8,1.05);wall.add(gate);wall.position.set(0,0,-60);sc.add(wall);
  const C=cam(50);const fl=div('flash');
  const imp=chip('Improvising: first time in his life');imp.style.top='300px';const win=chip('Victory: 1 move away');win.style.top='300px';
  const PRED=['PREDICTION #313','PREDICTION #257','PREDICTION #401','PREDICTION #88'];
  return t=>{
    bgEl.style.background='linear-gradient(#0f1430,#26305a)';
    let S2=sc;
    // 탱크 이동
    let tx=0,tz=0,ry=Math.PI;
    if(t>=E.drive){const k=t-E.drive;tz=-k*9;tx=Math.sin(k*2.4)*4+k*1.5;ry=Math.PI+Math.cos(k*2.4)*0.6+Math.sin(k*5)*0.3}
    if(t>=E.arrive-0.2){tz=-55.5;tx=0;ry=Math.PI}
    T.position.set(tx,0,tz);T.rotation.y=ry;
    standPose(G);const u=G.userData;
    if(t<E.drive){const shake=t>=E.sweat?Math.sin(t*40)*0.06:0;u.arms[0].rotation.x=-1.3+shake;u.arms[1].rotation.x=-1.3-shake;u.arms[0].rotation.z=0.3;u.arms[1].rotation.z=-0.3;u.head.rotation.z=shake*0.5}
    pages.forEach((pp,i)=>{const t0=E.rip[i];const P=headPos(G,-0.75);P.z-=0.45;if(t<t0-0.6){pp.visible=false;return}pp.visible=true;
      if(t<t0){pp.position.copy(P);pp.rotation.set(-0.2,Math.PI,0)}else{const k=t-t0;pp.position.set(P.x+(i%2?1:-1)*k*1.4,P.y+k*1.2-k*k*0.6,P.z+k*0.8);pp.rotation.set(k*4,k*3,k*2);pp.visible=k<1.6}});
    sw.visible=t>=E.sweat&&t<E.drive;{const P=headPos(G,0.15);sw.position.set(P.x-0.32,P.y+0.05-((t*0.7)%1)*0.25,P.z-0.1)}
    talk(G,3,['g6'],t);talk(EG,3,['e3'],t);
    let C2=C;
    if(t<E.drive){const P=headPos(G);setCam(C,[P.x+0.6,P.y+0.1,P.z-3.0],[P.x,P.y-0.25,P.z],48)}
    else if(t<E.hq){setCam(C,[tx+9,7,tz+9],[tx,0.5,tz],50)}
    else if(t<E.arrive){S2=sh;standPose(EG);EG.userData.arms[0].rotation.x=-1.0;EG.userData.arms[1].rotation.x=-1.0+Math.sin(t*9)*0.15;setCam(C,[0.2,2.1,2.8],[0,1.55,-0.6],48);bgEl.style.background='#2a2040'}
    else{setCam(C,[6,3.5,-46],[0,2.4,-56],50)}
    cut(fl,t,[E.drive,E.hq,E.arrive].filter(x=>t>=x).pop()??-9);
    if(t>=E.hq&&t<E.arrive){const n=Math.min(3,Math.floor((t-E.hq-0.1)/0.3));doc.textContent=PRED[Math.max(0,n)];doc.style.opacity=1;doc.style.top='1060px'}else doc.style.opacity=0;
    chipX(imp,t,E.sweat,E.drive);chipX(win,t,E.win);
    caption(3,t);renderer.render(S2,C);
  };
};

// ---------- 성벽 앞: 고양이 (5장면) ----------
S[4]=()=>{
  const E=EV(4),r=rng(1405);setSky('#f2c79a','#f6e2c8');
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff0dc,0x7a6a50,1.6));const d=new THREE.DirectionalLight(0xffd9b0,1.0);d.position.set(-6,9,8);sc.add(d);
  ground(sc,0xa3b872,300);
  const wall=new THREE.Group();const wm=lamb(0x9a92b8);const w0=new THREE.Mesh(new THREE.BoxGeometry(40,6,2),wm);w0.position.y=3;wall.add(w0);for(let i=0;i<20;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(1,0.8,2),wm);c.position.set(-19+i*2,6.4,0);wall.add(c)}
  const gate=new THREE.Mesh(new THREE.BoxGeometry(3,3.6,0.2),lamb(0x7a5a3a));gate.position.set(0,1.8,1.05);wall.add(gate);
  for(const x of[-5,5]){const w=new THREE.Mesh(new THREE.PlaneGeometry(1.2,2),basic(0x6a6290));w.position.set(x,3.6,1.01);wall.add(w)}
  wall.position.set(0,0,-6);sc.add(wall);
  // 성벽 위 적 대포 + 아기 고양이 셋
  const EC=cannonM(2.2,0.42);EC.position.set(3.2,6.3,-5.2);EC.rotation.x=0.25;sc.add(EC);
  EC.children[2].visible=false;const kits=[0xf2a65a,0xbfbfc8,0x5a5a5a].map((c,i)=>{const k=catLoaf(c,0.36);EC.add(k);k.position.set(-0.2+i*0.2,-0.3,2.12);k.rotation.y=Math.PI*0.05*(i-1);return k});
  const EG=gen(rng(77),ENEMYG);EG.position.set(3.2,6.0,-6.4);sc.add(EG);
  // 탱크 + 장군 + 발사 버튼
  const T=tank(0x667f48);T.position.set(0,0,0.2);T.rotation.y=Math.PI;sc.add(T);const G=gen(rng(55),GEN);T.add(G);G.position.set(0,1.98,0.4);
  const btn=new THREE.Group();const bx=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.22,0.42),lamb(0x222226));btn.add(bx);const bt=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.08,20),smooth(0xe23b3b));bt.position.y=0.15;btn.add(bt);
  const fireL=textPlane('FIRE',0.36,0.12,{bg:'#ffd84d',fg:'#c0201a',fs:170});fireL.rotation.x=-Math.PI/2;fireL.position.set(0,0.115,0.15);btn.add(fireL);
  T.add(btn);btn.position.set(0.55,2.05,-0.25);
  const cat=catLoaf(0xf2a65a,1.0);T.add(cat);cat.position.set(0,1.95,2.85);cat.rotation.y=Math.PI;
  const zA=zzz(sc),zB=zzz(sc);zA.forEach(z=>z.scale.multiplyScalar(0.6));
  // 모여 앉는 양국 병사들
  const crowd=[];for(let i=0;i<46;i++){const side=i%2;const a=(i/46)*Math.PI*2,rr=4.5+(i%3)*1.2;const p=sol(r,side?FOE:ALLY);sc.add(p);const tx=Math.cos(a)*rr,tz=0.5+Math.sin(a)*rr*0.8;if(tz<-4.5)continue;crowd.push({p,tx,tz,sx:tx*3,sz:tz+(tz>0?12:-2),ph:r()*6,d:r()*0.8})}
  const SF=sol(rng(99),FOE);sc.add(SF);SF.position.set(-2.0,0,-2.4);
  const hearts=sprinkleHearts(sc,6,r,{x:-2.0,z:-2.1,w:0.8,col:'#ff8fb3',size:0.004});
  const rateS=topB(labelSprite('Rating: N/A (too cute)',{fs:60,bg:'#ff6f9a',fg:'#fff',size:0.0032}));sc.add(rateS);scaleBubble(rateS,0);
  const C=cam(50);const fl=div('flash');vig();
  const cm=chip('');cm.style.top='300px';const pz=chip('Mission paused: cat asleep');pz.style.top='300px';
  const e1=div('endbig out','For the first time<br>in history, a war ended<br>so a cat could sleep.'),e2=div('endsub out','Which type goes to war next?');
  return t=>{
    standPose(G);const u=G.userData;
    // 장군: 버튼으로 손가락
    if(t<E.meow){const k=ease(clamp01(t/0.6));u.arms[1].rotation.x=-1.3*k;u.arms[1].rotation.z=-0.35*k}
    else if(t<E.shh){u.arms[1].rotation.x=-1.3;u.arms[1].rotation.z=-0.35}
    if(t>=E.shh&&t<E.radio){u.arms[1].rotation.x=-2.2;u.arms[1].rotation.z=0.8;u.head.rotation.x=0}
    if(t>=E.radio&&t<E.gather){u.arms[0].rotation.x=-2.4;u.arms[0].rotation.z=-0.4}
    if(t>=E.gather){u.arms[1].rotation.x=-0.2;u.head.rotation.x=0.35}
    talk(G,4,['g7','g8','g9'],t);talk(EG,4,['e4'],t);talk(SF,4,['f3'],t);
    breathe(cat,t);kits.forEach((k,i)=>breathe(k,t,i));
    EG.userData.hip.rotation.x=t>=E.cannon?0.5:0;EG.userData.arms[0].rotation.x=t>=E.cannon?-2.3:0;
    // 병사들이 까치발로 와서 앉음
    crowd.forEach(q=>{const k=ease(clamp01((t-E.gather+0.4-q.d)/1.6));q.p.visible=t>=E.gather-0.4;q.p.position.set(q.sx+(q.tx-q.sx)*k,0,q.sz+(q.tz-q.sz)*k);q.p.rotation.y=Math.atan2(-q.p.position.x,0.5-q.p.position.z);
      if(k<1){walkPose(q.p,t*6+q.ph,0.3)}else{sitPose(q.p);q.p.position.y=-0.3;q.p.userData.head.rotation.x=0.2}});
    standPose(SF);SF.rotation.y=Math.atan2(2.0,2.6);if(t>=E.melt){setFace(SF,true);SF.userData.head.rotation.z=0.25;SF.userData.arms.forEach(a=>{a.rotation.x=-1.0;a.rotation.z=0})}
    updHearts(hearts,t,E.melt+0.2,2.6,0.8);hearts.forEach(q=>{if(t<E.melt+0.2||t>=E.wide2)q.h.visible=false});
    {const P=headPos(SF,0.6);rateS.position.copy(P);scaleBubble(rateS,t>=E.rate&&t<E.wide2?pop((t-E.rate)/0.3):0)}
    {const P=new THREE.Vector3();cat.getWorldPosition(P);updZ(zA,t,P.x+0.2,P.y+0.6,P.z,0.55);const Q=new THREE.Vector3();EC.localToWorld(Q.set(0,0,2.2));updZ(zB,t,Q.x+0.3,Q.y+0.3,Q.z,0.8);zA.forEach(z=>z.visible=z.visible&&t>=E.cat);zB.forEach(z=>z.visible=z.visible&&t>=E.cannon)}
    // 카메라
    const P=headPos(G);let k;
    if(t<E.cm1-0.35){setCam(C,[P.x-0.9,P.y+0.1,P.z-2.3],[P.x+0.1,P.y-0.3,P.z],46)}
    else if(t<E.cat){const B=new THREE.Vector3();btn.getWorldPosition(B);setCam(C,[B.x-0.5,B.y+0.65,B.z+1.1],[B.x,B.y+0.05,B.z],44)}
    else if(t<E.shh){const Q=new THREE.Vector3();cat.getWorldPosition(Q);setCam(C,[Q.x+0.7,Q.y+0.9,Q.z+1.9],[Q.x,Q.y+0.35,Q.z],44)}
    else if(t<E.cannon){setCam(C,[P.x-0.5,P.y+0.05,P.z-2.2],[P.x,P.y-0.15,P.z],44)}
    else if(t<E.radio){const Q=new THREE.Vector3();EC.localToWorld(Q.set(0,0,2.2));setCam(C,[Q.x+0.7,Q.y+0.5,Q.z+2.0],[Q.x,Q.y+0.35,Q.z-0.6],46)}
    else if(t<E.gather){setCam(C,[P.x+0.9,P.y+0.1,P.z-2.2],[P.x,P.y-0.15,P.z],44)}
    else if(t<E.melt){k=(t-E.gather)/2;setCam(C,[0,6.5,12.5-k],[0,1.0,-0.5],50)}
    else if(t<E.wide2){const Q=headPos(SF);setCam(C,[Q.x+1.1,Q.y+0.25,Q.z+1.5],[Q.x,Q.y-0.05,Q.z],46)}
    else{k=ease((t-E.wide2)/5);setCam(C,[0,7+k*4,13+k*8],[0,1.5+k*0.5,-2],50)}
    cut(fl,t,[E.cm1-0.35,E.cat,E.shh,E.cannon,E.radio,E.gather,E.melt,E.wide2].filter(x=>t>=x).pop()??-9);
    cm.innerHTML=t<E.cm1?'Finger to button: <b>3 cm</b>':'Finger to button: <b style="color:#e23b3b">1 cm</b>';chipX(cm,t,E.btn,E.cat);
    chipX(pz,t,E.gather+0.4,E.melt);
    const eo=t>=E.end;popEl(e1,t,E.end);popEl(e2,t,E.sub);if(!eo){e1.style.opacity=0}if(t<E.sub)e2.style.opacity=0;
    if(!eo)caption(4,t);else{const c=ui.querySelector('.cap');if(c)c.style.opacity=0}
    renderer.render(sc,C);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
