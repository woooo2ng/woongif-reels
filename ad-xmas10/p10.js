// ---------- 크리스마스 매칭 홍보 10편: 마감 카운트다운 — 문 닫히는 순간 → 되감기 → D-3 (성비·환불은 캡션에만) ----------
const EXTRA10=document.createElement('style');EXTRA10.textContent=`
.clk{position:absolute;left:50%;top:140px;transform:translateX(-50%);white-space:nowrap;background:#1d1b2b;border:8px solid #1a1a1a;border-radius:40px;box-shadow:0 12px 0 #000;padding:14px 46px 18px;text-align:center;font-weight:900;color:#fff}
.clk small{display:block;font-size:40px;color:#ffd84d;letter-spacing:-1px}
.clk b{display:block;font-size:112px;letter-spacing:4px;font-family:'DejaVu Sans Mono',monospace;color:#ff6b7a;line-height:1.05}
.clk.ok b{color:#9df2c8;font-family:${FONT};letter-spacing:-2px;font-size:96px}
.shut{position:absolute;left:50%;top:640px;white-space:nowrap;background:#3a3a46;color:#fff;border:10px solid #1a1a1a;border-radius:34px;box-shadow:0 14px 0 #1a1a1a;padding:10px 48px 14px;font-weight:900;font-size:104px;letter-spacing:-3px;opacity:0}
.vhs{position:absolute;inset:0;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 3px,rgba(0,0,0,.12) 3px 7px)}
.vhs .rw{position:absolute;left:60px;top:430px;font-size:72px;font-weight:900;color:#fff;text-shadow:4px 0 0 #ff2d55,-4px 0 0 #2de2ff}
.vhs .bar{position:absolute;left:0;right:0;height:60px;background:rgba(255,255,255,.18)}
.lock{position:absolute;inset:0;background:linear-gradient(#232857,#6b5aa0 55%,#f0aac0);color:#fff;text-align:center;padding-top:110px;box-sizing:border-box}
.lock .dt{font-size:36px;opacity:.9}.lock .tm{font-size:170px;letter-spacing:-4px;line-height:1.05}
.nt{margin:60px 24px 0;background:rgba(255,255,255,.92);color:#1a1a1a;border-radius:34px;padding:22px 26px;text-align:left;box-shadow:0 10px 30px rgba(0,0,0,.25);opacity:0}
.nt .ap{font-size:24px;color:#6a6488;display:flex;justify-content:space-between}.nt .ap b{color:#e0474f}
.nt .ms{font-size:31px;margin-top:8px;line-height:1.3}
`;document.head.appendChild(EXTRA10);
const cv=document.getElementById('c');
const MBC=['ISFJ','ENFP','INFJ','ESTP'];
// ---------- 문 무대 ----------
function doorWorld(seed,o={}){
  bgEl.style.background='linear-gradient(#1c2050 0%,#3f3a7e 42%,#a374a6 76%,#ffc2a8 100%)';cv.style.filter='';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a3c9,14,46);LIGHT(scene);
  const r=rng(seed);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(160,160),lamb(0xf3f1fb));g.rotation.x=-Math.PI/2;g.position.y=-0.01;scene.add(g);
  for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(0.3+r()*0.6,0),lamb(0xf7f5ff));m.scale.y=0.35;const s=r()<0.5?-1:1;m.position.set(s*(2.6+r()*3),0,1.2+r()*9);scene.add(m)}
  for(const [x,z] of [[-2.6,3.2],[2.6,3.2],[-2.6,8],[2.6,8]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.06,3.2,6),lamb(0x3a3f4a));p.position.set(x,1.6,z);scene.add(p);
    const l=new THREE.Mesh(new THREE.SphereGeometry(0.18,10,8),basic(0xfff1c4));l.position.set(x,3.25,z);scene.add(l);const gl=glow(GY,2.2);gl.position.set(x,3.25,z);scene.add(gl)}
  // 담장 + 눈
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(8,3.4,0.6),lamb(0xe9cdb4));w.position.set(s*(1.95+4),1.7,0);scene.add(w);
    const cap=new THREE.Mesh(new THREE.BoxGeometry(8.1,0.22,0.75),lamb(0xffffff));cap.position.set(s*5.95,3.5,0);scene.add(cap)}
  // 문틀
  const frm=lamb(0x7a4a3a);
  for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.4,4.3,0.75),frm);p.position.set(s*1.8,2.15,0);scene.add(p)}
  const lin=new THREE.Mesh(new THREE.BoxGeometry(4.2,0.5,0.8),frm);lin.position.set(0,4.35,0);scene.add(lin);
  const sn=new THREE.Mesh(new THREE.BoxGeometry(4.3,0.18,0.9),lamb(0xffffff));sn.position.set(0,4.68,0);scene.add(sn);
  const cols=[0xff6b7a,0xffd84d,0x7fd3ff,0x9df2c8,0xc59bff];for(let i=0;i<13;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.08,8,6),basic(cols[i%5]));b.position.set(-2+i*(4/12),4.08-Math.sin(i/12*Math.PI)*0.12,0.42);scene.add(b)}
  const sign=textSprite('크리스마스 매칭',90,'#ffd84d',0.0062);sign.position.set(0,5.15,0.3);scene.add(sign);
  const hl=glow(GY,7);hl.position.set(0,2,-1.2);hl.material.opacity=0.9;scene.add(hl);
  // 문짝 (안쪽으로 열림)
  const panel=s=>{const pv=new THREE.Group();pv.position.set(s*1.6,0,0);scene.add(pv);
    const m=new THREE.Mesh(new THREE.BoxGeometry(1.6,4.05,0.16),lamb(0xd9545c));m.position.set(-s*0.8,2.03,0);pv.add(m);
    for(const y of[1.1,3.0]){const tr=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.12,0.04),lamb(0xa83a44));tr.position.set(-s*0.8,y,0.1);pv.add(tr)}
    const wr=new THREE.Mesh(new THREE.TorusGeometry(0.33,0.11,8,18),lamb(0x3f8f5e));wr.position.set(-s*0.8,2.4,0.14);pv.add(wr);
    const bw=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.14,0.05),basic(0xff4d6d));bw.position.set(-s*0.8,2.08,0.2);pv.add(bw);
    const kn=new THREE.Mesh(new THREE.SphereGeometry(0.08,10,8),lamb(0xffd84d));kn.position.set(-s*1.42,1.9,0.14);pv.add(kn);
    return pv};
  const L=panel(-1),R=panel(1);
  const setDoor=a=>{L.rotation.y=a;R.rotation.y=-a};
  // 안쪽 광장
  xtree(scene,0,-9,1.2);
  const crowd=[];for(let i=0;i<34;i++){const row=Math.floor(i/7),c=i%7;const x=-3.3+c*1.1+(row%2)*0.5+(r()-0.5)*0.3,z=-2.8-row*1.3;
    const p=guy(i%3?'남':'여',i+11,{scarf:i%2===0});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.2,1);givePhone(p);scene.add(p);crowd.push({p,ph:r()*6})}
  for(let i=0;i<5;i++){const b=makeBuilding(r,5,7+r()*6,4);b.position.set(-10+i*5,b.position.y,-15);scene.add(b)}
  const sf=snowfall(scene,170,r,[14,22]);
  return {scene,setDoor,crowd,sf,r,sign,hl};
}
const OPEN=1.35;
// ---------- 0: 23:59:57 → 문이 코앞에서 쾅, '신청 마감' ----------
function scene0State(w,run,t,TC){ // t: 장면0 시각
  const tB=TC+0.12;
  w.setDoor(t<TC-0.35?OPEN:OPEN*(1-Math.pow(clamp01((t-(TC-0.35))/0.35),2)));
  const u=run.userData;let z;
  if(t<tB){z=7.2+(0.5-7.2)*clamp01(t/tB);walkPose(run,t*17,0.95);run.rotation.x=0;run.position.y=0}
  else{const k=ease((t-tB)/0.28);z=0.5+0.9*k;stand(run);const s=ease((t-tB-0.15)/0.3);u.hip.position.y=0.8-0.42*s;u.legs.forEach(l=>l.rotation.x=-1.45*s);u.arms[0].rotation.z=-0.9*s;u.arms[1].rotation.z=0.9*s;run.rotation.x=-0.12*s}
  run.position.z=z;return z;
}
function makeRunner(scene){const p=guy('남',4,{scarf:true,hat:'beanie',cl:2});p.rotation.y=Math.PI;scene.add(p);const b=makeBubble('앗!',{bg:'#ffffff',fs:80,size:0.004});b.position.y=2.2;p.add(b);scaleBubble(b,0);return {p,b}}
function clockUI(){ui.insertAdjacentHTML('beforeend',`<div class="clk"><small class="cd">12월 17일 (목)</small><b class="ct">23:59:57</b></div>`);return [ui.querySelector('.clk'),ui.querySelector('.cd'),ui.querySelector('.ct')]}
function clock0(el,cd,ct,t,TC){if(t<TC){ct.textContent='23:59:5'+(7+Math.min(2,Math.floor(t/TC*3)));cd.textContent='12월 17일 (목)'}else{ct.textContent='00:00:00';cd.textContent='12월 18일 (금) · 신청 마감'}
  const k=t>=TC?1+0.18*Math.max(0,1-(t-TC)/0.3):1+0.04*Math.max(0,1-((t%(TC/3))/0.15));el.style.transform=`translateX(-50%) scale(${pop(t/0.25)*k})`}
S[0]=()=>{
  const w=doorWorld(1101);const {p:run,b:ah}=makeRunner(w.scene);
  const [ce,cd,ct]=clockUI();ui.insertAdjacentHTML('beforeend','<div class="shut">신청 마감</div>');const sh=ui.querySelector('.shut');
  const TC=LEAD+MK[0].close,tB=TC+0.12;const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  return t=>{
    w.sf(t);w.crowd.forEach(o=>{stand(o.p);phonePose(o.p,1)});
    const z=scene0State(w,run,t,TC);scaleBubble(ah,pop((t-tB)/0.25));
    clock0(ce,cd,ct,t,TC);
    const k=t-TC-0.06;sh.style.opacity=clamp01(k/0.05);sh.style.transform=`translateX(-50%) rotate(-6deg) scale(${k<0?2.4:1+1.3*Math.max(0,1-k/0.15)})`;
    const cz=Math.max(z+3.8,9.0);const sk=t>TC?Math.sin(t*90)*0.07*Math.max(0,1-(t-TC)/0.35):0;
    cam.position.set(0.7+sk,1.9+sk*0.5,cz);cam.lookAt(0,3.4,-3);
    caption(0,t);renderer.render(w.scene,cam);
  };
};
// ---------- 1: 지지직 되감기 → 오늘(12/14) → D-3 ----------
S[1]=()=>{
  const w=doorWorld(1101);const {p:run,b:ah}=makeRunner(w.scene);
  const [ce,cd,ct]=clockUI();
  ui.insertAdjacentHTML('beforeend',`<div class="vhs"><div class="bar"></div><div class="rw">◀◀ 되감기</div></div><div class="d3"><small>신청 마감</small>D-3</div>`);
  const vh=ui.querySelector('.vhs'),bar=ui.querySelector('.bar'),d3=ui.querySelector('.d3');
  const TC0=LEAD+MK[0].close,T0=TJ.D[0],RW=0.85,TD=LEAD+MK[1].d3;
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);const rr2=rng(77);
  return t=>{
    w.sf(T0-t);w.crowd.forEach((o,i)=>{stand(o.p);phonePose(o.p,1)});
    let z;
    if(t<RW){const tau=T0*(1-ease(t/RW));z=scene0State(w,run,tau,TC0);scaleBubble(ah,tau>TC0+0.12?1:0);
      ct.textContent=`${String(Math.floor(rr2()*24)).padStart(2,'0')}:${String(Math.floor(rr2()*60)).padStart(2,'0')}:${String(Math.floor(rr2()*60)).padStart(2,'0')}`;cd.textContent=`12월 ${17-Math.floor(t/RW*3.99)}일`;ce.classList.remove('ok');
      cv.style.filter=`saturate(0.6) hue-rotate(${Math.sin(t*40)*12}deg) contrast(1.15)`;vh.style.opacity=1;bar.style.top=((t*2600)%1920)+'px';vh.style.transform=`translateX(${Math.sin(t*70)*8}px)`}
    else{w.setDoor(OPEN);scaleBubble(ah,0);run.rotation.x=0;run.rotation.y=Math.PI;z=5.4;run.position.z=z;
      const k=t-TD;const jump=k>0?Math.abs(Math.sin(k*9))*0.3*Math.max(0,1-k/1.2):0;stand(run);run.position.y=jump;if(k>0){run.userData.arms[0].rotation.z=-2.5;run.userData.arms[1].rotation.z=2.5}
      ct.textContent='오후 3:40';cd.textContent='오늘 · 12월 14일 (월)';ce.classList.add('ok');cv.style.filter='';vh.style.opacity=0}
    ce.style.transform=`translateX(-50%) scale(${t>=RW?1+0.15*Math.max(0,1-(t-RW)/0.25):1})`;
    const k3=t-TD;d3.style.opacity=clamp01(k3/0.05);d3.style.transform=`translateX(-50%) rotate(4deg) scale(${k3<0?2.4:1+1.3*Math.max(0,1-k3/0.15)})`;
    cam.position.set(0.7,1.9,Math.max(z+3.8,9.0));cam.lookAt(0,3.4,-3);
    caption(1,t);renderer.render(w.scene,cam);
  };
};
// ---------- 2: 열린 문 안으로 쭉 → 안에는 2,000명+ ----------
S[2]=()=>{
  const w=doorWorld(1101);w.setDoor(OPEN);const cf=confetti(w.scene,110,w.r);
  ui.innerHTML=`<div class="counter"><small>크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div><div class="boom out" style="opacity:0;top:560px"><em>2,000명</em><br>넘게 신청!</div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),bm=ui.querySelector('.boom');
  const END=LEAD+MK[2].boom;const cam=new THREE.PerspectiveCamera(52,W/H,0.1,200);
  return t=>{
    w.sf(t+3);
    w.crowd.forEach((o,i)=>{if(t>END){cheer(o.p,t,1,o.ph)}else{stand(o.p);phonePose(o.p,1)}});
    const c=t<END?Math.floor(1999*Math.pow(ease(clamp01((t-0.05)/(END-0.05))),1.3)):0;cn.textContent=t>=END?'2,000+':c.toLocaleString();
    const bump=t>=END?1+0.2*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    bm.style.opacity=clamp01((t-END)/0.08);bm.style.transform=`scale(${pop((t-END)/0.35)}) rotate(-3deg)`;
    cf(t-END,0,3.5,-4);
    const k=ease(t/1.3);cam.position.set(0,1.9+0.7*k,9.0-7.0*k);w.hl.material.opacity=0.9*clamp01((cam.position.z-1.5)/3);cam.lookAt(0,2.6+0.4*k,-8);
    caption(2,t);renderer.render(w.scene,cam);
  };
};
// ---------- 3: MBTI·나이·지역 → 입금 → 신청 완료 → 18일 6시 잠금화면 알림 ----------
S[3]=()=>{
  const draw=bg3d(1121);cv.style.filter='';const RG=['서울','경기','인천','부산','대구','대전','광주','울산'];
  const P=phoneUI([`<div class="h">만나고 싶은 MBTI</div><div class="lbl2">여러 개 골라도 OK</div>${chips('w')}`,
   `<div class="h">원하는 나이</div>
    <div class="agr"><span>나보다 위로</span><span class="bx"><span class="pm">−</span><span class="v v1">1살</span><span class="pm pu">+</span></span></div>
    <div class="agr"><span>나보다 아래로</span><span class="bx"><span class="pm">−</span><span class="v">2살</span><span class="pm">+</span></span></div>
    <div class="h" style="margin-top:30px">사는 지역</div><div class="grid">${RG.map(r=>`<div class="ch r${r}">${r}</div>`).join('')}</div>`,
   `<div class="h" style="text-align:center">입금하면 신청 완료!</div><div class="acct"><div class="r2"><i>은행</i><span>토스뱅크</span></div><div class="r2"><i>계좌</i><span>1000-****-****</span></div><div class="r2"><i>금액</i><span>2,900원</span></div></div>
    <div class="timer">10:00</div><div class="cta2 y paid">입금했어요</div><div class="stamp2">신청 완료 ✔</div>`,
   `<div class="lock"><div class="dt">12월 18일 금요일</div><div class="tm">6:00</div>
     <div class="nt"><div class="ap"><b>웅이프 신청소</b><span>지금</span></div><div class="ms">크리스마스 매칭 결과가 도착했어요 ♥</div></div></div>`]);
  const WS=['ENFP','INFJ'],W2=WS.map(m=>P.w.querySelector('.cw'+m));
  const tw=[0.8,1.05],tA=Math.max(1.2,LEAD+MK[3].age),tR=LEAD+MK[3].reg+0.12,tP=LEAD+MK[3].pay-0.1,tD=LEAD+MK[3].done,tS=LEAD+MK[3].res-0.12;
  const tl=WS.map((m,i)=>[tw[i],P.at('.cw'+m)]);let s1=false,s2=false;
  const v1=P.w.querySelector('.v1'),bs=P.w.querySelector('.r부산'),tm=P.w.querySelector('.timer'),sp=P.w.querySelector('.stamp2'),nt=P.w.querySelector('.nt');
  return t=>{
    phoneIn(P,t);const cur=showPage(P,t,[0,tA-0.12,tP,tS]);
    if(cur>=1&&!s1){s1=true;tl.push([tA+0.12,P.at('.pu')],[tR,P.at('.r부산')])}
    if(cur>=2&&!s2){s2=true;tl.push([tD-0.18,P.at('.paid')])}
    taps(P,t,cur===3?[]:tl);
    W2.forEach((e,i)=>{const on=t>=tw[i];e.classList.toggle('on',on);const h=e.querySelector('.hp');const k=t-tw[i];h.style.opacity=on?clamp01(1-(k-0.5)/0.3):0;h.style.transform=`translateY(${on?-k*40:0}px) scale(${pop(k/0.25)})`});
    v1.textContent=(t>=tA+0.12?2:1)+'살';bs.classList.toggle('on',t>=tR);
    const left=Math.max(0,600-Math.floor(Math.max(0,t-tP)*90));tm.textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
    const k=t-tD;sp.style.opacity=clamp01(k/0.05);sp.style.transform=`translate(-50%,0) rotate(-10deg) scale(${k<0?2.2:1+1.2*Math.max(0,1-k/0.14)})`;
    const kn=t-tS-0.3;nt.style.opacity=clamp01(kn/0.1);nt.style.transform=`translateY(${(1-ease(kn/0.25))*-80}px) scale(${kn>0?1+0.05*Math.max(0,1-(kn-0.25)/0.3):1})`;
    caption(3,t);draw(t);
  };
};
function phoneIn(P,t){const k=ease((t-0.3)/0.3);P.w.style.transform=`translateY(${(1-k)*1100}px)`}
// ---------- 4: 문 앞에서 손짓 + 마감 카드 + 프로필 링크 ----------
S[4]=()=>{
  const w=doorWorld(1101);
  const front=[];[[-1.3,2.4],[-0.45,3.0],[0.45,3.0],[1.3,2.4]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+41,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.25,1);w.scene.add(p);
    const b=mb(MBC[i],{size:0.0034});b.position.y=2.05;p.add(b);front.push({p,b,i})});
  ui.insertAdjacentHTML('beforeend',`<div class="icard i4" style="opacity:0;top:190px"><span class="k">크리스마스 MBTI 소개팅</span>
    <div class="r"><i>신청 마감</i><b>12/17(목) 밤 12시</b></div><div class="r" style="border-bottom:0"><i>결과 공개</i><b>12/18(금) 저녁 6시</b></div></div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`);
  const ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2');const tLK=LEAD+MK[4].link;
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  return t=>{
    w.sf(t+6);w.setDoor(OPEN-0.45*ease(t/TJ.D[4]));
    w.crowd.forEach(o=>cheer(o.p,t,0.6,o.ph));
    front.forEach(o=>{stand(o.p);scaleBubble(o.b,pop((t-0.15-o.i*0.07)/0.3));const u=o.p.userData;u.arms[1].rotation.z=2.3+Math.sin(t*8+o.i)*0.4;u.arms[0].rotation.x=-0.6+Math.sin(t*8+o.i)*0.5});
    ic.style.opacity=clamp01((t-0.1)/0.1);ic.style.transform=`scale(${pop((t-0.1)/0.35)})`;
    e2.style.opacity=clamp01((t-tLK)/0.1);e2.style.transform=`scale(${pop((t-tLK)/0.3)*(1+0.04*Math.sin(Math.max(0,t-tLK-0.5)*6))})`;
    cam.position.set(0,2.2,11.5-t*0.15);cam.lookAt(0,2.6,-2);
    caption(4,t);renderer.render(w.scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
