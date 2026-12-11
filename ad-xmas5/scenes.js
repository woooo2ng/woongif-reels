
// ---------- 크리스마스 매칭 홍보 5편: 약 2천 명 + 참가비·환불 규칙 + 우선 매칭권 ----------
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
`;document.head.appendChild(EXTRA);
const CAPS={0:["크리스마스 MBTI 소개팅,","벌써 2천 명 가까이 신청했어요!"],1:["참가비는 2,900원.","짝이 없으면 전액 환불해 드려요."],2:["대신, 남자분들은 환불이 안 돼요.","남자 신청이 너무 많아서,","성비를 맞추려고요."],3:["그래서 준비했어요.","우선 매칭권!"],4:["먼저 매칭해 드리고,","짝이 없으면 남자분도 전액 환불돼요.","이미 신청했다면,","차액만 내고 바꿀 수 있어요."],5:["신청은 12월 17일까지,","결과는 18일 저녁 6시에 공개돼요.","신청은 프로필 링크에서!"]};
const CAPT={0:[0,1.79],1:[0,1.83],2:[0,2.56,4.08],3:[0,1.22],4:[0,1.29,3.91,5.0],5:[0,2.04,4.66]};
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
// 환불 창구 부스 (셔터 포함)
function booth(scene){
  const g=new THREE.Group();scene.add(g);const col=0xf3a6b8,dk=0xc9566e;
  const back=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.8,1.3),lamb(col));back.position.set(0,1.4,-0.1);g.add(back);
  const hole=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.9),basic(0x2a2438));hole.position.set(0,1.75,0.56);g.add(hole);
  const clerk=new THREE.Mesh(new THREE.SphereGeometry(0.22,24,18),new THREE.MeshLambertMaterial({color:0xffe3cf}));clerk.position.set(0,1.55,0.3);g.add(clerk);
  const desk=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.14,0.5),lamb(0xffffff));desk.position.set(0,1.28,0.75);g.add(desk);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(3.0,0.3,1.7),lamb(dk));roof.position.set(0,2.95,0);g.add(roof);
  const snow=new THREE.Mesh(new THREE.BoxGeometry(3.05,0.12,1.75),lamb(0xffffff));snow.position.set(0,3.15,0);g.add(snow);
  const sign=new THREE.Mesh(new THREE.BoxGeometry(2.7,0.66,0.1),lamb(0xfff6cc));sign.position.set(0,3.6,0.3);g.add(sign);
  const st=textSprite('환불 창구',80,'#e0474f',0.0052);st.material.depthTest=false;st.renderOrder=5;st.position.set(0,3.6,0.4);g.add(st);
  // 셔터: 위에서 내려오는 줄무늬 판 (pivot이 위쪽)
  const sh=new THREE.Group();sh.position.set(0,2.2,0.6);g.add(sh);
  const c=document.createElement('canvas');c.width=128;c.height=128;const x=c.getContext('2d');x.fillStyle='#b8bec9';x.fillRect(0,0,128,128);x.fillStyle='#8f96a3';for(let i=0;i<128;i+=16)x.fillRect(0,i,128,5);
  const tx=new THREE.CanvasTexture(c);tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(1,4);tx.colorSpace=THREE.SRGBColorSpace;
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.0),new THREE.MeshLambertMaterial({map:tx}));pl.position.y=-0.5;sh.add(pl);
  return {g,setShut:k=>{sh.scale.y=Math.max(0.001,k);sh.visible=k>0.01}};
}
// ---------- 0: 하늘에서 내려다보다 광장으로 → 사람들 몰려옴 + 카운터 약 2,000 ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#20244f 0%,#4b3f86 40%,#b37aa8 72%,#ffc2a8 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xc0a6c9,16,60);LIGHT(scene);
  const r=rng(241);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-7],[-2.9,-12]]});const sf=snowfall(scene,190,r,[16,22]);xtree(scene,0,-7,1.25);
  const ppl=[];for(let i=0;i<40;i++){const row=Math.floor(i/6),c=i%6;const x=-2.7+c*1.08+(row%2)*0.5+(r()-0.5)*0.3,z=1.6-row*1.25;if(Math.abs(x)>3.2)continue;
    const p=guy(i%3?'남':'여',i+3,{scarf:i%3===0});scene.add(p);givePhone(p);const side=x<0?-1:1;
    ppl.push({p,x,z,sx:side*(5+r()*3),sz:z+4+r()*6,at:0.02+i*0.045,ph:r()*6})}
  const cf=confetti(scene,100,r);
  ui.innerHTML=`<div class="counter"><small>웅이프 크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div>
   <div class="boom out" style="opacity:0"><em>2,000명</em><br>가까이 신청!</div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),bm=ui.querySelector('.boom');
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);const END=LEAD+1.79;
  return t=>{
    sf(t);
    ppl.forEach(o=>{const k=ease((t-o.at)/0.6);o.p.position.set(o.sx+(o.x-o.sx)*k,0,o.sz+(o.z-o.sz)*k);
      if(k<1){walkPose(o.p,t*14+o.ph,0.65);o.p.rotation.y=Math.atan2(o.x-o.sx,o.z-o.sz)}
      else{stand(o.p);o.p.rotation.y=Math.atan2(-o.x*0.25,1);phonePose(o.p,1);o.p.userData.hip.position.y=0.8+(t>END?Math.abs(Math.sin((t-END)*9+o.ph))*0.15*Math.max(0,1-(t-END)/1.6):0)}});
    const c=t<END?Math.floor(1900*Math.pow(ease(clamp01((t-0.05)/(END-0.05))),1.3)):0;cn.textContent=t>=END?'약 2,000':c.toLocaleString();
    const bump=t>=END?1+0.2*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    bm.style.opacity=clamp01((t-END)/0.08);bm.style.transform=`scale(${pop((t-END)/0.35)}) rotate(-3deg)`;
    cf(t-END,0,3.5,-3);
    // 높은 곳에서 사선으로 내려오는 카메라 (새 연출)
    const k=ease(t/2.0);cam.position.set(-3.5*(1-k)+Math.sin(t*0.5)*0.4,13-9.4*k,5+4.6*k);cam.lookAt(0,1.0-0.2*(1-k),-3);
    caption(0,t);renderer.render(scene,cam);
  };
};
// ---------- 1: 참가비 2,900원 + 환불 도장 / 남녀 둘이 환호 ----------
S[1]=()=>{
  bgEl.style.background='linear-gradient(#ffd3de 0%,#ffe6c4 55%,#fff6dc 100%)';
  const scene=new THREE.Scene();LIGHT(scene,{k:1.7});
  const r=rng(252);const fl=new THREE.Mesh(new THREE.CircleGeometry(14,40),lamb(0xf6f3ff));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const sf=snowfall(scene,80,r,[14,10]);xtree(scene,-3.2,-4,0.75);xtree(scene,3.4,-4.5,0.7);
  const A=guy('여',0,{scarf:true,cl:1});A.position.set(-0.7,0,0.5);A.rotation.y=0.25;scene.add(A);
  const B=guy('남',4,{scarf:true,cl:3});B.position.set(0.7,0,0.5);B.rotation.y=-0.25;scene.add(B);
  // 하늘에서 떨어지는 금빛 가격표
  const tag=new THREE.Group();scene.add(tag);const tb=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.95,0.1),lamb(0xffd84d));tag.add(tb);
  const tt=textSprite('2,900원',90,'#1a1a1a',0.0036);tt.position.z=0.07;tag.add(tt);const tg=glow(GY,2.6);tag.add(tg);
  const ab=makeBubble('환불까지?!',{bg:'#ffffff',fg:'#3a3a55',fs:66,size:0.0034});ab.position.y=2.05;A.add(ab);
  ui.innerHTML=`<div class="pcard" style="opacity:0"><span class="k">참가비</span><div class="pr">2,900<small>원</small></div>
    <div class="gd" style="opacity:0"><i><svg width="56" height="56" viewBox="0 0 56 56"><path d="M10 29 L23 42 L47 14" stroke="#1d7a4c" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></i><b>짝이 없으면<br>전액 환불!</b></div></div>
    <div class="stampx" style="opacity:0">환불 OK</div>`;
  const pc=ui.querySelector('.pcard'),gd=ui.querySelector('.gd'),sx=ui.querySelector('.stampx');
  const cam=new THREE.PerspectiveCamera(42,W/H,0.1,100);const LAND=0.55,RF=LEAD+1.83;
  return t=>{
    sf(t);
    const k=clamp01(t/LAND);tag.position.set(0,7.5-5.3*k*k,0.9);tag.rotation.z=(1-k)*0.6;if(t>LAND){const b=Math.max(0,1-(t-LAND)/0.4);tag.position.y=2.2+Math.abs(Math.sin((t-LAND)*14))*0.25*b;tag.rotation.z=Math.sin((t-LAND)*14)*0.08*b}
    const CP=LAND+0.35;tag.visible=t<CP;tag.scale.setScalar(t>CP-0.1?Math.max(0.01,1-(t-CP+0.1)/0.1):1);
    pc.style.opacity=clamp01((t-CP)/0.08);pc.style.transform=`scale(${pop((t-CP)/0.35)})`;
    gd.style.opacity=clamp01((t-RF)/0.1);gd.style.transform=`scale(${pop((t-RF)/0.3)})`;
    const sk=t-RF-0.25;sx.style.opacity=clamp01(sk/0.05);sx.style.transform=`rotate(12deg) scale(${sk<0?2.4:1+1.4*Math.max(0,1-sk/0.12)})`;
    const ck=ease((t-RF-0.2)/0.25);cheer(A,t,ck,0);cheer(B,t,ck,1.3);if(ck<0.01){stand(A);stand(B);A.userData.head.rotation.x=-0.3*ease(t/0.4);B.userData.head.rotation.x=-0.3*ease(t/0.4)}else{A.userData.head.rotation.x=0;B.userData.head.rotation.x=0}
    scaleBubble(ab,pop((t-RF-0.3)/0.25));
    cam.position.set(0,1.7,8.6-t*0.1);cam.lookAt(0,2.25,0);
    caption(1,t);renderer.render(scene,cam);
  };
};
// ---------- 2: 환불 창구 셔터가 '드르륵' 내려옴 / 뒤로 남자 줄 ----------
S[2]=()=>{
  bgEl.style.background='linear-gradient(#2b2f5e 0%,#4a4f8f 50%,#c7a7c9 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,12,45);LIGHT(scene);
  const r=rng(263);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-5]]});const sf=snowfall(scene,140,r,[12,14]);
  const bt=booth(scene);bt.g.position.set(-0.6,0,-1.5);
  const P=guy('남',1,{scarf:true,cl:5,hat:'beanie'});P.position.set(1.15,0,0.7);scene.add(P);
  const q=makeBubble('…?!',{bg:'#ffd84d',fg:'#1a1a1a',fs:80,size:0.003});q.position.y=2.05;P.add(q);
  const L=[];for(let i=0;i<7;i++){const p=guy('남',i+2,{cl:[0,5,2,7,3,6,1][i]});scene.add(p);L.push({p,x:1.3+i*0.75,z:1.2+i*0.55})}
  ui.innerHTML=`<div class="chip2" style="top:200px;background:#e0474f;opacity:0">남자분 일반 신청 · <b>환불 불가</b></div>
    <div class="chip2 c2" style="top:310px;background:#2f5fa8;opacity:0">남자 신청 <b>&gt;</b> 여자 신청</div>`;
  const c1=ui.querySelector('.chip2'),c2=ui.querySelector('.c2');
  const cam=new THREE.PerspectiveCamera(44,W/H,0.1,90);const SH=LEAD+0.85,MEN=LEAD+2.56;
  return t=>{
    sf(t);
    const sk=clamp01((t-SH)/0.35);bt.setShut(sk<1?sk*sk:1+0*Math.sin(t));
    stand(P);const turn=ease((t-SH-0.4)/0.3);P.rotation.y=-2.3*(1-turn)+0.1*turn;P.userData.head.rotation.x=0;
    if(t>SH+0.3&&t<SH+0.6){P.position.y=Math.sin((t-SH-0.3)/0.3*Math.PI)*0.15}else P.position.y=0;
    scaleBubble(q,pop((t-SH-0.55)/0.25));
    c1.style.opacity=clamp01((t-SH-0.3)/0.1);c1.style.transform=`translateX(-50%) scale(${pop((t-SH-0.3)/0.3)})`;
    c2.style.opacity=clamp01((t-MEN)/0.1);c2.style.transform=`translateX(-50%) scale(${pop((t-MEN)/0.3)})`;
    L.forEach((o,i)=>{const k=ease((t-MEN-i*0.1)/0.5);o.p.position.set(o.x+6*(1-k),0,o.z);if(k<1){walkPose(o.p,t*13+i,0.6);o.p.rotation.y=-Math.PI/2}else{stand(o.p);o.p.rotation.y=-2.2;o.p.userData.hip.position.y=0.8+Math.sin(t*3+i)*0.015}});
    cam.position.set(1.6+t*0.05,2.2,9.6-t*0.12);cam.lookAt(0.3,2.9,-0.8);
    caption(2,t);renderer.render(scene,cam);
  };
};
// ---------- 3: 금빛 우선 매칭권 번쩍 → 순간이동 ----------
S[3]=()=>{
  bgEl.style.background='radial-gradient(circle at 50% 45%,#fff2b0 0%,#ffcf5a 30%,#e0864a 65%,#6b3a6e 100%)';
  const scene=new THREE.Scene();LIGHT(scene,{k:1.8,sun:0xfff4d0});
  const r=rng(274);const fl=new THREE.Mesh(new THREE.CircleGeometry(14,40),lamb(0xfff3e0));fl.rotation.x=-Math.PI/2;scene.add(fl);const sf=snowfall(scene,70,r,[8,8]);
  const P=guy('남',1,{scarf:true,cl:5,hat:'beanie'});scene.add(P);
  const tk=new THREE.Group();P.userData.arms[1].add(tk);tk.position.set(0,-0.75,0.1);
  const tb=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.34,0.04),basic(0xffd84d));tk.add(tb);const tgl=glow(GY,2.4);tk.add(tgl);
  const rays=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.16,6),new THREE.MeshBasicMaterial({color:0xfff3a8,transparent:true,opacity:0.5,depthWrite:false}));m.geometry.translate(0,3,0);m.rotation.z=i/14*Math.PI*2;const g=new THREE.Group();g.add(m);g.position.set(0,1.5,-1.2);scene.add(g);rays.push(g)}
  const hb=makeBubble('오…!',{bg:'#ffffff',fg:'#1a1a1a',fs:70,size:0.003});hb.position.y=2.05;P.add(hb);
  const pf=[];for(let i=0;i<24;i++){const s=glow(GY,0.5);s.visible=false;scene.add(s);const a=i/24*Math.PI*2;pf.push({s,a,v:1.5+(i%3)})}
  ui.innerHTML=`<div class="big2 out" style="opacity:0"><small>그래서 준비했어요</small><em>우선 매칭권!</em></div>`;
  const bg2=ui.querySelector('.big2');
  const cam=new THREE.PerspectiveCamera(40,W/H,0.1,60);const UP=LEAD+0.1,BIG=LEAD+1.22,GONE=LEAD+2.4;
  return t=>{
    sf(t);stand(P);P.rotation.y=0;
    const u=P.userData;u.arms[1].rotation.x=-2.9*ease((t-UP)/0.3);u.head.rotation.x=-0.25*ease((t-UP)/0.3);
    const rk=ease((t-UP)/0.4);rays.forEach((g,i)=>{g.rotation.z=t*0.6;g.scale.setScalar(rk);g.children[0].material.opacity=0.45*rk});
    tgl.material.opacity=0.6+0.4*Math.sin(t*9);
    scaleBubble(hb,pop((t-UP-0.25)/0.25)*(t<GONE?1:0));
    bg2.style.opacity=clamp01((t-0.05)/0.1);bg2.style.transform=`scale(${t<BIG?pop((t-0.05)/0.3)*0.9:0.9+0.25*pop((t-BIG)/0.3)-0.15*ease((t-BIG-0.3)/0.3)})`;
    const gk=clamp01((t-GONE)/0.2);P.scale.set(1-gk*0.9,1+gk*0.8,1-gk*0.9);P.visible=gk<1;
    pf.forEach(o=>{const d=t-GONE;o.s.visible=d>0&&d<0.5;const rr=d*o.v*3;o.s.position.set(Math.cos(o.a)*rr,1.3+Math.sin(o.a)*rr,0.3);o.s.material.opacity=1-d/0.5});
    cam.position.set(0,1.3,7.4-t*0.25);cam.lookAt(0,1.5,0);
    caption(3,t);renderer.render(scene,cam);
  };
};
// ---------- 4: 우선 매칭권 카드 + 셔터가 다시 올라감, 안도 ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 45%,#a58bbd 75%,#f4c6cf 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,12,45);LIGHT(scene);
  const r=rng(285);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-5]]});const sf=snowfall(scene,140,r,[12,14]);
  const bt=booth(scene);bt.g.position.set(-0.6,0,-1.5);
  const P=guy('남',1,{scarf:true,cl:5,hat:'beanie'});P.position.set(1.15,0,0.7);scene.add(P);
  const tk=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.32,0.04),basic(0xffd84d));tk.position.set(0,-0.72,0.12);P.userData.arms[1].add(tk);const tg=glow(GY,1.6);tg.position.set(0,-0.66,0.15);P.userData.arms[1].add(tg);
  const hb=makeBubble('후…',{bg:'#ffffff',fg:'#3a3a55',fs:72,size:0.0032});hb.position.y=2.05;P.add(hb);
  ui.innerHTML=`<div class="ticket" style="opacity:0"><span class="k">NEW</span><div class="nm">우선 매칭권</div><div class="pr">9,900원</div>
    <div class="ls"><div>① <b>먼저</b> 매칭해 드려요</div><div>② 짝이 없으면 <b>남자분도 전액 환불</b></div><div>③ 이미 신청했다면 <b>차액 7,000원</b>으로 전환</div></div>
    <div class="sub">남녀 모두 신청 가능</div><div class="shine"></div></div>`;
  const tc=ui.querySelector('.ticket'),sh=ui.querySelector('.shine'),ls=[...ui.querySelectorAll('.ls div')];
  const cam=new THREE.PerspectiveCamera(44,W/H,0.1,90);const T3=[LEAD,LEAD+1.29,LEAD+3.91];const OPEN=LEAD+1.29;
  return t=>{
    sf(t);
    // 순간이동으로 창구 앞에 '뿅' 등장
    const ak=clamp01(t/0.25);P.scale.set(0.1+0.9*pop(ak),1.8-0.8*ak,0.1+0.9*pop(ak));
    stand(P);P.rotation.y=-0.2;P.userData.arms[1].rotation.x=-1.0;tg.material.opacity=0.6+0.4*Math.sin(t*8);
    const ok=ease((t-OPEN)/0.5);bt.setShut(1-ok);
    if(t>OPEN+0.5){P.userData.hip.position.y=0.8+Math.abs(Math.sin((t-OPEN)*6))*0.08*Math.max(0,1-(t-OPEN-0.5)/1.5)}
    scaleBubble(hb,pop((t-OPEN-0.5)/0.25));
    tc.style.opacity=clamp01((t-0.02)/0.1);tc.style.transform=`scale(${pop((t-0.02)/0.35)})`;
    sh.style.left=(-200+((t*600)%1400))+'px';
    ls.forEach((el,i)=>{const a=T3[i]-0.1;el.style.opacity=clamp01((t-a)/0.1);el.style.transform=`scale(${pop((t-a)/0.3)})`});
    cam.position.set(1.4,2.0,10.6-t*0.08);cam.lookAt(0.3,3.6,-0.8);
    caption(4,t);renderer.render(scene,cam);
  };
};
// ---------- 5: D-6 정리 카드 + 손 흔드는 사람들 ----------
S[5]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,50);LIGHT(scene);
  const r=rng(296);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-3]]});const sf=snowfall(scene,180,r);xtree(scene,0,-5,0.95);
  const T=['ESFJ','INFP','ENTJ','ISTP','ENFJ','INTP'];const ppl=[];
  [[-1.55,0.5],[-0.55,1.3],[0.55,1.3],[1.55,0.5],[-1.1,-1.3],[1.1,-1.3]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+7,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.3,1);scene.add(p);
    const b=mb(T[i],{size:0.0036});b.position.y=2.05;if(i<4)p.add(b);ppl.push({p,b,i})});
  ui.innerHTML=`<div class="icard" style="opacity:0"><span class="k">크리스마스 MBTI 매칭</span>
    <div class="r"><i>신청</i><b>12/17(목) 밤 12시까지</b></div><div class="r"><i>결과</i><b>12/18(금) 저녁 6시</b></div>
    <div class="r"><i>일반</i><b>2,900원</b></div><div class="r"><i>우선</i><b>9,900원 · 짝 없으면 환불</b></div></div>
   <div class="dday" style="opacity:0">D-6</div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`;
  const ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2'),dd=ui.querySelector('.dday'),rows=[...ui.querySelectorAll('.icard .r')];
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);const LINK=LEAD+4.66;
  return t=>{
    sf(t);
    ppl.forEach(o=>{scaleBubble(o.b,pop((t-0.15-o.i*0.08)/0.3));const u=o.p.userData;u.arms[1].rotation.z=2.3+Math.sin(t*7+o.i)*0.35;u.arms[1].rotation.x=0});
    ic.style.opacity=clamp01(t/0.1);ic.style.transform=`scale(${pop(t/0.35)})`;
    const dk=t-0.45;dd.style.opacity=clamp01(dk/0.05);dd.style.transform=`rotate(8deg) scale(${dk<0?2.2:1+1.2*Math.max(0,1-dk/0.12)})`;
    rows.forEach((el,i)=>{const a=[0.1,LEAD+2.04,LEAD+2.6,LEAD+2.9][i];el.style.opacity=clamp01((t-a)/0.1)});
    e2.style.opacity=clamp01((t-LINK)/0.1);e2.style.transform=`scale(${pop((t-LINK)/0.3)*(1+0.04*Math.sin(Math.max(0,t-LINK-0.5)*6))})`;
    cam.position.set(0,2.2,9.5-t*0.15);cam.lookAt(0,2.6,-2);
    caption(5,t);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
