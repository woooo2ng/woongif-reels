// ================= 온 세상이 ENFP인데 전쟁이 난다면? (전쟁편 1탄 일본어판) =================
const AB2={bg:'#e3f5c8',fg:'#2b4a10'},FB2={bg:'#ebe3ff',fg:'#3a2a7a'},PB={bg:'#ffe0f0',fg:'#7a1a4a'};
function aS(r){const p=soldier(r,ALLY);setFace(p,true);return p}
function fS(r){const p=soldier(r,FOE);setFace(p,true);return p}
function aG(r){const p=general(r,GEN);setFace(p,true);return p}
function fG(r){const p=general(r,ENEMYG);setFace(p,true);return p}
function teeP(r){const p=tourist(r);const h=new THREE.Mesh(new THREE.PlaneGeometry(0.2,0.18),new THREE.MeshBasicMaterial({map:HEART_T,transparent:true}));h.position.set(0,0.4,0.165);p.userData.hip.add(h);return p}
const HEART_T=canvasTex(128,116,(x,w,h)=>{x.fillStyle='#ff5fa8';x.font=`900 110px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('♥',w/2,h/2+6)});
function bounce(p,t,ph=0,amp=0.08,sp=2.2){const u=p.userData;u.hip.position.y=0.8+Math.abs(Math.sin((t+ph)*Math.PI*sp))*amp}
function wave(p,t,side=1,ph=0){const a=p.userData.arms[side];a.rotation.x=-2.7;a.rotation.z=(side?1:-1)*(0.35+Math.sin((t+ph)*9)*0.35)}
function crouch(p,k){p.userData.hip.position.y=0.8-0.18*k;p.userData.hip.rotation.x=0.35*k}
function eyes(p){const h=p.userData.head;return [h.children[2],h.children[4]]}
function tearsFor(p){const h=p.userData.head;const a=[];for(const s of[-1,1])for(let k=0;k<2;k++){const d=new THREE.Mesh(new THREE.SphereGeometry(0.028,10,8),basic(0x6ec6ff));d.visible=false;h.add(d);a.push({d,s,ph:k*0.5})}p.userData.tears=a;return a}
function updTears(p,t,on){(p.userData.tears||[]).forEach(q=>{const lt=(t*1.6+q.ph)%1;q.d.visible=on;q.d.position.set(q.s*0.1,0.2-lt*0.3,0.25+lt*0.05);q.d.scale.setScalar(1-lt*0.4)})}
function tube(col){const m=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.13,10,24),smooth(col));m.rotation.x=Math.PI/2;return m}
function popX(el,t,t0){el.style.transform=`translateX(-50%) scale(${pop((t-t0)/0.3)})`;el.style.opacity=clamp01((t-t0)/0.08)}
function vis(el,on){el.style.display=on?'':'none'}
function heartBalloon(){const g=new THREE.Group();const h=textSprite('♥',140,'#ff6fb0',0.006);h.position.y=0.9;g.add(h);
  const s=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.8,0.012),lamb(0xffffff));s.position.y=0.4;g.add(s);g.userData.h=h;return g}
function setHB(g,k){g.visible=k>0.02;g.scale.setScalar(Math.max(0.001,k))}
function beachSet(scene,o={}){
  const sand=new THREE.Mesh(new THREE.PlaneGeometry(200,80),lamb(o.sand??0xf3dca6));sand.rotation.x=-Math.PI/2;sand.position.z=38;scene.add(sand);
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(400,200,40,20),new THREE.MeshLambertMaterial({color:o.sea??0x5fb6d9,flatShading:true}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-0.25,-100);scene.add(sea);
  const foam=new THREE.Mesh(new THREE.PlaneGeometry(200,0.5),basic(o.foam??0xffffff));foam.rotation.x=-Math.PI/2;foam.position.set(0,0.01,-1.9);scene.add(foam);
  return {sand,sea,foam}}
function waveSea(sea,t){const pos=sea.geometry.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i);pos.setZ(i,Math.sin(t*1.6+x*0.35+y*0.5)*0.12)}pos.needsUpdate=true}
function sunSprite(scene,x,y,z,s=14,col='rgba(255,220,150,1)'){const g=glowSprite(col,s);g.position.set(x,y,z);scene.add(g);
  const d=new THREE.Mesh(new THREE.CircleGeometry(s*0.13,32),basic(0xfff1c8));d.position.set(x,y,z+0.1);scene.add(d);return g}
{const st=document.createElement('style');st.textContent=`
.tag{white-space:nowrap;background:${C_P};color:#5a0a33}
.story{position:absolute;left:50%;top:210px;transform:translateX(-50%);width:640px;height:1000px;border-radius:70px;background:#1b1b22;padding:18px;box-sizing:border-box;box-shadow:0 30px 70px rgba(0,0,0,.35)}
.story .sc{position:relative;width:100%;height:100%;border-radius:54px;overflow:hidden}
.story .bar{position:absolute;left:30px;right:30px;top:26px;height:8px;border-radius:4px;background:rgba(255,255,255,.45)}
.story .bar i{display:block;height:100%;width:60%;background:#fff;border-radius:4px}
.story .who{position:absolute;left:30px;top:52px;display:flex;align-items:center;gap:16px;font-size:38px;font-weight:900;color:#fff;text-shadow:0 0 6px rgba(0,0,0,.7),0 2px 4px rgba(0,0,0,.6)}
.story .who b{width:70px;height:70px;border-radius:50%;border:5px solid #ff8fc8;display:block}
.story .txt{position:absolute;left:0;right:0;top:330px;text-align:center;font-size:76px;font-weight:900;color:#fff;-webkit-text-stroke:3px #7a1a4a;paint-order:stroke fill;text-shadow:0 6px 0 #7a1a4a;line-height:1.3}
.story .loc{position:absolute;left:50%;top:560px;transform:translateX(-50%) rotate(-4deg);background:#fff;color:#c2367a;font-size:44px;font-weight:900;padding:12px 30px;border-radius:22px;white-space:nowrap}
.story .rx{position:absolute;left:24px;right:24px;bottom:30px;background:rgba(255,255,255,.96);border-radius:36px;padding:22px 28px;display:flex;align-items:center;gap:20px;font-size:40px;font-weight:800;color:#333}
.story .rx b{width:74px;height:74px;border-radius:50%;background:#9a8fd0;flex:none}
.story .rx span{font-size:110px;font-weight:900;color:#e2557a;line-height:1}
.story .heads{position:absolute;left:50%;top:600px;transform:translateX(-50%);display:flex;gap:30px}
.story .heads i{width:150px;height:150px;border-radius:50%;display:block;border:8px solid #fff}
.banner{position:absolute;left:40px;right:40px;top:110px;background:rgba(250,250,252,.97);border-radius:40px;padding:26px 30px;display:flex;gap:22px;align-items:center;box-shadow:0 14px 40px rgba(0,0,0,.3)}
.banner b{width:90px;height:90px;border-radius:24px;background:linear-gradient(135deg,#ffb36b,#ff5fa8 60%,#9a6bff);flex:none}
.banner div{font-size:40px;font-weight:700;color:#222;line-height:1.35}
.banner small{display:block;font-size:30px;color:#888;font-weight:700}
.board{position:absolute;left:50%;top:430px;transform:translateX(-50%);width:640px;height:250px;border-radius:40px;background:#1d1d26;border:10px solid #444;display:flex;align-items:center;justify-content:center;font-size:170px;font-weight:900;letter-spacing:10px;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.flashw{position:absolute;inset:0;background:#fff;pointer-events:none}
.redf{position:absolute;inset:0;background:#ff2a2a;pointer-events:none;mix-blend-mode:multiply}
.statbox{top:430px}
.doc2{position:absolute;left:120px;top:190px;width:840px;height:1000px;background:#fffdf5;border-radius:20px;box-shadow:0 30px 70px rgba(0,0,0,.35);padding:64px 66px;box-sizing:border-box;color:#2a2a2a}
.doc2 h1{margin:0;text-align:center;font-size:90px;font-weight:900;letter-spacing:12px}
.doc2 .ln{height:5px;background:#2a2a2a;margin:30px 0 50px}
.doc2 p{font-size:52px;line-height:1.45;margin:0 0 34px;font-weight:800;min-height:75px}
.doc2 p b{color:#e2557a}
.doc2 .sg{position:absolute;left:66px;right:66px;bottom:80px;display:flex;justify-content:space-between}
.doc2 .sg div{width:320px;text-align:center;font-size:36px;font-weight:700;color:#555}
.doc2 .sg span{display:block;margin-top:14px;border-bottom:4px solid #444;font-size:64px;font-weight:900;height:90px}
.doc2 .sg .a span{color:#4a7a2a}.doc2 .sg .f span{color:#5a4aa0}
.stampP{position:absolute;left:50%;top:640px;transform:translateX(-50%) rotate(-12deg);border:14px solid #e2557a;color:#e2557a;font-size:120px;font-weight:900;padding:4px 44px;border-radius:30px;white-space:nowrap;background:rgba(255,255,255,.6)}
.kphone .un{color:#e8b400}
.badge{position:absolute;right:70px;top:182px;background:#ff3b5c;color:#fff;font-size:44px;font-weight:900;padding:6px 22px;border-radius:999px}
.end1{top:330px}.end2{top:480px}
.cfr{position:absolute;left:50%;top:300px;transform:translateX(-50%);background:rgba(255,255,255,.96);border-radius:40px;padding:24px 40px;text-align:center;box-shadow:0 14px 40px rgba(0,0,0,.35)}
.cfr small{display:block;font-size:40px;font-weight:800;color:#555;margin-bottom:16px}
.cfr div{display:flex;gap:22px;justify-content:center}
.cfr i{width:110px;height:110px;border-radius:50%;border:9px solid #2ecc71;box-shadow:0 0 0 5px #fff inset}
.cfr i.me{border-color:#cfcfd6;opacity:.75}
.cfr b{display:block;margin-top:14px;font-size:54px;font-weight:900;color:#e2557a}
`;document.head.appendChild(st)}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag">ENFP × 戦争編 第1弾</div><div class="title1 out" style="top:320px;font-size:120px">もし世界中が</div><div class="title2 out" style="color:${C_P};top:445px;font-size:150px">ENFPで、</div><div class="title3 out" style="top:632px;font-size:104px;white-space:nowrap">戦争が起きたら？</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
function kphone(title,sub,o={}){const el=div('kphone',`<div class="screen"><div class="head">${title}<small>${sub||''}</small></div><div class="msgs"></div><div class="inp"><div class="box"></div><div class="sd">送信</div></div></div>`);
  if(o.top!=null)el.style.top=o.top+'px';return {el,msgs:el.querySelector('.msgs'),box:el.querySelector('.box')}}
function kmsg(P,who,text,o={}){const row=document.createElement('div');row.className='row'+(o.me?' me':'');
  if(o.me){row.innerHTML=`<div class="meta"><span class="un">${o.un??''}</span><span class="tm">${o.tm||''}</span></div><div class="b">${text}</div>`}
  else{row.innerHTML=`<div class="av" style="background:${o.av||'#9a8fd0'}">${o.ini||''}</div><div><div class="who">${who}</div><div style="display:flex;align-items:flex-end;gap:10px"><div class="b">${text}</div><div class="meta"><span class="un">${o.un??''}</span><span class="tm">${o.tm||''}</span></div></div></div>`}
  P.msgs.appendChild(row);row.style.display='none';return row}
function showRow(row,t,t0,t1=1e9){const on=t>=t0&&t<t1;row.style.display=on?'flex':'none';if(on){const k=pop((t-t0)/0.25);row.style.transform=`scale(${0.7+0.3*k})`;row.style.transformOrigin=row.classList.contains('me')?'right bottom':'left bottom';row.style.opacity=clamp01((t-t0)/0.08)}}


// 말할 때 입모양: 대사 음량 곡선(timing.json env)으로 입을 열고 닫음
function mouth(p,si,names,t){let k=0;for(const nm of names){const L=TM[si].lines[nm];if(!L)continue;const t0=LEAD+L[0];if(t>=t0&&t<t0+L[1]){const e=TM[si].env[nm]||[];k=e[Math.min(e.length-1,Math.floor((t-t0)*30))]||0}}
  const u=p.userData;if(!u.mo){const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,12),basic(0x6a1f2a));m.position.set(0,0.155,0.235);u.head.add(m);u.mo=m}
  const open=k>0.06;u.mo.visible=open;if(open){u.mo.scale.set(1,0.25+k*0.85,0.35);u.smile.visible=false;u.flat.visible=false}}

// ===== 1탄 공용 소품 =====
const PINK=0xff8fc8;
function pinkP(r){const p=addFace(makePerson(r,{shirt:PINK,pants:0x6a6a8a}));setFace(p,true);
  const h=new THREE.Mesh(new THREE.PlaneGeometry(0.2,0.18),new THREE.MeshBasicMaterial({map:HEART_T,transparent:true}));h.position.set(0,0.4,0.165);p.userData.hip.add(h);return p}
function hearts(scene,n,r,col='#ff6fb0'){const a=[];for(let i=0;i<n;i++){const s=textSprite('♥',90,col,0.0034);scene.add(s);s.visible=false;a.push({s,ph:r()})}return a}
function updHeartsAt(a,t,t0,anchors,rise=1.2){a.forEach((q,i)=>{const A=anchors[i%anchors.length];const lt=((t-t0)*0.9+q.ph)%1;const on=t>=t0?Math.sin(lt*Math.PI):0;q.s.visible=on>0.02;
  q.s.position.set(A[0]+(q.ph-0.5)*0.9,A[1]+lt*rise,A[2]);q.s.scale.set(q.s.userData.base[0]*on,q.s.userData.base[1]*on,1)})}
function tshirtDiv(col,w=170){const d=document.createElement('div');d.style.cssText=`position:absolute;width:${w}px;height:${w}px;background:${col};clip-path:polygon(25% 0,40% 9%,60% 9%,75% 0,100% 24%,84% 42%,75% 33%,75% 100%,25% 100%,25% 33%,16% 42%,0 24%);filter:drop-shadow(0 8px 10px rgba(0,0,0,.3))`;ui.appendChild(d);return d}
function stripeTex(c1,c2,n=8){return canvasTex(512,128,(x,w,h)=>{for(let i=0;i<n;i++){x.fillStyle=i%2?c1:c2;x.fillRect(i*w/n,0,w/n+1,h)}})}
{const st=document.createElement('style');st.textContent=`
.kphone .screen{background:#7b9ecb}
.kphone .me .b{background:#8de055}
.kphone .un{color:#fff;font-size:26px;font-weight:700}
.kphone .b{font-size:46px}
.dimw{position:absolute;inset:0;background:#ff7a3a;mix-blend-mode:multiply;pointer-events:none}
`;document.head.appendChild(st)}

// ===== 0. 대치 → 돌격 → 코앞에서 인사 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(3101);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffe6f0,40,130);addLights(scene,{hemi:1.5});
  setSky('#9fd4ff','#ffe9f2');ground(scene,0x9cc97a,300);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(3.4,60),lamb(0xdccb9c));road.rotation.x=-Math.PI/2;road.position.y=0.01;scene.add(road);
  for(let i=0;i<9;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(9+r()*6,5+r()*5,6),lamb(pick(r,[0x86a874,0x7d9f6c,0x93b07e])));h.position.set((i-4)*16+r()*4,0,-40-r()*10);scene.add(h)}
  for(let i=0;i<10;i++)tree(scene,(i-4.5)*4.6+r()*2,-20-r()*6,1.1,0x76a866);
  const fA=flag(scene,-6,14,0x7f9b5a,5),fF=flag(scene,6,-14,0x9a8fd0,5);
  const all=[];const front={};
  for(let j=0;j<11;j++)for(let k=0;k<2;k++){
    const x=-4.5+j*0.9;const a=aS(r),f=fS(r);brows(a,-0.2);brows(f,-0.2);
    a.position.set(x,0,9.5+k*1.7);f.position.set(x,0,-9.5-k*1.7);a.rotation.y=Math.PI;f.rotation.y=0;scene.add(a);scene.add(f);
    const q={p:a,x0:a.position.z,xt:0.8+k*1.9,z:x,s:1,j,k,ph:r()},w={p:f,x0:f.position.z,xt:-0.8-k*1.9,z:x,s:-1,j,k,ph:r()};all.push(q,w);
    if(j===0&&k===0){front.a=q;front.f=w}}
  const G=aG(r);G.position.set(-6.2,0,13);G.rotation.y=Math.PI;scene.add(G);
  const G2=fG(r);G2.position.set(6.2,0,-13);G2.rotation.y=0;scene.add(G2);
  const bA=bubS(front.a.p,'こんにちはー！',{size:0.0034,y:2.25}),bF=bubF(front.f.p,'どうもー！',{size:0.0034,y:2.25});
  const hs=hearts(scene,16,r);
  const C=cam(50);
  const [tag,t1,t2,t3]=titleUI();
  const ch=chip('',830);vis(ch,false);
  return t=>{
    const tEnd=endOf(si,'n1',0.2);
    [tag,t1,t2,t3].forEach((el,k)=>{const t0=0.05+k*0.12;el.style.opacity=t<tEnd?clamp01((t-t0)/0.1):clamp01(1-(t-tEnd)/0.2);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${pop((t-t0)/0.35)})`});
    waveFlag(fA,t);waveFlag(fF,t);
    const u0=clamp01((t-E.charge)/(E.meet-E.charge));
    all.forEach(q=>{const p=q.p;standPose(p);p.position.z=q.x0+(q.xt-q.x0)*u0;
      if(t<E.charge){aim(p);setFace(p,false)}
      else if(u0<1){noRifle(p);runPose(p,t*13+q.ph*6);setFace(p,false);p.position.y=0}
      else{noRifle(p);setFace(p,true);bounce(p,t,q.ph,0.07,2.2);if(!(q===front.a||q===front.f)||t>=at(si,'b1')+0.8)wave(p,t,q.j%2,q.ph);
        if(q===front.a&&t<at(si,'b1')+0.8)vSign(p,1,1);if(q===front.f&&t<at(si,'b1')+0.8)vSign(p,1,1)}});
    // 장군
    standPose(G);standPose(G2);setFace(G,false);setFace(G2,false);
    if(t>=at(si,'g1')-0.1){armUp(G,1,ease((t-at(si,'g1')+0.1)/0.2));} if(t>=E.meet)setFace(G,true);
    mouth(G,si,['g1'],t);
    // 말풍선
    show(bA,t,at(si,'a1'),at(si,'n2')+0.6);show(bF,t,at(si,'b1'),at(si,'n2')+0.6);
    mouth(front.a.p,si,['a1'],t);mouth(front.f.p,si,['b1'],t);
    const an=[[-4.5,2.5,0],[-3.6,2.4,0],[-2.7,2.4,0],[-1.8,2.3,0],[-0.9,2.3,0],[0,2.4,0]];
    updHeartsAt(hs,t,E.meet+0.3,an,1.0);
    // 칩
    const cOn=t>=E.chip;vis(ch,cOn);if(cOn){const n=Math.round(300*ease((t-E.chip)/2.2));ch.textContent=`交戦 0分 ・ あいさつ ${n}回`;popX(ch,t,E.chip)}
    // 카메라
    if(t<E.charge){const k=ease(t/E.charge);setCam(C,[0,3.6-k*0.3,21-k*1.5],[0,1.3,0],50)}
    else if(t<E.meet){const k=(t-E.charge)/(E.meet-E.charge);setCam(C,[0,3.3+Math.sin(t*40)*0.03,19.5-k*2],[0,1.3,0],50)}
    else{const k=ease((t-E.meet)/0.9);setCam(C,lerp3([0,3.3,17.5],[-11.2,2.0,0.6],k),lerp3([0,1.3,0],[-4.5,1.45,0],k),50)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 1. 코앞에서 대화 → 둘 다 ENFP → 운명! =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(3202);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffe6f0,25,90);addLights(scene,{hemi:1.5});
  setSky('#a8dcff','#fff1f6');ground(scene,0x9cc97a,300);
  for(let i=0;i<8;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(9+r()*6,5+r()*5,6),lamb(pick(r,[0x86a874,0x7d9f6c,0x93b07e])));h.position.set((i-3.5)*14+r()*4,0,-40-r()*10);scene.add(h)}
  for(let i=0;i<10;i++)tree(scene,(i-4.5)*4.6+r()*2,-18-r()*6,1.1,0x76a866);
  const A0=aS(r),F0=fS(r);A0.position.set(-0.85,0,0);A0.rotation.y=Math.PI/2;F0.position.set(0.85,0,0);F0.rotation.y=-Math.PI/2;scene.add(A0);scene.add(F0);
  const pairs=[];
  for(let i=0;i<10;i++){const cx=(i-4.5)*1.9;if(Math.abs(cx)<1.7)continue;const z=-2.6-(i%3)*1.7;const a=aS(r),f=fS(r);a.position.set(cx-0.8,0,z);f.position.set(cx+0.8,0,z);a.rotation.y=Math.PI/2;f.rotation.y=-Math.PI/2;scene.add(a);scene.add(f);pairs.push({a,f,cx,z,ph:r()})}
  const hs=hearts(scene,14,r);
  const bD=[bubS(A0,'運命！！',{size:0.0028,y:2.2,bg:'#ffe0f0',fg:'#7a1a4a'}),bubF(F0,'運命！！',{size:0.0028,y:2.2,bg:'#ffe0f0',fg:'#7a1a4a'})];
  const C=cam(50);
  const ch=chip('',830);vis(ch,false);
  return t=>{
    standPose(A0);standPose(F0);setFace(A0,true);setFace(F0,true);
    const fate=t>=E.fate;
    bounce(A0,t,0,0.05,2.0);bounce(F0,t,0.4,0.05,2.0);
    // 대화 몸짓
    if(t>=at(si,'a2')&&t<at(si,'b2')){A0.userData.arms[1].rotation.x=-1.0;A0.userData.arms[1].rotation.z=0.3}
    if(t>=at(si,'b2')&&t<at(si,'a3')){handUp(F0,0.7,1)}
    if(t>=at(si,'a3')&&t<at(si,'b3')){A0.userData.head.rotation.z=0.12}
    if(t>=at(si,'b3')&&t<at(si,'a4'))vSign(F0,1,1);
    if(fate){const k=ease((t-E.fate)/0.25);vSign(A0,1,k);vSign(A0,0,k);vSign(F0,0,k);vSign(F0,1,k);A0.userData.hip.position.y=0.8+Math.abs(Math.sin((t-E.fate)*9))*0.18;F0.userData.hip.position.y=0.8+Math.abs(Math.sin((t-E.fate)*9+0.5))*0.18;A0.userData.head.rotation.z=0}
    mouth(A0,si,['a2','a3','a4'],t);mouth(F0,si,['b2','b3'],t);
    show(bD[0],t,at(si,'a4')+0.9,at(si,'n3')+0.4);show(bD[1],t,at(si,'a4')+1.0,at(si,'n3')+0.4);
    pairs.forEach((q,i)=>{standPose(q.a);standPose(q.f);setFace(q.a,true);setFace(q.f,true);
      const j=fate&&t>=E.fate+0.2+(i%4)*0.1;if(j){q.a.userData.hip.position.y=0.8+Math.abs(Math.sin(t*8+q.ph*6))*0.2;q.f.userData.hip.position.y=0.8+Math.abs(Math.sin(t*8+q.ph*6+0.7))*0.2;vSign(q.a,1,1);vSign(q.f,0,1)}
      else{bounce(q.a,t,q.ph,0.05,1.6);bounce(q.f,t,q.ph+0.5,0.05,1.6);if(Math.sin(t*2+q.ph*9)>0.5)wave(q.a,t,1,q.ph);else if(Math.sin(t*2+q.ph*9)<-0.6)wave(q.f,t,0,q.ph)}});
    const an=pairs.map(q=>[q.cx,2.3,q.z]);an.push([0,2.7,0.2]);
    updHeartsAt(hs,t,E.fate+0.2,an,1.0);
    const cOn=t>=E.chip;vis(ch,cOn);if(cOn){const n=Math.round(300*ease((t-E.chip)/4.0));ch.textContent=`運命の出会い：${n}組`;popX(ch,t,E.chip)}
    const k=ease(t/6);setCam(C,lerp3([0,2.0,7.6],[0,1.9,6.6],k),[0,1.5,0],50);
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 2. 작전 텐트: 3시간 → 드라마 감상회 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(3303);
  const A=new THREE.Scene();addLights(A,{hemi:1.35,sun:0xfff0d8});setSky('#cfe0c0','#eef2e2');
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0xb8a27a));fl.rotation.x=-Math.PI/2;A.add(fl);
  const wl=new THREE.Mesh(new THREE.PlaneGeometry(30,12),lamb(0x8a9a64));wl.position.set(0,6,-4);A.add(wl);
  const bdT=canvasTex(900,520,(x,w,h)=>boardBase(x,w,h,{title:'作戦会議'}));
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(4.6,2.66),new THREE.MeshBasicMaterial({map:bdT}));bd.position.set(0,3.0,-3.9);A.add(bd);
  table(A,0,0.4,3.4,1.6,0x8a6a4a);
  const G=aG(r);G.position.set(0,0,-1.2);A.add(G);
  const sol=[];for(const [x,z] of [[-1.4,-0.3],[-0.7,-0.9],[0.7,-0.9],[1.4,-0.3]]){const p=aS(r);p.position.set(x,0,z);p.rotation.y=-x*0.12;A.add(p);sol.push(p)}
  const bw=['あの展開！','泣いた…','神回！','続編！'];
  const bb=sol.map((p,i)=>bubS(p,bw[i],{size:0.0024,y:i%2?2.55:2.1}));
  const dm=div('dimw');dm.style.opacity=0;
  const ch=chip('',1000);
  const C=cam(50);
  return t=>{
    const tm=clamp01((t-E.clock)/3.2);const h=Math.floor(tm*3+0.0001);
    ch.textContent=`作戦会議 ${t<E.clock?0:Math.min(3,Math.round(tm*3))}時間 ・ 作戦：0個`;popX(ch,t,0.2);
    const e=clamp01((t-E.hype)/6);bgEl.style.background=`linear-gradient(${lerpCol('#cfe0c0','#ff9e7a',e)},${lerpCol('#eef2e2','#6a4a7a',e)})`;
    dm.style.opacity=0.55*ease((t-E.clock)/3.2)*(t>=E.clock?1:0);
    standPose(G);setFace(G,false);sol.forEach(p=>{standPose(p);setFace(p,false)});
    if(t<E.turn){point(G,1,1.2);G.userData.head.rotation.y=-0.3}
    else{G.userData.head.rotation.y=0.2;handUp(sol[1],1,1);}
    if(t>=E.hype){setFace(G,true);G.userData.hip.position.y=0.8+Math.abs(Math.sin((t-E.hype)*7))*0.15;armUp(G,0,0.9);armUp(G,1,0.9);
      sol.forEach((p,i)=>{setFace(p,true);p.userData.hip.position.y=0.8+Math.abs(Math.sin((t-E.hype)*7+i))*0.12;armUp(p,i%2,0.8);show(bb[i],t,E.hype+0.2+i*0.35,1e9)})}
    mouth(G,si,['g3','g4'],t);mouth(sol[1],si,['a5'],t);
    setCam(C,[0,2.4,6.4],[0,1.95,-1.0],50);
    caption(si,t);renderer.render(A,C);
  };
};

// ===== 3. 정전 회담: 티셔츠 디자인 5분 =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(3404);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xe6f4ff,30,120);addLights(scene,{hemi:1.5});setSky('#9fd4ff','#fff0f4');ground(scene,0x9cc97a,300);
  for(let i=0;i<8;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(9+r()*6,5+r()*5,6),lamb(pick(r,[0x86a874,0x7d9f6c,0x93b07e])));h.position.set((i-3.5)*14+r()*4,0,-34-r()*10);scene.add(h)}
  const banT=canvasTex(1024,150,(x,w,h)=>{x.fillStyle='#ffffff';rr(x,0,0,w,h,30);x.fill();x.fillStyle='#333';x.font=`900 88px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('停戦会談',w/2,h/2+6)});
  for(const x of[-3.2,3.2]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,3.4,8),lamb(0xffffff));p.position.set(x,1.7,-1.8);scene.add(p)}
  const ban=new THREE.Mesh(new THREE.PlaneGeometry(6.4,0.94),new THREE.MeshBasicMaterial({map:banT,transparent:true,side:THREE.DoubleSide}));ban.position.set(0,2.95,-1.8);scene.add(ban);
  table(scene,0,0,1.6,1.1,0xa88660);
  const wf=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.34,0.02),lamb(0xffffff));wf.position.set(0,1.28,0);scene.add(wf);const wp=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.5,6),lamb(0x666666));wp.position.set(-0.27,1.15,0);scene.add(wp);
  const AG=aG(r);AG.position.set(-1.2,0,0);AG.rotation.y=Math.PI/2;scene.add(AG);
  const FG=fG(r);FG.position.set(1.2,0,0);FG.rotation.y=-Math.PI/2;scene.add(FG);
  const sold=[],crowd=[];
  for(let i=0;i<14;i++){const left=i%2===0;const p=left?aS(r):fS(r);const row=Math.floor(i/2);p.position.set((left?-1:1)*(2.4+(row%2)*0.8),0,-1.6+row*0.55);p.rotation.y=left?Math.PI/2:-Math.PI/2;scene.add(p);sold.push(p)}
  for(let i=0;i<40;i++){const p=pinkP(r);const a=r()*Math.PI*2;p.position.set((r()-0.5)*7.5,0,-2.4+r()*4.8);if(Math.abs(p.position.x)<1.8&&Math.abs(p.position.z)<1.0)p.position.x+=Math.sign(p.position.x||1)*2;p.rotation.y=r()*0.8-0.4;p.visible=false;scene.add(p);crowd.push({p,ph:r()*2})}
  const hs=hearts(scene,14,r);
  const cards=[];const CO=['#ff8fc8','#8fd8ff','#ffd84d','#b6d97a','#c9a8ff','#ffb36b','#ffffff'];
  for(let i=0;i<14;i++){const d=tshirtDiv(CO[i%7],150+(i%3)*18);const a=-2.4+i*0.34;d.style.left=(540+Math.cos(i*1.7)*360-80)+'px';d.style.top=(520+((i*137)%330))+'px';d.style.transform='scale(0)';cards.push(d)}
  const big=tshirtDiv('#ff8fc8',640);big.style.left='220px';big.style.top='330px';big.style.transform='scale(0)';big.innerHTML='<div style="position:absolute;left:0;right:0;top:36%;text-align:center;font-weight:900;font-size:92px;line-height:1.1;color:#fff;text-shadow:0 4px 0 #c2367a;font-family:\'Noto Sans CJK JP\'">ENFP<br>同盟 ♥</div>';
  const ch=chip('',1060);vis(ch,false);const ch2=chip('',1060);vis(ch2,false);
  const C=cam(50);
  return t=>{
    standPose(AG);standPose(FG);setFace(AG,false);setFace(FG,false);
    const rev=t>=E.reveal;
    if(t>=E.jump){const k=Math.abs(Math.sin((t-E.jump)*7));AG.userData.hip.position.y=0.8+k*0.18;armUp(AG,0,0.9);armUp(AG,1,0.9);setFace(AG,true);setFace(FG,true)}
    else if(t>=at(si,'f1')){FG.userData.arms[1].rotation.x=-0.9;setFace(FG,true)}
    mouth(AG,si,['g5','g6'],t);mouth(FG,si,['f1'],t);
    sold.forEach((p,i)=>{p.visible=!rev;standPose(p);setFace(p,false);if(t>=E.papers){bounce(p,t,i*0.3,0.06,2);setFace(p,true)}});
    crowd.forEach((q,i)=>{q.p.visible=rev;if(rev){bounce(q.p,t,q.ph,0.1,2.4);wave(q.p,t,i%2,q.ph)}});
    if(rev){bounce(AG,t,0,0.08,2.4);bounce(FG,t,0.3,0.08,2.4)}
    // 디자인 카드
    const nC=Math.min(14,Math.floor(Math.max(0,t-E.papers)/0.28)+(t>=E.papers?1:0));
    cards.forEach((d,i)=>{const on=!rev&&i<nC;const k=on?pop((t-E.papers-i*0.28)/0.25):0;d.style.transform=`scale(${k}) rotate(${(i%5-2)*7}deg)`;d.style.display=on?'':'none'});
    const bk=rev?pop((t-E.reveal)/0.35):0;big.style.transform=`scale(${bk})`;big.style.display=rev?'':'none';
    const fade=clamp01(1-(t-E.reveal-1.6)/0.4);if(rev)big.style.opacity=fade;
    vis(ch,t>=E.papers&&!rev);if(t>=E.papers&&!rev){ch.textContent=`デザイン案：${Math.min(47,Math.round(47*clamp01((t-E.papers)/(E.reveal-E.papers))*1.0)+1)}枚`;popX(ch,t,E.papers)}
    vis(ch2,rev);if(rev){ch2.textContent='デザイン決定まで：5分';popX(ch2,t,E.reveal)}
    updHeartsAt(hs,t,E.reveal+0.3,[[-4,2.4,0.5],[4,2.4,0.5],[0,2.8,1],[-2,2.4,1.2],[2,2.4,1.2]],1.1);
    if(!rev)setCam(C,[0,2.2,7.0],[0,1.5,0],50);
    else{const k=ease((t-E.reveal)/2.0);setCam(C,lerp3([0,2.2,7.0],[0,3.6,11],k),[0,1.3,-0.5],52)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 4. 단톡방 LINE → 타코야키 포장마차 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(3505);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a2748,14,60);addLights(scene,{hemi:1.0,sun:0xffd2a0});setSky('#2a2748','#8a5a7a');
  ground(scene,0x6d6a8a,200);
  // 포장마차
  const st=new THREE.Group();scene.add(st);
  const ct=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.95,1.1),lamb(0xd9a066));ct.position.y=0.475;st.add(ct);
  const pan=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.1,0.8),lamb(0x2a2a30));pan.position.set(0,1.0,0);st.add(pan);
  for(let i=0;i<12;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.12,10,8),lamb(0xd9944a));b.position.set(-0.9+(i%6)*0.36,1.15,-0.2+Math.floor(i/6)*0.4);st.add(b)}
  for(const x of[-1.7,1.7]){const pl=new THREE.Mesh(new THREE.BoxGeometry(0.1,2.7,0.1),lamb(0x6b4a2f));pl.position.set(x,1.35,-0.5);st.add(pl)}
  const aw=new THREE.Mesh(new THREE.PlaneGeometry(4.0,1.0),new THREE.MeshBasicMaterial({map:stripeTex('#ffffff','#e23b3b'),side:THREE.DoubleSide}));aw.position.set(0,2.55,-0.1);aw.rotation.x=-0.35;st.add(aw);
  const sgT=canvasTex(512,160,(x,w,h)=>{x.fillStyle='#fff6d6';rr(x,0,0,w,h,24);x.fill();x.fillStyle='#c0392b';x.font=`900 100px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('たこ焼き',w/2,h/2+6)});
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.8,0.56),new THREE.MeshBasicMaterial({map:sgT,transparent:true}));sg.position.set(0,2.0,0.5);st.add(sg);
  const lan=[];for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8),basic(i%2?0xff5a4a:0xff8a5a));l.scale.set(1,1.25,1);l.position.set(-2.4+i*0.96,3.2-Math.sin(i/5*Math.PI)*0.3,0.4);scene.add(l);lan.push(l)}
  const gl=glowSprite('rgba(255,180,100,1)',9);gl.position.set(0,1.8,1);scene.add(gl);
  const pl=new THREE.PointLight(0xffa860,6,18,1.3);pl.position.set(0,2.4,1.5);scene.add(pl);
  const V=tourist(r);V.position.set(0,0.0,-0.9);scene.add(V);standPose(V);setFace(V,true);
  const q=[];const QS=['ソースは？','マヨ多め！','青のり…！','10個入り！','ポン酢で！','たこ多めで！'];
  const AGq=aG(r),FGq=fG(r);
  const sp=[];for(let i=0;i<10;i++){const sd=i%2?1:-1;sp.push([sd*(1.25+(i>>1)*0.55),1.6+(i>>1)*1.0])}
  sp.forEach(([x,z],i)=>{const p=i===0?AGq:i===1?FGq:pinkP(r);p.position.set(x,0,z);p.rotation.y=Math.PI+(-x*0.3);scene.add(p);q.push({p,ph:r(),b:i<6?bubS(p,QS[i],{size:0.0021,y:i<2?2.45:2.2}):null})});
  // 폰(LINE)
  const P=kphone('ENFP同盟','12,000',{top:170});
  const mine=kmsg(P,'','全軍に連絡する。<br>明日の作戦は……',{me:true,tm:'21:00',un:'既読 12,000'});
  const RP=[['味方の兵','了解です！'],['敵兵','それより今夜、<br>たこ焼き行きません？'],['味方の兵','行く行く！！'],['敵将','たこ焼き部隊、<br>結成しよ！'],['敵兵','ソースはおたふく派！'],['味方の兵','いや、ポン酢でしょ'],['敵兵','どっちも買う！！']];
  const AV=['#7f9b5a','#9a8fd0','#ff8fc8','#ffb36b','#8fd8ff','#c9a8ff','#b6d97a'];
  const rows=RP.map((x,i)=>kmsg(P,x[0],x[1],{av:AV[i%7],ini:x[0][0]==='味'?'味':'敵',tm:'21:0'+(i+1)}));
  vis(P.el,false);const bd=div('badge','999+');vis(bd,false);
  const ch=chip('',1100);vis(ch,false);const ch2=chip('',1100);vis(ch2,false);
  const C=cam(50);
  const TX='全軍に連絡する。明日の作戦は……';
  return t=>{
    const phOn=t<E.stall;vis(P.el,phOn);vis(bd,phOn&&t>=E.rep+1.5);
    if(phOn){const k=pop(t/0.3);P.el.style.transform=`scale(${0.85+0.15*k})`;
      const n=Math.round(TX.length*clamp01((t-E.type)/(E.send-E.type-0.2)));P.box.textContent=t<E.send?TX.slice(0,Math.max(0,n)):'';
      showRow(mine,t,E.send);rows.forEach((row,i)=>showRow(row,t,E.rep+i*0.3));
      vis(ch,t>=E.rep&&t<E.stall);if(t>=E.rep){ch.textContent='作戦への返信：0件';popX(ch,t,E.rep)}}
    else vis(ch,false);
    // 포장마차
    lan.forEach((l,i)=>{l.position.y=3.2-Math.sin(i/5*Math.PI)*0.3+Math.sin(t*2+i)*0.03});pl.intensity=5.5+Math.sin(t*9)*0.5;
    const sOn=t>=E.stall;
    q.forEach((o,i)=>{o.p.visible=true;standPose(o.p);setFace(o.p,true);bounce(o.p,t,o.ph,0.06,2.0);if(o.b)show(o.b,t,E.stall+0.3+i*0.25,1e9);if(i%3===0)wave(o.p,t,1,o.ph)});
    standPose(V);V.userData.arms[1].rotation.x=-0.9+Math.sin(t*10)*0.25;
    vis(ch2,sOn);if(sOn){ch2.textContent='たこ焼き部隊：12,000人';popX(ch2,t,E.chip)}
    const k=ease((t-E.stall)/3.5);setCam(C,lerp3([3.0,3.0,17],[1.6,2.8,15],k),[0,1.4,0.5],54);
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 5. 노을 국경: 「またね」가 끝나지 않음 =====
S[5]=()=>{
  const si=5,E=EV(si),r=rng(3606);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffb38a,18,90);addLights(scene,{hemi:1.25,sun:0xffb080,sky:0xffd2a8,ground:0x8a7060});
  field(scene,r,{mz:-30,g:0xa8a870});const sun=sunSprite(scene,0,4,-70,26);
  const stR=stars(scene,160,r,{y0:6,h:30,z:-40,w:90});
  const gA=[],gB=[];
  for(let i=0;i<14;i++){const a=pinkP(r),b=pinkP(r);const z=-1.6+(i%7)*0.7+(i>=7?-1.2:0)*0;a.position.set(-1.4-(i%2)*0.9,0,-1.2+(i>>1)*0.4);b.position.set(1.4+(i%2)*0.9,0,-1.2+(i>>1)*0.4);a.rotation.y=Math.PI/2;b.rotation.y=-Math.PI/2;scene.add(a);scene.add(b);gA.push({p:a,ph:r(),z:-1.2+(i>>1)*0.4,o:(i%2)*0.9});gB.push({p:b,ph:r(),z:-1.2+(i>>1)*0.4,o:(i%2)*0.9})}
  const bs=[bubS(gA[3].p,'またねー！',{size:0.0032,y:2.2}),bubF(gB[4].p,'またねー！',{size:0.0032,y:2.2}),bubS(gA[8].p,'また明日ー！',{size:0.0032,y:2.2}),bubF(gB[9].p,'LINEするねー！',{size:0.0032,y:2.2})];
  const ch=chip('',1000);vis(ch,false);
  const C=cam(50);
  return t=>{
    const e=clamp01((t-E.go)/6);const base=ease(t<E.go?0:e);
    // 멀어지기: 천천히 + 되돌아오는 진동(인사 한 번 더)
    const dist=1.4+base*5.2+Math.max(0,Math.sin((t-E.go)*3.0))*(t>=E.go?0.8:0)*(1-base*0.5);
    const mix=clamp01((t-E.go)/6);
    const sky=clamp01((t-E.go)/7);
    bgEl.style.background=`linear-gradient(${lerpCol('#ff9e7a','#3a2f6a',sky)},${lerpCol('#ffd9a0','#ff7a6a',sky)})`;
    scene.fog.color.set(lerpCol('#ffb38a','#3a2f6a',sky));
    sun.position.y=4-sky*5;
    stR.material.transparent=true;stR.material.opacity=clamp01((sky-0.4)/0.5);
    [[gA,-1],[gB,1]].forEach(([g,s])=>g.forEach((o,i)=>{const p=o.p;standPose(p);setFace(p,true);p.position.x=s*(dist+o.o);p.position.z=o.z;
      p.rotation.y=s<0?Math.PI/2:-Math.PI/2;
      if(t>=E.go){const mv=Math.cos((t-E.go)*3.0)*0.0;walkPose(p,t*5+i,0.12)}
      wave(p,t,1,o.ph+i*0.07);if(t<E.go)bounce(p,t,o.ph,0.05,2)}));
    show(bs[0],t,E.go+0.2,E.go+1.4);show(bs[1],t,E.go+0.6,E.go+1.8);show(bs[2],t,E.go+1.9,E.go+3.1);show(bs[3],t,E.go+2.5,E.go+3.8);
    mouth(gA[2].p,si,['a6','a7'],t);mouth(gB[2].p,si,['b4'],t);
    const cOn=t>=E.chip;vis(ch,cOn);if(cOn){const n=Math.min(87,1+Math.round(86*clamp01((t-E.go)/6)));ch.textContent=`「またね」：${n}回`;popX(ch,t,E.chip)}
    const k=ease((t-E.go)/6);setCam(C,lerp3([0,2.4,10],[0,5.2,23],k),[0,1.6,-0.5],52);
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 6. 밤 국경 불꽃놀이: 내년 오늘 약속 → 통계 → 엔딩 =====
S[6]=()=>{
  const si=6,E=EV(si),r=rng(3707);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x141836,20,90);addLights(scene,{hemi:0.9,sun:0x9aa8e8,dir:0.6,sky:0x9a9ae0,ground:0x4a4050});
  setSky('#0d1030','#34306a');stars(scene,200,r,{y0:8,h:34,z:-40,w:100});
  ground(scene,0x4c5a58,300);
  for(let i=0;i<9;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(10+r()*6,6+r()*5,6),lamb(pick(r,[0x2e3a52,0x34405a])));h.position.set((i-4)*15+r()*4,0,-50-r()*8);scene.add(h)}
  const lb=[];for(let i=0;i<14;i++){const x=-9+i*1.4;const b=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,8),basic(i%2?0xff7a6a:0xffe066));b.scale.set(1,1.25,1);b.position.set(x,3.0-Math.sin(i/13*Math.PI)*0.5,-2.0);scene.add(b);lb.push(b)}
  const AG=aG(r);AG.position.set(-0.75,0,0);AG.rotation.y=Math.PI/2;scene.add(AG);
  const FG=fG(r);FG.position.set(0.75,0,0);FG.rotation.y=-Math.PI/2;scene.add(FG);
  const cr=[];for(let i=0;i<16;i++){const p=pinkP(r);const x=(i-7.5)*0.5+(r()-0.5)*0.3;p.position.set(x,0,-3.2-r()*2.4);p.rotation.y=0;scene.add(p);cr.push({p,ph:r()})}
  const fwP=[];const COL=['rgba(255,120,160,1)','rgba(255,220,100,1)','rgba(120,200,255,1)','rgba(170,255,150,1)','rgba(200,150,255,1)','rgba(255,170,90,1)'];
  const FWC=[[-6,12,-30],[5,14,-34],[0,9,-26],[-3,15,-36],[7,10,-28],[-7,8,-27]];
  E.fw.forEach((ft,bi)=>{const c=FWC[bi%6];const arr=[];for(let k=0;k<22;k++){const g=glowSprite(COL[bi%6],2.4);g.visible=false;scene.add(g);const a=k/22*Math.PI*2,e=(k%2?0.6:1);arr.push({g,dx:Math.cos(a)*e,dy:Math.sin(a)*e})}fwP.push({t0:ft,c,arr})});
  const sb=div('statbox','<div><small>開戦</small><b style="color:#555;font-size:70px">1日目</b></div><div><small>死者</small><b style="font-size:70px">0人</b></div><div><small>友達</small><b style="color:#e2557a;font-size:70px">+12,000人</b></div>');sb.style.top='230px';vis(sb,false);
  const e1=div('end1 out','次の戦争編は？'),e2=div('end2 out','コメントで教えてね');vis(e1,false);vis(e2,false);const dim=div('dim');vis(dim,false);ui.appendChild(e1);ui.appendChild(e2);
  const hs=hearts(scene,10,r,'#ffd1e6');
  const C=cam(50);
  return t=>{
    lb.forEach((b,i)=>{b.position.y=3.0-Math.sin(i/13*Math.PI)*0.5+Math.sin(t*2+i)*0.02});
    fwP.forEach(f=>{const lt=t-f.t0;f.arr.forEach(q=>{const on=lt>=0&&lt<1.8;q.g.visible=on;if(on){const e=1-Math.pow(1-clamp01(lt/1.2),2);q.g.position.set(f.c[0]+q.dx*e*7,f.c[1]+q.dy*e*7-lt*lt*0.8,f.c[2]);q.g.material.opacity=clamp01(1-lt/1.8)*(0.7+0.3*Math.sin(t*40+q.dx*9))}})});
    standPose(AG);standPose(FG);setFace(AG,true);setFace(FG,true);
    const pr=ease((t-at(si,'g8')+0.35)/0.35);
    if(t>=at(si,'f2')+1.0){AG.userData.arms[1].rotation.x=-1.4*pr;FG.userData.arms[0].rotation.x=-1.4*pr;AG.userData.arms[1].rotation.z=-0.2*pr;FG.userData.arms[0].rotation.z=0.2*pr}
    if(t>=at(si,'g8')){bounce(AG,t,0,0.09,2.4);bounce(FG,t,0.2,0.09,2.4)}
    mouth(FG,si,['f2'],t);mouth(AG,si,['g8'],t);
    cr.forEach((o,i)=>{standPose(o.p);setFace(o.p,true);bounce(o.p,t,o.ph,0.05,1.5);o.p.userData.head.rotation.x=-0.4;if(i%3===0)wave(o.p,t,1,o.ph)});
    updHeartsAt(hs,t,at(si,'g8'),[[0,2.5,0.3],[-0.6,2.4,0.3],[0.6,2.4,0.3]],1.2);
    const sOn=t>=E.stat&&t<E.end;vis(sb,sOn);if(sOn)popX(sb,t,E.stat);
    const endOn=t>=E.end;vis(dim,endOn);vis(e1,endOn);vis(e2,endOn);if(endOn){dim.style.opacity=clamp01((t-E.end)/0.3)*0.7;popEl(e1,t,E.end+0.1);popEl(e2,t,E.end+0.3)}
    const k=ease(t/12);setCam(C,lerp3([0,1.8,8.0],[0,2.2,9.5],k),[0,3.0,-6],54);
    caption(si,t);renderer.render(scene,C);
  };
};
const TCOLS=[0xff8fb3,0xffd84d,0x8fd8ff,0xb6ff8f,0xffb36b,0xc9a8ff];

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';bgEl.style.background='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
