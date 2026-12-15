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
  const bubs=[0,1,2,3].map(()=>{const b=bF('뭐 해? ♥',{fs:70,size:0.0017});b.material.depthTest=false;b.renderOrder=10;scene.add(b);return b});
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const [tag,t1,t2]=titleUI();
  const tc=chip('AM 10:00',230);tc.style.opacity=0;
  const C1=capAt(0,1),C2=capAt(0,2),C3=capAt(0,3),C4=capAt(0,4);
  const BT=[C1-0.6,C1+0.6,C1+1.6,C1+2.5];
  // 휴대폰(채팅 → 캘린더)
  const phn=phoneUI(250,950);phn.style.opacity=0;const scr=phn.querySelector('.kscr');
  scr.innerHTML=`<div class="khd"><div class="kav" style="background:${C_E}"></div>ISTJ ♥</div><div class="kms"></div>`;
  const box=scr.querySelector('.kms');
  const TM=['AM 10:00','AM 11:00','PM 12:00','PM 1:00'];
  const mine=TM.map(s=>kmsg(box,'<div class="kb">자기 뭐 해? ♥</div>',true,s));
  const lk=kmsg(box,'<div class="link"><i>31</i><div>공유 캘린더<br><span style="font-size:30px;color:#666">ISTJ의 하루</span></div></div>',false,'PM 1:02');
  const tx=kmsg(box,'<div class="kb">궁금하면 여기 보면 돼.</div>',false,'PM 1:02');
  const dot=kmsg(box,'<div class="kb">…</div>',true,'PM 1:03');
  const cal=document.createElement('div');cal.className='cal';cal.style.opacity=0;scr.appendChild(cal);
  const ROWS=[['07:00','기상'],['08:30','출근'],['12:00','점심 · 김치찌개'],['18:30','헬스'],['21:00','독서'],['22:00','여자친구 전화']];
  cal.innerHTML=`<div class="ch">ISTJ의 하루<small>공유됨</small></div>`+ROWS.map((q,i)=>`<div class="rw${i===5?' hl':''}"><div class="bar"></div><div class="tm">${q[0]}</div><div>${q[1]}</div></div>`).join('');
  const rws=[...cal.querySelectorAll('.rw')];
  const det=el(`<div class="detail"><div class="dt">여자친구 전화</div><div class="ln"><span>시간</span><span>PM 10:00</span></div><div class="ln"><span>반복</span><span>매일</span></div><div class="ln"><span>종료일</span><b>없음</b></div></div>`);det.style.opacity=0;
  const ch=chip("'뭐 해?' 질문 0회",120);ch.style.opacity=0;
  const hearts=[0,1,2,3,4,5].map(i=>{const h=el(`<div class="out" style="position:absolute;font-size:${70+i%3*20}px;color:#ff8fa8">♥</div>`);h.style.opacity=0;return h});
  const PH=C2-0.15,CAL=C3-0.1,HL=C3+2.0,DT=C4-0.1,CH=C4+0.75;
  BT.forEach(x=>ev(0,x,'msgJ',0.9));
  [0,0.12,0.24,0.36].forEach(d=>ev(0,PH+d,'tick',0.6));ev(0,PH+0.8,'msg2',1);ev(0,PH+1.5,'msg2',0.8);ev(0,PH+2.4,'pop',0.5);
  ev(0,CAL,'swoosh',0.7);ROWS.forEach((q,i)=>ev(0,CAL+0.25+i*0.18,'tick',0.5));ev(0,HL,'sparkle',0.9);ev(0,DT,'popup',1);ev(0,DT+0.55,'stamp2',1);ev(0,CH,'ping',1);
  return t=>{
    titleOut(tag,t1,t2,t,C1-0.4);
    // 3D: ENFJ가 폰 들고 한 시간마다 '뭐 해?'
    const fu=F.userData;fu.arms[1].rotation.x=-1.25;fu.arms[0].rotation.x=-0.9;fu.head.rotation.x=0.15;
    let typing=BT.some(x=>t>x-0.4&&t<x);fu.arms[1].rotation.x=-1.25+(typing?Math.sin(t*30)*0.05:0);fFace(F,'smile');
    bubs.forEach((b,i)=>{const lt=t-BT[i];b.position.set(0.2+[-0.3,0.3,-0.25,0.32][i],1.45+clamp01(lt/1.6)*0.55,0.3);scaleBubble(b,lt>0&&lt<1.4?pop(lt/0.2)*(1-clamp01((lt-1.1)/0.3)):0)});
    let hr=10;BT.forEach((x,i)=>{if(t>x)hr=10+i});setClock(clk,hr+clamp01((t-BT[0])/(BT[3]-BT[0]))*0+((t*0.6)%1)*0.2);
    if(t>C1-0.3&&t<PH){tc.textContent=TM[Math.max(0,hr-10)];chipPop(tc,t,C1-0.3)}else tc.style.opacity=0;
    cam.position.set(0.05+Math.sin(t*0.3)*0.08,1.45,3.9-t*0.05);cam.lookAt(0.05,1.6,-0.4);
    // 휴대폰
    phn.style.opacity=t>PH?1:0;phn.style.transform=`translateY(${(1-ease((t-PH)/0.3))*900}px)`;
    mine.forEach((m,i)=>popRow(m,t,PH+i*0.12));popRow(lk,t,PH+0.8);popRow(tx,t,PH+1.5);popRow(dot,t,PH+2.4);
    cal.style.opacity=t>CAL?1:0;cal.style.transform=`translateX(${(1-ease((t-CAL)/0.3))*100}%)`;
    rws.forEach((rw,i)=>{const t0=CAL+0.25+i*0.18;rw.style.opacity=clamp01((t-t0)/0.08);rw.style.transform=i===5&&t>HL?`scale(${1+0.06*pop((t-HL)/0.3)})`:''});
    if(t>HL){rws[5].style.boxShadow=`0 0 0 ${4+3*Math.sin(t*8)}px #ff8fa8 inset`}
    popEl(det,t,DT);det.style.opacity=t>DT?1:0;const nb=det.querySelector('b');nb.style.display='inline-block';nb.style.transform=`scale(${t>DT+0.55?1+0.6*(1-pop((t-DT-0.55)/0.25)):0})`;
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    hearts.forEach((h,i)=>{const lt=t-CH-i*0.12;h.style.opacity=lt>0?clamp01(1-lt/1.4):0;h.style.left=(200+i*130)+'px';h.style.top=(1150-lt*260)+'px';h.style.transform=`scale(${pop(lt/0.3)})`});
    caption(0,t);renderer.render(scene,cam);
  };
};
