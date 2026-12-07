// ===== 3. 향유고래 / 4. 타이타닉 / 5. 심해 평원 =====
// c1 고래가 옆을 지나 내려감
S.c1=()=>shot('c1',{d0:2250},(scene,c,r)=>{
  const sub=makeSub({light:45});sub.position.set(3,-1.5,4);sub.rotation.y=-0.3;scene.add(sub);
  const wh=makeSpermWhale();wh.scale.setScalar(1.3);wh.rotation.set(0,0.3,-1.15);scene.add(wh);
  const wl=new THREE.PointLight(0xb7d2ff,140,45,1.0);wl.position.set(2,8,8);scene.add(wl);
  const snow=makeSnow(r,600,[40,40,30],{size:0.07,opacity:0.5});scene.add(snow);
  return (t,p)=>{subTick(sub,t);wh.userData.tick(t);snow.userData.tick(t);const k=t/DUR('c1');wh.position.set(-3+k*1.5,16-k*24,-1);look(c,[7,-1,17],[-1,0.5,0])}});
// c2 숨 한 번 참고
S.c2=()=>shot('c2',{d0:2250},(scene,c,r)=>{
  const wh=makeSpermWhale();wh.scale.setScalar(1.2);wh.rotation.set(0,0,-0.35);scene.add(wh);
  const wl=new THREE.PointLight(0xb7d2ff,160,45,1.0);wl.position.set(0,7,10);scene.add(wl);
  const snow=makeSnow(r,700,[50,30,30],{size:0.07,opacity:0.5});scene.add(snow);
  const ch=chip('공기로 숨 쉬는 포유류 · 숨 한 번 참고 잠수',{top:60});
  return (t,p)=>{wh.userData.tick(t);snow.userData.tick(t);wh.position.set(-2+p*4,1-p*1.5,0);look(c,[p*4-1,0,19],[p*4-1,-0.5,0]);popIn(ch,t,0.5,0.3,'translateX(-50%)')}});
// c3 대왕오징어 사냥
S.c3=()=>shot('c3',{d0:2250},(scene,c,r)=>{
  const sq=makeSquid();sq.position.set(3,0,0);sq.rotation.y=Math.PI;scene.add(sq);
  const sl=new THREE.SpotLight(0xfff0d0,220,40,0.5,0.6,1.1);sl.position.set(-6,4,10);sl.target=sq;scene.add(sl);
  const wh=makeSpermWhale();wh.scale.setScalar(1.4);scene.add(wh);
  const snow=makeSnow(r,600,[50,30,30],{size:0.07,opacity:0.45});scene.add(snow);
  const ch=chip('먹잇감: 대왕오징어',{top:60});
  return (t,p)=>{sq.userData.tick(t);wh.userData.tick(t);snow.userData.tick(t);wh.position.set(-26+p*14,0.5,-6);wh.rotation.y=0.1;look(c,[1,1,14],[0,0,-1]);popIn(ch,t,AT('c3')+1.6,0.3,'translateX(-50%)')}});
// c4~c6 잠수 깊이 비교 차트
function diveChart(si,mode){return flat(si,'linear-gradient(#0a2450 0%,#071733 40%,#03070f 100%)',()=>{
  const box=card('','',`position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:500px 150px`);
  const sea=document.createElement('div');sea.style.cssText='position:absolute;left:0;right:0;top:150px;height:5px;background:#7fe0f2';box.appendChild(sea);
  const sl=document.createElement('div');sl.style.cssText='position:absolute;left:60px;top:105px;color:#7fe0f2;font-weight:900;font-size:30px';sl.textContent='수면 0m';box.appendChild(sl);
  const SC=620/3000;const B=[['사람(맨몸)',253,'#ffd84d',460],['향유고래',2250,'#9fb8e8',900],['민부리고래',2992,'#c7b3ff',1340]];const bars=[];
  for(let i=0;i<=3;i++){const g=document.createElement('div');g.style.cssText=`position:absolute;left:160px;right:160px;top:${150+i*1000*SC}px;border-top:2px dashed rgba(255,255,255,.12)`;box.appendChild(g);const gl=document.createElement('div');gl.style.cssText=`position:absolute;left:60px;top:${135+i*1000*SC}px;color:rgba(255,255,255,.45);font-weight:900;font-size:26px`;gl.textContent=i?i*1000+'m':'';box.appendChild(gl)}
  B.forEach(([n,d,col,x])=>{const b=document.createElement('div');b.style.cssText=`position:absolute;left:${x}px;top:155px;width:150px;height:0;background:linear-gradient(${col},${col}88);border-radius:0 0 18px 18px`;box.appendChild(b);
    const l=document.createElement('div');l.style.cssText=`position:absolute;left:${x-60}px;width:270px;text-align:center;color:#fff;font-weight:900;font-size:38px;white-space:nowrap;opacity:0`;l.innerHTML=`${n}<br><span style="color:${col}">약 ${d.toLocaleString()}m</span>`;box.appendChild(l);bars.push({b,l,d})});
  return (t,p)=>{
    const show=(i,t0)=>{const k=ease(clamp01((t-t0)/0.9));bars[i].b.style.height=bars[i].d*SC*k+'px';bars[i].l.style.top=(165+bars[i].d*SC*k)+'px';bars[i].l.style.opacity=clamp01((t-t0-0.6)/0.3)};
    if(mode===0){show(1,0.2);show(2,AT(si)+1.0)}else{show(1,-5);show(2,-5)}
    if(mode>=1)show(0,mode===1?AT(si)+0.6:-5);
    if(mode===2){const k=ease(clamp01((t-AT(si)-0.4)/1.2));box.style.transform=`scale(${1+k*1.6})`}
  }})}
S.c4=diveChart('c4',0);S.c5=diveChart('c5',1);S.c6=diveChart('c6',2);
// d 타이타닉 공용
function titanic(si,o,fn){return()=>shot(si,{d0:3800,...o},(scene,c,r)=>{
  const fl=makeFloor(r,140,0x6e665a,{amp:0.4});fl.position.y=-4;scene.add(fl);
  const bow=makeBow(r);bow.position.set(0,-4.6,0);bow.rotation.y=-0.25;bow.rotation.z=0.06;scene.add(bow);
  const fill=new THREE.PointLight(0xffe2b8,0,45,1.0);fill.position.set(-6,7,9);scene.add(fill);
  const snow=makeSnow(r,700,[50,30,40],{size:0.07,opacity:0.45});scene.add(snow);
  const sub=makeSub({light:90});sub.scale.setScalar(0.75);scene.add(sub);
  const u=fn(scene,c,r,{bow,fill,sub,snow});
  return (t,p,d)=>{subTick(sub,t);snow.userData.tick(t);u(t,p,d)}})}
S.d1=titanic('d1',{},(scene,c,r,{fill,sub})=>{sub.position.set(-8,6.5,-2);sub.rotation.y=-0.35;sub.scale.setScalar(0.55);
  return (t,p)=>{fill.intensity=160*ease(clamp01((t-0.4)/1.6));sub.position.x=-8+p*3;look(c,[-16+p*2,1.5+p,9],[3,0.5,0])}});
S.d2=titanic('d2',{},(scene,c,r,{fill,sub})=>{fill.intensity=160;sub.position.set(-4,6,-7);sub.rotation.set(0,0.3,-0.2);
  const ch=chip('1912년 침몰 · 수심 약 3,800m',{top:60});
  return (t,p)=>{const a=-0.9+p*0.7;look(c,[Math.cos(a)*18+4,3,Math.sin(a)*-18+2],[4,0.5,0]);popIn(ch,t,0.6,0.3,'translateX(-50%)')}});
S.d3=titanic('d3',{},(scene,c,r,{fill,sub})=>{fill.intensity=170;fill.position.set(2,3,8);sub.visible=false;
  const ch=chip('러스티클 · 녹 고드름',{top:60});
  return (t,p)=>{look(c,[1+p*1.5,0.2,9.5],[5+p*1.5,-0.4,1]);popIn(ch,t,AT('d3')+1.4,0.3,'translateX(-50%)')}});
S.d4=titanic('d4',{},(scene,c,r,{fill,sub,bow})=>{fill.intensity=170;fill.position.set(2,3,8);sub.visible=false;
  const ch=chip('철을 먹는 박테리아 · 2010년 신종으로 발표',{top:60});
  const dust=makeSnow(r,300,[3,3,1],{size:0.09,opacity:0,color:0xd9824a,fall:0.6});dust.position.set(5,0.2,1.8);scene.add(dust);
  const rs=bow.children.filter(m=>m.geometry&&m.geometry.type==='ConeGeometry');
  return (t,p)=>{look(c,[2.5,0.0,9],[6,-0.6,1]);const k=clamp01((t-AT('d4')-0.5)/3);
    rs.forEach((m,i)=>{if(i%3===0){m.scale.setScalar(Math.max(0.05,1-k*(0.6+(i%7)/10)))}});dust.material.opacity=0.8*Math.sin(Math.PI*clamp01(k*1.2));dust.userData.tick(t);popIn(ch,t,0.5,0.3,'translateX(-50%)')}});
S.d5=titanic('d5',{},(scene,c,r,{fill,sub})=>{sub.rotation.y=Math.PI*0.9;
  return (t,p)=>{fill.intensity=160*(1-ease(clamp01((t-1)/(DUR('d5')-2))));sub.position.set(-6+p*14,4+p*3,4-p*6);look(c,[-15,2,10],[3,1,0])}});
// e 심해 평원 공용
function plain(si,o,fn){return()=>shot(si,{d0:4000,...o},(scene,c,r)=>{
  const fl=makeFloor(r,200,0x8a8170,{amp:0.25,jit:0.2});fl.position.y=-2;scene.add(fl);
  for(let i=0;i<30;i++){const k=makeRock(r,0.2+r()*0.4,0x6f6a60);k.position.set((r()-0.5)*60,-1.9,-r()*50+10);scene.add(k)}
  const amb=new THREE.PointLight(0xcfe6ff,o.amb??50,60,1.0);amb.position.set(2,9,6);scene.add(amb);
  const snow=makeSnow(r,o.snowN??1400,[50,30,40],{size:o.snowS??0.11,opacity:0.8,fall:0.4});snow.position.y=6;scene.add(snow);
  const u=fn(scene,c,r,{amb,snow});return (t,p,d)=>{snow.userData.tick(t+3);u(t,p,d)}})}
S.e1=plain('e1',{d0:3900,d1:4000},(scene,c,r)=>{const sub=makeSub({light:60});sub.scale.setScalar(0.8);scene.add(sub);
  return (t,p)=>{subTick(sub,t);sub.position.set(-8+p*10,1.5,2);look(c,[-12+p*6,3.5,14],[0+p*6,0,-4])}});
S.e2=plain('e2',{snowN:2600,snowS:0.15},(scene,c,r)=>{return (t,p)=>{look(c,[0,-1,8],[0,6+p*2,-6])}});
S.e3=plain('e3',{snowN:600},(scene,c,r)=>{
  const fl=[];for(let i=0;i<3;i++){const g=new THREE.Group();for(let j=0;j<14;j++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(0.06+r()*0.08,0),lamb(pick(r,[0xe8e2d4,0xd8cfb8,0xf2efe6,0xb8ad96])));m.position.set((r()-0.5)*0.5,(r()-0.5)*0.5,(r()-0.5)*0.5);g.add(m)}g.position.set(-2.4+i*2.4,1.5,2);scene.add(g);fl.push(g)}
  const lab=['죽은 플랑크톤','껍데기','그리고… 똥'].map((s,i)=>card('lbl',s,`left:${[430,860,1270][i]}px;top:640px;opacity:0`));
  const a0=AT('e3'),a1=AEND('e3');
  return (t,p)=>{fl.forEach((g,i)=>{g.position.y=1.5-t*0.15;g.rotation.y=t*0.4+i});look(c,[0,1.2,7],[0,1,0]);lab.forEach((l,i)=>popIn(l,t,a0+(a1-a0)*[0.45,0.65,0.8][i],0.3))}});
S.e4=plain('e4',{},(scene,c,r)=>{const cs=[];for(let i=0;i<9;i++){const k=makeCucumber(r);k.position.set(-4+r()*8,-2,-2+r()*4);k.rotation.y=r()*6;scene.add(k);cs.push(k)}
  const fs=[];for(let i=0;i<6;i++){const f=makeRock(r,0.12,0xd8cfb8);scene.add(f);fs.push({f,x:-3+r()*6,z:-1+r()*2,o:r()})}
  return (t,p)=>{cs.forEach((k,i)=>{k.position.x+=Math.sin(t+i)*0.002;k.scale.y=1+0.05*Math.sin(t*3+i)});fs.forEach(o=>{const y=6-((t*0.8+o.o*8)%8);o.f.position.set(o.x,Math.max(-1.95,y),o.z)});look(c,[0,1.5,8],[0,-1.4,0])}});
function carcass(){const w=makeSpermWhale();w.traverse(m=>{if(m.material&&m.material.color){m.material=m.material.clone();m.material.color.multiplyScalar(0.8)}});w.rotation.x=Math.PI;return w}
S.e5=plain('e5',{amb:70},(scene,c,r)=>{const w=carcass();w.scale.setScalar(1.1);scene.add(w);
  const dust=makeSnow(r,400,[16,2,8],{size:0.3,opacity:0,color:0xb8ad96,fall:-0.05});dust.position.y=-1.4;scene.add(dust);
  const land=AT('e5')+AEND('e5')*0.0+ (AEND('e5')-AT('e5'))*0.75;
  return (t,p)=>{const k=clamp01(t/land);w.position.set(0,lerp(14,-0.6,ease(k)),-2);w.rotation.z=0.1*Math.sin(t*0.5)*(1-k);const dk=clamp01((t-land)/2);dust.material.opacity=dk>0?0.5*(1-dk):0;dust.scale.set(1+dk*2,1+dk,1+dk*2);dust.userData.tick(t);
    const sh=t>land&&t<land+0.25?Math.sin(t*90)*0.08:0;look(c,[sh,2,18],[0,1.5+(1-ease(k))*4,0])}});
S.e6=plain('e6',{amb:70},(scene,c,r)=>{const w=carcass();w.scale.setScalar(1.1);w.position.set(0,-0.6,-2);scene.add(w);
  const st=card('','',`position:absolute;left:50%;top:110px;transform:translateX(-50%);display:flex;align-items:center;gap:40px;padding:28px 50px;background:rgba(255,255,255,.95);border-radius:30px;font-weight:900;color:#14233a;box-shadow:0 30px 70px rgba(0,0,0,.4)`);
  st.innerHTML='<div style="text-align:center"><div style="font-size:30px;color:#667">고래 한 마리</div><div style="font-size:72px">40톤</div></div><div style="font-size:72px;color:#ffb300">=</div><div style="text-align:center"><div style="font-size:30px;color:#667">바다눈으로 치면</div><div style="font-size:72px"><span class="yr">0</span>년 치</div></div>';
  const yr=st.querySelector('.yr');
  return (t,p)=>{look(c,[0,3,16],[0,0,0]);popIn(st,t,0.4,0.35,'translateX(-50%)');const k=ease(clamp01((t-AT('e6')-1)/(AEND('e6')-AT('e6')-1)));yr.textContent='약 '+Math.round(2000*k).toLocaleString()}});
function fallSite(scene,r,flesh){const g=new THREE.Group();scene.add(g);const wf=makeWhaleFall(r);g.add(wf);const w=carcass();w.scale.setScalar(1.05);w.position.set(0.5,1.0,0);w.rotation.y=Math.PI;g.add(w);
  const sh=makeShark();sh.scale.setScalar(0.7);scene.add(sh);g.position.set(0,-2,0);g.rotation.y=0.3;
  const worms=[];for(let i=0;i<60;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.04,0.35,5),lamb(pick(r,[0xff7fa0,0xff9fbf,0xe86a8a])));m.geometry.translate(0,0.17,0);m.position.set(-5+r()*12,0.25+r()*0.3,(r()-0.5)*1.6);g.add(m);worms.push(m)}
  return {g,wf,w,sh,worms}}
S.e7=plain('e7',{amb:80},(scene,c,r)=>{const F=fallSite(scene,r);
  const lab=['청소부 상어','갑각류','뼈 먹는 벌레'].map((s,i)=>card('lbl',s,`left:${[300,820,1300][i]}px;top:${[260,560,470][i]}px;opacity:0`));
  const a0=AT('e7'),a1=AEND('e7');
  return (t,p)=>{F.wf.userData.tick(t);F.sh.userData.tick(t);const a=t*0.35;F.sh.position.set(Math.cos(a)*7,1.5,Math.sin(a)*4);F.sh.rotation.y=-a-Math.PI/2;
    F.worms.forEach((m,i)=>m.rotation.z=Math.sin(t*3+i)*0.3);look(c,[-2,4,15],[0,-0.5,0]);lab.forEach((l,i)=>popIn(l,t,a0+(a1-a0)*[0.5,0.68,0.82][i],0.3))}});
S.e8=plain('e8',{amb:80},(scene,c,r)=>{const F=fallSite(scene,r);
  const cnt=card('','',`position:absolute;left:50%;top:70px;transform:translateX(-50%);padding:14px 44px;background:rgba(6,16,34,.75);border:2px solid rgba(160,220,255,.35);border-radius:24px;color:#fff;font-weight:900;font-size:58px`);
  return (t,p)=>{const k=ease(clamp01((t-0.3)/(DUR('e8')-1)));F.w.scale.set(1.05*(1-k*0.15),1.05*(1-k*0.85),1.05*(1-k*0.6));F.w.position.y=1.0-k*0.9;F.w.visible=k<0.97;
    F.worms.forEach((m,i)=>m.scale.setScalar(0.3+k*1.2));F.sh.visible=k<0.4;F.sh.position.set(-4+t,1.5,2);F.wf.userData.tick(t);
    const yrs=k<0.15?'1개월':k<0.35?'1년':k<0.6?'10년':k<0.85?'30년':'50년';cnt.innerHTML='고래가 내려온 지 <span style="color:#ffd84d">'+yrs+'</span>';look(c,[-2,4,15],[0,-0.5,0])}});
S.e9=plain('e9',{amb:60},(scene,c,r)=>{const F=fallSite(scene,r);F.w.visible=false;F.worms.forEach(m=>m.scale.setScalar(1.5));
  const gl=makeGlows(r,120,[20,4,10],{size:0.4,cols:['rgba(140,255,220,1)','rgba(120,200,255,1)']});gl.position.y=0;scene.add(gl);
  return (t,p)=>{F.wf.userData.tick(t);F.sh.userData.tick(t);const a=t*0.3;F.sh.position.set(Math.cos(a)*7,1.5,Math.sin(a)*4);F.sh.rotation.y=-a-Math.PI/2;gl.userData.tick(t,1);const k=ease(p);look(c,[-2-k*6,4+k*8,15+k*12],[0,-1,0])}});
