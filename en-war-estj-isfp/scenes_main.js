
// ================= ESTJ 나라 vs ISFP 나라 전쟁편 =================
const EB={bg:'#ffe3bd',fg:'#5a3500'},FB2={bg:'#d6f7e8',fg:'#1f5a42'},THB={bg:'#ffffff',fg:'#555566'};
const ES={shirt:0x4a5f8f,pants:0x2f3c5e,helm:0x3e507a};
const FS={shirt:0xbfe9d6,pants:0x86c9ad,helm:0x9fdcc2};
const GEN_E={shirt:0x3e507a,pants:0x27324f,cap:0x33436a};
const GEN_F={shirt:0xa8e0c8,pants:0x6fae93,cap:0x86cdb0};
const BLK=[0xf7c6d0,0xc9d8f5,0xf5e2a8,0xc8ecd8,0xe0cff5];
function eS(r){const p=estjS(r,ES);setFace(p,false);return p}
function eG(r){const p=estjG(r,GEN_E);setFace(p,false);return p}
function fS(r){const p=soldier(r,FS);setFace(p,true);return p}
function fG(r){const p=general(r,GEN_F);setFace(p,true);return p}
function eyes(p){const h=p.userData.head;return [h.children[2],h.children[4]]}
function sleepy(p,k=1){eyes(p).forEach(e=>e.scale.y=1-0.8*k)}
function helmOff(p){const h=p.userData.head;h.children[1].visible=true;h.children.forEach(c=>{if(c.geometry&&(c.geometry.type==='SphereGeometry'&&c.geometry.parameters.radius>0.28||c.geometry.type==='CylinderGeometry'&&c.geometry.parameters.radiusTop>0.3))c.visible=false})}
// 눕기: 그룹 안에서 몸을 눕힘(머리는 -z, 얼굴은 위)
function lieGroup(p,o={}){const g=new THREE.Group();g.add(p);p.rotation.set(-Math.PI/2,0,0);p.position.set(0,o.y??0.17,0.0);standPose(p);
  if(o.blanket!==false){const b=new THREE.Mesh(new THREE.BoxGeometry(0.78,0.3,1.45),lamb(o.bc??0xf7c6d0));b.position.set(0,(o.y??0.17)+0.2,-0.62);g.add(b);g.userData.blk=b}
  g.userData.p=p;return g}
function zzz(scene,n=3){const a=[];for(let i=0;i<n;i++){const s=textSprite('Z',80,'#ffffff',0.004);scene.add(s);a.push({s,ph:i/n})}return a}
function updZ(a,t,pos,on=1){a.forEach(q=>{const lt=(t*0.45+q.ph)%1;const k=Math.sin(lt*Math.PI)*on;q.s.visible=k>0.03;q.s.position.set(pos.x+lt*0.45,pos.y+lt*0.8,pos.z);q.s.scale.set(q.s.userData.base[0]*(0.6+lt*0.6)*k,q.s.userData.base[1]*(0.6+lt*0.6)*k,1)})}
function hammock(scene,x,z,o={}){const g=new THREE.Group();const L=2.4;
  for(const s of[-1,1]){const pt=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,1.5,6),lamb(0x7a5a3c));pt.position.set(0,0.75,s*L/2);g.add(pt)}
  const bed=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.08,L-0.3),lamb(o.col??0xf2d48a));bed.position.y=0.55;g.add(bed);
  for(const s of[-1,1]){const lip=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.18,L-0.3),lamb(o.col??0xf2d48a));lip.position.set(s*0.43,0.64,0);g.add(lip)}
  for(const s of[-1,1])for(const sx of[-1,1]){const rp=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.02,0.32),lamb(0xd8c8a0));rp.position.set(sx*0.4,0.85,s*(L/2-0.12));rp.rotation.x=s*0.9;g.add(rp)}
  g.position.set(x,0,z);g.rotation.y=o.ry??0;scene.add(g);return g}
function cupMesh(col=0xffffff){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.075,0.2,14),lamb(col));c.position.y=0.1;g.add(c);
  const h=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.015,5,10),lamb(col));h.position.set(0.1,0.11,0);g.add(h);return g}
function bookMesh(col){const m=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.06,0.22),lamb(col));return m}
function plant(scene,x,z,s=1){const g=new THREE.Group();const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.15,0.3,8),lamb(0xd98c6a));pot.position.y=0.15;g.add(pot);
  const lf=new THREE.Mesh(new THREE.IcosahedronGeometry(0.35,0),lamb(0x7cc28a));lf.position.y=0.5;lf.scale.y=1.3;g.add(lf);g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);return g}
function polaroids(scene,x,y,z,n=6){const g=new THREE.Group();const cols=['#ffd1dc','#bde7ff','#ffe9a8','#c8f0d8','#e0cff5','#ffd6b0'];
  const rope=new THREE.Mesh(new THREE.BoxGeometry(n*0.42,0.012,0.012),lamb(0xa07a5a));g.add(rope);
  for(let i=0;i<n;i++){const t=canvasTex(80,96,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle=cols[i%6];c.fillRect(8,8,w-16,h-30)});
    const m=new THREE.Mesh(new THREE.PlaneGeometry(0.26,0.31),new THREE.MeshBasicMaterial({map:t}));m.position.set((i-(n-1)/2)*0.42,-0.2-(i%2)*0.04,0.01);m.rotation.z=(i%3-1)*0.12;g.add(m)}
  g.position.set(x,y,z);scene.add(g);return g}
function laptop(draw){const g=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.03,0.5),lamb(0x9aa0aa));g.add(base);
  const c=document.createElement('canvas');c.width=768;c.height=480;const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const lid=new THREE.Group();lid.position.set(0,0.015,-0.24);g.add(lid);
  const back=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.48,0.02),lamb(0x9aa0aa));back.position.set(0,0.24,0);lid.add(back);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.44),new THREE.MeshBasicMaterial({map:tex}));scr.position.set(0,0.24,0.012);lid.add(scr);lid.rotation.x=-0.18;
  g.userData={c,ctx:c.getContext('2d'),tex,lid,draw};return g}
const SHEETC=['#ff6b6b','#ff9f43','#ffd84d','#5ccf7a','#4dabf7','#b197fc'];
function drawSheet(x,w,h){x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#1f7a3d';x.fillRect(0,0,w,46);x.fillStyle='#fff';x.font=`900 30px ${FONT}`;x.fillText('Occupy_ISFP_Nation_v27.xlsx',16,33);
  const r=rng(7);for(let i=0;i<9;i++)for(let j=0;j<6;j++){x.fillStyle=SHEETC[(i*3+j*2+Math.floor(r()*3))%6];x.globalAlpha=0.55+r()*0.4;x.fillRect(14+j*124,60+i*45,118,40)}x.globalAlpha=1;
  x.strokeStyle='#e0e0e0';x.lineWidth=2;for(let i=0;i<=9;i++){x.beginPath();x.moveTo(14,60+i*45);x.lineTo(14+6*124,60+i*45);x.stroke()}}
function postit(text,o={}){const t=canvasTex(300,300,(x,w,h)=>{x.fillStyle='#ffe66b';x.fillRect(0,0,w,h);x.fillStyle='rgba(0,0,0,.06)';x.fillRect(0,0,w,26);
  x.strokeStyle='#ff9f2e';x.lineWidth=8;x.beginPath();x.arc(150,140,46,0,Math.PI*2);x.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;x.beginPath();x.moveTo(150+Math.cos(a)*62,140+Math.sin(a)*62);x.lineTo(150+Math.cos(a)*86,140+Math.sin(a)*86);x.stroke()}
  x.fillStyle='#4a3a10';x.font=`900 40px ${FONT}`;x.textAlign='center';x.fillText(text||'',150,265)});
  return new THREE.Mesh(new THREE.PlaneGeometry(o.s||0.22,o.s||0.22),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}))}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag">ESTJ vs ISFP × WAR</div><div class="title1 out" style="color:${C_E};font-size:150px;letter-spacing:-4px;top:290px;line-height:1.02"><span style="font-size:86px;color:#fff;letter-spacing:-2px">What if</span><br>ESTJ Nation</div><div class="title2 out" style="color:${C_F};font-size:132px;letter-spacing:-4px;top:625px">&amp; ISFP Nation</div><div class="title3 out" style="top:790px">went to war?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
function kphone(title,sub,o={}){const el=div('kphone',`<div class="screen"><div class="head">${title}<small>${sub||''}</small></div><div class="msgs"></div><div class="inp"><div class="box"></div><div class="sd">↑</div></div></div>`);
  if(o.top!=null)el.style.top=o.top+'px';return {el,msgs:el.querySelector('.msgs'),box:el.querySelector('.box')}}
function kmsg(P,who,text,o={}){const row=document.createElement('div');row.className='row'+(o.me?' me':'');
  if(o.me){row.innerHTML=`<div class="meta"><span class="un">${o.un??''}</span><span class="tm">${o.tm||''}</span></div><div class="b">${text}</div>`}
  else{row.innerHTML=`<div class="av" style="background:${o.av||'#86cdb0'}">${o.ini||''}</div><div><div class="who">${who}</div><div style="display:flex;align-items:flex-end;gap:10px"><div class="b">${text}</div><div class="meta"><span class="un">${o.un??''}</span><span class="tm">${o.tm||''}</span></div></div></div>`}
  P.msgs.appendChild(row);row.style.display='none';return row}
function showRow(row,t,t0,t1=1e9){const on=t>=t0&&t<t1;row.style.display=on?'flex':'none';if(on){const k=pop((t-t0)/0.25);row.style.transform=`scale(${0.7+0.3*k})`;row.style.transformOrigin=row.classList.contains('me')?'right bottom':'left bottom';row.style.opacity=clamp01((t-t0)/0.08)}}
{const st=document.createElement('style');st.textContent=`
.tag{white-space:nowrap}
.clock{top:340px !important}
.vsl{position:absolute;left:535px;top:830px;width:10px;height:1090px;background:#fff;box-shadow:0 0 18px rgba(0,0,0,.25)}
.vsb{position:absolute;left:50%;top:1450px;transform:translateX(-50%);width:150px;height:150px;border-radius:50%;background:#2a2a2a;color:#ffd84d;font-size:72px;font-weight:900;display:flex;align-items:center;justify-content:center;border:8px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.bign{position:absolute;left:0;right:0;top:470px;text-align:center;font-size:330px;letter-spacing:-6px;color:#ffd84d}
.tabl{position:absolute;left:50%;top:110px;transform:translateX(-50%);width:760px;background:#1d1f26;border-radius:44px;padding:22px;box-shadow:0 30px 70px rgba(0,0,0,.4)}
.tabl .sc{background:#fff;border-radius:28px;padding:34px 40px}
.tabl .fn{font-size:46px;font-weight:900;color:#2a2a2a}
.tabl .rw{font-size:38px;font-weight:700;color:#666;margin-top:14px}
.tabl .rd{margin-top:22px;display:inline-block;background:#e6f7ea;color:#1f8a3d;font-size:52px;font-weight:900;padding:8px 26px;border-radius:18px}
.typ{display:flex;gap:10px;padding:22px 26px;background:#e9e9eb;border-radius:36px}
.typ span{width:18px;height:18px;border-radius:50%;background:#9a9aa8}
.kphone .av{font-size:30px}
.thk{position:absolute;left:50%;top:330px;transform:translateX(-50%);width:760px;height:430px;background:#fff;border-radius:200px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
.thk .it{position:absolute;top:110px;width:330px;text-align:center}
.thk .it b{display:block;font-size:64px;font-weight:900;color:#333;margin-top:16px}
.thk .fl{height:120px;position:relative}
.thk .fl i{position:absolute;width:56px;height:56px;border-radius:50%;background:#ffb3c8}
.thk .wv{font-size:110px;font-weight:900;color:#4dabf7;line-height:120px;letter-spacing:-10px}
.thk:after{content:'';position:absolute;left:470px;bottom:-60px;width:60px;height:60px;border-radius:50%;background:#fff}
.stamp3{position:absolute;left:50%;top:420px;transform:translateX(-50%) rotate(-10deg);border:12px solid #e23b3b;color:#e23b3b;font-size:74px;font-weight:900;padding:2px 36px;border-radius:26px;white-space:nowrap;background:rgba(255,255,255,.75)}
.todo{position:absolute;left:150px;top:450px;width:780px;height:780px;background:#fffdf6;border-radius:26px;box-shadow:0 30px 70px rgba(0,0,0,.3);padding:50px 56px;box-sizing:border-box}
.todo h2{margin:0 0 14px;font-size:58px;font-weight:900;color:#2a2a2a}
.todo .r{display:flex;align-items:center;gap:22px;font-size:44px;font-weight:700;color:#333;padding:13px 0;border-bottom:3px solid #eee}
.todo .r i{font-style:normal;width:54px;height:54px;border:5px solid #444;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:42px;color:#1f8a3d;font-weight:900;flex:none}
.todo .r small{font-size:40px;color:#888;width:130px;flex:none}
.todo .pi{position:absolute;left:90px;bottom:40px;width:600px;height:220px;background:#ffe66b;box-shadow:0 14px 30px rgba(0,0,0,.25);transform:rotate(-4deg);padding:34px 40px;box-sizing:border-box;font-family:'Noto Sans CJK KR'}
.todo .pi .r{border:none;font-size:44px;color:#4a3a10;padding:0}
.todo .pi .r i{border-color:#4a3a10}
.todo .pi u{display:block;text-decoration:none;font-size:36px;color:#7a6020;margin:16px 0 0 76px;font-weight:700}
.todo .pi .sun{position:absolute;right:36px;top:24px;width:80px;height:80px;border-radius:50%;border:8px solid #ff9f2e}
.sch{position:absolute;left:150px;top:450px;width:780px;background:#fff;border-radius:30px;box-shadow:0 30px 70px rgba(0,0,0,.3);overflow:hidden}
.sch h3{margin:0;background:#33436a;color:#fff;font-size:50px;font-weight:900;padding:26px 40px}
.sch .r{display:flex;gap:26px;font-size:42px;font-weight:700;color:#444;padding:24px 40px;border-bottom:3px solid #eee}
.sch .r b{width:300px;flex:none;color:#33436a}
.sch .hl{background:#d6f7e8;color:#1f5a42;font-weight:900}
.sch .hl b{color:#1f5a42}
.statbox{position:absolute;left:50%;top:460px;transform:translateX(-50%);display:flex;gap:30px}
.statbox div{background:rgba(255,255,255,.95);border-radius:30px;padding:16px 46px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.statbox small{display:block;font-size:40px;font-weight:700;color:#666}
.statbox b{display:block;white-space:nowrap;font-size:110px;font-weight:900;color:#e2552d;line-height:1.1}
.dim{position:absolute;inset:0;background:rgba(20,16,30,.62)}
`;document.head.appendChild(st)}
function popX(el,t,t0){el.style.transform=`translateX(-50%) scale(${pop((t-t0)/0.3)})`;el.style.opacity=clamp01((t-t0)/0.08)}
function vis(el,on){el.style.display=on?'':'none'}

// ===== 0. 정각 개전 → 텅 빈 국경 =====
S[0]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8f2,30,95);addLights(scene,{hemi:1.45});
  const r=rng(51);field(scene,r,{mz:-1});
  const ARMY=[];for(let row=0;row<5;row++)for(let c=0;c<11;c++){const p=eS(r);aim(p);scene.add(p);ARMY.push({p,x:(c-5)*1.15,row,ph:r()*6})}
  const G=eG(r);scene.add(G);const AI=eS(r);scene.add(AI);
  const tab=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.24,0.02),lamb(0x22242c));holdIn(AI,tab,1,0,-0.62,0.08);
  const fl=flag(scene,-7.5,8,0x4a5f8f,5),fl2=flag(scene,-7.5,14,0x4a5f8f,5);
  // ISFP 초소(제목 오른쪽 화면)
  const HX=-16,HZ=-14;const hm=hammock(scene,HX,HZ,{col:0xbfe9d6});const gp=fS(r);helmOff(gp);sleepy(gp,1);const lg=lieGroup(gp,{bc:0xf7c6d0,y:0.62});
  lg.position.set(HX,0,HZ-0.85);lg.rotation.y=Math.PI;scene.add(lg);const zA=zzz(scene,3);
  const booth=new THREE.Mesh(new THREE.BoxGeometry(1.4,2.2,1.4),lamb(0xbfe9d6));booth.position.set(HX-1.3,1.1,HZ-3.2);scene.add(booth);
  const broof=new THREE.Mesh(new THREE.ConeGeometry(1.2,0.7,4),lamb(0x86c9ad));broof.rotation.y=Math.PI/4;broof.position.set(HX-1.3,2.55,HZ-3.2);scene.add(broof);
  
  plant(scene,HX+1.0,HZ-2.4,1.2);
  // 굴러가는 풀뭉치
  const tw=new THREE.Mesh(new THREE.IcosahedronGeometry(0.35,0),new THREE.MeshLambertMaterial({color:0xc2a46a,flatShading:true,wireframe:false}));scene.add(tw);
  const C=cam(50),CL=cam(46),CR=cam(46);const T=titleUI();const E=EV(0);
  const vsl=div('vsl','');const vsb=div('vsb','VS');
  const clk=chip('AM 08:59:55');const bign=div('bign out','');
  const ch=chip('ISFP Army attendance: 0');
  const tb=div('tabl','<div class="sc"><div class="fn">Declaration_of_War.pdf</div><div class="rw">To: ISFP Nation, Dept. of Defense</div><div class="rw">Sent: Yesterday 9:04 PM</div><div class="rd">Read ✓</div></div>');
  const bG=sb(scene,'09:00 WAR',0,0,0,{c:EB,size:0.0022});
  return t=>{
    const n1e=endOf(0,'g1')-2.4,g1=at(0,'g1'),g2=at(0,'g2'),GO=E.go,BD=E.border,g3=at(0,'g3'),s1=at(0,'s1');
    const TT=at(0,'g1')-0.25; // 타이틀 끝
    setSky('#9fc4ec','#e8f1fb 70%');
    const charge=t>GO;const arr=t>BD;
    const zs=6.2;const zEnd=0.6;const k=charge?clamp01((t-GO)/(BD-GO)):0;
    ARMY.forEach(q=>{const z0=zs+q.row*1.3;const z=z0+(zEnd-zs)*k+(t<TT?Math.max(0,TT-t)*0.9:0);q.p.position.set(q.x,0,z);q.p.rotation.y=Math.PI;
      if(t<TT){walkPose(q.p,t*7+q.ph,0.45);aim(q.p)}else if(charge&&!arr){runPose(q.p,t*12+q.ph);aim(q.p)}else{standPose(q.p);q.p.userData.hip.rotation.x=0;aim(q.p)}
      if(arr){const s=clamp01((t-BD)/0.25);q.p.userData.hip.rotation.x=-0.25*Math.sin(s*Math.PI)}});
    const gz=charge?3.4+(-0.4-3.4)*k:3.4;G.position.set(t>g3-0.5?-0.45:-0.55,0,gz-0.6);G.rotation.y=Math.PI;standPose(G);G.userData.hip.rotation.x=0;
    if(t>g1-0.2&&t<g2+1.9)watchLook(G,clamp01((t-g1+0.2)/0.3));
    if(t>GO-0.3&&t<BD){armUp(G,1,clamp01((t-GO+0.3)/0.2))}
    if(charge&&!arr)runPose(G,t*12);
    if(t>g3-0.2){G.rotation.y=Math.PI-1.79*ease((t-g3+0.2)/0.35)}
    AI.position.set(0.45,0,gz-0.4);AI.rotation.y=Math.PI;standPose(AI);AI.userData.hip.rotation.x=0;if(charge&&!arr)runPose(AI,t*12+1);
    if(t>g3-0.05){AI.rotation.y=Math.PI+0.7*ease((t-g3+0.05)/0.35)}
    tab.visible=t>s1-0.4;if(tab.visible){const a=AI.userData.arms[1];a.rotation.x=-1.2;a.rotation.z=-0.2}
    talk(G,0,['g1','g2','g3'],t);talk(AI,0,['s1'],t);
    waveFlag(fl,t);waveFlag(fl2,t);
    updZ(zA,t,{x:HX+0.1,y:1.05,z:HZ+0.75},1);sleepy(gp,1);
    tw.visible=arr;if(arr){const u=(t-BD)*1.6;tw.position.set(-6+u,0.35,-9);tw.rotation.z=-u*2.5}
    // 카메라
    if(t<g1-0.3){}
    else if(t<GO-0.1){const kk=ease((t-g1)/1.5);setCam(C,lerp3([-1.2,2.15,0.2],[-1.0,2.1,0.8],kk),[-0.55,2.25,3.2],46)}
    else if(t<BD){const kk=ease((t-GO)/(BD-GO));setCam(C,lerp3([10,4.6,10],[9,4.0,5],kk),[0,1.0,-1],52)}
    else if(t<g3-0.3){const kk=ease((t-BD)/1.8);setCam(C,lerp3([0,6.0,13],[0,6.8,15],kk),[0,0.4,-9],50)}
    else{setCam(C,[0.0,1.75,gz-5.4],[0.0,1.55,gz-0.5],46)}
    scaleBubble(bG,0);
    // UI
    T.forEach((e,i)=>{const T0=[0.05,0.1,0.15,0.2][i];e.style.transform=(i==0?'translateX(-50%) ':'')+`scale(${pop((t-T0)/0.35)})`;e.style.opacity=t<TT?clamp01((t-T0)/0.1):0});
    const W0=E.watch;const sec=t<W0?55:Math.min(60,55+Math.floor((t-W0)/((GO-W0)/5)));clk.textContent=sec>=60?'AM 09:00:00':`AM 08:59:${sec}`;
    clk.style.opacity=t>TT&&t<BD?1:0;clk.style.transform='translateX(-50%)';clk.style.background=sec>=60?'#ffd84d':'rgba(255,255,255,.92)';
    let ni=-1;E.cnt.forEach((c,i)=>{if(t>=c)ni=i});bign.textContent=['3','2','1'][ni]||'';bign.style.opacity=ni>=0&&t<GO?1:0;if(ni>=0)bign.style.transform=`scale(${pop((t-E.cnt[ni])/0.25)})`;
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip&&t<E.tab-0.1?1:0;
    popX(tb,t,E.tab);tb.style.opacity=t>E.tab?1:0;
    caption(0,t);
    const split=t<TT;vsl.style.display=split?'block':'none';vsb.style.display=split?'flex':'none';vsb.style.transform=`translateX(-50%) scale(${pop((t-0.2)/0.3)})`;
    if(split){
      renderer.setScissorTest(true);const hw=W/2;
      CL.aspect=hw/H;CL.updateProjectionMatrix();CL.position.set(2.4,2.7,-1.6+t*0.15);CL.lookAt(0.0,1.9,7.5);
      renderer.setViewport(0,0,hw,H);renderer.setScissor(0,0,hw,H);renderer.render(scene,CL);
      CR.aspect=hw/H;CR.updateProjectionMatrix();CR.position.set(HX+3.4,3.3,HZ+2.2-t*0.1);CR.lookAt(HX-0.1,1.25,HZ+0.3);
      renderer.setViewport(hw,0,hw,H);renderer.setScissor(hw,0,hw,H);renderer.render(scene,CR);
      renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);
    }else{renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);renderer.render(scene,C)}
  };
};

// ===== 1. '다음에' =====
S[1]=()=>{
  setSky('#f6e6d8','#fff6ee 70%');
  const scene=new THREE.Scene();addLights(scene,{hemi:1.5,sun:0xfff2e0});
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(14,14),lamb(0xe8d6bf));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const wall=new THREE.Mesh(new THREE.BoxGeometry(14,5,0.2),lamb(0xd6f0e4));wall.position.set(0,2.5,-2.4);scene.add(wall);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.4),basic(0xfff3c8));win.position.set(1.6,2.6,-2.28);scene.add(win);
  for(const s of[-1,1]){const cu=new THREE.Mesh(new THREE.BoxGeometry(0.5,1.7,0.06),lamb(0xf7c6d0));cu.position.set(1.6+s*1.05,2.6,-2.22);scene.add(cu)}
  const bedB=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.45,2.6),lamb(0xc9a27a));bedB.position.set(0,0.22,-0.9);scene.add(bedB);
  const mat=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.2,2.5),lamb(0xffffff));mat.position.set(0,0.55,-0.9);scene.add(mat);
  const pil=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.18,0.5),lamb(0xfff4f8));pil.position.set(0,0.74,-1.9);scene.add(pil);
  const r=rng(9);const P=fG(r);sleepy(P,0.35);const L=lieGroup(P,{y:0.72,bc:0xbfe9d6});L.position.set(0,0,0.35);scene.add(L);
  const blk=L.userData.blk;blk.scale.set(1.7,1.1,1.1);
  const ph=phoneMesh(0xfff7c0);scene.add(ph);plant(scene,-1.6,-1.8,1);
  const lampG=glowSprite('rgba(255,220,160,1)',0.9);lampG.material.opacity=0.6;lampG.position.set(-1.5,1.7,-1.9);scene.add(lampG);
  const C=cam(44);const E=EV(1);
  const bT=sb(scene,'typing · · ·',0,0,0,{c:THB,size:0.0018});const bK=sb(scene,'…a date…?',0,0,0,{c:FB2,size:0.0019});
  const chT=chip('typing… for 47 min');
  const P2=kphone('ISFP General','',{top:150});
  const m0=kmsg(P2,'','Please confirm the declaration of war. Today, 09:00, border.',{me:true,tm:'8:12 AM',un:''});
  const m1=kmsg(P2,'ISFP General','<div class="typ"><span></span><span></span><span></span></div>',{ini:'ISFP'});m1.querySelector('.b').style.padding='0';m1.querySelector('.b').style.background='transparent';
  const m2=kmsg(P2,'ISFP General','omg today\'s kinda… can we do it another time? 🥺',{ini:'ISFP',tm:'9:03 AM'});
  const m3=kmsg(P2,'','Another time WHEN? Give me a date and a time.',{me:true,tm:'9:03 AM',un:'Read'});
  const m4=kmsg(P2,'ISFP General','<div class="typ"><span></span><span></span><span></span></div>',{ini:'ISFP'});m4.querySelector('.b').style.padding='0';m4.querySelector('.b').style.background='transparent';
  const ch2=chip('War date: TBD');
  return t=>{
    const RP=E.reply,SD=E.send,k1=at(1,'k1'),FL=E.flip,PH0=RP-0.3,PH1=k1-0.25;
    const phonePhase=t>PH0&&t<PH1;P2.el.style.display=phonePhase?'block':'none';
    if(phonePhase){P2.el.style.transform=`scale(${0.9+0.1*pop((t-PH0)/0.3)})`;
      showRow(m0,t,PH0-0.01);showRow(m1,t,PH0+0.05,RP);showRow(m2,t,RP);showRow(m3,t,SD-0.05);showRow(m4,t,SD+0.35);
      [m1,m4].forEach(m=>m.querySelectorAll('.typ span').forEach((s,i)=>{s.style.opacity=0.35+0.65*Math.max(0,Math.sin(t*7-i*0.9))}));
      P2.box.textContent=t>SD-1.6&&t<SD-0.05?'Another time WHEN? Give me a date…'.slice(0,Math.floor((t-SD+1.6)/1.5*36)):''}
    // 3D: 침대 속 장군 + 폰
    const flip=t>FL;
    const a=P.userData.arms[1];
    const hp=headPos(P,0);
    if(!flip){ph.visible=true;ph.position.set(hp.x+0.32,hp.y+0.34,hp.z+0.42);ph.rotation.set(-Math.PI/2+0.25,0,0);sleepy(P,0.35)}
    else{const f=clamp01((t-FL)/0.25);ph.position.set(0.45,0.72,-0.35);ph.rotation.set(-Math.PI/2*f,0,0);ph.visible=f<1;sleepy(P,1)}
    const cover=clamp01((t-FL-0.25)/0.45);blk.position.z=-0.62+cover*-0.45;blk.scale.z=1.2+cover*0.55;blk.position.y=0.92+cover*0.05;
    P.userData.head.visible=cover<0.95;
    bT.position.set(hp.x,hp.y+0.65,hp.z);show(bT,t,0.25,PH0);if(t<PH0){const d=Math.floor(t*3)%4;setBubble(bT,'typing '+'· · ·'.slice(0,d*2),{bg:THB.bg,fg:THB.fg,fs:64,size:0.0018});scaleBubble(bT,pop((t-0.25)/0.25))}
    bK.position.set(hp.x,hp.y+0.65,hp.z);show(bK,t,k1,FL);
    if(t<PH0){const kk=ease(t/2.2);setCam(C,lerp3([1.7,3.4,2.4],[1.4,3.1,1.9],kk),[0.0,1.1,-1.2],46)}
    else{const kk=ease((t-PH1)/2.5);setCam(C,lerp3([1.4,3.1,1.9],[1.9,3.9,3.0],kk),[0.0,1.1,-1.0],46)}
    popX(chT,t,E.chip);chT.style.opacity=t>E.chip&&t<PH0?1:0;
    popX(ch2,t,E.chip2);ch2.style.opacity=t>E.chip2?1:0;
    caption(1,t);renderer.render(scene,C);
  };
};

// ===== 2. 점령 대신 수납 =====
S[2]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8f2,24,80);addLights(scene,{hemi:1.45});
  const r=rng(77);ground(scene,0x9cb97a,300);
  for(let i=0;i<10;i++)tree(scene,(i-4.5)*4.5+r()*2,-26-r()*5,1.1,0x76a866);
  // 막사 외관(멀리) + 내부(원점 근처)
  const HXZ=[0,-14];const hut=new THREE.Group();const hw=new THREE.Mesh(new THREE.BoxGeometry(9,4,7),lamb(0xbfe9d6));hw.position.y=2;hut.add(hw);
  const hr=new THREE.Mesh(new THREE.ConeGeometry(6.4,2.2,4),lamb(0x86c9ad));hr.rotation.y=Math.PI/4;hr.position.y=5.1;hr.scale.z=0.78;hut.add(hr);
  const door=new THREE.Mesh(new THREE.BoxGeometry(1.6,2.4,0.1),lamb(0xffd6e0));door.position.set(0,1.2,3.58);hut.add(door);
  const sgn=labelSprite('ISFP BARRACKS',{fs:60,bg:'#fff',fg:'#1f5a42',size:0.005});sgn.position.set(0,3.4,3.7);hut.add(sgn);
  hut.position.set(HXZ[0],0,HXZ[1]);scene.add(hut);
  const COL=[];for(let row=0;row<4;row++)for(let c=0;c<3;c++){const p=eS(r);scene.add(p);COL.push({p,x:(c-1)*1.1,row,ph:r()*6})}
  const G=eG(r);scene.add(G);
  // 내부 세트(별도 공간, x=40)
  const IX=40;const room=new THREE.Group();room.position.set(IX,0,0);scene.add(room);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(10,9),lamb(0xe8d6bf));fl.rotation.x=-Math.PI/2;fl.position.y=0.02;room.add(fl);
  const bw=new THREE.Mesh(new THREE.BoxGeometry(10,4.5,0.2),lamb(0xd6f0e4));bw.position.set(0,2.25,-3.5);room.add(bw);
  for(const s of[-1,1]){const sw=new THREE.Mesh(new THREE.BoxGeometry(0.2,4.5,9),lamb(0xcbe9db));sw.position.set(s*5,2.25,1);room.add(sw)}
  const rug=new THREE.Mesh(new THREE.CircleGeometry(1.9,24),lamb(0xf7c6d0));rug.rotation.x=-Math.PI/2;rug.position.set(0,0.04,0.2);room.add(rug);
  const shelf=new THREE.Group();for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.08,0.5),lamb(0xc9a27a));b.position.set(0,0.8+i*0.75,0);shelf.add(b)}
  for(const s of[-1,1]){const sd=new THREE.Mesh(new THREE.BoxGeometry(0.08,2.4,0.5),lamb(0xb8916a));sd.position.set(s*1.8,1.6,0);shelf.add(sd)}
  shelf.position.set(-1.6,0,-3.1);room.add(shelf);
  const LBL=['BOOKS','MUGS','PILLOWS'];LBL.forEach((l,i)=>{const s=labelSprite(l,{fs:40,bg:'#ffffff',fg:'#33436a',size:0.0028,r:8});s.position.set(-2.6,0.95+i*0.75-0.12,-2.8);room.add(s)});
  const rack=new THREE.Group();const rb=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.05,0.3),lamb(0x8a8f99));rack.add(rb);const rp=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.5,6),lamb(0x8a8f99));rp.position.y=0.25;rack.add(rp);
  rack.position.set(-0.6,1.6,-3.0);room.add(rack);
  const rkl=labelSprite('MUG RACK',{fs:46,bg:'#ffd84d',fg:'#3a2a00',size:0.0024,r:8});rkl.position.set(-0.6,2.15,-2.85);room.add(rkl);
  polaroids(room,1.9,3.3,-3.38,6);plant(room,4.2,-2.8,1.3);plant(room,-4.2,2.2,1.1);
  const lampG=glowSprite('rgba(255,214,150,1)',2.4);lampG.position.set(3.4,1.6,-2.6);room.add(lampG);
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.28,16,12),new THREE.MeshBasicMaterial({color:0xffe7b0}));lamp.position.set(3.4,1.5,-2.7);room.add(lamp);
  const stand=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.06,1.4,6),lamb(0x7a5a3c));stand.position.set(3.4,0.7,-2.7);room.add(stand);
  const tbl=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.08,16),lamb(0xffffff));tbl.position.set(2.0,0.5,0.6);room.add(tbl);
  const tl=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.5,6),lamb(0xdddddd));tl.position.set(2.0,0.25,0.6);room.add(tl);
  // 누운 ISFP 병사들
  const SL=[];[[-2.8,1.0,Math.PI+0.4],[-0.5,1.3,-Math.PI/2],[0.3,-1.0,Math.PI/2+0.2],[3.6,1.4,Math.PI-0.5]].forEach(([x,z,ry],i)=>{const p=fS(r);helmOff(p);sleepy(p,1);const g=lieGroup(p,{bc:BLK[i%5]});g.position.set(x,0,z);g.rotation.y=ry;room.add(g);SL.push({g,p})});
  // 흩어진 물건 → 선반
  const ITEMS=[];const SLOT=[];
  const books=[0xff9f9f,0x9fc6ff,0xffe08a,0xa8e6b8,0xd0b8ff];books.forEach((c,i)=>{const m=bookMesh(c);room.add(m);ITEMS.push({m,f:[-3+r()*6,0.03,-1.2+r()*3.6],fr:[0,r()*3,0],to:[-3.0+i*0.32,0.8+0.04+0.11,-3.1],tr:[0,0,Math.PI/2]})});
  const cups=[0xffffff,0xffd1dc,0xbde7ff];cups.forEach((c,i)=>{const m=cupMesh(c);room.add(m);ITEMS.push({m,f:[-2.5+r()*5,0.0,-0.5+r()*3],fr:[Math.PI/2,r()*3,0],to:[-2.1+i*0.35,1.55+0.04,-3.1],tr:[0,0,0]})});
  const cush=[0xf7c6d0,0xc9d8f5,0xf5e2a8,0xe0cff5];cush.forEach((c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.18,0.5),lamb(c));room.add(m);ITEMS.push({m,f:[-3.5+r()*7,0.09,-1+r()*3],fr:[0,r()*3,0.2],to:[-2.9+i*0.55,2.3+0.13,-3.1],tr:[0,0,0]})});
  const socks=[0xffffff,0xffb3c8];socks.forEach((c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.05,0.3),lamb(c));room.add(m);ITEMS.push({m,f:[-1+r()*3,0.03,1.2+r()],fr:[0,r()*3,0],to:[-0.6+i*0.2,2.3+0.06,-3.1],tr:[0,0,0]})});
  ITEMS.forEach(it=>it.f[1]+=0.04);
  const special=cupMesh(0xffe0a0);room.add(special);special.position.set(2.05,0.54,0.6);special.rotation.z=0.35;
  // 진입한 ESTJ 병사들
  const IN=[];[[-1.4,3.4],[0,3.8],[1.4,3.4],[2.8,3.6]].forEach(([x,z])=>{const p=eS(r);aim(p);p.position.set(IX+x,0,z);p.rotation.y=Math.PI;scene.add(p);IN.push(p)});
  const labeler=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.2,0.08),lamb(0xffd84d));scene.add(labeler);
  const C=cam(50);const E=EV(2);
  const ch=chip('Occupied 0% · Organized 0%');
  const bF=sb(scene,'…!',0,0,0,{c:FB2,size:0.0022});
  return t=>{
    const g5=at(2,'g5'),DR=E.door,s2=at(2,'s2'),CL=E.clean,f1=at(2,'f1'),s3=E.walk+0.4,CUP=E.cup,n3=at(2,'n3');
    setSky('#9fc4ec','#e8f1fb 70%');
    const out=t<DR;
    // 행군
    const zz=10-t*1.6;COL.forEach(q=>{q.p.position.set(q.x,0,zz+q.row*1.3);q.p.rotation.y=Math.PI;walkPose(q.p,t*7+q.ph,0.45);aim(q.p)});
    G.position.set(0,0,zz-1.6);G.rotation.y=Math.PI;walkPose(G,t*7,0.45);if(t<g5+1.6){point(G,clamp01((t-g5)/0.3));G.rotation.y=Math.PI}
    // 물건 정리
    ITEMS.forEach((it,i)=>{const st=CL+0.15+i*0.25;const k=ease((t-st)/0.45);const hop=Math.sin(k*Math.PI)*0.9;
      it.m.position.set(...it.f.map((v,j)=>v+(it.to[j]-v)*k));it.m.position.y+=hop;it.m.rotation.set(...it.fr.map((v,j)=>v+(it.tr[j]-v)*k))});
    // 그 컵
    const ck=ease((t-CUP+0.5)/0.5);special.position.set(2.05+(-0.6-2.05)*ck,0.54+(1.62-0.54)*ck+Math.sin(ck*Math.PI)*0.6,0.6+(-3.0-0.6)*ck);special.rotation.z=0.35*(1-ck);
    IN.forEach((p,i)=>{standPose(p);const cl=t>CL;if(!cl)aim(p);else{noRifle(p);const s=Math.sin(t*9+i);p.userData.arms[1].rotation.x=-1.2+0.4*s;p.userData.arms[0].rotation.x=-0.8-0.3*s}
      const enter=clamp01((t-DR)/0.5);const W0=[[-1.4,3.4],[0,3.8],[1.4,3.4],[2.8,3.6]][i],W1=[[-2.8,-1.7],[-1.7,-1.5],[-0.6,-1.8],[0.5,-1.5]][i];const go=ease((t-CL)/0.9);
      p.position.set(IX+W0[0]+(W1[0]-W0[0])*go,0,W0[1]+(W1[1]-W0[1])*go+(1-enter)*2.5);p.rotation.y=Math.PI;if(cl&&go>0.99)p.rotation.y=Math.PI+Math.sin(t*2+i)*0.5;if(go>0&&go<1)walkPose(p,t*8,0.4)});
    const p0=IN[3];labeler.visible=t>CL;if(labeler.visible){const hp=headPos(p0,-0.75);labeler.position.set(hp.x-0.1,hp.y,hp.z+0.35)}
    if(t>s3-0.4){const p=IN[2];p.rotation.y=Math.PI+(t>CUP-0.6?0.9:0);p.position.set(IX+0.3,0,-0.6-1.95*clamp01((t-s3+0.4)/0.8));walkPose(p,t*7,0.35);if(t>CUP-0.6){standPose(p);p.userData.arms[1].rotation.x=-2.2}}
    SL.forEach((s,i)=>{const up=i===1?clamp01((t-f1+0.3)/0.4):0;s.p.userData.head.rotation.x=-0.5*up;sleepy(s.p,i===1&&t>f1-0.3?0.2:1)});
    // 카메라
    if(out){const kk=ease(t/DR);setCam(C,lerp3([4.8,2.6,zz+5.5],[3.2,2.2,zz+2.5],kk),[0,1.6,zz-4],50)}
    else if(t<CL-0.2){const kk=ease((t-DR)/1.2);setCam(C,lerp3([IX+3.0,2.7,-1.6],[IX+3.4,2.9,-2.2],kk),[IX-0.2,1.4,3.0],54)}
    else if(t<f1-0.2){const kk=ease((t-CL)/1.6);setCam(C,lerp3([IX+3.8,3.0,3.6],[IX+3.2,2.8,3.0],kk),[IX-1.3,1.3,-2.4],54)}
    else if(t<s3-0.3){const kk=ease((t-f1)/3);setCam(C,lerp3([IX+3.2,2.4,4.2],[IX+3.0,2.3,3.8],kk),[IX+1.1,1.0,1.0],44)}
    else if(t<n3-0.2){setCam(C,[IX-0.9,2.3,0.9],[IX-0.4,1.55,-3.0],46)}
    else{const kk=ease((t-n3)/3);setCam(C,lerp3([IX+3.8,3.6,3.8],[IX+4.2,4.0,4.4],kk),[IX-0.8,0.9,-1.2],54)}
    talk(G,2,['g5'],t);talk(IN[1],2,['s2'],t);talk(IN[2],2,['s3'],t);talk(SL[1].p,2,['f1'],t);
    const SLp=SL[1];const hp=headPos(SLp.p,0.55);bF.position.copy(hp);show(bF,t,f1+0.2,s3-0.3);
    const pc=Math.round(100*clamp01((t-E.chip)/2.4));ch.textContent=`Occupied 0% · Organized ${pc}%`;popX(ch,t,E.chip);ch.style.opacity=t>E.chip&&t<f1-0.2||t>n3?1:0;
    caption(2,t);renderer.render(scene,C);
  };
};

// ===== 3. 취조실 =====
S[3]=()=>{
  setSky('#2a2733','#3b3747 70%');
  const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xffffff,0x403850,0.85));const dl=new THREE.DirectionalLight(0xfff0c8,1.4);dl.position.set(0,8,2);scene.add(dl);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(14,14),lamb(0x4a4658));fl.rotation.x=-Math.PI/2;scene.add(fl);
  [[-7,-2.9,0,6],[-0.3,7,0,6],[-2.9,-0.3,0,1.25],[-2.9,-0.3,2.55,6]].forEach(([x0,x1,y0,y1])=>{const w=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,y1-y0,0.2),lamb(0x55506a));w.position.set((x0+x1)/2,(y0+y1)/2,-3);scene.add(w)});
  const obs=new THREE.Mesh(new THREE.PlaneGeometry(6,5),lamb(0x2e2b3c));obs.position.set(-1.6,2.5,-4.8);scene.add(obs);
  const sw=new THREE.Mesh(new THREE.BoxGeometry(0.2,6,10),lamb(0x4d4862));sw.position.set(-3.4,3,1.5);scene.add(sw);
  // 철문 + '취조실' 팻말
  const door=new THREE.Mesh(new THREE.BoxGeometry(1.3,2.4,0.08),lamb(0x7d8290));door.position.set(1.0,1.2,-2.86);scene.add(door);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(0.06,10,8),smooth(0xd8d8e0));knob.position.set(0.5,1.15,-2.8);scene.add(knob);
  const win2=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.3),basic(0x1a1a22));win2.position.set(1.0,1.85,-2.81);scene.add(win2);
  const sgT=canvasTex(512,170,(x,w,h)=>{x.fillStyle='#e23b3b';rr(x,0,0,w,h,20);x.fill();x.fillStyle='#fff';x.font=`900 50px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('INTERROGATION',w/2,h/2+4)});
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.4),new THREE.MeshBasicMaterial({map:sgT}));sg.position.set(1.0,2.75,-2.88);scene.add(sg);
  // 옆벽 유리창 + 지켜보는 ESTJ 병사 둘
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({color:0x2c3550,transparent:true,opacity:0.22}));glass.position.set(-1.6,1.9,-2.88);scene.add(glass);
  const frame=new THREE.Mesh(new THREE.BoxGeometry(0.06,1.42,2.72),lamb(0x8a8f99));frame.rotation.y=Math.PI/2;frame.position.set(-1.6,1.9,-2.93);scene.add(frame);
  // 유리 뒤 공간에 서 있는 병사(벽 일부를 비워 보이게)
  sw.visible=false;
  
  
  
  
  
  const r=rng(33);const W1=eS(r),W2=eS(r);[[W1,-2.1],[W2,-1.1]].forEach(([p,x])=>{p.position.set(x,0,-3.7);p.rotation.y=0;scene.add(p);noRifle(p);p.userData.arms[0].rotation.x=-1.2;p.userData.arms[0].rotation.z=0.9;p.userData.arms[1].rotation.x=-1.2;p.userData.arms[1].rotation.z=-0.9});
  // 테이블 + 전등
  const tb=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.1,1.3),lamb(0x8a8f99));tb.position.set(0,0.95,0);scene.add(tb);
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.95,0.08),lamb(0x55555f));l.position.set(sx*1.1,0.47,sz*0.55);scene.add(l)}
  const shade=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.45,16,1,true),new THREE.MeshLambertMaterial({color:0x2a2a30,side:THREE.DoubleSide}));shade.position.set(0,3.2,0);scene.add(shade);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,10),basic(0xfff2b0));bulb.position.set(0,3.0,0);scene.add(bulb);
  const beam=new THREE.Mesh(new THREE.ConeGeometry(1.5,2.1,24,1,true),new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:0.13,depthWrite:false,side:THREE.DoubleSide}));beam.position.set(0,2.0,0);scene.add(beam);
  const cord=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,2.5,4),lamb(0x111111));cord.position.set(0,4.6,0);scene.add(cord);
  // ISFP 포로: 하트 이불을 망토처럼 + 수갑 + 무릎 베개
  const F=fS(r);helmOff(F);sitPose(F);F.position.set(0,0.05,-1.05);scene.add(F);
  const HT=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#f7c6d0';x.fillRect(0,0,w,h);x.fillStyle='#ff8fab';x.font=`900 56px ${FONT}`;x.textAlign='center';x.textBaseline='middle';for(let i=0;i<4;i++)for(let j=0;j<4;j++)x.fillText('♥',32+i*64+(j%2)*32,32+j*64)});
  HT.wrapS=HT.wrapT=THREE.RepeatWrapping;HT.repeat.set(2,1);
  const capeM=new THREE.MeshLambertMaterial({map:HT,side:THREE.DoubleSide});
  const cape=new THREE.Mesh(new THREE.SphereGeometry(0.5,32,16,0,Math.PI*2,Math.PI*0.32,Math.PI*0.42),capeM);cape.scale.set(1.0,1.05,0.85);cape.position.set(0,1.05,-1.08);scene.add(cape);
  const hood=new THREE.Mesh(new THREE.TorusGeometry(0.33,0.09,10,24),capeM);hood.rotation.x=Math.PI/2;hood.position.set(0,1.37,-1.08);scene.add(hood);
  for(const sx of[-1,1]){const grip=new THREE.Mesh(new THREE.SphereGeometry(0.1,12,10),capeM);grip.position.set(sx*0.1,1.1,-0.62);scene.add(grip)}
  const cuffs=new THREE.Group();for(const sx of[-1,1]){const c=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.018,6,14),lamb(0xd0d4dc));c.position.set(sx*0.14,0,0);c.rotation.y=Math.PI/2;cuffs.add(c)}
  const chn=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.015,0.015),lamb(0xd0d4dc));cuffs.add(chn);cuffs.position.set(0,1.06,-0.55);scene.add(cuffs);
  const pil=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.12,0.28),smooth(0xfff4f8));pil.position.set(0,0.78,-0.72);scene.add(pil);
  const npT=canvasTex(512,150,(x,w,h)=>{x.fillStyle='#fff';rr(x,0,0,w,h,14);x.fill();x.fillStyle='#1f5a42';x.font=`900 84px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('ISFP POW',w/2,h/2+5)});
  const np2=new THREE.Mesh(new THREE.PlaneGeometry(0.75,0.22),new THREE.MeshBasicMaterial({map:npT}));np2.position.set(0,1.13,-0.38);np2.rotation.x=-0.2;scene.add(np2);
  const chairF=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.08,0.6),lamb(0x6b5a48));chairF.position.set(0,0.55,-1.1);scene.add(chairF);
  const G=eG(r);G.position.set(0.15,0,1.25);G.rotation.y=Math.PI;scene.add(G);
  const obsL=new THREE.PointLight(0xc8d0ff,8,5);obsL.position.set(-1.6,2.2,-3.6);scene.add(obsL);
  const binder=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.16,0.9),lamb(0x33436a));scene.add(binder);
  const penM=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.22,8),lamb(0x222222));scene.add(penM);
  const C=cam(46);const E=EV(3);
  const thk=div('thk',`<div class="it" style="left:40px"><div class="fl">${[[150,10],[110,40],[190,40],[125,80],[175,80],[150,50]].map(([x,y],i)=>`<i style="left:${x-28}px;top:${y}px;background:${i==5?'#ffe08a':'#ffb3c8'}"></i>`).join('')}</div><b>Spring<br>flowers</b></div><div class="it" style="left:390px"><div class="wv">∿∿∿</div><b>Summer<br>beach</b></div>`);
  const stp=div('stamp3','…prob won\'t go');
  const ch0=chip('Interrogation · 1 ISFP prisoner');const chB=chip('Blanket confiscation: failed');
  const ch=chip('Yearly plan: 365 blank days');
  const bG=sb(scene,'Plans. Now.',0,0,0,{c:EB,size:0.0024});const bF=sb(scene,'Vibes…',0,0,0,{c:FB2,size:0.0024});
  return t=>{
    const g6=at(3,'g6'),f2=at(3,'f2'),g7=at(3,'g7'),f3=at(3,'f3'),f4=at(3,'f4'),g12=at(3,'g12'),n4=at(3,'n4'),SL=E.slam,PEN=E.pen;
    standPose(G);sitPose(F);F.userData.arms.forEach(a=>{a.rotation.x=-1.05;a.rotation.z=0});
    const bk=clamp01((t-SL+0.35)/0.35);binder.position.set(0.15,0.95+0.08+(1-bk)*1.2,0.35);binder.rotation.y=0.15;
    if(t<SL+0.2){G.userData.arms[1].rotation.x=-1.4*(1-clamp01((t-SL)/0.2))-0.3}
    if(t>g6&&t<f2)point(G,0.8,1.2);
    const pk=clamp01((t-PEN)/0.3);const hp=headPos(G,-0.95);
    if(t<PEN){penM.position.set(hp.x-0.3,hp.y+0.2,hp.z-0.25);penM.rotation.set(0.6,0,0.4);G.userData.arms[0].rotation.x=-1.0}
    else{penM.position.set(-0.2,1.03+0.4*(1-pk)*(1-pk),0.6);penM.rotation.set(Math.PI/2,0,1.2*pk)}
    F.userData.head.rotation.z=t>f3&&t<f4?0.15:0;F.userData.head.rotation.x=t>f2&&t<g7?-0.1:0;
    // 카메라: 넓은 취조실 → 포로 어깨 너머 장군 → 장군 어깨 너머 포로
    if(t<g6-0.15){const kk=ease(t/1.6);setCam(C,lerp3([-2.6,2.8,5.0],[-2.4,2.6,4.5],kk),[0.2,1.55,-1.6],52)}
    else if(t<f2-0.15){const kk=ease((t-g6)/2.5);setCam(C,lerp3([-0.75,2.15,-2.5],[-0.65,2.1,-2.3],kk),[0.2,1.85,1.25],46)}
    else if(t<g12-0.15){const kk=ease((t-f2)/5);setCam(C,lerp3([1.5,2.3,2.7],[1.35,2.2,2.45],kk),[-0.15,1.55,-1.05],46)}
    else if(t<n4-0.1)setCam(C,[-0.75,2.15,-2.4],[0.2,1.85,1.25],46);
    else{const kk=ease((t-n4)/3);setCam(C,lerp3([-2.4,2.6,4.5],[-2.6,2.8,5.0],kk),[0.2,1.55,-1.6],52)}
    if(t>g12-0.1&&t<PEN+0.3){const a=G.userData.arms[1];const k=clamp01((t-g12+0.1)/0.25);a.rotation.x=-2.75*k;a.rotation.z=-0.62*k;G.userData.head.rotation.x=0.3*k}else{G.userData.head.rotation.x=0}
    talk(G,3,['g6','g7','g12'],t);talk(F,3,['f2','f3','f4'],t);
    bG.position.copy(headPos(G,0.85));show(bG,t,g6+0.1,f2-0.15);
    bF.position.copy(headPos(F,0.62));show(bF,t,f2+0.05,g7-0.05);
    const tk=t>f3&&t<g12-0.15;thk.style.display=tk?'block':'none';if(tk)thk.style.transform=`translateX(-50%) scale(${0.6+0.4*pop((t-f3)/0.35)})`;
    stp.style.display=t>E.stamp&&t<g12-0.15?'block':'none';stp.style.transform=`translateX(-50%) rotate(-10deg) scale(${1+1.2*(1-clamp01((t-E.stamp)/0.15))})`;
    popX(ch0,t,0.2);ch0.style.opacity=t>0.2&&t<g6-0.15?1:0;
    popX(chB,t,f2);chB.style.opacity=t>f2&&t<f3-0.05?1:0;
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip?1:0;
    caption(3,t);renderer.render(scene,C);
  };
};

// ===== 4. 점령지 일과표 → 종이접기 =====
function boatMesh(col=0xffffff){const g=new THREE.Group();const h=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.06,0.13),lamb(col));h.position.y=0.03;g.add(h);
  const sl=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.2,3),lamb(col));sl.position.y=0.15;sl.scale.z=0.25;g.add(sl);return g}
function planeMesh(col=0xffffff){const m=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.38,3),lamb(col));m.rotation.x=Math.PI/2;m.scale.set(1,1,0.22);const g=new THREE.Group();g.add(m);return g}
function craneMesh(col=0xffffff){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.TetrahedronGeometry(0.12),lamb(col));g.add(b);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.24,3),lamb(col));w.rotation.z=s*1.2;w.position.set(s*0.13,0.04,0);g.add(w)}
  const nk=new THREE.Mesh(new THREE.ConeGeometry(0.025,0.2,3),lamb(col));nk.position.set(0,0.12,0.08);nk.rotation.x=0.6;g.add(nk);return g}
function paperSheet(){const t=canvasTex(120,160,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#33436a';x.fillRect(0,0,w,24);x.fillStyle='#999';for(let i=0;i<6;i++)x.fillRect(10,36+i*20,w-20,6)});
  return new THREE.Mesh(new THREE.PlaneGeometry(0.21,0.28),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}))}
function talker(p){if(p.userData.mouth)return p.userData.mouth;const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,16,10),basic(0x5a2a2a));m.position.set(0,0.155,0.236);m.scale.set(1,0.5,0.35);m.visible=false;p.userData.head.add(m);p.userData.mouth=m;return m}
function talk(p,si,names,t){const m=talker(p);let k=0;for(const nm of names){const L=LN(si,nm),e=TM[si].env&&TM[si].env[nm];if(!L||!e)continue;const lt=t-(LEAD+L[0]);if(lt>=0&&lt<L[1]){k=e[Math.min(e.length-1,Math.floor(lt*30))]||0;k=Math.max(k,0.08)}}
  const u=p.userData;if(k>0.05){if(!u._sm)u._sm=[u.smile.visible,u.flat.visible];u.smile.visible=false;u.flat.visible=false;m.visible=true;m.scale.y=0.25+0.95*k}
  else{m.visible=false;if(u._sm){u.smile.visible=u._sm[0];u.flat.visible=u._sm[1];u._sm=null}}}
function pHouse(scene,x,z,col,roof,ry=0){const g=new THREE.Group();const w=new THREE.Mesh(new THREE.BoxGeometry(2.4,2.2,2.2),lamb(col));w.position.y=1.1;g.add(w);
  const r=new THREE.Mesh(new THREE.ConeGeometry(2.0,1.2,4),lamb(roof));r.rotation.y=Math.PI/4;r.position.y=2.8;g.add(r);
  const d=new THREE.Mesh(new THREE.PlaneGeometry(0.6,1.0),basic(0xffffff));d.position.set(0,0.5,1.11);g.add(d);
  for(const s of[-1,1]){const wn=new THREE.Mesh(new THREE.PlaneGeometry(0.45,0.45),basic(0xfff3c8));wn.position.set(s*0.75,1.35,1.11);g.add(wn)}
  g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);return g}
S[4]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xe6f0ea,26,80);addLights(scene,{hemi:1.5,sun:0xfff4e0});
  const r=rng(404);ground(scene,0xb4d69a,300);
  const plaza=new THREE.Mesh(new THREE.CircleGeometry(6,32),lamb(0xe8dcc6));plaza.rotation.x=-Math.PI/2;plaza.position.y=0.02;scene.add(plaza);
  const HC=[[0xd6f0e4,0x86c9ad],[0xf7dbe2,0xe49ab0],[0xfff1c8,0xe0bd6a],[0xdfe2fb,0x9ea8e6]];
  [[-5.2,-3.2,0.6],[-1.8,-5.6,0.1],[1.9,-5.6,-0.1],[5.2,-3.2,-0.6],[-6.6,1.2,1.2],[6.6,1.2,-1.2]].forEach(([x,z,ry],i)=>{pHouse(scene,x,z,HC[i%4][0],HC[i%4][1],ry);const f=flag(scene,x+0.2,z,0x33436a,4.6,1.0)});
  // '점령 본부' 현수막
  const bnT=canvasTex(1024,220,(x,w,h)=>{x.fillStyle='#33436a';rr(x,0,0,w,h,24);x.fill();x.fillStyle='#ffd84d';x.font=`900 100px ${FONT}`;const tw=x.measureText('ESTJ OCCUPATION HQ').width;x.font=`900 ${Math.floor(100*Math.min(1,940/tw))}px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('ESTJ OCCUPATION HQ',w/2,h/2+6)});
  for(const sx of[-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,3.6,6),lamb(0xdddddd));p.position.set(sx*2.2,1.8,-3.2);scene.add(p)}
  const bn=new THREE.Mesh(new THREE.PlaneGeometry(4.2,0.9),new THREE.MeshBasicMaterial({map:bnT,side:THREE.DoubleSide}));bn.position.set(0,3.1,-3.2);scene.add(bn);
  // 게시판
  const board=new THREE.Group();const bb=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.2,0.08),lamb(0x9a7652));bb.position.y=1.6;board.add(bb);
  for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,1.2,0.08),lamb(0x7a5a3c));l.position.set(sx*0.8,0.6,0);board.add(l)}
  const bpT=canvasTex(512,330,(x,w,h)=>{x.fillStyle='#c9a77a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(150,40,210,260);x.fillStyle='#33436a';x.fillRect(150,40,210,40);x.font=`900 30px ${FONT}`;x.fillStyle='#fff';x.textAlign='center';x.fillText('SCHEDULE',255,71);x.fillStyle='#888';for(let i=0;i<6;i++)x.fillRect(170,100+i*30,170,10)});
  const bpE=canvasTex(512,330,(x,w,h)=>{x.fillStyle='#c9a77a';x.fillRect(0,0,w,h);x.fillStyle='#555';x.beginPath();x.arc(255,60,8,0,7);x.fill()});
  const bpM=new THREE.MeshBasicMaterial({map:bpT});const bp=new THREE.Mesh(new THREE.PlaneGeometry(1.72,1.12),bpM);bp.position.set(0,1.6,0.045);board.add(bp);
  board.position.set(-1.6,0,-1.2);board.rotation.y=0.35;scene.add(board);
  // ESTJ 병사(배포) + 장군
  const SO=eS(r);noRifle(SO);SO.position.set(-0.9,0,-0.6);SO.rotation.y=0.5;scene.add(SO);
  const stack=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.12,0.3),lamb(0xffffff));holdIn(SO,stack,0,0,-0.64,0.08);
  const G=eG(r);noRifle(G);G.position.set(-1.3,0,0.2);G.rotation.y=0.9;scene.add(G);
  const clip=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.34,0.03),lamb(0x8a6a44));holdIn(G,clip,0,0,-0.62,0.1);
  // ISFP 주민 줄
  const RES=[];const OR=[boatMesh,planeMesh,craneMesh];const OC=[0xffffff,0xffd1dc,0xbde7ff,0xfff0a8,0xc8f0d8,0xffffff];
  for(let i=0;i<6;i++){const p=tourist(r);sleepy(p,0.45);setFace(p,true);const x=0.2+i*0.75,z=0.2+i*0.55;p.position.set(x,0,z);p.rotation.y=-2.3+i*0.05;scene.add(p);
    const ps=paperSheet();p.userData.hip.add(ps);ps.position.set(0,0.5,0.42);ps.rotation.x=-0.5;const o=OR[i%3](OC[i]);o.scale.setScalar(1.8);p.userData.hip.add(o);o.position.set(0,0.48,0.42);o.visible=false;RES.push({p,ps,o,i})}
  const HERO=RES[0].p;const heroCrane=craneMesh(0xffd1dc);heroCrane.scale.setScalar(1.8);holdIn(HERO,heroCrane,1,0,-0.72,0.12);heroCrane.visible=false;
  // 강 + 종이배 + 종이비행기
  const RZ=-10;const river=new THREE.Mesh(new THREE.PlaneGeometry(80,4),lamb(0x8fc8ef));river.rotation.x=-Math.PI/2;river.position.set(0,0.03,RZ);scene.add(river);
  for(const s of[-1,1]){const bk=new THREE.Mesh(new THREE.BoxGeometry(80,0.2,0.5),lamb(0xd8c8a0));bk.position.set(0,0.1,RZ+s*2.2);scene.add(bk)}
  const BOATS=[];for(let i=0;i<120;i++){const m=boatMesh(OC[i%6]);m.scale.setScalar(1.2);scene.add(m);BOATS.push({m,x0:-30+r()*60,z:RZ+(r()-0.5)*3.2,sp:0.6+r()*0.6,ph:r()*6})}
  const PLANES=[];for(let i=0;i<14;i++){const m=planeMesh(OC[i%6]);m.scale.setScalar(1.6);scene.add(m);PLANES.push({m,x0:-12+r()*24,y:2.5+r()*3,z:-2-r()*9,sp:1.2+r()*1.2,ph:r()*6})}
  const C=cam(48);const E=EV(4);
  const ch=chip('Occupied ISFP Nation · Day 7');
  const card=div('sch','<h3>Residents\' Daily Schedule</h3><div class="r"><b>06:00</b>Wake up</div><div class="r"><b>06:10</b>Roll call</div><div class="r"><b>07:00</b>Group workout</div><div class="r"><b>08:00</b>Work begins</div>');
  card.style.top='440px';
  const ch2=chip('3,000 handed out · 0 left');
  const bG=sb(scene,'…?',0,0,0,{c:EB,size:0.0026});
  return t=>{
    const p1=at(4,'p1'),g11=at(4,'g11'),r1=at(4,'r1'),n6=at(4,'n6'),FO=E.fold,RV=E.river,BD=E.board,WD=E.wide;
    setSky('#a9d0f0','#f2f7fb 70%');
    // 배포
    standPose(SO);standPose(G);
    const handing=t>E.hand&&t<FO;
    if(handing){const s=Math.sin((t-E.hand)*8);SO.userData.arms[1].rotation.x=-1.2+0.3*s;SO.userData.arms[0].rotation.x=-1.0}
    G.userData.arms[0].rotation.x=-1.0;
    const empty=t>BD;bpM.map=empty?bpE:bpT;
    RES.forEach(q=>{const p=q.p;standPose(p);const got=t>E.hand+q.i*0.32;const f=clamp01((t-FO-q.i*0.15)/0.5);
      q.ps.visible=got&&f<0.5;q.o.visible=f>=0.5&&!(q.i===0&&t>r1-0.3);
      if(got){const w=f>0&&f<1?0.25*Math.sin(t*20+q.i):0;p.userData.arms[1].rotation.x=-1.05+w;p.userData.arms[0].rotation.x=-1.05-w;p.userData.arms[1].rotation.z=0.35;p.userData.arms[0].rotation.z=-0.35}
      q.ps.scale.setScalar(1-f*0.8);
      if(t>RV&&q.i>0){q.o.visible=false}});
    heroCrane.visible=t>r1-0.3;if(t>r1-0.3){HERO.userData.arms[1].rotation.x=-1.9}
    BOATS.forEach(q=>{const on=t>RV-0.2;q.m.visible=on;q.m.position.set(((q.x0+(t-RV)*q.sp+30)%60)-30,0.06+Math.sin(t*2+q.ph)*0.03,q.z);q.m.rotation.y=Math.sin(t+q.ph)*0.3})
    PLANES.forEach(q=>{const on=t>RV;q.m.visible=on;const lt=t-RV;q.m.position.set(q.x0+lt*q.sp,q.y+Math.sin(lt*2+q.ph)*0.3,q.z);q.m.rotation.set(0,Math.PI/2,Math.sin(lt*2+q.ph)*0.2)});
    SO.visible=!(t>BD&&t<WD);
    if(t>BD){HERO.position.set(-0.1,0,0.2);HERO.rotation.y=-Math.PI/2;G.rotation.y=Math.PI/2;G.position.set(-1.2,0,0.2)}else{HERO.position.set(0.2,0,0.2);HERO.rotation.y=-2.3;G.rotation.y=0.9;G.position.set(-1.3,0,0.2)}
    talk(SO,4,['p1'],t);talk(G,4,['g11'],t);talk(HERO,4,['r1'],t);
    // 카메라
    if(t<E.card-0.1){const kk=ease(t/1.5);setCam(C,lerp3([6.5,5.8,9.5],[5.6,5.0,8.2],kk),[-0.5,1.2,-2.4],50)}
    else if(t<FO-0.1){const kk=ease((t-E.card)/2.8);setCam(C,lerp3([2.6,2.6,4.6],[2.3,2.4,4.1],kk),[-0.2,1.3,-0.2],46)}
    else if(t<RV-0.1){const kk=ease((t-FO)/1.6);setCam(C,lerp3([-0.6,2.5,-1.7],[-0.45,2.4,-1.45],kk),[1.3,0.95,1.2],50)}
    else if(t<BD-0.05){const kk=ease((t-RV)/1.4);setCam(C,lerp3([0,7.8,-3.6],[0,7.2,-4.6],kk),[0,0.3,RZ-0.5],52)}
    else if(t<r1-0.3){setCam(C,[0.6,2.1,1.6],[-1.3,1.85,0.2],42)}
    else if(t<WD){setCam(C,[-0.8,2.0,3.5],[-0.8,1.55,0.2],46)}
    else{const kk=ease((t-WD)/4);setCam(C,lerp3([4.5,6.5,9.0],[5.2,8.0,11.0],kk),[0,0.8,-5.5],52)}
    bG.position.copy(headPos(G,0.6));show(bG,t,BD+0.1,g11-0.05);
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip&&t<E.card?1:0;
    card.style.display=t>E.card&&t<FO-0.1?'block':'none';card.style.transform=`scale(${0.85+0.15*pop((t-E.card)/0.3)})`;
    popX(ch2,t,E.chip2);ch2.style.opacity=t>E.chip2&&t<BD||t>WD?1:0;
    caption(4,t);renderer.render(scene,C);
  };
};

// ===== 5. 투두리스트 → 해먹 → 1년 뒤 14:30 =====
S[5]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xe3eef0,26,90);addLights(scene,{hemi:1.5,sun:0xfff6e0});
  const r=rng(88);ground(scene,0xa6c983,300);
  for(let i=0;i<14;i++)tree(scene,(i-6.5)*4.2+r()*2,-24-r()*6,1.2,0x7cb86c);
  // 1년 전: 해먹 하나
  const H0=hammock(scene,0,0,{col:0xf2d48a});const G=eG(r);const LG=lieGroup(G,{y:0.62,bc:0xbfe9d6});LG.position.set(0,0,1.05);scene.add(LG);const zG=zzz(scene,3);
  const pi=postit('',{s:0.25});scene.add(pi);
  // 1년 뒤: 해먹 줄
  const OFF=60;const HM=[];
  for(let row=0;row<3;row++)for(let c=0;c<6;c++){const x=OFF+(c-2.5)*1.6,z=-row*3.4;hammock(scene,x,z,{col:(c+row)%2?0xbfe9d6:0xf2d48a});
    const isE=(c+row)%2===0;const p=isE?eS(r):fS(r);if(!isE)helmOff(p);sleepy(p,1);const g=lieGroup(p,{y:0.62,bc:isE?0xc9d8f5:BLK[(c+row)%5]});g.position.set(x,0,z+1.05);scene.add(g);
    const st=isE?eS(r):null;if(st){st.position.set(x+0.75,0,z);st.rotation.y=Math.PI*0.5;scene.add(st);st.visible=false}
    HM.push({g,p,st,isE,x,z,c,row,ph:r()})}
  const GE=eG(r);const GEl=lieGroup(GE,{y:0.62,bc:0xc9d8f5});hammock(scene,OFF-0.8,4.2,{col:0xf2d48a});GEl.position.set(OFF-0.8,0,5.25);scene.add(GEl);
  const GEs=eG(r);GEs.position.set(OFF+0.05,0,4.2);GEs.rotation.y=Math.PI*0.5;scene.add(GEs);GEs.visible=false;
  const GF=fG(r);sleepy(GF,1);const GFl=lieGroup(GF,{y:0.62,bc:0xf7c6d0});hammock(scene,OFF+1.4,4.6,{col:0xbfe9d6});GFl.position.set(OFF+1.4,0,5.65);scene.add(GFl);const zF=zzz(scene,3);
  const zAll=[];HM.forEach(h=>{if(!h.isE){const z=zzz(scene,2);zAll.push({z,h})}});
  const C=cam(48);const E=EV(5);
  const td=div('todo',`<h2>ESTJ General · To-Do</h2>
   <div class="r"><small>06:00</small><i class="c0"></i>Wake up</div><div class="r"><small>06:10</small><i></i>Full roll call</div><div class="r"><small>09:00</small><i></i>Occupy ISFP Nation</div><div class="r"><small>12:00</small><i></i>Occupation report</div>
   <div class="pi"><div class="sun"></div><div class="r"><i></i>Rest for 1 day</div><u>(from the ISFPs)</u></div>`);
  const c0=td.querySelector('.c0'),piEl=td.querySelector('.pi');
  const tm=chip('AM 6:00');const ch=chip('First break ever · asleep in 3 min');const yr=chip('1 year later');
  const stat=div('statbox','<div><small>War</small><b>Year 1</b></div><div><small>Casualties</small><b>0</b></div>');
  const sch=div('sch','<h3>ESTJ Nation Schedule</h3><div class="r"><b>13:00–14:00</b>Afternoon work</div><div class="r hl"><b>14:00–14:30</b>Nap (ISFP-style)</div><div class="r"><b>14:30–</b>Back to work</div>');
  const al=chip('PM 2:30 ⏰');al.textContent='2:30 PM · Alarm';
  const ch2=chip('ISFP wake-up time: TBD');
  const endd=div('dim','');const e1=div('end1 out','Which nations<br>fight next?');const e2=div('end2 out','Tell us in the comments 👇');e2.style.top='640px';
  {const st=document.createElement('style');st.textContent='.end1{position:absolute;left:0;right:0;top:330px;text-align:center;font-size:100px;letter-spacing:-3px}.end2{position:absolute;left:0;right:0;top:480px;text-align:center;font-size:62px}';ui.appendChild(st)}
  const bGE=sb(scene,'Up!',0,0,0,{c:EB,size:0.0026});const bGF=sb(scene,'…another time',0,0,0,{c:FB2,size:0.0017});
  return t=>{
    const g9=at(5,'g9'),LIE=E.lie,YR=E.year,n5=at(5,'n5'),SC=E.sched,AL=E.alarm,g10=at(5,'g10'),JP=E.jump,k4=at(5,'k4'),END=E.end;
    setSky('#a9d0f0','#f2f7fb 70%');
    const listOn=t<LIE-0.15;td.style.display=listOn?'block':'none';
    if(listOn){td.style.transform=`scale(${0.9+0.1*pop((t-0.05)/0.3)})`;c0.textContent=t>E.check?'✓':'';
      piEl.style.display=t>E.postit?'block':'none';piEl.style.transform=`rotate(-4deg) scale(${1+0.6*(1-pop((t-E.postit)/0.3))})`}
    popX(tm,t,0.2);tm.style.opacity=listOn?1:0;
    // 해먹에 눕기
    const lieK=ease((t-LIE)/0.5);LG.position.y=(1-lieK)*0.3;G.userData.head.rotation.x=0;sleepy(G,clamp01((t-LIE-0.4)/0.4));
    updZ(zG,t,{x:0.1,y:1.25,z:-0.2},t>E.sleep-0.3&&t<YR?1:0);
    pi.position.set(0.35,0.82,1.25);pi.rotation.set(-1.2,0,0.3);pi.visible=t>LIE&&t<YR;
    popX(ch,t,E.sleep);ch.style.opacity=t>E.sleep&&t<YR-0.1?1:0;
    // 1년 뒤
    const jump=t>JP;
    HM.forEach(h=>{if(!h.isE)return;h.g.visible=!jump;h.st.visible=jump;if(jump){standPose(h.st);const s=clamp01((t-JP-h.ph*0.08)/0.3);h.st.position.y=Math.sin(s*Math.PI)*0.6;if(t>E.fold)salute(h.st,clamp01((t-E.fold)/0.3))}});
    GEl.visible=!jump;GEs.visible=jump;if(jump){standPose(GEs);const s=clamp01((t-JP)/0.3);GEs.position.y=Math.sin(s*Math.PI)*0.7;if(t>E.fold)salute(GEs,clamp01((t-E.fold)/0.3))}
    if(t>AL&&!jump){GE.userData.head.rotation.x=-0.3*clamp01((t-AL)/0.3)}
    sleepy(GE,t>AL?0:1);
    zAll.forEach(q=>updZ(q.z,t,{x:q.h.x+0.1,y:1.25,z:q.h.z+0.6},t>YR?1:0));updZ(zF,t,{x:OFF+1.5,y:1.3,z:4.8},t>YR?1:0);
    talk(GE,5,['g10'],t);talk(GEs,5,['g10'],t);talk(GF,5,['k4'],t);
    bGE.position.copy(headPos(GEs,0.75));show(bGE,t,JP,k4-0.3);
    bGF.position.copy(headPos(GF,0.45));show(bGF,t,k4,END);
    // 카메라
    if(t<YR){const kk=ease((t-LIE)/2.5);setCam(C,lerp3([2.6,2.5,1.0],[2.3,2.35,0.8],kk),[0.1,0.95,-0.5],46)}
    else if(t<SC-0.2){const kk=ease((t-YR)/4.5);setCam(C,lerp3([OFF+0.5,7.5,13],[OFF+0.3,6.0,10.5],kk),[OFF,0.6,-1.5],50)}
    else if(t<AL+0.1){setCam(C,[OFF+0.3,6.0,10.5],[OFF,0.6,-1.5],50)}
    else if(t<k4-0.4){const kk=ease((t-AL)/1.5);setCam(C,lerp3([OFF+2.6,3.2,9.6],[OFF+2.2,3.0,9.0],kk),[OFF+0.3,1.1,3.4],46)}
    else if(t<END){setCam(C,[OFF+3.6,2.5,4.4],[OFF+1.4,1.45,3.95],42)}
    else{const kk=ease((t-END)/2);setCam(C,lerp3([OFF+0.3,6.0,11],[OFF+0.3,7.0,13],kk),[OFF,0.6,-1.5],50)}
    // UI
    popX(yr,t,YR);yr.style.opacity=t>YR&&t<n5+2.6?1:0;
    popEl(stat,t,E.stat,'translateX(-50%)');stat.style.display=t>E.stat&&t<SC-0.2?'flex':'none';
    sch.style.display=t>SC&&t<AL?'block':'none';sch.style.transform=`scale(${0.9+0.1*pop((t-SC)/0.3)})`;
    const ring=t>AL&&t<JP;popX(al,t,AL);al.style.opacity=ring?1:0;if(ring)al.style.transform=`translateX(calc(-50% + ${Math.sin(t*60)*6}px))`;
    popX(ch2,t,E.chip);ch2.style.opacity=t>E.chip&&t<END?1:0;
    const ke=t>END;endd.style.opacity=ke?clamp01((t-END)/0.3)*0.9:0;e1.style.opacity=e2.style.opacity=ke?1:0;popEl(e1,t,END+0.1);popEl(e2,t,END+0.3);
    caption(5,t);renderer.render(scene,C);
  };
};

// ===== 커버(영상에는 안 들어감) =====
S[6]=()=>{
  setSky('#9fc4ec','#eaf3fb 70%');
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8f2,24,80);addLights(scene,{hemi:1.5});
  const r=rng(61);field(scene,r,{mz:-9});
  const A=[];for(let row=0;row<4;row++)for(let c=0;c<9;c++){const p=eS(r);aim(p);p.position.set((c-4)*1.1+(row%2)*0.4,0,-1.2-row*1.3);scene.add(p);A.push(p)}
  const G=eG(r);G.position.set(0,0,-0.4);scene.add(G);point(G,1,1.2);
  const LY=[];[-1.75,-0.6,0.6,1.75].forEach((x,i)=>{const p=fS(r);helmOff(p);sleepy(p,1);const g=lieGroup(p,{bc:BLK[i%5],y:0.17});g.position.set(x,0,4.4+(i%2)*0.25);g.rotation.y=(i-1.5)*0.08;scene.add(g);LY.push({g,p})});
  const zs=LY.map(()=>zzz(scene,2));
  const bG=sb(scene,'9 AM SHARP. WAR!!',0,0,0,{c:EB,size:0.0034});bG.visible=false;
  const bF=sb(scene,'…another time',0,0,0,{c:FB2,size:0.0032});
  const C=cam(50);setCam(C,[0,3.0,9.4],[0,2.0,-0.4],48);
  ui.insertAdjacentHTML('beforeend',`<div class="tag" style="top:200px;font-size:62px;padding:8px 34px">ESTJ vs ISFP × WAR</div><div class="title1 out" style="color:${C_E};font-size:168px;letter-spacing:-5px;top:280px;line-height:1.0"><span style="font-size:100px;color:#fff;letter-spacing:-2px">What if</span><br>ESTJ Nation</div><div class="title2 out" style="color:${C_F};font-size:150px;letter-spacing:-5px;top:630px">&amp; ISFP Nation</div><div class="title3 out" style="top:810px;font-size:130px">went to war?</div>`);
  return t=>{LY.forEach((q,i)=>updZ(zs[i],1.3+i*0.37,headPos(q.p,0.25),1));const hp=headPos(LY[2].p,0.35);bF.position.copy(hp);scaleBubble(bG,0);scaleBubble(bF,1);renderer.render(scene,C)};
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
