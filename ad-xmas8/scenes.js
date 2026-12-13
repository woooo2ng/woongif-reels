// ---------- 크리스마스 매칭 홍보 8편: 2,000명 넘게 + 혼자 보내기 싫은 크리스마스 + 고르는 법 (성비·환불 규칙은 캡션에만) ----------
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
const CAPS={0:["크리스마스 MBTI 소개팅,","벌써 2,000명 넘게 신청했어요!"],1:["다들 이번 크리스마스는,","혼자 보내기 싫은가 봐요."],2:["만나고 싶은 MBTI랑 나이, 지역만 고르면,","맞는 사람을 찾아 드려요."],3:["결과는 18일 저녁 6시.","크리스마스 전에, 짝을 만날 수 있어요."],4:["마감은 17일 밤 12시!","신청은 프로필 링크에서!"]};
const CAPT={"0": [0, 2.33], "1": [0, 1.71], "2": [0, 3.17], "3": [0, 2.27], "4": [0, 2.17]};
const MK={"0": {"boom": 3.13}, "1": {"alone": 1.74, "up": 2.29}, "2": {"mbti": 0.73, "age": 1.75, "reg": 2.22, "done": 3.2}, "3": {"flip": 0.62, "couple": 2.3}, "4": {"link": 2.2}};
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
S[0]=()=>{
  bgEl.style.background='linear-gradient(#20244f 0%,#4b3f86 40%,#b37aa8 72%,#ffc2a8 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xc0a6c9,16,60);LIGHT(scene);
  const r=rng(271);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-7],[-2.9,-12]]});const sf=snowfall(scene,190,r,[16,22]);xtree(scene,0,-7,1.25);
  const ppl=[];for(let i=0;i<40;i++){const row=Math.floor(i/6),c=i%6;const x=-2.7+c*1.08+(row%2)*0.5+(r()-0.5)*0.3,z=1.6-row*1.25;if(Math.abs(x)>3.2)continue;
    const p=guy(i%3?'남':'여',i+3,{scarf:i%3===0});scene.add(p);givePhone(p);const side=x<0?-1:1;
    ppl.push({p,x,z,sx:side*(5+r()*3),sz:z+4+r()*6,at:0.02+i*0.045,ph:r()*6})}
  const cf=confetti(scene,100,r);
  ui.innerHTML=`<div class="counter"><small>웅이프 크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div>
   <div class="boom out" style="opacity:0"><em>2,000명</em><br>넘게 신청!</div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),bm=ui.querySelector('.boom');
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);const END=LEAD+MK[0].boom;
  return t=>{
    sf(t);
    ppl.forEach(o=>{const k=ease((t-o.at)/0.6);o.p.position.set(o.sx+(o.x-o.sx)*k,0,o.sz+(o.z-o.sz)*k);
      if(k<1){walkPose(o.p,t*14+o.ph,0.65);o.p.rotation.y=Math.atan2(o.x-o.sx,o.z-o.sz)}
      else{stand(o.p);o.p.rotation.y=Math.atan2(-o.x*0.25,1);phonePose(o.p,1);o.p.userData.hip.position.y=0.8+(t>END?Math.abs(Math.sin((t-END)*9+o.ph))*0.15*Math.max(0,1-(t-END)/1.6):0)}});
    const c=t<END?Math.floor(1999*Math.pow(ease(clamp01((t-0.05)/(END-0.05))),1.3)):0;cn.textContent=t>=END?'2,000+':c.toLocaleString();
    const bump=t>=END?1+0.2*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    bm.style.opacity=clamp01((t-END)/0.08);bm.style.transform=`scale(${pop((t-END)/0.35)}) rotate(-3deg)`;
    cf(t-END,0,3.5,-3);
    // 높은 곳에서 사선으로 내려오는 카메라 (새 연출)
    const k=ease(t/2.0);cam.position.set(-3.5*(1-k)+Math.sin(t*0.5)*0.4,13-9.4*k,5+4.6*k);cam.lookAt(0,1.0-0.2*(1-k),-3);
    caption(0,t);renderer.render(scene,cam);
  };
};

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
function typed(el,txt,t,t0,dur){const n=Math.max(0,Math.min(txt.length,Math.floor((t-t0)/dur*txt.length)));el.innerHTML=txt.slice(0,n)+(t>t0-0.3&&n<txt.length?'<span class="cr"></span>':'')}function setBubble(s,text,o={}){if(s.userData.txt===text)return;s.userData.txt=text;const {t,w,h}=bubbleTex(text,o.bg||'#ffffff',o.fg||'#2b2b3a',o.fs||72);s.material.map=t;s.material.needsUpdate=true;const k=o.size||0.0068;s.userData.base=[w*k,h*k]}
function sitPose(p){const u=p.userData;u.hip.position.y=0.42;u.legs.forEach(l=>l.rotation.x=-Math.PI/2);}
// ---------- 1: 위아래 분할 — 위: 혼자 방에서 컵라면 + 단톡 '집…' / 아래: 트리 앞 커플 ----------
const EX8=document.createElement('style');EX8.textContent=`
.split{position:absolute;left:0;right:0;top:955px;height:10px;background:#fff;box-shadow:0 0 18px rgba(0,0,0,.35)}
.tagT{position:absolute;left:40px;top:860px;background:rgba(255,255,255,.92);color:#333;font-weight:900;font-size:44px;padding:8px 26px;border-radius:999px}
.tagB{position:absolute;left:40px;top:1000px;background:#e0474f;color:#fff;font-weight:900;font-size:44px;padding:8px 26px;border-radius:999px}
.lock{text-align:center;color:#fff;padding-top:40px}.lock .tm{font-size:150px;letter-spacing:-4px;line-height:1}.lock .dt{font-size:34px;margin-top:8px;opacity:.9}
.noti{margin:40px 6px 0;background:rgba(255,255,255,.95);border-radius:30px;padding:20px 22px;color:#1a1a1a;text-align:left;font-size:30px;box-shadow:0 8px 24px rgba(0,0,0,.2)}
.noti b{display:block;font-size:24px;color:#e0474f;margin-bottom:6px}
.flip{margin:36px auto 0;width:420px;height:300px;perspective:1200px}
.flip .in{position:relative;width:100%;height:100%;transform-style:preserve-3d}
.flip .fc{position:absolute;inset:0;border:6px solid #1a1a1a;border-radius:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;backface-visibility:hidden;font-weight:900}
.flip .fr{background:linear-gradient(135deg,#ff8fa8,#e0474f);color:#fff;font-size:120px}
.flip .bk{background:#fff;color:#1a1a1a;transform:rotateY(180deg);font-size:30px}
.flip .bk .tg{font-size:96px;margin:6px 0;color:#2f5fa8}
`;document.head.appendChild(EX8);
function room(){
  const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xfff1dd,0x5a4a6a,1.5));const d=new THREE.DirectionalLight(0xffe0b0,1.2);d.position.set(2,5,4);s.add(d);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(8,0.1,6),lamb(0xc8a27a));fl.position.y=-0.05;s.add(fl);
  const bw=new THREE.Mesh(new THREE.BoxGeometry(8,4.5,0.1),lamb(0xe9dccb));bw.position.set(0,2.25,-2.2);s.add(bw);
  const win=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.3,0.05),basic(0x2b3270));win.position.set(1.6,2.6,-2.14);s.add(win);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(1.95,1.45,0.04),lamb(0xffffff));fr.position.set(1.6,2.6,-2.17);s.add(fr);
  const bed=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.55,1.6),lamb(0xa9c4e8));bed.position.set(-1.8,0.28,-1.2);s.add(bed);
  const blk=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.18,1.5),lamb(0xffffff));blk.position.set(-1.8,0.62,-1.2);s.add(blk);
  const tbl=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.4,0.7),lamb(0x8a6a4a));tbl.position.set(0.4,0.2,0.2);s.add(tbl);
  const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.13,0.28,14),lamb(0xffffff));cup.position.set(0.25,0.54,0.25);s.add(cup);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(0.175,0.175,0.03,14),lamb(0xe0474f));lid.position.set(0.25,0.69,0.25);s.add(lid);
  const st=glow(GW,0.5);st.position.set(0.25,0.95,0.25);st.material.opacity=0.4;s.add(st);
  return {s,st};
}
S[1]=()=>{
  bgEl.style.background='linear-gradient(#2a2346 0%,#2a2346 50%,#20244f 50%,#8a6fa8 85%,#f2b8c6 100%)';
  const R=room();const P=guy('남',4,{cl:3});P.position.set(-1.3,0.14,-0.2);P.rotation.y=0.5;R.s.add(P);givePhone(P);
  const qb=makeBubble('단톡: 크리스마스 뭐 해?',{bg:'#ffffff',fg:'#2b2b3a',fs:60,size:0.0042});qb.position.set(0.2,2.65,-0.8);R.s.add(qb);
  const ab=makeBubble('집…',{bg:'#e7e2f4',fg:'#3a3a55',fs:66,size:0.0045});ab.position.y=1.75;P.add(ab);
  const ex=makeBubble('!!',{bg:'#ffd84d',fg:'#1a1a1a',fs:80,size:0.005});ex.position.y=2.05;P.add(ex);
  const camT=new THREE.PerspectiveCamera(46,1080/960,0.1,60);
  // 아래: 트리 앞 커플
  const B=new THREE.Scene();B.fog=new THREE.Fog(0xb9a9cf,12,45);LIGHT(B);const r=rng(331);snowStreet(B,r,{lamps:[[-2.6,-2],[2.6,-5]]});const sf=snowfall(B,110,r,[10,10]);xtree(B,0,-3.5,0.9);
  const c1=guy('남',7,{scarf:true,cl:5}),c2=guy('여',2,{scarf:true,cl:6});c1.position.set(-0.45,0,0.2);c2.position.set(0.45,0,0.2);c1.rotation.y=0.35;c2.rotation.y=-0.35;B.add(c1);B.add(c2);
  const hb=makeBubble('♥',{bg:'#ff8fa8',fg:'#ffffff',fs:80,size:0.005});hb.position.set(0,2.3,0.2);B.add(hb);
  const fl=glow(GW,6);fl.position.set(0,1.5,2.5);fl.material.opacity=0;B.add(fl);
  const camB=new THREE.PerspectiveCamera(46,1080/960,0.1,80);
  ui.innerHTML='<div class="tagT">12월 24일 밤 · 나</div><div class="tagB">12월 24일 밤 · 남들</div><div class="split"></div>';
  const tA=LEAD+MK[1].alone,tU=LEAD+MK[1].up;
  return t=>{
    sf(t);R.st.material.opacity=0.25+0.15*Math.sin(t*5);
    // 위: 앉아서 폰 → 집… → 지움 → 벌떡
    if(t<tU){sitPose(P);P.position.y=0.14;phonePose(P,1);P.userData.head.rotation.x=0.3;P.rotation.y=0.5}
    else{const k=ease((t-tU)/0.25);stand(P);P.position.z=-0.2+0.6*k;P.position.y=Math.sin(Math.PI*clamp01((t-tU)/0.4))*0.5;P.rotation.y=0.5-0.5*k;phonePose(P,1);P.userData.head.rotation.x=-0.2}
    scaleBubble(qb,window.__hideQ?0:pop((t-0.15)/0.25)*(t<tU?1:0));
    const typedK=clamp01((t-0.7)/0.3),erase=clamp01((t-1.5)/0.3);
    setBubble(ab,typedK<1&&t<1.5?'집'+(typedK>0.5?'…':''):(erase<1&&t<tA?'집…':'…'),{bg:'#e7e2f4',fg:'#3a3a55',fs:66,size:0.0045});
    scaleBubble(ab,pop((t-0.7)/0.2)*(t<tU?1:0));
    scaleBubble(ex,pop((t-tU)/0.25));
    camT.position.set(1.9,2.6,4.6-t*0.08);camT.lookAt(-0.2,1.2,-0.3);
    // 아래: 커플 사진 찰칵
    [c1,c2].forEach((p,i)=>{stand(p);p.userData.arms[1-i].rotation.z=(i?-1:1)*0.6;p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*3+i))*0.03});
    scaleBubble(hb,pop((t-0.4)/0.3)*(1+0.08*Math.sin(t*6)));
    const fk=(t%1.6);fl.material.opacity=fk<0.15?0.9*(1-fk/0.15):0;
    camB.position.set(0,1.7,5.2-t*0.1);camB.lookAt(0,1.35,0);
    renderer.setScissorTest(true);
    renderer.setViewport(0,960,1080,960);renderer.setScissor(0,960,1080,960);renderer.render(R.s,camT);
    renderer.setViewport(0,0,1080,960);renderer.setScissor(0,0,1080,960);renderer.render(B,camB);
    renderer.setScissorTest(false);renderer.setViewport(0,0,1080,1920);
    caption(1,t);
  };
};
// ---------- 2: 폰 — 만나고 싶은 MBTI · 나이 · 지역 고르기 → 신청 완료 ----------
S[2]=()=>{
  const draw=bg3d(341);const RG=['서울','경기','인천','부산','대구','대전','광주','울산'];
  const P=phoneUI([`<div class="h">만나고 싶은 MBTI</div>${chips('w')}
    <div class="h" style="margin-top:22px">원하는 나이</div><div class="agr"><span>나보다 위로</span><span class="bx"><span class="pm">−</span><span class="v v1">1살</span><span class="pm pu">+</span></span></div>
    <div class="h" style="margin-top:18px">사는 지역</div><div class="grid">${RG.map(r=>`<div class="ch r${r}">${r}</div>`).join('')}</div><div class="stamp2" style="top:420px">신청 완료 ✔</div>`]);
  const W2=['ENFP','INFJ'].map(m=>P.w.querySelector('.cw'+m)),v1=P.w.querySelector('.v1'),seoul=P.w.querySelector('.r서울'),st=P.w.querySelector('.stamp2');
  const m=MK[2];const tw=[LEAD+m.mbti,LEAD+m.mbti+0.4],ta=LEAD+m.age,tr=LEAD+m.reg,td=LEAD+m.done;
  const tl=[[tw[0],P.at('.cwENFP')],[tw[1],P.at('.cwINFJ')],[ta-0.15,P.at('.pu')],[ta+0.2,P.at('.pu')],[tr,P.at('.r서울')]];
  return t=>{
    P.w.style.transform=`translateY(${(1-ease(t/0.3))*900}px)`;
    showPage(P,t,[0]);taps(P,t,tl);
    W2.forEach((e,i)=>{const on=t>=tw[i];e.classList.toggle('on',on);const h=e.querySelector('.hp');const k=t-tw[i];h.style.opacity=on?clamp01(1-(k-0.5)/0.3):0;h.style.transform=`translateY(${on?-k*40:0}px) scale(${pop(k/0.25)})`});
    v1.textContent=(t>=ta+0.2?3:t>=ta-0.15?2:1)+'살';seoul.classList.toggle('on',t>=tr);
    const k=t-td;st.style.opacity=clamp01(k/0.05);st.style.transform=`translate(-50%,0) rotate(-10deg) scale(${k<0?2.2:1+1.2*Math.max(0,1-k/0.14)})`;
    caption(2,t);draw(t);
  };
};
// ---------- 3: 12/18 오후 6시 결과 알림 → 카드 뒤집기 → 트리 앞 둘 ----------
S[3]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,12,45);LIGHT(scene);const r=rng(351);snowStreet(scene,r,{lamps:[[-2.6,-2],[2.6,-5]]});const sf=snowfall(scene,150,r,[12,12]);xtree(scene,0,-3.5,0.95);
  const A=guy('남',4,{cl:3,scarf:true}),Bp=guy('여',5,{scarf:true,cl:1});A.position.set(-0.45,0,0.4);Bp.position.set(0.45,0,0.4);A.rotation.y=0.4;Bp.rotation.y=-0.4;scene.add(A);scene.add(Bp);
  const hb=makeBubble('♥',{bg:'#ff8fa8',fg:'#ffffff',fs:80,size:0.0036});hb.position.set(0,2.45,0.4);scene.add(hb);
  const bA=mb('ENFP',{size:0.0025}),bB=mb('INFJ',{size:0.0025});bA.position.y=2.0;bB.position.y=2.0;A.add(bA);Bp.add(bB);
  const cf=confetti(scene,80,r);
  const P=phoneUI([`<div class="lock"><div class="tm">6:00</div><div class="dt">12월 18일 금요일</div>
     <div class="noti n1" style="opacity:0"><b>웅이프 크리스마스 매칭 · 지금</b>매칭 결과가 도착했어요 ♥</div>
     <div class="flip" style="opacity:0"><div class="in"><div class="fc fr">?</div><div class="fc bk">당신의 크리스마스 상대<div class="tg">INFJ</div>궁합 95점 ♥</div></div></div></div>`]);
  P.w.querySelector('.sc').style.background='linear-gradient(#2b2f6e,#8a6fa8 70%,#ffc2c8)';
  const n1=P.w.querySelector('.n1'),fp=P.w.querySelector('.flip'),fin=P.w.querySelector('.flip .in');
  const tF=LEAD+MK[3].flip,tC=LEAD+MK[3].couple-0.15;
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  return t=>{
    sf(t);showPage(P,t,[0]);
    n1.style.opacity=clamp01((t-0.1)/0.1);n1.style.transform=`translateY(${(1-ease((t-0.1)/0.3))*-120}px)`;
    fp.style.opacity=clamp01((t-tF+0.35)/0.1);fp.style.transform=`scale(${pop((t-tF+0.35)/0.3)})`;fin.style.transform=`rotateY(${180*ease((t-tF)/0.45)}deg)`;
    const k=ease((t-tC)/0.35);P.w.style.opacity=1-k;P.w.style.transform=`scale(${1-0.35*k}) translateY(${-200*k}px)`;
    [A,Bp].forEach((p,i)=>{stand(p);if(t>tC){p.userData.arms[1-i].rotation.z=(i?-1:1)*0.7}});
    scaleBubble(hb,pop((t-tC-0.2)/0.3)*(1+0.08*Math.sin(t*6)));scaleBubble(bA,pop((t-tC-0.05)/0.3));scaleBubble(bB,pop((t-tC-0.1)/0.3));
    cf(t-tC-0.2,0,3,0);
    const z=ease((t-tC)/1.2);cam.position.set(0,1.8+0.6*(1-z),7.2-2.2*z);cam.lookAt(0,2.4-0.9*z,0);
    caption(3,t);renderer.render(scene,cam);
  };
};
// ---------- 4: 정리 카드 + 손 흔드는 사람들 ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,50);LIGHT(scene);
  const r=rng(361);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-3]]});const sf=snowfall(scene,180,r);xtree(scene,0,-5,0.95);
  const T=['ENFP','INFJ','ISFP','ESTJ','ENTP','INTJ'];const ppl=[];
  [[-1.55,0.5],[-0.55,1.3],[0.55,1.3],[1.55,0.5],[-1.1,-1.3],[1.1,-1.3]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+31,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.3,1);scene.add(p);
    const b=mb(T[i],{size:0.0036});b.position.y=2.05;if(i<4)p.add(b);ppl.push({p,b,i})});
  ui.innerHTML=`<div class="icard i4" style="opacity:0;top:300px"><span class="k">크리스마스 MBTI 소개팅</span>
    <div class="r"><i>신청 마감</i><b>12/17(목) 밤 12시</b></div><div class="r" style="border-bottom:0"><i>결과 공개</i><b>12/18(금) 저녁 6시</b></div></div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`;
  const ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2');const lK=LEAD+MK[4].link-0.1;
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  return t=>{
    sf(t);
    ppl.forEach(o=>{scaleBubble(o.b,pop((t-0.1-o.i*0.06)/0.3));const u=o.p.userData;u.arms[1].rotation.z=2.3+Math.sin(t*7+o.i)*0.35;u.arms[1].rotation.x=0});
    ic.style.opacity=clamp01(t/0.1);ic.style.transform=`scale(${pop(t/0.35)})`;
    e2.style.opacity=clamp01((t-lK)/0.1);e2.style.transform=`scale(${pop((t-lK)/0.3)*(1+0.04*Math.sin(Math.max(0,t-lK-0.5)*6))})`;
    cam.position.set(0,2.2,9.5-t*0.12);cam.lookAt(0,2.6,-2);
    caption(4,t);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
