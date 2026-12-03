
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

// ================= [EN] What if INTJ Nation and INTP Nation went to war? =================
// 영어 계정 오리지널. INTJ 나라 = 초록 군복(ALLY/GEN), INTP 나라 = 보라 군복(FOE/ENEMYG).
const C_J='#c4ec8a',C_P='#c9b8ff';
{const st=document.createElement('style');st.textContent=`
.who4{position:absolute;background:#2a2a2a;color:#fff;font-weight:900;font-size:40px;padding:6px 22px;border-radius:999px;white-space:nowrap}
.timer{position:absolute;left:50%;top:330px;transform:translateX(-50%);background:#1d1d26;color:#fff;font-weight:900;font-size:84px;padding:10px 44px;border-radius:26px;white-space:nowrap;font-variant-numeric:tabular-nums;box-shadow:0 14px 34px rgba(0,0,0,.35)}
.timer small{display:block;font-size:36px;color:#bbb;font-weight:800;text-align:center}
.letter{position:absolute;left:140px;top:300px;width:800px;background:#fffdf3;border-radius:16px;box-shadow:0 30px 70px rgba(0,0,0,.4);padding:56px 60px;box-sizing:border-box;color:#2a2a2a}
.letter h1{margin:0;text-align:center;font-size:74px;font-weight:900;letter-spacing:2px;color:#b3261e}
.letter .ln{height:5px;background:#2a2a2a;margin:24px 0 34px}
.letter p{font-size:46px;line-height:1.45;margin:0 0 14px;font-weight:700}
.letter .sg{text-align:right;font-size:40px;font-weight:900;margin-top:30px;color:#3d5a26}
.pg{position:absolute;left:140px;top:290px;width:800px;height:900px;background:#fffdf5;border-radius:12px;box-shadow:0 30px 70px rgba(0,0,0,.4);padding:50px 56px;box-sizing:border-box;color:#2a2a2a}
.pg .no{font-size:40px;font-weight:900;color:#777;text-align:right}
.pg .bar{height:18px;background:#d9d6cc;border-radius:9px;margin:26px 0}
.pg .hl{position:relative;margin:34px -10px;padding:26px 30px;font-size:54px;line-height:1.3;font-weight:900;background:#fff3b0;border-radius:14px}
.pg .ring{position:absolute;inset:-16px;border:8px solid #e23b3b;border-radius:50% / 40%}
.endbig{top:280px}
`;document.head.appendChild(st)}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#2a2a2a;color:#fff">NATION vs NATION</div><div class="title1 out" style="top:300px;font-size:110px;letter-spacing:-3px">What if</div><div class="title2 out" style="top:420px;font-size:150px;letter-spacing:-5px;color:#fff;white-space:nowrap"><span style="color:${C_J}">INTJ</span> vs <span style="color:${C_P}">INTP</span></div><div class="title3 out" style="top:615px;font-size:86px;white-space:nowrap">nations went to war?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
function titleAnim(E,t,TA){const out=clamp01((t-TA+0.25)/0.25),os=1-out;const [tag,t1,t2,t3]=E;
  tag.style.transform=`translateX(-50%) scale(${pop(t/0.3)*os})`;tag.style.opacity=os;
  [[t1,0.03],[t2,0.1],[t3,0.18]].forEach(([e,d])=>{e.style.transform=`scale(${pop((t-d)/0.3)*os})`;e.style.opacity=clamp01((t-d)/0.1)*os})}
function lie(p,y=0.17){p.rotation.x=-Math.PI/2;p.position.y=y;return p}
function book(col=0xc0504d){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.42,0.06),lamb(col));g.add(c);const pg=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.4,0.05),lamb(0xfbf6e6));pg.position.z=0.012;g.add(pg);return g}
function readPose(p,k=1){const u=p.userData;u.arms[0].rotation.x=-1.25*k;u.arms[0].rotation.z=-0.35*k;u.arms[1].rotation.x=-1.25*k;u.arms[1].rotation.z=0.35*k;u.head.rotation.x=0.35*k}
function crossArms(p){const u=p.userData;u.arms[0].rotation.x=-1.3;u.arms[0].rotation.z=-0.95;u.arms[1].rotation.x=-1.15;u.arms[1].rotation.z=0.95}
function fingerUp(p,k=1){const a=p.userData.arms[1];a.rotation.x=-2.2*k;a.rotation.z=0.25*k}
function megaUp(p,M,k=1){const a=p.userData.arms[1];a.rotation.x=-2.0*k;a.rotation.z=0.75*k;M.visible=k>0.6}
function groundText(sc,text,x,z,w,h,col){const m=textPlane(text,w,h,{fg:col,fs:150});m.rotation.x=-Math.PI/2;m.position.set(x,0.03,z);sc.add(m);return m}
function gear(){const g=new THREE.Group();const r=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.045,6,12),lamb(0x9aa0a8));g.add(r);for(let i=0;i<8;i++){const t=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.07,0.06),lamb(0x9aa0a8));const a=i/8*Math.PI*2;t.position.set(Math.cos(a)*0.19,Math.sin(a)*0.19,0);t.rotation.z=a;g.add(t)}return g}
function radioM(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.24,0.07),lamb(0x2a2a30));g.add(b);const an=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.2,6),lamb(0x222222));an.position.set(0.04,0.2,0);g.add(an);return g}
function radioEar(p,k=1){const u=p.userData;if(!u.rad){const R=radioM();u.arms[1].add(R);R.position.set(-0.02,-0.66,0.08);u.rad=R}u.rad.visible=k>0.5;u.arms[1].rotation.x=-2.5*k;u.arms[1].rotation.z=1.25*k}
function stackM(h,col=0xfffdf2){const g=new THREE.Group();const n=Math.max(1,Math.round(h/0.03));for(let i=0;i<n;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.028,0.66),lamb(i%2?col:0xf1ece0));s.position.set((Math.sin(i*1.7))*0.02,0.014+i*0.03,Math.cos(i*2.3)*0.015);s.rotation.y=Math.sin(i*3.1)*0.04;g.add(s)}return g}
function fmtT(s){s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(x).padStart(2,'0')}`}
function outdoor(sc,o={}){sc.add(new THREE.HemisphereLight(o.sky??0xfff0dc,o.gnd??0x7a6a50,o.hi??1.5));const d=new THREE.DirectionalLight(o.sun??0xffe2c0,o.si??1.0);d.position.set(-6,10,8);sc.add(d);return d}
function hills(sc,r,z=-50,cols=[0x93a86e,0x86a067,0x9cb07a]){for(let i=0;i<10;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(10+r()*7,6+r()*5,6),lamb(pick(r,cols)));h.position.set((i-4.5)*15+r()*5,0,z-r()*15);sc.add(h)}}

// ---------- 1장면: 국경 대치 (타이틀) ----------
S[0]=()=>{
  const r=rng(1501),L=n=>LN(0,n),E=EV(0);setSky('#9fd0f2','#e8f3ea');
  const sc=new THREE.Scene();outdoor(sc);sc.fog=new THREE.Fog(0xe2eee6,45,120);ground(sc,0x9fc278,400);hills(sc,r,-55);
  for(let i=0;i<10;i++)tree(sc,(i-4.5)*5+r()*2,-24-r()*5,1.3,0x6faa5a);
  // 국경선
  const bl=new THREE.Mesh(new THREE.PlaneGeometry(60,0.25),basic(0xffffff));bl.rotation.x=-Math.PI/2;bl.position.set(0,0.02,0);sc.add(bl);
  for(let i=0;i<13;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.7,0.12),lamb(0xd8322c));p.position.set((i-6)*3,0.35,0);sc.add(p)}
  groundText(sc,'INTJ NATION',0,-1.8,9,1.4,'rgba(60,80,40,.55)');groundText(sc,'INTP NATION',0,1.6,9,1.4,'rgba(70,50,130,.5)');
  // INTJ 군대: 완벽한 격자
  const J=[];for(let row=0;row<7;row++)for(let col=0;col<15;col++){const x=(col-7)*1.15,z=-5-row*1.2;if(row===0&&Math.abs(x)<1.5)continue;const p=sol(r,ALLY);sc.add(p);J.push({p,x,z,d:r()*0.5})}
  const pf=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.9,1.4),lamb(0x8a6a40));pf.position.set(0,0.45,-4.2);sc.add(pf);
  const G=gen(rng(55),GEN);G.position.set(0,0.9,-4.2);sc.add(G);const M=megaphone();M.rotation.x=-Math.PI/2;G.userData.head.add(M);M.position.set(0.02,0.17,0.5);M.scale.setScalar(0.8);M.visible=false;
  flag(sc,-9,-6,0x667f48,5,1.6);flag(sc,9,-6,0x667f48,5,1.6);
  // INTP 군대: 제각각
  const P=[];for(let i=0;i<64;i++){const x=(r()-0.5)*20,z=3.2+r()*10;if(Math.abs(x-0.8)<1.4&&z<5.2)continue;const p=sol(r,FOE);p.rotation.y=Math.PI+(r()-0.5)*2.4;p.position.set(x,0,z);sc.add(p);
    const k=r();let mode='stand';if(k<0.32){mode='sit';sitPose(p);p.position.y=-0.3}else if(k<0.55){mode='lie';lie(p);p.rotation.z=r()*6}else if(k<0.78){mode='read';const b=book(pick(r,[0xc0504d,0x4d7fc0,0xd0a03a]));holdIn(p,b,1,0.16,-0.62,0.18);b.rotation.x=-0.5}
    P.push({p,mode,ph:r()*6})}
  const PG=gen(rng(77),ENEMYG);PG.position.set(0.8,0,3.4);PG.rotation.y=Math.PI;sc.add(PG);
  const qs=[];for(let i=0;i<9;i++){const q=textSprite('?',110,'#ffffff',0.005);sc.add(q);q.visible=false;qs.push(q)}
  const C=cam(50);const T=titleUI();const fl=div('flash');
  const shots=chip('Shots fired: 0');shots.style.top='230px';const tm=div('timer','');tm.style.top='330px';
  const TA=E.ta;
  return t=>{
    // INTJ 군대 행진 → 정지
    const m=Math.max(0,TA-0.4-t);J.forEach(q=>{q.p.position.set(q.x,0,q.z-m*1.4);if(m>0){walkPose(q.p,t*7.5,0.5)}else if(t>=E.sit+q.d){sitPose(q.p);q.p.position.y=-0.3}else standPose(q.p)});
    standPose(G);P.forEach((q,i)=>{if(q.mode==='read')readPose(q.p,1);else if(q.mode==='stand'){standPose(q.p);q.p.userData.head.rotation.y=Math.sin(t*0.8+q.ph)*0.5}
      if(t>=at(0,'p2')&&q.mode!=='lie')q.p.userData.head.rotation.x=(q.mode==='read'?0.35:0)+Math.max(0,Math.sin((t-at(0,'p2'))*7+q.ph))*0.25});
    standPose(PG);
    const dbt=t>=E.sit;if(dbt){G.position.set(-0.7,0,-0.55);G.rotation.y=Math.PI/2;PG.position.set(0.7,0,0.55);PG.rotation.y=-Math.PI/2;}else{G.position.set(0,0.9,-4.2);G.rotation.y=0;PG.position.set(0.8,0,3.4);PG.rotation.y=Math.PI}
    if(t>=at(0,'g1',-0.6)&&t<at(0,'g2',-0.2))megaUp(G,M,ease((t-at(0,'g1',-0.6))/0.3));else M.visible=false;
    if(t>=at(0,'g2'))G.userData.head.rotation.z=0.18*ease((t-at(0,'g2'))/0.2);
    if(t>=E.qhand&&t<at(0,'p2'))handUp(PG,ease((t-E.qhand)/0.25));
    if(t>=at(0,'p2')&&t<E.sit)fingerUp(PG,1);
    talk(G,0,['g2'],t);talk(PG,0,['p1','p2'],t);
    if(dbt){const g=Math.sin(t*5),h=Math.sin(t*4+1);G.userData.arms[1].rotation.x=-1.2+0.4*g;PG.userData.arms[1].rotation.x=-1.3+0.4*h;G.userData.arms[0].rotation.x=-0.8-0.3*h}
    // INTJ 병사들 머리 위 '?'
    qs.forEach((q,i)=>{const s=J[i*7+3];q.visible=t>=at(0,'g2')&&t<E.sit;if(q.visible){q.position.set(s.p.position.x,2.35+Math.sin(t*4+i)*0.05,s.p.position.z);const k=pop((t-at(0,'g2')-i*0.04)/0.25);q.scale.set(q.userData.base[0]*k,q.userData.base[1]*k,1)}});
    titleAnim(T,t,TA);
    // 카메라
    let cuts=[TA,at(0,'p1',-0.3),at(0,'g2',-0.2),at(0,'p2',-0.2),E.sit];
    if(t<TA){const k=t/TA;setCam(C,[0,21-k*2,15-k*1.5],[0,0,-1.5],50)}
    else if(t<cuts[1]){const H=headPos(G);const k=(t-TA)/3;setCam(C,[H.x+1.2,H.y+0.05,H.z+3.6-k*0.3],[H.x,H.y-0.5,H.z],46)}
    else if(t<cuts[2]){const H=headPos(PG);setCam(C,[H.x-1.2,H.y+0.2,H.z-3.6],[H.x,H.y-0.55,H.z],48)}
    else if(t<cuts[3]){const H=headPos(G);setCam(C,[H.x+0.8,H.y+0.05,H.z+2.7],[H.x,H.y-0.3,H.z],44)}
    else if(t<cuts[4]){const H=headPos(PG);setCam(C,[H.x-1.6,H.y+0.4,H.z-3.6],[H.x+0.6,H.y-0.6,H.z+2],50)}
    else{const k=(t-E.sit)/5;setCam(C,[9-k*1.2,5.2,3.2+k*0.4],[0,0.9,-0.6],48)}
    cut(fl,t,cuts.filter(x=>t>=x).pop()??-9);
    chipX(shots,t,E.shots);
    if(t>=E.timer){const k=clamp01((t-E.timer)/1.5);tm.innerHTML=`<small>Debating the word "surrender"</small>${fmtT(2400*ease(k))}`;popEl(tm,t,E.timer,'translateX(-50%)')}else tm.style.opacity=0;
    caption(0,t);renderer.render(sc,C);
  };
};

// ---------- 2장면: 예측 312개 vs 탱크 분해 ----------
S[1]=()=>{
  const r=rng(1502),E=EV(1);
  // 작전 텐트
  const st=new THREE.Scene();st.add(new THREE.HemisphereLight(0xfff0d0,0x5a4a30,1.3));const sun=new THREE.SpotLight(0xffe2a0,8,12,0.6,0.6,1);sun.position.set(-1,5,2);sun.target.position.set(0,1.2,-1);st.add(sun);st.add(sun.target);
  const wm=lamb(0xb9a27a);for(const [w,h,x,z,ry] of [[10,5,0,-3,0],[10,5,-3.5,0,Math.PI/2],[10,5,3.5,0,-Math.PI/2]]){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.1),wm);m.position.set(x,2.5,z);m.rotation.y=ry;st.add(m)}
  ground(st,0x8a7a5a,40);
  const WB=whiteboard(st,{w:4.2,h:2.5,base:0.9});WB.position.set(0,0,-2.6);
  {const {ctx:x,c,tex}=WB.userData;boardBase(x,c.width,c.height,{title:'ENEMY MOVES: 312'});const A=arrowsList(15,46);A.forEach(a=>drawArrow(x,a,1,null,4));x.font=`900 26px ${FONT}`;x.fillStyle='#22305e';for(let i=0;i<40;i++)x.fillText('#'+(1+i*8),40+(i%8)*120,120+Math.floor(i/8)*100);tex.needsUpdate=true}
  const G=gen(rng(55),GEN);G.position.set(1.3,0,-1.4);G.rotation.y=-0.35;st.add(G);
  const MT=mapTable(st,-0.6,-0.6,0);MT.userData.pin.visible=false;
  // 바깥: INTP 캠프
  const so=new THREE.Scene();outdoor(so,{hi:1.6});so.fog=new THREE.Fog(0xdcebe0,30,90);ground(so,0x9cc47a,300);hills(so,r,-50,[0x86a874,0x93b07e,0x7da06c]);
  for(let i=0;i<12;i++)tree(so,(i-6)*4.5+r()*2,-16-r()*6,1.2,0x6faa5a);
  for(let i=0;i<6;i++)tent(so,-9+i*3.6,-8-(i%2)*1.5,0x7c74b8,0.55);
  const bush=[];for(const [x,s] of [[-1.1,1.0],[1.4,0.9]]){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(1,0),lamb(0x5a9a4a));b.scale.set(s,s*0.7,s*0.6);b.position.set(x,0.5,6.4);so.add(b);bush.push(b)}
  const SC=sol(rng(21),ALLY);SC.rotation.y=Math.PI;SC.position.set(0.2,0,7.3);so.add(SC);
  // 분해된 탱크
  const TK=tank(0x6d62ad);TK.position.set(0.3,0,-2.6);TK.rotation.y=0.5;so.add(TK);const tur=TK.children[3],brl=TK.children[4];TK.remove(tur);TK.remove(brl);
  tur.position.set(-2.5,0.3,-1.4);tur.rotation.set(0.2,0.7,0.15);so.add(tur);brl.position.set(1.9,0.12,-0.3);brl.rotation.set(0,1.2,Math.PI/2);so.add(brl);
  const parts=[];for(let i=0;i<12;i++){const m=i%3===0?gear():new THREE.Mesh(i%3===1?new THREE.CylinderGeometry(0.28,0.28,0.18,12):new THREE.BoxGeometry(0.3,0.15,0.22),lamb(i%3===1?0x3a3a3a:0x7a7a84));if(i%3===0)m.rotation.x=-Math.PI/2;m.position.set(-2.0+r()*3.6,0.1,-0.6+r()*2.0);m.rotation.y=r()*6;so.add(m);parts.push(m)}
  const TP=sol(rng(31),FOE);sitPose(TP);TP.position.set(-0.5,-0.3,0.5);TP.rotation.y=0.25;so.add(TP);const GR=gear();GR.scale.setScalar(2.2);holdIn(TP,GR,1,0,-0.66,0.1);
  const spk=sparkles(so,6,r);
  // 다른 INTP들
  const O1=sol(rng(41),FOE);lie(O1);O1.position.set(2.5,0.17,1.9);O1.rotation.z=0.6;so.add(O1);
  const O2=sol(rng(42),FOE);O2.position.set(2.3,0,-0.9);O2.rotation.y=-0.4;so.add(O2);const bk=book(0x4d7fc0);holdIn(O2,bk,1,0.16,-0.62,0.18);bk.rotation.x=-0.5;
  const O3=sol(rng(43),FOE);sitPose(O3);O3.position.set(-2.7,-0.3,-0.3);O3.rotation.y=0.5;so.add(O3);
  const cards=new THREE.Group();for(let j=0;j<4;j++)for(let i=0;i<4-j;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.22,0.01),lamb(0xffffff));c.position.set((i-(3-j)/2)*0.18,0.11+j*0.22,0);cards.add(c)}cards.position.set(-2.3,0,0.35);so.add(cards);
  const zz=zzz(so);const lbl=[['Cloud-gazing',O1,1.0],['Reading: octopuses',O2,2.4],['Card tower: lvl 4',O3,1.9]].map(([s,p,y])=>{const L=topB(labelSprite(s,{fs:56,bg:'#2a2a2a',fg:'#fff',size:0.0034}));so.add(L);scaleBubble(L,0);return {L,p,y}});
  const C=cam(50);const fl=div('flash');
  const c1=chip('Predicted enemy moves: 312');const c2=chip('');const c3=chip('Purpose: curiosity');
  return t=>{
    const inside=t<E.scout||(t>=E.gen2&&t<E.works)||t>=E.board;
    bgEl.style.background=inside?'#5a4a34':'linear-gradient(#a9d3f2,#e6f2ea)';
    standPose(G);if(t<at(1,'g3',1.4))point(G,ease(t/0.4),1.35);
    if(t>=E.gen2&&t<E.works)radioEar(G,1);else if(G.userData.rad)G.userData.rad.visible=false;
    if(t>=E.board){G.rotation.y=0.25;G.userData.head.rotation.z=0.16;G.userData.head.rotation.x=-0.08}
    talk(G,1,['g3','g4'],t);talk(TP,1,[],t);
    // INTP 병사: 기어를 돌려 봄
    sitPose(TP);const u=TP.userData;u.arms[1].rotation.x=-1.75+Math.sin(t*2)*0.12;u.arms[1].rotation.z=0.3;u.arms[0].rotation.x=-1.5;u.arms[0].rotation.z=-0.3;u.head.rotation.x=0.25;GR.rotation.z=t*1.2;setFace(TP,t>=E.works);
    binocUp(SC,1);
    updSpk(spk,t,[headPos(TP,0.2)],t>=E.works+0.5&&t<E.others?1:0);
    readPose(O2,1);updZ(zz,t,O1.position.x+0.2,0.6,O1.position.z-0.6,0.8);zz.forEach(z=>z.visible=z.visible&&t>=E.others);
    lbl.forEach((q,i)=>{const P=headPos(q.p,0);q.L.position.set(P.x*0.6,q.y+0.6,P.z);const t0=E.others+0.2+i*0.75;scaleBubble(q.L,t>=t0&&t<E.board?pop((t-t0)/0.25):0)});
    let S2=inside?st:so;
    const cuts=[E.scout,E.tankp,E.gen2,E.works,E.others,E.board];
    if(t<E.scout){const k=t/E.scout;setCam(C,[-0.6,2.4,4.6-k*0.4],[0.5,1.6,-2.4],52)}
    else if(t<E.tankp){const k=(t-E.scout)/2;setCam(C,[1.1,2.4,9.8-k*0.5],[0,0.7,-0.5],50)}
    else if(t<E.gen2){const H=headPos(TP);setCam(C,[H.x+1.1,H.y+1.1,H.z+3.6],[H.x+0.2,H.y-0.6,H.z-1.2],52)}
    else if(t<E.works){const H=headPos(G);setCam(C,[H.x-0.9,H.y+0.05,H.z+2.6],[H.x,H.y-0.3,H.z],44)}
    else if(t<E.others){const H=headPos(TP);setCam(C,[H.x+0.5,H.y+0.25,H.z+2.4],[H.x,H.y-0.45,H.z],46)}
    else if(t<E.board){const k=(t-E.others)/(E.board-E.others);setCam(C,[0,6.2-k*0.5,9.6-k*0.6],[0,0.4,-0.2],58)}
    else{const H=headPos(G);setCam(C,[H.x-1.2,H.y+0.25,H.z+3.3],[H.x-0.35,H.y-0.4,H.z-0.6],48)}
    cut(fl,t,cuts.filter(x=>t>=x).pop()??-9);
    chipX(c1,t,E.c312,E.scout);
    c2.innerHTML=`Predicted: 312 · Correct: <b style="color:#e23b3b">0</b>`;chipX(c2,t,E.board+0.3);
    chipX(c3,t,E.works+0.4,E.others);
    caption(1,t);renderer.render(S2,C);
  };
};

// ---------- 3장면: 최후통첩 24시간 → 3초 전 제출 → 40쪽 ----------
S[2]=()=>{
  const r=rng(1503),E=EV(2);
  const so=new THREE.Scene();const sunL=outdoor(so,{hi:1.5});ground(so,0x8fbf6a,200);hills(so,r,-40,[0x86a874,0x93b07e]);
  const hemi=so.children[0];
  // 해먹
  const tr=[tree(so,-1.9,0,1.5,0x5f9a52),tree(so,1.9,0,1.5,0x5f9a52)];for(let i=0;i<10;i++)tree(so,(r()-0.5)*26,-6-r()*14,1.3,0x6aa65a);
  const hm=new THREE.Group();const hb=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.12,0.9),lamb(0xe0a04a));hb.position.y=0.95;hm.add(hb);for(const s of[-1,1]){const rp=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.03,0.03),lamb(0x8a6a40));rp.position.set(s*1.5,1.3,0);rp.rotation.z=-s*0.8;hm.add(rp)}so.add(hm);
  const HPg=new THREE.Group();so.add(HPg);HPg.rotation.y=-Math.PI/2;HPg.position.set(-0.85,1.12,0);const HP=sol(rng(51),FOE);lie(HP,0);HPg.add(HP);
  const LT=paper('#fffdf3',(x,w,h)=>{x.fillStyle='#b3261e';x.font=`900 40px ${FONT}`;x.textAlign='center';x.fillText('ULTIMATUM',w/2,70);x.fillStyle='#bbb';for(let j=0;j<7;j++)x.fillRect(30,110+j*40,w-60,12)},0.36,0.48);so.add(LT);
  const zz=zzz(so);const st2=stars(so,120,r,{w:80,y0:10,h:30,z:-40});
  // 밤 책상
  const sd=new THREE.Scene();sd.add(new THREE.HemisphereLight(0x8a90c8,0x201828,0.9));const lamp=new THREE.PointLight(0xffd9a0,7,7,1.3);lamp.position.set(0.6,2.0,0.5);sd.add(lamp);
  ground(sd,0x3a3048,30);const bw=new THREE.Mesh(new THREE.PlaneGeometry(12,6),lamb(0x4a4066));bw.position.set(0,3,-2);sd.add(bw);
  table(sd,0,0,1.8,0.9,0x7a5a3e);const lg=glowSprite('rgba(255,220,150,1)',1.4);lg.position.set(0.6,1.55,0.1);sd.add(lg);
  const lampM=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.22,12,1,true),lamb(0x2a2a30));lampM.position.set(0.6,1.45,0.1);sd.add(lampM);
  const DP=sol(rng(51),FOE);sitPose(DP);DP.position.set(0,-0.28,-0.75);sd.add(DP);chair(sd,0,-0.8,0);
  const fly=[];for(let i=0;i<10;i++){const p=paper('#fffdf2',(x,w,h)=>{x.fillStyle='#999';for(let j=0;j<9;j++)x.fillRect(30,40+j*40,w-60,12)},0.3,0.4);sd.add(p);fly.push(p)}
  const ST=stackM(0.36);ST.position.set(-0.6,0.9,0.1);sd.add(ST);const sw=sweat();sd.add(sw);
  // INTJ 텐트: 40쪽
  const st=new THREE.Scene();st.add(new THREE.HemisphereLight(0xfff0d0,0x5a4a30,1.4));const sp=new THREE.SpotLight(0xffe2a0,8,12,0.6,0.6,1);sp.position.set(-1,5,2);sp.target.position.set(0,1,0);st.add(sp);st.add(sp.target);
  const wm=lamb(0xb9a27a);const back=new THREE.Mesh(new THREE.BoxGeometry(10,5,0.1),wm);back.position.set(0,2.5,-2.5);st.add(back);ground(st,0x8a7a5a,40);
  table(st,0,0,1.6,0.9,0x8a6a4e);const S40=stackM(1.2);S40.position.set(0.5,0.9,0.15);st.add(S40);
  const G=gen(rng(55),GEN);G.position.set(0,0,-0.85);st.add(G);
  const C=cam(50);const fl=div('flash');
  const L1=div('letter','<h1>FINAL ULTIMATUM</h1><div class="ln"></div><p>To: INTP Nation</p><p>You have <b>24 hours</b> to respond.</p><p>No extensions.</p><div class="sg">— INTJ Nation</div>');
  const tm=div('timer','');const c40=chip('Response length: 40 pages');const an=chip('INTJ annoyance: 100%');
  const PG=div('pg','<div class="no">page 3</div><div class="bar"></div><div class="bar" style="width:80%"></div><div class="bar"></div><div class="hl">Flaw: Step 31 assumes<br>we show up on time.<div class="ring"></div></div><div class="bar" style="width:70%"></div><div class="bar"></div>');
  const ring=PG.querySelector('.ring');
  return t=>{
    // 하늘: 낮 → 밤
    const night=clamp01((t-E.ff)/(E.desk-E.ff));
    let S2=so;
    if(t>=E.desk&&t<E.stack){S2=sd;bgEl.style.background='#1f1a2e'}
    else if(t>=E.stack){S2=st;bgEl.style.background='#5a4a34'}
    else{bgEl.style.background=`linear-gradient(${lerpCol('#a9d3f2','#0f1430',night)},${lerpCol('#e6f2ea','#2a3060',night)})`;hemi.intensity=1.5-0.9*night;sunL.intensity=1.0-0.85*night;st2.visible=night>0.6}
    // 해먹
    const sw2=Math.sin(t*1.2)*0.04;hm.rotation.x=sw2;HPg.position.z=sw2*1.2;standPose(HP);HP.userData.arms[1].rotation.x=-0.4;
    {const H=headPos(HP,0);LT.position.set(H.x+0.0,H.y+0.15,H.z+0.2);LT.rotation.set(-Math.PI/2+0.3,0,0.2);LT.visible=t>=E.hammock-0.4}
    if(t>=at(2,'f1')&&t<E.ff+0.2){const a=HP.userData.arms[1];a.rotation.x=-1.0}
    updZ(zz,t,0.5,1.7,0.2,0.7);zz.forEach(z=>z.visible=z.visible&&t>=E.ff&&t<E.desk);
    talk(HP,2,['f1'],t);
    // 책상: 미친 듯이 쓰기
    const u=DP.userData;sitPose(DP);u.head.rotation.x=0.35;const fr=t<E.slam;u.arms[1].rotation.x=-1.0+(fr?Math.sin(t*38)*0.18:0);u.arms[1].rotation.z=fr?Math.sin(t*23)*0.15:0;u.arms[0].rotation.x=-1.0;
    fly.forEach((p,i)=>{const t0=E.desk+0.1+i*0.18;const k=t-t0;p.visible=k>0&&k<1.4&&fr;if(p.visible){p.position.set(-0.1+(i%2?1:-1)*k*1.3,1.0+k*1.8-k*k*1.3,-0.2-k*0.6);p.rotation.set(k*5,k*3+i,k*2)}});
    ST.scale.y=t>=E.slam?1:clamp01((t-E.desk)/(E.slam-E.desk))*0.9+0.1;if(t>=E.slam&&t<E.slam+0.15)ST.position.y=0.9+(E.slam+0.15-t)*1.2;else ST.position.y=0.9;
    sw.visible=t>=E.desk&&t<E.slam;{const H=headPos(DP,0.1);sw.position.set(H.x-0.3,H.y+0.05-((t*0.8)%1)*0.25,H.z+0.1)}
    // INTJ 장군
    standPose(G);G.userData.arms.forEach(a=>{a.rotation.x=-0.75});
    if(t>=E.right){G.userData.head.rotation.x=0.22;G.userData.head.rotation.z=-0.08}
    talk(G,2,['g5','g6','g7'],t);
    // 카메라
    const cuts=[E.hammock,E.ff,E.desk,E.slam,E.stack,E.p3,E.right];
    if(t<E.hammock){setCam(C,[0,2.8,6.8],[0,1.3,0],50)}
    else if(t<E.desk){const k=clamp01((t-E.hammock)/4);setCam(C,[0.4,2.6,4.4-k*0.4],[0,1.05,0],48)}
    else if(t<E.slam){const k=(t-E.desk)/(E.slam-E.desk);setCam(C,[0.5,1.55,2.7-k*0.3],[0,1.3,-0.6],46)}
    else if(t<E.stack){setCam(C,[0.3,1.9,2.4],[-0.3,1.2,-0.3],46)}
    else if(t<E.right){setCam(C,[-0.7,2.0,3.2],[0.15,1.45,-0.3],48)}
    else{const H=headPos(G);const k=(t-E.right)/5;setCam(C,[H.x-0.6,H.y+0.05,H.z+2.3-k*0.4],[H.x,H.y-0.2,H.z],44)}
    cut(fl,t,cuts.filter(x=>t>=x).pop()??-9);
    // 편지·타이머·페이지
    L1.style.display=t<E.hammock?'':'none';if(t<E.hammock)popEl(L1,t,E.env);
    let secs=null,col='#fff';
    if(t>=E.hammock&&t<E.ff)secs=86400-19-(t-E.hammock)*3;
    else if(t>=E.ff&&t<E.desk){const k=(t-E.ff)/(E.desk-E.ff);secs=86380*(1-ease(k))+432*ease(k)}
    else if(t>=E.desk&&t<E.slam){const k=(t-E.desk)/(E.slam-E.desk);secs=432*(1-k)+3*k;col='#ff5a4a'}
    else if(t>=E.slam&&t<E.stack){secs=3;col='#7dff9a'}
    if(secs!=null){tm.style.opacity=1;tm.style.top='330px';tm.innerHTML=`<small>${t>=E.slam?'Submitted with':'Time left to respond'}</small><span style="color:${col}">${fmtT(secs)}</span>`;tm.style.transform='translateX(-50%)'}else tm.style.opacity=0;
    chipX(c40,t,E.stack+0.15,E.p3);
    PG.style.display=t>=E.p3&&t<E.right?'':'none';if(t>=E.p3)popEl(PG,t,E.p3);ring.style.opacity=t>=E.flaw?1:0;ring.style.transform=`scale(${t>=E.flaw?pop((t-E.flaw)/0.3):0})`;
    chipX(an,t,E.annoy);
    caption(2,t);renderer.render(S2,C);
  };
};

// ---------- 4장면: 밤샘 토론 ----------
S[3]=()=>{
  const r=rng(1504),E=EV(3);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0x8a96e8,0x22263a,0.9));const mn=new THREE.DirectionalLight(0xcfd8ff,0.4);mn.position.set(-4,8,6);sc.add(mn);
  const fire=new THREE.PointLight(0xffa64d,9,12,1.4);fire.position.set(0,1.0,1.6);sc.add(fire);
  ground(sc,0x3d5a3a,300);stars(sc,160,r,{w:120,y0:10,h:40,z:-50});for(let i=0;i<20;i++)tree(sc,(r()-0.5)*50,-10-r()*25,1.3,0x2f5a3a);
  const bl=new THREE.Mesh(new THREE.PlaneGeometry(60,0.2),basic(0xcfcfcf));bl.rotation.x=-Math.PI/2;bl.position.set(0,0.02,0.6);bl.rotation.z=Math.PI/2;sc.add(bl);
  // 모닥불
  const fg=new THREE.Group();for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.8,6),lamb(0x5a3a22));l.rotation.z=Math.PI/2;l.rotation.y=i/5*Math.PI;l.position.y=0.06;fg.add(l)}
  const fl1=new THREE.Mesh(new THREE.ConeGeometry(0.25,0.7,8),basic(0xffa63a));fl1.position.y=0.4;fg.add(fl1);const fl2=new THREE.Mesh(new THREE.ConeGeometry(0.14,0.45,8),basic(0xffe07a));fl2.position.y=0.35;fg.add(fl2);
  const gl=glowSprite('rgba(255,170,80,1)',3);gl.position.y=0.5;fg.add(gl);fg.position.set(0,0,1.8);sc.add(fg);
  // 화이트보드: 빽빽한 도식
  const WB=whiteboard(sc,{w:3.6,h:2.2,base:0.8});WB.position.set(0,0,-0.6);
  {const {ctx:x,c,tex}=WB.userData;boardBase(x,c.width,c.height,{title:'WHY THIS WAR IS ILLOGICAL'});arrowsList(77,60).forEach(a=>drawArrow(x,a,1,null,4));x.font=`900 30px ${FONT}`;x.fillStyle='#3a1f4f';['∴','≠','∀x','P(war)≈0','see note 14','?!','if/then'].forEach((s,i)=>x.fillText(s,80+(i*137)%880,140+(i*97)%420));tex.needsUpdate=true}
  const PG=gen(rng(77),ENEMYG);PG.position.set(-1.3,0,0.2);PG.rotation.y=0.55;sc.add(PG);
  const G=gen(rng(55),GEN);G.position.set(1.4,0,0.3);G.rotation.y=-0.65;sc.add(G);
  // 잠든 병사들
  const sleepers=[];for(let i=0;i<22;i++){const side=i%2;const p=sol(r,side?ALLY:FOE);lie(p);const a=r()*Math.PI*2,rr2=4+r()*6;p.position.set(Math.cos(a)*rr2*(side?1:-1)*0.9+(side?3:-3),0.17,1.5+Math.sin(a)*3.5);p.rotation.z=r()*6;sc.add(p);sleepers.push(p)}
  const zs=[0,1,2,3].map(()=>zzz(sc));
  // 깨어 있는 두 병사 (초록·보라 나란히)
  const AJ=sol(rng(61),ALLY);lie(AJ);AJ.position.set(-2.15,0.17,5.6);sc.add(AJ);
  const AP=sol(rng(62),FOE);lie(AP);AP.position.set(-1.45,0.17,5.6);sc.add(AP);
  const C=cam(50);const fl=div('flash');const hr=chip('Debate: hour 7');const spk=sparkles(sc,8,r);
  return t=>{
    bgEl.style.background='linear-gradient(#0f1430,#26305a)';
    fire.intensity=8+Math.sin(t*13)*1.2+Math.sin(t*7.3)*0.8;fl1.scale.y=1+Math.sin(t*11)*0.12;fl2.scale.y=1+Math.sin(t*15)*0.15;
    standPose(PG);standPose(G);
    // INTP 장군: 보드에 쓰며 설명 / INTJ 장군: 팔짱
    const pu=PG.userData;pu.arms[1].rotation.x=-1.9+Math.sin(t*6)*0.15;pu.arms[1].rotation.z=-0.2;pu.arms[0].rotation.x=-0.6;
    if(t<E.two)crossArms(G);else{const gu=G.userData;gu.arms[1].rotation.x=-1.8+Math.sin(t*5+1)*0.15;gu.arms[1].rotation.z=0.2;gu.arms[0].rotation.x=-0.4}
    if(t>=at(3,'g8')&&t<E.two)G.userData.head.rotation.x=0.12;
    talk(PG,3,['p3'],t);talk(G,3,['g8'],t);
    // 두 병사: 고개를 서로 돌림
    AJ.userData.head.rotation.y=-0.6;AP.userData.head.rotation.y=0.6;talk(AJ,3,['s3'],t);talk(AP,3,['f2'],t);
    zs.forEach((z,i)=>{const p=sleepers[i*5];updZ(z,t+i*0.4,p.position.x,0.6,p.position.z,0.8)});
    updSpk(spk,t,[headPos(PG,0.3),headPos(G,0.3)],t>=E.two+0.6&&t<E.sol?1:0);
    const cuts=[at(3,'p3',-0.2),at(3,'g8',-0.15),E.two,E.sol];
    if(t<cuts[0]){const k=t/cuts[0];setCam(C,[0.5,4.6,10-k*1.2],[0,1.2,0],50)}
    else if(t<cuts[1]){const H=headPos(PG);setCam(C,[H.x+1.4,H.y+0.1,H.z+2.6],[H.x+0.3,H.y-0.25,H.z-0.2],48)}
    else if(t<cuts[2]){const H=headPos(G);setCam(C,[H.x-1.3,H.y+0.15,H.z+3.3],[H.x,H.y-0.45,H.z],44)}
    else if(t<cuts[3]){const k=(t-E.two)/(E.sol-E.two);setCam(C,[0,2.5,6.2-k*0.8],[0,1.45,-0.2],50)}
    else{setCam(C,[-1.8,3.0,6.6],[-1.8,0.1,4.3],50)}
    cut(fl,t,cuts.filter(x=>t>=x).pop()??-9);
    chipX(hr,t,E.hour,E.sol);
    caption(3,t);renderer.render(sc,C);
  };
};

// ---------- 5장면: 전쟁 3년째, 평화조약 초안 47 ----------
S[4]=()=>{
  const r=rng(1505),E=EV(4);setSky('#f2c79a','#f6e2c8');
  const sc=new THREE.Scene();outdoor(sc,{hi:1.6});ground(sc,0xa3b872,300);hills(sc,r,-45);for(let i=0;i<14;i++)tree(sc,(r()-0.5)*40,-12-r()*15,1.3,0x6faa5a);
  const bl=new THREE.Mesh(new THREE.PlaneGeometry(60,0.25),basic(0xffffff));bl.rotation.x=-Math.PI/2;bl.position.set(0,0.02,0);bl.rotation.z=Math.PI/2;sc.add(bl);
  table(sc,0,0,2.4,1.1,0x9a7652);
  const tt=textPlane('PEACE TREATY',1.2,0.22,{bg:'#fffdf3',fg:'#2a2a2a',fs:150});tt.rotation.x=-Math.PI/2;tt.position.set(0,0.905,0.25);sc.add(tt);
  const D47=stackM(0.75);D47.position.set(0.75,0.9,-0.05);sc.add(D47);const dl=topB(labelSprite('DRAFT 47',{fs:60,bg:'#3d5a26',fg:'#fff',size:0.003}));dl.position.set(0.75,1.85,-0.05);sc.add(dl);
  const BL=paper('#ffffff',null,0.4,0.54);BL.rotation.x=-Math.PI/2;BL.position.set(-0.75,0.91,0);sc.add(BL);const pl=topB(labelSprite('INTP: 0 pages',{fs:56,bg:'#5b5199',fg:'#fff',size:0.0019}));pl.position.set(-0.75,1.12,0.1);sc.add(pl);scaleBubble(pl,0);
  chair(sc,1.55,0,-Math.PI/2);chair(sc,-1.55,0,Math.PI/2);
  const G=gen(rng(55),GEN);sitPose(G);G.position.set(1.55,-0.28,0);G.rotation.y=-Math.PI/2;sc.add(G);
  const PG=gen(rng(77),ENEMYG);sitPose(PG);PG.position.set(-1.55,-0.28,0);PG.rotation.y=Math.PI/2;sc.add(PG);
  // 섞여서 노는 양국 병사들
  const crowd=[];for(let i=0;i<40;i++){const side=i%2;const p=sol(r,side?ALLY:FOE);const a=r()*Math.PI*2,rr2=5+r()*9;p.position.set(Math.cos(a)*rr2,0,Math.sin(a)*rr2*0.7-1);if(Math.abs(p.position.x)<3&&Math.abs(p.position.z)<2.5)p.position.x+=4;p.rotation.y=r()*6;const k=r();if(k<0.45){sitPose(p);p.position.y=-0.3}else if(k<0.65){lie(p);p.rotation.z=r()*6}sc.add(p);crowd.push({p,k,ph:r()*6})}
  for(let i=0;i<5;i++){const bl2=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.6),lamb(pick(r,[0xf28b8b,0x8bd1f2,0xf2c46b])));bl2.rotation.x=-Math.PI/2;bl2.position.set((i-2)*6+r()*2,0.02,6+r()*4);sc.add(bl2)}
  const C=cam(50);const fl=div('flash');const yr=chip('Year 3 of the war');
  const e1=div('endbig out','Year 3 of the war.<br>0 casualties.<br>Peace treaty:<br>“almost done.”'),e2=div('endsub out','INTJ or INTP: who wins?');
  return t=>{
    sitPose(G);sitPose(PG);
    // INTJ: 서류 톡톡 / INTP: 의자 뒤로 젖힘
    G.userData.arms[1].rotation.x=-1.2;if(t>=at(4,'g9',0.9)&&t<endOf(4,'g9'))G.userData.arms[1].rotation.x=-1.2+Math.max(0,Math.sin(t*12))*0.25;
    PG.userData.hip.rotation.x=-0.18;PG.userData.arms[0].rotation.x=-2.6;PG.userData.arms[1].rotation.x=-2.6;PG.userData.arms[0].rotation.z=-0.6;PG.userData.arms[1].rotation.z=0.6;setFace(PG,true);
    talk(G,4,['g9'],t);talk(PG,4,['p4'],t);
    crowd.forEach(q=>{if(q.k>=0.65){standPose(q.p);q.p.userData.arms[1].rotation.x=-2.6*Math.max(0,Math.sin(t*3+q.ph))}});
    scaleBubble(pl,t>=E.zero&&t<E.end?pop((t-E.zero)/0.3):0);
    const cuts=[at(4,'p4',-0.2),E.wide];
    if(t<cuts[0]){const H=headPos(G);setCam(C,[-2.4,2.7,3.0],[0.9,1.35,0],46)}
    else if(t<cuts[1]){const H=headPos(PG);setCam(C,[1.3,2.5,3.5],[H.x+0.4,H.y-0.55,H.z],46)}
    else{const k=ease((t-E.wide)/6);setCam(C,[0,3.5+k*6,5+k*9],[0,1+k*0.6,0],50)}
    cut(fl,t,cuts.filter(x=>t>=x).pop()??-9);
    chipX(yr,t,E.yr,E.end);
    popEl(e1,t,E.end);popEl(e2,t,E.sub);if(t<E.end)e1.style.opacity=0;if(t<E.sub)e2.style.opacity=0;
    if(t<E.end)caption(4,t);else{const c=ui.querySelector('.cap');if(c)c.style.opacity=0}
    renderer.render(sc,C);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
