// ---------- 소품 ----------
function deskSet(scene,x,z){const tb=table(scene,x,z,1.5,0.8,0.76,0xf6efe4);
  const lap=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.025,0.34),lamb(0xcfd4de));lap.add(b);
  const sc=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.34,0.02),lamb(0xcfd4de));sc.position.set(0,0.17,-0.17);sc.rotation.x=-0.2;lap.add(sc);
  const sp=new THREE.Mesh(new THREE.PlaneGeometry(0.46,0.3),basic(0xbfe0ff));sp.position.set(0,0.17,-0.157);sp.rotation.x=-0.2;lap.add(sp);
  lap.position.set(x-0.25,0.79,z-0.05);scene.add(lap);const mg=mug(0xff8fa8);mg.position.set(x+0.45,0.79,z+0.1);scene.add(mg);return tb}
function wallClock(scene,x,y,z,s=0.45){const g=new THREE.Group();const f=new THREE.Mesh(new THREE.CylinderGeometry(s,s,0.06,32),lamb(0xffffff));f.rotation.x=Math.PI/2;g.add(f);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(s,0.04,8,32),lamb(0x3a4a8a));g.add(rim);
  for(let i=0;i<12;i++){const k=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.08,0.01),basic(0x333344));const a=i/12*Math.PI*2;k.position.set(Math.sin(a)*s*0.8,Math.cos(a)*s*0.8,0.035);k.rotation.z=-a;g.add(k)}
  const hh=new THREE.Group(),mh=new THREE.Group();hh.position.z=0.04;mh.position.z=0.045;
  const hm=new THREE.Mesh(new THREE.BoxGeometry(0.04,s*0.5,0.01),basic(0x222233));hm.position.y=s*0.25;hh.add(hm);
  const mm=new THREE.Mesh(new THREE.BoxGeometry(0.025,s*0.75,0.01),basic(0xe2455a));mm.position.y=s*0.37;mh.add(mm);g.add(hh,mh);
  g.position.set(x,y,z);scene.add(g);g.userData={hh,mh};return g}
function setClock(c,hours){c.userData.hh.rotation.z=-hours/12*Math.PI*2;c.userData.mh.rotation.z=-(hours%1)*Math.PI*2}
function kmsg(box,html,me,extra=''){const r=document.createElement('div');r.className='krw'+(me?' me':'');r.innerHTML=(me?'':`<div class="kav" style="background:${C_E}"></div>`)+(me?`<div class="tm2">${extra}</div>`:'')+html+(!me?`<div class="tm2">${extra}</div>`:'');box.appendChild(r);r.style.opacity=0;return r}
function popRow(r,t,t0){r.style.opacity=clamp01((t-t0)/0.06);r.style.transform=`scale(${t<t0?0.6:pop((t-t0)/0.25)})`}

// ---------- S0: '뭐 해?' 한 시간마다 → 일정표 공유 → 22:00 여자친구 전화 · 종료일 없음 (타이틀) ----------
S[0]=()=>{
  const r=rng(4001);
  bgEl.style.background='linear-gradient(#cfe6ff,#eaf3ff 60%,#f6f9ff)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.45,dir:1.1,dpos:[3,9,7]});
  niceRoom(scene,{wall:'#f3e6f0',wacc:'rgba(255,255,255,0.45)',pat:'dot',floor:'#d2ad86',wz:-1.8});
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.3),new THREE.MeshBasicMaterial({map:canvasTex(320,260,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8cc4ff');g.addColorStop(1,'#d8ecff');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#fff';[[60,70],[200,50]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,26,0,7);x.arc(a+28,b+6,22,0,7);x.arc(a-26,b+8,18,0,7);x.fill()});x.fillStyle='#b9c9dc';for(let i=0;i<6;i++)x.fillRect(i*56+6,h-60-(i%3)*30,44,80);x.strokeStyle='#fff';x.lineWidth=12;x.strokeRect(0,0,w,h);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.stroke()})}));
  win.position.set(-1.5,2.0,-1.78);scene.add(win);
  const clk=wallClock(scene,1.1,1.75,-1.76,0.28);
  pottedPlant(scene,1.9,-1.2,1.1);
  deskSet(scene,-1.25,-0.2);
  const ch1=stool(scene,0.2,0.2,0xff8fa8,0.48);
  const F=mkF();F.position.set(0.2,0,0.25);F.rotation.y=-0.15;sitPose(F);F.userData.hip.position.y=0.62;scene.add(F);
  const ph=holdObj(F,1,phoneMesh(),-0.62,0.1);
  const bubs=[0,1,2,3].map(()=>{const b=bF('What are you doing? ♥',{fs:52,size:0.0017});b.material.depthTest=false;b.renderOrder=10;scene.add(b);return b});
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const [tag,t1,t2]=titleUI();[tag,t1,t2].forEach(e=>e.style.zIndex=5);tag.style.top='150px';t1.style.top='215px';t1.style.fontSize='112px';t2.style.top='335px';t2.style.fontSize='118px';t1.querySelectorAll('span[style*="90px"]').forEach(x=>x.style.fontSize='76px');
  const tc=chip('AM 10:00',230);tc.style.opacity=0;
  // v2(12/20): 0초에 '뭐 해?' 4개가 이미 쌓인 채 시작 → 1초에 캘린더 초대 → 열어 봄 → 종료일 없음
  const C1=capAt(0,1),C2=capAt(0,2);
  const phn=phoneUI(480,750);const scr=phn.querySelector('.kscr');
  scr.innerHTML=`<div class="khd"><div class="kav" style="background:${C_E}"></div>ISTJ ♥</div><div class="kms"></div>`;
  const box=scr.querySelector('.kms');
  const TM=['AM 10:00','AM 11:00','PM 12:00','PM 1:00'];
  const mine=TM.map(s=>kmsg(box,'<div class="kb" style="font-size:34px">What are you doing? ♥</div>',true,s));
  const lk=kmsg(box,'<div class="link"><i>31</i><div>Shared calendar<br><span style="font-size:30px;color:#666">ISTJ’s Day</span></div></div>',false,'PM 1:02');
  const tx=kmsg(box,'<div class="kb">See for yourself.</div>',false,'PM 1:02');
  const dot=kmsg(box,'<div class="kb">…?</div>',true,'PM 1:03');
  const cal=document.createElement('div');cal.className='cal';cal.style.opacity=0;scr.appendChild(cal);
  const ROWS=[['07:00','Wake up'],['08:30','Work'],['12:00','Lunch · Turkey sandwich'],['18:30','Gym'],['21:00','Reading'],['22:00','Call girlfriend']];
  cal.innerHTML=`<div class="ch">ISTJ’s Day<small>Shared</small></div>`+ROWS.map((q,i)=>`<div class="rw${i===5?' hl':''}"><div class="bar"></div><div class="tm">${q[0]}</div><div>${q[1]}</div></div>`).join('');
  const rws=[...cal.querySelectorAll('.rw')];
  const det=el(`<div class="detail"><div class="dt">Call girlfriend</div><div class="ln"><span>Time</span><span>PM 10:00</span></div><div class="ln"><span>Repeat</span><span>Daily</span></div><div class="ln"><span>End date</span><b>None</b></div></div>`);det.style.opacity=0;
  const ch=chip('Questions asked: 0',120);ch.style.opacity=0;
  const hearts=[0,1,2,3,4,5].map(i=>{const h=el(`<div class="out" style="position:absolute;font-size:${70+i%3*20}px;color:#ff8fa8">♥</div>`);h.style.opacity=0;return h});
  const M4=0.12,LK=0.95,TX=1.45,DOT=2.2,CAL=C1-0.1,HL=C1+2.0,DT=C2-0.15,CH=C2+0.55;
  ev(0,M4,'msgJ',0.9);ev(0,LK,'msg2',1);ev(0,TX,'msg2',0.8);ev(0,DOT,'pop',0.5);
  ev(0,CAL,'swoosh',0.7);ROWS.forEach((q,i)=>ev(0,CAL+0.2+i*0.14,'tick',0.5));ev(0,HL,'sparkle',0.9);ev(0,DT,'popup',1);ev(0,DT+0.45,'stamp2',1);ev(0,CH,'ping',1);
  return t=>{
    titleOut(tag,t1,t2,t,C1-0.35);
    const fu=F.userData;fu.arms[1].rotation.x=-1.25;fu.arms[0].rotation.x=-0.9;fu.head.rotation.x=0.15;fFace(F,'smile');
    bubs.forEach(b=>scaleBubble(b,0));setClock(clk,13.05);
    cam.position.set(0.05+Math.sin(t*0.3)*0.08,1.45,3.9-t*0.05);cam.lookAt(0.05,1.6,-0.4);
    mine.forEach((m,i)=>{if(i<3){m.style.opacity=1;m.style.transform=''}else popRow(m,t,M4)});
    popRow(lk,t,LK);popRow(tx,t,TX);popRow(dot,t,DOT);
    cal.style.opacity=t>CAL?1:0;cal.style.transform=`translateX(${(1-ease((t-CAL)/0.25))*100}%)`;
    rws.forEach((rw,i)=>{const t0=CAL+0.2+i*0.14;rw.style.opacity=clamp01((t-t0)/0.08);rw.style.transform=i===5&&t>HL?`scale(${1+0.06*pop((t-HL)/0.3)})`:''});
    if(t>HL){rws[5].style.boxShadow=`0 0 0 ${4+3*Math.sin(t*8)}px #ff8fa8 inset`}
    popEl(det,t,DT);det.style.opacity=t>DT?1:0;const nb=det.querySelector('b');nb.style.display='inline-block';nb.style.transform=`scale(${t>DT+0.45?1+0.6*(1-pop((t-DT-0.45)/0.25)):0})`;
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    hearts.forEach((h,i)=>{const lt=t-CH-i*0.1;h.style.opacity=lt>0?clamp01(1-lt/1.1):0;h.style.left=(200+i*130)+'px';h.style.top=(1150-lt*300)+'px';h.style.transform=`scale(${pop(lt/0.3)})`});
    caption(0,t);renderer.render(scene,cam);
  };
};
