// ---------- S3: 남 선물 쇼핑백 폭탄 → 가계부 → '너만 쓰는 돈' 봉투 ----------
function shopBag(col,label){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.42,0.14),lamb(col));b.position.y=0.21;g.add(b);
  const h=new THREE.Mesh(new THREE.TorusGeometry(0.08,0.012,6,14,Math.PI),lamb(0x444444));h.position.y=0.42;g.add(h);
  const l=labelSprite(label,{fs:54,bg:'#ffffff',fg:'#a8304e',size:0.0011});l.center.set(0.5,0);l.position.y=0.5;l.material.depthTest=false;l.renderOrder=9;g.add(l);g.userData.l=l;return g}
function envelope(){const g=new THREE.Group();
  const m=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.38,0.02),[lamb(0xf6e7c8),lamb(0xf6e7c8),lamb(0xf6e7c8),lamb(0xf6e7c8),new THREE.MeshLambertMaterial({map:canvasTex(620,380,(x,w,h)=>{x.fillStyle='#fff4dc';x.fillRect(0,0,w,h);
    x.strokeStyle='#e8c98a';x.lineWidth=10;x.beginPath();x.moveTo(0,0);x.lineTo(w/2,h*0.45);x.lineTo(w,0);x.stroke();
    x.fillStyle='#c23a5e';x.font=`900 52px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('JUST FOR YOU',w/2,h*0.62);
    x.fillStyle='#555';x.font=`800 40px ${FONT}`;x.fillText('(no gifts for others)',w/2,h*0.84);x.fillStyle='#ff8fa8';x.font=`900 50px ${FONT}`;x.fillText('♥',w*0.88,h*0.2)})}),lamb(0xf6e7c8)]);
  g.add(m);return g}
function wallet(){const g=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.2,0.03),lamb(0xd8506e));a.rotation.x=-0.2;g.add(a);
  const b=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.2,0.03),lamb(0xc23a5e));b.position.set(0,0,0.04);g.add(b);g.userData.b=b;return g}
S[3]=()=>{
  const r=rng(4301);
  bgEl.style.background='linear-gradient(#e9f3ff,#f8fbff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.45,dir:1.05,dpos:[3,9,7]});
  niceRoom(scene,{wall:'#e6eef8',wacc:'rgba(255,255,255,0.4)',pat:'dot',floor:'#c89c74',wz:-1.6,wains:0xc9d6e8});
  wallFrame(scene,-0.9,2.3,-1.57,0.7,0.5,artSun);wallFrame(scene,0.6,2.4,-1.57,0.5,0.62,artWave);
  sofa(scene,0.2,-1.05,0xf2c4cf,2.2);pottedPlant(scene,-1.9,-1.1,1.0);rug(scene,0,0,3,2.2,'#dde8f6','#ffffff');
  const F=mkF();scene.add(F);const I=mkI();scene.add(I);
  const BG=[[0xff8fa8,'B-DAY'],[0x9cc9ff,'PROMO'],[0xffd84d,'MOVING'],[0x9df2c8,'BOSS'],[0xc9a8ff,'PARTY']];
  const bags=BG.map(([c,l],i)=>{const b=shopBag(c,l);scene.add(b);return b});
  const wl=wallet();scene.add(wl);
  const moth=labelSprite('EMPTY',{fs:60,bg:'#ffffff',fg:'#888',size:0.0022});moth.material.depthTest=false;moth.renderOrder=12;scene.add(moth);
  const hk=bF('Oh no…',{fs:72,size:0.0026});hk.material.depthTest=false;hk.renderOrder=12;scene.add(hk);
  const env=envelope();env.visible=false;scene.add(env);
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const C1=capAt(3,1),C2=capAt(3,2),C3=capAt(3,3);
  const LD=C1-0.05,HK=C1+1.3,ENV=C2-0.1,CH=C3+0.8;
  const led=el(`<div class="ledger"><div class="lh">Budget · Dec</div><div class="lr"><span>Spent on others</span><b style="color:#e2455a" class="v1">$0</b></div><div class="lr"><span>Spent on me</span><b class="v2">$0</b></div><div class="lr" style="font-size:34px;color:#777"><span>Coworker B-day · promotion · housewarming …</span><span></span></div></div>`);led.style.opacity=0;
  const v1=led.querySelector('.v1');
  const ch=chip('For others: $650 → For herself: new budget',230);ch.style.fontSize='46px';ch.style.opacity=0;
  bags.forEach((b,i)=>ev(3,0.25+i*0.28,'thudk',0.5));ev(3,1.9,'pop',0.6);ev(3,LD,'popup',1);ev(3,LD+0.3,'tick',0.8);ev(3,HK,'gasp',0.9);ev(3,ENV,'swoosh',0.7);ev(3,ENV+0.9,'sparkle',0.9);ev(3,CH,'ping',1);
  return t=>{
    const fu=F.userData,iu=I.userData;
    if(t<ENV){
      F.position.set(-0.35,0,0.1);F.rotation.y=0.25;standPose(F);
      bags.forEach((b,i)=>{const t0=0.2+i*0.28;const k=ease((t-t0)/0.25);b.visible=t>t0;b.position.set(-0.95+(i%3)*0.36+(i>2?0.18:0),(1-k)*0.8+(i>2?0.42:0),0.25+(i>2?0:0.05));b.userData.l.visible=true});
      wl.position.set(-0.05,1.12,0.4);wl.rotation.set(0,0.3,0);wl.visible=t>1.6;wl.userData.b.rotation.x=t>1.8?-1.2:0;
      moth.position.set(0.05,1.42,0.4);scaleBubble(moth,t>1.9&&t<LD?pop((t-1.9)/0.2):0);
      armUp(F,1,0);fu.arms[1].rotation.x=-1.0;fFace(F,t<HK?'smile':'oh');
      I.position.set(0.65,0,0.0);I.rotation.y=-0.45;standPose(I);iFace(I,'flat');
      if(t>LD){iu.arms[1].rotation.x=-1.4;if(!iu.ph)iu.ph=holdObj(I,1,phoneMesh(),-0.62,0.1);iu.ph.visible=true}
      popEl(led,t,LD);led.style.opacity=t>LD?1:0;
      const n=Math.round(ease((t-LD-0.3)/0.9)*650);v1.textContent='$'+n.toLocaleString();
      hk.position.set(-0.35,1.62,0.2);scaleBubble(hk,t>HK?pop((t-HK)/0.2):0);
      cam.position.set(0,1.45,3.9-t*0.06);cam.lookAt(0,1.35,-0.2);
    }else{ // 봉투 클로즈업
      led.style.opacity=0;scaleBubble(hk,0);scaleBubble(moth,0);bags.forEach(b=>b.visible=false);wl.visible=false;if(iu.ph)iu.ph.visible=false;
      const lt=t-ENV;F.position.set(-0.32,0,0.1);F.rotation.y=0.45;I.position.set(0.38,0,0.1);I.rotation.y=-0.45;standPose(I);standPose(F);
      const k=ease(lt/0.6);iu.arms[0].rotation.x=-1.25*k;fu.arms[1].rotation.x=lt>1.2?-1.1:0;
      env.visible=true;env.position.set(0.12-k*0.05,1.12+k*0.12,0.52);env.rotation.set(-0.1,-0.15,0.05);
      iFace(I,'flat');iBlush(I,lt>1.0?0.6:0);fFace(F,lt>1.6?'cry':'oh');fTears(F,t,lt>1.6);
      if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
      cam.position.set(0.05,1.35,2.6-lt*0.08);cam.lookAt(0.05,1.12,0.2);
    }
    caption(3,t);renderer.render(scene,cam);
  };
};
