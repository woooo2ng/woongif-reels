// ---------- S0 타이틀: 정부 긴급 브리핑 → 현관에서 얼어붙은 ESTP들 ----------
function canyon(scene,r){
  const g=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0xf4f7fb));g.rotation.x=-Math.PI/2;scene.add(g);
  const A=aptBlock({cols:5,rows:7,num:'101',wall:0xeee6da});A.position.set(-7.5,0,0);A.rotation.y=Math.PI/2;scene.add(A);
  const B=aptBlock({cols:5,rows:7,num:'102',wall:0xe4e8ee});B.position.set(7.5,0,0);B.rotation.y=-Math.PI/2;scene.add(B);
  for(const [x,z] of [[-2.2,9],[2.4,-4],[-2.5,-14],[2.3,16]]){tree(scene,x,z,1.2,0xe8f2f6)}
  // 다른 발코니 사람들(함성 때 등장)
  const crowdP=[];
  for(const [blk,ex] of [[A,[[0,3]]],[B,[[4,3]]]])for(let c=0;c<5;c++)for(let r_=0;r_<7;r_++){if(ex.some(([a,b])=>a===c&&b===r_))continue;if(r()<0.18)continue;
    const p=person(r);const s=blk.userData.spot(c,r_);p.position.copy(s);p.position.z=-0.7;p.rotation.y=(r()-0.5)*0.6;blk.add(p);p.visible=false;
    crowdP.push({p,s,del:r()*0.8,ph:r()*6})}
  return {A,B,crowdP}}
function crowdUpd(cp,t,T0){cp.forEach(q=>{const k=clamp01((t-T0-q.del)/0.35);q.p.visible=k>0;q.p.position.z=-0.7+(q.s.z+0.7)*ease(k);
  const y=k>=1?(0.75+0.25*Math.sin(t*7+q.ph)):k;yell(q.p,y);if(k>=1)q.p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*6+q.ph))*0.12})}

S[0]=()=>{
  // 브리핑룸
  const sB=new THREE.Scene();addLights(sB,{hemi:1.5,dir:1.2,dpos:[3,8,10]});sB.background=new THREE.Color(0x1d2c55);
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshBasicMaterial({map:canvasTex(1400,800,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1f3c78');gr.addColorStop(1,'#2d5aa8');x.fillStyle=gr;x.fillRect(0,0,w,h);
    x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=40;for(let i=-4;i<12;i++){x.beginPath();x.moveTo(i*160,h);x.lineTo(i*160+400,0);x.stroke()}
    x.fillStyle='rgba(255,255,255,.9)';x.font='900 56px "Inter","Noto Sans CJK KR"';x.textAlign='center';for(const px of [260,1140])x.fillText('COLD ALERT',px,560)})}));
  bd.position.set(0,3,-2.2);sB.add(bd);
  const fl0=new THREE.Mesh(new THREE.PlaneGeometry(14,8),lamb(0x2a3556));fl0.rotation.x=-Math.PI/2;sB.add(fl0);
  const pod=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.15,0.7),[lamb(0x8a6a44),lamb(0x8a6a44),lamb(0x9a7a52),lamb(0x8a6a44),new THREE.MeshLambertMaterial({map:canvasTex(600,460,(x,w,h)=>{x.fillStyle='#9a7a52';x.fillRect(0,0,w,h);x.fillStyle='#f4e7c8';x.beginPath();x.arc(w/2,h*0.42,110,0,7);x.fill();x.fillStyle='#2d5aa8';x.font='900 70px "Inter","Noto Sans CJK KR"';x.textAlign='center';x.textBaseline='middle';x.fillText('GOV',w/2,h*0.42)})}),lamb(0x8a6a44)]);
  pod.position.set(0,0.575,0.45);sB.add(pod);
  for(const [x,a] of [[-0.22,0.35],[0,0],[0.22,-0.35]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.6,6),lamb(0x222228));m.position.set(x,1.38,0.55);m.rotation.set(-0.6,0,a);sB.add(m);
    const hd=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,8),lamb(0x333338));hd.position.set(x*0.6,1.62,0.38);sB.add(hd)}
  const Mn=minister();Mn.position.set(0,0,-0.15);sB.add(Mn);Mn.userData.arms.forEach((a,i)=>a.rotation.set(-0.55,0,i?-0.12:0.12));
  const flashes=[0.9,2.0,3.2].map((t0,i)=>{const s=glowSprite('rgba(255,255,255,1)',1.6);s.position.set([-1.6,1.7,-1.2][i],[0.7,0.9,0.5][i],2.4);sB.add(s);return {s,t0}});
  const cB=new THREE.PerspectiveCamera(40,W/H,0.1,100);
  // 현관
  const sG=new THREE.Scene();addLights(sG,{hemi:1.6,dir:1.4,dpos:[-4,10,8]});
  const rg=room(sG,{});windowOn(sG,2.6,2.3,-3.45,2.4,1.6,false);tvProp(sG,-2.0,2.0,-3.42,newsTex(),2.4);
  sofa(sG,-2.0,-2.4,0x8a9ab8);
  const shoe=[];const r=rng(331);
  const P1=person(r,{shirt:0xff8a5c});P1.position.set(-1.25,0,0.9);sG.add(P1);
  const P2=person(r,{shirt:0x6c8ebf});P2.position.set(0.1,0,0.6);sG.add(P2);
  const P3=person(r,{shirt:0x8cc9a0});P3.position.set(1.35,0,0.9);P3.rotation.y=-0.25;sG.add(P3);
  const bag=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.3,0.3),lamb(0x2b3a6b));bag.position.set(-0.42,0.45,0);P2.userData.hip.add(bag);
  const sk=new THREE.Group();const deck=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.04,0.8),lamb(0xff7a3d));sk.add(deck);for(const z of[-0.28,0.28])for(const x of[-0.09,0.09]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.04,10),lamb(0xffffff));wh.rotation.z=Math.PI/2;wh.position.set(x,-0.05,z);sk.add(wh)}
  sk.rotation.x=0.4;sk.position.set(0.3,-0.3,0.05);P3.userData.arms[1].add(sk);P3.userData.arms[1].rotation.z=-0.15;
  const eb=[P1,P2,P3].map(p=>ebub(p,0.0022));const ex=[P1,P2,P3].map(p=>bub(p,'!',{bg:'#ffffff',fg:'#e2335a',fs:90,size:0.0026,y:2.6}));
  const cG=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const tl=title();const live=document.createElement('div');live.className='live';live.innerHTML='<i></i>LIVE';ui.appendChild(live);
  ui.insertAdjacentHTML('beforeend','<div class="ticker"><div class="k">NEWS</div><div class="v">Record cold · 7-day lockdown</div></div>');const tk=ui.querySelector('.ticker');
  const fl=document.createElement('div');fl.className='fl';fl.style.background='#cfeaff';ui.appendChild(fl);
  const ck=chip('LOCKDOWN · 0 MIN');ck.style.opacity=0;
  const FR=MK('frz');
  return t=>{
    if(t<FR){
      bgEl.style.background='#1d2c55';
      talk(Mn,0,['m1'],t);const tk_=ln(0,'m1');Mn.userData.head.rotation.y=Math.sin(t*0.9)*0.12;
      flashes.forEach(f=>{const k=clamp01((t-f.t0)/0.25);f.s.material.opacity=t>f.t0?(1-k):0;f.s.visible=t>f.t0&&k<1});
      const pk=ease(t/FR);cB.position.set(0,1.95,4.6-pk*0.7);cB.lookAt(0,1.82,0);
      tl(t,false);tk.style.opacity=clamp01((t-0.3)/0.2);tk.style.transform=`translateY(${(1-ease((t-0.3)/0.3))*30}px)`;live.style.opacity=1;
      renderer.render(sB,cB);
    }else{
      const lt=t-FR;bgEl.style.background='#f0e6da';tl(t,true);tk.style.opacity=0;live.style.opacity=0;
      // 얼어붙기 직전 한 프레임만 움직이다 멈춤
      const mv=lt<0.08?1:0;
      crouch(P1,1);P1.rotation.y=0.15;P1.userData.head.rotation.x=-0.1;
      standPose(P2);P2.userData.arms[1].rotation.set(-1.35,0,-0.1);P2.userData.legs[0].rotation.x=0.4;P2.userData.legs[1].rotation.x=-0.3;
      standPose(P3);P3.userData.arms[1].rotation.z=-0.15;P3.userData.legs[1].rotation.x=0.35;
      [P1,P2,P3].forEach((p,i)=>{eyesK(p,1.5);showB(eb[i],t,0);showB(ex[i],lt,0.05+i*0.07)});
      fl.style.opacity=lt<0.35?0.7*(1-lt/0.35):0;
      const zk=ease(lt/1.2);cG.position.set(0,1.9,9.2-zk*0.6);cG.lookAt(0,1.3,0);
      chipPop(ck,lt,0.5);
      renderer.render(sG,cG);
    }
    caption(0,t);
  };
};

// ---------- S1 참은 시간 3분 → 베란다 소리 지르기 내기 → 단지 함성 ----------
S[1]=()=>{
  const sI=new THREE.Scene();addLights(sI,{hemi:1.6,dir:1.3});room(sI,{});windowOn(sI,0,2.3,-3.45,3.4,1.8,false);sofa(sI,-2.3,-2.3,0x8a9ab8);tvProp(sI,2.6,1.9,-3.42,newsTex(),2.0);
  const Hr=hero();sI.add(Hr);const hb=ebub(Hr,0.0024);
  const cI=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const sE=new THREE.Scene();addLights(sE,{hemi:1.5,dir:1.2,sky:0xdfefff,ground:0xb8c4d6});
  const r=rng(77);const C=canyon(sE,r);const sn=snowfall(sE,1600,r,{w:20,h:30,d:50,y:0,size:0.1});
  const H2=hero();const hs=C.A.userData.spot(0,3);H2.position.copy(hs);H2.rotation.y=-0.55;C.A.add(H2);
  const NB=person(r,{shirt:0x6c8ebf,hair:0x1d1d24});const ns=C.B.userData.spot(4,3);NB.position.copy(ns);NB.rotation.y=0.55;C.B.add(NB);
  const h2b=ebub(H2,0.0022),nbb=ebub(NB,0.0022);
  const brH=puffS();H2.userData.head.add(brH);const brN=puffS();NB.userData.head.add(brN);
  const BUR={};for(const [k,s,c] of [['h2','HEY!!!','#fff'],['b1','WHAT!!!','#ffd84d'],['h3','BET!!!','#fff'],['b2','DEAL!!!','#ffd84d']]){const sp=burst(s,c,150,0.0019);sp.visible=false;sE.add(sp);BUR[k]=sp}
  const roarS=['WOOO!!','HEYYY!!','AAAH!!','DEAL!!!'].map((s,i)=>{const el=document.createElement('div');el.className='out';el.textContent=s;el.style.cssText=`position:absolute;font-size:${[120,96,104,110][i]}px;left:${[90,520,140,560][i]}px;top:${[330,520,760,880][i]}px;color:${i%2?'#ffd84d':'#fff'};font-weight:900;opacity:0;white-space:nowrap`;ui.appendChild(el);return el});
  const cE=new THREE.PerspectiveCamera(50,W/H,0.1,300);
  const ck=chip('HELD IN: 0:00');const ck2=chip('OUTSIDE: -4°F');ck2.style.opacity=0;
  const st=document.createElement('div');st.className='stat';st.innerHTML='Noise level <b>120 dB</b>';st.style.opacity=0;ui.appendChild(st);
  const ST=MK('stop'),DR=MK('door'),NBt=MK('nb'),RO=MK('roar'),DB=MK('db');
  const yb=hs.y;const Aw=new THREE.Vector3(),Bw=new THREE.Vector3();
  return t=>{
    if(t<DR){
      bgEl.style.background='#f0e6da';
      if(t<ST){const ph=t*2.6;const x=Math.sin(ph)*1.15;const dir=Math.cos(ph);Hr.position.set(x,0,0.3);Hr.rotation.y=dir>0?Math.PI/2:-Math.PI/2;walkPose(Hr,t*11,0.6);eyesK(Hr,1)}
      else{const k=ease((t-ST)/0.25);standPose(Hr);Hr.rotation.y=(Math.cos(ST*2.6)>0?Math.PI/2:-Math.PI/2)*(1-k);Hr.userData.head.rotation.x=0.15*k;eyesK(Hr,1-0.5*k)}
      talk(Hr,1,['h1'],t);showB(hb,t,0);
      const s=Math.min(180,Math.floor(t/ST*180));ck.textContent=`HELD IN: ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;chipPop(ck,t,0);
      if(t>=ST){ck.innerHTML='HELD IN: <b>3:00</b>'}
      cI.position.set(0,1.8,7.4);cI.lookAt(0,1.4,0);renderer.render(sI,cI);
    }else{
      bgEl.style.background='linear-gradient(#a9c3dc,#dbe7f2 60%,#f3f6fa)';ck.style.opacity=0;
      const lt=t-DR;sn(t,0.4,0.9);
      // 주인공 등장(미닫이 열고 나옴)
      const ok=ease(lt/0.45);H2.position.z=-0.6+(hs.z+0.6)*ok;walkPose(H2,lt*9,0.4*(1-ok));
      const nk=ease((t-NBt+0.25)/0.4);NB.position.z=-0.6+(ns.z+0.6)*nk;NB.visible=t>NBt-0.3;
      // 대사마다 팔
      const L2=ln(1,'h2'),L3=ln(1,'h3'),B1=ln(1,'b1'),B2=ln(1,'b2');
      const hy=(t>L2.t0-0.1&&t<L2.t1+0.3)||(t>L3.t0-0.1&&t<L3.t1+0.3)||t>RO;yell(H2,hy?1:0);
      const ny=(t>B1.t0-0.1&&t<B1.t1+0.3)||(t>B2.t0-0.1&&t<B2.t1+0.3)||t>RO;yell(NB,ny?1:0);
      talk(H2,1,['h2','h3'],t);talk(NB,1,['b1','b2'],t);eyesK(H2,hy?1.4:1);eyesK(NB,ny?1.4:1);
      breath(H2,brH,t);breath(NB,brN,t,0.7);showB(h2b,lt,0.2);showB(nbb,t,NBt);
      H2.getWorldPosition(Aw);NB.getWorldPosition(Bw);
      for(const [k,P_,w,dx] of [['h2',L2,Aw,1],['h3',L3,Aw,1],['b1',B1,Bw,-1],['b2',B2,Bw,-1]]){const sp=BUR[k];const kk=(t-P_.t0)/0.25;sp.visible=t>P_.t0&&t<P_.t1+0.45;
        sp.position.set(w.x+dx*1.7,w.y+2.5+clamp01(kk)*0.2,w.z+0.9);const s_=pop(kk)*(t>P_.t1+0.2?1-clamp01((t-P_.t1-0.2)/0.25):1);sp.scale.set(sp.userData.base[0]*s_,sp.userData.base[1]*s_,1)}
      crowdUpd(C.crowdP,t,RO);
      // 카메라: 주인공 ↔ 옆 동 컷 → 함성 와이드
      if(t<RO){const onNB=(t>=B1.t0-0.15&&t<L3.t0-0.15)||(t>=B2.t0-0.15);
        if(!onNB){cE.position.set(-2.4,yb+1.8,10.2);cE.lookAt(-6.4,yb+1.6,5.2)}else{cE.position.set(2.4,yb+1.8,10.2);cE.lookAt(6.4,yb+1.6,5.2)}
        chipPop(ck2,lt,0.35);st.style.opacity=0;roarS.forEach(s=>s.style.opacity=0)}
      else{const k=ease((t-RO)/1.3);ck2.style.opacity=0;
        cE.position.set(2.4-6.4*k,yb+1.8+(11-yb-1.8)*k,10.2+3*k);cE.lookAt(6.4,yb+1.6+(10-yb-1.6)*k,5.2-7.2*k);cE.fov=50+8*k;cE.updateProjectionMatrix();
        roarS.forEach((s,i)=>{const t0=RO+0.4+i*0.25;const kk=(t-t0)/0.3;s.style.opacity=t>t0?1:0;s.style.transform=`scale(${pop(kk)}) rotate(${[-6,5,-4,7][i]}deg)`});
        st.style.transform=`translateX(-50%) scale(${pop((t-DB)/0.3)})`;st.style.opacity=t>DB?1:0}
      renderer.render(sE,cE);
    }
    caption(1,t);
  };
};

// ---------- S2 택배: 계단 vs 엘리베이터 ----------
function stairs(scene,nF,o={}){const g=new THREE.Group();scene.add(g);const stepM=lamb(o.step??0xc8ccd4),wallM=lamb(o.wall??0xdfe7e1);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(14,nF*3+10),wallM);wall.position.set(0,-nF*1.5+2,-1.0);g.add(wall);
  const labels=[];
  for(let f=0;f<nF;f++){const dir=f%2?-1:1;const y0=-f*3;
    for(let i=0;i<12;i++){const u=(i+0.5)/12;const st=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.26,1.4),stepM);st.position.set(dir*(-2.2+4.4*u),y0-(i+1)*0.25+0.13-0.25,0);g.add(st)}
    const ld=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.26,1.4),stepM);ld.position.set(dir*2.9,y0-3-0.13,0);g.add(ld);
    const rail=new THREE.Mesh(new THREE.BoxGeometry(4.6,0.05,0.05),lamb(0xff7a3d));rail.position.set(0,y0-1.5+0.9,0.7);rail.rotation.z=-dir*Math.atan2(3,4.4);g.add(rail);
    if(o.labels){const s=labelSprite(o.labels[f],{bg:'#2e7d4f',fg:'#fff',fs:64,size:0.0055});s.position.set(dir*3.1,y0-3+1.6,-0.9);g.add(s);labels.push(s)}}
  const path=s=>{const f=Math.min(nF-1,Math.floor(s)),u=clamp01(s-f);const dir=f%2?-1:1;return {x:dir*(-2.2+4.4*u),y:-f*3-3*u,dir}};
  return {g,path}}
S[2]=()=>{
  // 현관
  const sD=new THREE.Scene();addLights(sD,{hemi:1.6,dir:1.3,dpos:[3,9,9]});room(sD,{wall:0xf2ece2});
  const dr=door({w:1.3,h:2.35,col:0x6f7f99});dr.position.set(-0.65,0,-3.48);sD.add(dr);
  const cor=new THREE.Mesh(new THREE.PlaneGeometry(6,4),lamb(0xdfe5ea));cor.position.set(0,2,-5.2);sD.add(cor);
  const corF=new THREE.Mesh(new THREE.PlaneGeometry(6,4),lamb(0xbfc6cc));corF.rotation.x=-Math.PI/2;corF.position.set(0,0.002,-5);sD.add(corF);
  const shoeR=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.1,0.4),lamb(0xd9c6a8));shoeR.position.set(2.2,0.55,-3.2);sD.add(shoeR);
  const Hr=hero();Hr.position.set(1.25,0,-1.4);Hr.rotation.y=-1.0;sD.add(Hr);const hb=ebub(Hr,0.0022);
  const Cr=courier();Cr.position.set(0,0,-4.4);sD.add(Cr);const bx=boxProp();holdBox(Cr,bx);const cb=ebub(Cr,0.0022);
  const cD=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  // 계단(위) · 엘리베이터(아래)
  const sS=new THREE.Scene();addLights(sS,{hemi:1.7,dir:1.1,dpos:[2,6,10]});sS.background=new THREE.Color(0xdfe7e1);
  const LB=['13F','11F','9F','7F','5F','3F','1F'];const S_=stairs(sS,7,{labels:LB});
  const H2=hero();sS.add(H2);const cS=new THREE.PerspectiveCamera(50,W/(H/2),0.1,100);
  const sL=new THREE.Scene();addLights(sL,{hemi:1.6,dir:1.0,dpos:[0,6,6]});sL.background=new THREE.Color(0xb9c2cc);
  const ew=lamb(0xc9d0d8);for(const [x,ry] of [[-1.1,Math.PI/2],[1.1,-Math.PI/2]]){const w=new THREE.Mesh(new THREE.PlaneGeometry(3,3),ew);w.position.set(x,1.5,0);w.rotation.y=ry;sL.add(w)}
  const eb_=new THREE.Mesh(new THREE.PlaneGeometry(2.2,3),lamb(0xd5dbe2));eb_.position.set(0,1.5,-1.2);sL.add(eb_);const ef=new THREE.Mesh(new THREE.PlaneGeometry(2.2,3),lamb(0x7a7f88));ef.rotation.x=-Math.PI/2;sL.add(ef);
  const hr_=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.05,0.05),lamb(0xe8e8ec));hr_.position.set(0,1.0,-1.1);sL.add(hr_);
  const C2=courier();C2.position.set(0,0,-0.4);sL.add(C2);const bx2=boxProp();holdBox(C2,bx2);
  const cL=new THREE.PerspectiveCamera(50,W/(H/2),0.1,100);
  // 1층 로비
  const sY=new THREE.Scene();addLights(sY,{hemi:1.6,dir:1.2});room(sY,{wall:0xe8e2d8,floor:0xbfb6a8});
  const el=new THREE.Group();el.position.set(-1.6,0,-3.46);sY.add(el);const elF=new THREE.Mesh(new THREE.BoxGeometry(1.8,2.6,0.1),lamb(0xa9b2bd));elF.position.y=1.3;el.add(elF);
  const pan=[-1,1].map(s=>{const p=new THREE.Mesh(new THREE.BoxGeometry(0.7,2.3,0.06),lamb(0xd9dee5));p.position.set(s*0.35,1.15,0.07);el.add(p);return p});
  const elIn=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.3),lamb(0x8a919c));elIn.position.set(0,1.15,0.02);el.add(elIn);
  const sdr=door({w:1.2,h:2.3,col:0x5a7a66});sdr.position.set(1.0,0,-3.46);sY.add(sdr);
  const ex_=labelSprite('EXIT',{bg:'#2e9a5a',fg:'#fff',fs:60,size:0.0042});ex_.position.set(1.6,2.75,-3.4);sY.add(ex_);
  const f1=labelSprite('1F',{bg:'#ffffff',fg:'#333',fs:80,size:0.004});f1.position.set(-1.6,2.85,-3.4);sY.add(f1);
  const H3=hero();H3.position.set(1.6,0,-3.3);sY.add(H3);const C3=courier();C3.position.set(-1.6,0,-3.3);sY.add(C3);const bx3=boxProp();holdBox(C3,bx3);
  const h3b=ebub(H3,0.0022),c3b=ebub(C3,0.0022);
  const cY=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  // 단지 계단 레이스(와이드)
  const sW=new THREE.Scene();addLights(sW,{hemi:1.7,dir:1.1,dpos:[2,6,10]});sW.background=new THREE.Color(0xdfe7e1);
  const LB2=['14F','13F','12F','11F','10F','9F','8F'];const S2=stairs(sW,7,{labels:LB2});const r=rng(55);
  const racers=[];for(let i=0;i<14;i++){const p=i===0?hero():i===1?courier():person(r);sW.add(p);const b=i<2?null:ebub(p,0.0026);racers.push({p,s0:r()*5,v:1.0+r()*0.6})}
  const cW=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  // UI
  const topL=document.createElement('div');topL.className='half';topL.style.top='120px';topL.textContent='STAIRS';ui.appendChild(topL);
  const botL=document.createElement('div');botL.className='half';botL.style.top='1000px';botL.textContent='ELEVATOR';ui.appendChild(botL);
  const dv=document.createElement('div');dv.className='divl';ui.appendChild(dv);
  const fd=document.createElement('div');fd.className='floor';fd.style.top='990px';ui.appendChild(fd);
  const st=document.createElement('div');st.className='stat';st.innerHTML='Deliveries delayed today <b>400</b>';st.style.opacity=0;ui.appendChild(st);
  const ck=chip('Dead heat in the lobby');ck.style.opacity=0;
  const OP=MK('open'),RA=MK('race'),AR=MK('arrive'),CW=MK('crowd'),CH=MK('chip');const D1=ln(2,'d1'),H4=ln(2,'h4'),D2=ln(2,'d2'),D3=ln(2,'d3');
  return t=>{
    const split=t>=RA&&t<AR;[topL,botL,dv,fd].forEach(e=>e.style.display=split?'':'none');
    if(t<RA){
      bgEl.style.background='#f2ece2';
      dr.userData.piv.rotation.y=-1.7*ease((t-OP)/0.5);
      const wk=ease((t-OP-0.1)/0.6);Cr.position.z=-4.4+1.6*wk;Cr.rotation.y=0.35;
      // "그럼 이만" 돌아서기 → "잠깐만요"에 다시 돌아봄
      const away=t>D1.t0+1.2&&t<H4.t0+0.35;Cr.rotation.y=away?Math.PI-0.3:0.35;
      if(away){walkPose(Cr,t*8,0.35)}else{const u=Cr.userData;u.legs.forEach(l=>l.rotation.x=0)}
      talk(Cr,2,['d1','d2'],t);talk(Hr,2,['h4'],t);
      // 주인공: 손 뻗어 붙잡기 → 아래(계단) 가리키기 → 기사님 가리키기
      const u=Hr.userData;standPose(Hr);
      if(t>H4.t0-0.1&&t<H4.t0+1.2){u.arms[1].rotation.set(-1.4,0,0.1)}
      else if(t>=H4.t0+1.2&&t<H4.t1){const k=(t-H4.t0)/(H4.t1-H4.t0);if(k<0.62)u.arms[1].rotation.set(-0.6,0,-0.2+Math.sin(t*5)*0.1);else u.arms[0].rotation.set(-1.3,0,0.2)}
      const sp=t>D2.t0;eyesK(Hr,sp?1.3:1);eyesK(Cr,sp?1.3:1);sparkEyes(Hr,t,D2.t0,1e9);sparkEyes(Cr,t,D2.t0,1e9);
      showB(hb,t,0);showB(cb,t,OP+0.4);
      const k=ease((t-OP)/1.0);cD.position.set(0.5-0.2*k,1.8,6.6-0.8*k);cD.lookAt(0.3,1.3,-2.4);
      renderer.render(sD,cD);
    }else if(split){
      bgEl.style.background='#000';const lt=t-RA;const s=clamp01(lt/(AR-RA-0.15))*6.98;
      const P_=S_.path(s);H2.position.set(P_.x,P_.y+(Math.abs(Math.sin(lt*14))*0.15),0.1);H2.rotation.y=P_.dir*Math.PI/2;walkPose(H2,lt*18,0.85);H2.userData.hip.rotation.x=0.25;eyesK(H2,1.3);
      cS.position.set(P_.x*0.5,P_.y+1.6,7.5);cS.lookAt(P_.x*0.5,P_.y+0.9,0);
      const fl=Math.max(1,15-Math.floor(lt/(AR-RA)*15));fd.textContent='▼ '+fl;
      C2.position.x=Math.sin(lt*40)*0.01;C2.userData.legs[1].rotation.x=-Math.abs(Math.sin(lt*12))*0.35;C2.userData.head.rotation.x=-0.3;eyesK(C2,1.3);
      cL.position.set(0,1.6,3.2);cL.lookAt(0,1.45,-0.4);
      topL.style.transform=botL.style.transform='translateX(-50%)';
      splitRender(sS,cS,sL,cL);
    }else if(t<CW){
      bgEl.style.background='#e8e2d8';const lt=t-AR;
      const ok=ease(lt/0.25);pan[0].position.x=-0.35-0.6*ok;pan[1].position.x=0.35+0.6*ok;sdr.userData.piv.rotation.y=-1.6*ok;
      const mk=ease((lt-0.1)/0.4);H3.position.z=-3.3+1.9*mk;C3.position.z=-3.3+1.9*mk;H3.position.x=1.6-0.5*mk;C3.position.x=-1.6+0.5*mk;
      H3.rotation.y=-0.25;C3.rotation.y=0.25;
      const pk=clamp01((lt-0.45)/0.25);const up=clamp01((t-D3.t0+0.2)/0.3);
      if(lt<0.45){walkPose(H3,lt*16,0.7);walkPose(C3,lt*16,0.7)}else{pant(H3,t,pk);pant(C3,t,pk*(1-up))}
      if(up>0){const u=C3.userData;u.arms[0].rotation.set(-2.6*up,0,-0.2);u.head.rotation.x=0;eyesK(C3,1.3)}
      talk(C3,2,['d3'],t);sparkEyes(H3,t,D3.t1-0.2,1e9);eyesK(H3,t>D3.t1-0.2?1.3:0.6);
      showB(h3b,lt,0.2);showB(c3b,lt,0.2);chipPop(ck,lt,0.35);
      cY.position.set(0,1.8,6.4);cY.lookAt(0,1.3,-2.4);
      renderer.render(sY,cY);
    }else{
      bgEl.style.background='#dfe7e1';ck.style.opacity=0;const lt=t-CW;
      racers.forEach((q,i)=>{const s=(q.s0+lt*q.v*1.6)%6.98;const P_=S2.path(s);q.p.position.set(P_.x,P_.y+Math.abs(Math.sin(lt*13+i))*0.12,(i%3-1)*0.35);q.p.rotation.y=P_.dir*Math.PI/2;walkPose(q.p,lt*16+i,0.8);q.p.userData.hip.rotation.x=0.2;
        if(i>1){yell(q.p,0.5+0.5*Math.sin(lt*5+i))}});
      const k=ease(lt/3);cW.position.set(0,-7.5-2*k,23-2*k);cW.lookAt(0,-8.5-2*k,0);
      st.style.transform=`translateX(-50%) scale(${pop((t-CH)/0.3)})`;st.style.opacity=t>CH?1:0;
      renderer.render(sW,cW);
    }
    caption(2,t);
  };
};

// ---------- S3 베란다 올림픽: 경비원 중계 ----------
function pots(){const g=new THREE.Group();for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.12,0.24,12),lamb(0xc8673e));p.position.y=i*0.36;g.add(p);
  const l=new THREE.Mesh(new THREE.IcosahedronGeometry(0.15,0),lamb(0x5fa85a));l.position.y=i*0.36+0.17;g.add(l)}return g}
function scoreSheet(txt,col='#e2335a'){return new THREE.Mesh(new THREE.PlaneGeometry(1.5,0.8),new THREE.MeshLambertMaterial({side:THREE.DoubleSide,map:canvasTex(450,240,(x,w,h)=>{x.fillStyle='#fdfaf2';x.fillRect(0,0,w,h);x.strokeStyle='#e5d8c0';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);
  x.fillStyle=col;x.font='900 120px "Inter","Noto Sans CJK KR"';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+6)})}))}
S[3]=()=>{
  const scene=new THREE.Scene();addLights(scene,{hemi:1.6,dir:1.3,sky:0xdfefff,ground:0xb8c4d6,dpos:[5,12,10]});const r=rng(303);
  const gd=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0xf4f7fb));gd.rotation.x=-Math.PI/2;scene.add(gd);
  const A=aptBlock({cols:3,rows:6,num:'103',wall:0xeee6da});A.position.set(-5,0,0);scene.add(A);
  const B=aptBlock({cols:3,rows:6,num:'104',wall:0xe4e8ee});B.position.set(5,0,0);scene.add(B);
  const sn=snowfall(scene,1500,r,{w:40,h:24,d:30,size:0.12});
  // 경비실
  const bo=new THREE.Group();bo.position.set(-1.6,0,8.2);scene.add(bo);const bw_=new THREE.Mesh(new THREE.BoxGeometry(2,2.4,1.8),lamb(0xd9cdb8));bw_.position.y=1.2;bo.add(bw_);
  const brf=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.2,2.1),lamb(0x8a5a3c));brf.position.y=2.5;bo.add(brf);const bwin=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.7),basic(0xbfe0f5));bwin.position.set(0,1.5,0.91);bo.add(bwin);
  const bl=labelSprite('GUARD',{bg:'#ffffff',fg:'#333',fs:60,size:0.004});bl.position.set(0,2.95,0.95);bo.add(bl);
  const G=makeHero({shirt:0x3d4a6b,pants:0x2e3346,hair:0x4a4a4a});G.position.set(0.2,0,9.4);G.rotation.y=0.25;scene.add(G);
  const gc=new THREE.Mesh(new THREE.SphereGeometry(0.272,40,20,0,Math.PI*2,0,Math.PI*0.42),smooth(0x2b3550));gc.position.y=0.27;G.userData.head.add(gc);
  const mic=new THREE.Group();const mh=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.025,0.25,8),lamb(0x222228));mic.add(mh);const mb=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,8),lamb(0x444448));mb.position.y=0.15;mic.add(mb);
  mic.position.set(0,-0.62,0.05);mic.rotation.x=0.4;G.userData.arms[1].add(mic);G.userData.arms[1].rotation.set(-2.2,0,0.55);const gb=ebub(G,0.0022);
  // 발코니마다 종목
  const acts=[];const kinds=['pots','pull','rope','squat'];
  for(const [blk,bn] of [[A,'103'],[B,'104']])for(let c=0;c<3;c++)for(let rr_=0;rr_<6;rr_++){
    let kind=kinds[Math.floor(r()*4)];if(bn==='103'&&c===0&&rr_===2)kind='pots';if(bn==='104'&&c===1&&rr_===3)kind='pull';
    const p=person(r);const s=blk.userData.spot(c,rr_);p.position.copy(s);blk.add(p);const q={p,kind,ph:r()*6,base:s.clone(),key:bn+c+rr_};
    if(kind==='pots'){const pt=pots();pt.scale.setScalar(0.62);p.userData.hip.add(pt);q.pt=pt}
    if(kind==='pull'){const rk=new THREE.Group();for(const sd of[-1,1]){const po=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,2.3,6),lamb(0xcfd6de));po.position.set(sd*0.7,1.15,0);rk.add(po)}
      const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,1.5,8),lamb(0xe8edf2));bar.rotation.z=Math.PI/2;bar.position.y=2.05;rk.add(bar);
      for(let i=0;i<3;i++){const cl=new THREE.Mesh(new THREE.PlaneGeometry(0.35,0.5),lamb([0xff8a8a,0x8ac9ff,0xffe08a][i]));cl.position.set(-0.45+i*0.45,1.9,-0.25);rk.add(cl)}
      rk.position.copy(s);rk.position.z=0.5;blk.add(rk)}
    if(kind==='rope'){const rp=new THREE.Mesh(new THREE.TorusGeometry(0.75,0.012,6,30,Math.PI),lamb(0xff7a3d));rp.position.y=1.0;p.add(rp);q.rp=rp}
    if(r()<0.45||q.key==='10302'||q.key==='10413'){const sh=scoreSheet((8+r()*2).toFixed(1));sh.position.set(s.x,s.y+0.45,1.38);blk.add(sh)}
    acts.push(q)}
  const potQ=acts.find(q=>q.key==='10302'),barQ=acts.find(q=>q.key==='10413');
  const pb=ebub(potQ.p,0.0001),bb=ebub(barQ.p,0.0001);pb.visible=bb.visible=false;
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,300);
  const ck=chip('');ck.style.opacity=0;
  const st=document.createElement('div');st.className='stat';st.innerHTML='Lockdown day 2 · Exercise <b>3x normal</b>';st.style.opacity=0;ui.appendChild(st);
  const PT=MK('pot'),BR=MK('bar'),WD=MK('wide');const wp=new THREE.Vector3();
  return t=>{
    bgEl.style.background='linear-gradient(#a9c3dc,#dbe7f2 60%,#f3f6fa)';sn(t,0.3,0.8);
    acts.forEach(q=>{const p=q.p,u=p.userData;const ph=t*3.2+q.ph;
      if(q.kind==='pots'){armUp(p,0,1);armUp(p,1,1);const lift=0.5+0.5*Math.sin(ph);q.pt.position.set(0,1.18+lift*0.18,0);u.arms.forEach(a=>a.rotation.x=-2.95+(1-lift)*0.6);u.hip.position.y=0.8-(1-lift)*0.06}
      else if(q.kind==='pull'){armUp(p,0,1);armUp(p,1,1);const up=0.5+0.5*Math.sin(ph*1.3);p.position.y=q.base.y-0.05+up*0.25;u.legs.forEach(l=>l.rotation.x=-0.3)}
      else if(q.kind==='rope'){const a=(ph*2.2)%(Math.PI*2);q.rp.rotation.x=a;p.position.y=q.base.y+Math.max(0,Math.sin(a+1.6))*0.25;u.arms.forEach((ar,i)=>ar.rotation.set(-0.3,0,i?-0.5:0.5))}
      else{crouch(p,(0.5+0.5*Math.sin(ph))*0.7);u.arms.forEach(a=>a.rotation.x=-1.4)}});
    talk(G,3,['g1'],t);showB(gb,t,0.1);
    if(t<PT){cam.position.set(1.8,2.1,13.6);cam.lookAt(-0.2,1.7,8.8);ck.style.opacity=0}
    else if(t<BR){potQ.p.getWorldPosition(wp);const k=ease((t-PT)/0.45);cam.position.set(wp.x+1.8,wp.y+2.6,wp.z+8.2+1.5*(1-k));cam.lookAt(wp.x,wp.y+1.9,wp.z);
      ck.innerHTML='Bldg 103 · pots <b>3</b>';chipPop(ck,t,PT+0.3)}
    else if(t<WD){barQ.p.getWorldPosition(wp);const k=ease((t-BR)/0.35);cam.position.set(barQ.base.x+5+1.8,barQ.base.y+2.9,9.0+1.0*(1-k));cam.lookAt(barQ.base.x+5,barQ.base.y+2.2,0.75);
      const n=Math.min(40,36+Math.floor((t-BR)/0.38));ck.innerHTML=`Bldg 104 · pull-ups <b>${n}</b>`;ck.style.opacity=1;ck.style.transform='translateX(-50%) scale(1)'}
    else{const k=ease((t-WD)/1.6);const sx=barQ.base.x+5+1.8,sy=barQ.base.y+2.9;cam.position.set(sx+(0-sx)*k,sy+(9.5-sy)*k,9.0+(36-9.0)*k);cam.lookAt((barQ.base.x+5)*(1-k),(barQ.base.y+2.2)*(1-k)+8.8*k,0.75*(1-k));ck.style.opacity=0;
      st.style.transform=`translateX(-50%) scale(${pop((t-WD-0.3)/0.3)})`;st.style.opacity=t>WD+0.3?1:0}
    caption(3,t);renderer.render(scene,cam);
  };
};

// ---------- S4 밤 탈출 작전 → 문 열자 꽁꽁 → 짜릿 → 스키복 출격 ----------
function mapTex(){return canvasTex(900,640,(x,w,h)=>{x.fillStyle='#fbf7ea';x.fillRect(0,0,w,h);x.fillStyle='#cfe3c8';x.fillRect(20,20,w-40,h-40);
  x.fillStyle='#9aa6b8';[[80,80,'101'],[260,80,'102'],[440,80,'103'],[620,80,'104'],[80,360,'1'],[260,360,'2'],[440,360,'3']].forEach(([a,b,s])=>{x.fillRect(a,b,140,180);x.fillStyle='#fff';x.font='900 44px "Inter","Noto Sans CJK KR"';x.textAlign='center';x.fillText(s,a+70,b+105);x.fillStyle='#9aa6b8'});
  x.fillStyle='#d98c5f';x.fillRect(660,420,120,90);x.fillStyle='#fff';x.font='900 34px "Inter","Noto Sans CJK KR"';x.fillText('GUARD',720,478);
  x.strokeStyle='#e2335a';x.lineWidth=12;x.setLineDash([24,18]);x.beginPath();x.moveTo(150,300);x.lineTo(150,330);x.lineTo(610,330);x.lineTo(610,580);x.lineTo(840,580);x.stroke();
  x.setLineDash([]);x.fillStyle='#e2335a';x.font='900 60px "Inter","Noto Sans CJK KR"';x.fillText('✕',600,345)})}
S[4]=()=>{
  const sR=new THREE.Scene();addLights(sR,{hemi:0.8,dir:0.6,sky:0xb8c4ff,ground:0x3a3550,dpos:[2,8,6]});room(sR,{wall:0x8a8fb0,wall2:0x7d82a3,floor:0x7a6a5a});windowOn(sR,1.8,2.3,-3.45,2.6,1.6,true);
  const lamp=new THREE.PointLight(0xffd59a,6,8);lamp.position.set(0,2.2,0.5);sR.add(lamp);
  const tb=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.4,1.2),lamb(0x8a6a44));tb.position.set(0,0.2,0);sR.add(tb);
  const mp=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.14),new THREE.MeshBasicMaterial({map:mapTex(),side:THREE.DoubleSide}));mp.rotation.x=-Math.PI/2;mp.position.set(0,0.41,0.02);sR.add(mp);
  const r=rng(404);
  const Ld=person(r,{shirt:0x6c8ebf,hair:0x1d1d24});Ld.position.set(-1.25,0,-0.75);Ld.rotation.y=0.55;sR.add(Ld);
  const Hr=hero();Hr.position.set(1.25,0,-0.75);Hr.rotation.y=-0.55;sR.add(Hr);
  const O1=person(r,{shirt:0xe0c070});O1.position.set(-0.4,0,-1.2);sR.add(O1);const O2=person(r,{shirt:0xc7a3c9});O2.position.set(0.45,0,-1.25);sR.add(O2);
  const grp=[Hr,Ld,O1,O2];const gb=grp.map(p=>ebub(p,0.0022));
  const cR=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  // 복도(밖)
  const sC=new THREE.Scene();addLights(sC,{hemi:0.9,dir:0.7,sky:0xc8d4ff,ground:0x404a66,dpos:[4,8,6]});sC.background=new THREE.Color(0x1d2546);
  for(const [w_,h_,x_,y_] of [[5.375,5,-3.3125,2.5],[5.375,5,3.3125,2.5],[1.25,2.7,0,3.65]]){const wl=new THREE.Mesh(new THREE.PlaneGeometry(w_,h_),lamb(0xa8aec6));wl.position.set(x_,y_,0);sC.add(wl)}
  const cf=new THREE.Mesh(new THREE.PlaneGeometry(12,4),lamb(0x8c93a8));cf.rotation.x=-Math.PI/2;cf.position.set(0,0,2);sC.add(cf);
  const rl=new THREE.Mesh(new THREE.BoxGeometry(12,1.0,0.08),lamb(0x6a7390));rl.position.set(0,0.5,3.9);sC.add(rl);
  const inside=new THREE.Mesh(new THREE.PlaneGeometry(1.25,2.3),basic(0xffcf8a));inside.position.set(0,1.15,-0.6);sC.add(inside);
  const sideL=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.3),basic(0xf0b878));sideL.rotation.y=Math.PI/2;sideL.position.set(-0.62,1.15,-0.1);sC.add(sideL);
  const hole=new THREE.Mesh(new THREE.PlaneGeometry(1.25,2.3),basic(0x000000));hole.visible=false;
  const dr=door({w:1.25,h:2.3,col:0x6f7f99});dr.position.set(-0.625,0,0.02);sC.add(dr);
  const sn=snowfall(sC,1400,r,{w:14,h:8,d:8,z:2,size:0.07,v:1.2});
  const F=grp.map((p,i)=>{const q=i===0?hero():person(rng(404+i),{shirt:[0,0x6c8ebf,0xe0c070,0xc7a3c9][i]});sC.add(q);return q});
  F[0].position.set(0,0,-0.35);[[-0.35,-1.0],[0.4,-1.1],[0,-1.5]].forEach(([x,z],i)=>F[i+1].position.set(x,0,z));
  const frost=new THREE.Group();F[0].userData.head.add(frost);for(let i=0;i<9;i++){const a=-1.3+i*0.33;const ic=new THREE.Mesh(new THREE.ConeGeometry(0.03,0.16,6),new THREE.MeshLambertMaterial({color:0xeaf6ff,emissive:0x9cc8e8,emissiveIntensity:0.4}));ic.rotation.x=Math.PI;ic.position.set(Math.sin(a)*0.27,0.3,Math.cos(a)*0.27);frost.add(ic)}frost.visible=false;
  const hm=F[0].userData.head.children[0];hm.material=hm.material.clone();const skin0=hm.material.color.clone();
  const cC=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  // 스키 장비(출격)
  const gear=F.map((p,i)=>{const b=beanie(p,[0xff7a3d,0x4fb3e8,0xffd84d,0xe86bb0][i]);const g=goggles(p);b.visible=g.visible=false;return [b,g]});
  const gearR=grp.map((p,i)=>{const b=beanie(p,[0xff7a3d,0x4fb3e8,0xffd84d,0xe86bb0][i]);const g=goggles(p);g.position.y=0.47;g.rotation.x=-0.3;b.visible=g.visible=false;return [b,g]});
  const fl=document.createElement('div');fl.className='fl';ui.appendChild(fl);
  const ck=chip('Lockdown day 4 · 11:40 PM');const ck2=chip('');ck2.innerHTML='Escape time <b>1 sec</b>';ck2.style.opacity=0;
  const TS=MK('toss'),OP=MK('open4'),SL=MK('slam'),GE=MK('gear'),RU=MK('run');const B3=ln(4,'b3'),H5=ln(4,'h5'),H6=ln(4,'h6');
  return t=>{
    let sc=null,cm=null;
    if(t<OP){
      bgEl.style.background='#1d2546';sc=sR;cm=cR;
      const u=Ld.userData;standPose(Ld);if(t<B3.t1+0.2){u.arms[1].rotation.set(-1.2,0,-0.1+Math.sin(t*3)*0.08);u.hip.rotation.x=0.2}
      standPose(Hr);if(t>H5.t0-0.1&&t<H5.t1+0.3){Hr.userData.arms.forEach((a,i)=>a.rotation.set(-0.4,0,i?-0.5:0.5))}
      talk(Ld,4,['b3','b4'],t);talk(Hr,4,['h5'],t);[O1,O2].forEach(p=>{sitPose(p);p.position.y=-0.15});
      grp.forEach((p,i)=>showB(gb[i],t,0));
      const mk=clamp01((t-TS)/0.6);mp.position.set(mk*2.5,0.41+Math.sin(mk*Math.PI)*1.8,0.02-mk*1.0);mp.rotation.set(-Math.PI/2+mk*4,mk*3,0);mp.visible=mk<1;
      if(t>TS+0.15){const wk=ease((t-TS-0.15)/0.6);grp.forEach((p,i)=>{if(i>1){standPose(p);p.position.y=0}p.rotation.y=Math.PI/2;walkPose(p,t*9+i,0.5);p.position.x+=0.03})}
      cR.position.set(0,3.4,6.4);cR.lookAt(0,1.1,-0.6);chipPop(ck,t,0.05);
    }else if(t<GE){
      sc=sC;cm=cC;bgEl.style.background='#1d2546';ck.style.opacity=0;const lt=t-OP;
      const op=t<SL?ease(lt/0.15):1-ease((t-SL)/0.08);dr.userData.piv.rotation.y=-1.6*op;
      const fz=clamp01((lt-0.15)/0.4);const cold=t<SL?fz:1;
      F.forEach((p,i)=>{standPose(p);p.rotation.y=0});
      hm.material.color.copy(skin0).lerp(new THREE.Color(0x9cc8f0),cold*0.75);frost.visible=fz>0.1;frost.scale.setScalar(Math.max(0.01,fz));
      eyesK(F[0],1-0.88*fz);F[0].position.x=t<SL?Math.sin(t*60)*0.02*fz:0;F[0].userData.hip.rotation.x=-0.15*fz;
      [1,2,3].forEach(i=>eyesK(F[i],1-0.5*fz));
      sn(t,0,1.0,t<SL?-14*op:-1.5);
      cC.position.set(1.4,1.75,3.6);cC.lookAt(0,1.45,-0.3);
      if(t>=SL){chipPop(ck2,t,SL+0.2)}else ck2.style.opacity=0;
      // 문 닫힌 뒤엔 문만 보이게(사람 숨김)
      F.forEach(p=>p.visible=t<SL+0.05);
    }
    if(t>=GE||(t>=SL+0.6&&t<GE)){
      if(t<GE&&t>=H6.t0-0.25){ // 안쪽: "근데 좀 짜릿하지 않냐?"
        sc=sR;cm=cR;bgEl.style.background='#1d2546';ck2.style.opacity=0;
        mp.visible=false;const xs=[0.6,-0.7,0.15,-0.2],zs=[0.4,0.1,-0.5,0.9];
        grp.forEach((p,i)=>{standPose(p);p.position.set(xs[i]+1.4,0,zs[i]);p.rotation.y=i===0?-0.4:0.6});
        talk(Hr,4,['h6'],t);sparkEyes(Hr,t,H6.t0+0.6,1e9);grp.slice(1).forEach((p,i)=>{sparkEyes(p,t,H6.t1-0.1+i*0.08,1e9);eyesK(p,t>H6.t1?1.3:1)});
        cR.position.set(1.3,2.0,6.6);cR.lookAt(1.3,1.4,0);
      }else if(t>=GE){ // 스키복 풀장착 → 문 박차고 출격
        const lt=t-GE;fl.style.opacity=lt<0.25?0.9*(1-lt/0.25):0;
        if(t<RU){sc=sR;cm=cR;mp.visible=false;grp.forEach((p,i)=>{setOutfit(p,[0xff7a3d,0x4fb3e8,0xffd84d,0xe86bb0][i],0x2b2b3a);gearR[i][0].visible=gearR[i][1].visible=true;sparkEyes(p,t,0,1e9);
            const xs=[0.6,-0.7,0.15,-0.2],zs=[0.4,0.1,-0.5,0.9];p.position.set(xs[i]+1.4,0,zs[i]);standPose(p);armUp(p,1,ease(lt/0.3));p.rotation.y=i===0?-0.4:0.6});
          cR.position.set(1.3,2.0,6.6);cR.lookAt(1.3,1.4,0)}
        else{sc=sC;cm=cC;const rt=t-RU;dr.userData.piv.rotation.y=-1.7*ease(rt/0.12);hm.material.color.copy(skin0);frost.visible=false;
          F.forEach((p,i)=>{p.visible=true;setOutfit(p,[0xff7a3d,0x4fb3e8,0xffd84d,0xe86bb0][i],0x2b2b3a);gear[i][0].visible=gear[i][1].visible=true;eyesK(p,1);
            const lt2=rt-i*0.3;const k=clamp01(lt2/0.55);const x0=[0,-0.35,0.4,0][i],z0=[-0.35,-1.0,-1.1,-1.5][i];const run=Math.max(0,lt2-0.55);
            p.position.set(x0*(1-k)+run*1.7,Math.abs(Math.sin(rt*9+i))*0.12,z0+(1.7+(i%2)*0.6-z0)*k);p.rotation.y=run>0?Math.PI/2-0.5:0.2;walkPose(p,rt*14+i,0.8);yell(p,0.9);p.visible=lt2>-0.05});
          sn(t,0,1.0,-1.5);const ck_=ease(rt/3.5);cC.position.set(-1.0+3.5*ck_,2.2,8.6);cC.lookAt(0.8+3.5*ck_,1.3,0.4)}
      }
    }
    if(t>=SL+0.05&&t<H6.t0-0.25){sc=sC;cm=cC;cC.position.set(1.4,1.75,3.6);cC.lookAt(0,1.45,-0.3)}
    caption(4,t);renderer.render(sc,cm);
  };
};

// ---------- S5 얼어붙은 분수 광장 → 썰매 정지 → 장관 → 엔딩 ----------
function fountain(scene){const g=new THREE.Group();scene.add(g);const st=lamb(0xc9ccd4),ic=new THREE.MeshLambertMaterial({color:0xdff3ff,emissive:0x9cc8e8,emissiveIntensity:0.25});
  const b=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.4,0.6,16),st);b.position.y=0.3;g.add(b);
  for(const [rad,y] of [[1.0,1.3],[0.6,2.1]]){const bowl=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad*0.4,0.25,16),st);bowl.position.y=y;g.add(bowl);
    const col=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,y,8),st);col.position.y=y/2;g.add(col);
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const c=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.35+((i*7)%5)*0.06,6),ic);c.rotation.x=Math.PI;c.position.set(Math.cos(a)*rad,y-0.3,Math.sin(a)*rad);g.add(c)}}
  return g}
function sled(col){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.12,1.2),lamb(col));b.position.y=0.12;g.add(b);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.3,0.12),lamb(col));fr.position.set(0,0.25,0.6);fr.rotation.x=-0.5;g.add(fr);
  for(const s of[-1,1]){const rn=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.05,1.4),lamb(0x444448));rn.position.set(s*0.3,0.03,0.05);g.add(rn)}return g}
S[5]=()=>{
  const scene=new THREE.Scene();addLights(scene,{hemi:1.6,dir:1.3,sky:0xdfefff,ground:0xb8c4d6,dpos:[5,12,10]});const r=rng(505);
  const gd=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0xf4f7fb));gd.rotation.x=-Math.PI/2;scene.add(gd);
  const ice=new THREE.Mesh(new THREE.CircleGeometry(8,48),new THREE.MeshLambertMaterial({color:0xbfe3f2,emissive:0x9cd0ea,emissiveIntensity:0.15}));ice.rotation.x=-Math.PI/2;ice.position.y=0.01;scene.add(ice);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(8,0.18,6,48),lamb(0xc9ccd4));rim.rotation.x=Math.PI/2;rim.position.y=0.12;scene.add(rim);
  fountain(scene);
  [['101',-12],['102',0],['103',12]].forEach(([n,x])=>{const b=aptBlock({cols:3,rows:6,num:n,wall:0xeee6da});b.position.set(x,0,-22);scene.add(b)});
  for(const [x,z] of [[-10,-6],[10,-5],[-11,6],[11,7]])tree(scene,x,z,1.3,0xe8f2f6);
  const sn=snowfall(scene,1600,r,{w:40,h:20,d:40,size:0.12});
  // 빙판 위 사람들
  const riders=[];for(let i=0;i<9;i++){const p=person(r);beanie(p,pick(r,[0xff7a3d,0x4fb3e8,0xffd84d,0xe86bb0,0x8cc9a0]));const isS=i<6;let sl=null;
    if(isS){sl=sled(pick(r,[0xe2335a,0x4fb3e8,0xffb03b]));scene.add(sl);sl.add(p);sitPose(p);p.position.set(0,-0.05,-0.1)}else scene.add(p);
    riders.push({p,sl,rad:3.4+r()*2.6,ph:r()*6.28,v:(0.35+r()*0.3)*(r()<0.5?1:-1)});ebub(p,0.003)}
  // 장관 썰매
  const Ms=sled(0xe2335a);scene.add(Ms);const Mn=minister({noTie:true,shirt:0x2e3a5c,pants:0x2a3048});Ms.add(Mn);sitPose(Mn);Mn.position.set(0,-0.05,-0.1);
  const mb_=beanie(Mn,0x2e3a5c);mb_.scale.setScalar(1.02);mb_.position.y=0.03;const mg=goggles(Mn,0xff7a3d);
  const Hr=hero();Hr.position.set(1.7,0,3.4);Hr.rotation.y=-1.1;scene.add(Hr);setOutfit(Hr,0xff7a3d,0x2b2b3a);beanie(Hr,0xff7a3d);const hg=goggles(Hr);hg.position.y=0.47;hg.rotation.x=-0.3;
  const hb=ebub(Hr,0.0022);const hx=bub(Hr,'!',{bg:'#fff',fg:'#e2335a',fs:90,size:0.0026,y:2.6});
  const shh=burst('SHH',"#9cd3ff",130,0.0035);shh.visible=false;scene.add(shh);
  const spray=[];for(let i=0;i<26;i++){const s=glowSprite('rgba(255,255,255,1)',0.25);s.visible=false;scene.add(s);spray.push({s,vx:(r()-0.3)*3,vy:1+r()*2,vz:(r()-0.5)*2})}
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,300);
  const st=document.createElement('div');st.className='stat';st.innerHTML='Lockdown 7 days · Obeyed <b>0</b>';st.style.opacity=0;ui.appendChild(st);
  const dim=document.createElement('div');dim.className='dim';ui.appendChild(dim);
  ui.insertAdjacentHTML('beforeend','<div class="end1 out" style="opacity:0">What’s next?</div><div class="end2 out" style="opacity:0">Follow and stay tuned</div>');
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');
  const STp=MK('stop5'),GO=MK('gog'),PU=MK('pull'),EN=MK('end');const H7=ln(5,'h7'),M2=ln(5,'m2');const mw=new THREE.Vector3();
  return t=>{
    bgEl.style.background='linear-gradient(#a9c3dc,#dbe7f2 60%,#f3f6fa)';sn(t,0.4,0.8);
    riders.forEach((q,i)=>{const a=q.ph+t*q.v;const o=q.sl||q.p;o.position.set(Math.cos(a)*q.rad,0,Math.sin(a)*q.rad*0.6-3.0);o.rotation.y=-a+(q.v>0?Math.PI:0);
      if(!q.sl){q.p.userData.arms.forEach((ar,j)=>ar.rotation.set(0,0,j?-1.3:1.3));q.p.userData.hip.rotation.z=Math.sin(t*2+i)*0.12}else{armUp(q.p,1,0.5+0.5*Math.sin(t*4+i))}});
    // 장관 썰매: 왼쪽에서 들어와 감속 정지
    const sk=clamp01(t/STp);const ex=1-Math.pow(1-sk,3);Ms.position.set(-9+9.2*ex,0,3.0);Ms.rotation.y=Math.PI/2*(1-ease((t-STp)/0.4))+0.0;
    const su=ease((t-GO+0.35)/0.35);// 일어서기
    if(su>0){const u=Mn.userData;u.hip.position.y=0.56+0.24*su;u.legs.forEach(l=>l.rotation.x=-Math.PI/2*(1-su));u.arms.forEach(a=>a.rotation.x=-0.9*(1-su));Mn.position.y=-0.05+0.2*su}
    else{armUp(Mn,0,0.6);}
    const gl=ease((t-GO)/0.3);mg.position.y=0.25+0.22*gl;mg.rotation.x=-0.3*gl;
    if(t>M2.t0-0.15&&t<M2.t1+0.6){Mn.userData.arms[1].rotation.set(-2.15,0,-0.55);shh.visible=true;Mn.getWorldPosition(mw);shh.position.set(mw.x-0.75,mw.y+2.1,mw.z+0.3);const k=pop((t-M2.t0+0.1)/0.25);shh.scale.set(shh.userData.base[0]*k,shh.userData.base[1]*k,1)}
    else{shh.visible=false;if(su>=1)Mn.userData.arms[1].rotation.set(0,0,0)}
    talk(Mn,5,['m2'],t);talk(Hr,5,['h7'],t);eyesK(Mn,1);eyesK(Hr,t>H7.t0-0.2?1.5:1);showB(hb,t,0.3);showB(hx,t,H7.t0-0.1);
    spray.forEach(q=>{const lt=t-(STp-0.25);const on=lt>0&&lt<0.9;q.s.visible=on;if(on){q.s.position.set(Ms.position.x+0.4+q.vx*lt,0.1+q.vy*lt-4*lt*lt,3.0+q.vz*lt);q.s.material.opacity=1-lt/0.9}});
    if(t<STp){const k=ease(t/STp);cam.position.set(-3+3.9*k,1.6,8.4);cam.lookAt(Ms.position.x*0.6+0.4,1.0,3.0)}
    else if(t<PU){cam.position.set(0.8,1.95,9.4);cam.lookAt(0.8,1.5,3.2)}
    else{const k=ease((t-PU)/2.2);cam.position.set(0.8-0.8*k,1.95+12*k,9.4+16*k);cam.lookAt(0.8-0.8*k,1.5-0.4*k,3.2-4*k);
      st.style.transform=`translateX(-50%) scale(${pop((t-PU-0.6)/0.3)})`;st.style.opacity=t>PU+0.6&&t<EN?1:0}
    const ek=clamp01((t-EN)/0.3);dim.style.opacity=ek*0.78;e1.style.opacity=ek;e1.style.transform=`scale(${pop((t-EN)/0.35)})`;e2.style.opacity=clamp01((t-EN-0.3)/0.2);e2.style.transform=`scale(${pop((t-EN-0.3)/0.35)})`;
    caption(5,t,EN);renderer.render(scene,cam);
  };
};

// ---------- S6 커버: 단지 함성 와이드 + 타이틀 ----------
S[6]=()=>{
  const sE=new THREE.Scene();addLights(sE,{hemi:1.5,dir:1.2,sky:0xdfefff,ground:0xb8c4d6});const r=rng(77);const C=canyon(sE,r);const sn=snowfall(sE,1600,r,{w:20,h:30,d:50,size:0.1});
  const H2=hero();H2.position.copy(C.A.userData.spot(0,3));C.A.add(H2);const NB=person(r,{shirt:0x6c8ebf});NB.position.copy(C.B.userData.spot(4,3));C.B.add(NB);
  const roarS=['HEY!!!','DEAL!!!'].map((s,i)=>{const sp=burst(s,i?'#ffd84d':'#fff',150,0.012);sE.add(sp);sp.position.set(i?4:-4.3,i?12:15.5,i?2:4);return sp});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,300);const tl=title();
  return t=>{bgEl.style.background='linear-gradient(#a9c3dc,#dbe7f2 60%,#f3f6fa)';sn(3.0,0.4,0.9);crowdUpd(C.crowdP,5,0);yell(H2,1);yell(NB,1);
    cam.fov=58;cam.updateProjectionMatrix();cam.position.set(-4,8.5,13.2);cam.lookAt(6.4,7.5,-2);roarS.forEach(s=>s.visible=false);tl(2,false);renderer.render(sE,cam)};
};
