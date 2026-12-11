// ---------- 크리스마스 매칭 홍보 4편: 1,500명 돌파 + 남성 일반 신청 환불 규칙 + 우선 매칭권 ----------
const EXTRA=document.createElement('style');EXTRA.textContent=`
.counter{top:170px}
.chip2{white-space:nowrap;position:absolute;left:50%;transform:translateX(-50%);top:300px;background:#1a1a1a;color:#fff;font-weight:900;font-size:50px;padding:12px 34px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.chip2 b{color:#ffd84d}
.boom{position:absolute;left:0;right:0;top:470px;text-align:center;font-size:150px;letter-spacing:-5px;line-height:1.05}
.boom em{font-style:normal;color:#ffd84d}
.notice{position:absolute;left:80px;right:80px;top:200px;background:#fff;border:9px solid #1a1a1a;border-radius:48px;box-shadow:0 16px 0 #1a1a1a;overflow:hidden}
.notice .hd{background:#e0474f;color:#fff;font-weight:900;font-size:56px;text-align:center;padding:20px 0 22px;border-bottom:8px solid #1a1a1a;letter-spacing:-1px}
.notice .bd{padding:30px 40px 40px;text-align:center;color:#1a1a1a;font-weight:900}
.notice .when{display:inline-block;background:#ffe95c;border:5px solid #1a1a1a;border-radius:20px;padding:8px 26px;font-size:52px}
.notice .who{margin-top:24px;font-size:54px;line-height:1.3}
.notice .who small{display:block;font-size:38px;color:#6a6a6a}
.notice .arr{margin:14px 0 6px;font-size:54px;color:#e0474f}
.notice .res{font-size:72px;letter-spacing:-2px;color:#e0474f}
.ticket{position:absolute;left:120px;right:120px;top:150px;background:linear-gradient(135deg,#ffe27a,#ffc93c 55%,#ffe9a0);border:9px solid #1a1a1a;border-radius:44px;box-shadow:0 16px 0 #1a1a1a;padding:22px 30px 24px;text-align:center;color:#1a1a1a;font-weight:900}
.ticket .k{display:inline-block;background:#1a1a1a;color:#ffd84d;font-size:40px;padding:6px 24px;border-radius:16px}
.ticket .nm{margin-top:8px;font-size:78px;letter-spacing:-3px;line-height:1.1}
.ticket .pr{font-size:50px;color:#b3261e}
.ticket .ls{margin-top:12px;display:flex;flex-direction:column;gap:8px;text-align:left}
.ticket .ls div{background:rgba(255,255,255,.8);border:5px solid #1a1a1a;border-radius:20px;padding:6px 20px;font-size:36px}
.ticket .ls div b{color:#1d7a4c}
.ticket .sub{margin-top:10px;font-size:30px;color:#5a4a10}
.shine{position:absolute;top:0;bottom:0;width:120px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0));transform:skewX(-20deg)}
`;document.head.appendChild(EXTRA);
const CAPS={0:["크리스마스 MBTI 소개팅,","신청자가 1,500명을 넘었어요!"],1:["그런데 남자분들 신청이 더 많아서,","성비를 맞추려고 규칙이 하나 바뀌었어요."],2:["12월 10일 오후 5시 10분 이후에","일반 신청한 남자분은,","짝이 없어도 환불이 안 돼요."],3:["대신 우선 매칭권이 있어요.","먼저 매칭해 드리고,","짝이 없으면 전액 환불돼요.","이미 신청하셨다면,","차액만 내고 바꿀 수 있어요."],4:["신청은 12월 17일까지,","결과는 18일 저녁 6시에 공개돼요.","신청은 프로필 링크에서!"]};
const CAPT={0:[0,2.37],1:[0,2.62],2:[0,2.72,4.32],3:[0,2.04,3.24,5.35,6.66],4:[0,2.18,4.95]};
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
function setBubble(s,text,o={}){if(s.userData.txt===text)return;s.userData.txt=text;const {t,w,h}=bubbleTex(text,o.bg||'#ffffff',o.fg||'#2b2b3a',o.fs||72);s.material.map=t;s.material.needsUpdate=true;const k=o.size||0.0068;s.userData.base=[w*k,h*k]}
function givePhone(p,col=0x2b2b36){const u=p.userData;const ph=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.3,0.035),lamb(col));ph.add(b);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.25),basic(0xbfe3ff));sc.position.z=0.019;ph.add(sc);
  ph.position.set(0,-0.66,0.05);ph.rotation.x=Math.PI/2-0.25;u.arms[1].add(ph);u.phone=ph;return ph}
function phonePose(p,k=1){const u=p.userData;u.arms[1].rotation.x=-1.25*k;u.arms[1].rotation.z=0.25*k;u.arms[0].rotation.x=-1.05*k;u.arms[0].rotation.z=-0.3*k}
function confetti(scene,n,r){const cols=[0xff6b7a,0xffd84d,0x7fd3ff,0x9df2c8,0xc59bff,0xffffff];const ps=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.2),new THREE.MeshBasicMaterial({color:cols[i%6],side:THREE.DoubleSide}));m.visible=false;scene.add(m);
    const a=r()*Math.PI*2,sp=2+r()*4;ps.push({m,vx:Math.cos(a)*sp*0.6,vy:4+r()*5,vz:Math.sin(a)*sp*0.4,sp:(r()-0.5)*12})}
  return (t,x0,y0,z0)=>ps.forEach(p=>{if(t<0){p.m.visible=false;return}p.m.visible=t<2.6;p.m.position.set(x0+p.vx*t,y0+p.vy*t-4.9*t*t*0.55,z0+p.vz*t);p.m.rotation.set(t*p.sp,t*p.sp*0.7,0)})}
// ---------- 0: 광장으로 쏟아지는 사람들 + 카운터 1,500 돌파 ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,16,60);LIGHT(scene);
  const r=rng(141);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-7],[-2.9,-12]]});const sf=snowfall(scene,190,r,[16,22]);const tr=xtree(scene,0,-7,1.25);
  // 사방에서 달려와 트리 앞을 채우는 사람들
  const ppl=[];for(let i=0;i<34;i++){const row=Math.floor(i/6),c=i%6;const x=-2.7+c*1.08+(row%2)*0.5+(r()-0.5)*0.3,z=1.6-row*1.35;if(Math.abs(x)>3.2)continue;
    const p=guy(i%2?'남':'여',i,{scarf:i%3===0});scene.add(p);givePhone(p);const side=x<0?-1:1;
    ppl.push({p,x,z,sx:side*(5+r()*3),sz:z+4+r()*6,at:0.05+i*0.055,ph:r()*6})}
  const cf=confetti(scene,90,r);
  ui.innerHTML=`<div class="counter"><small>웅이프 크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div>
   <div class="boom out" style="opacity:0"><em>1,500명</em><br>돌파!</div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),bm=ui.querySelector('.boom');
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);const END=2.55;
  return t=>{
    sf(t);
    ppl.forEach(o=>{const k=ease((t-o.at)/0.7);o.p.position.set(o.sx+(o.x-o.sx)*k,0,o.sz+(o.z-o.sz)*k);
      if(k<1){walkPose(o.p,t*13+o.ph,0.6);o.p.rotation.y=Math.atan2(o.x-o.sx,o.z-o.sz)}
      else{stand(o.p);o.p.rotation.y=Math.atan2(-o.x*0.25,1);phonePose(o.p,1);o.p.userData.hip.position.y=0.8+(t>END?Math.abs(Math.sin((t-END)*9+o.ph))*0.14*Math.max(0,1-(t-END)/1.6):0)}});
    const c=t<END?Math.floor(1500*Math.pow(ease(clamp01((t-0.1)/(END-0.1))),1.4)):1500;cn.textContent=t>=END?'1,500+':c.toLocaleString();
    const bump=t>=END?1+0.2*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    bm.style.opacity=clamp01((t-END)/0.08);bm.style.transform=`scale(${pop((t-END)/0.35)}) rotate(-3deg)`;
    cf(t-END,0,3.5,-3);
    cam.position.set(Math.sin(t*0.4)*0.5,3.4+t*0.1,9.4+t*0.2);cam.lookAt(0,1.0,-3);
    caption(0,t);renderer.render(scene,cam);
  };
};
// ---------- 1: 시소 — 남자들이 우르르 올라타 쿵 ----------
S[1]=()=>{
  bgEl.style.background='linear-gradient(#ffd3de 0%,#ffe6c4 55%,#fff6dc 100%)';
  const scene=new THREE.Scene();LIGHT(scene,{k:1.7});
  const r=rng(152);const fl=new THREE.Mesh(new THREE.CircleGeometry(12,40),lamb(0xf6f3ff));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const sf=snowfall(scene,80,r,[14,10]);xtree(scene,-4.6,-5,0.8);xtree(scene,4.8,-6,0.7);
  // 받침 + 판
  const base=new THREE.Mesh(new THREE.ConeGeometry(0.55,0.9,4),lamb(0xe0474f));base.position.y=0.45;base.rotation.y=Math.PI/4;scene.add(base);
  const piv=new THREE.Group();piv.position.y=0.95;scene.add(piv);
  const plank=new THREE.Mesh(new THREE.BoxGeometry(5.8,0.18,0.9),lamb(0xc48a5c));piv.add(plank);
  for(const s of[-1,1]){const seat=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.12,0.95),lamb(s<0?0x7fb7ff:0xff9fb8));seat.position.set(s*2.45,0.14,0);piv.add(seat)}
  // 여자 쪽(오른쪽) 2명
  const W2=[];[[2.05,0],[2.6,0]].forEach(([x,z],i)=>{const p=guy('여',i+1,{scarf:true,cl:i?6:1});p.position.set(x,0.09,z);p.rotation.y=-0.5;piv.add(p);W2.push(p)});
  // 남자 쪽(왼쪽)에 하나둘 올라탐
  const M=[];const spots=[[-2.7,0.15],[-2.2,-0.1],[-1.7,0.15],[-2.45,0.35],[-1.95,-0.3],[-1.4,-0.1],[-2.75,-0.3]];
  spots.forEach(([x,z],i)=>{const p=guy('남',i,{cl:[0,5,2,7,0,5,2][i],scarf:i%2===0});scene.add(p);M.push({p,x,z,sx:-6.5-i*0.6,at:0.15+i*0.17})});
  const cnt=makeBubble('남자 신청 우르르',{bg:'#cfe3ff',fg:'#23395b',fs:70,size:0.005});scene.add(cnt);
  const wb=makeBubble('어어?!',{bg:'#ffffff',fg:'#3a3a55',fs:66,size:0.0045});W2[0].add(wb);wb.position.y=2.05;
  ui.innerHTML='<div class="chip2" style="top:230px;background:#2f5fa8">남자 신청이 <b>더 많아요!</b></div>';const ch=ui.querySelector('.chip2');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  return t=>{
    sf(t);
    let on=0;
    M.forEach(o=>{const k=ease((t-o.at)/0.45);if(k>=1)on++;o.p.rotation.y=k<1?Math.PI/2:0.4});
    const tilt=Math.min(0.32,on*0.055)+(on>=7?Math.sin(Math.max(0,t-1.6)*14)*0.02*Math.max(0,1-(t-1.6)/0.6):0);
    piv.rotation.z=tilt; // 왼쪽(남자 쪽) 아래로
    M.forEach(o=>{const k=ease((t-o.at)/0.45);
      const lx=o.x*Math.cos(tilt),ly=0.95+o.x*Math.sin(tilt)+0.09;
      const jumpY=Math.sin(Math.PI*k)*0.8;
      o.p.position.set(o.sx+(lx-o.sx)*k,(k<1?ly*k+jumpY:ly),o.z);
      if(k<1)walkPose(o.p,t*14,0.6);else{stand(o.p);o.p.rotation.z=tilt}});
    W2.forEach((p,i)=>{stand(p);const u=p.userData;u.arms[0].rotation.z=-2.2*ease((t-1.2)/0.3);u.arms[1].rotation.z=2.2*ease((t-1.2)/0.3)});
    scaleBubble(wb,pop((t-1.3)/0.25));
    cnt.position.set(-2.1,3.6-tilt*2.5,0.2);scaleBubble(cnt,pop((t-0.4)/0.25)*(1+0.12*Math.max(0,1-((t-0.15)%0.17)/0.12)*(on<7?1:0)));
    ch.style.transform=`translateX(-50%) scale(${pop((t-1.5)/0.3)})`;ch.style.opacity=clamp01((t-1.5)/0.1);
    cam.position.set(0,4.0,15.5-t*0.25);cam.lookAt(0,2.2,0);
    caption(1,t);renderer.render(scene,cam);
  };
};
// ---------- 2: 긴급 공지 카드 + 폰 보는 남자 ----------
S[2]=()=>{
  bgEl.style.background='linear-gradient(#2b2f5e 0%,#4a4f8f 50%,#c7a7c9 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,10,40);LIGHT(scene);
  const r=rng(163);snowStreet(scene,r,{lamps:[[-2.4,-1.5],[2.4,-4]]});const sf=snowfall(scene,140,r,[10,12]);
  const P=guy('남',1,{scarf:true,cl:5,hat:'beanie'});P.position.set(0,0,0.6);scene.add(P);givePhone(P);
  const q=makeBubble('!?',{bg:'#ffd84d',fg:'#1a1a1a',fs:80,size:0.0032});q.position.y=2.05;P.add(q);
  ui.innerHTML=`<div class="notice" style="opacity:0"><div class="hd">⚠ 긴급 공지</div><div class="bd">
    <div class="when">12/10(목) 오후 5:10 이후</div>
    <div class="who">일반 신청(2,900원)한<br>남자분<small>※ 공지 전 신청자·여성은 그대로</small></div>
    <div class="arr">▼</div><div class="res">짝이 없어도<br>환불 불가</div></div></div>`;
  const nc=ui.querySelector('.notice'),res=ui.querySelector('.res');
  const cam=new THREE.PerspectiveCamera(44,W/H,0.1,80);const RES=LEAD+4.32;
  return t=>{
    sf(t);phonePose(P,1);P.userData.head.rotation.x=0.3;
    if(t>RES){P.userData.head.rotation.x=0.3-0.4*ease((t-RES)/0.25)}
    scaleBubble(q,pop((t-RES)/0.25));
    nc.style.opacity=clamp01((t-0.05)/0.1);nc.style.transform=`scale(${pop((t-0.05)/0.35)})${t<0.5?` rotate(${Math.sin(t*50)*1.5}deg)`:''}`;
    res.style.transform=`scale(${t>RES?1+0.25*Math.max(0,1-(t-RES)/0.3):1})`;
    cam.position.set(0.3,1.5,5.4-t*0.12);cam.lookAt(0,3.0,0);
    caption(2,t);renderer.render(scene,cam);
  };
};
// ---------- 3: 우선 매칭권 — 줄 맨 앞으로 순간이동 ----------
S[3]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 45%,#a58bbd 75%,#f4c6cf 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,55);LIGHT(scene);
  const r=rng(174);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-9]]});const sf=snowfall(scene,160,r,[14,18]);xtree(scene,0,-11,1.1);
  // 매칭 게이트(하트 아치)
  const gate=new THREE.Group();gate.position.set(0,0,-6.5);scene.add(gate);
  for(const s of[-1,1]){const pl=new THREE.Mesh(new THREE.BoxGeometry(0.35,3.4,0.35),lamb(0xe0474f));pl.position.set(s*1.4,1.7,0);gate.add(pl)}
  const top=new THREE.Mesh(new THREE.BoxGeometry(3.3,0.45,0.4),lamb(0xe0474f));top.position.y=3.5;gate.add(top);
  const gl=textSprite('매칭',80,'#ffffff',0.006);gl.position.set(0,3.5,0.25);gate.add(gl);
  // 길게 늘어선 줄
  const Q=[];for(let i=0;i<9;i++){const p=guy(i%2?'남':'여',i+2,{scarf:i%3===1});p.position.set(0.15*(i%2?1:-1),0,-4.2+i*1.0);p.rotation.y=Math.PI;scene.add(p);Q.push(p)}
  const HP=guy('남',3,{scarf:true,cl:3});HP.position.set(1.3,0,3.2);scene.add(HP);
  const tk=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.32,0.04),basic(0xffd84d));tk.position.set(0,-0.72,0.12);HP.userData.arms[1].add(tk);
  const tg=glow(GY,1.6);tg.position.set(0,-0.66,0.15);HP.userData.arms[1].add(tg);
  const hb=makeBubble('우선 매칭권',{bg:'#ffd84d',fg:'#1a1a1a',fs:64,size:0.0045});hb.position.y=2.05;HP.add(hb);
  ui.innerHTML=`<div class="ticket" style="opacity:0"><span class="k">NEW</span><div class="nm">우선 매칭권</div><div class="pr">9,900원</div>
    <div class="ls"><div>① <b>먼저</b> 매칭해 드려요</div><div>② 짝이 없으면 <b>전액 환불</b></div><div>③ 일반 신청자는 <b>차액 7,000원</b>으로 전환</div></div>
    <div class="sub">남녀 모두 신청 가능</div><div class="shine"></div></div>`;
  const tc=ui.querySelector('.ticket'),sh=ui.querySelector('.shine'),ls=[...ui.querySelectorAll('.ls div')];
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,120);const TP=LEAD+2.04;const T3=[LEAD+2.04,LEAD+3.24,LEAD+6.66];
  return t=>{
    sf(t);
    Q.forEach((p,i)=>{stand(p);p.userData.hip.position.y=0.8+Math.sin(t*2+i)*0.01});
    // 티켓 들기 → 번쩍 → 게이트 앞 순간이동
    const u=HP.userData;stand(HP);u.arms[1].rotation.x=-2.6*ease((t-0.2)/0.3);
    if(t<TP){HP.position.set(1.3,0,3.2);HP.rotation.y=0.6;HP.scale.setScalar(1)}
    else{const k=clamp01((t-TP)/0.25);if(k<0.5){HP.scale.setScalar(1-k*2*0.99)}else{HP.position.set(0,0,-5.3);HP.rotation.y=Math.PI;HP.scale.setScalar(pop((k-0.5)*2))}}
    tg.material.opacity=0.6+0.4*Math.sin(t*8);
    scaleBubble(hb,pop((t-0.25)/0.25));
    tc.style.opacity=clamp01((t-0.1)/0.1);tc.style.transform=`scale(${pop((t-0.1)/0.35)})`;
    sh.style.left=(-200+((t*600)%1400))+'px';
    ls.forEach((el,i)=>{const a=T3[i]-0.1;el.style.opacity=clamp01((t-a)/0.1);el.style.transform=`scale(${pop((t-a)/0.3)})`});
    cam.position.set(2.4,19,11.5-t*0.06);cam.lookAt(0,0,-8.2);
    caption(3,t);renderer.render(scene,cam);
  };
};
// ---------- 4: 정리 카드 + 손 흔드는 사람들 ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,50);LIGHT(scene);
  const r=rng(185);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-3]]});const sf=snowfall(scene,180,r);xtree(scene,0,-5,0.95);
  const T=['ENFP','INTJ','ISFP','ESTJ','INFJ','ENTP'];const ppl=[];
  [[-1.55,0.5],[-0.55,1.3],[0.55,1.3],[1.55,0.5],[-1.1,-1.3],[1.1,-1.3]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+5,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.3,1);scene.add(p);
    const b=mb(T[i],{size:0.0036});b.position.y=2.05;if(i<4)p.add(b);ppl.push({p,b,i})});
  ui.innerHTML=`<div class="icard" style="opacity:0"><span class="k">크리스마스 MBTI 매칭</span>
    <div class="r"><i>신청</i><b>12/17(목) 밤 12시까지</b></div><div class="r"><i>결과</i><b>12/18(금) 저녁 6시</b></div>
    <div class="r"><i>일반</i><b>2,900원</b></div><div class="r"><i>우선</i><b>9,900원 · 짝 없으면 환불</b></div></div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`;
  const ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2'),rows=[...ui.querySelectorAll('.icard .r')];
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);const LINK=LEAD+4.95;
  return t=>{
    sf(t);
    ppl.forEach(o=>{scaleBubble(o.b,pop((t-0.15-o.i*0.08)/0.3));const u=o.p.userData;u.arms[1].rotation.z=2.3+Math.sin(t*7+o.i)*0.35;u.arms[1].rotation.x=0});
    ic.style.opacity=clamp01(t/0.1);ic.style.transform=`scale(${pop(t/0.35)})`;
    rows.forEach((el,i)=>{const a=[0.1,LEAD+2.18,LEAD+2.6,LEAD+2.8][i];el.style.opacity=clamp01((t-a)/0.1)});
    e2.style.opacity=clamp01((t-LINK)/0.1);e2.style.transform=`scale(${pop((t-LINK)/0.3)*(1+0.04*Math.sin(Math.max(0,t-LINK-0.5)*6))})`;
    cam.position.set(0,2.2,9.5-t*0.15);cam.lookAt(0,2.6,-2);
    caption(4,t);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
