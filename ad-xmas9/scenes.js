// ---------- 크리스마스 매칭 홍보 7편: 2,000명 넘게 신청 + 신청 방법 따라 하기 (성비·환불 규칙은 캡션에만) ----------
const EXTRA=document.createElement('style');EXTRA.textContent=`
.counter{top:170px}
.boom{position:absolute;left:0;right:0;top:470px;text-align:center;font-size:132px;letter-spacing:-5px;line-height:1.05}
.boom em{font-style:normal;color:#ffd84d}
.phx{position:absolute;left:50%;top:120px;width:640px;height:1090px;margin-left:-320px;border-radius:74px;background:#1b1b22;padding:18px;box-sizing:border-box;box-shadow:0 30px 70px rgba(30,20,60,.45);transform-origin:50% 0}
.sc{position:relative;width:100%;height:100%;border-radius:58px;overflow:hidden;background:#fff8f0;font-weight:900;color:#1a1a1a}
.sb{position:absolute;left:0;right:0;top:0;height:64px;display:flex;justify-content:space-between;align-items:center;padding:0 44px;font-size:26px;color:#1a1a1a;z-index:5}
.pg{position:absolute;inset:0;padding:84px 30px 30px;box-sizing:border-box;opacity:0}
.tp{position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;background:rgba(255,255,255,.55);border:7px solid #e0474f;box-shadow:0 6px 18px rgba(0,0,0,.25);opacity:0;z-index:9;pointer-events:none}
.h{font-size:40px;letter-spacing:-1px;margin:6px 0 16px}
.lbl2{font-size:30px;color:#6a6488;margin:14px 0 10px}
.cta2{display:flex;align-items:center;justify-content:center;height:96px;border-radius:30px;background:#e0474f;color:#fff;font-size:40px;border:5px solid #1a1a1a;box-shadow:0 8px 0 #1a1a1a}
.cta2.y{background:#ffd84d;color:#1a1a1a}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.ch{height:62px;border-radius:18px;background:#fff;border:4px solid #1a1a1a;display:flex;align-items:center;justify-content:center;font-size:28px;position:relative}
.ch.on{background:#ffd84d}.ch.w.on{background:#ff8fa8;color:#fff}
.ch .hp{position:absolute;right:-10px;top:-18px;font-size:34px;color:#ff4d6d;opacity:0}
.prof .av{width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#9ee6ff,#3f8fd8);border:5px solid #1a1a1a;margin:10px auto 10px}
.prof .nm{text-align:center;font-size:42px}
.prof .st{display:flex;justify-content:space-around;margin:18px 0;font-size:26px;color:#555;text-align:center}.prof .st b{display:block;font-size:36px;color:#1a1a1a}
.prof .bio{font-size:30px;line-height:1.45;font-weight:500;color:#333}
.prof .lk{margin-top:10px;font-size:32px;color:#2f6fd8;font-weight:900}
.prof .gr{margin-top:28px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.prof .gr i{height:180px;border-radius:8px;background:linear-gradient(#cfe3ff,#ffd3de)}
.lt .tt{text-align:center;font-size:44px;margin:30px 0 30px}
.lt .bt{height:110px;border-radius:30px;border:5px solid #1a1a1a;display:flex;align-items:center;justify-content:center;font-size:36px;margin-bottom:22px;background:#fff;box-shadow:0 7px 0 #1a1a1a}
.lt .bt.x{background:#e0474f;color:#fff;font-size:40px}
.hero{height:420px;border-radius:34px;background:linear-gradient(#2b2f6e,#8a6fa8 60%,#ffc2c8);border:5px solid #1a1a1a;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;font-size:54px;line-height:1.2;letter-spacing:-1px;text-shadow:0 3px 0 #1a1a1a}
.hero small{font-size:30px;margin-top:14px;background:#ffd84d;color:#1a1a1a;text-shadow:none;border-radius:999px;padding:4px 20px;border:4px solid #1a1a1a}
.stp{margin:22px 0;display:flex;flex-direction:column;gap:12px;font-size:30px}.stp div{background:#fff;border:4px solid #1a1a1a;border-radius:20px;padding:12px 18px}.stp b{color:#e0474f}
.plan2{border:5px solid #1a1a1a;border-radius:28px;padding:22px 24px;margin-bottom:18px;background:#fff;font-size:38px;box-shadow:0 7px 0 #1a1a1a}
.plan2 small{display:block;font-size:28px;color:#6a6488;margin-top:6px}.plan2.on{background:#fff2b0}.plan2 em{font-style:normal;float:right;color:#b3261e}
.agr{display:flex;align-items:center;justify-content:space-between;background:#fff;border:4px solid #1a1a1a;border-radius:22px;padding:12px 18px;margin-bottom:12px;font-size:32px}
.agr .bx{display:flex;align-items:center;gap:16px}.agr .pm{width:62px;height:62px;border-radius:18px;border:4px solid #1a1a1a;background:#ffd84d;display:flex;align-items:center;justify-content:center;font-size:40px}
.agr .v{min-width:90px;text-align:center;font-size:38px}
.inp{background:#fff;border:4px solid #1a1a1a;border-radius:22px;padding:18px 20px;font-size:32px;min-height:46px;font-weight:500}
.inp .cr{display:inline-block;width:4px;height:36px;background:#e0474f;vertical-align:middle;margin-left:2px}
.acct{background:#fff6cc;border:5px solid #1a1a1a;border-radius:30px;padding:22px 24px;font-size:32px;line-height:1.6}
.acct .r2{display:flex;justify-content:space-between}.acct .r2 i{font-style:normal;color:#7a6a3a}
.timer{margin:20px 0;text-align:center;font-size:72px;color:#e0474f;letter-spacing:2px}
.stamp2{position:absolute;left:50%;top:430px;transform:translate(-50%,0) rotate(-10deg);border:10px solid #1d7a4c;color:#1d7a4c;border-radius:30px;padding:6px 30px;font-size:70px;background:rgba(255,255,255,.9);opacity:0;white-space:nowrap}
.mcard{background:#fff;border:5px solid #1a1a1a;border-radius:34px;padding:26px;box-shadow:0 8px 0 #1a1a1a;text-align:center}
.mcard .tg{display:inline-block;font-size:60px;background:#cfe3ff;border:5px solid #1a1a1a;border-radius:24px;padding:4px 30px;margin:6px 0 12px}
.mcard .ln{font-size:32px;color:#444;font-weight:500;margin:6px 0}
.mcard .sc2{margin-top:14px;font-size:36px;background:#9df2c8;border:4px solid #1a1a1a;border-radius:999px;display:inline-block;padding:4px 24px}
.both{margin-top:18px;text-align:center;font-size:52px;color:#ff4d6d;opacity:0}
.i4 .r i{width:220px!important;white-space:nowrap}
.ig{margin-top:12px;display:flex;align-items:center;justify-content:center;gap:14px;background:#1a1a1a;color:#fff;border-radius:24px;padding:16px;font-size:36px;opacity:0}
`;document.head.appendChild(EXTRA);
// ---------- 크리스마스 매칭 홍보 9편: 2,000명 넘게 + 마감 D-3 + '하나·둘·셋' 3단계 신청 방법 (성비·환불은 캡션에만) ----------
const EXTRA9=document.createElement('style');EXTRA9.textContent=`
.d3{position:absolute;left:50%;top:800px;white-space:nowrap;background:#e0474f;color:#fff;border:10px solid #1a1a1a;border-radius:34px;box-shadow:0 14px 0 #1a1a1a;padding:10px 44px 14px;font-weight:900;font-size:92px;letter-spacing:-2px;opacity:0}
.d3 small{font-size:52px;margin-right:16px;color:#ffd84d}
.sbig{position:absolute;left:0;top:0;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;background:#e0474f;border:12px solid #1a1a1a;box-shadow:0 16px 0 #1a1a1a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;z-index:20;box-sizing:border-box}
.sbig b{font-size:160px;line-height:0.95}
.sbig span{font-size:52px}
.sdots{position:absolute;left:50%;top:40px;transform:translateX(-50%);display:flex;gap:16px;z-index:19}
.sdots i{width:66px;height:22px;border-radius:11px;background:rgba(255,255,255,.35);border:4px solid #1a1a1a}
.sdots i.on{background:#ffd84d}
`;document.head.appendChild(EXTRA9);
const TJ=await (await fetch('timing.json')).json();
const CAPT=TJ.CAPT,MK=TJ.MK;
const CAPS={0:["크리스마스 MBTI 소개팅,","벌써 2,000명 넘게 신청했어요!","마감까지 사흘 남았어요."],1:["하나, 프로필 링크에서","크리스마스 매칭 누르기!"],2:["둘, 내 MBTI랑","만나고 싶은 MBTI,","나이랑 지역 고르기!"],3:["셋, 소개 적고","10분 안에 입금하면 끝!"],4:["18일 저녁 6시에 상대 공개!","마감은 17일 밤 12시예요."]};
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
// ---------- 폰 공통 ----------
const MBTIS=['ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP','ESTP','ESFP','ENFP','ENTP','ESTJ','ESFJ','ENFJ','ENTJ'];
function phoneUI(pages){
  const w=document.createElement('div');w.className='phx';
  w.innerHTML=`<div class="sc"><div class="sb"><span>9:41</span><span>●●● ▮</span></div>${pages.map((p,i)=>`<div class="pg p${i}">${p}</div>`).join('')}<div class="tp"></div></div>`;
  ui.appendChild(w);const sc=w.querySelector('.sc');const pg=[...w.querySelectorAll('.pg')],tp=w.querySelector('.tp');
  const at=(sel)=>{const e=w.querySelector(sel),r=e.getBoundingClientRect(),q=sc.getBoundingClientRect(),k=w.getBoundingClientRect().width/640;return[(r.left+r.width/2-q.left)/k,(r.top+r.height/2-q.top)/k]};
  return {w,sc,pg,tp,at};
}
function showPage(P,t,times){ // times: 각 페이지 시작 시각
  let cur=0;times.forEach((s,i)=>{if(t>=s)cur=i});
  P.pg.forEach((e,i)=>{const s=times[i];if(i===cur){const k=ease((t-s)/0.22);e.style.opacity=i===0?1:k;e.style.transform=`translateX(${i===0?0:(1-k)*60}px)`}else e.style.opacity=0});
  return cur;
}
function taps(P,t,list){ // list: [시각, [x,y]]
  let hit=null;list.forEach(([s,xy])=>{if(t>=s-0.12&&t<s+0.42)hit=[s,xy]});
  if(!hit){P.tp.style.opacity=0;return}
  const k=(t-hit[0]+0.12)/0.54;P.tp.style.left=hit[1][0]+'px';P.tp.style.top=hit[1][1]+'px';
  P.tp.style.opacity=k<0.75?1:(1-k)*4;P.tp.style.transform=`scale(${t<hit[0]?1.3:0.8+0.5*Math.min(1,(t-hit[0])/0.3)})`;
}
function bg3d(seed){
  bgEl.style.background='linear-gradient(#20244f 0%,#4b3f86 42%,#b37aa8 75%,#ffc2a8 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xc0a6c9,12,48);LIGHT(scene);
  const r=rng(seed);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-8]]});const sf=snowfall(scene,150,r,[14,18]);xtree(scene,0,-8,1.1);
  const ppl=[];[[-1.9,1.2],[1.9,1.0],[-0.9,-0.6],[1.0,-0.9]].forEach(([x,z],i)=>{const p=guy(i%2?'여':'남',seed+i,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.2,1);givePhone(p);scene.add(p);ppl.push(p)});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,120);
  return t=>{sf(t);ppl.forEach((p,i)=>{stand(p);phonePose(p,1);p.userData.head.rotation.x=0.35;p.userData.hip.position.y=0.8+Math.sin(t*2+i)*0.01});
    cam.position.set(Math.sin(t*0.3)*0.4,1.5,6.2-t*0.05);cam.lookAt(0,3.6,-3);renderer.render(scene,cam)};
}
const chips=(cls,on=[])=>`<div class="grid">${MBTIS.map(m=>`<div class="ch ${cls} c${cls}${m}">${m}<span class="hp">♥</span></div>`).join('')}</div>`;
function typed(el,txt,t,t0,dur){const n=Math.max(0,Math.min(txt.length,Math.floor((t-t0)/dur*txt.length)));el.innerHTML=txt.slice(0,n)+(t>t0-0.3&&n<txt.length?'<span class="cr"></span>':'')}
// ---------- 0: 인파 + 카운터 2,000+ 쾅 + 마감 D-3 도장 ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#20244f 0%,#4b3f86 40%,#b37aa8 72%,#ffc2a8 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xc0a6c9,16,60);LIGHT(scene);
  const r=rng(971);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-7],[-2.9,-12]]});const sf=snowfall(scene,190,r,[16,22]);xtree(scene,0,-7,1.25);
  const ppl=[];for(let i=0;i<40;i++){const row=Math.floor(i/6),c=i%6;const x=-2.7+c*1.08+(row%2)*0.5+(r()-0.5)*0.3,z=1.6-row*1.25;if(Math.abs(x)>3.2)continue;
    const p=guy(i%3?'남':'여',i+7,{scarf:i%3===0});scene.add(p);givePhone(p);const side=x<0?-1:1;
    ppl.push({p,x,z,sx:side*(5+r()*3),sz:z+4+r()*6,at:0.02+i*0.045,ph:r()*6})}
  const cf=confetti(scene,100,r);
  ui.innerHTML=`<div class="counter"><small>웅이프 크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div>
   <div class="boom out" style="opacity:0"><em>2,000명</em><br>넘게 신청!</div><div class="d3"><small>신청 마감</small>D-3</div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),bm=ui.querySelector('.boom'),d3=ui.querySelector('.d3');
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);const END=LEAD+MK[0].boom,TD=LEAD+MK[0].d3;
  return t=>{
    sf(t);
    ppl.forEach(o=>{const k=ease((t-o.at)/0.6);o.p.position.set(o.sx+(o.x-o.sx)*k,0,o.sz+(o.z-o.sz)*k);
      if(k<1){walkPose(o.p,t*14+o.ph,0.65);o.p.rotation.y=Math.atan2(o.x-o.sx,o.z-o.sz)}
      else{stand(o.p);o.p.rotation.y=Math.atan2(-o.x*0.25,1);phonePose(o.p,1);o.p.userData.hip.position.y=0.8+(t>END?Math.abs(Math.sin((t-END)*9+o.ph))*0.15*Math.max(0,1-(t-END)/1.6):0)}});
    const c=t<END?Math.floor(1999*Math.pow(ease(clamp01((t-0.05)/(END-0.05))),1.3)):0;cn.textContent=t>=END?'2,000+':c.toLocaleString();
    const bump=t>=END?1+0.2*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    bm.style.opacity=clamp01((t-END)/0.08);bm.style.transform=`scale(${pop((t-END)/0.35)}) rotate(-3deg)`;
    const k3=t-TD;d3.style.opacity=clamp01(k3/0.05);d3.style.transform=`translateX(-50%) rotate(4deg) scale(${k3<0?2.4:1+1.3*Math.max(0,1-k3/0.15)})`;
    cf(t-END,0,3.5,-3);
    // 정면 낮은 곳에서 위로 솟구치는 카메라 (7편의 사선 하강과 반대)
    const k=ease(t/2.2);cam.position.set(Math.sin(t*0.5)*0.3,1.2+8.2*k,4+6*k);cam.lookAt(0,1.4+0.6*(1-k),-3);
    caption(0,t);renderer.render(scene,cam);
  };
};
// ---------- 단계 배지: 큰 숫자가 가운데 쾅 → 왼쪽 위로 날아가 붙음 ----------
function stepUI(n,word){
  ui.insertAdjacentHTML('beforeend',`<div class="sdots">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div><div class="sbig"><b>${n}</b><span>${word}</span></div>`);
  const el=ui.querySelector('.sbig');
  return t=>{
    const a=pop(t/0.3),m=ease((t-0.55)/0.3);
    const x=540+(140-540)*m,y=760+(150-760)*m,s=(1.35*a)*(1-m)+0.62*m;
    el.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${-8*m}deg)`;
  };
}
function phoneIn(P,t){const k=ease((t-0.45)/0.3);P.w.style.transform=`translateY(${(1-k)*1100}px)`}
// ---------- 1: 하나 — 프로필 링크 → 신청소 → 크리스마스 매칭 ----------
S[1]=()=>{
  const draw=bg3d(981);
  const P=phoneUI([
   `<div class="prof"><div class="av"></div><div class="nm">woong.if</div><div class="st"><div><b>릴스</b>게시물</div><div><b>팔로워</b>♥</div><div><b>팔로잉</b>　</div></div>
     <div class="bio">MBTI '만약에' 릴스<br>크리스마스 MBTI 소개팅 신청 중 ★</div><div class="lk">↗ woongif.pages.dev</div><div class="gr"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`,
   `<div class="lt"><div class="tt">웅이프 신청소</div><div class="bt x">★ 크리스마스 매칭</div><div class="bt">MBTI 다음 편 투표</div><div class="bt">MBTI 소개팅 게임</div><div class="bt">맞춤 궁합 영상</div></div>`,
   `<div class="hero">올해 크리스마스엔<br>MBTI 맞는 사람이랑<small>2,000명 넘게 신청 중</small></div>
     <div class="stp"><div><b>1</b> 신청하고 입금해요</div><div><b>2</b> 웅이프가 궁합으로 매칭해요</div><div><b>3</b> 12/18 저녁 6시, 상대 공개</div></div><div class="cta2 go">신청하기</div>`]);
  const st=stepUI(1,'하나');
  const tL=Math.max(0.8,LEAD+MK[1].link),tX=LEAD+MK[1].xm;
  const T=[0,tL+0.25,tX+0.25];
  const tl=[[tL,P.at('.prof .lk')],[tX,P.at('.lt .bt.x')],[tX+0.85,P.at('.cta2.go')]];
  return t=>{phoneIn(P,t);showPage(P,t,T);taps(P,t,tl);st(t);caption(1,t);draw(t)};
};
// ---------- 2: 둘 — 내 MBTI, 원하는 MBTI → 나이 → 지역 ----------
S[2]=()=>{
  const draw=bg3d(991);const RG=['서울','경기','인천','부산','대구','대전','광주','울산'];
  const P=phoneUI([`<div class="h">내 MBTI</div>${chips('m')}<div class="lbl2" style="margin-top:26px">만나고 싶은 MBTI (여러 개 OK)</div>${chips('w')}`,
   `<div class="h">원하는 나이</div>
    <div class="agr"><span>나보다 위로</span><span class="bx"><span class="pm">−</span><span class="v v1">1살</span><span class="pm pu">+</span></span></div>
    <div class="agr"><span>나보다 아래로</span><span class="bx"><span class="pm">−</span><span class="v v2">2살</span><span class="pm">+</span></span></div>
    <div class="h" style="margin-top:30px">사는 지역</div><div class="grid">${RG.map(r=>`<div class="ch r${r}">${r}</div>`).join('')}</div>`]);
  const st=stepUI(2,'둘');
  const me=P.w.querySelector('.cmISFJ'),WS=['ENFP','INFP','ESTP'],W3=WS.map(m=>P.w.querySelector('.cw'+m));
  const tM=Math.max(0.85,LEAD+MK[2].me),tW=LEAD+MK[2].w,tA=LEAD+MK[2].age,tR=LEAD+MK[2].reg;
  const tw=[tW,tW+0.25,tW+0.5];
  const v1=P.w.querySelector('.v1'),seoul=P.w.querySelector('.r부산'),gg=P.w.querySelector('.r대구');
  const tl=[[tM,P.at('.cmISFJ')],...WS.map((m,i)=>[tw[i],P.at('.cw'+m)])];
  let aset=false;
  return t=>{
    phoneIn(P,t);const cur=showPage(P,t,[0,tA-0.15]);
    if(cur===1&&!aset){aset=true;tl.push([tA+0.1,P.at('.pu')],[tA+0.4,P.at('.pu')],[tR,P.at('.r부산')],[tR+0.3,P.at('.r대구')])}
    taps(P,t,tl);
    me.classList.toggle('on',t>=tM);
    W3.forEach((e,i)=>{const on=t>=tw[i];e.classList.toggle('on',on);const h=e.querySelector('.hp');const k=t-tw[i];h.style.opacity=on?clamp01(1-(k-0.5)/0.3):0;h.style.transform=`translateY(${on?-k*40:0}px) scale(${pop(k/0.25)})`});
    v1.textContent=(t>=tA+0.4?3:t>=tA+0.1?2:1)+'살';seoul.classList.toggle('on',t>=tR);gg.classList.toggle('on',t>=tR+0.3);
    st(t);caption(2,t);draw(t);
  };
};
// ---------- 3: 셋 — 한 줄 소개 → 신청 → 입금 → 신청 완료 ----------
S[3]=()=>{
  const draw=bg3d(1001);
  const P=phoneUI([
   `<div class="h">한 줄 소개</div><div class="inp i1"></div><div class="h" style="margin-top:26px">인스타그램 아이디</div><div class="inp i2"></div>
    <div class="cta2 sub" style="margin-top:60px;font-size:34px">신청하고 입금 계좌 받기</div>`,
   `<div class="h" style="text-align:center">입금하면 신청 완료!</div><div class="acct"><div class="r2"><i>은행</i><span>토스뱅크</span></div><div class="r2"><i>계좌</i><span>1000-****-****</span></div><div class="r2"><i>금액</i><span>2,900원</span></div></div>
    <div class="timer">10:00</div><div class="cta2 y paid">입금했어요</div><div class="stamp2">신청 완료 ✔</div>`]);
  const st=stepUI(3,'셋');
  const i1=P.w.querySelector('.i1'),i2=P.w.querySelector('.i2'),tm=P.w.querySelector('.timer'),sp=P.w.querySelector('.stamp2');
  const tI=0.7,tS=Math.max(tI+1.0,LEAD+MK[3].pay-0.35),tD=LEAD+MK[3].done;
  const tl=[[tS,P.at('.cta2.sub')],[tD-0.15,[302,700]]];let pset=false;
  return t=>{
    phoneIn(P,t);const cur=showPage(P,t,[0,tS+0.2]);
    if(cur===1&&!pset){pset=true;tl[1][1]=P.at('.paid')}
    taps(P,t,tl);
    typed(i1,'붕어빵이랑 산책 좋아해요',t,tI,0.55);typed(i2,'@my.insta',t,tI+0.6,0.3);
    const left=Math.max(0,600-Math.floor(Math.max(0,t-tS-0.2)*90));tm.textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
    const k=t-tD;sp.style.opacity=clamp01(k/0.05);sp.style.transform=`translate(-50%,0) rotate(-10deg) scale(${k<0?2.2:1+1.2*Math.max(0,1-k/0.14)})`;
    st(t);caption(3,t);draw(t);
  };
};
// ---------- 4: 12/18 6시 카드 뒤집기 → 좋아요 → 마감 카드 ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,50);LIGHT(scene);
  const r=rng(1011);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-3]]});const sf=snowfall(scene,180,r);xtree(scene,0,-5,0.95);
  const T=['ISFJ','ENFP','INFJ','ESTP','ENTP','INTJ'];const ppl=[];
  [[-1.55,0.5],[-0.55,1.3],[0.55,1.3],[1.55,0.5],[-1.1,-1.3],[1.1,-1.3]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+31,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.3,1);scene.add(p);
    const b=mb(T[i],{size:0.0036});b.position.y=2.05;if(i<4)p.add(b);ppl.push({p,b,i})});
  const P=phoneUI([`<div class="h" style="text-align:center">12월 18일 저녁 6시</div><div class="mcard"><div style="font-size:32px;color:#6a6488">당신의 크리스마스 상대</div><div class="tg">ENFP</div>
     <div class="ln">20대 중반 · 부산</div><div class="ln">"바다 보면서 산책 좋아해요"</div><div class="sc2">궁합 93점</div><div class="qm" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:190px;color:#fff;text-shadow:0 6px 0 #1a1a1a">?</div></div>
     <div class="cta2 like" style="margin-top:26px">♥ 좋아요 보내기</div><div class="both">서로 좋아요! ♥</div>`]);
  ui.insertAdjacentHTML('beforeend',`<div class="icard i4" style="opacity:0;top:300px"><span class="k">크리스마스 MBTI 소개팅</span>
    <div class="r"><i>신청 마감</i><b>12/17(목) 밤 12시</b></div><div class="r" style="border-bottom:0"><i>결과 공개</i><b>12/18(금) 저녁 6시</b></div></div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`);
  const ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2'),both=P.w.querySelector('.both'),mc=P.w.querySelector('.mcard'),lk=P.w.querySelector('.like'),qm=P.w.querySelector('.qm');
  const tR=LEAD+MK[4].reveal-0.3,tL=tR+0.75,tDL=LEAD+MK[4].dl-0.15;
  const tl=[[tL,P.at('.cta2.like')]];
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  return t=>{
    sf(t);showPage(P,t,[0]);taps(P,t,tl);P.w.style.opacity=1;
    // 카드가 뒷면에서 뒤집히며 공개
    const f=ease((t-tR)/0.35);mc.style.position='relative';const wg=t<tR?Math.sin(t*22)*4*clamp01(t/0.4):0;mc.style.transform=`perspective(900px) rotateY(${(1-f)*180}deg) rotate(${wg}deg) scale(${pop(t/0.3)})`;mc.style.background=f<0.5?'#e0474f':'';mc.querySelectorAll('*').forEach(e=>e.style.visibility=f<0.5?'hidden':'visible');qm.style.visibility=f<0.5?'visible':'hidden';
    lk.style.opacity=t>=tR?1:0;lk.style.background=t>=tL?'#ff4d6d':'';
    both.style.opacity=clamp01((t-tL-0.3)/0.1);both.style.transform=`scale(${pop((t-tL-0.3)/0.3)})`;
    const k=ease((t-tDL)/0.3);P.w.style.opacity=1-k;P.w.style.transform=`scale(${1-0.3*k})`;
    ppl.forEach(o=>{scaleBubble(o.b,pop((t-tDL-0.1-o.i*0.06)/0.3));const u=o.p.userData;if(t>tDL){u.arms[1].rotation.z=2.3+Math.sin(t*7+o.i)*0.35;u.arms[1].rotation.x=0}else{stand(o.p)}});
    ic.style.opacity=clamp01((t-tDL)/0.1);ic.style.transform=`scale(${pop((t-tDL)/0.35)})`;
    const lK=tDL+0.6;e2.style.opacity=clamp01((t-lK)/0.1);e2.style.transform=`scale(${pop((t-lK)/0.3)*(1+0.04*Math.sin(Math.max(0,t-lK-0.5)*6))})`;
    cam.position.set(0,2.2,9.5-t*0.12);cam.lookAt(0,2.6,-2);
    caption(4,t);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
