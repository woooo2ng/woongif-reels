// ---------- ENTJ 좀비편 전용 ----------
const EB='#ffe3de',EBF='#8a2414';
function bubJ(p,text,o={}){return topB(bub(p,text,{y:o.y??2.3,bg:o.bg||EB,fg:o.fg||EBF,fs:o.fs||64,size:o.size||0.0026}))}
const JC=[0x2d3142,0x3a3f55,0x4a4f6a,0x34404f,0x55506a,0x2c3e50,0x5a5f78,0x463e52];
const TIE=[0xff6b5a,0xe2554a,0xf08a5d,0xc0392b];
function brows(p,ang=0.22){const h=p.userData.head;const a=[];for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.018,0.012),basic(0x1a1a1a));b.position.set(s*0.09,0.318,0.236);b.rotation.z=-s*ang;h.add(b);a.push(b)}p.userData.brows=a;return p}
function suitUp(p,o={}){const u=p.userData;const col=o.shirt;
  const tie=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.36,0.012),lamb(o.tie??0xff6b5a));tie.position.set(0,0.4,0.166);u.hip.add(tie);
  const col2=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.08,0.012),lamb(0xf6f4f0));col2.position.set(0,0.6,0.164);u.hip.add(col2);
  for(const s of[-1,1]){const lap=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.3,0.012),lamb(new THREE.Color(col).multiplyScalar(0.8).getHex()));lap.position.set(s*0.1,0.46,0.168);lap.rotation.z=s*0.25;u.hip.add(lap)}
  return p}
function entj(r,o={}){const shirt=o.shirt??pick(r,JC);const p=addFace(makePerson(r,{shirt,pants:o.pants??0x262a36}));setFace(p,false);brows(p);suitUp(p,{shirt,tie:o.tie??pick(r,TIE)});
  if(o.long){const h=p.userData.head;const lh=new THREE.Mesh(new THREE.SphereGeometry(0.2,32,20),smooth(o.hair??0x2a2220));lh.scale.set(1.35,1.6,0.6);lh.position.set(0,0.02,-0.16);h.add(lh)}
  return p}
function hero(){return entj(rng(5151),{shirt:0x2d3142,tie:0xff6b5a})}
function zm(r,o){const z=zombie(r,o);const h=z.userData.head;z.userData.zm=h.children[h.children.length-1];return z}
function mouthOpen(z,k){const m=z.userData.zm;m.scale.set(1+0.4*k,1+5*k,1);m.position.y=0.15-0.04*k}
function cut(el,t,ts){el.style.background=`rgba(255,255,255,${0.6*clamp01(1-(t-ts)/0.15)*(t>=ts?1:0)})`}
function card(text){return div('yr out',text)}
function lerpAng(a,b,k){let d=((b-a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return a+d*k}
function face(p,tx,tz){p.rotation.y=Math.atan2(tx-p.position.x,tz-p.position.z)}
function signTex(text,bg,fg,w=512,h=160,fs=88){return canvasTex(w,h,(c,W2,H2)=>{c.fillStyle=bg;c.fillRect(0,0,W2,H2);c.fillStyle=fg;c.font=`900 ${fs}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W2/2,H2/2+4)})}
function signPlane(sc,text,bg,fg,x,y,z,w,h,ry=0,fs=88){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:signTex(text,bg,fg,Math.round(160*w/h),160,fs)}));m.position.set(x,y,z);m.rotation.y=ry;sc.add(m);return m}
function titleEls(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#ff6b5a;color:#fff">ENTJ × 좀비편</div><div class="title1 out">온 세상이</div><div class="title2 out" style="color:${C_T}">ENTJ인데</div><div class="title3 out">좀비 사태가 터진다면?</div>`);
  const E=['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s));
  return (t,TA)=>{const T0=0.05,out=clamp01((t-TA+0.25)/0.25),os=1-out;const [tag,t1,t2,t3]=E;
    tag.style.transform=`translateX(-50%) scale(${pop((t-T0)/0.3)*os})`;tag.style.opacity=os;
    t1.style.transform=`scale(${pop((t-T0-0.1)/0.35)*os})`;t1.style.opacity=clamp01((t-T0-0.1)/0.1)*os;
    t2.style.transform=`scale(${pop((t-T0-0.35)/0.4)*os})`;t2.style.opacity=clamp01((t-T0-0.35)/0.1)*os;
    t3.style.transform=`scale(${pop((t-T0-0.7)/0.4)*os})`;t3.style.opacity=clamp01((t-T0-0.7)/0.1)*os}}
function pen(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,0.26,8),lamb(0xe2332d));g.add(b);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(0.018,0.05,8),lamb(0x222222));tip.position.y=-0.155;tip.rotation.x=Math.PI;g.add(tip);return g}
function holdPen(p,t,k=1,ph=0){const u=p.userData,a=u.arms[1];a.rotation.x=-1.15*k+Math.sin(t*26+ph)*0.07*k;a.rotation.z=-0.25*k+Math.sin(t*19+ph)*0.05*k;
  if(!u.pen){const P=pen();a.add(P);P.position.set(0,-0.66,0.08);P.rotation.x=0.9;u.pen=P}u.pen.visible=k>0.3}
function crossArms(p,k=1){const u=p.userData;u.arms[0].rotation.x=-1.25*k;u.arms[1].rotation.x=-1.35*k;u.arms[0].rotation.z=0.95*k;u.arms[1].rotation.z=-0.95*k}
function desk(sc,x,z,o={}){const g=new THREE.Group();const tp=new THREE.Mesh(new THREE.BoxGeometry(o.w||1.5,0.08,0.8),lamb(o.col??0xd8c8b0));tp.position.y=0.78;g.add(tp);
  for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.78,0.7),lamb(0x8a8f9a));l.position.set(s*((o.w||1.5)/2-0.05),0.39,0);g.add(l)}
  g.position.set(x,0,z);sc.add(g);return g}
function monitor(sc,x,y,z,tex,w=0.75,h=0.48,ry=0){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.05),lamb(0x2a2d36));g.add(m);
  const s=new THREE.Mesh(new THREE.PlaneGeometry(w*0.92,h*0.88),tex?new THREE.MeshBasicMaterial({map:tex}):basic(0x9fd0ff));s.position.z=0.027;g.add(s);g.position.set(x,y,z);g.rotation.y=ry;sc.add(g);g.userData.s=s;return g}
// 빨간 펜 첨삭된 재난문자 텍스처
const alertTex=canvasTex(640,400,(c,w,h)=>{c.fillStyle='#fafafc';c.fillRect(0,0,w,h);c.fillStyle='#e2332d';c.fillRect(0,0,w,64);c.fillStyle='#fff';c.font=`900 38px ${FONT}`;c.fillText('긴급재난문자',22,45);
  c.fillStyle='#222';c.font=`900 40px ${FONT}`;c.fillText('좀비 사태 발생.',22,130);c.fillText('외출을 자제하시기',22,190);c.fillText('바랍니다.',22,250);
  c.strokeStyle='#e2332d';c.lineWidth=6;c.beginPath();c.moveTo(250,178);c.lineTo(340,178);c.stroke();c.fillStyle='#e2332d';c.font=`900 36px ${FONT}`;c.fillText('금지',350,150);
  c.beginPath();c.ellipse(500,300,110,46,-0.08,0,Math.PI*2);c.stroke();c.font=`900 30px ${FONT}`;c.fillText('대피 장소?',420,310);c.fillText('담당자 연락처 기재 요망',60,375)});
function zHorde(sc,r,n,o={}){const a=[];for(let i=0;i<n;i++){const z=zm(r);z.position.set((o.x||0)+(r()-0.5)*(o.w||6),0,(o.z||0)-r()*(o.d||8));sc.add(z);a.push({z,x0:z.position.x,z0:z.position.z,sp:0.5+r()*0.5})}return a}

// ===== 0. 밤 오피스 거리 좀비 떼(타이틀) → 재난문자 → "…문장이 왜 이래." 빨간 펜 첨삭 → 집집마다 첨삭 → 정부 상황실 피드백 폭주 =====
S[0]=()=>{
  const E=EV(0);const r=rng(1501);
  // A: 밤 오피스 거리
  const scA=new THREE.Scene();nightLights(scA);makeStreet(scA,r);
  const hz=zHorde(scA,r,26,{w:7,z:-6,d:16});hz.forEach(q=>q.z.rotation.y=0);
  const reds=[];for(const x of[-5,5]){const g=glowSprite('rgba(255,70,70,1)',3);g.position.set(x,4,-12);scA.add(g);reds.push(g)}
  const beam=new THREE.Mesh(new THREE.ConeGeometry(3,18,24,1,true),new THREE.MeshBasicMaterial({color:0xfff6d0,transparent:true,opacity:0.12,depthWrite:false,side:THREE.DoubleSide}));beam.position.set(0,9,-14);scA.add(beam);
  // B: 주인공 방
  const scB=new THREE.Scene();scB.add(new THREE.HemisphereLight(0xd8dcff,0x3a3450,1.4));const dB=new THREE.DirectionalLight(0xffe6c8,0.8);dB.position.set(2,5,6);scB.add(dB);
  roomBox(scB,{floor:0x6a5a4e,wall:0x4c4a6a,wall2:0x45425e});
  desk(scB,0,0.2,{w:1.8,col:0x8a6a4e});
  const H=hero();sitPose(H);H.position.set(0,-0.3,-0.55);H.rotation.y=0;scB.add(H);
  const lampG=glowSprite('rgba(255,226,170,1)',1.8);lampG.position.set(-0.7,1.3,0.0);scB.add(lampG);
  const winB=windowPlane(scB,1.6,2.0,-2.98,1.6,1.2,0x1c2340);
  // C: 아파트 단면 (집집마다 첨삭)
  const scC=new THREE.Scene();scC.add(new THREE.HemisphereLight(0xd8dcff,0x3a3450,1.3));const dC=new THREE.DirectionalLight(0xffffff,0.4);dC.position.set(2,6,8);scC.add(dC);
  const rooms=[];{const cols=3,rows=4,cw=2.4,chh=2.1,gx=0.35,gy=0.4,D=2.0;const Wt=cols*cw+(cols+1)*gx,Ht=rows*chh+(rows+1)*gy;const sl=lamb(0xb8aec8);
    for(let rr=0;rr<=rows;rr++){const m=new THREE.Mesh(new THREE.BoxGeometry(Wt,gy,D+0.3),sl);m.position.set(0,rr*(chh+gy)+gy/2,-D/2);scC.add(m)}
    for(let c=0;c<=cols;c++){const m=new THREE.Mesh(new THREE.BoxGeometry(gx,Ht,D+0.3),sl);m.position.set(-Wt/2+gx/2+c*(cw+gx),Ht/2,-D/2);scC.add(m)}
    const WC=[0xf4e6d2,0xdfe8f0,0xf0e2e8,0xe6eedd,0xf6ecd8];
    for(let c=0;c<cols;c++)for(let rr=0;rr<rows;rr++){const x=-Wt/2+gx+c*(cw+gx)+cw/2,y=gy+rr*(chh+gy);const wc=pick(r,WC);
      const box=new THREE.Mesh(new THREE.BoxGeometry(cw,chh,D),new THREE.MeshLambertMaterial({color:wc,side:THREE.BackSide,emissive:new THREE.Color(wc).multiplyScalar(0.25)}));box.position.set(x,y+chh/2,-D/2-0.15);scC.add(box);
      const dk=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.06,0.5),lamb(0x8a6a4e));dk.position.set(x,y+0.75,-0.7);scC.add(dk);
      const paper=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.32),new THREE.MeshBasicMaterial({map:alertTex}));paper.rotation.x=-Math.PI/2+0.5;paper.position.set(x,y+0.8,-0.55);scC.add(paper);
      const p=entj(r,{long:(c+rr)%3==1});sitPose(p);p.position.set(x,y-0.3,-1.2);scC.add(p);rooms.push({p,ph:r()*6})}
    scC.userData.H=Ht}
  // D: 정부 상황실
  const scD=new THREE.Scene();scD.add(new THREE.HemisphereLight(0xe8ecff,0x404a60,1.6));const dD=new THREE.DirectionalLight(0xffffff,0.6);dD.position.set(3,6,6);scD.add(dD);
  const flD=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0x3a4152));flD.rotation.x=-Math.PI/2;scD.add(flD);
  const bwD=new THREE.Mesh(new THREE.PlaneGeometry(30,8),lamb(0x2a3040));bwD.position.set(0,4,-4);scD.add(bwD);
  const wallScr=[];for(let i=0;i<3;i++)for(let j=0;j<2;j++){const m=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.25),new THREE.MeshBasicMaterial({map:alertTex}));m.position.set(-2.15+i*2.15,1.9+j*1.35,-3.97);scD.add(m);wallScr.push(m)}
  signPlane(scD,'재난안전 상황실','#1f3a6a','#ffffff',0,4.85,-3.96,3.6,0.6,0,100);
  desk(scD,0,0.3,{w:2.2,col:0xc8ccd6});monitor(scD,-0.75,1.17,0.55,alertTex,0.62,0.42,Math.PI-0.25);monitor(scD,0.75,1.17,0.55,alertTex,0.62,0.42,Math.PI+0.25);
  const OF=entj(r,{shirt:0x6a7fa8,tie:0x2c3e50,long:true});sitPose(OF);OF.position.set(0,-0.3,-0.3);OF.rotation.y=0;scD.add(OF);
  const OF2=entj(r,{shirt:0x55506a});standPose(OF2);OF2.position.set(-1.9,0,0.9);OF2.rotation.y=Math.PI*0.85;scD.add(OF2);
  const cA=cam(55),cB=cam(45),cC=cam(50),cD=cam(48);
  const title=titleEls();const flash=div('flash');const vig=div('vig');
  const ab=div('alertb','<div class="h"><i>긴급재난문자</i> 지금</div><div class="m">좀비 사태 발생.<br><span class="w1">외출을 자제하시기</span> 바랍니다.</div>');
  ab.style.top='170px';
  const mk=[div('mark','금지'),div('mark','대피 장소 누락!'),div('mark','담당자 연락처 기재 요망')];
  mk[0].style.cssText+='left:560px;top:250px;font-size:64px';mk[1].style.cssText+='left:560px;top:470px;font-size:50px';mk[2].style.cssText+='left:110px;top:600px;font-size:50px';
  const strike=div('strike');
  const cnt=div('chip2','접수된 피드백: <b>0건</b>');cnt.style.top='300px';
  const chip=div('chip2','정부 접수 피드백: <b>5,100만 건</b>');chip.style.top='300px';
  const cC1=div('chip2','첨삭 중: <b>전 국민</b>');cC1.style.top='300px';
  return t=>{
    const TA=E.alert,TP=E.pen,TM=E.marks,TO=E.office;
    hz.forEach((q,i)=>{zPose(q.z,t,1);q.z.position.z=q.z0+t*q.sp});
    reds.forEach((g,i)=>{const k=0.5+0.5*Math.sin(t*7+i*Math.PI);g.scale.set(3*k+0.5,3*k+0.5,1)});beam.rotation.z=Math.sin(t*0.8)*0.35;
    // 주인공
    sitPose(H);H.position.set(0,-0.3,-0.55);const u=H.userData;u.arms[0].rotation.x=-1.2;u.arms[0].rotation.z=0.2;u.head.rotation.x=0.25;
    holdPen(H,t,t>=TP?1:0);if(t<TP){u.arms[1].rotation.x=-1.2;u.arms[1].rotation.z=-0.2}
    rooms.forEach(q=>{sitPose(q.p);q.p.position.y=q.p.position.y;holdPen(q.p,t,1,q.ph);q.p.userData.head.rotation.x=0.35;q.p.userData.arms[0].rotation.x=-1.1});
    // 상황실
    sitPose(OF);OF.position.set(0,-0.3,-0.3);OF.rotation.y=0;{const a=OF.userData.arms;a[0].rotation.x=-2.95;a[1].rotation.x=-2.95;a[0].rotation.z=-0.12;a[1].rotation.z=0.12}OF.userData.head.rotation.x=0.45+Math.sin(t*3)*0.05;OF.userData.head.rotation.z=Math.sin(t*2.2)*0.12;
    standPose(OF2);OF2.userData.head.rotation.x=-0.1;
    wallScr.forEach((m,i)=>m.material.color.setScalar(0.75+0.25*Math.sin(t*9+i*2)));
    title(t,TA-0.3);
    let S2,C;
    if(t<TA){S2=scA;C=cA;bgEl.style.background='linear-gradient(#141228,#2c2648)';const k=ease(t/TA);C.position.set(0,1.6+k*0.8,11-k*1.5);C.lookAt(0,2.6+k*0.6,-10)}
    else if(t<TM+0.3){S2=scB;C=cB;bgEl.style.background='#1a1828';const k=ease((t-TA)/3);C.position.set(0.15,1.75,2.6-k*0.3);C.lookAt(0,1.95,-0.5)}
    else if(t<TO){S2=scC;C=cC;bgEl.style.background='linear-gradient(#141228,#2c2648)';const k=ease((t-TM-0.3)/1);C.position.set(0,5.2,14.5-k*1.0);C.lookAt(0,5.0,0)}
    else{S2=scD;C=cD;bgEl.style.background='#1a1f2c';const k=ease((t-TO)/6);C.position.set(0.9-k*0.5,2.2,4.4-k*0.7);C.lookAt(0,1.95,-1.5)}
    cut(flash,t,[TA,TM+0.3,TO].filter(x=>t>=x).pop()??-9);
    vig.style.opacity=t<TA?0.35+0.25*Math.sin(t*7):0;
    // 재난문자 카드 + 빨간 펜
    const showAB=t>=TA&&t<TM+0.3;ab.style.opacity=showAB?1:0;ab.style.transform=`scale(${showAB?pop((t-TA)/0.25):0})`;
    const pt=[TP+0.5,TP+1.3,TP+2.0];
    strike.style.opacity=showAB&&t>=TP+0.2?1:0;strike.style.width=`${clamp01((t-TP-0.2)/0.25)*330}px`;
    mk.forEach((m,i)=>{const on=showAB&&t>=pt[i];m.style.opacity=on?1:0;m.style.transform=`rotate(${[-6,4,-3][i]}deg) scale(${on?pop((t-pt[i])/0.2):0})`});
    chipPop(cC1,t,TM+0.45);if(t<TM+0.45||t>=TO)cC1.style.opacity=0;
    if(t>=TO&&t<E.chip){const n=Math.floor(51000000*Math.pow(clamp01((t-TO)/(E.chip-TO-0.3)),2.2));cnt.innerHTML=`접수된 피드백: <b>${fmt(n)}건</b>`;cnt.style.opacity=1;cnt.style.transform='translateX(-50%) scale(1)'}else cnt.style.opacity=0;
    chipPop(chip,t,E.chip);if(t<E.chip)chip.style.opacity=0;
    caption(0,t);renderer.render(S2,C);
  };
};

// ---------- 지하 주차장 ----------
function garage(sc,r){
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0x6f747c));fl.rotation.x=-Math.PI/2;sc.add(fl);
  for(let x=-8;x<=8;x+=2.6){const l=new THREE.Mesh(new THREE.PlaneGeometry(0.1,4.6),basic(0xf2f2e8));l.rotation.x=-Math.PI/2;l.position.set(x,0.01,-6.5);sc.add(l)}
  const ceil=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0x8a8f96));ceil.rotation.x=Math.PI/2;ceil.position.y=3.6;sc.add(ceil);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(40,4),lamb(0x9aa0a6));bw.position.set(0,2,-9);sc.add(bw);
  for(const [x,n] of [[-5,'B2-07'],[5,'B2-08']]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.7,3.6,0.7),lamb(0xd8d4c8));p.position.set(x,1.8,-2.5);sc.add(p);
    const st=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.6,0.72),lamb(0xf2c94c));st.position.set(x,0.3,-2.5);sc.add(st);signPlane(sc,n,'#2a6ab0','#ffffff',x,2.4,-2.14,0.66,0.3,0,90)}
  for(let i=0;i<4;i++){const c=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.6,3.2),lamb(pick(r,[0xd9d9de,0x3a3f55,0x8a2d2d,0x4f6a8a])));b.position.y=0.5;c.add(b);
    const tp=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.45,1.6),lamb(0x2a2d36));tp.position.set(0,1.0,-0.2);c.add(tp);c.position.set(-6.5+i*4.3,0,-6.6);sc.add(c)}
  for(let i=-2;i<=2;i++){const l=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.06,0.2),basic(0xf4f6ff));l.position.set(i*3.4,3.55,-1);sc.add(l);const g=glowSprite('rgba(235,245,255,1)',1.6);g.position.set(i*3.4,3.3,-1);sc.add(g)}
  // 셔터 (뒤쪽 출입구)
  const frame=new THREE.Mesh(new THREE.BoxGeometry(5.4,0.4,0.4),lamb(0x55595f));frame.position.set(0,3.2,-8.9);sc.add(frame);
  const shT=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#b8bcc2';c.fillRect(0,0,w,h);for(let i=0;i<16;i++){c.fillStyle=i%2?'#9aa0a8':'#c8ccd2';c.fillRect(0,i*16,w,8)}});
  const shutter=new THREE.Mesh(new THREE.BoxGeometry(5,3.0,0.12,10,8),new THREE.MeshLambertMaterial({map:shT}));shutter.position.set(0,1.5,-8.8);sc.add(shutter);
  const P0=shutter.geometry.attributes.position.array.slice();shutter.userData.P0=P0;
  const warn=new THREE.Mesh(new THREE.PlaneGeometry(5,0.25),new THREE.MeshBasicMaterial({map:canvasTex(512,26,(c,w,h)=>{for(let i=0;i<20;i++){c.fillStyle=i%2?'#222':'#f2c94c';c.beginPath();c.moveTo(i*30,0);c.lineTo(i*30+20,0);c.lineTo(i*30+5,h);c.lineTo(i*30-15,h);c.fill()}})}));warn.position.set(0,0.13,-8.72);sc.add(warn);
  return {shutter}}
function bulge(sh,k,t){const g=sh.geometry.attributes.position,P0=sh.userData.P0;for(let i=0;i<g.count;i++){const x=P0[i*3],y=P0[i*3+1];const w=Math.cos(x/2.5*Math.PI/2)*Math.cos(y/1.5*Math.PI/2);g.array[i*3+2]=P0[i*3+2]+w*0.35*k}g.needsUpdate=true}
function wboard(sc,r,tex){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.8,0.04),[lamb(0xcccccc),lamb(0xcccccc),lamb(0xcccccc),lamb(0xcccccc),new THREE.MeshLambertMaterial({map:tex}),lamb(0xeeeeee)]);b.position.y=1.55;g.add(b);
  for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.04,1.2,0.04),lamb(0x8a8f9a));l.position.set(s*0.45,0.6,0);g.add(l);const w=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),lamb(0x222222));w.position.set(s*0.45,0.05,0);g.add(w)}
  sc.add(g);return g}
const WBTX=['생존 전략','지휘 체계','탈출 로드맵','식량 계획','역할 분담'].map((tt,i)=>canvasTex(256,190,(c,w,h)=>{c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h);c.fillStyle=['#e2332d','#2a6ab0','#1f8a4c','#8a3ab0','#d9822b'][i];c.font=`900 36px ${FONT}`;c.textAlign='center';c.fillText(tt,w/2,48);c.font=`900 26px ${FONT}`;c.fillText('리더: 나',w/2,96);c.strokeStyle=c.fillStyle;c.lineWidth=4;c.beginPath();c.moveTo(40,130);c.lineTo(110,130);c.lineTo(140,165);c.moveTo(150,130);c.lineTo(220,130);c.stroke()}));
function laptop(col=0xffffff,tex){const g=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.03,0.3),lamb(0xb8bcc4));g.add(base);
  const lid=new THREE.Group();const lm=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.3,0.02),lamb(0xb8bcc4));lm.position.y=0.15;lid.add(lm);
  const s=new THREE.Mesh(new THREE.PlaneGeometry(0.38,0.26),tex?new THREE.MeshBasicMaterial({map:tex}):basic(col));s.position.set(0,0.15,0.012);lid.add(s);lid.position.z=-0.15;g.add(lid);g.userData.lid=lid;return g}
const slideTex=(n,tot,col)=>canvasTex(256,180,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle=col;c.fillRect(0,0,w,40);c.fillStyle='#fff';c.font=`900 26px ${FONT}`;c.fillText('생존 전략 v1',12,29);
  c.fillStyle='#333';c.font=`900 22px ${FONT}`;c.fillText('1. 지휘 체계',16,80);c.fillText('2. 탈출 경로',16,112);c.fillText('3. 결론',16,144);c.fillStyle=col;c.font=`900 26px ${FONT}`;c.fillText(`${n}/${tot}`,w-60,h-14)});

// ===== 1. 지하 주차장 10명 → 화이트보드 10개 → "그럼 제가 정리하죠." 합창 → 노트북 PPT 대결 → 셔터 쾅쾅 =====
S[1]=()=>{
  const E=EV(1);const r=rng(1511);bgEl.style.background='#20232b';
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xeef2ff,0x50545c,1.6));const dl=new THREE.DirectionalLight(0xffffff,0.5);dl.position.set(2,6,6);sc.add(dl);
  const G=garage(sc,r);
  const ppl=[];const H=hero();
  const pos=[[-3.6,-0.6],[-2.4,0.6],[-1.2,-0.4],[0,0.9],[1.2,-0.4],[2.4,0.6],[3.6,-0.6],[-3.0,2.0],[3.0,2.0],[0,-1.6]];
  pos.forEach(([x,z],i)=>{const p=i==3?H:entj(r,{long:i%4==1});p.position.set(x,0,z);sc.add(p);
    const wb=wboard(sc,r,WBTX[i%5]);const side=x<0?-1:1;
    const b=bubJ(p,'그럼 제가 정리하죠.',{fs:56,size:0.0027});const lp=laptop(0xffffff,slideTex(1,i==3?3:i==5?2:4,['#e2332d','#2a6ab0','#1f8a4c'][i%3]));sc.add(lp);
    ppl.push({p,wb,b,x,z,side,lp,i})});
  ppl.forEach(q=>{q.ang=-q.x*0.09;q.p.rotation.y=q.ang});
  const hb=bubJ(H,'3장이면 끝납니다.',{fs:56,size:0.0022});const jb=bubJ(ppl[5].p,'저는 2장이요.',{fs:56,size:0.0022});
  const c1=cam(52);const vig=div('vig');const flash=div('flash');
  const chip=div('chip2','지휘관 <b>10명</b> · 대원 <b>0명</b>');chip.style.top='300px';
  return t=>{
    const TC=E.chorus,TL=E.laptop,T3=at(1,'n3');
    ppl.forEach(q=>{const p=q.p;standPose(p);p.rotation.y=q.ang;
      // 화이트보드 끌고 들어옴
      const k=ease(clamp01((t-0.25-q.i*0.08)/0.9));const bx=q.x+q.side*(6-5.3*k),bz=q.z-0.75;q.wb.position.set(bx-q.side*0.0,0,bz);q.wb.rotation.y=q.ang*0.4;
      if(k<1){walkPose(p,t*9,0.4*(1-k))}
      if(t>=TC-0.15&&t<TL){p.userData.arms[1].rotation.x=-1.6;p.userData.arms[1].rotation.z=-0.3}
      // 노트북 펼치기
      const lk=ease(clamp01((t-TL-q.i*0.06)/0.35));q.lp.visible=t>=TL;const a=p.rotation.y;q.lp.position.set(p.position.x+Math.sin(a)*0.45,1.08,p.position.z+Math.cos(a)*0.45);q.lp.rotation.y=a+Math.PI;q.lp.userData.lid.rotation.x=-1.9*lk+0.0;
      if(t>=TL){p.userData.arms[0].rotation.x=-1.0;p.userData.arms[1].rotation.x=-1.0;q.lp.rotation.y=a}
      scaleBubble(q.b,(t>=TC&&t<TC+1.9)?pop((t-TC-q.i*0.04)/0.25):0);
      // 셔터 소리에 다들 살짝 움찔
      p.userData.head.rotation.y=0});
    scaleBubble(hb,(t>=at(1,'h3',1.0)&&t<endOf(1,'h3',0.4))?pop((t-at(1,'h3',1.0))/0.25):0);
    scaleBubble(jb,(t>=at(1,'j1')&&t<endOf(1,'j1',0.5))?pop((t-at(1,'j1'))/0.25):0);
    // 셔터
    let bk=0;(E.shut||[]).forEach(s=>{const d=t-s;if(d>=0&&d<0.35)bk=Math.max(bk,(1-d/0.35)*(0.4+0.6*s/14))});bulge(G.shutter,bk,t);
    // 카메라
    if(t<TC+1.9){const k=ease(t/3);c1.position.set(0,3.2-k*0.6,9.5-k*1.5);c1.lookAt(0,1.4,-1)}
    else if(t<at(1,'j1')){c1.position.set(0.3,2.05,3.6);c1.lookAt(0,1.85,0.9)}
    else if(t<T3){c1.position.set(2.2,2.05,3.4);c1.lookAt(2.4,1.85,0.6)}
    else{const k=ease((t-T3)/4);c1.position.set(0,2.4+k*0.4,6.5+k*2.5);c1.lookAt(0,1.6,-5)}
    c1.position.x+=bk*Math.sin(t*90)*0.04;
    cut(flash,t,[TC+1.9,at(1,'j1'),T3].filter(x=>t>=x).pop()??-9);
    vig.style.opacity=0.15+0.6*beatPulse(1,t)*clamp01((t-1)/2);
    chipPop(chip,t,E.chip);if(t<E.chip||t>=TL+0.2&&t<T3)chip.style.opacity=0;if(t>=T3){chip.style.opacity=1;chip.style.transform='translateX(-50%) scale(1)'}
    caption(1,t);renderer.render(sc,c1);
  };
};

// ===== 2. 셔터 뚫림 → 좀비 떼 → 주인공만 남아 훑어봄(칩 3개) → 명함 → 좀비 떼 정지 → 명함 받음 → 9명이 뒤로 줄 섬 =====
function bizCard(){return new THREE.Mesh(new THREE.BoxGeometry(0.3,0.18,0.01),[lamb(0xffffff),lamb(0xffffff),lamb(0xffffff),lamb(0xffffff),new THREE.MeshBasicMaterial({map:canvasTex(300,180,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='#ff6b5a';c.fillRect(0,0,12,h);c.fillStyle='#222';c.font=`900 34px ${FONT}`;c.fillText('생존본부',34,70);c.font=`800 24px ${FONT}`;c.fillStyle='#666';c.fillText('대표 · 인재 영입 담당',34,118)})}),lamb(0xffffff)])}
S[2]=()=>{
  const E=EV(2);const r=rng(1521);bgEl.style.background='#20232b';
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xeef2ff,0x50545c,1.5));const dl=new THREE.DirectionalLight(0xffffff,0.5);dl.position.set(2,6,6);sc.add(dl);
  const G=garage(sc,r);const red=new THREE.PointLight(0xff3030,0,14,1.4);red.position.set(0,2.5,-6);sc.add(red);
  const H=hero();H.position.set(0,0,1.6);H.rotation.y=Math.PI;sc.add(H);
  const BZ=zm(r,{shirt:0x7f9483});BZ.scale.setScalar(1.12);sc.add(BZ);
  const hz=[];for(let i=0;i<18;i++){const z=zm(r);sc.add(z);hz.push({z,x:(r()-0.5)*5.4,z0:-9.5-r()*3,zt:-1.6-r()*3.6,sp:r()})}
  const sv=[];const SP=[[-3.2,2.6],[-2.2,3.2],[2.2,3.2],[3.2,2.6],[-1.4,3.8],[1.4,3.8],[-2.6,4.2],[2.6,4.2],[0.6,4.6]];
  SP.forEach(([x,z],i)=>{const p=entj(r,{long:i%4==1});p.position.set(x,0,z);p.rotation.y=Math.PI;sc.add(p);sv.push({p,x,z,i})});
  const BC=bizCard();sc.add(BC);
  const sp=glowSprite('rgba(255,250,200,1)',0.35);H.userData.head.add(sp);sp.position.set(0.1,0.27,-0.3);
  const c1=cam(50);const vig=div('vig');const flash=div('flash');
  const ch=[div('chip2','셔터 파괴: <b>3분</b>'),div('chip2','근무 가능: <b>24시간 무휴</b>'),div('chip2','퇴근 개념: <b>없음</b>')];ch.forEach((c,i)=>c.style.top=(280+i*100)+'px');
  const hire=div('chip2','첫 영입: <b>좀비 1명</b>');hire.style.top='300px';
  return t=>{
    const TS=E.still,TE=E.eye,TCd=E.card,TF=E.freeze,TT=E.take,TL=E.line;
    // 셔터: 뚫리며 위로 찌그러져 올라감
    const ck=ease(clamp01((t-E.crash)/0.35));G.shutter.position.y=1.5+ck*1.7;G.shutter.rotation.x=-0.5*ck;G.shutter.scale.y=1-0.55*ck;bulge(G.shutter,ck*-1.2,t);
    red.intensity=t<TS?(2+2*Math.sin(t*8)):0;
    const frozen=t>=TCd;
    // 좀비 떼 돌진 → 정지
    const runK=t<TS?t:TS+(Math.min(t,TCd)-TS)*0.25;
    hz.forEach((q,i)=>{const k=clamp01((runK-0.15-q.sp*0.4)/2.2);q.z.position.set(q.x,0,q.z0+(q.zt-q.z0)*ease(k));q.z.rotation.y=0;
      if(!frozen)zPose(q.z,t,k<1?1:0.2);else{zPose(q.z,TCd,0)}});
    // 대장 좀비
    const bk=ease(clamp01((runK-0.1)/2.0));BZ.position.set(0.1,0,-8.5+(-0.2+8.5)*bk);BZ.rotation.y=0;
    if(!frozen){zPose(BZ,t,bk<1?1:0.2)}else{zPose(BZ,TCd,0)}
    mouthOpen(BZ,t<TS?ease(clamp01((t-0.5)/0.4)):Math.max(0,1-(t-TS)/0.3)*(t<TCd?0.6:1)*(t>=TCd&&t<TT?1:0));
    if(t>=TCd&&t<TT){BZ.userData.head.rotation.z=0.28-0.25*ease((t-TCd)/0.4)}
    // 명함 받기
    const u=H.userData;standPose(H);H.position.set(0,0,1.6);H.rotation.y=Math.PI;
    if(t>=TS-0.1&&t<TE)u.head.rotation.x=Math.sin((t-TS)*1.8)*0.18; // 위아래로 훑어봄
    const hand=t>=at(2,'h5',0.4)&&t<TT+0.2;const hk=ease(clamp01((t-at(2,'h5',0.4))/0.3));
    if(hand){u.arms[1].rotation.x=-1.4*hk;u.arms[1].rotation.z=0.1*hk}
    if(t>=TT+0.2&&t<TL){crossArms(H,ease(clamp01((t-TT-0.2)/0.3)))}
    if(t>=TL)crossArms(H,1);
    const bzA=BZ.userData.arms[1];
    if(t<at(2,'h5',0.5)){BC.visible=false}
    else{BC.visible=true;if(t<TT){H.updateMatrixWorld(true);u.arms[1].children[1].getWorldPosition(_v);BC.position.set(_v.x,_v.y,_v.z-0.12);BC.rotation.set(0,0,0)}
      else{const k=ease(clamp01((t-TT)/0.3));BZ.updateMatrixWorld(true);bzA.children[1].getWorldPosition(_v);BC.position.set(_v.x,_v.y+0.1,_v.z+0.05);BC.rotation.set(-0.3,0,0)}}
    if(t>=TT){bzA.rotation.x=-1.0;BZ.userData.head.rotation.x=0.45}
    sp.visible=t>=TE&&t<TE+0.8;const s2=0.2+0.3*Math.sin(clamp01((t-TE)/0.8)*Math.PI);sp.scale.set(s2,s2,1);
    // 생존자: 뒷걸음 → 줄 서기
    sv.forEach(q=>{const p=q.p;standPose(p);
      if(t<TL){const back=ease(clamp01((t-0.4)/0.8));p.position.set(q.x,0,q.z+back*0.8);p.rotation.y=Math.PI;scream(p,0.5*back*(t<TS?1:0.4))}
      else{const k=ease(clamp01((t-TL-q.i*0.07)/0.9));const tx=(q.i%3-1)*0.75,tz=2.6+Math.floor(q.i/3)*0.75;p.position.set(q.x+(tx-q.x)*k,0,q.z+0.8+(tz-q.z-0.8)*k);p.rotation.y=Math.PI;if(k<1)walkPose(p,t*10,0.5);else standPose(p)}});
    // 카메라
    if(t<TS){const k=ease(t/TS);c1.position.set(0.6,3.8,9.2-k*0.6);c1.lookAt(0,1.2,-3)}
    else if(t<TE){const k=(t-TS)/(TE-TS);c1.position.set(-1.0,2.2,3.6);c1.lookAt(0.1,1.2+Math.sin(k*Math.PI)*0.9,-0.2)}
    else if(t<TF){c1.position.set(1.1,1.95,0.4);c1.lookAt(-0.1,1.75,1.6)}
    else if(t<TL){const k=ease((t-TF)/1.2);c1.position.set(3.4-k*0.3,1.95,0.9);c1.lookAt(0,1.55,0.75)}
    else{const k=ease((t-TL)/3);c1.position.set(0,3.9+k*0.6,-4.6-k*0.8);c1.lookAt(0,1.3,2.8)}
    if(t<0.5)c1.position.x+=Math.sin(t*70)*0.06*(1-t/0.5);
    cut(flash,t,[0.12,TS,TE,TF,TL].filter(x=>t>=x).pop()??-9);
    vig.style.opacity=t<TS?(0.25+0.6*beatPulse(2,t)):0;
    ch.forEach((c,i)=>{const t0=[E.c1,E.c2,E.c3][i];chipPop(c,t,t0);if(t<t0||t>=TE+0.3)c.style.opacity=0});
    chipPop(hire,t,TT+0.25);if(t<TT+0.25||t>=TL+0.3)hire.style.opacity=0;
    caption(2,t);renderer.render(sc,c1);
  };
};

// ===== 3. '1개월 후' 팀장 사원증 → 조직도 → 물류창고 실적 체크 "달성률 87%. 아쉽네요." → 팀장 좀비 재촉 → 속보 → 밭 가는 좀비들 =====
function badgeTex(t1,t2){return canvasTex(200,260,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='#ff6b5a';c.fillRect(0,0,w,60);c.fillStyle='#fff';c.font=`900 30px ${FONT}`;c.textAlign='center';c.fillText('생존본부',w/2,42);
  c.fillStyle='#a6c494';c.beginPath();c.arc(w/2,122,40,0,Math.PI*2);c.fill();c.fillStyle='#222';c.font=`900 46px ${FONT}`;c.fillText(t1,w/2,212);c.font=`800 24px ${FONT}`;c.fillStyle='#777';c.fillText(t2,w/2,245)})}
function addBadge(z,t1,t2,s=1){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.16*s,0.21*s),new THREE.MeshBasicMaterial({map:badgeTex(t1,t2)}));m.position.set(0.1,0.42,0.172);z.userData.hip.add(m);return m}
function crate(col=0xc9a46b){const m=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.32,0.36),lamb(col));return m}
S[3]=()=>{
  const E=EV(3);const r=rng(1531);
  // A: 팀장 사원증 클로즈업
  const scA=new THREE.Scene();scA.add(new THREE.HemisphereLight(0xfff6ee,0x707070,1.7));const dA=new THREE.DirectionalLight(0xffffff,0.6);dA.position.set(2,5,6);scA.add(dA);
  const bwA=new THREE.Mesh(new THREE.PlaneGeometry(20,8),lamb(0xe8e2d6));bwA.position.set(0,4,-2);scA.add(bwA);const flA=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0xbfb4a0));flA.rotation.x=-Math.PI/2;scA.add(flA);
  const BZ=zm(r,{shirt:0x7f9483});BZ.scale.setScalar(1.12);BZ.position.set(0,0,0);scA.add(BZ);const bdg=addBadge(BZ,'팀장','좀비 1호',1.15);
  // B: 물류창고
  const scB=new THREE.Scene();scB.add(new THREE.HemisphereLight(0xfff6ee,0x707070,1.7));const dB=new THREE.DirectionalLight(0xffffff,0.7);dB.position.set(4,8,6);scB.add(dB);
  const flB=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0xa8a49c));flB.rotation.x=-Math.PI/2;scB.add(flB);
  const bwB=new THREE.Mesh(new THREE.PlaneGeometry(40,9),lamb(0xd8d4cc));bwB.position.set(0,4.5,-8);scB.add(bwB);
  signPlane(scB,'생존본부 물류센터','#ff6b5a','#ffffff',0,5.4,-7.95,5.2,0.9,0,100);
  for(const x of[-5.5,5.5])for(let lv=0;lv<3;lv++){const sh=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.08,1.2),lamb(0x4a6a9a));sh.position.set(x,0.5+lv*1.2,-4);scB.add(sh);for(let k=0;k<4;k++){const c=crate();c.position.set(x-0.85+k*0.57,0.7+lv*1.2,-4);scB.add(c)}}
  const line=new THREE.Mesh(new THREE.PlaneGeometry(0.12,30),basic(0xf2c94c));line.rotation.x=-Math.PI/2;line.position.set(-0.9,0.01,0);scB.add(line);
  const wk=[];for(let i=0;i<10;i++){const z=zm(r);addBadge(z,'사원','');sc_add(scB,z);const cr=crate();z.userData.hip.add(cr);cr.position.set(0,0.35,0.42);wk.push({z,ph:i*0.55})}
  function sc_add(s,o){s.add(o)}
  const TL=zm(r,{shirt:0x7f9483});TL.scale.setScalar(1.12);addBadge(TL,'팀장','좀비 1호',1.15);TL.position.set(1.6,0,0.6);TL.rotation.y=-0.9;scB.add(TL);
  const H=hero();H.position.set(2.8,0,1.6);H.rotation.y=-1.6;scB.add(H);
  const tab=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.22,0.02),lamb(0x222222));H.userData.arms[0].add(tab);tab.position.set(0,-0.62,0.12);tab.rotation.x=1.2;
  const tlb=bubZ(TL,'으어어!',{fs:64,size:0.0024});
  // C: 밭
  const scC=new THREE.Scene();scC.add(new THREE.HemisphereLight(0xffffff,0x8a8070,1.8));const dC=new THREE.DirectionalLight(0xfff2dc,1.0);dC.position.set(-4,8,6);scC.add(dC);
  const flC=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x9cc47a));flC.rotation.x=-Math.PI/2;scC.add(flC);
  for(let i=0;i<7;i++){const row=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.2,40),lamb(0x8a6a4a));row.position.set(-6+i*2,0.1,-10);scC.add(row);for(let k=0;k<14;k++){const sp=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.4,5),lamb(0x5aa04a));sp.position.set(-6+i*2,0.4,-k*1.6+2);scC.add(sp)}}
  const fz=[];for(let i=0;i<12;i++){const z=zm(r);addBadge(z,'사원','');z.position.set(-5+(i%6)*2,0.2,-1-Math.floor(i/6)*4);z.rotation.y=0;scC.add(z);
    const hoe=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1.1,6),lamb(0x8a6a4e));hoe.add(st);const bl=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.04,0.14),lamb(0x777777));bl.position.set(0,-0.55,0.06);hoe.add(bl);z.userData.arms[1].add(hoe);hoe.position.set(0,-0.6,0.2);hoe.rotation.x=1.3;fz.push(z)}
  for(const x of[-14,14]){const t2=tree(scC,x,-14,1.6)}
  const cA=cam(40),cB=cam(50),cC=cam(52);
  const yr=card('1개월 후');const flash=div('flash');
  const org=div('org','<div class="ob top">팀장 · 좀비 1호</div><div class="olines"></div><div class="orow"></div>');const orow=org.querySelector('.orow');const ob=[];for(let i=0;i<8;i++){const b=document.createElement('div');b.className='ob';b.textContent='사원';orow.appendChild(b);ob.push(b)}
  const tv=div('tv','<div class="live">LIVE</div><div class="hd">[속보] 좀비 사태 이후</div><div class="big">경제 성장률<br>역대 최고</div><div class="tick">&nbsp;&nbsp;좀비 고용률 100% · 물류 처리 속도 +900% · 야근률 100%&nbsp;&nbsp;좀비 고용률 100% · 물류 처리 속도 +900%</div>');
  const tabEl=div('tabl','<div class="th">이번 주 달성률</div><div class="bar"><i></i></div><div class="pc">87%</div>');
  const chip=div('chip2','좀비 생산성 <b>+900%</b>');chip.style.top='300px';
  return t=>{
    yr.style.opacity=t<0.45?1:clamp01(1-(t-0.45)/0.1);
    const TB=E.badge,TM=E.mont1,TW=E.mont3,TY=E.yell,TN=E.news,T5=at(3,'n5');
    zPose(BZ,t,0);BZ.userData.head.rotation.x=-0.1;
    bdg.scale.setScalar(t>=TB?pop((t-TB)/0.25):0.001);
    // 창고 작업
    const fast=t>=TY+0.3?2.3:1;
    wk.forEach((q,i)=>{const z=q.z;const ph=((t*0.12*fast+q.ph*0.1)%1);walkPose(z,t*7*fast,0.45);const u=z.userData;u.arms[0].rotation.x=-1.0;u.arms[1].rotation.x=-1.0;u.head.rotation.z=0.2;
      z.position.set(-0.4+(i%2)*-1.0,0,6-ph*16);z.rotation.y=Math.PI});
    zPose(TL,t,0);TL.rotation.y=-0.9;
    if(t>=at(3,'z3')&&t<TY){TL.userData.head.rotation.y=0.4;TL.userData.head.rotation.x=0.3}
    if(t>=TY&&t<TY+1.2){TL.rotation.y=lerpAng(-0.9,Math.PI*0.95,ease((t-TY)/0.25));armUp(TL,1,0.9)}
    scaleBubble(tlb,0);
    standPose(H);H.position.set(2.8,0,1.6);H.rotation.y=-1.6;H.userData.arms[0].rotation.x=-1.25;H.userData.arms[0].rotation.z=0.35;H.userData.head.rotation.x=t<endOf(3,'h6',-1.0)?0.35:0.0;
    fz.forEach((z,i)=>{standPose(z);const s=Math.sin(t*5+i);z.userData.arms[1].rotation.x=-0.9-s*0.5;z.userData.arms[0].rotation.x=-0.8-s*0.4;z.userData.hip.rotation.x=0.25+s*0.1;z.userData.head.rotation.z=0.2});
    let S2,C;
    if(t<TM){S2=scA;C=cA;bgEl.style.background='#e8e2d6';const k=ease((t-0.4)/1);C.position.set(0.25,1.85,2.4-k*0.8);C.lookAt(0.1,1.4,0)}
    else if(t<TW){S2=scA;C=cA;bgEl.style.background='#e8e2d6';C.position.set(0,1.8,4.4);C.lookAt(0,1.6,0)}
    else if(t<T5){S2=scB;C=cB;bgEl.style.background='#d8d4cc';
      if(t<TN){const k=ease((t-TW)/(TN-TW));C.position.set(5.2-k*0.8,2.6,5.6-k*0.4);C.lookAt(0.6,1.3,-0.4)}else{C.position.set(5.6,3.2,8.0);C.lookAt(0,1.4,-1.5)}}
    else{S2=scC;C=cC;bgEl.style.background='linear-gradient(#8fc8ff,#d8eeff)';const k=ease((t-T5)/3);C.position.set(0,3.4+k*1.5,7-k*0.5+k*2);C.lookAt(0,0.9,-6)}
    cut(flash,t,[TM,TW,T5].filter(x=>t>=x).pop()??-9);
    // 조직도
    const oo=t>=TM&&t<TW;org.style.opacity=oo?1:0;org.style.transform=`translateX(-50%) scale(${oo?pop((t-TM)/0.25):0})`;ob.forEach((b,i)=>{const t0=TM+0.25+i*0.06;b.style.transform=`scale(${oo&&t>=t0?pop((t-t0)/0.2):0})`});
    // 태블릿
    const tt=t>=at(3,'h6',0.4)&&t<endOf(3,'h6',0.3);tabEl.style.opacity=tt?1:0;tabEl.style.transform=`translateX(-50%) scale(${tt?pop((t-at(3,'h6',0.4))/0.25):0})`;tabEl.querySelector('.bar i').style.width=`${87*clamp01((t-at(3,'h6',0.5))/0.8)}%`;tabEl.querySelector('.pc').textContent=Math.round(87*clamp01((t-at(3,'h6',0.5))/0.8))+'%';
    // TV
    const tvon=t>=TN&&t<T5;tv.style.opacity=tvon?1:0;tv.style.transform=`scale(${tvon?pop((t-TN)/0.25):0})`;tv.querySelector('.tick').style.textIndent=`${-((t-TN)*160)%900}px`;
    chipPop(chip,t,T5+0.4);if(t<T5+0.4)chip.style.opacity=0;
    caption(3,t);renderer.render(S2,C);
  };
};

// ===== 4. '1년 후' 광장 좀비 노조 파업(확성기 = 팀장 좀비) → 건물 위 팔짱 낀 주인공 "요구 사항, 3장으로…" → 풀백 + 엔딩 =====
function picket(text,col='#ffffff'){const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1.0,6),lamb(0x8a6a4e));st.position.y=-0.45;g.add(st);
  const tx=canvasTex(320,220,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle='#e2332d';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#222';c.textAlign='center';c.font=`900 64px ${FONT}`;c.fillText(text[0],w/2,92);c.font=`900 38px ${FONT}`;c.fillStyle='#e2332d';c.fillText(text[1],w/2,160)});
  const b=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.44,0.02),[lamb(0xffffff),lamb(0xffffff),lamb(0xffffff),lamb(0xffffff),new THREE.MeshBasicMaterial({map:tx}),new THREE.MeshBasicMaterial({map:tx})]);b.position.y=0.18;g.add(b);return g}
function headband(z){const h=z.userData.head;const m=new THREE.Mesh(new THREE.TorusGeometry(0.255,0.03,6,30),lamb(0xe2332d));m.rotation.x=Math.PI/2;m.position.y=0.32;h.add(m)}
S[4]=()=>{
  const E=EV(4);const r=rng(1541);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a8070,1.7));const dl=new THREE.DirectionalLight(0xfff2dc,1.0);dl.position.set(-4,9,8);sc.add(dl);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0xd8d2c6));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const bld=makeBuilding(r,12,14,6,{wall:'#c9d3dc',win:'#5d7590',lit:0.0});bld.position.set(0,bld.position.y,-9);sc.add(bld);
  signPlane(sc,'생존본부','#ff6b5a','#ffffff',0,3.6,-5.95,4,0.9,0,100);
  const bal=new THREE.Mesh(new THREE.BoxGeometry(3,0.2,1.4),lamb(0xb8c0c8));bal.position.set(0,8.0,-5.3);sc.add(bal);
  const rail=new THREE.Mesh(new THREE.BoxGeometry(3,0.5,0.06),lamb(0xe8ecf0));rail.position.set(0,8.35,-4.62);sc.add(rail);
  for(const x of[-16,16]){const b2=makeBuilding(r,8,10+r()*6,6,{wall:'#d6c2b0',lit:0});b2.position.set(x,b2.position.y,-12);sc.add(b2)}
  const H=hero();H.position.set(0,8.1,-5.2);sc.add(H);
  const TXTS=[['으어','(야근 반대)'],['으어','(주말 보장)'],['으어어','(사람답게 살고 싶다)']];
  const cr=[];for(let row=0;row<6;row++)for(let col=0;col<8;col++){const z=zm(r);headband(z);const x=-5.6+col*1.6+(row%2)*0.8,zz=1.5+row*1.3;z.position.set(x,0,zz);z.rotation.y=Math.PI;sc.add(z);
    let pk=null;if((row+col)%2==0){pk=picket(TXTS[(row*3+col)%3]);z.userData.arms[1].add(pk);pk.position.set(0,-0.6,0);pk.rotation.x=Math.PI}
    cr.push({z,pk,ph:r()*6,row,col})}
  const LZ=zm(r,{shirt:0x7f9483});LZ.scale.setScalar(1.12);headband(LZ);addBadge(LZ,'팀장','노조 위원장',1.15);LZ.position.set(0.4,0,0.2);LZ.rotation.y=Math.PI*0.9;sc.add(LZ);
  const meg=new THREE.Mesh(new THREE.ConeGeometry(0.14,0.36,14,1,true),new THREE.MeshLambertMaterial({color:0xf2f2f2,side:THREE.DoubleSide}));LZ.userData.arms[1].add(meg);meg.position.set(0,-0.62,0.18);meg.rotation.x=-Math.PI/2;
  const c1=cam(50);
  const yr=card('1년 후');const flash=div('flash');
  const tab=div('tabl','<div class="th">협상 안건 정리</div><div class="ln">1. 야근 → <s>매일</s> 주 3회</div><div class="ln">2. 주말 → 격주</div><div class="ln">3. 결론 → 3장으로</div>');
  const fin=div('chip2','좀비 노조 가입률 <b>100%</b>');fin.style.top='300px';
  const e1=div('endt1 out','다음 좀비편은?'),e2=div('endt2 out','팔로우하고 기다려 주세요');
  return t=>{
    yr.style.opacity=t<0.45?1:clamp01(1-(t-0.45)/0.1);
    bgEl.style.background='linear-gradient(#8fc8ff,#e6f3ff)';
    const TCh=E.chant,TLk=E.look,T6=at(4,'n6');
    const beatK=Math.abs(Math.sin((t-TCh)*Math.PI*2.1));
    cr.forEach(q=>{const z=q.z;standPose(z);z.userData.head.rotation.z=0.15;
      const up=t>=TCh-0.1?0.75+0.25*beatK:0.6;armUp(z,1,up);z.userData.arms[0].rotation.x=-0.3;z.userData.hip.position.y=0.8+0.05*beatK*(t>=TCh?1:0)});
    standPose(LZ);armUp(LZ,1,0.85);LZ.userData.arms[1].rotation.z=0.0;LZ.userData.arms[1].rotation.x=-1.6;armUp(LZ,0,0.6+0.4*beatK);LZ.userData.head.rotation.x=-0.15;
    standPose(H);crossArms(H,1);H.userData.head.rotation.x=0.35;
    if(t<TLk){const k=ease((t-0.4)/(TLk-0.4));c1.position.set(1.4,1.9,-1.6+k*0.6);c1.lookAt(0.2,1.9,1.2)}
    else if(t<T6){c1.position.set(0.6,9.3,-1.6);c1.lookAt(0,10.3,-5.2)}
    else{const k=ease((t-T6)/4);c1.position.set(0,6+k*4,14+k*10);c1.lookAt(0,3.5,-2)}
    cut(flash,t,[TLk,T6].filter(x=>t>=x).pop()??-9);
    const tb=t>=at(4,'h7',0.3)&&t<T6;tab.style.opacity=tb?1:0;tab.style.transform=`translateX(-50%) scale(${tb?pop((t-at(4,'h7',0.3))/0.25):0})`;
    const eo=t>=E.end;
    chipPop(fin,t,E.chip);if(t<E.chip||eo)fin.style.opacity=0;
    popEl(e1,t,E.end);popEl(e2,t,E.end+0.2);if(!eo){e1.style.opacity=0;e2.style.opacity=0}
    if(!eo)caption(4,t);else{const c=ui.querySelector('.cap');if(c)c.style.opacity=0}
    renderer.render(sc,c1);
  };
};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
