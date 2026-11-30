
// ================= [EN] What if everyone was INTP… and a war broke out? =================
// 양쪽 다 INTP 나라: 같은 군복, 완장 색으로 구분(우리 파랑 / 적 주황)
const UNI={shirt:0x8a93b8,pants:0x4f5674,helm:0x6f789c};
const GENU={shirt:0x5d6488,pants:0x3f4566,cap:0x4b5175};
const BLUE=0x3d8bff,ORNG=0xff8a2b;
const BB={bg:'#dbe8ff',fg:'#123a7a'},OB={bg:'#ffe3cc',fg:'#6a3300'},GB={bg:'#ffffff',fg:'#333344'};
function band(p,col){for(const a of p.userData.arms){const m=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.12,0.19),lamb(col));m.position.y=-0.12;a.add(m)}return p}
function sol(r,col){const p=soldier(r,UNI);band(p,col);setFace(p,false);return p}
function gen(r,col){const p=brows(general(r,GENU),-0.2);band(p,col);setFace(p,false);return p}
function cross(p,k=1){const u=p.userData;u.arms[0].rotation.x=-1.25*k;u.arms[0].rotation.z=0.95*k;u.arms[1].rotation.x=-1.25*k;u.arms[1].rotation.z=-0.95*k}
function eyes(p){const h=p.userData.head;return [h.children[2],h.children[4]]}
function sleepy(p,k=1){eyes(p).forEach(e=>e&&(e.scale.y=1-0.8*k))}
function lieGroup(p,o={}){const g=new THREE.Group();g.add(p);p.rotation.set(-Math.PI/2,0,0);p.position.set(0,o.y??0.17,0.0);standPose(p);g.userData.p=p;return g}
function army(scene,r,col,o){const A=[];for(let row=0;row<o.rows;row++)for(let c=0;c<o.cols;c++){const p=sol(r,col);scene.add(p);const x=(c-(o.cols-1)/2)*(o.sx||1.15)+(row%2)*0.3;const z=o.z0+o.dir*row*(o.sz||1.25);p.position.set(x,0,z);p.rotation.y=o.dir>0?Math.PI:0;A.push({p,x,z,row,c,ph:r()*6})}return A}
function laptop(draw){const g=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.03,0.5),lamb(0x9aa0aa));g.add(base);
  const c=document.createElement('canvas');c.width=768;c.height=480;const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const lid=new THREE.Group();lid.position.set(0,0.015,-0.24);g.add(lid);
  const back=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.48,0.02),lamb(0x9aa0aa));back.position.set(0,0.24,0);lid.add(back);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.44),new THREE.MeshBasicMaterial({map:tex}));scr.position.set(0,0.24,0.012);lid.add(scr);lid.rotation.x=-0.18;
  g.userData={c,ctx:c.getContext('2d'),tex,lid,draw,k:null};return g}
function lapDraw(L,key){if(L.userData.k===key)return;L.userData.k=key;L.userData.draw(L.userData.ctx,768,480,key);L.userData.tex.needsUpdate=true}
function talker(p){if(p.userData.mouth)return p.userData.mouth;const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,16,10),basic(0x5a2a2a));m.position.set(0,0.155,0.236);m.scale.set(1,0.5,0.35);m.visible=false;p.userData.head.add(m);p.userData.mouth=m;return m}
function talk(p,si,names,t){const m=talker(p);let k=0;for(const nm of names){const L=LN(si,nm),e=TM[si].env&&TM[si].env[nm];if(!L||!e)continue;const lt=t-(LEAD+L[0]);if(lt>=0&&lt<L[1]){k=e[Math.min(e.length-1,Math.floor(lt*30))]||0;k=Math.max(k,0.08)}}
  const u=p.userData;if(k>0.05){if(!u._sm)u._sm=[u.smile.visible,u.flat.visible];u.smile.visible=false;u.flat.visible=false;m.visible=true;m.scale.y=0.25+0.95*k}
  else{m.visible=false;if(u._sm){u.smile.visible=u._sm[0];u.flat.visible=u._sm[1];u._sm=null}}}
function popX(el,t,t0){el.style.transform=`translateX(-50%) scale(${pop((t-t0)/0.3)})`;el.style.opacity=clamp01((t-t0)/0.08)}
function vis(el,on){el.style.display=on?'':'none'}
function shovel(){const g=new THREE.Group();const h=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.9,6),lamb(0x8a6a44));h.position.y=-0.2;g.add(h);
  const bl=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.28,0.03),lamb(0x9aa0aa));bl.position.y=-0.75;g.add(bl);return g}
function sword(){const g=new THREE.Group();const bl=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.9,0.02),smooth(0xe8ecf2));bl.position.y=-0.55;g.add(bl);
  const gd=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.04,0.06),lamb(0xe8c050));gd.position.y=-0.1;g.add(gd);return g}
function spinner(){const t=canvasTex(128,128,(x,w,h)=>{x.lineWidth=14;x.lineCap='round';for(let i=0;i<12;i++){x.strokeStyle=`rgba(255,255,255,${0.15+0.85*i/11})`;const a=i/12*Math.PI*2;x.beginPath();x.moveTo(64+Math.cos(a)*30,64+Math.sin(a)*30);x.lineTo(64+Math.cos(a)*50,64+Math.sin(a)*50);x.stroke()}});
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.renderOrder=11;s.scale.set(0.42,0.42,1);return s}
function puff(scene,n=10){const a=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(0.35,0),new THREE.MeshLambertMaterial({color:0xf2efe8,transparent:true,flatShading:true}));scene.add(m);a.push({m,d:new THREE.Vector3(Math.cos(i*2.4),0.4+(i%3)*0.25,Math.sin(i*2.4)),ph:i})}return a}
function updPuff(a,t,t0,c){a.forEach(q=>{const k=t-t0;q.m.visible=k>0&&k<2.2;if(!q.m.visible)return;const s=0.4+k*0.9;q.m.scale.setScalar(s);q.m.position.set(c.x+q.d.x*k*0.9,0.4+q.d.y*k*0.8,c.z+q.d.z*k*0.9);q.m.material.opacity=clamp01(1-k/2.2)})}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag">INTP × WAR</div><div class="title1 out" style="top:300px;font-size:104px;letter-spacing:-3px">What if everyone</div><div class="title2 out" style="color:${C_T};top:420px;font-size:170px;letter-spacing:-5px">was INTP…</div><div class="title3 out" style="top:640px;font-size:96px;letter-spacing:-3px">and a war broke out?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
{const st=document.createElement('style');st.textContent=`
.tag{white-space:nowrap}
.clock{top:340px !important}
.cal{position:absolute;left:50%;top:110px;transform:translateX(-50%);width:420px;background:#fff;border-radius:30px;box-shadow:0 20px 50px rgba(0,0,0,.3);overflow:hidden;text-align:center}
.cal .h{background:#e2453a;color:#fff;font-size:40px;font-weight:900;padding:14px 0}
.cal .d{font-size:150px;font-weight:900;color:#2a2a35;line-height:1.15;padding:6px 0 4px}
.cal .s{font-size:36px;font-weight:700;color:#777;padding-bottom:18px}
.bigclk{position:absolute;left:50%;top:330px;transform:translateX(-50%);background:#1d1f2a;color:#ff5a4a;border-radius:30px;padding:20px 50px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4);white-space:nowrap}
.bigclk small{display:block;color:#fff;font-size:44px;font-weight:800}
.bigclk b{display:block;font-size:150px;font-weight:900;letter-spacing:4px;font-variant-numeric:tabular-nums;line-height:1.1}
.slide{position:absolute;left:90px;top:300px;width:900px;background:#fff;border-radius:22px;box-shadow:0 30px 70px rgba(0,0,0,.35);overflow:hidden}
.slide .hd{background:#4b5175;color:#fff;font-size:50px;font-weight:900;padding:22px 40px;display:flex;justify-content:space-between}
.slide .hd small{font-size:40px;color:#ffd84d}
.slide .r{font-size:46px;font-weight:700;color:#333;padding:20px 40px;border-bottom:3px solid #eee}
.slide .r b{color:#2f8a4a}
.rca{position:absolute;left:90px;top:1460px;width:900px;background:#fffdf5;border-radius:22px;box-shadow:0 30px 70px rgba(0,0,0,.35);padding:28px 40px;box-sizing:border-box}
.rca h3{margin:0 0 12px;font-size:50px;font-weight:900;color:#2a2a35}
.rca .r{font-size:46px;font-weight:800;color:#333;padding:12px 0;border-top:3px dashed #e3dccb}
.rca .r.k{color:#d2452f}
.desk{position:absolute;left:70px;top:280px;width:940px;height:780px;background:linear-gradient(#7fa9e0,#a9c7ee);border-radius:26px;box-shadow:0 30px 70px rgba(0,0,0,.35);overflow:hidden}
.desk .bar{height:64px;background:rgba(255,255,255,.85);font-size:34px;font-weight:800;color:#333;display:flex;align-items:center;padding:0 26px}
.desk .f{position:absolute;left:40px;width:860px;display:flex;align-items:center;gap:22px;font-size:38px;font-weight:800;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.35);white-space:nowrap}
.desk .f i{flex:none;width:62px;height:76px;border-radius:8px;background:#fff;position:relative;box-shadow:0 4px 10px rgba(0,0,0,.25)}
.desk .f i:after{content:'W';position:absolute;left:0;right:0;top:20px;text-align:center;font-style:normal;font-size:34px;font-weight:900;color:#2b5fb8;text-shadow:none}
.mail{position:absolute;left:90px;top:860px;width:900px;background:#fff;border-radius:22px;box-shadow:0 30px 70px rgba(0,0,0,.35);overflow:hidden}
.mail .hd{background:#2b2f3d;color:#fff;font-size:40px;font-weight:900;padding:18px 34px}
.mail .r{font-size:38px;color:#555;padding:16px 34px;border-bottom:3px solid #eee}
.mail .r b{color:#222}
.mail .bd{font-size:46px;font-weight:700;color:#222;padding:30px 34px;min-height:120px}
.mail .st{position:absolute;right:30px;top:16px;background:#2f9a55;color:#fff;font-size:36px;font-weight:900;padding:4px 20px;border-radius:12px}
.noti{position:absolute;left:60px;right:60px;top:110px;background:rgba(255,255,255,.97);border-radius:30px;box-shadow:0 20px 50px rgba(0,0,0,.35);padding:22px 30px;font-size:38px;color:#333}
.noti b{display:block;font-size:42px;color:#111;margin-bottom:4px}
.mon{position:absolute;left:70px;top:300px;width:940px;height:700px;background:#fff;border-radius:20px;box-shadow:0 30px 70px rgba(0,0,0,.5);overflow:hidden;border:16px solid #23252f}
.mon .tb{background:#2b5fb8;color:#fff;font-size:33px;font-weight:800;padding:16px 24px;white-space:nowrap}
.mon .pg{position:absolute;left:150px;right:150px;top:110px;bottom:0;background:#fff;box-shadow:0 0 20px rgba(0,0,0,.15)}
.mon .cur{position:absolute;left:60px;top:70px;width:5px;height:56px;background:#222}
.statbox{position:absolute;left:50%;top:330px;transform:translateX(-50%);display:flex;gap:30px}
.statbox div{background:rgba(255,255,255,.95);border-radius:30px;padding:16px 46px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.statbox small{display:block;font-size:40px;font-weight:700;color:#666}
.statbox b{display:block;white-space:nowrap;font-size:110px;font-weight:900;color:#e2552d;line-height:1.1}
.dim{position:absolute;inset:0;background:rgba(20,16,30,.62)}
.end1{position:absolute;left:0;right:0;top:330px;text-align:center;font-size:96px;letter-spacing:-3px;line-height:1.08}
.end2{position:absolute;left:0;right:0;top:600px;text-align:center;font-size:60px}
`;document.head.appendChild(st)}

// ===== 0. 선전포고: 30일 뒤 국경에서! (타이틀) =====
S[0]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8f2,34,100);addLights(scene,{hemi:1.45});
  const r=rng(10);field(scene,r,{mz:0});
  const A=army(scene,r,BLUE,{rows:4,cols:9,z0:4.0,dir:1}),B=army(scene,r,ORNG,{rows:4,cols:9,z0:-4.0,dir:-1});
  const G=gen(r,BLUE);G.position.set(0,0,2.3);G.rotation.y=Math.PI;scene.add(G);
  const EG=gen(r,ORNG);EG.position.set(0,0,-2.3);scene.add(EG);
  const f1=flag(scene,-7,6,BLUE,5),f2=flag(scene,7,-6,ORNG,5);
  const C=cam(50);const T=titleUI();const E=EV(0);
  const ch=chip('War begins in: D-30');
  const bE=sb(scene,'D-30!!',0,0,0,{c:OB,size:0.0028}),bG=sb(scene,'D-30!!',0,0,0,{c:BB,size:0.0028});
  return t=>{
    const e1=at(0,'e1'),g1=at(0,'g1'),n2=at(0,'n2'),TT=e1-0.25;
    setSky('#9fc4ec','#e8f1fb 70%');
    const cheer=t>n2-0.2;
    [...A,...B].forEach(q=>{const p=q.p;standPose(p);aim(p);
      if(cheer){const s=Math.max(0,Math.sin((t-n2)*7+q.ph));armUp(p,1,1);p.userData.arms[0].rotation.x=-1.0;p.position.y=s*0.18}else p.position.y=0});
    standPose(G);standPose(EG);
    if(t>e1-0.3&&t<g1-0.2){const a=EG.userData.arms[1];a.rotation.x=-2.8;a.rotation.z=0.25}
    if(t>g1-0.3&&t<n2){const a=G.userData.arms[1];a.rotation.x=-2.8;a.rotation.z=0.25}
    if(cheer){armUp(G,1,1);armUp(EG,1,1)}
    talk(EG,0,['e1'],t);talk(G,0,['g1'],t);
    waveFlag(f1,t);waveFlag(f2,t);
    bE.position.copy(headPos(EG,0.75));show(bE,t,e1+0.2,g1-0.3);
    bG.position.copy(headPos(G,0.75));show(bG,t,g1+0.2,n2-0.2);
    if(t<TT){const k=ease(t/TT);setCam(C,lerp3([15,7.5,0.5],[13,6.5,0.3],k),[0,0.8,0],52)}
    else if(t<g1-0.15){const k=ease((t-e1)/2.5);setCam(C,lerp3([0.9,2.3,1.0],[0.7,2.2,0.6],k),[0,2.1,-2.3],44)}
    else if(t<n2-0.25){const k=ease((t-g1)/2.2);setCam(C,lerp3([-0.9,2.3,-1.0],[-0.7,2.2,-0.6],k),[0,2.1,2.3],44)}
    else{const k=ease((t-n2)/3.5);setCam(C,lerp3([8,6.5,10],[10,8,12],k),[0,0.5,-1],50)}
    T.forEach((e,i)=>{const T0=[0.05,0.1,0.15,0.2][i];e.style.transform=(i==0?'translateX(-50%) ':'')+`scale(${pop((t-T0)/0.35)})`;e.style.opacity=t<TT?clamp01((t-T0)/0.1):0});
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip?1:0;
    caption(0,t);renderer.render(scene,C);
  };
};

// ===== 1. D-29·D-15·D-3 → D-1 23:00 폭주 → 05:59 =====
S[1]=()=>{
  const scene=new THREE.Scene();addLights(scene,{hemi:1.4});const r=rng(21);
  // A: 막사 내부 (x=40)
  const IX=40;const room=new THREE.Group();room.position.set(IX,0,0);scene.add(room);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(10,9),lamb(0xc9b48a));fl.rotation.x=-Math.PI/2;room.add(fl);
  const bw=new THREE.Mesh(new THREE.BoxGeometry(10,4.5,0.2),lamb(0xa8b48f));bw.position.set(0,2.25,-2.5);room.add(bw);
  const sw=new THREE.Mesh(new THREE.BoxGeometry(0.2,4.5,9),lamb(0x9aa684));sw.position.set(3.2,2.25,1.5);room.add(sw);
  const door=new THREE.Mesh(new THREE.BoxGeometry(0.08,2.3,1.1),lamb(0x6b5a48));door.position.set(3.08,1.15,0.6);room.add(door);
  const mat=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.12,2.2),lamb(0x8f9a6e));mat.position.set(0,0.06,-0.4);room.add(mat);
  const P=sol(r,BLUE);helmOff(P);const LG=lieGroup(P,{y:0.3});LG.position.set(0,0,-0.4);room.add(LG);
  const Ps=sol(r,BLUE);helmOff(Ps);sitPose(Ps);Ps.position.set(0,0,-0.6);room.add(Ps);
  const lap0=laptop((x,w,h,k)=>{x.fillStyle='#10131c';x.fillRect(0,0,w,h);x.fillStyle='#2f6b8f';x.fillRect(40,40,w-80,h-120);x.fillStyle='#ffd84d';x.beginPath();x.arc(w/2,h/2-20,70,0,7);x.fill();x.fillStyle='#fff';x.font=`900 40px ${FONT}`;x.textAlign='center';x.fillText('DOCUMENTARY · Ep 14',w/2,h-36)});
  const lap=lap0;lap.position.set(0.45,0.12,0.35);lap.rotation.y=0.35;room.add(lap);lapDraw(lap,1);
  const LEGO=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(0.28,0.14,0.18),lamb([0xe2453a,0xffd84d,0x3d8bff,0x5ccf7a][i%4]));m.position.set(0.45+(i%2)*0.06,0.07+i*0.14,0.2);room.add(m);LEGO.push(m)}
  const GI=gen(r,BLUE);GI.position.set(IX+2.6,0,0.6);GI.rotation.y=-Math.PI/2;scene.add(GI);
  // B: 밤 참호 (원점)
  const sB=new THREE.Group();scene.add(sB);
  const gnd=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x8fa874));gnd.rotation.x=-Math.PI/2;sB.add(gnd);
  const mud=new THREE.Mesh(new THREE.PlaneGeometry(60,6),lamb(0xa8946e));mud.rotation.x=-Math.PI/2;mud.position.y=0.01;sB.add(mud);
  for(let i=0;i<12;i++){if(Math.abs((i-5.5)*2.2)<2)continue;const post=new THREE.Mesh(new THREE.BoxGeometry(0.09,1.0,0.09),lamb(0x5d4e3e));post.position.set((i-5.5)*2.2,0.5,0);sB.add(post)}
  for(const y of[0.35,0.7]){const w=new THREE.Mesh(new THREE.BoxGeometry(26,0.025,0.025),lamb(0x7d7d84));w.position.set(0,y,0);sB.add(w)}
  for(let i=0;i<10;i++)tree(scene,(i-4.5)*5+r()*2,-20-r()*5,1.1,0x6a9a5c);
  const BAGS=[];for(const side of[1,-1])for(let j=0;j<3;j++)for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.28,0.42),lamb(j%2?0xc9b48a:0xbfa97e));b.position.set(-4.2+i*0.62+(j%2)*0.3,0.14+j*0.27,side*2.2);sB.add(b);BAGS.push({b,k:(j*14+i)/42,side})}
  const DIG=[];for(const side of[1,-1])for(let i=0;i<6;i++){const p=sol(r,side>0?BLUE:ORNG);const x=-3.5+i*1.4;p.position.set(x,0,side*3.4);p.rotation.y=side>0?Math.PI:0;sB.add(p);const sh=shovel();holdIn(p,sh,1,0,-0.62,0.05);DIG.push({p,side,ph:r()*6,sh})}
  const S1=DIG[2].p,X1=DIG[8].p;
  const moon=new THREE.Mesh(new THREE.CircleGeometry(1.2,24),basic(0xfff3c4));moon.position.set(-8,12,-30);sB.add(moon);
  const C=cam(48);const E=EV(1);
  const cal=div('cal','<div class="h">WAR COUNTDOWN</div><div class="d">D-29</div><div class="s">Prep: 0%</div>');
  const ck=div('bigclk','<small>D-1</small><b>11:00 PM</b>');ck.style.top='110px';
  const ch=chip('Actual prep time: 7 hours');const ch2=chip('5:59 AM · D-day');
  const bP=sb(scene,'📺',0,0,0,{c:GB,size:0.002});
  return t=>{
    const g2=at(1,'g2'),s1=at(1,'s1'),CK=E.clock,RU=E.rush,DW=E.dawn,x1=at(1,'x1'),x2=at(1,'x2');
    const inside=t<RU;
    // 실내 단계
    const st=t<E.f2?0:t<E.f3?1:2;
    LG.visible=st===2&&t<CK;Ps.visible=st!==2||t>CK;lap.visible=st===0;LEGO.forEach((m,i)=>m.visible=st===1&&i<3+Math.floor((t-E.f2)*7));
    standPose(P);sleepy(P,t>CK?0:0.55);
    if(st===2&&t<CK){P.userData.arms.forEach(a=>{a.rotation.x=-2.9;a.rotation.z=0})}
    if(t>CK&&inside){const s=Math.sin(t*40)*0.06;LG.position.y=Math.max(0,(t-CK-0.3))*0.6+s;}else LG.position.y=0;
    sitPose(Ps);Ps.userData.arms.forEach((a,i)=>{a.rotation.x=-1.0+Math.sin(t*6+i)*0.2});if(t>CK){const s=Math.sin(t*45)*0.04;Ps.position.x=s;Ps.userData.arms.forEach(a=>{a.rotation.x=-2.6;a.rotation.z=0});sleepy(Ps,0);eyes(Ps).forEach(e=>e&&e.scale.set(1.4,1.4,1))}
    const gin=clamp01((t-E.door)/0.6);GI.visible=st===2&&t<CK;GI.position.set(IX+3.4-2.0*gin,0,0.6-0.8*gin);GI.rotation.y=-Math.PI/2-0.5*gin;standPose(GI);if(gin>0&&gin<1)walkPose(GI,t*8,0.4);
    talk(GI,1,['g2'],t);talk(P,1,['s1'],t);
    // 참호 폭주
    sB.visible=!inside;
    const night=t<DW;setSky(inside?'#e9dcc4':night?'#1c2340':'#ffcf9e',inside?'#f6efe2 70%':night?'#3a4266 70%':'#fde7d3 70%');
    const prog=clamp01((t-RU)/(DW-RU-0.3));
    BAGS.forEach(q=>{q.b.visible=q.k<prog});
    DIG.forEach(q=>{const p=q.p;standPose(p);if(night){const s=Math.sin(t*18+q.ph);p.userData.arms[1].rotation.x=-0.9+0.6*s;p.userData.arms[0].rotation.x=-0.9+0.6*s;p.userData.hip.rotation.x=0.35+0.15*s;p.position.x=-3.5+(DIG.indexOf(q)%6)*1.4+Math.sin(t*3+q.ph)*0.3}
      else{p.userData.arms[1].rotation.x=-0.3;p.userData.hip.rotation.x=0}});
    if(!night){S1.position.set(0,0,0.6);X1.position.set(0,0,-0.6);S1.rotation.y=Math.PI+0.45;X1.rotation.y=0.45;sleepy(S1,0.5);sleepy(X1,0.5);
      if(t>x2&&t<x2+1.2)X1.userData.head.rotation.x=0.25*Math.max(0,Math.sin((t-x2)*9));else X1.userData.head.rotation.x=0}
    else{S1.position.set(-0.7,0,3.4);X1.position.set(-0.7,0,-3.4)}
    talk(S1,1,['s2'],t);talk(X1,1,['x1','x2'],t);
    // 카메라
    if(inside){if(st<2)setCam(C,[IX+1.9,2.0,2.9],[IX+0.2,0.7,-0.3],46);else if(t<CK)setCam(C,[IX-0.3,2.3,3.6],[IX+1.0,0.9,-0.9],52);else{const k=ease((t-CK)/0.5);setCam(C,lerp3([IX+1.9,2.0,2.9],[IX+1.2,1.6,2.0],k),[IX+0.1,0.9,-0.5],46)}}
    else if(night){const k=ease((t-RU)/(DW-RU));setCam(C,lerp3([9,6,8],[10,5.5,6],k),[0,0.6,0],50)}
    else{const k=ease((t-DW)/4);setCam(C,lerp3([4.4,1.9,0.15],[4.1,1.85,0.1],k),[0,1.55,0],44)}
    // UI
    cal.style.display=t<E.door?'block':'none';if(t<E.door){const d=st===0?'D-29':st===1?'D-15':'D-3';cal.querySelector('.d').textContent=d;cal.querySelector('.s').textContent=st===0?'Prep: 0%':st===1?'Prep: 0%':'Prep: still 0%';const t0=[E.f1,E.f2,E.f3][st];cal.style.transform=`translateX(-50%) scale(${0.85+0.15*pop((t-t0)/0.25)})`}
    ck.style.display=t>CK&&t<RU+0.5?'block':'none';if(t>CK)ck.style.transform=`translateX(-50%) scale(${pop((t-CK)/0.3)})`;
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip&&t<DW?1:0;
    popX(ch2,t,DW);ch2.style.opacity=t>DW?1:0;
    caption(1,t);renderer.render(scene,C);
  };
};
function helmOff(p){const h=p.userData.head;h.children[1].visible=true;h.children.forEach(c=>{if(c.geometry&&(c.geometry.type==='SphereGeometry'&&c.geometry.parameters.radius>0.28||c.geometry.type==='CylinderGeometry'&&c.geometry.parameters.radiusTop>0.3))c.visible=false})}

// ===== 2. 돌격 명령 → 아무도 안 움직임 → '납득이 안 돼서요' =====
S[2]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8f2,34,100);addLights(scene,{hemi:1.45});
  const r=rng(33);field(scene,r,{mz:0});
  const A=army(scene,r,BLUE,{rows:4,cols:9,z0:3.2,dir:1}),B=army(scene,r,ORNG,{rows:4,cols:9,z0:-3.2,dir:-1});
  const S1=sol(r,BLUE);S1.position.set(0,0,0.55);S1.rotation.y=Math.PI;scene.add(S1);
  const X1=sol(r,ORNG);X1.position.set(0,0,-0.55);scene.add(X1);
  const G=gen(r,BLUE);G.position.set(1.6,0,1.9);G.rotation.y=Math.PI;scene.add(G);const sw=sword();holdIn(G,sw,1,0,-0.62,0.02);
  const EG=gen(r,ORNG);EG.position.set(-1.6,0,-1.9);EG.rotation.y=Math.PI;scene.add(EG);const sw2=sword();holdIn(EG,sw2,1,0,-0.62,0.02);
  const C=cam(48);const E=EV(2);
  const ch0=chip('D-day · 06:00 AM');const ch=chip('Charge orders: 2 · Moved: 0');
  const bS=sb(scene,'…not convinced.',0,0,0,{c:BB,size:0.0015}),bX=sb(scene,'…same?',0,0,0,{c:OB,size:0.0015});
  return t=>{
    const g3=at(2,'g3'),g4=at(2,'g4'),s3=at(2,'s3'),x3=at(2,'x3'),s4=at(2,'s4'),n4=at(2,'n4');
    setSky('#a9cdef','#eef5fb 70%');
    const crossed=t>E.cross;
    [...A,...B].forEach(q=>{const p=q.p;standPose(p);if(crossed&&q.row<3){noRifle(p);cross(p,clamp01((t-E.cross-q.ph*0.05)/0.3))}else aim(p)});
    [S1,X1].forEach(p=>{standPose(p);if(crossed){noRifle(p);cross(p,clamp01((t-E.cross)/0.3))}else aim(p)});
    standPose(G);standPose(EG);
    if(t>g3-0.3){const a=G.userData.arms[1];a.rotation.x=-2.9;a.rotation.z=-0.2}
    if(t>n4){const a=EG.userData.arms[1];a.rotation.x=-2.9+Math.sin(t*6)*0.15;a.rotation.z=0.2;EG.userData.mouth&&(EG.userData.mouth.visible=Math.sin(t*12)>0)}
    talk(G,2,['g3','g4'],t);talk(S1,2,['s3','s4'],t);talk(X1,2,['x3'],t);
    if(t>x3-0.2&&t<n4){S1.rotation.y=Math.PI-0.0;S1.userData.head.rotation.y=0}
    // 카메라
    if(t<g4-0.2){const k=ease(t/3);setCam(C,lerp3([3.6,2.0,-1.3],[3.3,1.95,-0.9],k),[1.4,1.8,2.4],48)}
    else if(t<s3-0.2){setCam(C,[4.0,2.3,-1.8],[1.2,1.7,3.0],52)}
    else if(t<n4-0.1){const k=ease((t-s3)/4);setCam(C,lerp3([4.1,1.85,0.05],[3.8,1.8,0.05],k),[0,1.5,0],44)}
    else{const k=ease((t-n4)/3.5);setCam(C,lerp3([8,6.5,10],[10,8,12],k),[0,0.5,-1],50)}
    bS.position.copy(headPos(S1,0.5));show(bS,t,s3+0.1,x3-0.1);
    bX.position.copy(headPos(X1,0.5));show(bX,t,x3+0.2,s4-0.05);
    popX(ch0,t,0.2);ch0.style.opacity=t>0.2&&t<g3+0.3?1:0;
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip?1:0;
    caption(2,t);renderer.render(scene,C);
  };
};

// ===== 3. 새벽 3시 PPT 47장 → '…납득.' → 돌격 → 충돌 → 원인 분석 =====
S[3]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8f2,34,100);addLights(scene,{hemi:1.45});
  const r=rng(44);field(scene,r,{mz:-60});
  // A: 밤 텐트 (x=40)
  const IX=40;const tn=new THREE.Group();tn.position.set(IX,0,0);scene.add(tn);
  const tf=new THREE.Mesh(new THREE.PlaneGeometry(8,8),lamb(0x6b5f4a));tf.rotation.x=-Math.PI/2;tf.position.y=0.02;tn.add(tf);
  const tw=new THREE.Mesh(new THREE.BoxGeometry(8,4,0.1),lamb(0x55663f));tw.position.set(0,2,-1.8);tn.add(tw);
  table(tn,0,0,1.6,0.9,0x7a5a3c);
  const G=gen(r,BLUE);sitPose(G);G.position.set(IX,0,0.75);G.rotation.y=Math.PI;scene.add(G);
  const lamp=new THREE.PointLight(0xfff0c8,6,6,1.5);lamp.position.set(IX,2.2,0.3);scene.add(lamp);
  const lap=laptop((x,w,h,k)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#4b5175';x.fillRect(0,0,w,70);x.fillStyle='#fff';x.font=`900 40px ${FONT}`;x.fillText(`WHY WE CHARGE  (${k}/47)`,24,48);x.fillStyle='#bbb';for(let i=0;i<5;i++)x.fillRect(40,110+i*62,(i*97+k*53)%380+200,26);x.fillStyle='#5ccf7a';x.fillRect(560,300,50,120);x.fillStyle='#3d8bff';x.fillRect(630,250,50,170)});
  lap.position.set(IX,0.9,0.15);lap.rotation.y=0;scene.add(lap);
  // B: 아침 들판 — 발표 → 돌격
  const A=army(scene,r,BLUE,{rows:3,cols:7,z0:4.0,dir:1}),B=army(scene,r,ORNG,{rows:3,cols:7,z0:-6.0,dir:-1});
  const S1=sol(r,BLUE),X1=sol(r,ORNG);scene.add(S1);scene.add(X1);
  const GB2=gen(r,BLUE);GB2.position.set(-2.4,0,2.6);GB2.rotation.y=Math.PI*0.75;scene.add(GB2);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2),lamb(0xffffff));scr.position.set(0,2.2,2.0);scene.add(scr);
  const PF=puff(scene,12);const tear=textSprite('💧',80,'#4dabf7',0.003);scene.add(tear);
  const C=cam(48);const E=EV(3);
  const ch0=chip('3:00 AM · Slides: 47');
  const sl=div('slide','<div class="hd">WHY WE CHARGE<small>47 / 47</small></div><div class="r">1. They are literally right there.</div><div class="r">2. Slides 1–46 cover every other option.</div><div class="r">3. Conclusion: charging is the most logical move. <b>✓</b></div>');
  const ch=chip('First battle: 1 collision');
  const rca=div('rca','<h3>ROOT-CAUSE ANALYSIS</h3><div class="r">1. Visibility</div><div class="r">2. Speed</div><div class="r k">3. Human knees — not optimized for walking upright</div>');
  const rr=[...rca.querySelectorAll('.r')];
  const bX=sb(scene,'!!',0,0,0,{c:OB,size:0.0026});
  return t=>{
    const cv=at(3,'cv'),g5=at(3,'g5'),RU=E.run,CR=E.crash,x4=at(3,'x4'),s5=at(3,'s5'),x5=at(3,'x5'),n5=at(3,'n5');
    const night=t<E.slide;setSky(night?'#1c2340':'#a9cdef',night?'#3a4266 70%':'#eef5fb 70%');
    lapDraw(lap,Math.min(47,1+Math.floor(t*19)));
    sitPose(G);G.userData.arms.forEach((a,i)=>{a.rotation.x=-1.2+Math.sin(t*22+i*1.7)*0.12});
    // 발표 & 납득
    const run=t>RU;const k=clamp01((t-RU)/(CR-RU));
    A.forEach(q=>{const p=q.p;standPose(p);aim(p);const z=q.z+(run?(-q.z+3.6+q.row*0.9)*k:0);p.position.set(q.x,0,z);p.rotation.y=Math.PI;
      if(run&&t<CR)runPose(p,t*12+q.ph);
      if(t>cv-0.1&&t<RU){p.userData.head.rotation.x=0.22*Math.max(0,Math.sin((t-cv)*8+q.ph*0.2))}else p.userData.head.rotation.x=0});
    B.forEach(q=>{const p=q.p;standPose(p);aim(p);const z=q.z+(run?(-q.z-3.6-q.row*0.9)*k:0);p.position.set(q.x,0,z);p.rotation.y=0;if(run&&t<CR)runPose(p,t*12+q.ph)});
    standPose(GB2);if(t>g5-0.3)point(GB2,1,1.6);talk(GB2,3,['g5'],t);
    scr.visible=!run;
    // 충돌 두 병사
    const hit=t>CR;
    if(!hit){standPose(S1);aim(S1);standPose(X1);aim(X1);S1.position.set(0.1,0,3.6-3.5*k);S1.rotation.y=Math.PI;X1.position.set(-0.1,0,-3.6+3.5*k);X1.rotation.y=0;if(run){runPose(S1,t*12);runPose(X1,t*12+1)};S1.visible=X1.visible=run}
    else{S1.visible=X1.visible=true;noRifle(S1);noRifle(X1);const f=clamp01((t-CR)/0.35);
      if(t<x4-0.3){standPose(S1);standPose(X1);S1.position.set(0.1,0,0.35+0.6*f);X1.position.set(-0.1,0,-0.35-0.6*f);S1.rotation.x=-1.2*f;X1.rotation.x=1.2*f;S1.position.y=0;X1.position.y=0}
      else{S1.rotation.x=0;X1.rotation.x=0;sitPose(S1);sitPose(X1);X1.position.set(-0.4,0,0);X1.rotation.y=1.25;S1.position.set(0.45,0,0.05);S1.rotation.y=-1.25;
        X1.userData.arms[0].rotation.x=-0.8;X1.userData.arms[1].rotation.x=-0.8;
        if(t>s5-0.3){const a=S1.userData.arms[1];a.rotation.x=-1.4;a.rotation.z=0.4}}}
    talk(S1,3,['s5'],t);talk(X1,3,['x4','x5'],t);
    sleepy(X1,t>x4-0.3&&t<x5?0.45:0);
    updPuff(PF,t,CR,{x:0,z:0});
    tear.visible=t>x4&&t<x5;if(tear.visible){const hp=headPos(X1,0);const u=((t-x4)*1.5)%1;tear.position.set(hp.x+0.18,hp.y+0.05-u*0.25,hp.z+0.12)}
    bX.position.copy(headPos(X1,0.6));show(bX,t,x5,n5-0.1);
    // 카메라
    if(night)setCam(C,[IX-2.4,1.9,1.7],[IX,1.0,0.3],46);
    else if(t<RU-0.05){const kk=ease((t-E.slide)/2);setCam(C,lerp3([0,2.6,-1.5],[0,2.4,-0.6],kk),[0,1.6,4.5],52)}
    else if(t<CR+0.6){setCam(C,[6,5,9],[0,0.5,0],55)}
    else if(t<n5-0.1){const kk=ease((t-x4)/6);setCam(C,lerp3([0.1,2.1,3.6],[0.1,2.0,3.3],kk),[0.05,0.85,0],46)}
    else{const kk=ease((t-n5)/3);setCam(C,lerp3([0.1,2.0,3.3],[0.2,2.9,3.4],kk),[0.05,0.5,0],50)}
    // UI
    popX(ch0,t,E.chip0);ch0.style.opacity=night&&t>E.chip0?1:0;
    vis(sl,t>E.slide&&t<g5-0.1);if(t>E.slide)sl.style.transform=`scale(${0.88+0.12*pop((t-E.slide)/0.3)})`;
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip&&t<s5-0.1?1:0;
    vis(rca,t>E.rc[0]-0.3&&t<x5+0.2);rr.forEach((e,i)=>{e.style.visibility=t>E.rc[i]?'visible':'hidden';if(t>E.rc[i])e.style.transform=`scale(${0.8+0.2*pop((t-E.rc[i])/0.25)})`});
    caption(3,t);renderer.render(scene,C);
  };
};

// ===== 4. 훈장 → 칭찬을 통계로 반박 → 40초 굳음 =====
S[4]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8f2,34,100);addLights(scene,{hemi:1.45});
  const r=rng(55);ground(scene,0x9cb97a,300);for(let i=0;i<12;i++)tree(scene,(i-5.5)*4.4+r()*2,-14-r()*6,1.1,0x76a866);
  function ceremony(ox,col,fcol){
    const st=new THREE.Mesh(new THREE.BoxGeometry(5,0.5,3),lamb(0x8a6a44));st.position.set(ox,0.25,-1);scene.add(st);
    const f1=flag(scene,ox-2.3,-2.4,fcol,4),f2=flag(scene,ox+2.3,-2.4,fcol,4);
    const H=sol(r,col);noRifle(H);H.position.set(ox+0.35,0.5,-0.6);scene.add(H);
    const Gc=gen(r,col);Gc.position.set(ox-0.6,0.5,-0.9);Gc.rotation.y=Math.PI*0.6;scene.add(Gc);
    const medal=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.02,16),smooth(0xffd84d));medal.rotation.x=Math.PI/2;medal.position.set(0.1,0.4,0.17);H.userData.hip.add(medal);
    const crowd=[];for(let row=0;row<3;row++)for(let c=0;c<8;c++){const p=sol(r,col);noRifle(p);p.position.set(ox+(c-3.5)*0.95,0,2.0+row*1.0);p.rotation.y=Math.PI;scene.add(p);crowd.push({p,ph:r()*6})}
    const sp=spinner();scene.add(sp);
    return {H,G:Gc,medal,crowd,sp,f1,f2}}
  const M=ceremony(0,BLUE,BLUE),N=ceremony(40,ORNG,ORNG);
  const C=cam(48);const E=EV(4);
  const ch0=chip('Medal Ceremony');const ch=chip('Rebuttals: 2 · Frozen: 40 sec');const ch2=chip('Meanwhile, in the enemy camp…');
  const bH=sb(scene,'…statistically?',0,0,0,{c:BB,size:0.0013});
  return t=>{
    const g6=at(4,'g6'),s6=at(4,'s6'),g7=at(4,'g7'),s7=at(4,'s7'),n6=at(4,'n6'),FR=E.freeze,EN=E.enemy;
    setSky('#a9cdef','#eef5fb 70%');
    [M,N].forEach((Q,qi)=>{
      Q.crowd.forEach(q=>{standPose(q.p);if(t<g6+0.6||qi===1){const s=Math.sin(t*16+q.ph);q.p.userData.arms[0].rotation.x=-1.3+s*0.15;q.p.userData.arms[1].rotation.x=-1.3-s*0.15;q.p.userData.arms[0].rotation.z=0.5;q.p.userData.arms[1].rotation.z=-0.5}});
      standPose(Q.H);standPose(Q.G);Q.H.rotation.y=-Math.PI*0.35;
      Q.medal.visible=qi===1||t>E.medal;
      if(qi===0){if(t>g6-0.2&&t<E.medal+0.3){const a=Q.G.userData.arms[1];a.rotation.x=-1.3}
        if(t>g7-0.1&&t<s7){const a=Q.G.userData.arms[1];a.rotation.x=-1.6+Math.sin(t*10)*0.2;setFace(Q.G,true)}else setFace(Q.G,false);
        if(t>s6&&t<g7){const a=Q.H.userData.arms[1];a.rotation.x=-1.6;a.rotation.z=-0.3+Math.sin(t*14)*0.35}}
      const frozen=qi===1||t>FR;
      if(frozen){Q.H.userData.arms[1].rotation.x=-0.9;Q.H.userData.arms[1].rotation.z=0.1;Q.H.userData.arms[0].rotation.x=-0.2}
      Q.sp.visible=frozen;Q.sp.position.copy(headPos(Q.H,0.6));Q.sp.material.rotation=-t*6;
    });
    talk(M.G,4,['g6','g7'],t);talk(M.H,4,['s6','s7'],t);
    bH.position.copy(headPos(M.H,0.42));bH.position.x-=0.28;show(bH,t,s6+0.2,g7-0.1);
    // 카메라
    if(t<g6-0.2){const k=ease(t/1.5);setCam(C,lerp3([0,3.6,9],[0,3.0,7.5],k),[0,1.5,-1],48)}
    else if(t<FR){setCam(C,[0.05,2.05,1.55],[0.05,1.85,-0.8],50)}
    else if(t<EN){const k=ease((t-FR)/2.5);setCam(C,lerp3([1.0,2.3,3.0],[0.8,2.3,2.4],k),[0.35,2.0,-0.6],44)}
    else{setCam(C,[40.9,2.3,2.6],[40.35,2.0,-0.6],44)}
    popX(ch0,t,0.2);ch0.style.opacity=t>0.2&&t<g6?1:0;
    popX(ch,t,E.chip);ch.style.opacity=t>E.chip&&t<EN?1:0;
    popX(ch2,t,EN);ch2.style.opacity=t>EN?1:0;
    caption(4,t);renderer.render(scene,C);
  };
};

// ===== 5. 종전 협정서 30일 → 파일만 늘어남 → D-1 23:58 '마감 연장 요청' 동시에 =====
S[5]=()=>{
  const scene=new THREE.Scene();addLights(scene,{hemi:1.35});const r=rng(66);
  // A: 회담 텐트
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(14,14),lamb(0xb9a886));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const bw=new THREE.Mesh(new THREE.BoxGeometry(14,5,0.2),lamb(0xe6dcc4));bw.position.set(0,2.5,-2.4);scene.add(bw);
  table(scene,0,0,2.6,1.1,0xffffff);
  const fb=flag(scene,1.6,-1.9,BLUE,3,1.0),fo=flag(scene,-1.6,-1.9,ORNG,3,1.0);
  const G=gen(r,BLUE);G.position.set(0.75,0,0.55);G.rotation.y=-Math.PI/2;scene.add(G);
  const EG=gen(r,ORNG);EG.position.set(-0.75,0,0.55);EG.rotation.y=Math.PI/2;scene.add(EG);
  // B·C: 각자 집무실 (x=40 우리, x=80 적)
  function office(ox,col,fc){const g=new THREE.Group();g.position.set(ox,0,0);scene.add(g);
    const f=new THREE.Mesh(new THREE.PlaneGeometry(8,8),lamb(0x6b5f4a));f.rotation.x=-Math.PI/2;g.add(f);
    const w=new THREE.Mesh(new THREE.BoxGeometry(8,4,0.1),lamb(0x3a3f55));w.position.set(0,2,-1.6);g.add(w);
    const win=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.9),basic(0x1c2340));win.position.set(1.4,2.2,-1.54);g.add(win);
    table(g,0,0,1.6,0.9,0x7a5a3c);flag(g,-1.4,-1.2,fc,2.6,0.9);
    const P=gen(r,col);sitPose(P);P.position.set(ox,0,0.75);P.rotation.y=Math.PI;scene.add(P);
    const L=laptop((x,w,h)=>{x.fillStyle='#f3f5fa';x.fillRect(0,0,w,h);x.fillStyle='#2b2f3d';x.fillRect(0,0,w,64);x.fillStyle='#fff';x.font=`900 34px ${FONT}`;x.fillText('New Message',24,44);x.fillStyle='#333';x.font=`700 30px ${FONT}`;x.fillText('Subject: Deadline extension request',24,120)});
    L.position.set(ox,0.9,0.15);scene.add(L);lapDraw(L,1);
    const lmp=new THREE.PointLight(0xfff0c8,5,6,1.5);lmp.position.set(ox,2.2,0.3);scene.add(lmp);return P}
  const PG=office(40,BLUE,BLUE),PE=office(80,ORNG,ORNG);
  const C=cam(48);const E=EV(5);
  const ch0=chip('Peace talks · Deadline: 30 days');
  const FILES=['Peace_Treaty.docx','Peace_Treaty_FINAL.docx','Peace_Treaty_FINAL_final.docx','Peace_Treaty_FINAL_final_REAL.docx','Peace_Treaty_FINAL_final_REAL_this_one.docx','Peace_Treaty_FINAL_final_REAL(7).docx'];
  const desk=div('desk','<div class="bar">Desktop</div>'+FILES.map((f,i)=>`<div class="f" style="top:${100+i*112}px"><i></i>${f}</div>`).join(''));
  const fe=[...desk.querySelectorAll('.f')];
  const ck=div('bigclk','<small>Treaty deadline: D-1</small><b>11:58 PM</b>');
  const mail=div('mail','<div class="hd">New Message</div><div class="r">To: <b>Enemy General</b></div><div class="r">Subject: <b>Deadline extension request</b></div><div class="bd"></div><div class="st">Sent ✓</div>');
  const mbd=mail.querySelector('.bd'),mst=mail.querySelector('.st'),mto=mail.querySelector('.r b');
  const noti=div('noti','<b>📩 New email · Enemy General</b>Subject: Deadline extension request');
  return t=>{
    const e2=at(5,'e2'),g8=at(5,'g8'),n7=at(5,'n7'),g9=at(5,'g9'),e3=at(5,'e3');
    setSky('#e9dcc4','#f6efe2 70%');
    standPose(G);standPose(EG);
    if(t>E.shake-0.3&&t<n7){G.userData.arms[1].rotation.x=-1.2;EG.userData.arms[1].rotation.x=-1.2;const s=Math.sin(t*12)*0.12;G.userData.arms[1].rotation.x+=s;EG.userData.arms[1].rotation.x+=s}
    talk(EG,5,['e2'],t);talk(G,5,['g8'],t);
    [PG,PE].forEach((P,i)=>{sitPose(P);P.userData.arms.forEach((a,j)=>{a.rotation.x=-1.2+Math.sin(t*20+j*1.6)*0.1})});
    talk(PG,5,['g9'],t);talk(PE,5,['e3'],t);
    const phase=t<E.clock?0:t<E.mail?1:2;
    if(phase===0){const k=ease(t/3);setCam(C,lerp3([0,2.5,6.0],[0,2.4,5.4],k),[0,1.4,0.5],50)}
    else if(phase===1)setCam(C,[40.3,2.0,-1.35],[40,1.25,0.6],50);
    else setCam(C,[80.3,2.0,-1.35],[80,1.25,0.6],50);
    popX(ch0,t,0.2);ch0.style.opacity=t>0.2&&t<n7-0.2?1:0;
    vis(desk,t>n7-0.15&&t<E.clock);desk.style.transform=`scale(${0.9+0.1*pop((t-n7+0.15)/0.3)})`;
    fe.forEach((e,i)=>{e.style.visibility=t>E.files[i]?'visible':'hidden';if(t>E.files[i])e.style.transform=`scale(${0.7+0.3*pop((t-E.files[i])/0.25)})`});
    vis(ck,t>E.clock&&t<g9-0.1);ck.style.transform=`translateX(-50%) scale(${pop((t-E.clock)/0.3)})`;
    const mOn=(t>g9-0.1&&t<E.mail)||(t>e3-0.1);vis(mail,mOn);
    if(mOn){const me=t<E.mail;mto.textContent=me?'Enemy General':'General (Our Nation)';mail.querySelector('.hd').style.background=me?'#2b5fb8':'#c2651e';
      const tx='…Requesting… a deadline extension.';const t0=me?g9:e3,t1=me?E.send:E.esend;mbd.textContent=tx.slice(0,Math.floor(tx.length*clamp01((t-t0)/(t1-t0-0.2))));
      mst.style.display=t>t1?'block':'none';mail.style.transform=`translateY(${t>t1?-Math.min(1,(t-t1)/0.35)*60:0}px)`}
    vis(noti,t>E.mail&&t<e3+0.4);noti.style.transform=`translateY(${(1-pop((t-E.mail)/0.3))*-120}px)`;
    caption(5,t);renderer.render(scene,C);
  };
};

// ===== 6. 전쟁 5년째: 협정서는 아직 '최종_진짜최종' =====
S[6]=()=>{
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x1e2340,20,70);
  scene.add(new THREE.HemisphereLight(0x8090c0,0x202030,0.9));const dl=new THREE.DirectionalLight(0xc8d0ff,0.6);dl.position.set(-5,8,4);scene.add(dl);
  const r=rng(77);ground(scene,0x3a4a3a,200);
  stars(scene,140,r,{w:90,y0:6,h:30,z:-40});
  const moon=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),basic(0xfff3c4));moon.position.set(5,11,-30);scene.add(moon);
  const hq=[];[[-4,BLUE],[4,ORNG]].forEach(([x,c])=>{const h=makeHouse(r,{w:3.4,h:2.6,wall:0x5d6488,roof:0x3f4566});h.position.set(x,0,-3);scene.add(h);flag(scene,x+2.0,-2.4,c,4,1.2);hq.push(h)});
  for(let i=0;i<8;i++)tree(scene,(i-3.5)*5+r()*2,-14-r()*5,1.1,0x2f4a3a);
  const C=cam(48);const E=EV(6);
  const stat=div('statbox','<div><small>War</small><b>Year 5</b></div><div><small>Casualties</small><b>0</b></div>');
  const mon=div('mon','<div class="tb">Peace_Treaty_FINAL_final_REAL(12).docx — Word</div><div class="pg"><div class="cur"></div></div>');
  const cur=mon.querySelector('.cur');
  const endd=div('dim','');const e1=div('end1 out','Which type goes<br>to war next?');const e2=div('end2 out','Tell us in the comments 👇');
  return t=>{
    const MO=E.mon,END=E.end;
    setSky('#141a33','#2c3458 70%');
    const k=ease(t/6);setCam(C,lerp3([0,3.2,9],[0,2.6,6.5],k),[0,1.6,-3],48);
    popEl(stat,t,0.4,'translateX(-50%)');stat.style.display=t>0.4&&t<MO?'flex':'none';
    vis(mon,t>MO&&t<END);mon.style.transform=`scale(${0.85+0.15*pop((t-MO)/0.35)})`;cur.style.opacity=Math.floor(t*2.2)%2?1:0;
    const ke=t>END;endd.style.opacity=ke?clamp01((t-END)/0.3)*0.9:0;e1.style.opacity=e2.style.opacity=ke?1:0;popEl(e1,t,END+0.1);popEl(e2,t,END+0.3);
    caption(6,t);renderer.render(scene,C);
  };
};

// ===== 커버(영상에는 안 들어감) =====
S[7]=()=>{
  setSky('#9fc4ec','#eaf3fb 70%');
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfe8f2,24,80);addLights(scene,{hemi:1.5});
  const r=rng(61);field(scene,r,{mz:-9});
  const A=[];for(let row=0;row<4;row++)for(let c=0;c<9;c++){const p=sol(r,BLUE);noRifle(p);cross(p);p.position.set((c-4)*1.1+(row%2)*0.4,0,-1.4-row*1.3);scene.add(p);A.push(p)}
  const G=gen(r,BLUE);G.position.set(1.1,0,1.2);G.rotation.y=-0.4;scene.add(G);const sw=sword();holdIn(G,sw,1,0,-0.62,0.02);const a=G.userData.arms[1];a.rotation.x=-2.9;a.rotation.z=-0.2;
  const bG=sb(scene,'CHARGE!!',0,0,0,{c:BB,size:0.0034});bG.position.copy(headPos(G,0.85));
  const bS=sb(scene,"…not convinced.",0,0,0,{c:GB,size:0.0028});bS.position.copy(headPos(A[3],0.7));
  const C=cam(50);setCam(C,[0,3.4,8.4],[0,2.6,-0.6],48);
  ui.insertAdjacentHTML('beforeend',`<div class="tag" style="top:190px;font-size:62px;padding:8px 34px">INTP × WAR</div><div class="title1 out" style="top:290px;font-size:116px;letter-spacing:-4px;white-space:nowrap">What if everyone</div><div class="title2 out" style="color:${C_T};top:410px;font-size:170px;letter-spacing:-6px;white-space:nowrap">was INTP…</div><div class="title3 out" style="top:620px;font-size:100px;letter-spacing:-3px;white-space:nowrap">and a war broke out?</div>`);
  return t=>{scaleBubble(bG,1);scaleBubble(bS,1);renderer.render(scene,C)};
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
