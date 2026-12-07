// ===== 0. 오프닝 / 1. 200m / 2. 1,000m =====
const EMPTY=new THREE.Scene();const ECAM=cam();
function flat(si,bg,build){return()=>{bgEl.style.background=bg;const upd=build();return t=>{renderer.render(EMPTY,ECAM);upd(t,P(si,t));caption(si,t)}}}
// o1 달 지도
S.o1=flat('o1','radial-gradient(circle at 50% 45%,#1d2540,#070a14 70%)',()=>{
  const moon=card('','',`position:absolute;left:660px;top:150px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle at 38% 35%,#f2f0e8,#c9c6bc 55%,#8e8b84);box-shadow:0 0 120px rgba(220,230,255,.35);overflow:hidden`);
  const cr=[[150,170,70],[380,120,46],[300,350,90],[460,330,40],[120,420,55],[420,470,60],[230,250,30]];
  cr.forEach(([x,y,s])=>{const c=document.createElement('div');c.style.cssText=`position:absolute;left:${x-s/2}px;top:${y-s/2}px;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 60% 60%,#d6d3ca,#a9a69e)`;moon.appendChild(c)});
  const grid=document.createElement('div');grid.style.cssText='position:absolute;inset:0;background-image:linear-gradient(rgba(120,220,255,.55) 2px,transparent 2px),linear-gradient(90deg,rgba(120,220,255,.55) 2px,transparent 2px);background-size:50px 50px';moon.appendChild(grid);
  const lab=card('lbl','달 표면 지도 <span style="color:#1f9d55">✔ 정밀</span>','left:50%;top:800px;transform:translateX(-50%)');
  return (t,p)=>{grid.style.clipPath=`inset(0 ${100-clamp01((t-0.8)/3)*100}% 0 0)`;moon.style.transform=`scale(${1+p*0.05})`;popIn(lab,t,3.4,0.35,'translateX(-50%)')}});
// o2 해저 지도 30% 미만
S.o2=flat('o2','linear-gradient(#0b1a33,#050b18)',()=>{
  const box=card('','',`position:absolute;left:260px;top:120px;width:1400px;height:640px;border-radius:30px;background:#0e2a4d;box-shadow:0 30px 80px rgba(0,0,0,.5);overflow:hidden`);
  const C=28,R=12,cells=[];const rr=rng(7);
  for(let j=0;j<R;j++)for(let i=0;i<C;i++){const c=document.createElement('div');c.style.cssText=`position:absolute;left:${i*50}px;top:${j*53.3}px;width:49px;height:52px;background:#17406f;transition:none`;box.appendChild(c);cells.push({c,o:rr()})}
  cells.sort((a,b)=>a.o-b.o);
  const ttl=card('lbl','해저 지도 (현대 기준)','left:50%;top:40px;transform:translateX(-50%)');
  const num=card('big out','','top:790px;font-size:96px');
  return (t,p)=>{const k=clamp01((t-0.5)/(AEND('o2')-1.2));const n=Math.floor(cells.length*0.27*k);
    cells.forEach((x,i)=>x.c.style.background=i<n?'#7fe0f2':'#17406f');
    num.innerHTML=`<span style="color:#7fe0f2">${Math.round(27*k)}%</span> <span style="font-size:64px">완성 · 아직 30% 미만</span>`;num.style.opacity=clamp01(t/0.3)}});
// o3 아래를 내려다보면 — 미지의 70%
S.o3=()=>shot('o3',{d0:20,noHud:true},(scene,c,r)=>{
  const deep=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshBasicMaterial({color:0x020610}));deep.rotation.x=-Math.PI/2;deep.position.y=-60;scene.add(deep);
  const snow=makeSnow(r,700,[40,60,40],{size:0.12,opacity:0.5,fall:0.15});snow.position.y=-20;scene.add(snow);
  const qs=['?','?','?','?','?'].map((q,i)=>{const s=textSprite(q,120,'#cfe6ff',0.02);s.position.set(-8+i*4+r()*2,-18-r()*20,-6+r()*8);scene.add(s);return s});
  const sub=makeSub({lightOff:true});sub.scale.setScalar(0.6);sub.position.set(0,-2,0);scene.add(sub);
  const lbl=card('lbl','나머지 70%는?','left:50%;top:70px;transform:translateX(-50%)');
  return (t,p)=>{snow.userData.tick(t);subTick(sub,t);look(c,[0,8-p*3,10],[0,-14-p*4,0]);
    qs.forEach((s,i)=>{const k=clamp01((t-1.0-i*0.6)/0.6);s.material.opacity=k*(0.5+0.3*Math.sin(t*2+i));s.position.y+=Math.sin(t+i)*0.003});
    popIn(lbl,t,0.6,0.3,'translateX(-50%)')};
});
// o4 타이틀
S.o4=()=>{const u=shot('o4',{d0:6},(scene,c,r)=>{
  const sg=new THREE.PlaneGeometry(200,200,40,40);sg.rotateX(Math.PI/2);const sp=sg.attributes.position;
  const surf=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({color:0xbff6ff,transparent:true,opacity:0.55,side:THREE.DoubleSide}));surf.position.y=6;scene.add(surf);
  for(let i=0;i<14;i++){const L=40;const cc=new THREE.Mesh(new THREE.CylinderGeometry(0.4+r()*0.8,1.6+r()*2,L,8,1,true),new THREE.MeshBasicMaterial({color:0xe8fdff,transparent:true,opacity:0.06,blending:ADD,depthWrite:false,side:THREE.DoubleSide}));cc.position.set(-20+r()*40,6-L/2,-10-r()*25);cc.rotation.z=0.25;scene.add(cc)}
  const sub=makeSub({lightOff:true});sub.rotation.y=-0.35;scene.add(sub);
  const snow=makeSnow(r,500,[40,20,30],{size:0.08,opacity:0.5,fall:0.05});snow.position.z=-5;scene.add(snow);
  const fish=[];for(let i=0;i<30;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.5,5),lamb(0xcfe8f5));f.rotation.z=Math.PI/2;f.position.set(-16+r()*12,1+r()*4,-8-r()*6);scene.add(f);fish.push(f)}
  const t1=card('big out','심해 <span style="color:#ffd84d">10,900m</span>까지 내려가면','top:250px;font-size:92px;letter-spacing:-2px;opacity:0');
  const t2=card('big out','실제로 보이는 것들','top:380px;font-size:150px;letter-spacing:-6px;opacity:0');
  return (t,p)=>{subTick(sub,t);snow.userData.tick(t);fish.forEach(f=>f.position.x+=0.025);
    for(let i=0;i<sp.count;i++){sp.setY(i,Math.sin(sp.getX(i)*0.3+t)*0.3+Math.cos(sp.getZ(i)*0.25+t*0.8)*0.3)}sp.needsUpdate=true;
    sub.position.y=Math.sin(t*1.2)*0.1;look(c,[-5-p*0.8,0.4,9.5-p*0.6],[0.5,0.9,0]);
    popIn(t1,t,0.15,0.35);popIn(t2,t,0.5,0.45)}});
  return t=>u(t)};
// o5 잠수 시작
S.o5=()=>shot('o5',{d0:6,d1:40,dease:true},(scene,c,r)=>{
  const sub=makeSub({lightOff:true});scene.add(sub);const bub=makeBubbles(r,80,{w:2.5,h:7});scene.add(bub);
  const sg=new THREE.PlaneGeometry(200,200,1,1);sg.rotateX(Math.PI/2);const surf=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({color:0xbff6ff,transparent:true,opacity:0.5,side:THREE.DoubleSide}));scene.add(surf);
  const snow=makeSnow(r,600,[40,30,30],{size:0.08,opacity:0.5,fall:-0.4});scene.add(snow);
  return (t,p)=>{subTick(sub,t);const k=ease(clamp01((t-0.8)/2));sub.userData.hatch.position.y=1.27+(1-k)*0.25;sub.rotation.z=-0.35*clamp01((t-1.2)/1.0);
    const y=-Math.max(0,t-1.4)*1.3;sub.position.y=y;surf.position.y=6;bub.position.set(-2.3,y-1,0);bub.userData.tick(t,clamp01((t-1.2)/0.5));
    snow.position.y=y;snow.userData.tick(t);look(c,[-4,y+2.5,9],[0.5,y+0.2,0])}});
// a1 200m — 롯데타워 비교
S.a1=()=>shot('a1',{d0:40,d1:200,dease:true},(scene,c,r)=>{
  const sub=makeSub({lightOff:true});sub.rotation.z=-0.3;scene.add(sub);
  const rays=[];for(let i=0;i<10;i++){const L=30;const cc=new THREE.Mesh(new THREE.CylinderGeometry(0.4,2,L,8,1,true),new THREE.MeshBasicMaterial({color:0xe8fdff,transparent:true,opacity:0.05,blending:ADD,depthWrite:false,side:THREE.DoubleSide}));cc.position.set(-15+r()*30,8,-8-r()*15);cc.rotation.z=0.2;scene.add(cc);rays.push(cc)}
  const snow=makeSnow(r,700,[40,30,30],{size:0.08,opacity:0.55,fall:-0.6});scene.add(snow);
  const cmp=card('','',`position:absolute;left:90px;top:170px;width:330px;height:640px`);
  cmp.innerHTML=`<div style="position:absolute;left:30px;bottom:0;width:90px;height:100%;background:linear-gradient(#cfd8e6,#9aa6ba);clip-path:polygon(40% 0,60% 0,100% 100%,0 100%);border-radius:6px"></div>
   <div style="position:absolute;left:-40px;bottom:-80px;width:230px;text-align:center;color:#fff;font-weight:900;font-size:30px;white-space:nowrap;text-shadow:0 2px 6px #000">롯데월드타워<br>555m</div>
   <div class="dv" style="position:absolute;left:190px;bottom:0;width:70px;background:#ffd84d;border-radius:6px"></div>
   <div class="dl" style="position:absolute;left:160px;width:130px;text-align:center;color:#ffd84d;font-weight:900;font-size:34px"></div>`;
  const dv=cmp.querySelector('.dv'),dl=cmp.querySelector('.dl');
  return (t,p,d)=>{subTick(sub,t);snow.userData.tick(t);rays.forEach(x=>x.material.opacity=0.05*sunK(d));look(c,[-3,1,9],[0.5,-0.3,0]);sub.position.y=Math.sin(t)*0.1;
    const h=640*d/555;dv.style.height=h+'px';dl.style.bottom=(h+10)+'px';dl.textContent=Math.round(d)+'m';fadeEl(cmp,t,0.3)}});
// a2 광합성 한계선
S.a2=()=>shot('a2',{d0:200},(scene,c,r)=>{
  const sub=makeSub({lightOff:true});sub.position.set(2,-0.5,0);sub.rotation.y=-0.2;scene.add(sub);
  const pl=makeGlows(r,140,[30,6,10],{cols:['rgba(190,255,210,1)','rgba(220,255,190,1)'],size:0.18});pl.position.y=4.5;scene.add(pl);
  const snow=makeSnow(r,500,[40,30,30],{size:0.07,opacity:0.4});scene.add(snow);
  const line=card('','',`position:absolute;left:0;right:0;top:470px;height:0;border-top:5px dashed #ffd84d`);
  const up=card('lbl','▲ 광합성 가능','left:80px;top:390px;background:#e9ffd8');const dn=card('lbl','▼ 거의 불가능','left:80px;top:500px;background:#cfd8ea');
  return (t,p)=>{subTick(sub,t);pl.userData.tick(t,1);snow.userData.tick(t);look(c,[0,1.5,11],[0,1.0,0]);fadeEl(line,t,0.3);popIn(up,t,0.6);popIn(dn,t,1.0)}});
// a3 열쇠 — 아래를 비추는 잠수정
S.a3=()=>shot('a3',{d0:210,d1:240},(scene,c,r)=>{
  const sub=makeSub({light:40});sub.userData.setLight(0);scene.add(sub);
  const snow=makeSnow(r,900,[30,40,30],{size:0.09,opacity:0.6,fall:0.35});snow.position.y=-8;scene.add(snow);
  return (t,p)=>{subTick(sub,t);const k=clamp01((t-0.5)/0.25);sub.userData.setLight(k*(0.85+0.15*Math.sin(t*20)*(t<1?1:0)));sub.rotation.z=-0.5*ease(p);snow.userData.tick(t);look(c,[-7,4,6],[2,-3,0])}});
// a4 위에서 떨어지는 걸 먹고 산다
S.a4=()=>shot('a4',{d0:420},(scene,c,r)=>{
    const snow=makeSnow(r,1400,[50,40,30],{size:0.22,opacity:1,fall:1.2,color:0xffffff});snow.position.set(0,2,-6);scene.add(snow);
  const kc=card('','',`position:absolute;left:50%;top:330px;transform:translateX(-50%);padding:26px 60px;background:rgba(255,255,255,.95);border-radius:30px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.4)`);
  kc.innerHTML='<div style="display:inline-block;background:#ffd84d;color:#3a2a00;font-weight:900;font-size:34px;padding:4px 22px;border-radius:12px">오늘의 열쇠</div><div style="font-weight:900;font-size:62px;color:#14233a;margin-top:14px;letter-spacing:-1px">위에서 떨어지는 것</div>';
  return (t,p)=>{snow.userData.tick(t);look(c,[0,0,12],[0,4,0]);popIn(kc,t,AT('a4')+0.4,0.35,'translateX(-50%)')}});
// b1 1,000m — 암흑으로
S.b1=()=>shot('b1',{d0:250,d1:1000,dease:true},(scene,c,r)=>{
  const sub=makeSub({light:30});sub.rotation.z=-0.35;scene.add(sub);
  const snow=makeSnow(r,700,[40,30,30],{size:0.07,opacity:0.5,fall:-1.2});scene.add(snow);
  return (t,p,d)=>{subTick(sub,t);snow.userData.tick(t);sub.userData.setLight(0.4+0.6*p);look(c,[-4,1.5,9],[0.5,-0.3,0]);sub.position.y=Math.sin(t)*0.1}});
// b2 …그런데 — 불 끄기
S.b2=()=>shot('b2',{d0:1000},(scene,c,r)=>{
  const sub=makeSub({light:30});scene.add(sub);
  const one=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex('rgba(120,220,255,1)'),blending:ADD,transparent:true,depthWrite:false}));one.position.set(4,1.5,-4);one.scale.set(1.2,1.2,1);scene.add(one);
  return (t,p)=>{subTick(sub,t);sub.userData.setLight(1-clamp01((t-0.2)/0.6));one.material.opacity=clamp01((t-AEND('b2')+0.2)/0.5)*(0.7+0.3*Math.sin(t*3));look(c,[-4,1.5,9],[0.5,0.2,0])}});
// b3 사실 여긴 어둡지 않다
S.b3=()=>shot('b3',{d0:1000},(scene,c,r)=>{
  const sub=makeSub({light:10});sub.userData.setLight(0.08);scene.add(sub);
  const gl=makeGlows(r,460,[60,30,40],{size:0.6});gl.position.z=-8;scene.add(gl);
  return (t,p)=>{subTick(sub,t);gl.userData.tick(t,clamp01(p*1.3));look(c,[-4-p*3,1.5,9+p*4],[0.5,0.2,-2])}});
// b4 76%
S.b4=()=>shot('b4',{d0:1000},(scene,c,r)=>{
  const sub=makeSub({light:10});sub.userData.setLight(0.08);sub.position.set(-3,-1,0);scene.add(sub);
  const gl=makeGlows(r,460,[60,30,40],{size:0.6});gl.position.z=-8;scene.add(gl);
  const js=[makeJelly(),makeJelly(0xffa8e0,'rgba(255,150,220,1)'),makeJelly(0xa8ffd8,'rgba(120,255,200,1)')];js.forEach((j,i)=>{j.position.set(2+i*3.2,2.5-i*1.6,-2-i*2);scene.add(j)});
  const st=card('','',`position:absolute;left:90px;top:120px;padding:24px 36px;background:rgba(6,16,34,.7);border:2px solid rgba(160,220,255,.35);border-radius:26px;color:#fff;font-weight:900`);
  st.innerHTML='<div style="font-size:30px;color:#8fd4ff">물속을 떠다니는 동물</div><div class="dots" style="display:flex;gap:22px;margin:18px 0"></div><div style="font-size:96px;letter-spacing:-3px;color:#9ff0ff">76%<span style="font-size:36px;color:#fff"> 스스로 빛을 냄</span></div><div style="font-size:24px;color:#9fb3c8">몬터레이만 심해 로봇 관측 17년</div>';
  const dots=st.querySelector('.dots');const D=[];for(let i=0;i<4;i++){const e=document.createElement('div');e.style.cssText='width:70px;height:70px;border-radius:50%;background:#26364f';dots.appendChild(e);D.push(e)}
  return (t,p)=>{subTick(sub,t);gl.userData.tick(t,1);js.forEach(j=>j.userData.tick(t));look(c,[-2,1,12],[1,0.5,-2]);fadeEl(st,t,AT('b4')+2);
    const s0=AT('b4')+AEND('b4')*0.55;D.forEach((e,i)=>{const on=i<3&&t>s0+i*0.35;e.style.background=on?'#7ff4ff':'#26364f';e.style.boxShadow=on?'0 0 30px #7ff4ff':'none'})}});
// b5 짝 · 먹이 · 경고
S.b5=()=>shot('b5',{d0:1000},(scene,c,r)=>{
  const pair=[0,1].map(i=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex('rgba(255,160,230,1)'),blending:ADD,transparent:true,depthWrite:false}));s.scale.set(1.4,1.4,1);s.position.set(-11+i*2.2,0.5,0);scene.add(s);return s});
  const ang=makeAngler();ang.position.set(0,-0.5,0);ang.rotation.y=-0.4;scene.add(ang);const al=new THREE.PointLight(0xaaffe6,6,8,1.5);al.position.set(1,1.6,1);scene.add(al);
  const burst=[];for(let i=0;i<40;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex('rgba(140,230,255,1)'),blending:ADD,transparent:true,depthWrite:false}));const a=r()*6.28,b=r()*3.14;s.userData.v=[Math.cos(a)*Math.sin(b),Math.cos(b),Math.sin(a)*Math.sin(b)];s.position.set(11,0.5,0);scene.add(s);burst.push(s)}
  const gl=makeGlows(r,160,[60,20,30],{size:0.35});gl.position.z=-12;scene.add(gl);
  const L=['짝 부르기','먹이 꾀기','"나 맛없어" 경고'].map((s,i)=>card('lbl',s,'left:50%;top:150px;transform:translateX(-50%);opacity:0'));
  const a0=AT('b5'),a1=AEND('b5');const seg=i=>a0+(a1-a0)*i/3;
  return (t,p)=>{gl.userData.tick(t,1);ang.userData.tick(t);
    const ph=t<seg(1)?0:t<seg(2)?1:2;const cx=[-10,0.5,11][ph];
    const prevX=ph?[-10,0.5,11][ph-1]:cx;const k=ease(clamp01((t-seg(ph))/0.5));const x=ph?lerp(prevX,cx,k):cx;
    look(c,[x,1,7.5],[x,0.3,0]);
    pair.forEach((s,i)=>{s.material.opacity=(Math.sin(t*4+i*Math.PI)>0.2?1:0.15)});
    const bt=t-seg(2)-0.4;burst.forEach(s=>{const k2=clamp01(bt/0.6);const v=s.userData.v;s.position.set(11+v[0]*k2*3,0.5+v[1]*k2*3,v[2]*k2*3);s.material.opacity=bt>0?Math.max(0,1-bt/3):0;const sc=0.8+k2*0.6;s.scale.set(sc,sc,1)});
    L.forEach((l,i)=>{if(i===ph)popIn(l,t,seg(i)+0.2,0.3,'translateX(-50%)');else l.style.opacity=0})}});
// b6 빛의 대화 — 물결처럼 깜빡임
S.b6=()=>shot('b6',{d0:1000},(scene,c,r)=>{
  const g=new THREE.Group();scene.add(g);const items=[];
  for(let i=0;i<1100;i++){const col=pick(r,GLOWC);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(col),blending:ADD,transparent:true,depthWrite:false}));const p=[(r()-0.5)*70,(r()-0.5)*26,-r()*50];s.position.set(...p);const sz=0.6+r()*1.0;s.scale.set(sz,sz,1);g.add(s);items.push({s,p})}
  return (t,p)=>{items.forEach(it=>{const w=Math.sin(it.p[0]*0.25+it.p[2]*0.1-t*2.4);it.s.material.opacity=0.12+0.88*Math.max(0,w)**2});look(c,[0,0,14-p*4],[0,0,-10])}});
// b7 수많은 불빛 속 작은 잠수정
S.b7=()=>shot('b7',{d0:1000},(scene,c,r)=>{
  const sub=makeSub({light:30});sub.userData.setLight(0.7);scene.add(sub);
  const gl=makeGlows(r,1200,[120,60,80],{size:1.6});gl.position.z=-10;scene.add(gl);
  return (t,p)=>{subTick(sub,t);gl.userData.tick(t,1);const k=ease(p);look(c,[-3-k*14,1+k*6,8+k*40],[0,0,-4])}});
