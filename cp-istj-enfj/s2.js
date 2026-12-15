// ---------- S2: 주말 약속 3탕 → ISTJ 배터리 방전 → ENFJ가 '아무도 안 만나는 날' → 국밥집 충전 ----------
function battTex(pct,blink){return canvasTex(320,150,(x,w,h)=>{const col=pct>50?'#4cc46a':pct>20?'#ffb02e':'#ff4a5a';
  x.fillStyle='rgba(0,0,0,0.2)';rr(x,6,10,260,130,26);x.fill();x.fillStyle='#fff';rr(x,0,4,260,130,26);x.fill();x.fillStyle='#fff';rr(x,262,44,40,56,10);x.fill();
  x.strokeStyle='#333';x.lineWidth=8;rr(x,10,14,240,110,18);x.stroke();
  if(!blink){x.fillStyle=col;rr(x,20,24,Math.max(14,220*pct/100),90,12);x.fill()}
  x.fillStyle='#222';x.font=`900 64px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(pct+'%',130,72)})}
function battSprite(){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:battTex(80,false),transparent:true,depthTest:false}));s.renderOrder=20;s.center.set(0.5,0);s.scale.set(0.6,0.28,1);s.userData.k='';return s}
function setBatt(s,pct,blink){const k=pct+'_'+blink;if(s.userData.k===k)return;s.userData.k=k;s.material.map=battTex(pct,blink);s.material.needsUpdate=true}
function bowl(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(0.17,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),new THREE.MeshLambertMaterial({color:0xeee6da,side:THREE.DoubleSide}));b.position.y=0.17;g.add(b);
  const so=new THREE.Mesh(new THREE.CircleGeometry(0.155,20),lamb(0xe8d2b0));so.rotation.x=-Math.PI/2;so.position.y=0.15;g.add(so);return g}
S[2]=()=>{
  const r=rng(4201);
  const scene=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xffffff,0x8a8070,1.5);scene.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(3,9,7);scene.add(dl);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0xe8dccb));floor.rotation.x=-Math.PI/2;scene.add(floor);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(14,7),lamb(0xffffff));back.position.set(0,3.5,-2.2);scene.add(back);
  // 무대 세 개: 결혼식 · 동창 모임 · 생일 파티
  const sets=[new THREE.Group(),new THREE.Group(),new THREE.Group(),new THREE.Group()];sets.forEach(g=>scene.add(g));
  const SB=[['결혼식','#fff4f6','#c2557a',0xfff0f4],['동창 모임','#2f6a8a','#ffffff',0xe6f0f6],['생일 파티','#ffd84d','#7a4a00',0xfff7dc]];
  SB.forEach(([txt,bg,fg,wall],i)=>{const g=sets[i];const bn=bannerMesh(txt,1.9,0.5,bg,fg);bn.position.set(0,2.95,-2.15);g.add(bn);g.userData.wall=wall;
    if(i===0){const arch=new THREE.Mesh(new THREE.TorusGeometry(1.3,0.08,10,30,Math.PI),lamb(0xffffff));arch.position.set(0,0,-2.0);g.add(arch);for(let k=0;k<9;k++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),smooth([0xff8fa8,0xffffff,0xffd0dc][k%3]));const a=k/8*Math.PI;f.position.set(Math.cos(a)*1.3,Math.sin(a)*1.3,-1.95);g.add(f)}}
    if(i===1){const tb=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.08,0.8),lamb(0xb08a62));tb.position.set(0,0.74,-1.3);g.add(tb);for(let k=0;k<5;k++){const gl=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.035,0.14,10),lamb(0xffd36a));gl.position.set(-1+k*0.5,0.85,-1.3);g.add(gl)}}
    if(i===2){[[-1.6,2.2,0xff8fa8],[-1.3,2.5,0x9cc9ff],[1.4,2.3,0xffd84d],[1.7,2.05,0x9df2c8]].forEach(([x,y,c])=>{const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,20,16),smooth(c));b.scale.y=1.18;b.position.set(x,y,-1.6);g.add(b)})}
    const gs=[];for(let k=0;k<6;k++){const p=guestPerson(r,k+i*3);p.position.set(-2.1+k*0.84+(k>2?0.9:0)-0.45,0,-1.1-(k%2)*0.35);p.rotation.y=(k<3?0.5:-0.5);g.add(p);gs.push(p)}g.userData.gs=gs});
  // 밤길
  const night=sets[3];night.userData.wall=0x2a3060;
  for(let i=0;i<4;i++){const b=makeBuilding(r,2.6,3+r()*3,2.5,{lit:0.4,wall:'#3e4670'});b.position.set(-4+i*2.8,b.position.y,-3.2);night.add(b)}
  // 국밥집
  const shop=new THREE.Group();scene.add(shop);
  const tb=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.06,0.8),lamb(0xc9a27a));tb.position.set(0,0.75,-0.4);shop.add(tb);
  const bw1=bowl();bw1.position.set(-0.4,0.78,-0.3);shop.add(bw1);const bw2=bowl();bw2.position.set(0.4,0.78,-0.3);shop.add(bw2);
  const stm=[steamPuffs(shop,-0.4,1.0,-0.3),steamPuffs(shop,0.4,1.0,-0.3)];
  const ms=bannerMesh('국밥 · 순대국 · 수육',2.2,0.42,'#fff6e0','#5a3a1a');ms.position.set(0,2.25,-2.15);shop.add(ms);
  const I=mkI();scene.add(I);const F=mkF();scene.add(F);
  const bt=battSprite();scene.add(bt);
  const fx=bF('!',{fs:80,size:0.0028});scene.add(fx);
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,100);
  const C1=capAt(2,1),C2=capAt(2,2),C3=capAt(2,3);
  const SW=[0,0.95,1.9],NT=C1-0.15,PH=C2-0.1,SHOP=C3-0.1,CH1=NT+0.9,CH2=SHOP+0.8,EX=C1+1.6;
  const phn=phoneUI(330,760);phn.style.opacity=0;const scr=phn.querySelector('.kscr');
  scr.innerHTML=`<div class="cal"><div class="ch">공유 캘린더<small>다음 주</small></div><div class="rw"><div class="bar"></div><div class="tm">금</div><div>야근</div></div><div class="rw hl" style="height:170px;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px"><div style="display:flex;gap:22px;align-items:center"><div class="bar"></div><div class="tm">토</div><div>아무도 안 만나는 날</div></div><div style="font-size:30px;color:#c23a5e;margin-left:154px">약속 금지 · ENFJ가 추가함</div></div><div class="rw"><div class="bar"></div><div class="tm">일</div><div>(비워 둠)</div></div></div>`;
  const hlr=scr.querySelector('.rw.hl');
  const ch1=chip('만난 사람 64명 · 남은 배터리 1%',230);ch1.style.fontSize='48px';ch1.style.opacity=0;
  const ch2=chip('약속 0개 · 충전 100%',230);ch2.style.opacity=0;
  SW.forEach((x,i)=>{ev(2,x+0.05,'swoosh',0.5);ev(2,x+0.25,'cheer',0.5)});ev(2,NT,'switch',0.7);ev(2,CH1,'beep',0.8);ev(2,NT+0.3,'steps',0.5);ev(2,EX,'boing',0.6);
  ev(2,PH,'swoosh',0.7);ev(2,PH+0.6,'key',1);ev(2,PH+0.8,'key',1);ev(2,PH+1.0,'sparkle',0.8);ev(2,SHOP,'swoosh',0.5);ev(2,CH2,'ping',1);
  return t=>{
    const iu=I.userData,fu=F.userData;
    sets.forEach(g=>g.visible=false);scaleBubble(fx,0);shop.visible=false;phn.style.opacity=0;
    let stage=t<NT?(t<SW[1]?0:t<SW[2]?1:2):t<SHOP?3:4;
    if(stage<=2){const g=sets[stage];g.visible=true;back.material.color.setHex(g.userData.wall);bgEl.style.background='linear-gradient(#fff,#f3f0ff)';hemi.intensity=1.5;dl.intensity=1.1;
      const lt=t-SW[stage];
      g.userData.gs.forEach((p,k)=>{clapPose(p,t,k);p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*7+k))*0.03});
      F.position.set(-0.4,0,0.1);F.rotation.y=Math.sin(t*5)*0.6;F.userData.hip.position.y=0.8+Math.abs(Math.sin(t*9))*0.05;armUp(F,1,0.8);fu.arms[1].rotation.z=2.4+Math.sin(t*12)*0.4;fFace(F,'smile');
      I.position.set(0.5,0,0.15);I.rotation.y=0;standPose(I);iFace(I,'flat');iu.head.rotation.x=0.05*stage;
      const pct=[80,40,10][stage]-Math.round(clamp01(lt/0.9)*[20,20,6][stage]);setBatt(bt,pct,false);bt.position.set(0.5,2.12,0.15);
      cam.position.set(0,1.6,3.6-lt*0.4);cam.lookAt(0,1.6,-0.5);
    }else if(stage===3){ // 밤길: 터벅터벅
      const lt=t-NT;sets[3].visible=true;back.material.color.setHex(0x232850);bgEl.style.background='linear-gradient(#141a3a,#2a3068)';hemi.intensity=0.7;dl.intensity=0.4;
      const z=-lt*0.35;I.position.set(0.35,0,z);I.rotation.y=Math.PI;walkPose(I,lt*3,0.25);iu.head.rotation.x=0.45;iu.hip.position.y=0.74;iu.arms.forEach(a=>a.rotation.z=0);iFace(I,'flat');
      F.position.set(-0.45,0,z+0.1);F.rotation.y=lt>1.3?Math.PI-0.9:Math.PI;walkPose(F,lt*3,0.3);fFace(F,lt>1.3?'oh':'smile');
      const bl=Math.floor(t*4)%2===0;setBatt(bt,1,bl);bt.position.set(0.35,2.05,z);
      fx.position.set(-0.45,1.65,z+0.1);scaleBubble(fx,t>EX&&t<PH?pop((t-EX)/0.2):0);
      if(t>CH1&&t<SHOP)chipPop(ch1,t,CH1);
      // 휴대폰(ENFJ가 캘린더에 입력)
      if(t>PH){phn.style.opacity=1;phn.style.transform=`translateY(${(1-ease((t-PH)/0.3))*900}px)`;hlr.style.transform=`scale(${t>PH+0.9?1+0.05*pop((t-PH-0.9)/0.3):0.001})`}
      cam.position.set(0,1.55,z-3.2);cam.lookAt(0,1.45,z+1);
    }else{ // 국밥집
      const lt=t-SHOP;shop.visible=true;back.material.color.setHex(0xf4e4cc);bgEl.style.background='linear-gradient(#fff3e2,#fffaf2)';hemi.intensity=1.4;dl.intensity=1.0;ch1.style.opacity=0;
      I.position.set(0.4,0,0.15);I.rotation.y=Math.PI;sitPose(I);iu.hip.position.y=0.56;iu.arms.forEach(a=>a.rotation.x=-1.1);iu.head.rotation.x=0;iu.legs.forEach(l=>l.rotation.x=-Math.PI/2);
      F.position.set(-0.4,0,0.15);F.rotation.y=Math.PI;sitPose(F);fu.hip.position.y=0.62;fu.arms.forEach(a=>a.rotation.x=-1.1);
      // 카메라는 테이블 너머(앞쪽)에서 둘을 봄 → 둘을 테이블 뒤로 돌려 앉힘
      I.position.z=-0.95;F.position.z=-0.95;I.rotation.y=0;F.rotation.y=0;
      iFace(I,'smile');fFace(F,'smile');
      const pct=Math.min(100,1+Math.round(ease(lt/1.2)*99));setBatt(bt,pct,false);bt.position.set(0.72,1.55,-0.95);
      stm.forEach(f=>f(t));if(t>CH2)chipPop(ch2,t,CH2);
      cam.position.set(0,1.45,3.1-lt*0.1);cam.lookAt(0,1.25,-0.8);
    }
    caption(2,t);renderer.render(scene,cam);
  };
};
