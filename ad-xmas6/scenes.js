
// ---------- 크리스마스 매칭 홍보 6편: 2,300명 돌파 · 마감 D-4 (성비·규칙 언급 없음) ----------
const EXTRA=document.createElement('style');EXTRA.textContent=`
.counter{top:170px}
.chip2{white-space:nowrap;position:absolute;left:50%;transform:translateX(-50%);top:300px;background:#1a1a1a;color:#fff;font-weight:900;font-size:50px;padding:12px 34px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.chip2 b{color:#ffd84d}
.boom{position:absolute;left:0;right:0;top:470px;text-align:center;font-size:140px;letter-spacing:-5px;line-height:1.05}
.boom em{font-style:normal;color:#ffd84d}
.pcard{top:200px}
.stampx{position:absolute;right:120px;top:300px;transform:rotate(12deg);border:10px solid #e0474f;color:#e0474f;border-radius:30px;padding:6px 26px;font-weight:900;font-size:64px;background:rgba(255,255,255,.85)}
.big2{position:absolute;left:0;right:0;top:330px;text-align:center;font-size:150px;letter-spacing:-6px;line-height:1.05}
.big2 em{font-style:normal;color:#ffd84d}
.big2 small{display:block;font-size:70px;letter-spacing:-2px;color:#fff}
.ticket{position:absolute;left:120px;right:120px;top:150px;background:linear-gradient(135deg,#ffe27a,#ffc93c 55%,#ffe9a0);border:9px solid #1a1a1a;border-radius:44px;box-shadow:0 16px 0 #1a1a1a;padding:22px 30px 24px;text-align:center;color:#1a1a1a;font-weight:900;overflow:hidden}
.ticket .k{display:inline-block;background:#1a1a1a;color:#ffd84d;font-size:40px;padding:6px 24px;border-radius:16px}
.ticket .nm{margin-top:8px;font-size:78px;letter-spacing:-3px;line-height:1.1}
.ticket .pr{font-size:50px;color:#b3261e}
.ticket .ls{margin-top:12px;display:flex;flex-direction:column;gap:8px;text-align:left}
.ticket .ls div{background:rgba(255,255,255,.8);border:5px solid #1a1a1a;border-radius:20px;padding:6px 20px;font-size:36px}
.ticket .ls div b{color:#1d7a4c}
.ticket .sub{margin-top:10px;font-size:30px;color:#5a4a10}
.shine{position:absolute;top:0;bottom:0;width:120px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0));transform:skewX(-20deg)}
.dday{position:absolute;right:90px;top:120px;transform:rotate(8deg);background:#e0474f;color:#fff;border:7px solid #1a1a1a;border-radius:26px;box-shadow:0 8px 0 #1a1a1a;font-weight:900;font-size:64px;padding:4px 26px;z-index:3}

.app{position:absolute;left:150px;right:150px;top:150px;background:#fff;border:9px solid #1a1a1a;border-radius:60px;box-shadow:0 16px 0 #1a1a1a;padding:30px 34px 34px;font-weight:900;color:#1a1a1a}
.app .hd{text-align:center;font-size:40px;color:#fff;background:#e0474f;border:5px solid #1a1a1a;border-radius:20px;padding:6px 0;margin-bottom:22px}
.app .row{position:relative;display:flex;align-items:center;justify-content:space-between;background:#f4f1ff;border:5px solid #1a1a1a;border-radius:26px;padding:16px 24px;margin-top:16px;font-size:44px}
.app .row i{font-style:normal;color:#6a6488;font-size:38px}
.app .row b{background:#ffd84d;border:4px solid #1a1a1a;border-radius:999px;padding:2px 24px;font-size:44px}
.app .row.on{background:#e8fff3}
.app .ring{position:absolute;right:40px;top:50%;width:90px;height:90px;margin-top:-45px;border:7px solid #e0474f;border-radius:50%;opacity:0}
.match{position:absolute;left:0;right:0;top:770px;display:flex;justify-content:center;align-items:center;gap:26px}
.match .pc{background:#fff6cc;border:7px solid #1a1a1a;border-radius:30px;box-shadow:0 10px 0 #1a1a1a;padding:14px 30px;font-weight:900;font-size:58px;color:#24324a}
.match .ht{font-size:110px;line-height:1;color:#ff4d6d;text-shadow:0 0 0 #1a1a1a,4px 4px 0 #1a1a1a}
.match .ok{position:absolute;top:-80px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#1d7a4c;color:#fff;border:5px solid #1a1a1a;border-radius:999px;padding:6px 28px;font-weight:900;font-size:42px}
.i4 .r i{width:220px!important;white-space:nowrap}
.cal{position:absolute;left:80px;right:80px;top:130px;background:#fff6cc;border:9px solid #1a1a1a;border-radius:50px;box-shadow:0 16px 0 #1a1a1a;padding:26px 26px 30px;font-weight:900;color:#1a1a1a}
.cal .mo{text-align:center;font-size:54px;margin-bottom:12px}
.cal .g{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;text-align:center}
.cal .g .w{font-size:30px;color:#7a6a3a}.cal .g .w.su{color:#e0474f}
.cal .g .d{position:relative;height:150px;line-height:92px;font-size:48px;border-radius:24px;background:rgba(255,255,255,.7)}
.cal .g .d.su{color:#e0474f}
.cal .g .d .mk{position:absolute;inset:4px;border-radius:22px;border:7px solid #e0474f;opacity:0}
.cal .g .d .lb{position:absolute;left:50%;top:92px;transform:translateX(-50%);white-space:nowrap;font-size:30px;line-height:1.15;color:#fff;background:#e0474f;border:3px solid #1a1a1a;border-radius:12px;padding:2px 10px;opacity:0;z-index:2}
.cal .g .d.x .mk{border-color:#1d7a4c}.cal .g .d.x .lb{background:#1d7a4c}
.cal .bar{position:absolute;height:20px;border-radius:10px;background:#ffd84d;border:4px solid #1a1a1a;transform-origin:left center;opacity:0}
.cal .wk{position:absolute;white-space:nowrap;background:#1a1a1a;color:#ffd84d;border-radius:999px;padding:8px 30px;font-size:50px;opacity:0}
`;document.head.appendChild(EXTRA);
const CAPS={0:["크리스마스 MBTI 소개팅,","신청자 2,300명 돌파!"],1:["원하는 MBTI, 나이, 지역만 고르면,","맞는 사람을 찾아 드려요."],2:["결과는 18일 저녁 6시.","크리스마스까지 딱 일주일 남았을 때예요."],3:["마감까지 딱 4일!","신청은 프로필 링크에서!"]};
const CAPT={0:[0,1.78],1:[0,2.67],2:[0,2.17],3:[0,1.72]};
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  if(t<LEAD-0.1){el.style.opacity=0;return}
  const ts=CAPT[si];let idx=0;for(let i=0;i<ts.length;i++)if(t>=LEAD+ts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=LEAD+ts[idx];const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const S=[];
function givePhone(p,col=0x2b2b36){const u=p.userData;const ph=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.3,0.035),lamb(col));ph.add(b);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.25),basic(0xbfe3ff));sc.position.z=0.019;ph.add(sc);
  ph.position.set(0,-0.66,0.05);ph.rotation.x=Math.PI/2-0.25;u.arms[1].add(ph);u.phone=ph;return ph}
function phonePose(p,k=1){const u=p.userData;u.arms[1].rotation.x=-1.25*k;u.arms[1].rotation.z=0.25*k;u.arms[0].rotation.x=-1.05*k;u.arms[0].rotation.z=-0.3*k}
function confetti(scene,n,r){const cols=[0xff6b7a,0xffd84d,0x7fd3ff,0x9df2c8,0xc59bff,0xffffff];const ps=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.2),new THREE.MeshBasicMaterial({color:cols[i%6],side:THREE.DoubleSide}));m.visible=false;scene.add(m);
    const a=r()*Math.PI*2,sp=2+r()*4;ps.push({m,vx:Math.cos(a)*sp*0.6,vy:4+r()*5,vz:Math.sin(a)*sp*0.4,sp:(r()-0.5)*12})}
  return (t,x0,y0,z0)=>ps.forEach(p=>{if(t<0){p.m.visible=false;return}p.m.visible=t<2.6;p.m.position.set(x0+p.vx*t,y0+p.vy*t-4.9*t*t*0.55,z0+p.vz*t);p.m.rotation.set(t*p.sp,t*p.sp*0.7,0)})}
function cheer(p,t,k,ph=0){const u=p.userData;stand(p);u.arms[0].rotation.z=-2.5*k;u.arms[1].rotation.z=2.5*k;u.hip.position.y=0.8+Math.abs(Math.sin(t*9+ph))*0.22*k}
// ---------- 0: 하늘에서 내려다보다 광장으로 → 사람들 몰려옴 + 카운터 2,300 ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#20244f 0%,#4b3f86 40%,#b37aa8 72%,#ffc2a8 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xc0a6c9,16,60);LIGHT(scene);
  const r=rng(241);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-7],[-2.9,-12]]});const sf=snowfall(scene,190,r,[16,22]);xtree(scene,0,-7,1.25);
  const ppl=[];for(let i=0;i<40;i++){const row=Math.floor(i/6),c=i%6;const x=-2.7+c*1.08+(row%2)*0.5+(r()-0.5)*0.3,z=1.6-row*1.25;if(Math.abs(x)>3.2)continue;
    const p=guy(i%3?'남':'여',i+3,{scarf:i%3===0});scene.add(p);givePhone(p);const side=x<0?-1:1;
    ppl.push({p,x,z,sx:side*(5+r()*3),sz:z+4+r()*6,at:0.02+i*0.045,ph:r()*6})}
  const cf=confetti(scene,100,r);
  ui.innerHTML=`<div class="counter"><small>웅이프 크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div>
   <div class="boom out" style="opacity:0"><em>2,300명</em><br>돌파!</div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),bm=ui.querySelector('.boom');
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);const END=LEAD+2.39;
  return t=>{
    sf(t);
    ppl.forEach(o=>{const k=ease((t-o.at)/0.6);o.p.position.set(o.sx+(o.x-o.sx)*k,0,o.sz+(o.z-o.sz)*k);
      if(k<1){walkPose(o.p,t*14+o.ph,0.65);o.p.rotation.y=Math.atan2(o.x-o.sx,o.z-o.sz)}
      else{stand(o.p);o.p.rotation.y=Math.atan2(-o.x*0.25,1);phonePose(o.p,1);o.p.userData.hip.position.y=0.8+(t>END?Math.abs(Math.sin((t-END)*9+o.ph))*0.15*Math.max(0,1-(t-END)/1.6):0)}});
    const c=t<END?Math.floor(2299*Math.pow(ease(clamp01((t-0.05)/(END-0.05))),1.3)):0;cn.textContent=t>=END?'2,300':c.toLocaleString();
    const bump=t>=END?1+0.2*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    bm.style.opacity=clamp01((t-END)/0.08);bm.style.transform=`scale(${pop((t-END)/0.35)}) rotate(-3deg)`;
    cf(t-END,0,3.5,-3);
    // 높은 곳에서 사선으로 내려오는 카메라 (새 연출)
    const k=ease(t/2.0);cam.position.set(-3.5*(1-k)+Math.sin(t*0.5)*0.4,13-9.4*k,5+4.6*k);cam.lookAt(0,1.0-0.2*(1-k),-3);
    caption(0,t);renderer.render(scene,cam);
  };
};
// ---------- 1: 앱에서 MBTI·나이·지역 톡톡 → 두 사람 매칭 ----------
S[1]=()=>{
  bgEl.style.background='linear-gradient(#ffd3de 0%,#ffe6c4 55%,#fff6dc 100%)';
  const scene=new THREE.Scene();LIGHT(scene,{k:1.7});
  const r=rng(312);const fl=new THREE.Mesh(new THREE.CircleGeometry(14,40),lamb(0xf6f3ff));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const sf=snowfall(scene,80,r,[14,10]);xtree(scene,-3.4,-4,0.75);xtree(scene,3.5,-4.5,0.7);
  const A=guy('여',0,{scarf:true,cl:1});scene.add(A);givePhone(A);
  const B=guy('남',4,{scarf:true,cl:3});scene.add(B);givePhone(B);
  const ba=mb('INFJ',{size:0.0034});ba.position.y=2.05;A.add(ba);const bb=mb('ENFP',{size:0.0034});bb.position.y=2.05;B.add(bb);
  const hg=glow(GY,1.6);hg.position.set(0,1.6,0.6);scene.add(hg);
  ui.innerHTML=`<div class="app" style="opacity:0"><div class="hd">크리스마스 MBTI 매칭</div>
    <div class="row"><i>원하는 MBTI</i><b>ENFP</b><span class="ring"></span></div>
    <div class="row"><i>나이</i><b>25 ~ 29세</b><span class="ring"></span></div>
    <div class="row"><i>지역</i><b>서울</b><span class="ring"></span></div></div>
   <div class="match" style="opacity:0"><div class="ok">매칭 완료!</div><div class="pc">INFJ</div><div class="ht">♥</div><div class="pc">ENFP</div></div>`;
  const ap=ui.querySelector('.app'),rows=[...ui.querySelectorAll('.app .row')],rings=[...ui.querySelectorAll('.ring')],mt=ui.querySelector('.match'),ht=ui.querySelector('.ht');
  const cam=new THREE.PerspectiveCamera(42,W/H,0.1,100);const TAP=[LEAD+0.48,LEAD+1.17,LEAD+1.65],MATCH=LEAD+2.67;
  return t=>{
    sf(t);
    ap.style.opacity=clamp01(t/0.08);ap.style.transform=`scale(${pop(t/0.3)})`;
    rows.forEach((el,i)=>{const d=t-TAP[i];el.classList.toggle('on',d>0);el.querySelector('b').style.transform=`scale(${d>0?pop(d/0.25):0.001})`;
      const rg=rings[i];rg.style.opacity=d>0&&d<0.45?1-d/0.45:0;rg.style.transform=`scale(${0.4+d*2.2})`});
    const mk=t-MATCH;mt.style.opacity=clamp01(mk/0.08);mt.style.transform=`scale(${pop(mk/0.35)})`;ht.style.transform=`scale(${1+0.18*Math.max(0,Math.sin(Math.max(0,mk)*9))})`;
    // 두 사람: 폰 보다가 매칭 순간 고개 들고 서로에게 다가감
    const ck=ease(mk/0.6);
    [[A,-1],[B,1]].forEach(([p,sd],i)=>{stand(p);const u=p.userData;
      p.position.set(sd*(1.05-0.42*ck),0,0.5);
      if(mk>0&&mk<0.6){walkPose(p,t*13+i,0.5)}
      p.rotation.y=sd*(-0.15-1.1*ck);
      phonePose(p,1-ck);u.head.rotation.x=0.35*(1-ck);
      const tapI=TAP[i===0?0:1];if(t<MATCH)u.arms[0].rotation.x=-1.05-Math.max(0,Math.sin((t-0.2+i*0.3)*18))*0.12;
      if(ck>0.95)u.hip.position.y=0.8+Math.abs(Math.sin(mk*8+i))*0.06});
    scaleBubble(ba,pop((t-0.1)/0.25));scaleBubble(bb,pop((t-0.2)/0.25));
    hg.material.opacity=ck*(0.7+0.3*Math.sin(t*8));
    cam.position.set(0,1.6,8.8-t*0.1);cam.lookAt(0,2.35,0);
    caption(1,t);renderer.render(scene,cam);
  };
};
// ---------- 2: 12월 달력 — 18일 결과, 25일 크리스마스, 딱 일주일 ----------
S[2]=()=>{
  bgEl.style.background='linear-gradient(#20244f 0%,#4b3f86 45%,#b37aa8 75%,#ffc2a8 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xc0a6c9,14,50);LIGHT(scene);
  const r=rng(323);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-4]]});const sf=snowfall(scene,160,r);xtree(scene,0,-3.2,1.0);
  const A=guy('여',0,{scarf:true,cl:1});A.position.set(-0.75,0,1.0);A.rotation.y=0.2;scene.add(A);
  const B=guy('남',4,{scarf:true,cl:3});B.position.set(0.75,0,1.0);B.rotation.y=-0.2;scene.add(B);
  const days=[13,14,15,16,17,18,19,20,21,22,23,24,25,26];
  ui.innerHTML=`<div class="cal" style="opacity:0"><div class="mo">2026년 12월</div><div class="g">
    ${['일','월','화','수','목','금','토'].map((w,i)=>`<div class="w${i?'':' su'}">${w}</div>`).join('')}
    ${days.map((d,i)=>`<div class="d${i%7?'':' su'}${d===25?' x su':''}" data-d="${d}">${d}${d===18?'<span class="mk"></span><span class="lb">결과<br>저녁 6시</span>':''}${d===25?'<span class="mk"></span><span class="lb">크리스마스</span>':''}</div>`).join('')}
    </div><div class="bar"></div><div class="wk">딱 일주일!</div></div>`;
  const cal=ui.querySelector('.cal'),d18=ui.querySelector('[data-d="18"]'),d25=ui.querySelector('[data-d="25"]'),bar=ui.querySelector('.bar'),wk=ui.querySelector('.wk');
  // 18일 → 25일 세로 막대 위치 (레이아웃은 scale 없이 계산)
  const p18={x:d18.offsetLeft+d18.offsetWidth/2,y:d18.offsetTop+d18.offsetHeight/2+50},p25={x:d25.offsetLeft+d25.offsetWidth/2,y:d25.offsetTop+d25.offsetHeight/2+50};
  const g=ui.querySelector('.g');const gx=g.offsetLeft,gy=g.offsetTop;
  bar.style.display='none';
  wk.style.left=(gx+d18.offsetLeft+d18.offsetWidth/2-150)+'px';wk.style.top=(cal.offsetHeight-30)+'px';wk.style.zIndex=3;
  const cam=new THREE.PerspectiveCamera(44,W/H,0.1,120);const M18=LEAD+0.57,M25=LEAD+2.17,WK=LEAD+3.33;
  const mark=(el,a)=>{const mk=el.querySelector('.mk'),lb=el.querySelector('.lb');const d=t0-a;mk.style.opacity=clamp01(d/0.05);mk.style.transform=`scale(${d<0?2:1+1*Math.max(0,1-d/0.15)})`;lb.style.opacity=clamp01((d-0.1)/0.1);lb.style.transform=`translateX(-50%) scale(${pop((d-0.1)/0.25)})`};
  let t0=0;
  return t=>{
    sf(t);t0=t;
    cal.style.opacity=clamp01(t/0.08);cal.style.transform=`scale(${pop(t/0.3)})`;
    mark(d18,M18);mark(d25,M25);
    const wd=t-WK;
    wk.style.opacity=clamp01((wd-0.15)/0.08);wk.style.transform=`scale(${pop((wd-0.15)/0.3)}) rotate(-4deg)`;
    // 두 사람: 처음엔 나란히, 크리스마스 나오면 마주 보고, 일주일에 환호
    stand(A);stand(B);const tk=ease((t-M25)/0.4);A.rotation.y=0.2+0.6*tk;B.rotation.y=-0.2-0.6*tk;
    const ck=ease((wd)/0.3);if(ck>0){cheer(A,t,ck,0);cheer(B,t,ck,1.3)}
    cam.position.set(0,2.0,9.4-t*0.12);cam.lookAt(0,2.7,-1.5);
    caption(2,t);renderer.render(scene,cam);
  };
};
// ---------- 3: 마감 D-4 + 프로필 링크 ----------
S[3]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,50);LIGHT(scene);
  const r=rng(334);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-3]]});const sf=snowfall(scene,180,r);xtree(scene,0,-5,0.95);
  const T=['ISFP','ENTP','INFJ','ESTJ','ENFJ','INTP'];const ppl=[];
  [[-1.55,0.5],[-0.55,1.3],[0.55,1.3],[1.55,0.5],[-1.1,-1.3],[1.1,-1.3]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+11,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.3,1);scene.add(p);
    const b=mb(T[i],{size:0.0036});b.position.y=2.05;if(i<4)p.add(b);ppl.push({p,b,i})});
  ui.innerHTML=`<div class="icard i4" style="opacity:0;top:300px"><span class="k">크리스마스 MBTI 소개팅</span>
    <div class="r"><i>신청 마감</i><b>12/17(목) 밤 12시</b></div><div class="r" style="border-bottom:0"><i>결과 공개</i><b>12/18(금) 저녁 6시</b></div></div>
   <div class="dday" style="opacity:0;right:auto;left:50%;top:110px;font-size:110px;padding:0 44px;margin-left:-150px">D-4</div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`;
  const ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2'),dd=ui.querySelector('.dday');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);const D4=LEAD+0.99,LINK=LEAD+1.72;
  return t=>{
    sf(t);
    ppl.forEach(o=>{scaleBubble(o.b,pop((t-0.15-o.i*0.08)/0.3));const u=o.p.userData;u.arms[1].rotation.z=2.3+Math.sin(t*7+o.i)*0.35;u.arms[1].rotation.x=0});
    ic.style.opacity=clamp01(t/0.1);ic.style.transform=`scale(${pop(t/0.35)})`;
    const dk=t-D4+0.15;dd.style.opacity=clamp01(dk/0.05);dd.style.transform=`rotate(-5deg) scale(${dk<0?2.4:1+1.3*Math.max(0,1-dk/0.14)})`;
    e2.style.opacity=clamp01((t-LINK)/0.1);e2.style.transform=`scale(${pop((t-LINK)/0.3)*(1+0.04*Math.sin(Math.max(0,t-LINK-0.5)*6))})`;
    cam.position.set(0,2.2,9.5-t*0.15);cam.lookAt(0,2.6,-2);
    caption(3,t);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
