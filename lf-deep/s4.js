// ===== 9. 바닥 10,900m / 10. 엔딩 =====
function bottom(si,o,fn){return()=>shot(si,{d0:10900,...o},(scene,c,r)=>{
  const fl=makeFloor(r,140,0x6e6a62,{amp:0.2,jit:0.25});fl.position.y=-2;scene.add(fl);
  for(let i=0;i<30;i++){const k=makeRock(r,0.3+r()*0.5,0x55575e);k.position.set((r()-0.5)*40,-1.8,-r()*30+4);scene.add(k)}
  const bag=makeBag(r);bag.position.set(2,-1.3,-1);bag.rotation.set(-1.25,0.3,0.2);scene.add(bag);
  const amps=[];for(let i=0;i<22;i++){const a=makeAmphipod(r);a.position.set(-1+r()*6,-1.7,-3+r()*4);a.rotation.set(0,r()*6,0);scene.add(a);amps.push({a,o:r()*6})}
  const snow=makeSnow(r,500,[30,20,20],{size:0.05,opacity:0.35});scene.add(snow);
  const u=fn(scene,c,r,{bag,amps,snow});
  return (t,p,d)=>{bag.userData.tick(t);snow.userData.tick(t);amps.forEach(x=>{x.a.position.x+=Math.sin(t*0.8+x.o)*0.003;x.a.rotation.y+=0.003});u(t,p,d)}})}
S.i1=bottom('i1',{d0:10600,d1:10900,dease:true},(scene,c,r,{bag})=>{bag.visible=false;
  const sub=makeSub({light:80});scene.add(sub);const dust=makeSnow(r,400,[12,2,8],{size:0.3,opacity:0,color:0x9a958a,fall:-0.05});dust.position.y=-1.6;scene.add(dust);
  const ch=chip('마리아나 해구 · 챌린저 해연',{top:60});const land=AT('i1')+3.0;
  return (t,p)=>{subTick(sub,t);const k=ease(clamp01(t/land));sub.position.set(-4,lerp(6,-0.55,k),2);const dk=clamp01((t-land)/2.5);dust.material.opacity=dk>0?0.55*(1-dk):0;dust.scale.set(1+dk*2,1+dk,1+dk*2);dust.position.x=-4;dust.userData.tick(t);
    look(c,[2,1.5,11],[-3,-0.5,0]);popIn(ch,t,land+0.3,0.3,'translateX(-50%)')}});
S.i2=flat('i2','linear-gradient(#0a2450 0%,#071733 30%,#02040a 100%)',()=>{
  const box=card('','',`position:absolute;left:0;top:0;width:1920px;height:1080px`);const Y0=140,SC=800/11000;
  box.innerHTML=`<div style="position:absolute;left:0;right:0;top:${Y0}px;height:5px;background:#7fe0f2"></div><div style="position:absolute;left:80px;top:${Y0-46}px;color:#7fe0f2;font-weight:900;font-size:32px">수면</div>
   <div style="position:absolute;left:1080px;top:${Y0}px;width:300px;height:${10935*SC}px;background:linear-gradient(#0d2f5c,#05101f);border-left:3px solid #2a4a70;border-right:3px solid #2a4a70"></div>
   <div style="position:absolute;left:1400px;top:${Y0+10935*SC-30}px;color:#fff;font-weight:900;font-size:34px;white-space:nowrap">챌린저 해연 약 10,935m</div>
   <div class="ev" style="position:absolute;left:1105px;width:250px;height:${8849*SC}px;top:${Y0+10935*SC}px;background:linear-gradient(#e9e4dc,#8b8f99);clip-path:polygon(0 0,100% 0,50% 100%)"></div>
   <div class="el" style="position:absolute;left:640px;color:#fff;font-weight:900;font-size:34px;white-space:nowrap;opacity:0;text-align:right;width:400px">거꾸로 넣은 에베레스트<br>8,849m</div>
   <div class="gap" style="position:absolute;left:1040px;width:380px;top:${Y0+5}px;height:${(10935-8849)*SC-5}px;border:4px dashed #ffd84d;border-radius:10px;opacity:0"></div>
   <div class="gl" style="position:absolute;left:1440px;top:${Y0+50}px;color:#ffd84d;font-weight:900;font-size:40px;white-space:nowrap;opacity:0">아직 약 2,000m 남음</div>`;
  const ev=box.querySelector('.ev'),el=box.querySelector('.el'),gp=box.querySelector('.gap'),gl=box.querySelector('.gl');
  return (t,p)=>{const k=ease(clamp01((t-0.6)/1.6));const top=Y0+10935*SC-8849*SC*k;ev.style.top=top+'px';el.style.top=(top+60)+'px';el.style.opacity=k;
    fadeEl(gp,t,AEND('i2')-0.6,0.3);fadeEl(gl,t,AEND('i2')-0.4,0.3)}});
S.i3=flat('i3','radial-gradient(circle at 50% 40%,#0d1830,#03060d 70%)',()=>{
  const nail=card('','',`position:absolute;left:840px;top:640px;width:240px;height:120px;border-radius:120px 120px 30px 30px;background:linear-gradient(#f6d2c0,#e6b29c);box-shadow:inset 0 -10px 20px rgba(0,0,0,.15)`);
  const wt=card('','1톤+',`position:absolute;left:810px;width:300px;height:220px;background:linear-gradient(#5b6472,#363d48);border-radius:24px 24px 8px 8px;color:#fff;font-weight:900;font-size:90px;display:flex;align-items:center;justify-content:center;clip-path:polygon(18% 0,82% 0,100% 100%,0 100%)`);
  const at=card('big out','수압 약 <span style="color:#ffd84d">1,100기압</span>','top:120px;font-size:100px');const nl=card('lbl','손톱만 한 면적','left:1120px;top:680px');
  return (t,p)=>{const k=clamp01((t-AT('i3')-2.2)/0.5);wt.style.top=lerp(-260,420,k*k)+'px';nail.style.transform=`scaleY(${k>=1?0.92:1})`;popIn(at,t,0.3);popIn(nl,t,AT('i3')+1.8)}});
S.i4=bottom('i4',{},(scene,c,r,{bag})=>{const sub=makeSub({light:80});sub.position.set(-6,0.6,3);scene.add(sub);
  return (t,p)=>{subTick(sub,t);sub.rotation.y=0.9-p*0.9;sub.position.y=0.6+Math.sin(t)*0.05;look(c,[-11,2.5,9],[-1,-1,0])}});
S.i5=bottom('i5',{},(scene,c,r,{bag})=>{const sub=makeSub({light:0});sub.position.set(-6,0.6,3);sub.rotation.y=-0.3;scene.add(sub);
  const spot=new THREE.SpotLight(0xfff3d0,0,30,0.35,0.5,1.0);spot.position.set(-2,4,5);spot.target=bag;scene.add(spot);
  return (t,p)=>{subTick(sub,t);spot.intensity=300*ease(clamp01((t-0.2)/0.6));look(c,[4,1.5,7],[1.5,-1.4,-1])}});
S.i6=bottom('i6',{},(scene,c,r,{bag})=>{const spot=new THREE.SpotLight(0xfff3d0,300,30,0.35,0.5,1.0);spot.position.set(-2,4,5);spot.target=bag;scene.add(spot);
  const tag=card('','',`position:absolute;left:1180px;top:250px;padding:22px 34px;background:rgba(255,255,255,.95);border-radius:24px;font-weight:900;color:#14233a;box-shadow:0 20px 50px rgba(0,0,0,.5)`);
  tag.innerHTML='<div style="font-size:28px;color:#667">사람이 만든 쓰레기 중 가장 깊은 기록</div><div style="font-size:70px;letter-spacing:-2px">수심 10,898m</div><div style="font-size:26px;color:#889">일본 해양연구개발기구 · 심해 영상 30년 치 분석</div>';
  return (t,p)=>{look(c,[3+p,1.4,7.5],[1.2,-1.4,-1]);popIn(tag,t,AEND('i6')-3.5,0.35)}});
S.i7=bottom('i7',{},(scene,c,r,{bag})=>{const spot=new THREE.SpotLight(0xfff3d0,300,30,0.35,0.5,1.0);spot.position.set(-2,4,5);spot.target=bag;scene.add(spot);
  return (t,p)=>{look(c,[2.8,-0.2,1.8+p*0.3],[2.1,-1.0,-0.6])}});
S.i8=bottom('i8',{},(scene,c,r,{bag,amps})=>{const spot=new THREE.SpotLight(0xfff3d0,260,30,0.45,0.5,1.0);spot.position.set(0,4,5);spot.target=bag;scene.add(spot);
  const lab=card('lbl','몸속에서 1970년대 금지 화학물질 검출','left:50%;top:90px;transform:translateX(-50%);background:#ffe1e1;color:#a01818;opacity:0');
  const marks=[];amps.slice(0,6).forEach(x=>{const s=textSprite('!',80,'#ff6b6b',0.006);s.position.copy(x.a.position);s.position.y+=0.6;scene.add(s);marks.push({s,a:x.a})});
  return (t,p)=>{look(c,[2.4,0.4,4.6],[2.2,-1.6,-1.2]);const k=clamp01((t-AT('i8')-3)/0.4);marks.forEach(m=>{m.s.position.set(m.a.position.x,m.a.position.y+0.6+Math.sin(t*4)*0.05,m.a.position.z);m.s.material.opacity=k});popIn(lab,t,AT('i8')+3.2,0.3,'translateX(-50%)')}});
S.i9=flat('i9','radial-gradient(circle at 50% 40%,#2a1414,#070303 70%)',()=>{
  const cd=card('','',`position:absolute;left:50%;top:200px;transform:translateX(-50%);display:flex;gap:60px;align-items:center;font-weight:900;color:#fff`);
  cd.innerHTML='<div style="text-align:center;padding:30px 44px;background:rgba(255,255,255,.1);border-radius:28px"><div style="font-size:32px;color:#f8c">지구에서 가장 깊은 바다</div><div style="font-size:70px">챌린저 해연</div></div><div style="font-size:90px;color:#ff6b6b">≈</div><div style="text-align:center;padding:30px 44px;background:rgba(255,255,255,.1);border-radius:28px"><div style="font-size:32px;color:#f8c">오염 수준</div><div style="font-size:70px">공업 지역 바다</div></div>';
  return (t,p)=>{popIn(cd,t,0.3,0.4,'translateX(-50%)')}});
S.i10=bottom('i10',{},(scene,c,r,{snow})=>{const up=makeSnow(r,1500,[30,40,30],{size:0.14,opacity:0.9,fall:0.6});up.position.set(0,12,-2);scene.add(up);
  const sl=new THREE.SpotLight(0xfff3d0,200,50,0.5,0.6,1);sl.position.set(0,-1,4);const tg=new THREE.Object3D();tg.position.set(0,20,-4);scene.add(tg);sl.target=tg;scene.add(sl);
  return (t,p)=>{up.userData.tick(t);look(c,[0,-1.2,6],[0,10,-4])}});
S.i11=bottom('i11',{},(scene,c,r,{bag})=>{bag.visible=false;
  const w=carcass();w.scale.setScalar(0.5);scene.add(w);const fl=makeSnow(r,600,[6,20,4],{size:0.16,opacity:0.95,fall:2.0});scene.add(fl);
  const b2=makeBag(r);b2.scale.setScalar(1.3);scene.add(b2);const sl=new THREE.PointLight(0xfff0d0,90,40,1);sl.position.set(0,6,8);scene.add(sl);
  const L=['고래도','바다눈도','우리가 버린 것도'].map(s=>card('lbl',s,'left:50%;top:90px;transform:translateX(-50%);opacity:0'));
  const a0=AT('i11'),a1=AEND('i11');const seg=i=>a0+(a1-a0)*[0,0.3,0.58][i];
  return (t,p)=>{const ph=t<seg(1)?0:t<seg(2)?1:2;
    w.visible=ph===0;fl.visible=ph===1;b2.visible=ph===2;
    const lt=t-seg(ph);w.position.set(-6,6.5-lt*3,-2);w.rotation.z=0.3;fl.position.set(0,0,0);fl.userData.tick(t);
    b2.position.set(6,8-Math.min(lt,3.5)*2.6,-1);b2.rotation.set(-0.6+Math.sin(t*2)*0.3,t*0.4,Math.sin(t*1.5)*0.3);b2.userData.tick(t);
    const cx=[-6,0,6][ph];look(c,[cx,1,13],[cx,1,0]);L.forEach((l,i)=>{if(i===ph)popIn(l,t,seg(i)+0.1,0.3,'translateX(-50%)');else l.style.opacity=0})}});
S.i12=bottom('i12',{},(scene,c,r,{bag})=>{const spot=new THREE.SpotLight(0xfff3d0,300,30,0.35,0.5,1.0);spot.position.set(-2,4,5);spot.target=bag;scene.add(spot);
  return (t,p)=>{spot.intensity=300*(1-p*0.6);look(c,[3.6-p*0.5,0.9,6.5-p],[1.6,-1.4,-1])}});
// j 엔딩: 상승
function ascent(si,o,fn){return()=>shot(si,{...o,dease:true},(scene,c,r)=>{
  const sub=makeSub({light:60});sub.rotation.z=0.35;scene.add(sub);
  const snow=makeSnow(r,700,[40,30,30],{size:0.07,opacity:0.5,fall:1.4});scene.add(snow);
  const u=fn(scene,c,r,{sub,snow});return (t,p,d)=>{subTick(sub,t);snow.userData.tick(t);sub.userData.setLight(sunK(d)>0.3?0:1);u(t,p,d)}})}
S.j1=ascent('j1',{d0:10900,d1:7500},(scene,c,r)=>{
  const cd=card('','',`position:absolute;left:100px;top:160px;padding:26px 40px;background:rgba(6,16,34,.75);border:2px solid rgba(160,220,255,.35);border-radius:26px;color:#fff;font-weight:900;font-size:40px;line-height:1.6`);
  cd.innerHTML='<div style="font-size:28px;color:#8fd4ff">1960 ~ 2012년</div><div>챌린저 해연에 간 사람 <span style="color:#ffd84d;font-size:64px">3명</span></div><div class="moon" style="opacity:0">달 위를 걸은 사람 <span style="color:#cfd8e6;font-size:64px">12명</span></div>';
  const mn=cd.querySelector('.moon');
  return (t,p)=>{look(c,[-3,0,10],[0.5,0.5,0]);fadeEl(cd,t,0.4);fadeEl(mn,t,AEND('j1')-2.2)}});
S.j2=ascent('j2',{d0:7500,d1:5500},(scene,c,r)=>{
  const cd=card('','',`position:absolute;left:100px;top:160px;padding:26px 40px;background:rgba(6,16,34,.75);border:2px solid rgba(160,220,255,.35);border-radius:26px;color:#fff;font-weight:900;font-size:40px`);
  return (t,p)=>{const k=ease(clamp01((t-AT('j2')-0.5)/1.6));cd.innerHTML='<div style="font-size:28px;color:#8fd4ff">2022년 기준</div><div>챌린저 해연에 간 사람 <span style="color:#ffd84d;font-size:80px">'+Math.round(3+24*k)+'명</span></div>';look(c,[-3,0,10],[0.5,0.5,0])}});
S.j3=ascent('j3',{d0:5500,d1:2500},(scene,c,r)=>{const gl=makeGlows(r,300,[60,30,40],{size:0.6});gl.position.z=-8;scene.add(gl);
  return (t,p)=>{gl.userData.tick(t,clamp01(p*2));look(c,[-6,-2,12],[0.5,1,0])}});
S.j4=bottom('j4',{noHud:false},(scene,c,r,{bag})=>{const spot=new THREE.SpotLight(0xfff3d0,90,30,0.4,0.6,1.0);spot.position.set(-2,4,5);spot.target=bag;scene.add(spot);
  return (t,p)=>{look(c,[3.5,1.2+p*2,7+p*4],[1.6,-1.4,-1])}});
S.j5=ascent('j5',{d0:2500,d1:600},(scene,c,r)=>{const gl=makeGlows(r,400,[60,30,40],{size:0.7});gl.position.z=-8;scene.add(gl);
  return (t,p)=>{gl.userData.tick(t,1-p*0.7);look(c,[-5,-1.5,11],[0.5,1.5,0])}});
S.j6=ascent('j6',{d0:600,d1:3},(scene,c,r,{sub})=>{
  const sg=new THREE.PlaneGeometry(200,200,40,40);sg.rotateX(Math.PI/2);const sp=sg.attributes.position;
  const surf=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({color:0xbff6ff,transparent:true,opacity:0,side:THREE.DoubleSide}));surf.position.y=14;scene.add(surf);
  const rays=[];for(let i=0;i<14;i++){const L=40;const cc=new THREE.Mesh(new THREE.CylinderGeometry(0.4+r()*0.8,1.6+r()*2,L,8,1,true),new THREE.MeshBasicMaterial({color:0xe8fdff,transparent:true,opacity:0,blending:ADD,depthWrite:false,side:THREE.DoubleSide}));cc.position.set(-20+r()*40,14-L/2,-8-r()*20);cc.rotation.z=0.25;scene.add(cc);rays.push(cc)}
  return (t,p,d)=>{const k=sunK(d);surf.material.opacity=0.55*clamp01((k-0.6)*2.5);rays.forEach(x=>x.material.opacity=0.06*clamp01((k-0.5)*2));
    for(let i=0;i<sp.count;i++){sp.setY(i,Math.sin(sp.getX(i)*0.3+t)*0.3+Math.cos(sp.getZ(i)*0.25+t*0.8)*0.3)}sp.needsUpdate=true;
    const y=ease(p)*11;sub.position.y=y;sub.rotation.z=0.35*(1-ease(p));look(c,[-5,y+0.8,10],[0.5,y+1.2,0])}});
S.end=flat('end','radial-gradient(circle at 50% 40%,#0e2a4d,#02060f 75%)',()=>{
  const a=card('big out','심해 <span style="color:#ffd84d">10,900m</span>','top:300px;font-size:150px;letter-spacing:-5px;opacity:0');
  const b=card('big','구독하고, 다음 탐사를 기다려 주세요','top:520px;font-size:56px;color:#cfe6ff;opacity:0');
  return (t,p)=>{popIn(a,t,0.3,0.4);fadeEl(b,t,1.0,0.6);const f=clamp01((t-DUR('end')+1)/1);a.style.filter=b.style.filter=`brightness(${1-f})`}});
