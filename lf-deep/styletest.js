// ===== 시안용 장면 =====
const S=[];
renderer.setClearColor(0x000000,0);
function capS(txt){const c=div('cap nar',txt);c.style.transform='translateX(-50%)'}
// 0: 수면 — 잠수 시작
S[0]=()=>{
  const scene=seaScene(5);const r=rng(11);
  // 수면(아래에서 본 물결 천장)
  const sg=new THREE.PlaneGeometry(200,200,40,40);sg.rotateX(Math.PI/2);const sp=sg.attributes.position;
  const surf=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({color:0xbff6ff,transparent:true,opacity:0.55,side:THREE.DoubleSide}));surf.position.y=6;scene.add(surf);
  // 빛기둥
  const rays=[];for(let i=0;i<14;i++){const L=40;const c=new THREE.Mesh(new THREE.CylinderGeometry(0.4+r()*0.8,1.6+r()*2,L,8,1,true),new THREE.MeshBasicMaterial({color:0xe8fdff,transparent:true,opacity:0.06,blending:ADD,depthWrite:false,side:THREE.DoubleSide}));
    c.position.set(-20+r()*40,6-L/2,-10-r()*25);c.rotation.z=0.25;scene.add(c);rays.push(c)}
  const sub=makeSub({lightOff:true});sub.position.set(0,0,0);sub.rotation.y=-0.35;scene.add(sub);
  const snow=makeSnow(r,500,[40,20,30],{size:0.08,opacity:0.5,fall:0.05});snow.position.z=-5;scene.add(snow);
  const fish=[];for(let i=0;i<24;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.5,5),lamb(0xcfe8f5));f.rotation.z=Math.PI/2;f.position.set(-12+r()*10,1+r()*4,-8-r()*6);scene.add(f);fish.push(f)}
  const c=cam(40);
  return t=>{hud(5+t*3);subTick(sub,t);snow.userData.tick(t);fish.forEach((f,i)=>f.position.x+=0.03);
    for(let i=0;i<sp.count;i++){sp.setY(i,Math.sin(sp.getX(i)*0.3+t)*0.3+Math.cos(sp.getZ(i)*0.25+t*0.8)*0.3)}sp.needsUpdate=true;
    look(c,[-5,0.5,9],[0.5,0.8,0]);renderer.render(scene,c)};
};
// 1: 1,000m 발광 생물 은하수
S[1]=()=>{
  const scene=seaScene(1000);const r=rng(21);
  const sub=makeSub({light:12});sub.userData.setLight(0.15);sub.position.set(0,0,0);sub.rotation.y=-0.5;scene.add(sub);
  const gl=makeGlows(r,420,[60,30,40],{size:0.6});gl.position.z=-8;scene.add(gl);
  const j1=makeJelly();j1.position.set(5,3,-3);scene.add(j1);const j2=makeJelly(0xffa8e0,'rgba(255,150,220,1)');j2.position.set(-6,-2,-6);j2.scale.setScalar(0.8);scene.add(j2);
  const c=cam(42);
  return t=>{hud(1000);subTick(sub,t);gl.userData.tick(t,1);j1.userData.tick(t);j2.userData.tick(t);look(c,[-4,1.5,11],[1,0.5,-2]);renderer.render(scene,c);capS('물속을 떠다니는 동물의 76%가 스스로 빛을 냈어요.')};
};
// 2: 2,250m 향유고래
S[2]=()=>{
  const scene=seaScene(2250);const r=rng(31);
  const sub=makeSub({light:50});sub.position.set(5,-2.5,5);sub.rotation.y=-0.3;scene.add(sub);
  const wh=makeSpermWhale();wh.position.set(-2,1.5,0);wh.rotation.set(0,0.25,-0.5);wh.scale.setScalar(1.3);scene.add(wh);
  const whl=new THREE.PointLight(0xb7d2ff,120,40,1.0);whl.position.set(2,8,8);scene.add(whl);
  const snow=makeSnow(r,600,[40,30,30],{size:0.07,opacity:0.5});scene.add(snow);
  const c=cam(42);
  return t=>{hud(2250);subTick(sub,t);wh.userData.tick(t);snow.userData.tick(t);look(c,[6,-1,16],[-1,0.5,0]);renderer.render(scene,c);capS('숨 한 번 참고, 여기까지 내려옵니다.')};
};
// 3: 3,800m 타이타닉
S[3]=()=>{
  const scene=seaScene(3800);const r=rng(41);
  const fl=makeFloor(r,120,0x4a4a50,{amp:0.4});fl.position.y=-4;scene.add(fl);
  const bow=makeBow(r);bow.position.set(0,-4.6,0);bow.rotation.y=-0.25;bow.rotation.z=0.06;scene.add(bow);
  const sub=makeSub({light:90});sub.position.set(-4,5.2,-6);sub.rotation.y=0.2;sub.rotation.z=-0.25;sub.scale.setScalar(0.8);scene.add(sub);
  const fill=new THREE.PointLight(0xffe2b8,140,40,1.0);fill.position.set(-4,6,8);scene.add(fill);
  const snow=makeSnow(r,600,[40,30,30],{size:0.07,opacity:0.45});scene.add(snow);
  const c=cam(40);
  return t=>{hud(3800);subTick(sub,t);snow.userData.tick(t);look(c,[-13,3.5,7],[4,1.5,0]);renderer.render(scene,c);capS('저 앞에 보이는 건, 타이타닉입니다.')};
};
// 4: 4,000m 바다눈 + 고래 뼈
S[4]=()=>{
  const scene=seaScene(4000);const r=rng(51);
  const fl=makeFloor(r,160,0x8a8170,{amp:0.25,jit:0.2});fl.position.y=-2;scene.add(fl);
  const wf=makeWhaleFall(r);wf.position.set(0,-2,0);wf.rotation.y=0.3;scene.add(wf);
  const top=new THREE.PointLight(0xcfe6ff,60,40,1.1);top.position.set(2,8,6);scene.add(top);
  const snow=makeSnow(r,1500,[50,30,40],{size:0.11,opacity:0.8,fall:0.4});snow.position.y=6;scene.add(snow);
  const sub=makeSub({light:30});sub.position.set(-9,3,5);sub.rotation.y=-0.6;sub.scale.setScalar(0.7);scene.add(sub);
  const c=cam(42);
  return t=>{hud(4000);subTick(sub,t);snow.userData.tick(t+3);wf.userData.tick(t);look(c,[-4,4,15],[1,-1,0]);renderer.render(scene,c);capS('40톤짜리 고래 한 마리는, 바다눈으로 치면 약 2,000년 치입니다.')};
};
// 5: 8,336m 꼼치
S[5]=()=>{
  const scene=seaScene(8336);const r=rng(61);
  const fl=makeFloor(r,100,0x55565e,{amp:0.3});fl.position.y=-3;scene.add(fl);
  const sub=makeSub({light:70});sub.position.set(-6,0.4,-1);sub.rotation.y=0.1;scene.add(sub);
  const fishes=[];for(let i=0;i<3;i++){const f=makeSnailfish();f.position.set(3+i*1.8,-0.6+i*0.6,1-i*1.5);f.rotation.y=Math.PI+0.3;f.scale.setScalar(1-i*0.15);scene.add(f);fishes.push(f)}
  const bait=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.6,0.6),lamb(0x8a6a50));bait.position.set(2.2,-2.6,0.5);scene.add(bait);
  const amps=[];for(let i=0;i<14;i++){const a=makeAmphipod(r);a.position.set(1.5+r()*2,-2.4+r()*0.4,r()*1.5-0.3);a.rotation.set(r(),r()*6,0);scene.add(a)}
  const snow=makeSnow(r,500,[30,20,20],{size:0.06,opacity:0.45});scene.add(snow);
  const c=cam(40);
  return t=>{hud(8336);subTick(sub,t);fishes.forEach(f=>f.userData.tick(t));snow.userData.tick(t);look(c,[3,0.5,9],[2.5,-0.6,0]);renderer.render(scene,c);capS('지금까지 카메라에 찍힌 물고기 중, 가장 깊은 곳이에요.')};
};
// 6: 1960 트리에스테 (세피아)
S[6]=()=>{
  const scene=seaScene(9400);const r=rng(71);
  const tr=makeTrieste();tr.position.set(0,1,0);tr.rotation.y=0.35;scene.add(tr);
  const l=new THREE.PointLight(0xffe2b0,40,40,1);l.position.set(6,6,10);scene.add(l);
  const snow=makeSnow(r,500,[40,30,30],{size:0.07,opacity:0.5});scene.add(snow);
  renderer.domElement.style.filter='sepia(0.85) contrast(1.1) brightness(1.1)';bgEl.style.filter='sepia(0.9)';
  const c=cam(42);
  ui.innerHTML='<div class="lbl" style="left:80px;top:60px;background:#f3e4c4">1960년 1월 23일</div>';
  return t=>{hud(9400);snow.userData.tick(t);look(c,[10,-1,14],[0,0,0]);renderer.render(scene,c);capS('그리고 약 9,400m.')};
};
// 7: 10,900m 바닥 — 비닐봉지
S[7]=()=>{
  const scene=seaScene(10900);const r=rng(81);
  const fl=makeFloor(r,120,0x6e6a62,{amp:0.2,jit:0.25});fl.position.y=-2;scene.add(fl);
  for(let i=0;i<20;i++){const k=makeRock(r,0.3+r()*0.5,0x55575e);k.position.set((r()-0.5)*30,-1.8,-r()*25);scene.add(k)}
  const bag=makeBag(r);bag.position.set(2,-1.3,-1);bag.rotation.set(-1.25,0.3,0.2);scene.add(bag);
  const sub=makeSub({light:80});sub.position.set(-6,0.6,3);sub.rotation.y=-0.3;scene.add(sub);
  const amps=[];for(let i=0;i<18;i++){const a=makeAmphipod(r);a.position.set(-1+r()*6,-1.7,-3+r()*4);a.rotation.set(0,r()*6,0);scene.add(a)}
  const snow=makeSnow(r,400,[30,20,20],{size:0.05,opacity:0.35});scene.add(snow);
  const c=cam(40);
  return t=>{hud(10900);subTick(sub,t);bag.userData.tick(t);snow.userData.tick(t);look(c,[4,1.5,7],[1.5,-1.4,-1]);renderer.render(scene,c);capS('…비닐봉지입니다.')};
};
S[8]=()=>{const u=S[0]();
  ui.insertAdjacentHTML('beforeend','<div class="big out" style="top:300px;font-size:84px;letter-spacing:-2px">심해 <span style="color:#ffd84d">10,900m</span>까지 내려가면</div><div class="big out" style="top:420px;font-size:128px;letter-spacing:-5px">실제로 보이는 것들</div>');
  return t=>{u(t)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.domElement.style.filter='';bgEl.style.filter='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
