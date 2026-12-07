// ===== 6. 초심해대 / 7. 꼼치 / 8. 1960 트리에스테 =====
function trench(scene,r,o={}){
  const L=makeWall(r,160,120,o.col??0x3e4048);L.rotation.y=Math.PI/2;L.position.set(-7,-50,0);scene.add(L);
  const R=makeWall(r,160,120,o.col??0x3e4048);R.rotation.y=-Math.PI/2;R.position.set(9,-50,0);scene.add(R);
  return {L,R}}
S.f1=()=>shot('f1',{d0:5800,d1:6100},(scene,c,r)=>{
  const fl=makeFloor(r,80,0x7a7466,{amp:0.25,seg:40});fl.position.set(-40,-2,0);scene.add(fl);
  const cliff=makeWall(r,80,60,0x55565e);cliff.rotation.y=Math.PI/2;cliff.position.set(0,-32,0);scene.add(cliff);
  const amb=new THREE.PointLight(0xcfe6ff,40,60,1.0);amb.position.set(-6,8,6);scene.add(amb);
  const sub=makeSub({light:70});sub.scale.setScalar(0.8);scene.add(sub);
  const snow=makeSnow(r,800,[50,40,40],{size:0.09,opacity:0.6});scene.add(snow);
  const ch=chip('초심해대 · Hadal zone · 수심 6,000m 아래',{top:60});
  return (t,p)=>{subTick(sub,t);snow.userData.tick(t);const k=ease(p);sub.position.set(-8+k*10,1-Math.max(0,k-0.6)*12,0);sub.rotation.z=-0.5*clamp01((k-0.55)*3);
    look(c,[-14,3,16],[0+k*3,-3-k*4,0]);popIn(ch,t,AT('f1')+1.6,0.3,'translateX(-50%)')}});
S.f2=flat('f2','radial-gradient(circle at 50% 45%,#1b1420,#050307 70%)',()=>{
  const a=card('big out','Hadal <span style="font-size:60px;color:#bbb">초심해대</span>','top:300px;font-size:150px;letter-spacing:-4px;opacity:0');
  const ar=card('big','↑','top:470px;font-size:90px;color:#ff8a6b;opacity:0');
  const b=card('big out','Hades <span style="font-size:60px;color:#ffb39e">하데스 · 저승의 신</span>','top:580px;font-size:150px;letter-spacing:-4px;color:#ff8a6b;opacity:0');
  return (t,p)=>{popIn(a,t,0.3);popIn(b,t,AT('f2')+1.3);popIn(ar,t,AT('f2')+1.8)}});
S.f3=()=>shot('f3',{d0:6200,d1:7400},(scene,c,r)=>{
  trench(scene,r);const sub=makeSub({light:80});sub.rotation.z=-0.6;scene.add(sub);
  const amb=new THREE.PointLight(0xaabbe0,25,40,1.0);scene.add(amb);
  const snow=makeSnow(r,600,[14,40,30],{size:0.08,opacity:0.5,fall:-1.0});scene.add(snow);
  return (t,p)=>{subTick(sub,t);const y=-t*1.6;sub.position.set(1,y,0);amb.position.set(1,y+6,6);snow.position.y=y;snow.userData.tick(t);look(c,[1,y+5,14],[1,y-3,0])}});
// g 꼼치
function hadalFloor(scene,r){const fl=makeFloor(r,100,0x55565e,{amp:0.3});fl.position.y=-3;scene.add(fl);return fl}
function snailScene(si,o,fn){return()=>shot(si,{d0:8336,...o},(scene,c,r)=>{hadalFloor(scene,r);
  const sub=makeSub({light:70});sub.position.set(-6,0.4,-1);sub.rotation.y=0.1;scene.add(sub);
  const fishes=[];for(let i=0;i<3;i++){const f=makeSnailfish();f.position.set(3+i*1.8,-0.6+i*0.6,1-i*1.5);f.rotation.y=Math.PI+0.3;f.scale.setScalar(1-i*0.15);scene.add(f);fishes.push(f)}
  const bait=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.6,0.6),lamb(0x8a6a50));bait.position.set(2.2,-2.6,0.5);scene.add(bait);
  for(let i=0;i<14;i++){const a=makeAmphipod(r);a.position.set(1.5+r()*2,-2.4+r()*0.4,r()*1.5-0.3);a.rotation.set(r(),r()*6,0);scene.add(a)}
  const fill=new THREE.PointLight(0xffe6f0,30,20,1.2);fill.position.set(4,2,6);scene.add(fill);
  const snow=makeSnow(r,500,[30,20,20],{size:0.06,opacity:0.45});scene.add(snow);
  const u=fn(scene,c,r,{sub,fishes});return (t,p,d)=>{subTick(sub,t);fishes.forEach(f=>f.userData.tick(t));snow.userData.tick(t);u(t,p,d)}})}
S.g1=snailScene('g1',{d0:8200,d1:8336},(scene,c,r,{fishes})=>(t,p)=>{fishes.forEach((f,i)=>{f.position.x=3+i*1.8+(1-ease(clamp01(t/3)))*8});look(c,[3,0.5,9],[2.5,-0.6,0])});
S.g2=snailScene('g2',{},(scene,c,r,{fishes})=>{
  const fr=card('','',`position:absolute;inset:70px 120px;border:0`);
  fr.innerHTML=['left:0;top:0;border-left:6px solid #fff;border-top:6px solid #fff','right:0;top:0;border-right:6px solid #fff;border-top:6px solid #fff','left:0;bottom:0;border-left:6px solid #fff;border-bottom:6px solid #fff','right:0;bottom:0;border-right:6px solid #fff;border-bottom:6px solid #fff'].map(s=>`<div style="position:absolute;width:90px;height:90px;${s}"></div>`).join('')+
   '<div class="rec" style="position:absolute;left:40px;top:30px;color:#fff;font-weight:900;font-size:40px"><span style="color:#ff4040">●</span> REC</div><div style="position:absolute;left:40px;bottom:200px;color:#fff;font-weight:900;font-size:34px;text-shadow:0 2px 8px #000">이즈-오가사와라 해구 · 2022</div>';
  const rec=fr.querySelector('.rec');
  return (t,p)=>{rec.style.opacity=Math.sin(t*4)>0?1:0.3;look(c,[2.5,0.2,8.5],[2.5,-0.6,0])}});
S.g3=snailScene('g3',{},(scene,c,r,{fishes})=>{
  const lab=['비늘 없음','말랑말랑','반투명'].map((s,i)=>card('lbl',s,`left:${[360,860,1280][i]}px;top:${[260,200,330][i]}px;opacity:0`));const a0=AT('g3'),a1=AEND('g3');
  return (t,p)=>{look(c,[3.6,-0.2,4.2+p*0.4],[3.0,-0.5,0.8]);lab.forEach((l,i)=>popIn(l,t,a0+(a1-a0)*[0.35,0.6,0.82][i],0.3))}});
S.g4=snailScene('g4',{},(scene,c,r,{fishes})=>{
  const ln=card('','',`position:absolute;left:0;right:0;top:640px;height:0;border-top:6px dashed #ff5a5a`);
  const lb=card('lbl','물고기 한계선 ≈ 8,200~8,400m','left:80px;top:560px;background:#ffe1e1;color:#a01818');
  return (t,p)=>{look(c,[3,1.5,10],[2.5,0.5,0]);fadeEl(ln,t,AT('g4')+1);popIn(lb,t,AT('g4')+1.3)}});
S.g5=flat('g5','radial-gradient(circle at 50% 40%,#0d1830,#03060d 70%)',()=>{
  const cd=card('','',`position:absolute;left:50%;top:150px;transform:translateX(-50%);width:1100px;padding:40px 60px;background:rgba(255,255,255,.95);border-radius:34px;font-weight:900;color:#14233a;box-shadow:0 30px 80px rgba(0,0,0,.5)`);
  cd.innerHTML='<div style="font-size:40px">몸속 단백질을 지켜 주는 물질</div><div style="font-size:28px;color:#667;margin-top:6px">깊이 내려갈수록 더 많이 채워야 함</div><div style="margin-top:34px;height:70px;border-radius:35px;background:#e3e8f0;overflow:hidden;position:relative"><div class="fill" style="height:100%;width:0;background:linear-gradient(90deg,#7fd3ff,#ff6b6b);border-radius:35px"></div></div><div style="display:flex;justify-content:space-between;font-size:30px;margin-top:14px;color:#556"><span>수면</span><span class="mx" style="color:#e03b3b;opacity:0">한계 · 더 못 채움</span></div>';
  const f=cd.querySelector('.fill'),mx=cd.querySelector('.mx');
  return (t,p)=>{popIn(cd,t,0.2,0.35,'translateX(-50%)');const k=ease(clamp01((t-AT('g5')-0.6)/(AEND('g5')-AT('g5')-1)));f.style.width=(k*100)+'%';mx.style.opacity=clamp01((k-0.95)*20);cd.style.marginLeft=(k>0.98?Math.sin(t*50)*4:0)+'px'}});
S.g6=snailScene('g6',{d0:8336,d1:8500},(scene,c,r,{fishes,sub})=>{sub.visible=false;
  const ln=card('','',`position:absolute;left:0;right:0;top:640px;height:0;border-top:6px dashed #ff5a5a`);
  const dark=card('','',`position:absolute;left:0;right:0;top:643px;bottom:0;background:linear-gradient(rgba(0,0,0,.2),rgba(0,0,0,.75))`);
  return (t,p)=>{const k=clamp01(t/3);fishes.forEach((f,i)=>{const turn=ease(clamp01((t-1.8-i*0.3)/1));f.rotation.y=Math.PI+0.3-turn*Math.PI*0.9;f.position.y=-0.6+i*0.6-0.4*Math.sin(Math.PI*clamp01(t/3))});look(c,[3,1.5,10],[2.5,0.5,0])}});
// h 트리에스테 1960 (세피아)
function sepia(){renderer.domElement.style.filter='sepia(0.85) contrast(1.1) brightness(1.05)';bgEl.style.filter='sepia(0.9)';
  const fx=document.getElementById('fx');fx.innerHTML='<div style="position:absolute;inset:0;box-shadow:inset 0 0 220px rgba(40,25,10,.85)"></div><div class="scr" style="position:absolute;inset:0;opacity:.18;background-image:repeating-linear-gradient(90deg,rgba(255,240,200,.5) 0 1px,transparent 1px 160px)"></div>';
  const scr=fx.querySelector('.scr');return t=>{scr.style.backgroundPosition=`${Math.floor(t*30)*53%400}px 0`;fx.style.opacity=1}}
function trieste(si,o,fn){return()=>{const up=shot(si,{d0:o.d0??9400,d1:o.d1,noHud:o.noHud},(scene,c,r)=>{
  const tr=makeTrieste();scene.add(tr);const l=new THREE.PointLight(0xffe2b0,60,50,1);l.position.set(6,6,10);scene.add(l);
  const snow=makeSnow(r,600,[40,30,30],{size:0.08,opacity:0.5});scene.add(snow);
  const u=fn(scene,c,r,{tr,l});return (t,p,d)=>{snow.userData.tick(t);u(t,p,d)}});const sp=sepia();
  const yr=div('lbl','1960년 1월 23일');yr.style.cssText+='left:80px;top:60px;background:#f3e4c4';
  return t=>{sp(t);up(t)}}}
S.h1=()=>{const sp=sepia();bgEl.style.background='radial-gradient(circle,#3a2c1c,#120c06)';
  const y=card('big out','','top:300px;font-size:220px;letter-spacing:-8px');
  return t=>{renderer.render(EMPTY,ECAM);sp(t);const k=ease(clamp01((t-0.3)/2.2));y.textContent=Math.round(2026-66*k);caption('h1',t)}};
S.h2=trieste('h2',{d0:0,d1:300,noHud:false},(scene,c,r,{tr})=>{
  const n=card('lbl','돈 월시 · 자크 피카르','left:50%;top:150px;transform:translateX(-50%);opacity:0;background:#f3e4c4');
  return (t,p)=>{tr.position.y=-t*0.4;tr.rotation.y=0.35;look(c,[10,-t*0.4,15],[0,-t*0.4,0]);popIn(n,t,AT('h2')+3,0.3,'translateX(-50%)')}});
S.h3=trieste('h3',{d0:300,d1:9000},(scene,c,r,{tr})=>{
  const ck=card('','',`position:absolute;left:80px;top:150px;padding:18px 34px;background:#f3e4c4;border-radius:22px;font-weight:900;color:#3a2a10;font-size:64px`);
  return (t,p)=>{const k=ease(p);const m=Math.round(k*288);ck.textContent='하강 '+Math.floor(m/60)+'시간 '+String(m%60).padStart(2,'0')+'분';tr.position.y=0;tr.rotation.y=0.35+t*0.05;look(c,[10,-1,14],[0,0,0])}});
S.h4=trieste('h4',{d0:9400},(scene,c,r,{tr})=>(t,p)=>{tr.rotation.y=0.6;look(c,[7-p,-2,11],[0,-1.5,0])});
S.h5=trieste('h5',{d0:9400},(scene,c,r,{tr})=>{
  const fl=card('','',`position:absolute;inset:0;background:#fff;opacity:0`);
  const cr=card('','',`position:absolute;inset:0;opacity:0`);
  cr.innerHTML='<svg width="1920" height="1080" viewBox="0 0 1920 1080"><g stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"><path d="M960 520 L1080 400 L1150 420 L1300 260"/><path d="M960 520 L860 380 L820 300 L700 210"/><path d="M960 520 L1100 600 L1260 640 L1400 760"/><path d="M960 520 L900 660 L780 720 L640 860"/><path d="M1080 400 L1120 330"/><path d="M1100 600 L1180 700"/><path d="M860 380 L760 400"/></g></svg>';
  const bang=AT('h5')+0.25;
  return (t,p)=>{const dt=t-bang;fl.style.opacity=dt>0?Math.max(0,0.8-dt*2.5):0;cr.style.opacity=dt>0?Math.max(0.0,1-Math.max(0,dt-2.5)/1.2):0;
    const sh=dt>0&&dt<0.6?(1-dt/0.6)*0.5:0;look(c,[1.6+Math.sin(t*70)*sh,-2.9+Math.cos(t*63)*sh,3.2],[3,-2.8,0])}});
S.h6=trieste('h6',{d0:9400,d1:10600},(scene,c,r,{tr})=>(t,p)=>{tr.position.y=-t*0.3;look(c,[10,-t*0.3+1,15],[0,-t*0.3-1,0])});
S.h7=trieste('h7',{d0:10900},(scene,c,r,{tr})=>{
  const fl=makeFloor(r,80,0x8a7a62,{amp:0.2});fl.position.y=-4.2;scene.add(fl);tr.position.y=0;
  const cloud=makeSnow(r,700,[16,4,10],{size:0.5,opacity:0.5,color:0xd8c8a8,fall:-0.05});cloud.position.set(0,-3.2,0);scene.add(cloud);
  const ff=makeFlatfish();ff.position.set(2,-3.7,2);scene.add(ff);
  return (t,p)=>{cloud.userData.tick(t);const k=clamp01(t/2.5);cloud.material.opacity=0.55*(0.6+0.4*k);const ft=t-AT('h7')-2.5;ff.position.set(2+Math.max(0,ft)*1.4,-3.7,2+Math.max(0,ft)*0.6);ff.visible=ft>-0.5;
    look(c,[6,-1.5,11],[1.5,-3.3,0])}});
S.h8=flat('h8','radial-gradient(circle,#3a2c1c,#120c06)',()=>{const sp=sepia();
  const box=card('','',`position:absolute;left:360px;top:110px;width:1200px;height:700px`);
  box.innerHTML='<div style="position:absolute;left:0;right:0;top:0;border-top:4px solid #f3e4c4"></div><div style="position:absolute;left:0;top:10px;color:#f3e4c4;font-weight:900;font-size:30px">수면</div>'+
   '<div class="b1" style="position:absolute;left:300px;top:4px;width:160px;height:0;background:#e8c48a;border-radius:0 0 14px 14px"></div><div class="l1" style="position:absolute;left:230px;width:300px;text-align:center;color:#fff;font-weight:900;font-size:36px;opacity:0">물고기 한계<br>≈ 8,400m</div>'+
   '<div class="b2" style="position:absolute;left:740px;top:4px;width:160px;height:0;background:#f3e4c4;border-radius:0 0 14px 14px"></div><div class="l2" style="position:absolute;left:670px;width:300px;text-align:center;color:#fff;font-weight:900;font-size:36px;opacity:0">피카르의 목격<br>≈ 10,900m</div>';
  const SC=560/10900;const g=c=>box.querySelector(c);
  return (t,p)=>{sp(t);const k1=ease(clamp01((t-0.3)/0.9)),k2=ease(clamp01((t-AT('h8')-0.2)/1.0));
    g('.b1').style.height=8400*SC*k1+'px';g('.l1').style.top=(16+8400*SC*k1)+'px';g('.l1').style.opacity=clamp01(k1*3-2);
    g('.b2').style.height=10900*SC*k2+'px';g('.l2').style.top=(16+10900*SC*k2)+'px';g('.l2').style.opacity=clamp01(k2*3-2)}});
S.h9=trieste('h9',{d0:10900},(scene,c,r,{tr})=>{tr.visible=false;
  const fl=makeFloor(r,80,0x8a7a62,{amp:0.2});fl.position.y=-2;scene.add(fl);
  const ff=makeFlatfish();ff.traverse(m=>{if(m.material)m.material=lamb(0x2e241a)});ff.position.set(-3,-1.3,0);ff.rotation.x=0.5;ff.scale.setScalar(1.6);scene.add(ff);const cu=makeCucumber(r);cu.position.set(3,-2,0);cu.scale.setScalar(2.2);scene.add(cu);
  const l1=card('lbl','넙치?','left:560px;top:300px;opacity:0;background:#f3e4c4'),l2=card('lbl','해삼?','left:1180px;top:300px;opacity:0;background:#f3e4c4'),l3=card('lbl','흙먼지 착각?','left:50%;top:150px;transform:translateX(-50%);opacity:0;background:#f3e4c4');
  const a0=AT('h9'),a1=AEND('h9');
  return (t,p)=>{look(c,[0,2,10],[0,-1.2,0]);popIn(l1,t,a0+(a1-a0)*0.45);popIn(l2,t,a0+(a1-a0)*0.58);popIn(l3,t,a0+(a1-a0)*0.8,0.3,'translateX(-50%)')}});
S.h10=flat('h10','radial-gradient(circle,#3a2c1c,#120c06)',()=>{const sp=sepia();
  const ph=card('','',`position:absolute;left:50%;top:140px;width:760px;height:520px;margin-left:-380px;background:#e9dcc0;padding:26px 26px 90px;box-sizing:border-box;box-shadow:0 30px 70px rgba(0,0,0,.6);transform:rotate(-3deg)`);
  ph.innerHTML='<div style="width:100%;height:100%;background:radial-gradient(circle at 50% 60%,#6b5a44,#2a2016);position:relative;overflow:hidden"><div style="position:absolute;left:45%;top:62%;width:150px;height:60px;border-radius:50%;background:#1a140e;filter:blur(6px)"></div><div style="position:absolute;inset:0;font-size:220px;color:rgba(255,240,210,.35);font-weight:900;display:flex;align-items:center;justify-content:center">?</div></div><div style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font-weight:900;font-size:34px;color:#3a2a10">1960.1.23 · 챌린저 해연</div>';
  const st=card('','미해결',`position:absolute;left:1180px;top:520px;padding:10px 30px;border:8px solid #c0392b;color:#c0392b;font-weight:900;font-size:80px;border-radius:14px;transform:rotate(-12deg);opacity:0`);
  return (t,p)=>{sp(t);fadeEl(ph,t,0.2,0.6);const a=AEND('h10')-1.2;popIn(st,t,a,0.25,'rotate(-12deg)');ph.style.filter=`brightness(${1-clamp01((t-DUR('h10')+1.2)/1.2)*0.7})`}});
