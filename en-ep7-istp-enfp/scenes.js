// ---------- 궁합편 공용 (한 커플 시점: 매 장면 같은 두 사람) ----------
const S=[];
let E_HAIR=window.E_HAIR||'long';
function mkE(style){style=style||E_HAIR;
  const p=makePerson(rng(11),{shirt:0xff9ccf,pants:0x55506a});const u=p.userData,h=u.head;
  const HC=0x5a3826,m=lamb(HC);
  h.children[1].visible=false;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.272,16,12,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.42;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,14,8),m);bang.scale.set(1.15,0.36,0.62);bang.position.set(0.03,0.43,0.12);bang.rotation.z=0.22;h.add(bang);
  const cap2=(r,l)=>new THREE.CapsuleGeometry(r,l,4,10);
  if(style==='long'){
    const back=new THREE.Mesh(cap2(0.2,0.5),m);back.scale.set(1.3,1,0.55);back.position.set(0,0.0,-0.13);h.add(back);
    for(const sx of[-1,1]){const sd=new THREE.Mesh(cap2(0.07,0.42),m);sd.position.set(sx*0.225,0.06,0.05);sd.rotation.z=sx*0.06;h.add(sd)}
  }else if(style==='bob'){
    const back=new THREE.Mesh(cap2(0.25,0.1),m);back.scale.set(1.18,1,0.78);back.position.set(0,0.17,-0.06);h.add(back);
    for(const sx of[-1,1]){const sd=new THREE.Mesh(cap2(0.085,0.14),m);sd.position.set(sx*0.23,0.14,0.07);h.add(sd)}
  }else{
    const band=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.025,6,12),lamb(0xff6fa8));band.position.set(0,0.34,-0.27);band.rotation.x=0.6;h.add(band);
    const tail=new THREE.Mesh(cap2(0.09,0.34),m);tail.position.set(0,0.16,-0.36);tail.rotation.x=0.35;h.add(tail);
  }
  const pin=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.045,0.04),lamb(0xffd84d));pin.position.set(-0.17,0.42,0.17);pin.rotation.z=-0.3;h.add(pin);
  for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.065,0.018,0.02),lamb(0x1a1a1a));l.position.set(sx*0.09,0.29,0.236);l.rotation.z=0;h.add(l);
    const t=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.018,0.02),lamb(0x1a1a1a));t.position.set(sx*0.13,0.297,0.226);t.rotation.z=sx*0.7;h.add(t)}
  const lip=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.022,0.01),basic(0xe8607a));lip.position.set(0,0.14,0.245);h.add(lip);
  u.hip.children[0].scale.x=0.9;const skin=u.arms[0].children[1].material;u.legs.forEach(l=>{l.children[0].material=skin});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,12),lamb(0xffb6d9));skirt.position.y=-0.14;u.hip.add(skirt);u.skirt=skirt;
  return p}
function mkI(){return makePerson(rng(22),{shirt:0x3d4a5c,pants:0x33384a})}
function holdObj(p,side,obj,y=-0.62,z=0.12){obj.position.set(0,y,z);p.userData.arms[side].add(obj);return obj}
function giftBox(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.34,0.34),lamb(0xe84a6a));g.add(b);
  const r1=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.36,0.07),lamb(0xffd84d));g.add(r1);const r2=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.36,0.36),lamb(0xffd84d));g.add(r2);
  for(const s of[-1,1]){const bw=new THREE.Mesh(new THREE.TetrahedronGeometry(0.09,0),lamb(0xffd84d));bw.position.set(s*0.08,0.22,0);g.add(bw)}return g}
function phoneMesh(){return new THREE.Mesh(new THREE.BoxGeometry(0.16,0.3,0.03),lamb(0x22222a))}
function tree(scene,x,z,s=1,col=0x6fae6a){const t=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.14,1.4,6),lamb(0x7a5a3c));tr.position.y=0.7;t.add(tr);
  const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(0.85,0),lamb(col));cr.position.y=1.9;t.add(cr);t.position.set(x,0,z);t.scale.setScalar(s);scene.add(t);return t}
function sprinkleHearts(scene,n,r,o){const a=[];for(let i=0;i<n;i++){const h=textSprite('♥',80,o.col||'#ff8fb3',o.size||0.006);scene.add(h);a.push({h,x:(o.x||0)+(r()-0.5)*(o.w||2),z:(o.z||0)+(r()-0.5)*(o.dz||0.4),ph:r()})}return a}
function updHearts(a,t,t0,y0,rise=2){a.forEach(q=>{const lt=((t-t0)*0.55+q.ph)%1;q.h.visible=t>t0;q.h.position.set(q.x,y0+lt*rise,q.z);const k=Math.sin(lt*Math.PI);q.h.scale.set(q.h.userData.base[0]*k,q.h.userData.base[1]*k,1)})}
function cloudSprite(text,tint,size){
  const fs=60;const c=document.createElement('canvas'),ctx=c.getContext('2d');ctx.font=`900 ${fs}px ${FONT}`;
  const tw=ctx.measureText(text).width;const w=Math.max(260,tw+120),h=200;c.width=w+20;c.height=h+20;ctx.translate(10,10);
  const puffs=[[0.15,0.6,0.34],[0.32,0.38,0.4],[0.5,0.34,0.42],[0.68,0.36,0.42],[0.86,0.58,0.34],[0.5,0.66,0.38],[0.28,0.7,0.3],[0.72,0.72,0.3]];
  ctx.fillStyle='rgba(60,40,100,0.18)';for(const[a,b,rr2]of puffs){ctx.beginPath();ctx.arc(a*w,b*h+6,rr2*h,0,7);ctx.fill()}
  ctx.fillStyle=tint;for(const[a,b,rr2]of puffs){ctx.beginPath();ctx.arc(a*w,b*h,rr2*h,0,7);ctx.fill()}
  ctx.fillStyle='#5a3a1a';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${fs}px ${FONT}`;ctx.fillText(text,w/2,h*0.55);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.center.set(0.5,0);s.scale.set(c.width*size,c.height*size,1);s.userData.base=[c.width*size,c.height*size];return s;
}

// ---------- S0: 공원 벤치 — ENFP 99 : ISTP 1 (타이틀 훅) ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#8fcbff,#cfe9ff 50%,#eef8ff)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xd8eefc,16,40);addLights(scene,{hemi:1.7,dir:1.3,dpos:[5,12,9]});
  const r=rng(601);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(120,120),lamb(0x9fd08a));g.rotation.x=-Math.PI/2;scene.add(g);
  const path=new THREE.Mesh(new THREE.PlaneGeometry(40,2.2),lamb(0xe8dcc0));path.rotation.x=-Math.PI/2;path.position.set(0,0.01,1.6);scene.add(path);
  for(let i=0;i<9;i++)tree(scene,-9+i*2.3+(r()-0.5),-3.5-r()*4,1.1+r()*0.4,i%2?0x6fae6a:0x7cbf74);
  const bench=new THREE.Group();
  const seat=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.08,0.5),lamb(0xb07a4a));seat.position.y=0.5;bench.add(seat);
  const back=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.42,0.07),lamb(0xa06c3e));back.position.set(0,0.82,-0.24);bench.add(back);
  for(const lx of[-0.8,0.8]){const lg=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.5,0.45),lamb(0x444));lg.position.set(lx,0.25,0);bench.add(lg)}
  scene.add(bench);
  const E=mkE();E.position.set(-0.42,0,0.05);E.rotation.y=0.75;sitPose(E);scene.add(E);
  const I=mkI();I.position.set(0.42,0,0.05);I.rotation.y=-0.05;sitPose(I);scene.add(I);
  const LINES=['So then I said!!','Okay but listen~','Isn\'t it crazy?!','Wait wait listen','LOLOLOL','Oh and also!!'];
  const eb=[];for(let i=0;i<3;i++){const b=makeBubble(LINES[i],{...EB,fs:64,size:0.0034});b.position.set(-0.25+(i-1)*0.35,1.75+i*0.42,0);E.add(b);eb.push(b)}
  const ib=makeBubble('k',{...IB,fs:64,size:0.0034});ib.position.y=1.75;I.add(ib);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="tag">What if</div><div class="title1 out" style="font-size:140px;top:330px;letter-spacing:-4px"><span style="color:${C_I}">ISTP</span>×<span style="color:${C_E}">ENFP</span></div><div class="title2 out" style="font-size:112px;top:510px;color:#fff">were a couple?</div>`;
  const tag=ui.querySelector('.tag'),t1=ui.querySelector('.title1'),t2=ui.querySelector('.title2');
  const ch=chip('Talk ratio ENFP 99 : ISTP 1',700);ch.style.fontSize='46px';
  let lk=-1;
  return t=>{
    const k=Math.floor(t*2.4);if(k!==lk){lk=k;eb.forEach((b,i)=>setBubble(b,LINES[(k+i*2)%LINES.length],{...EB,fs:64,size:0.0034}))}
    eb.forEach((b,i)=>scaleBubble(b,pop((t-0.1-i*0.15)/0.2)*(1+0.06*Math.sin(t*14+i))));
    const u=E.userData;u.arms[0].rotation.z=-0.6-Math.abs(Math.sin(t*7))*0.9;u.arms[1].rotation.z=0.5+Math.abs(Math.sin(t*6+1))*0.9;
    u.arms[0].rotation.x=-1.2+Math.sin(t*5)*0.4;u.arms[1].rotation.x=-1.0+Math.sin(t*6)*0.4;u.head.rotation.z=Math.sin(t*5)*0.12;u.hip.position.y=0.56+Math.abs(Math.sin(t*7))*0.03;
    I.userData.head.rotation.x=Math.max(0,Math.sin(t*3))*0.25;
    scaleBubble(ib,pop((t-1.0)/0.2));
    cam.position.set(0.2,2.0,9.6-t*0.25);cam.lookAt(0,2.9,0);
    tag.style.transform=`translateX(-50%) scale(${pop(t/0.25)})`;
    t1.style.transform=`scale(${pop((t-0.05)/0.3)})`;t1.style.opacity=clamp01((t-0.05)/0.08);
    t2.style.transform=`scale(${pop((t-0.25)/0.35)})`;t2.style.opacity=clamp01((t-0.25)/0.08);
    chipPop(ch,t,1.3);
    caption(0,t);renderer.render(scene,cam);
  };
};

// ---------- S1: 카톡 — 장문 폭탄 vs 'ㅇ' ----------
S[1]=()=>{
  bgEl.style.background='linear-gradient(#ffe6f2,#fff1dc)';
  const ME=(t)=>`<div class="row me"><div class="b">${t}</div></div>`;
  const YOU=(t)=>`<div class="row"><div class="av" style="background:${C_I}"></div><div><div class="who">Babe ♥</div><div class="b" style="font-size:54px;font-weight:900;padding:12px 30px">${t}</div></div></div>`;
  const items=[[0.15,ME('Babe something CRAZY happened today!! so I got on the bus and LOL')],[0.6,ME('And guess what I said?? You will NEVER guess lol so funny')],
    [1.05,ME('Oh and what should we eat tonight?? Tacos? Pasta?? Both?!! Pick fast ♥♥')],[1.5,ME('Babe?? You are seeing this right?? lol')],[2.95,YOU('k')]];
  ui.innerHTML=`<div class="phone"><div class="screen"><div class="sbar"><span>9:41</span><span>▮▮▮ 100%</span></div><div class="head">‹ Babe ♥</div><div class="msgs">${items.map(i=>`<div class="it" style="display:none">${i[1]}</div>`).join('')}</div></div></div>`;
  const its=[...ui.querySelectorAll('.it')];
  const ch=chip('',190);
  const st=document.createElement('div');st.className='stamp out';st.textContent='1 letter';st.style.cssText+='left:560px;top:960px;font-size:140px;color:#ffd84d;transform:rotate(-10deg)';ui.appendChild(st);
  return t=>{
    its.forEach((el,i)=>{const t0=items[i][0];if(t>=t0){el.style.display='';const k=pop((t-t0)/0.22);el.style.transform=`scale(${0.7+0.3*k})`;el.style.transformOrigin=i<4?'right bottom':'left bottom';el.style.opacity=clamp01((t-t0)/0.08)}else el.style.display='none'});
    const chars=Math.round(1240*clamp01(t/1.8));
    ch.textContent=t<2.95?`Sent: ${chars.toLocaleString()} chars · waiting…`:'Sent: 1,240 chars · Got: 1 char';chipPop(ch,t,0);
    const k=pop((t-3.15)/0.25);st.style.opacity=clamp01((t-3.15)/0.06);st.style.transform=`rotate(-10deg) scale(${k})`;
    renderer.clear();caption(1,t);
  };
};

// ---------- S2: 거실 — 소파째 끌려 나가는 ISTP ----------
S[2]=()=>{
  bgEl.style.background='linear-gradient(#ffd9a8,#ffeccf 55%,#fff6e6)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.7,dir:1.2,dpos:[4,9,9]});
  const r=rng(707);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0xd8b48a));floor.rotation.x=-Math.PI/2;scene.add(floor);
  for(let i=-12;i<=12;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(0.03,30),basic(0xc9a37a));l.rotation.x=-Math.PI/2;l.position.set(i*0.6,0.005,0);scene.add(l)}
  const back=new THREE.Mesh(new THREE.BoxGeometry(14,5,0.2),lamb(0xfbe9d6));back.position.set(0,2.5,-1.4);scene.add(back);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.2),basic(0xcfe8ff));win.position.set(-1.6,2.6,-1.28);scene.add(win);
  const tv=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.7,0.08),lamb(0x22222a));tv.position.set(0.4,2.4,-1.25);scene.add(tv);
  const door=new THREE.Mesh(new THREE.PlaneGeometry(1.1,2.2),basic(0xfff6c8));door.position.set(2.2,1.1,-1.28);scene.add(door);
  const dg=glowSprite('rgba(255,245,200,1)',3.2);dg.position.set(2.2,1.2,-1.0);scene.add(dg);
  const dl=labelSprite('Door →',{bg:'#ffd84d',fg:'#3a2a00',fs:56,size:0.0042});dl.position.set(2.2,2.55,-1.1);scene.add(dl);
  const sofa=new THREE.Group();
  const seat=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.45,0.8),lamb(0x8c9ad8));seat.position.y=0.32;sofa.add(seat);
  const sb=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.6,0.2),lamb(0x7a88c8));sb.position.set(0,0.8,-0.32);sofa.add(sb);
  for(const sx of[-1,1]){const arm=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.55,0.8),lamb(0x7a88c8));arm.position.set(sx*1.05,0.55,0);sofa.add(arm)}
  scene.add(sofa);
  const I=mkI();I.rotation.z=Math.PI/2;scene.add(I);
  const cush=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.4,0.18),lamb(0xffd84d));cush.position.set(0,0.32,0.22);I.userData.hip.add(cush);
  const E=mkE();E.rotation.order='YXZ';E.rotation.y=-Math.PI/2;scene.add(E);
  const bp=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.5,0.22),lamb(0xffd84d));bp.position.set(0,0.35,-0.28);E.userData.hip.add(bp);
  const bal=new THREE.Mesh(new THREE.SphereGeometry(0.28,10,8),lamb(0xff7aa8));bal.position.set(0.25,1.45,-0.75);E.userData.hip.add(bal);
  const str=new THREE.Mesh(new THREE.BoxGeometry(0.015,0.9,0.015),basic(0x555555));str.position.set(0.22,0.85,-0.55);E.userData.hip.add(str);
  const eb=makeBubble('Let\'s go out~!!',{...EB,fs:66,size:0.0045});eb.position.set(0,2.45,0.7);E.add(eb);
  const ib=makeBubble('Home is best…',{...IB,fs:66,size:0.0036});ib.material.depthTest=false;ib.renderOrder=5;scene.add(ib);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('');ch.style.fontSize='50px';
  return t=>{
    const pr=ease(t/6.6),jit=Math.sin(t*9)*0.03;const sx=-1.6+pr*1.1+jit;
    sofa.position.set(sx,0,0.2);
    I.position.set(sx+1.15,0.62,0.25);const iu=I.userData;iu.arms[0].rotation.x=-1.3;iu.arms[1].rotation.x=-1.3;iu.legs.forEach((l,k)=>{l.rotation.x=0;l.rotation.z=0.75+(k?0.05:-0.05)+Math.sin(t*9)*0.04});
    iu.head.rotation.z=Math.sin(t*2)*0.1;
    E.rotation.x=-0.5+Math.sin(t*9)*0.04;
    const eu=E.userData;eu.legs[0].rotation.x=0.35;eu.legs[1].rotation.x=-0.3;
    // 손을 ISTP 발목에 붙이기: 팔 각도로 높이, 위치로 거리 맞춤
    scene.updateMatrixWorld(true);
    const tgt=new THREE.Vector3();iu.legs[0].children[1].getWorldPosition(tgt);const tgt2=new THREE.Vector3();iu.legs[1].children[1].getWorldPosition(tgt2);tgt.add(tgt2).multiplyScalar(0.5);tgt.y+=0.06;
    E.position.set(tgt.x+0.7,0,0.25);
    const hand=new THREE.Vector3();
    let lo=-2.6,hi=0.4;for(let it=0;it<18;it++){const a=(lo+hi)/2;eu.arms[0].rotation.x=a;eu.arms[1].rotation.x=a;E.updateMatrixWorld(true);eu.arms[0].children[1].getWorldPosition(hand);if(hand.y>tgt.y)lo=a;else hi=a}
    for(let it=0;it<3;it++){E.updateMatrixWorld(true);const h1=new THREE.Vector3(),h2=new THREE.Vector3();eu.arms[0].children[1].getWorldPosition(h1);eu.arms[1].children[1].getWorldPosition(h2);E.position.x+=tgt.x-(h1.x+h2.x)/2}
    scaleBubble(eb,pop((t-0.25)/0.22));
    ib.position.set(sx-0.05,1.45,0.4);scaleBubble(ib,pop((t-3.6)/0.22));
    ch.textContent=`Dragged out, couch and all ${Math.round(pr*100)}%`;chipPop(ch,t,0);
    cam.position.set(0.5,2.6,10.2-t*0.12);cam.lookAt(0.5,0.85,0);
    caption(2,t);renderer.render(scene,cam);
  };
};

// ---------- S3: 꽃 포토존 — 포즈 100개 vs 사진 1장 ----------
S[3]=()=>{
  bgEl.style.background='linear-gradient(#bfe6ff,#e6f6ff 55%,#fff6fb)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xeaf6ff,18,42);addLights(scene,{hemi:1.8,dir:1.2,dpos:[6,10,6]});
  const r=rng(808);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(80,80),lamb(0xa8d896));g.rotation.x=-Math.PI/2;scene.add(g);
  const wall=new THREE.Mesh(new THREE.BoxGeometry(6,3.4,0.5),lamb(0x7cbf74));wall.position.set(0,1.7,-2.6);scene.add(wall);
  const FL=[0xff8fb3,0xffd84d,0xffffff,0xff7a7a,0xc9a8ff,0xffb07a];
  for(let i=0;i<140;i++){const f=new THREE.Mesh(new THREE.IcosahedronGeometry(0.14+r()*0.08,0),lamb(pick(r,FL)));f.position.set((r()-0.5)*5.8,0.2+r()*3.1,-2.3);scene.add(f)}
  const sign=labelSprite('PHOTO SPOT',{bg:'#ff8fc8',fg:'#fff',fs:64,size:0.006});sign.position.set(0,3.75,-2.3);scene.add(sign);
  const E=mkE();E.position.set(0,0,-1.6);scene.add(E);
  const I=mkI();I.position.set(1.7,0,1.6);I.rotation.y=Math.PI+0.6;scene.add(I);
  holdObj(I,1,phoneMesh(),-0.66,0.1);
  const fl=glowSprite('rgba(255,255,255,1)',2.2);fl.position.set(0,-0.66,0.25);I.userData.arms[1].add(fl);fl.visible=false;
  const ib=makeBubble('Click',{...IB,fs:66,size:0.0036});ib.position.set(-0.8,2.15,0);I.add(ib);
  const eb=makeBubble('This one too!',{...EB,fs:64,size:0.0042});eb.position.y=2.3;E.add(eb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('');ch.style.fontSize='50px';
  const pol=document.createElement('div');pol.style.cssText='position:absolute;left:280px;top:330px;width:520px;height:620px;background:#fff;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.3);padding:24px 24px 0;box-sizing:border-box';
  const pc=document.createElement('canvas');pc.width=472;pc.height=472;pol.appendChild(pc);
  const pt=document.createElement('div');pt.style.cssText='text-align:center;font-weight:900;font-size:46px;color:#333;margin-top:16px';pt.textContent='1 photo taken';pol.appendChild(pt);
  const cut=document.createElement('div');cut.className='stamp out';cut.textContent='Head cut off';cut.style.cssText+='left:40px;top:60px;font-size:70px;color:#ff8fc8;white-space:nowrap';pol.appendChild(cut);
  ui.appendChild(pol);
  {const x=pc.getContext('2d');const gr=x.createLinearGradient(0,0,0,472);gr.addColorStop(0,'#7cbf74');gr.addColorStop(1,'#5aa85a');x.fillStyle=gr;x.fillRect(0,0,472,472);
   const rr2=rng(3);for(let i=0;i<70;i++){x.fillStyle=pick(rr2,['#ff8fb3','#ffd84d','#fff','#ff7a7a','#c9a8ff']);x.beginPath();x.arc(rr2()*472,rr2()*472,10+rr2()*8,0,7);x.fill()}
   x.fillStyle='#ff9ccf';x.fillRect(150,-10,172,250);x.fillRect(95,-10,52,200);x.fillRect(325,-10,52,200);
   x.fillStyle='#f3cfae';x.fillRect(95,190,52,40);x.fillRect(325,190,52,40);
   x.fillStyle='#ffb6d9';x.beginPath();x.moveTo(150,235);x.lineTo(322,235);x.lineTo(362,345);x.lineTo(110,345);x.closePath();x.fill();x.fillStyle='#f3cfae';x.fillRect(170,345,56,127);x.fillRect(246,345,56,127)}
  const POSES=[
    u=>{u.arms[1].rotation.z=2.7;u.arms[0].rotation.z=-0.2},
    u=>{u.arms[0].rotation.z=-2.7;u.arms[1].rotation.z=2.7},
    u=>{u.arms[0].rotation.x=-2.4;u.arms[1].rotation.x=-2.4;u.arms[0].rotation.z=0.5;u.arms[1].rotation.z=-0.5},
    u=>{u.arms[0].rotation.z=-1.5;u.arms[1].rotation.z=1.5;u.hip.rotation.z=0.25},
    u=>{u.arms[1].rotation.x=-1.6;u.arms[0].rotation.z=-0.9;u.hip.position.y=1.05;u.legs[0].rotation.x=-0.8},
    u=>{u.arms[0].rotation.x=-2.9;u.arms[1].rotation.x=-2.9;u.arms[0].rotation.z=-0.5;u.arms[1].rotation.z=0.5;u.head.rotation.z=0.3}];
  const SHOT=4.7;
  return t=>{
    const u=E.userData;standPose(E);u.hip.rotation.z=0;u.head.rotation.z=0;
    POSES[t<SHOT+0.6?Math.floor(t*4)%POSES.length:1](u);
    I.userData.arms[1].rotation.x=-1.5;
    fl.visible=t>SHOT&&t<SHOT+0.18;scaleBubble(ib,pop((t-SHOT)/0.2)*(t<SHOT+1.4?1:0));scaleBubble(eb,pop((t-0.3)/0.2)*(t<SHOT?1:0));
    const poses=Math.min(100,Math.round(100*Math.pow(clamp01(t/SHOT),1.3)));
    ch.textContent=`ENFP poses: ${poses} · ISTP photos: ${t<SHOT?0:1}`;chipPop(ch,t,0);
    const pk=pop((t-(SHOT+0.5))/0.3);pol.style.opacity=clamp01((t-SHOT-0.5)/0.08);pol.style.transform=`rotate(-5deg) scale(${pk})`;
    const ck=pop((t-(SHOT+0.9))/0.25);cut.style.opacity=clamp01((t-SHOT-0.9)/0.06);cut.style.transform=`rotate(8deg) scale(${ck})`;
    cam.position.set(-1.6+t*0.1,2.6,8.6-t*0.15);cam.lookAt(0.4,2.0,-0.6);
    caption(3,t);renderer.render(scene,cam);
  };
};

// ---------- S4: 카페 — "나 뭐 달라진 거 없어?" → ISTP 얼음 ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#ffe2c8,#fff1e2 55%,#fff8f0)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xfff0e0,14,36);addLights(scene,{hemi:1.7,dir:1.2,dpos:[4,12,8]});
  const r=rng(909);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(80,80),lamb(0xd9c3a8));g.rotation.x=-Math.PI/2;scene.add(g);
  const back=new THREE.Mesh(new THREE.BoxGeometry(14,6,0.3),lamb(0xf3d8c8));back.position.set(0,3,-2.6);scene.add(back);
  for(const x of[-2.4,0,2.4]){const w=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.2),basic(0xcfe8ff));w.position.set(x,2.6,-2.44);scene.add(w)}
  const aw=new THREE.Mesh(new THREE.BoxGeometry(9,0.12,1.2),lamb(0xff8a8a));aw.position.set(0,4.1,-2.0);aw.rotation.x=0.3;scene.add(aw);
  const tb=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.06,16),lamb(0xffffff));tb.position.set(0,0.92,0);scene.add(tb);
  const lg=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.9,6),lamb(0x777));lg.position.set(0,0.45,0);scene.add(lg);
  for(const x of[-0.15,0.2]){const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.06,0.18,8),lamb(0xffffff));cup.position.set(x,1.04,0.1);scene.add(cup)}
  const E=mkE();E.position.set(-0.72,0,0);E.rotation.y=Math.PI/2;sitPose(E);scene.add(E);
  const I=mkI();I.position.set(0.72,0,0);I.rotation.y=-Math.PI/2;sitPose(I);scene.add(I);
  for(const p of[E,I]){const st=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,0.5),lamb(0x9a6a4a));st.position.set(p.position.x,0.48,0);scene.add(st)}
  const bang=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.06,0.05),lamb(0x2a2220));bang.position.set(0,0.42,0.22);E.userData.head.add(bang);
  const eb=makeBubble('Notice anything different?',{...EB,fs:62,size:0.0030});eb.position.set(0.6,2.2,0);E.add(eb);
  const ib=makeBubble('Um…',{...IB,fs:66,size:0.0042});ib.position.y=1.85;I.add(ib);
  const fires=[];for(let k=0;k<9;k++){const a=k/9*Math.PI*2;const f=new THREE.Mesh(new THREE.ConeGeometry(0.14,0.6,6),lamb(k%2?0xff5a2a:0xffb02a));scene.add(f);fires.push({f,a,ph:k*0.7})}
  const angry=makeBubble('WHAT?!!',{bg:'#ff5a5a',fg:'#ffffff',fs:76,size:0.0048});angry.position.set(0,2.25,0);E.add(angry);
  const sweat=[];for(let k=0;k<3;k++){const d=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,5),basic(0x6ab8ff));scene.add(d);sweat.push({d,ph:k/3})}
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('Answer: new bangs');ch.style.fontSize='50px';
  const Q=1.6,ANS=3.1,BOOM=3.5;let ibs='';
  return t=>{
    scaleBubble(eb,pop((t-0.25)/0.22)*(t<BOOM?1:0));
    const txt=t<ANS?'Um…':'…Did you wash your hair?';if(txt!==ibs){setBubble(ib,txt,{...IB,fs:66,size:txt==='Um…'?0.0042:0.0029});ib.position.x=txt==='Um…'?0:-1.1;ibs=txt}
    scaleBubble(ib,t<ANS?pop((t-Q)/0.2):pop((t-ANS)/0.2));
    const iu=I.userData;iu.head.rotation.z=t<ANS&&t>Q?Math.sin(t*3)*0.15:0;iu.arms[1].rotation.x=t<ANS&&t>Q?-2.3:-0.9;
    const boom=t>BOOM;const bk=pop((t-BOOM)/0.2);
    scaleBubble(angry,boom?bk*(1+0.05*Math.sin(t*25)):0);
    const hp=new THREE.Vector3();E.userData.head.getWorldPosition(hp);
    fires.forEach(q=>{q.f.visible=boom;const s=bk*(0.8+0.35*Math.sin(t*18+q.ph));q.f.scale.set(s,s,s);q.f.position.set(hp.x+Math.cos(q.a)*0.42,hp.y+0.38+Math.abs(Math.sin(q.a))*0.12,hp.z+Math.sin(q.a)*0.42)});
    const eu=E.userData;if(boom){eu.arms[0].rotation.x=-0.3;eu.arms[1].rotation.x=-0.3;eu.arms[0].rotation.z=-0.5;eu.arms[1].rotation.z=0.5;eu.hip.position.y=0.56+Math.abs(Math.sin(t*14))*0.04}else E.userData.head.rotation.z=Math.sin(t*2)*0.15;
    I.rotation.z=boom?-0.18*bk:0;
    sweat.forEach(q=>{q.d.visible=boom;const lt=(t*1.5+q.ph)%1;q.d.position.set(0.95+lt*0.15,1.55-lt*0.4,0.2)});
    bgEl.style.background=boom?'linear-gradient(#ff8a6a,#ffc29a 55%,#ffe2c8)':'linear-gradient(#ffe2c8,#fff1e2 55%,#fff8f0)';
    ch.textContent=boom?'Wrong · Life in danger':'Answer: new bangs';
    if(boom){ch.style.background='#ff5a5a';ch.style.color='#fff'}else{ch.style.background='';ch.style.color=''}
    chipPop(ch,t,0);if(boom){const k=pop((t-BOOM)/0.25);ch.style.transform=`translateX(-50%) scale(${0.8+0.2*k})`}
    const sh=boom&&t<BOOM+0.4?Math.sin(t*80)*0.05*(1-(t-BOOM)/0.4):0;
    cam.position.set(0.3+sh,2.2,7.6-t*0.12);cam.lookAt(sh,1.45,0);
    caption(4,t);renderer.render(scene,cam);
  };
};

// ---------- S5: 거실 — 눈물 vs 화이트보드 ----------
S[5]=()=>{
  bgEl.style.background='linear-gradient(#d8dcff,#eef0ff 60%,#f8f6ff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.7,dir:1.1,dpos:[3,8,10]});
  const r=rng(1001);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0xc8a27c));floor.rotation.x=-Math.PI/2;scene.add(floor);
  const back=new THREE.Mesh(new THREE.BoxGeometry(12,6,0.2),lamb(0xe3f0fb));back.position.set(0,3,-2);scene.add(back);
  const frame=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.9),basic(0xffd9e6));frame.position.set(-1.2,3.0,-1.88);scene.add(frame);
  const hrt=textSprite('♥',90,'#ff8fb3',0.005);hrt.position.set(-1.2,3.0,-1.8);scene.add(hrt);
  const rug=new THREE.Mesh(new THREE.CircleGeometry(2,24),lamb(0xbfd8c8));rug.rotation.x=-Math.PI/2;rug.position.set(0,0.01,0);scene.add(rug);
  const sofa=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.45,0.7),lamb(0x8c9ad8));sofa.position.set(-0.9,0.32,-0.9);scene.add(sofa);
  const sb=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.55,0.18),lamb(0x7a88c8));sb.position.set(-0.9,0.75,-1.2);scene.add(sb);
  const tis=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.15,0.2),lamb(0xffffff));tis.position.set(-1.6,0.62,-0.8);scene.add(tis);
  const wb=canvasTex(512,360,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.strokeStyle='#bbb';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);
    x.fillStyle='#2b4a9a';x.font=`900 58px ${FONT}`;x.fillText('Solutions',30,80);x.fillStyle='#333';x.font=`700 40px ${FONT}`;
    ['1. Root cause','2. Prevention','3. Won\'t be late again'].forEach((s,i)=>x.fillText(s,40,150+i*62))});
  const E=mkE();E.position.set(-0.9,0.05,-0.75);E.rotation.y=0.35;sitPose(E);scene.add(E);
  const I=mkI();I.position.set(0.85,0,-0.1);I.rotation.y=-0.45;scene.add(I);
  const board=new THREE.Mesh(new THREE.PlaneGeometry(1.15,0.8),new THREE.MeshBasicMaterial({map:wb}));board.position.set(0.05,-0.66,0.22);I.userData.arms[1].add(board);board.rotation.x=1.45;
  const tears=[];for(let k=0;k<6;k++){const d=new THREE.Mesh(new THREE.SphereGeometry(0.05,6,5),basic(0x6ab8ff));scene.add(d);tears.push({d,ph:k/6,s:k%2?1:-1})}
  const eb=makeBubble('Do you get me?!',{...EB,fs:64,size:0.0042});eb.position.set(-0.1,1.7,0);E.add(eb);
  const ib=makeBubble('So the solution is…',{...IB,fs:62,size:0.0033});ib.position.set(0,2.15,0);I.add(ib);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('Empathy 0% · Solutions 100%');ch.style.fontSize='54px';
  const SW=2.5;
  return t=>{
    scaleBubble(eb,pop((t-0.2)/0.22));
    if(t>=SW&&!eb.userData.sw){setBubble(eb,'I need empathy!!',{...EB,fs:64,size:0.0042});eb.userData.sw=1}
    if(t>=SW)scaleBubble(eb,pop((t-SW)/0.2)*(1+0.05*Math.sin(t*20)));
    scaleBubble(ib,pop((t-1.1)/0.22));
    const u=I.userData;u.arms[1].rotation.x=-1.2;u.arms[0].rotation.x=-0.4+Math.sin(t*4)*0.2;
    const eu=E.userData;eu.arms[0].rotation.x=-2.3;eu.arms[1].rotation.x=-2.3;eu.arms[0].rotation.z=0.35;eu.arms[1].rotation.z=-0.35;eu.hip.position.y=0.56+Math.abs(Math.sin(t*9))*0.03;
    tears.forEach(tr=>{const lt=(t*1.6+tr.ph)%1;const hp=E.position;tr.d.position.set(hp.x+tr.s*(0.12+lt*0.4)+0.08,hp.y+1.55+lt*0.3-lt*lt*1.3,hp.z+0.35)});
    cam.position.set(0.4,2.5,8.6-t*0.15);cam.lookAt(0,1.8,-0.4);
    chipPop(ch,t,1.6);
    caption(5,t);renderer.render(scene,cam);
  };
};

// ---------- S6: 오락실 인형 뽑기 — "그런 걸 왜 해" → 몰래 뽑아다 줌 (츤데레) ----------
function bear(col){const g=new THREE.Group();const m=lamb(col);
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,8),m);b.scale.y=1.1;g.add(b);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),m);h.position.y=0.18;g.add(h);
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.04,8,6),m);e.position.set(s*0.075,0.26,0);g.add(e);
    const ey=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.025,0.01),basic(0x1a1a1a));ey.position.set(s*0.035,0.2,0.095);g.add(ey)}
  return g}
S[6]=()=>{
  bgEl.style.background='linear-gradient(#2a1f4a,#4a2f6a 60%,#6a3a7a)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xffd0f0,ground:0x402050,hemi:1.4,dir:0.9,dpos:[3,8,8]});
  const r=rng(1101);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0x3a2a55));floor.rotation.x=-Math.PI/2;scene.add(floor);
  for(let i=-10;i<=10;i++)for(let k=-6;k<=4;k++){if((i+k)%2)continue;const tl=new THREE.Mesh(new THREE.PlaneGeometry(0.6,0.6),basic(0x4a3868));tl.rotation.x=-Math.PI/2;tl.position.set(i*0.6,0.005,k*0.6);scene.add(tl)}
  const back=new THREE.Mesh(new THREE.BoxGeometry(14,6,0.2),lamb(0x3a2a5a));back.position.set(0,3,-2.2);scene.add(back);
  const neon=labelSprite('ARCADE',{bg:'#ff6fb1',fg:'#fff',fs:52,size:0.006});neon.position.set(-1.5,3.9,-2.0);scene.add(neon);
  const ng=glowSprite('rgba(255,110,180,1)',3);ng.position.set(-2.4,3.9,-2.1);scene.add(ng);
  for(const x of[-3.2,2.9]){const am=new THREE.Mesh(new THREE.BoxGeometry(1,2.2,0.9),lamb(0x5a7ad0));am.position.set(x,1.1,-1.4);scene.add(am);
    const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.75,0.6),basic(0x9df2c8));sc.position.set(x,1.6,-0.94);scene.add(sc)}
  // 인형 뽑기 기계
  const MX=-0.5;
  const base=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.95,1.1),lamb(0xff8fc8));base.position.set(MX,0.48,-0.4);scene.add(base);
  const slot=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.3,0.05),lamb(0x2a2a3a));slot.position.set(MX+0.35,0.35,0.16);scene.add(slot);
  const glass=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.35,1.1),new THREE.MeshLambertMaterial({color:0xdff4ff,transparent:true,opacity:0.18}));glass.position.set(MX,1.63,-0.4);scene.add(glass);
  for(const sx of[-1,1])for(const sz of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.06,1.35,0.06),lamb(0xffd84d));p.position.set(MX+sx*0.67,1.63,-0.4+sz*0.52);scene.add(p)}
  const top=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.4,1.2),lamb(0xff6fb1));top.position.set(MX,2.5,-0.4);scene.add(top);
  const tl=labelSprite('CLAW',{bg:'#ffd84d',fg:'#5a2a00',fs:56,size:0.0042});tl.position.set(MX,2.5,0.25);tl.renderOrder=-1;scene.add(tl);
  const BC=[0xc8915a,0xffb6d9,0xfff0c8,0x9cc9ff,0xc9a8ff,0xa8e6b8,0xffd08a];
  for(let i=0;i<9;i++){const b=bear(BC[i%BC.length]);b.position.set(MX-0.45+(i%3)*0.42+(r()-0.5)*0.1,1.05+Math.floor(i/3)*0.08,-0.65+Math.floor(i/3)*0.25);b.rotation.y=(r()-0.5)*0.8;scene.add(b)}
  const target=bear(0xc8915a);target.scale.setScalar(1.15);scene.add(target);const TP=new THREE.Vector3(MX+0.05,1.22,-0.25);target.position.copy(TP);
  const claw=new THREE.Group();const rod=new THREE.Mesh(new THREE.BoxGeometry(0.03,1,0.03),lamb(0xcccccc));rod.position.y=0.5;claw.add(rod);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.08,8),lamb(0xd8d8e0));claw.add(hub);
  const prongs=[];for(let k=0;k<3;k++){const pg=new THREE.Group();pg.rotation.y=k*2.094;const pm=new THREE.Mesh(new THREE.BoxGeometry(0.025,0.22,0.025),lamb(0xd8d8e0));pm.position.set(0,-0.1,0.06);pg.add(pm);claw.add(pg);prongs.push(pm)}
  scene.add(claw);
  // 사람
  const E=mkE();scene.add(E);const I=mkI();scene.add(I);
  const eb=makeBubble('Failed again…',{...EB,fs:62,size:0.004});eb.position.y=2.2;E.add(eb);
  const ib=makeBubble('Why even bother?',{...IB,fs:62,size:0.0032});ib.position.y=2.2;I.add(ib);
  const hs=sprinkleHearts(scene,7,r,{x:1.0,w:1.2,z:0.6,size:0.0035});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('');ch.style.fontSize='48px';
  const OUT=1.7,BACK=3.9;let ibs='',ebs='';
  function setI(txt){if(ibs!==txt){setBubble(ib,txt,{...IB,fs:62,size:txt.length>10?0.0032:0.004});ibs=txt}}
  function setE(txt){if(ebs!==txt){setBubble(eb,txt,{...EB,fs:62,size:0.004});ebs=txt}}
  function clawAt(t0,t,grab){const k=t-t0;if(k<0||k>1.0)return null;const d=k<0.4?ease(k/0.4):k<0.6?1:1-ease((k-0.6)/0.4);return {d,closed:k>0.45,grab:grab&&k>0.5}}
  return t=>{
    // claw
    let st=null;
    if(t<OUT)st=clawAt(0.15,t,false);else if(t<BACK){st=clawAt(1.85,t,false)||clawAt(2.8,t,true)}
    const d=st?st.d:0;claw.position.set(MX+0.05,2.25-d*0.85,-0.25);
    prongs.forEach((p,k)=>{p.parent.rotation.x=0;p.rotation.x=st&&st.closed?-0.35:0.35});
    const got=t>3.3;
    if(got&&t<BACK+0.15){target.position.set(MX+0.05,claw.position.y-0.32,-0.25)}
    if(t>=BACK+0.15){target.position.set(0,0,0);if(target.parent!==I.userData.arms[1]){I.userData.arms[1].add(target);target.position.set(0,-0.72,0.18)}}
    // ENFP
    const eu=E.userData;standPose(E);
    if(t<OUT){E.visible=true;E.position.set(0.6,0,0.35);E.rotation.y=-Math.PI/2-0.35;eu.arms[1].rotation.x=-1.3;
      if(t>1.05){setE('Failed again…');scaleBubble(eb,pop((t-1.05)/0.2));eu.head.rotation.x=0.3}else scaleBubble(eb,0)}
    else if(t<BACK){E.visible=false}
    else{E.visible=true;const w=ease((t-BACK)/0.35);E.position.set(2.9-1.1*w,0,0.6);E.rotation.y=-Math.PI/2+0.4;walkPose(E,t*10,0.5*(1-w));
      if(t>BACK+0.2){setE('No way!!');eb.position.y=2.7;scaleBubble(eb,pop((t-BACK-0.35)/0.2));armUp(E,0,1);armUp(E,1,1);E.position.y=Math.abs(Math.sin((t-BACK)*8))*0.2}else scaleBubble(eb,0)}
    // ISTP
    const iu=I.userData;standPose(I);
    if(t<OUT){I.position.set(1.7,0,0.75);I.rotation.y=-Math.PI/2-0.5;iu.arms[0].rotation.x=-1.25;iu.arms[1].rotation.x=-1.25;iu.arms[0].rotation.z=0.75;iu.arms[1].rotation.z=-0.75;
      setI('Why even bother?');scaleBubble(ib,pop((t-0.35)/0.2))}
    else if(t<BACK){I.position.set(0.6,0,0.35);I.rotation.y=-Math.PI/2-0.35;iu.arms[1].rotation.x=-1.3+Math.sin(t*20)*0.08;iu.head.rotation.x=0.15;
      setI(got?'…!':'…');scaleBubble(ib,pop((t-OUT-0.15)/0.2))}
    else{I.position.set(0.6,0,0.35);I.rotation.y=-0.2;iu.arms[1].rotation.x=-1.5;iu.head.rotation.y=-0.5;
      if(t>BACK+0.2){setI('Whatever.');scaleBubble(ib,pop((t-BACK-0.35)/0.2))}else scaleBubble(ib,0)}
    updHearts(hs,t,BACK+0.4,2.0,1.6);
    const money=t<OUT?0:Math.min(23000,Math.round(1000+22000*clamp01((t-OUT)/(BACK-OUT-0.3)))/1000|0)*1000;
    ch.textContent=t<OUT?'Claw machine · ENFP fail #7':t<BACK?`ENFP in the restroom · ISTP spent $${money/1000}`:'ISTP spent $23 · "Whatever."';
    chipPop(ch,t,0);if(Math.abs(t-OUT)<0.3||Math.abs(t-BACK)<0.3){const k=pop((Math.min(Math.abs(t-OUT),Math.abs(t-BACK)))/0.3);ch.style.transform=`translateX(-50%) scale(${0.85+0.15*k})`}
    cam.position.set(0.9,2.5,9.6-t*0.12);cam.lookAt(0.5,1.3,0);
    caption(6,t);renderer.render(scene,cam);
  };
};

// ---------- S7: 같은 거실 — "굳이?" → 시무룩 → 현관에 이미 신발 신고 서 있음 (3번 복선 회수) ----------
function rainCloud(){const c=document.createElement('canvas');c.width=300;c.height=170;const x=c.getContext('2d');
  x.fillStyle='#7d8199';for(const[a,b,r]of[[80,95,55],[150,70,65],[220,95,55],[150,110,50]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));s.scale.set(0.9,0.51,1);s.userData.base=[0.9,0.51];return s}
S[7]=()=>{
  bgEl.style.background='linear-gradient(#ffd9a8,#ffeccf 55%,#fff6e6)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.7,dir:1.2,dpos:[4,9,9]});
  const r=rng(1201);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0xd8b48a));floor.rotation.x=-Math.PI/2;scene.add(floor);
  for(let i=-12;i<=12;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(0.03,30),basic(0xc9a37a));l.rotation.x=-Math.PI/2;l.position.set(i*0.6,0.005,0);scene.add(l)}
  const back=new THREE.Mesh(new THREE.BoxGeometry(14,5,0.2),lamb(0xfbe9d6));back.position.set(0,2.5,-1.4);scene.add(back);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.2),basic(0xcfe8ff));win.position.set(-1.6,2.6,-1.28);scene.add(win);
  const tv=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.7,0.08),lamb(0x22222a));tv.position.set(0.4,2.4,-1.25);scene.add(tv);
  const door=new THREE.Mesh(new THREE.PlaneGeometry(1.1,2.2),basic(0xfff6c8));door.position.set(2.2,1.1,-1.28);scene.add(door);
  const dg=glowSprite('rgba(255,245,200,1)',3.2);dg.position.set(2.2,1.2,-1.0);scene.add(dg);
  const dl=labelSprite('DOOR',{bg:'#ffd84d',fg:'#3a2a00',fs:56,size:0.0042});dl.position.set(2.2,3.3,-1.1);scene.add(dl);
  // 현관: 문틀 + 열린 현관문 + 타일 바닥 + 신발장 + 신발
  const fr=lamb(0x5a3a26);
  for(const x of[1.6,2.8]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.14,2.45,0.22),fr);p.position.set(x,1.22,-1.22);scene.add(p)}
  const lint=new THREE.Mesh(new THREE.BoxGeometry(1.34,0.16,0.22),fr);lint.position.set(2.2,2.5,-1.22);scene.add(lint);
  const hinge=new THREE.Group();hinge.position.set(2.73,0,-1.2);scene.add(hinge);
  const leaf=new THREE.Mesh(new THREE.BoxGeometry(1.05,2.3,0.07),lamb(0x9a6440));leaf.position.set(-0.53,1.16,0);hinge.add(leaf);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),lamb(0xffd84d));knob.position.set(-0.95,1.1,0.06);hinge.add(knob);
  hinge.rotation.y=-1.15;
  const tile=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.1,1.3),lamb(0x9aa0aa));tile.position.set(2.25,0.05,-0.7);scene.add(tile);
  for(let k=0;k<4;k++){const g=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.002,1.3),basic(0x80868f));g.position.set(1.4+k*0.57,0.101,-0.7);scene.add(g)}
  const rack=new THREE.Mesh(new THREE.BoxGeometry(0.55,1.3,0.45),lamb(0xf3eee6));rack.position.set(3.45,0.65,-1.05);scene.add(rack);
  for(let k=0;k<3;k++){const sh=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.02,0.4),lamb(0xd8d0c4));sh.position.set(3.45,0.35+k*0.35,-0.82);scene.add(sh)}
  for(const [x,z,c] of [[1.75,-0.3,0xff8fc8],[1.9,-0.35,0xff8fc8],[3.0,-0.45,0x33384a],[3.15,-0.4,0x33384a]]){const sh=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.1,0.3),lamb(c));sh.position.set(x,0.15,z);scene.add(sh)}
  const SX=-1.0;
  const sofa=new THREE.Group();
  const seat=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.45,0.8),lamb(0x8c9ad8));seat.position.y=0.32;sofa.add(seat);
  const sb=new THREE.Mesh(new THREE.BoxGeometry(2.1,0.6,0.2),lamb(0x7a88c8));sb.position.set(0,0.8,-0.32);sofa.add(sb);
  for(const sx of[-1,1]){const arm=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.55,0.8),lamb(0x7a88c8));arm.position.set(sx*1.05,0.55,0);sofa.add(arm)}
  sofa.position.set(SX,0,0.2);scene.add(sofa);
  const I=mkI();scene.add(I);
  const cush=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.4,0.18),lamb(0xffd84d));cush.position.set(0,0.32,0.22);I.userData.hip.add(cush);
  const coat=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.7,0.38),lamb(0x8a6a4a));coat.position.y=0.3;I.userData.hip.add(coat);
  const bag=new THREE.Group();const bb=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.26,0.12),lamb(0xff8fc8));bag.add(bb);const bs=new THREE.Mesh(new THREE.TorusGeometry(0.11,0.015,6,12,Math.PI),lamb(0xd86aa0));bs.position.y=0.13;bag.add(bs);
  holdObj(I,1,bag,-0.75,0.12);
  const shoes=[];I.userData.legs.forEach(l=>{const sh=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.12,0.36),lamb(0xffffff));sh.position.set(0,-0.77,0.05);l.add(sh);shoes.push(sh)});
  const E=mkE();scene.add(E);
  const eb=makeBubble('Cherry blossoms?',{...EB,fs:64,size:0.0045});eb.position.y=2.35;E.add(eb);
  const ib=makeBubble('Do we have to?',{...IB,fs:66,size:0.0036});ib.material.depthTest=false;ib.renderOrder=5;scene.add(ib);
  const cl=rainCloud();scene.add(cl);
  const drops=[];for(let k=0;k<8;k++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.025,0.12,0.025),basic(0x6ab8ff));scene.add(d);drops.push({d,ph:k/8,x:(k%4-1.5)*0.16})}
  const petals=[];for(let k=0;k<70;k++){const p=new THREE.Mesh(new THREE.PlaneGeometry(0.09,0.06),new THREE.MeshBasicMaterial({color:pick(r,[0xffc2d9,0xffd6e6,0xffaacb,0xffffff]),side:THREE.DoubleSide}));scene.add(p);petals.push({p,x:(r()-0.5)*5+1.6,v:0.5+r()*0.6,ph:r()*6,y0:3+r()*2.5})}
  const hs=sprinkleHearts(scene,4,r,{x:1.65,w:0.9,z:0.1,size:0.003});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('');ch.style.fontSize='48px';
  const SAD=1.7,UP=2.7,DASH=3.0,GONE=3.5,CUT=4.75,JOY=5.35;let ebs='',ibs='';
  const zoom=textSprite('WHOOSH',90,'#ffffff',0.005);scene.add(zoom);
  const lines=[];for(let k=0;k<4;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.03,0.03),basic(0xffffff));scene.add(l);lines.push(l)}
  function setE(x){if(ebs!==x){setBubble(eb,x,{...EB,fs:64,size:x.length>12?0.0038:0.0045});ebs=x}}
  function setI(x){if(ibs!==x){setBubble(ib,x,{...IB,fs:66,size:x.length>8?0.0036:0.0045});ibs=x}}
  return t=>{
    const iu=I.userData,eu=E.userData;
    zoom.visible=false;lines.forEach(l=>l.visible=false);
    if(t<CUT){
      coat.visible=false;bag.visible=false;shoes.forEach(s=>s.visible=false);
      if(t<UP){I.visible=true;I.rotation.set(0,0,Math.PI/2);I.position.set(SX+1.0,0.58,0.25);iu.arms[0].rotation.x=-1.3;iu.arms[1].rotation.x=-1.3;iu.legs.forEach(l=>{l.rotation.set(0,0,0)});cush.visible=true;
        if(t<SAD+0.4){setI('Do we have to?');scaleBubble(ib,pop((t-0.85)/0.2))}else{setI('…!');scaleBubble(ib,pop((t-SAD-0.4)/0.2))}
        ib.position.set(SX+0.35,1.45,0.4)}
      else if(t<DASH){I.visible=true;cush.visible=false;I.rotation.set(0,Math.PI/2,0);I.position.set(SX+0.6,0,0.5);standPose(I);const k=ease((t-UP)/0.25);I.position.y=0.2*(1-k);scaleBubble(ib,0)}
      else if(t<GONE){I.visible=true;cush.visible=false;const k=(t-DASH)/(GONE-DASH);I.rotation.set(0,Math.PI/2,0);I.position.set(SX+0.6+k*5.2,0,1.3);walkPose(I,t*22,0.9);scaleBubble(ib,0);
        zoom.visible=true;zoom.position.set(I.position.x-0.6,2.1,1.3);lines.forEach((l,n)=>{l.visible=true;l.position.set(I.position.x-0.8-n*0.15,0.6+n*0.35,1.3)})}
      else{I.visible=false;scaleBubble(ib,0)}
      standPose(E);
      if(t<SAD){E.position.set(SX+1.9,0,0.45);E.rotation.y=-Math.PI/2+0.3;setE('Cherry blossoms?');scaleBubble(eb,pop((t-0.15)/0.22));armUp(E,0,pop((t-0.15)/0.2)*0.6)}
      else{const w=ease((t-SAD)/(CUT-SAD));E.position.set(SX+1.9+w*1.3,0,0.45-w*0.5);E.rotation.y=Math.PI/2+0.4;walkPose(E,t*5,0.25);eu.head.rotation.x=0.4;
        setE('…Okay.');scaleBubble(eb,pop((t-SAD-0.1)/0.2))}
    }else{
      I.visible=true;I.rotation.set(0,-Math.PI/2-0.55,0);I.position.set(2.25,0.1,-0.75);standPose(I);iu.arms[1].rotation.x=-0.35;
      coat.visible=true;bag.visible=true;shoes.forEach(s=>s.visible=true);cush.visible=false;
      setI('Let\'s go.');ib.position.set(2.75,2.1,-0.3);scaleBubble(ib,pop((t-CUT-0.15)/0.18));
      standPose(E);E.position.set(1.05,0,-0.05);E.rotation.y=Math.PI/2+0.25;
      if(t<JOY){eu.head.rotation.x=0.35;setE('…?!');scaleBubble(eb,pop((t-CUT-0.05)/0.15))}
      else{eu.head.rotation.x=0;armUp(E,0,1);armUp(E,1,1);E.position.y=Math.abs(Math.sin((t-JOY)*7))*0.25;setE('Yay!! Let\'s go!!');scaleBubble(eb,pop((t-JOY)/0.2))}
    }
    // 먹구름
    const hp=new THREE.Vector3();eu.head.getWorldPosition(hp);
    const ck=t<SAD?0:t<JOY?pop((t-SAD-0.15)/0.25):Math.max(0,1-(t-JOY)/0.2);scaleBubble(cl,ck);cl.position.set(hp.x,hp.y+0.75,hp.z);
    drops.forEach(q=>{const lt=(t*1.8+q.ph)%1;q.d.visible=ck>0.3;q.d.position.set(hp.x+q.x,hp.y+0.55-lt*0.6,hp.z)});
    petals.forEach(q=>{const lt=t-JOY;q.p.visible=lt>0;q.p.position.set(q.x+Math.sin(lt*2+q.ph)*0.3,q.y0-lt*q.v,0.6);q.p.rotation.set(lt*3+q.ph,lt*2,lt)});
    updHearts(hs,t,JOY+0.1,1.2,1.0);
    dl.visible=true;ch.textContent=t<UP?'Sat 11 AM · Cherry blossom season':t<CUT?'ENFP sad · ISTP dispatched':'Dragged: 0 ft · Left on his own';chipPop(ch,t,0);
    if(t>=CUT){const k=pop((t-CUT)/0.3);ch.style.transform=`translateX(-50%) scale(${0.8+0.2*k})`}
    if(t<CUT){cam.position.set(0.5,2.6,10.2-t*0.12);cam.lookAt(0.5,0.85,0)}
    else{cam.position.set(0.9,2.4,8.0-(t-CUT)*0.15);cam.lookAt(1.9,1.25,-0.5)}
    caption(7,t);renderer.render(scene,cam);
  };
};
// ---------- S8: 노을 놀이터 — 시소가 딱 수평 ----------
S[8]=()=>{
  bgEl.style.background='linear-gradient(#ff9a8a,#ffc59a 45%,#ffe6b8)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffd2a8,14,40);addLights(scene,{sky:0xffe0c0,ground:0xa07060,hemi:1.5,dir:1.1,sun:0xffc890,dpos:[-6,6,6]});
  const r=rng(1301);
  const sun=new THREE.Mesh(new THREE.CircleGeometry(2.2,28),basic(0xfff0b0));sun.position.set(1.5,6,-30);scene.add(sun);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(80,80),lamb(0xe8c89a));g.rotation.x=-Math.PI/2;scene.add(g);
  for(let i=0;i<8;i++)tree(scene,-8+i*2.4+(r()-0.5),-6-r()*3,1.1,i%2?0x8aa860:0x9ab868);
  const base=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.6,4),lamb(0xd84a3a));base.position.set(0,0.3,0);base.rotation.y=Math.PI/4;scene.add(base);
  const pl=new THREE.Group();pl.position.set(0,0.6,0);scene.add(pl);
  const plank=new THREE.Mesh(new THREE.BoxGeometry(3.8,0.1,0.38),lamb(0x4fa3d8));pl.add(plank);
  for(const s of[-1,1]){const hd=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.4,0.36),lamb(0xffd84d));hd.position.set(s*1.2,0.25,0);pl.add(hd)}
  const E=mkE();E.position.set(-1.55,-0.5,0);E.rotation.y=Math.PI/2;sitPose(E);pl.add(E);
  const I=mkI();I.position.set(1.55,-0.5,0);I.rotation.y=-Math.PI/2;sitPose(I);pl.add(I);
  const eb=makeBubble('Wheee!!',{...EB,fs:64,size:0.0042});eb.position.y=1.85;E.add(eb);
  const ib=makeBubble('hehe',{...IB,fs:64,size:0.0042});ib.position.y=1.75;I.add(ib);
  const hs=sprinkleHearts(scene,8,r,{w:3.2,z:0.2,size:0.0035});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('');ch.style.fontSize='54px';
  const LV=3.5;
  return t=>{
    const amp=0.32*(1-ease((t-LV+0.6)/0.8));pl.rotation.z=Math.sin(t*3.2)*amp;
    E.userData.arms[0].rotation.z=-0.5-Math.abs(Math.sin(t*6))*0.6;
    scaleBubble(eb,pop((t-0.3)/0.22));scaleBubble(ib,pop((t-1.4)/0.22));
    updHearts(hs,t,LV,1.9,2.2);
    const bal=Math.round(50+50*ease((t-0.5)/(LV-0.3)));ch.textContent=`Balance ${bal}%`;chipPop(ch,t,0);
    cam.position.set(0.3,2.2,10.5-t*0.2);cam.lookAt(0,2.0,0);
    caption(8,t);renderer.render(scene,cam);
  };
};

// ---------- S9: 질문 장면 ----------
S[9]=()=>{
  bgEl.style.background='linear-gradient(#121735,#28306a 60%,#3e3f7a)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a3068,14,40);addLights(scene,{sky:0x9aa8ff,ground:0x202040,hemi:1.1,dir:0.6,sun:0xd0d8ff});
  const r=rng(1401);
  stars(scene,200,r,{y0:6,h:22,z:-22,w:50});
  const moon=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),basic(0xfff0c0));moon.position.set(3.4,9.5,-20);scene.add(moon);
  const mg=glowSprite('rgba(255,240,190,1)',6);mg.position.copy(moon.position);scene.add(mg);
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(80,80),lamb(0x3a3f5e));gr.rotation.x=-Math.PI/2;scene.add(gr);
  for(let i=0;i<9;i++){const h=makeHouse(r,{h:1.8+r()*1.4});h.position.set(-9+i*2.4+(r()-0.5)*0.4,0,-7-(i%2)*2.4);h.rotation.y=(r()-0.5)*0.3;scene.add(h)}
  for(const x of[-3,3]){const lp=new THREE.Mesh(new THREE.BoxGeometry(0.08,2.6,0.08),lamb(0x333344));lp.position.set(x,1.3,-3);scene.add(lp);const lg=glowSprite('rgba(255,220,150,1)',1.6);lg.position.set(x,2.7,-3);scene.add(lg)}
  const A=mkE();A.position.set(-0.6,0,0);A.rotation.y=0.15;scene.add(A);
  const B=mkI();B.position.set(0.6,0,0);B.rotation.y=-0.15;scene.add(B);
  const hb=makeBubble('♥',{bg:'#ffe0ef',fg:'#e2557a',fs:80,size:0.0045});hb.position.set(0.6,2.3,0);A.add(hb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:96px">Do you know an<br><span style="color:${C_I}">ISTP</span>×<span style="color:${C_E}">ENFP</span> couple<br>like this?</div><div class="end2 out" style="top:1040px">Tag an ISTP × ENFP couple!</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');
  return t=>{
    armUp(A,0,1);A.userData.arms[0].rotation.z=-2.6+Math.sin(t*9)*0.35;A.userData.arms[1].rotation.z=0.5;A.userData.hip.position.y=0.8+Math.abs(Math.sin(t*6))*0.08;
    B.userData.arms[0].rotation.z=-0.5;B.userData.arms[1].rotation.z=1.2+Math.sin(t*4)*0.15;
    scaleBubble(hb,pop((t-0.4)/0.25));
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-0.9)/0.3)})`;e2.style.opacity=clamp01((t-0.9)/0.1);
    cam.position.set(0,1.6,6.4-t*0.15);cam.lookAt(0,2.4,0);
    renderer.render(scene,cam);
  };
};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
