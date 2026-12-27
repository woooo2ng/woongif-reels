// ---------- S1: 기념일 스티커 폭탄 → "왜 이렇게 많아?" → 밤에 전부 등록 → '처음 손잡은 지 300일.' ----------
function calTex(marks){return canvasTex(600,560,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#ff8fa8';x.fillRect(0,0,w,90);
  x.fillStyle='#fff';x.font=`900 56px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('DEC',w/2,48);
  x.font=`800 26px ${FONT}`;['S','M','T','W','T','F','S'].forEach((d,i)=>{x.fillStyle=i===0?'#e2455a':'#556';x.fillText(d,43+i*85,115)});
  for(let k=0;k<31;k++){const c=(k+1)%7,rw=Math.floor((k+1)/7);const cx=43+c*85,cy=165+rw*80;x.fillStyle='#445';x.font=`800 26px ${FONT}`;x.fillText(String(k+1),cx-22,cy-22);
    x.strokeStyle='#eee';x.lineWidth=2;x.strokeRect(cx-42,cy-40,85,80);
    const HL=[2,5,9,13,16,20,23,24,27,30];if(HL.indexOf(k)>=0&&HL.indexOf(k)<marks){x.fillStyle='#ff6f91';x.font=`900 46px ${FONT}`;x.fillText('♥',cx+6,cy+10)}}})}
function flower(){const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.4,6),lamb(0x5a9a5a));st.position.y=-0.2;g.add(st);
  for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,8),smooth(0xff8fa8));p.scale.set(1,0.5,1);const a=i/6*Math.PI*2;p.position.set(Math.cos(a)*0.055,0.02,Math.sin(a)*0.055);g.add(p)}
  const c=new THREE.Mesh(new THREE.SphereGeometry(0.035,12,8),smooth(0xffd84d));c.position.y=0.04;g.add(c);
  const wrap=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.28,12,1,true),new THREE.MeshLambertMaterial({color:0xf4ead8,side:THREE.DoubleSide}));wrap.rotation.x=Math.PI;wrap.position.y=-0.12;g.add(wrap);return g}
S[1]=()=>{
  const r=rng(4101);
  bgEl.style.background='linear-gradient(#ffe9ef,#fff6f8)';
  const scene=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xffffff,0x8a8070,1.5);scene.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(3,9,7);scene.add(dl);
  niceRoom(scene,{wall:'#fbe9d8',wacc:'rgba(255,255,255,0.4)',pat:'stripe',floor:'#c89c74',wz:-1.6});
  let mk=0;let calM=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.4),new THREE.MeshLambertMaterial({map:calTex(0)}));calM.position.set(-0.1,2.05,-1.55);scene.add(calM);
  const nail=new THREE.Mesh(new THREE.SphereGeometry(0.03,8,6),lamb(0x666666));nail.position.set(-0.1,2.8,-1.54);scene.add(nail);
  sofa(scene,1.7,-0.9,0xa8c8e8,1.8);pottedPlant(scene,-1.9,-1.1,1.0);rug(scene,0,0.3,3,2,'#f7d9e3','#ffffff');
  const lampD=floorLamp(scene,2.4,-1.2,true);
  const F=mkF();F.position.set(-0.5,0,-0.75);scene.add(F);
  const I=mkI();I.position.set(0.6,0,-0.3);I.rotation.y=-0.35;scene.add(I);
  const fb=['Day 22!','Day 50!','Day 100!','First movie!'].map(s=>{const b=bF(s,{fs:66,size:0.0018});b.material.depthTest=false;b.renderOrder=10;scene.add(b);return b});
  const ib=bI('…Why so many?!',{fs:60,size:0.0018});ib.material.depthTest=false;ib.renderOrder=11;scene.add(ib);
  const fd=bF('…',{fs:70,size:0.0024});scene.add(fd);
  const fl=flower();fl.visible=false;scene.add(fl);
  const kb=bF('…I forgot that one too?!',{fs:62,size:0.0018});kb.material.depthTest=false;kb.renderOrder=12;scene.add(kb);
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,100);
  const C1=capAt(1,1),C2=capAt(1,2),C3=capAt(1,3);
  const ST=[0.3,0.75,1.2,1.65],IB=C1+0.35,FD=C1+1.4,NIGHT=C2-0.1,DAY=C3-0.1,TOAST=DAY+0.35,FLW=DAY+1.2,KB=DAY+1.7,CH=DAY+2.6;
  // 밤: 등록 체크리스트
  const chk=el(`<div class="check" style="left:90px;right:90px;width:auto;top:230px;padding:26px 36px"><div class="ct" style="font-size:44px"><span>Anniversaries saved</span><span class="cnt">0 / 37</span></div></div>`);chk.style.opacity=0;
  const LST=['Day 22','Day 50','Day 100','First movie','Hand-holding +300 days','First trip','…'];
  const lns=LST.map(s=>{const d=document.createElement('div');d.className='ln';d.style.fontSize='40px';d.innerHTML=`<div class="bx"></div>${s}<span style="margin-left:auto;font-size:30px;color:#7a8cff">Alert ON</span>`;chk.appendChild(d);return d});
  const cnt=chk.querySelector('.cnt');
  const toast=el(`<div class="toast" style="top:330px"><i>ISTJ</i><div><small>ISTJ ♥ · now</small>300 days since we held hands.</div></div>`);toast.style.opacity=0;
  const ch=chip('37 anniversaries saved · 0 missed',230);ch.style.fontSize='48px';ch.style.opacity=0;
  ST.forEach(x=>ev(1,x,'pop',0.7));ev(1,IB,'pop',0.6);ev(1,FD,'boing',0.5);ev(1,NIGHT,'switch',1);LST.forEach((s,i)=>ev(1,NIGHT+0.5+i*0.33,'tick',0.7));
  ev(1,TOAST,'msg2',1);ev(1,FLW,'swoosh',0.6);ev(1,KB,'gasp',0.8);ev(1,CH,'ping',1);
  return t=>{
    const fu=F.userData,iu=I.userData;
    if(t<NIGHT){ // 낮: 스티커 붙이기
      bgEl.style.background='linear-gradient(#ffe9ef,#fff6f8)';hemi.intensity=1.5;dl.intensity=1.1;
      const m=Math.min(10,Math.floor(clamp01(t/2.2)*12));if(m!==mk){mk=m;calM.material.map=calTex(m*1.0);calM.material.needsUpdate=true}
      F.rotation.y=t<2.2?Math.PI*0.92:0.5;armUp(F,1,t<2.2?0.75+Math.sin(t*14)*0.12:0);if(t>2.2){standPose(F)}
      fb.forEach((b,i)=>{b.position.set(-0.5+[-0.2,0.2,-0.12,0.15][i],1.6+i*0.24,-0.6);scaleBubble(b,t>ST[i]&&t<FD?pop((t-ST[i])/0.2):0)});
      fFace(F,t>FD-0.1?'frown':'smile');iFace(I,'flat');
      scaleBubble(ib,t>IB&&t<NIGHT?pop((t-IB)/0.22):0);ib.position.set(0.45,1.98,-0.2);
      fd.position.set(-0.5,1.55,-0.6);scaleBubble(fd,t>FD&&t<NIGHT?pop((t-FD)/0.2):0);
      I.position.set(0.6,0,-0.3);I.rotation.y=-0.35;standPose(I);
      chk.style.opacity=0;toast.style.opacity=0;fl.visible=false;scaleBubble(kb,0);
      cam.position.set(0.05,1.55,4.7-t*0.08);cam.lookAt(0.05,1.55,-0.8);
    }else if(t<DAY){ // 밤: ISTJ가 소파에서 하나씩 등록
      bgEl.style.background='linear-gradient(#20244a,#363c6e)';hemi.intensity=0.6;dl.intensity=0.35;
      fb.forEach(b=>scaleBubble(b,0));scaleBubble(ib,0);scaleBubble(fd,0);F.visible=false;
      I.position.set(1.55,0,-0.75);I.rotation.y=0;sitPose(I);iu.hip.position.y=0.6;iu.arms.forEach(a=>a.rotation.x=-1.2);iu.head.rotation.x=0.3;iFace(I,'flat');
      if(!iu.ph){iu.ph=holdObj(I,1,phoneMesh(),-0.62,0.1)}
      const lt=t-NIGHT;chk.style.opacity=1;popEl(chk,lt,0.1);
      let n=0;lns.forEach((d,i)=>{const on=lt>0.5+i*0.33;d.querySelector('.bx').classList.toggle('on',on);d.style.opacity=lt>0.3+i*0.33?1:0.25;if(on)n=i+1});
      cnt.textContent=`${Math.min(37,Math.round(n/LST.length*37))} / 37`;
      cam.position.set(1.4,1.5,2.4);cam.lookAt(1.5,1.2,-0.6);
    }else{ // 몇 달 뒤 낮: 꽃 + 카톡
      bgEl.style.background='linear-gradient(#ffe9ef,#fff6f8)';hemi.intensity=1.5;dl.intensity=1.1;chk.style.opacity=0;fb.forEach(b=>scaleBubble(b,0));scaleBubble(ib,0);scaleBubble(fd,0);
      if(iu.ph){iu.ph.visible=false}
      const lt=t-DAY;F.visible=true;F.position.set(-0.45,0,0);F.rotation.y=0.35;standPose(F);
      I.position.set(0.5,0,0.05);I.rotation.y=-0.5;standPose(I);iu.head.rotation.x=0;
      popEl(toast,t,TOAST);toast.style.opacity=t>TOAST?1:0;
      fl.visible=t>FLW;if(t>FLW){const k=ease((t-FLW)/0.4);fl.position.set(0.32-k*0.32,1.05,0.35);iu.arms[0].rotation.x=-1.2*k}
      fFace(F,t>KB?'oh':'smile');if(t>KB+0.9)fFace(F,'cry');fTears(F,t,t>KB+0.9);fu.arms[1].rotation.x=t>FLW+0.4?-1.2:0;
      scaleBubble(kb,t>KB?pop((t-KB)/0.22):0);kb.position.set(-0.45,1.78,0.1);
      iFace(I,'flat');iBlush(I,t>KB?0.7:0);
      if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
      cam.position.set(0,1.45,3.6-lt*0.1);cam.lookAt(0,1.45,0);
    }
    caption(1,t);renderer.render(scene,cam);
  };
};
