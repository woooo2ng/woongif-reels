// ================= 온 세상이 ENFP인데, 전쟁이 또 난다면? (전쟁편 2탄) =================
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
`;document.head.appendChild(st)}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag">ENFP × 전쟁편 2탄</div><div class="title1 out" style="top:320px">온 세상이</div><div class="title2 out" style="color:${C_P};top:455px">ENFP인데</div><div class="title3 out" style="top:640px">전쟁이 또 난다면?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
function kphone(title,sub,o={}){const el=div('kphone',`<div class="screen"><div class="head">${title}<small>${sub||''}</small></div><div class="msgs"></div><div class="inp"><div class="box"></div><div class="sd">전송</div></div></div>`);
  if(o.top!=null)el.style.top=o.top+'px';return {el,msgs:el.querySelector('.msgs'),box:el.querySelector('.box')}}
function kmsg(P,who,text,o={}){const row=document.createElement('div');row.className='row'+(o.me?' me':'');
  if(o.me){row.innerHTML=`<div class="meta"><span class="un">${o.un??''}</span><span class="tm">${o.tm||''}</span></div><div class="b">${text}</div>`}
  else{row.innerHTML=`<div class="av" style="background:${o.av||'#9a8fd0'}">${o.ini||''}</div><div><div class="who">${who}</div><div style="display:flex;align-items:flex-end;gap:10px"><div class="b">${text}</div><div class="meta"><span class="un">${o.un??''}</span><span class="tm">${o.tm||''}</span></div></div></div>`}
  P.msgs.appendChild(row);row.style.display='none';return row}
function showRow(row,t,t0,t1=1e9){const on=t>=t0&&t<t1;row.style.display=on?'flex':'none';if(on){const k=pop((t-t0)/0.25);row.style.transform=`scale(${0.7+0.3*k})`;row.style.transformOrigin=row.classList.contains('me')?'right bottom':'left bottom';row.style.opacity=clamp01((t-t0)/0.08)}}

// ===== 0. 우정 1주년 축제 → 'ㅋ' 하나 → 재개전 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(2101);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffe6f0,26,80);addLights(scene,{hemi:1.5});
  const gr=ground(scene,0x9cc97a,300);
  const fz=-7;fence(scene,fz,60);
  // 축제 현수막 + 전구
  const poles=[];for(const x of[-4.5,4.5]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,4.2,8),lamb(0xffffff));p.position.set(x,2.1,fz-0.6);scene.add(p);poles.push(p)}
  const banT=canvasTex(1024,150,(x,w,h)=>{x.fillStyle='#ffd1e6';rr(x,0,0,w,h,30);x.fill();x.fillStyle='#c2367a';x.font=`900 92px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('양국 우정 1주년 축제 ♥',w/2,h/2+6)});
  const ban=new THREE.Mesh(new THREE.PlaneGeometry(8.6,1.26),new THREE.MeshBasicMaterial({map:banT,transparent:true,side:THREE.DoubleSide}));ban.position.set(0,3.5,fz-0.55);scene.add(ban);
  const bulbs=[];const BC=[0xffe066,0xff8fc8,0x8fd8ff,0xb6ff8f];
  for(let k=0;k<2;k++)for(let i=0;i<16;i++){const x=-12+i*1.6,z=fz+3+k*3.5;const b=new THREE.Mesh(new THREE.SphereGeometry(0.1,8,6),basic(BC[(i+k)%4]));b.position.set(x,3.0-Math.sin(i/15*Math.PI)*0.4,z);scene.add(b);bulbs.push(b)}
  for(let k=0;k<2;k++){const w=new THREE.Mesh(new THREE.BoxGeometry(25,0.015,0.015),lamb(0x555555));w.position.set(0,2.9,fz+3+k*3.5);scene.add(w)}
  // 축제 인파 (단체티) — 아군·적군 섞여서
  const crowd=[];
  for(let i=0;i<46;i++){const p=teeP(r);const x=(r()-0.5)*15,z=fz+1.5+r()*11;if(z>fz+9.6&&Math.abs(x)<4)continue;p.position.set(x,0,z);p.rotation.y=(r()-0.5)*1.6;scene.add(p);
    let b=null;if(i%3===0){b=makeBubble('ENFP',{bg:i%2?AB2.bg:FB2.bg,fg:i%2?AB2.fg:FB2.fg,fs:64,size:0.0045});b.position.y=2.15;p.add(b);scaleBubble(b,0)}
    crowd.push({p,b,ph:r()*2,wv:r()<0.4})}
  // 장군 (셀카)
  const G=aG(r);G.position.set(0.4,0,fz+10.5);G.rotation.y=0.15;scene.add(G);
  const kk=textSprite('ㅋ',260,'#ffffff',0.0042);kk.position.set(1.05,3.0,fz+10.8);scene.add(kk);scaleBubble(kk,0);
  // 전쟁 모드 — 양군
  const army=[];
  for(let row=0;row<4;row++)for(let i=0;i<9;i++){const p=aS(r);setFace(p,false);brows(p,-0.2);p.position.set(-6+i*1.5+(row%2)*0.4,0,fz+4+row*1.6);p.rotation.y=Math.PI;p.visible=false;scene.add(p);army.push(p)}
  const foes=[];
  for(let row=0;row<4;row++)for(let i=0;i<9;i++){const p=fS(r);setFace(p,false);brows(p,-0.2);p.position.set(-6+i*1.5+(row%2)*0.4,0,fz-3-row*1.6);p.visible=false;scene.add(p);foes.push(p)}
  const tanks=[];for(const x of[-8.5,8.5]){const tk=tank(0x7f9b5a);tk.position.set(x,0,fz+8);tk.rotation.y=Math.PI;tk.visible=false;scene.add(tk);tanks.push(tk)}
  for(const x of[-8.5,8.5]){const tk=tank(0x8a80c8);tk.position.set(x,0,fz-9);tk.visible=false;scene.add(tk);tanks.push(tk)}
  const fA=flag(scene,-11,fz+5,0x7f9b5a,5),fF=flag(scene,11,fz-5,0x9a8fd0,5);fA.visible=fF.visible=false;
  const C=cam(50);
  const [tag,t1,t2,t3]=titleUI();
  const ch=chip('평화 1년째 ♥',830);
  const S1=div('story',`<div class="sc" style="background:linear-gradient(160deg,#ffd1e6,#ffe9a8 55%,#bde7ff)"><div class="bar"><i></i></div><div class="who"><b style="background:#7f9b5a"></b>아군 장군 · 방금</div><div class="txt">우정 1주년!!<br>다들 사랑해 ♥</div><div class="heads"><i style="background:#7f9b5a"></i><i style="background:#9a8fd0"></i></div><div class="rx" style="display:none"><b></b><div>적장님의 답장<br><small style="font-size:30px;color:#888">방금</small></div><span>ㅋ</span></div></div>`);
  const rx=S1.querySelector('.rx');vis(S1,false);
  const chK=chip('받은 ㅋ: 1개',100);vis(chK,false);
  const red=div('redf');red.style.opacity=0;
  const DK=E.dark;
  return t=>{
    const dark=t>=DK;const dk=ease((t-DK)/0.5);
    setSky(lerpCol('#9fd4ff','#2a1830',dk),lerpCol('#ffe9f2','#c2465e',dk));
    gr.material.color.set(lerpCol('#9cc97a','#6a7a5a',dk));
    scene.fog.color.set(lerpCol('#ffe6f0','#6a2a3a',dk));
    bulbs.forEach((b,i)=>b.visible=!dark||((t*6+i)%2<0.3&&t<DK+0.4));
    ban.visible=!dark;
    crowd.forEach((q,i)=>{q.p.visible=!dark;if(!dark){bounce(q.p,t,q.ph,0.07);if(q.wv)wave(q.p,t,i%2,q.ph);if(q.b)scaleBubble(q.b,pop((t-0.3-i*0.01)/0.3)*(t<at(si,'n1')+LN(si,'n1')[1]+0.2?1:0))}});
    army.forEach(p=>p.visible=dark);foes.forEach(p=>p.visible=dark);tanks.forEach(tk=>tk.visible=dark);fA.visible=fF.visible=dark;
    if(dark){waveFlag(fA,t);waveFlag(fF,t);tanks.forEach((tk,i)=>{tk.position.z+=0;});}
    // 타이틀
    const tEnd=endOf(si,'n1',0.2);
    [tag,t1,t2,t3].forEach((el,k)=>{const t0=0.05+k*0.12;el.style.opacity=t<tEnd?clamp01((t-t0)/0.1):clamp01(1-(t-tEnd)/0.2);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${pop((t-t0)/0.35)})`});
    popX(ch,t,0.2);vis(ch,t<tEnd);
    // 셀카 → 스토리 → 'ㅋ'
    standPose(G);setFace(G,!(t>=E.react+0.3));
    if(!dark&&t>=tEnd-0.6&&t<at(si,'g1'))phoneUp(G,1,1);else if(!dark&&t>=at(si,'g1'))phoneUp(G,1,0.5);else if(G.userData.phone)G.userData.phone.visible=false;
    const storyOn=t>=E.upload&&t<at(si,'g1',0.15);vis(S1,storyOn);
    if(storyOn){const k=pop((t-E.upload)/0.35);S1.style.transform=`translateX(-50%) scale(${0.6+0.4*k})`;vis(rx,t>=E.react);if(t>=E.react){const k2=pop((t-E.react)/0.3);rx.style.transform=`scale(${k2})`}}
    vis(chK,t>=E.chip&&t<at(si,'g1'));if(t>=E.chip)popX(chK,t,E.chip);
    scaleBubble(kk,t>=at(si,'g1')&&t<DK?pop((t-at(si,'g1'))/0.3)*(1+Math.sin(t*3)*0.03):0);
    red.style.opacity=dark?(0.18+0.14*Math.sin((t-DK)*7))*clamp01((t-DK)/0.2):0;
    // 카메라
    if(t<at(si,'g1')){const k=ease(t/tEnd);
      if(t<tEnd)setCam(C,[0,4.2+k*0.4,fz+24-k*2],[0,1.8,fz+4]);
      else{const k2=ease((t-tEnd)/1.2);setCam(C,lerp3([0,4.6,fz+22],[0.6,2.6,fz+14.5],k2),lerp3([0,1.8,fz+4],[0.4,2.0,fz+10],k2))}}
    else if(!dark){const k=ease((t-at(si,'g1'))/2);setCam(C,[0.7,2.55,fz+14.2-k*0.6],[0.7,2.35,fz+10.4]);G.userData.head.rotation.x=0.12}
    else if(t<endOf(si,'g2',0.3)){// 장군 호령
      G.position.set(0,0,fz+11.5);G.rotation.y=0;setFace(G,false);armUp(G,1,ease((t-at(si,'g2'))/0.25));if(G.userData.phone)G.userData.phone.visible=false;
      army.forEach((p,i)=>{if(t>=E.shout)armUp(p,1,ease((t-E.shout-(i%9)*0.02)/0.2))});
      const k=ease((t-DK)/1.4);setCam(C,lerp3([0,2.2,fz+16],[0,2.6,fz+15.2],k),[0,2.0,fz+10])}
    else{const k=ease((t-endOf(si,'g2',0.3))/5);G.visible=false;
      army.forEach((p,i)=>{armUp(p,1,0);walkPose(p,t*7+i,0.45);p.position.z-=0});
      foes.forEach((p,i)=>walkPose(p,t*7+i,0.45));
      setCam(C,lerp3([0,10,fz+20],[0,12,fz+17],k),[0,0.5,fz-1])}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 1. 진짜 출전 → 사과 문자 → 정지 → 하트 → 다시 돌격 (×7) =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(2202);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xd9e6f2,30,100);addLights(scene,{hemi:1.45});
  setSky('#8fc3ee','#e6f1fb');field(scene,r,{mz:-60});
  const tanks=[];for(let i=0;i<4;i++){const tk=tank(0x7f9b5a);tk.rotation.y=Math.PI;tk.position.set(i%2?2.8:-0.2,0,i*7);scene.add(tk);
    const hb=heartBalloon();hb.position.set(0,1.75,-2.7);tk.add(hb);setHB(hb,0);
    const hb2=heartBalloon();hb2.position.set(0.6,2.2,0.3);tk.add(hb2);setHB(hb2,0);tanks.push({tk,hb:[hb,hb2],z0:i*7})}
  const G=aG(r);G.position.set(0,1.98,-0.2);tanks[0].tk.add(G);G.rotation.y=0;
  const sol=[];for(let i=0;i<14;i++){const p=aS(r);p.rotation.y=Math.PI;scene.add(p);sol.push({p,x:-3.5+(i%7)*1.3+ (i>6?5.5:0)*0,z0:4+Math.floor(i/7)*2.2+ (i%2)*0.3,xo:(i%7)*1.25-4.6})}
  const C=cam(50);
  const P=kphone('적장 ♥','',{top:170});const m1=kmsg(P,'적장','헐 미안ㅠㅠㅠ 운전 중이었어ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ',{av:'#9a8fd0',ini:'적',tm:'방금'});vis(P.el,false);
  const BN=div('banner',`<b></b><div><small>인스타그램 · 방금</small>적장님이 <b style="display:inline;width:auto;height:auto;background:none;color:#222">'옆 나라 장군'</b>님의 스토리를 좋아합니다 ♥</div>`);vis(BN,false);
  const BD=div('board','');vis(BD,false);
  const ch=chip('',1140);vis(ch,false);
  // 위치 적분 (정지/출발)
  const speed=t=>{if(t<E.stop)return 5;if(t<E.go2)return 5*clamp01(1-(t-E.stop)/0.35);
    if(t<E.flip)return 6*clamp01((t-E.go2)/0.4);const k=Math.floor((t-E.flip)/0.42);return k%2?0.4:6.5};
  const DT=1/30;let lastT=-1,dist=0;
  const distAt=t=>{if(t<lastT){dist=0;lastT=0}for(let x=Math.max(lastT,0);x<t;x+=DT)dist+=speed(x)*DT;lastT=t;return dist};
  return t=>{
    const d=distAt(t);
    const hearts=(t>=E.hearts&&t<E.burst)||(t>=E.flip&&Math.floor((t-E.flip)/0.42)%2===1);
    const hk=t>=E.flip?(hearts?1:0):(t<E.burst?pop((t-E.hearts)/0.3):clamp01(1-(t-E.burst)/0.12));
    tanks.forEach((q,i)=>{q.tk.position.z=q.z0-d;q.tk.position.y=Math.abs(Math.sin(t*14+i))*0.03*(speed(t)>1?1:0);q.hb.forEach((hb,j)=>{setHB(hb,hk);hb.rotation.z=Math.sin(t*2+i+j)*0.15})});
    sol.forEach((q,i)=>{q.p.position.set(q.xo+(i>6?0:0),0,q.z0+4-d);const mv=speed(t)>1;if(mv)runPose(q.p,t*9+i);else{standPose(q.p);q.p.userData.hip.rotation.x=0}setFace(q.p,hearts||t<E.msg);});
    // 장군
    const happy=t>=at(si,'g3')&&t<at(si,'g4',0.3)||hearts;setFace(G,happy);standPose(G);
    if(t>=at(si,'g5')&&t<at(si,'n3'))armUp(G,1,ease((t-at(si,'g5'))/0.2));
    if(t>=E.msg&&t<at(si,'g3')){phoneUp(G,1,1)}else if(G.userData.phone)G.userData.phone.visible=false;
    if(t>=E.like&&t<at(si,'g4',0.5)){phoneUp(G,1,1)}
    // 폰·배너·전광판
    const pOn=t>=E.msg&&t<at(si,'g3',0.9);vis(P.el,pOn);showRow(m1,t,E.msg+0.15);if(pOn)P.el.style.transform=`scale(${0.85+0.15*pop((t-E.msg)/0.3)})`;
    const bOn=t>=E.like&&t<E.burst+0.3;vis(BN,bOn);if(bOn)BN.style.transform=`translateY(${(1-ease((t-E.like)/0.25))*-200}px)`;
    vis(BD,t>=E.flip);if(t>=E.flip){const k=Math.floor((t-E.flip)/0.42);const war=k%2===0;BD.textContent=war?'전쟁':'평화';BD.style.color=war?'#ff4a4a':'#ff8fc8';BD.style.borderColor=war?'#ff4a4a':'#ff8fc8'}
    vis(ch,t>=E.chip);if(t>=E.chip){const k=Math.min(7,Math.floor((t-E.flip)/0.42/2)+1+3);ch.textContent=`오늘 선전포고 ${k}회 · 화해 ${k}회`;popX(ch,t,E.chip)}
    // 카메라: 선두 탱크 옆 → 장군 → 와이드
    const lead=tanks[0].tk.position;
    if(t<at(si,'g3',0.9))setCam(C,[lead.x+6.5,3.4,lead.z-4.5],[lead.x,2.2,lead.z-1.5],52);
    else if(t<E.flip)setCam(C,[lead.x+2.0,3.55,lead.z-4.6],[lead.x,3.3,lead.z],48);
    else{const k=ease((t-E.flip)/3);setCam(C,[lead.x+9-k*2,7,lead.z-10],[lead.x+1,1.5,lead.z+3],52)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 2. 적장 스토리로 위치 들킴 → 바다 → 전군이 바다에 잡힘 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(2303);
  // --- 작전 텐트 ---
  const A=new THREE.Scene();addLights(A,{hemi:1.3,sun:0xfff0d8});
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),lamb(0xb8a27a));fl.rotation.x=-Math.PI/2;A.add(fl);
  const wl=new THREE.Mesh(new THREE.PlaneGeometry(30,12),lamb(0x8a9a64));wl.position.set(0,6,-4);A.add(wl);
  table(A,0,0,3.2,2.2,0x8a6a4a);
  const mapC=document.createElement('canvas');mapC.width=1024;mapC.height=700;const mapT=new THREE.CanvasTexture(mapC);mapT.colorSpace=THREE.SRGBColorSpace;mapT.anisotropy=8;
  const mx=mapC.getContext('2d');
  function drawMap(q){mx.fillStyle='#cfe6a8';mx.fillRect(0,0,1024,700);mx.fillStyle='#7cc4e8';mx.beginPath();mx.moveTo(700,0);mx.bezierCurveTo(640,200,760,420,660,700);mx.lineTo(1024,700);mx.lineTo(1024,0);mx.fill();
    mx.fillStyle='#f3dca6';mx.beginPath();mx.moveTo(700,0);mx.bezierCurveTo(640,200,760,420,660,700);mx.lineTo(620,700);mx.bezierCurveTo(720,420,600,200,660,0);mx.fill();
    mx.strokeStyle='#8a6a4a';mx.setLineDash([18,14]);mx.lineWidth=8;mx.beginPath();mx.moveTo(60,350);mx.lineTo(560,350);mx.stroke();mx.setLineDash([]);
    mx.font=`900 44px ${FONT}`;mx.fillStyle='#4a6a2a';mx.fillText('아군 진지',70,300);mx.fillStyle='#2a5a7a';mx.fillText('노을해변',770,360);
    if(q>0){mx.globalAlpha=q;mx.fillStyle='#e23b3b';mx.font=`900 300px ${FONT}`;mx.textAlign='center';mx.fillText('?',420,470);mx.textAlign='left';mx.globalAlpha=1}
    mapT.needsUpdate=true}
  drawMap(1);let mapQ=1;
  const mp=new THREE.Mesh(new THREE.PlaneGeometry(2.9,2.0),new THREE.MeshBasicMaterial({map:mapT}));mp.rotation.x=-Math.PI/2;mp.position.set(0,0.91,0);A.add(mp);
  const pin=new THREE.Group();const pc=new THREE.Mesh(new THREE.ConeGeometry(0.06,0.3,10),lamb(0xe23b3b));pc.rotation.x=Math.PI;pc.position.y=0.15;pin.add(pc);const ps=new THREE.Mesh(new THREE.SphereGeometry(0.1,12,10),smooth(0xe23b3b));ps.position.y=0.33;pin.add(ps);pin.position.set(0.95,0.92,-0.05);A.add(pin);
  const GA=aG(r);GA.position.set(0,0,-1.55);GA.rotation.y=0;A.add(GA);
  const sA=[aS(r),aS(r)];sA[0].position.set(-1.9,0,0.2);sA[0].rotation.y=Math.PI/2;sA[1].position.set(1.9,0,0.4);sA[1].rotation.y=-Math.PI/2;sA.forEach(p=>{setFace(p,false);A.add(p)});
  // --- 해변 ---
  const B=new THREE.Scene();B.fog=new THREE.Fog(0xffc9a8,30,120);addLights(B,{hemi:1.35,sun:0xffd2a8,sky:0xffe2c8,ground:0xa88a70});
  const BS=beachSet(B);sunSprite(B,6,3,-90,26);
  const FG=fG(r);FG.position.set(0,0,-0.6);FG.rotation.y=Math.PI;B.add(FG);sitPose(FG);
  const AG=aG(r);AG.position.set(-1.2,0,7.5);AG.rotation.y=Math.PI;B.add(AG);
  const sq=[];for(let i=0;i<18;i++){const p=aS(r);p.rotation.y=Math.PI;B.add(p);const col=i%6,row=Math.floor(i/6);
    sq.push({p,x0:-6+col*2.2+(row%2)*0.6,z0:9+row*1.6,ph:r()})}
  const lead=sq[5];
  const helm=lead.p.userData.head.children.find(c=>c.geometry&&c.geometry.type==='SphereGeometry'&&c.geometry.parameters.radius>0.28);
  const flyH=new THREE.Mesh(new THREE.SphereGeometry(0.29,24,12,0,Math.PI*2,0,Math.PI*0.5),smooth(ALLY.helm));flyH.visible=false;B.add(flyH);
  const bW=bubS(lead.p,'…와.',{bg:AB2.bg,fg:AB2.fg,size:0.0026,y:2.3});
  const bW2=bubS(lead.p,'바다다!!',{bg:'#fff6a8',fg:'#5a3a00',size:0.0032,y:2.3});
  const bShh=bubS(AG,'쉿…',{bg:AB2.bg,fg:AB2.fg,size:0.0028,y:2.5});
  const spl=[];for(let i=0;i<40;i++){const s=textSprite('✦',80,'#ffffff',0.004);B.add(s);s.visible=false;spl.push({s,ph:r(),i})}
  const C=cam(50);
  const ch=chip('적장 위치: 파악 불가');
  const ST=div('story',`<div class="sc" style="background:linear-gradient(180deg,#7d6bd1,#ff9e7a 48%,#ffd9a0 60%,#5fb6d9 61%,#3f8fbf)"><div class="bar"><i></i></div><div class="who"><b style="background:#9a8fd0"></b>적장 · 방금</div><div class="txt" style="top:240px">바다 왔다~<br>노을 미쳤음</div><div class="loc">📍 노을해변</div></div>`);
  ST.querySelector('.loc').textContent='위치: 노을해변';vis(ST,false);
  const ch2=chip('포위 인원: 3,000명',1140);vis(ch2,false);
  return t=>{
    if(t<E.beach){
      const q=t>=E.pin?clamp01(1-(t-E.pin)/0.3):1;if(Math.abs(q-mapQ)>0.01){drawMap(q);mapQ=q}
      const pk=t>=E.pin?ease((t-E.pin)/0.25):0;pin.visible=t>=E.pin;pin.position.y=0.92+(1-pk)*1.2;
      setFace(GA,t>=E.story+0.4);standPose(GA);
      if(t>=E.story&&t<at(si,'g6'))phoneUp(GA,1,1);else if(GA.userData.phone)GA.userData.phone.visible=false;
      if(t>=E.pin-0.2&&t<E.pin+0.5)point(GA,1,1.2);
      if(t>=at(si,'g6',1.3))armUp(GA,1,ease((t-at(si,'g6',1.3))/0.2));
      sA.forEach(p=>{setFace(p,t>=E.pin)});
      const sOn=t>=E.story&&t<at(si,'g6',0.35);vis(ST,sOn);if(sOn)ST.style.transform=`translateX(-50%) scale(${0.6+0.4*pop((t-E.story)/0.35)})`;
      vis(ch,true);popX(ch,t,0.15);ch.textContent=t>=E.pin?'적장 위치: 노을해변 ✔':'적장 위치: 파악 불가';
      vis(ch2,false);
      setCam(C,[0,3.9,3.4],[0,1.15,-0.6],48);
      caption(si,t);renderer.render(A,C);return}
    vis(ch,false);vis(ST,false);
    const tb=t-E.beach;waveSea(BS.sea,t);
    setSky('#7d6bd1','#ffb38a');bgEl.style.background='linear-gradient(#7d6bd1,#ff9e7a 45%,#ffd9a0)';
    const sneak=ease(tb/2.4);
    // 포위 접근 (살금살금)
    sq.forEach((q,i)=>{const jumpT=E.jump+0.15+(q===lead?0:0.12+(i%9)*0.07);
      if(t<jumpT){const z=q.z0-sneak*5.5;q.p.position.set(q.x0*0.8,0,z);walkPose(q.p,t*4+q.ph*6,0.3*(1-clamp01((tb-2.4)/0.3)));crouch(q.p,1);q.p.rotation.y=Math.PI;setFace(q.p,true)}
      else{const k=t-jumpT;const z=q.z0-5.5-k*4.2;const x=q.x0*0.8;q.p.rotation.y=Math.PI;crouch(q.p,0);runPose(q.p,t*10+i);armUp(q.p,1,1);armUp(q.p,0,1);
        const wet=clamp01((-(z+1.9))/1.2);q.p.position.set(x,-wet*0.75,Math.max(z,-7-(i%4)));setFace(q.p,true)}});
    // 리드 병사: 멈춰서 바다 봄
    if(t>=E.look&&t<E.jump+0.15){standPose(lead.p);lead.p.userData.hip.rotation.x=0;lead.p.userData.head.rotation.x=-0.1}
    show(bW,t,E.look+0.05,at(si,'s1',0.95));show(bW2,t,at(si,'s1',1.0),E.jump+1.2);
    if(helm){const hk=t>=E.jump;helm.visible=!hk;flyH.visible=hk&&t<E.jump+1.6;if(hk){const k=t-E.jump;const hp=headPos(lead.p,0.3);flyH.position.set(lead.p.position.x+1.2*k,2.2+3.5*k-4.9*k*k,lead.p.position.z+0.2-0.5*k);flyH.rotation.set(k*8,k*5,0)}}
    // 장군 (혼자 남음)
    AG.position.set(-1.2,0,7.5-sneak*3.2);walkPose(AG,t*4,0.3*(1-clamp01((tb-2.4)/0.3)));crouch(AG,t<E.jump?1:0);
    if(t<E.look){const a=AG.userData.arms[1];a.rotation.x=-2.3;a.rotation.z=-0.3}
    show(bShh,t,E.beach+0.6,E.look);setFace(AG,t<E.jump);
    if(t>E.jump+0.6){AG.userData.head.rotation.y=Math.sin((t-E.jump)*2.2)*0.6}
    // 물보라
    spl.forEach(q=>{const st=E.jump+0.45+q.i*0.06;const lt=(t-st)%0.6;q.s.visible=t>st&&t<T_END(si);if(q.s.visible){q.s.position.set(-6+q.ph*12,-0.1+lt*1.8,-2.2-(q.i%5)*0.8);const k=Math.sin(lt/0.6*Math.PI);q.s.scale.set(q.s.userData.base[0]*k,q.s.userData.base[1]*k,1)}});
    // 적장: 노을 보며 앉아 있음
    FG.userData.head.rotation.z=Math.sin(t*0.8)*0.08;
    vis(ch2,t>=E.chip);if(t>=E.chip){const k=ease((t-E.chip)/0.8);ch2.textContent=`포위 인원: ${k<1?'3,000명':'3,000명 → 1명'}`;popX(ch2,t,E.chip)}
    // 카메라
    if(t<E.look){const k=ease(tb/2.6);setCam(C,lerp3([2.5,2.4,12.5],[1.5,3.2,10.5],k),[0,1.2,0],50)}
    else if(t<E.jump+0.4){const lp=lead.p.position;setCam(C,[lp.x+2.4,2.9,lp.z+4.2],[lp.x-0.4,1.9,lp.z-1.5],48)}
    else{const k=ease((t-E.jump-0.4)/2.5);setCam(C,lerp3([1,4.5,11],[0,6.5,13],k),[0,0.6,-1.5],52)}
    caption(si,t);renderer.render(B,C);
  };
};
const T_END=si=>VOICE[si]+0.7;

// ===== 3. 적장 체포 인증샷 → 적군이 구하러 오지 않고 놀러 옴 =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(2404);
  const B=new THREE.Scene();B.fog=new THREE.Fog(0xffc9a8,30,120);addLights(B,{hemi:1.35,sun:0xffd2a8,sky:0xffe2c8,ground:0xa88a70});
  const BS=beachSet(B);sunSprite(B,-8,2.4,-90,26);
  const FG=fG(r);FG.position.set(0.55,0,0);B.add(FG);
  const towel=new THREE.Group();{const a=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.1,0.38),lamb(0xffb3d1));a.position.y=0.66;towel.add(a);for(const x of[-0.14,0.14]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.42,0.04),lamb(0xffb3d1));b.position.set(x,0.44,0.18);towel.add(b)}}FG.userData.hip.add(towel);
  const AG=aG(r);B.add(AG);
  const bAr=bubS(AG,'체포!',{bg:AB2.bg,fg:AB2.fg,size:0.0026,y:2.6});
  // 바닷물에 노는 아군 (멀리)
  const sw=[];for(let i=0;i<10;i++){const p=aS(r);p.position.set(-7+i*1.6,-0.7,-4-(i%3)*1.2);p.rotation.y=(r()-0.5)*2;B.add(p);armUp(p,i%2,1);sw.push({p,ph:r()})}
  // 적국 본부
  const H=new THREE.Scene();addLights(H,{hemi:1.4});setSky('#a9c9ef','#efe6fb');
  ground(H,0xb8c98a,200);
  for(const x of[-5,5]){tent(H,x,-5,0x9a8fd0,1.3)}flag(H,0,-7,0x9a8fd0,5);
  const hq=[];const TCOL=[0xff8fb3,0xffd84d,0x8fd8ff,0xb6ff8f,0xffb36b,0xc9a8ff];
  for(let i=0;i<9;i++){const p=fS(r);p.position.set(-3.2+(i%5)*1.6,0,-0.2+Math.floor(i/5)*-1.7);B&&H.add(p);const tb=tube(TCOL[i%6]);tb.position.y=0.18;p.userData.hip.add(tb);tb.visible=false;hq.push({p,tb,ph:r()})}
  const bH=bubF(hq[2].p,'!!',{bg:FB2.bg,fg:FB2.fg,size:0.003,y:2.4});
  // 언덕 너머 몰려오는 적군 (해변 반대편)
  const R=new THREE.Scene();R.fog=new THREE.Fog(0xffc9a8,30,90);addLights(R,{hemi:1.35,sun:0xffd2a8,sky:0xffe2c8,ground:0xa88a70});
  const sand2=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0xf3dca6));sand2.rotation.x=-Math.PI/2;R.add(sand2);
  const dune=new THREE.Mesh(new THREE.SphereGeometry(30,24,12,0,Math.PI*2,0,Math.PI*0.5),lamb(0xe9cf94));dune.scale.y=0.12;dune.position.set(0,0,36);R.add(dune);
  for(let i=0;i<8;i++){const tr=tree(R,-24+i*7+r()*2,48+r()*4,1.4,0x7aa86a)}
  const run=[];for(let i=0;i<60;i++){const p=fS(r);const tb=tube(TCOL[i%6]);tb.position.y=0.18;p.userData.hip.add(tb);p.rotation.y=Math.PI;R.add(p);
    run.push({p,x:(r()-0.5)*22,d:i*0.03+r()*0.25,sp:6.5+r()*1.8,ph:r()})}
  const AG2=aG(r);AG2.position.set(-0.9,0,-2);AG2.rotation.y=Math.PI;R.add(AG2);const FG2=fG(r);FG2.position.set(0.5,0,-2.2);FG2.rotation.y=Math.PI;R.add(FG2);
  const tw2=towel.clone();FG2.userData.hip.add(tw2);
  const bQ=bubS(AG2,'…?',{bg:AB2.bg,fg:AB2.fg,size:0.003,y:2.6});
  const C=cam(50);
  const fw=div('flashw');fw.style.opacity=0;
  const ST=div('story',`<div class="sc" style="background:linear-gradient(180deg,#ff9e7a,#ffd9a0 58%,#5fb6d9 59%,#3f8fbf)"><div class="bar"><i></i></div><div class="who"><b style="background:#7f9b5a"></b>아군 장군 · 방금</div><div class="txt" style="top:220px">적장 잡음ㅋㅋㅋ</div><div class="heads" style="top:470px"><i style="background:#7f9b5a"></i><i style="background:#9a8fd0"></i></div><div class="loc" style="top:700px">위치: 노을해변</div></div>`);vis(ST,false);
  const sb=div('statbox','<div><small>구출 작전 참가</small><b style="color:#888">0명</b></div><div><small>놀러 온 사람</small><b>3,000명</b></div>');vis(sb,false);
  return t=>{
    vis(fw,t>=E.snap&&t<E.snap+0.4);fw.style.opacity=t>=E.snap?clamp01(1-(t-E.snap)/0.35):0;
    const sOn=t>=E.upload&&t<E.hq;vis(ST,sOn);if(sOn)ST.style.transform=`translateX(-50%) scale(${0.6+0.4*pop((t-E.upload)/0.35)})`;
    if(t<E.hq){
      waveSea(BS.sea,t);bgEl.style.background='linear-gradient(#7d6bd1,#ff9e7a 45%,#ffd9a0)';
      const a0=at(si,'g7'),ph=at(si,'g7',1.05);
      // 다가가서 체포 → 사진
      const k=ease((t-0.1)/(a0-0.1+0.3));
      if(t<ph){AG.position.set(-0.6,0,3.2-k*2.4);AG.rotation.y=Math.PI;walkPose(AG,t*6,0.4*(1-k));setFace(AG,false);
        if(t>=a0){point(AG,1,1.5)}
        FG.rotation.y=0;setFace(FG,true);if(t>=a0+0.4){const u=FG.userData;u.arms.forEach((a,j)=>{a.rotation.x=-1.4;a.rotation.z=(j?-0.15:0.15)})}else standPose(FG)}
      else{const kk=ease((t-ph)/0.4);AG.position.set(-0.6+kk*0.05,0,0.8);AG.rotation.y=Math.PI*(1-kk);standPose(AG);setFace(AG,true);
        FG.rotation.y=0;standPose(FG);setFace(FG,true);
        if(kk>0.5){phoneUp(AG,1,1);vSign(FG,1,1)}
        if(t>=E.snap-0.1){vSign(AG,0,1)}}
      show(bAr,t,a0,ph);
      sw.forEach((q,i)=>{q.p.position.y=-0.7+Math.sin(t*3+q.ph*6)*0.06;armUp(q.p,i%2,0.8+Math.sin(t*4+i)*0.2)});
      if(t<ph)setCam(C,[2.6,2.4,4.6],[0,1.5,0.6],48);else setCam(C,[0,2.0,4.4],[0,1.75,0.8],46);
      caption(si,t);renderer.render(B,C);return}
    if(t<E.hill){
      setSky('#a9c9ef','#efe6fb');
      const serious=t>=at(si,'f1')&&t<at(si,'f1',1.2);
      hq.forEach((q,i)=>{standPose(q.p);setFace(q.p,!serious&&t>=at(si,'f1',1.2));
        if(t<at(si,'f1',0.1))phoneUp(q.p,1,1);else if(q.p.userData.phone)q.p.userData.phone.visible=false;
        q.p.rotation.y=0;
        const gt=E.grab+i*0.06;q.tb.visible=t>=gt;if(t>=gt){q.tb.scale.setScalar(pop((t-gt)/0.25));bounce(q.p,t,q.ph,0.12,2.4)}
        if(t>=at(si,'f1',2.6))armUp(q.p,i%2,1)});
      show(bH,t,E.notif+0.1,at(si,'f1',1.2));
      const k=ease((t-E.hq)/4);setCam(C,lerp3([0,3.0,7.5],[0,2.6,6.4],k),[0,1.5,-1],50);
      caption(si,t);renderer.render(H,C);return}
    // 언덕 너머 3,000명
    bgEl.style.background='linear-gradient(#7d6bd1,#ff9e7a 45%,#ffd9a0)';
    const th=t-E.hill;
    run.forEach((q,i)=>{const k=Math.max(0,th-q.d);const z=34-k*q.sp;const onDune=z>24?((z-24)/12):0;
      q.p.visible=th>q.d-0.2;q.p.position.set(q.x*(0.6+0.4*clamp01((34-z)/30)),Math.max(0,3.6*Math.sin(Math.min(1,clamp01((40-z)/14))*Math.PI*0.5)*clamp01((z-6)/10)),Math.max(z,1.5+(i%6)*1.3));
      runPose(q.p,t*10+i);armUp(q.p,i%2,1);setFace(q.p,true)});
    AG2.rotation.y=Math.PI*(1-ease((th-0.2)/0.5));FG2.rotation.y=Math.PI-(Math.PI-0.3)*ease((th-0.5)/0.5);setFace(AG2,false);setFace(FG2,true);
    if(th>0.8)wave(FG2,t,1);
    show(bQ,t,E.hill+0.8,1e9);
    vis(sb,t>=E.chip);if(t>=E.chip){popX(sb,t,E.chip)}
    const k=ease(th/3.5);setCam(C,lerp3([0,2.4,-7.5],[0,3.6,-9.5],k),[0,2.2,10],52);
    caption(si,t);renderer.render(R,C);
  };
};

// ===== 4. 밤 모닥불 — 1년 치 서운함 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(2505);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x1e2140,18,70);addLights(scene,{hemi:0.95,sun:0x9aa8e8,dir:0.7,sky:0x9a9ae0,ground:0x4a4050});
  setSky('#141836','#3a3466');stars(scene,160,r,{y0:6,h:30,z:-30,w:90});
  const BS=beachSet(scene,{sand:0x9a8a74,sea:0x2a3d66,foam:0x8aa0c8});
  // 모닥불
  const fire=new THREE.Group();scene.add(fire);
  for(let i=0;i<4;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,0.9,6),lamb(0x6b4a2f));l.rotation.z=Math.PI/2;l.rotation.y=i*Math.PI/4;l.position.y=0.08;fire.add(l)}
  const flames=[];for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(0.16+(i%2)*0.06,0.6,7),basic(i%2?0xffb347:0xffe066));f.position.set((r()-0.5)*0.3,0.35,(r()-0.5)*0.3);fire.add(f);flames.push({f,ph:r()*6})}
  const fg=glowSprite('rgba(255,170,80,1)',5);fg.position.y=0.6;fire.add(fg);
  const pl=new THREE.PointLight(0xffa860,9,16,1.3);pl.position.set(0,1.0,0);scene.add(pl);
  // 통나무 의자 + 두 장군
  for(const x of[-1.0,1.0]){const lg=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,1.2,8),lamb(0x7a5a3c));lg.rotation.x=Math.PI/2;lg.position.set(x,0.2,0);scene.add(lg)}
  const AG=aG(r);AG.position.set(-1.0,-0.14,0);AG.rotation.y=Math.PI/2;scene.add(AG);tearsFor(AG);
  const FG=fG(r);FG.position.set(1.0,-0.14,0);FG.rotation.y=-Math.PI/2;scene.add(FG);tearsFor(FG);
  // 둘러앉은 병사들
  const ring=[];const LINES=['나 생일 축하 늦게 했잖아','단톡 읽씹했잖아','나만 사진 이상하게 나왔잖아','내 스토리만 안 봤잖아','맨날 나만 먼저 연락하잖아','이모티콘 하나로 끝냈잖아'];
  for(let i=0;i<16;i++){const a=Math.PI*0.15+i/16*Math.PI*1.7+Math.PI*0.5;const p=i%2?aS(r):fS(r);const R=3.4+(i%3)*0.5;
    p.position.set(Math.cos(a)*R,-0.24,Math.sin(a)*R-0.6);p.lookAt(0,-0.24,0);scene.add(p);sitPose(p);tearsFor(p);
    let b=null;if(i<12&&i%2===0){const txt=LINES[(i/2)%6];b=(i%4?bubS:bubF)(p,txt,{size:0.0027,y:2.0,bg:i%4?AB2.bg:FB2.bg,fg:i%4?AB2.fg:FB2.fg})}
    const bl=(i%4?bubS:bubF)(p,'ㅋㅋㅋㅋ',{size:0.0024,y:2.0,bg:'#fff6a8',fg:'#5a3a00'});
    ring.push({p,b,bl,ph:r()})}
  const C=cam(50);
  const ch=chip('',1140);vis(ch,false);
  return t=>{
    waveSea(BS.sea,t*0.6);
    flames.forEach(q=>{q.f.scale.set(1,0.8+0.35*Math.abs(Math.sin(t*9+q.ph)),1);q.f.rotation.y=t*2+q.ph});pl.intensity=5.5+Math.sin(t*13)*0.8;fg.material.opacity=0.8+Math.sin(t*11)*0.15;
    const hugT=E.hug,laugh=E.laugh;
    // 두 장군
    if(t<hugT){sitPose(AG);sitPose(FG);AG.position.x=-1.0;FG.position.x=1.0;AG.position.y=FG.position.y=-0.14;
      AG.userData.head.rotation.x=t<at(si,'e1')?0.25:0;setFace(AG,false);setFace(FG,false);
      updTears(AG,t,t>=at(si,'g9'));updTears(FG,t,t>=at(si,'e1',0.8))}
    else{const k=ease((t-hugT)/0.6);standPose(AG);standPose(FG);AG.position.set(-1.0+k*0.62,0,0.15*k);FG.position.set(1.0-k*0.62,0,0.15*k);
      for(const [P,s] of[[AG,1],[FG,-1]]){const u=P.userData;u.arms.forEach(a=>{a.rotation.x=-1.5*k;a.rotation.z=0});u.head.rotation.x=0}
      const happy=t>=laugh;setFace(AG,happy);setFace(FG,happy);updTears(AG,t,!happy);updTears(FG,t,!happy);
      if(happy){bounce(AG,t,0,0.06,2.6);bounce(FG,t,0.3,0.06,2.6)}}
    // 링: 서운함 고백 → 웃음
    const conf=at(si,'n6',-0.3);
    ring.forEach((q,i)=>{const cry=t>=conf&&t<laugh;updTears(q.p,t+q.ph,cry);setFace(q.p,t>=laugh||t<at(si,'g8'));
      if(q.b)show(q.b,t,conf+i*0.12,laugh);show(q.bl,t,laugh+(i%5)*0.08,1e9);
      if(t>=laugh){q.p.userData.hip.position.y=0.56+Math.abs(Math.sin((t+q.ph)*Math.PI*2.5))*0.06}});
    // 칩
    vis(ch,t>=E.chip);if(t>=E.chip){const n=Math.min(1204,Math.round(1204*ease((t-E.chip)/2.2)));ch.textContent=t>=laugh+0.3?'서운함 1,204건 · 해소까지 3분':`1년 치 서운함 공개: ${fmt(n)}건`;popX(ch,t,E.chip)}
    // 카메라
    if(t<hugT)setCam(C,[0,2.0,5.6],[0,1.25,0],50);
    else if(t<conf){setCam(C,[0,2.1,5.2],[0,1.5,0],48)}
    else{const k=ease((t-conf)/3);setCam(C,lerp3([0,2.4,6.5],[0,5.2,9.5],k),[0,1.0,-0.4],50)}
    caption(si,t);renderer.render(scene,C);
  };
};

// ===== 5. 평화 협정 → 단톡방 ㅋㅋㅋ → 바다에서 노는 양군 =====
S[5]=()=>{
  const si=5,E=EV(si),r=rng(2606);
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xe6f4ff,30,120);addLights(scene,{hemi:1.5});
  const BS=beachSet(scene);
  const banT=canvasTex(1024,150,(x,w,h)=>{x.fillStyle='#ffd1e6';rr(x,0,0,w,h,30);x.fill();x.fillStyle='#c2367a';x.font=`900 88px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('평화 협정 체결 ♥',w/2,h/2+6)});
  for(const x of[-3.3,3.3]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,3.4,8),lamb(0xffffff));p.position.set(x,1.7,0.5);scene.add(p)}
  const ban=new THREE.Mesh(new THREE.PlaneGeometry(6.4,0.94),new THREE.MeshBasicMaterial({map:banT,transparent:true,side:THREE.DoubleSide}));ban.position.set(0,2.95,0.5);scene.add(ban);
  const ppl=[];for(let i=0;i<34;i++){const p=i%2?aS(r):fS(r);const inSea=i<22;const x=(r()-0.5)*18,z=inSea?-2.6-r()*5:-1+r()*4;p.position.set(x,inSea?-0.7:0,z);p.rotation.y=r()*Math.PI*2;scene.add(p);
    if(!inSea&&i%3===0){const tb=tube(TCOLS[i%6]);tb.position.y=0.18;p.userData.hip.add(tb)}ppl.push({p,inSea,ph:r()})}
  const spl=[];for(let i=0;i<24;i++){const s=textSprite('✦',80,'#ffffff',0.004);scene.add(s);s.visible=false;spl.push({s,ph:r()})}
  const C=cam(50);
  const D=div('doc2',`<h1>평화 협정</h1><div class="ln"></div><p class="p1"></p><p class="p2"></p><div class="sg"><div class="a">아군 장군<span></span></div><div class="f">적장<span></span></div></div>`);
  const p1=D.querySelector('.p1'),p2=D.querySelector('.p2'),sgA=D.querySelector('.sg .a span'),sgF=D.querySelector('.sg .f span');
  const L1='제1조. ㅋ는 다섯 개 이상 친다.',L2='제2조. 스토리는 서로 무조건 하트.';
  const stp=div('stampP','체결');vis(stp,false);
  const P=kphone('양국 우정 단톡방','6,000',{top:170});
  const AV=['#7f9b5a','#9a8fd0','#ff8fc8','#ffb36b','#8fd8ff','#c9a8ff','#b6d97a','#ffd84d'];
  const rows=[];const KS=['ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋ (다섯 개 이상 ✔)','ㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋ','ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ'];
  KS.forEach((k,i)=>rows.push(kmsg(P,i%2?'적군 병사':'아군 병사',k,{av:AV[i%8],ini:i%2?'적':'아',me:i===3,tm:'방금',un:i===3?'':''})));
  vis(P.el,false);const bd=div('badge','999+');vis(bd,false);
  const sb=div('statbox','<div><small>전쟁</small><b style="color:#555">2년째</b></div><div><small>사상자</small><b>0명</b></div>');sb.style.top='250px';vis(sb,false);
  const e1=div('end1 out','다음 전쟁편은?'),e2=div('end2 out','팔로우하고 기다려 주세요');vis(e1,false);vis(e2,false);const dim=div('dim');vis(dim,false);ui.appendChild(e1);ui.appendChild(e2);
  return t=>{
    bgEl.style.background='linear-gradient(#8fd0ff,#e8f6ff 60%,#fff6e0)';waveSea(BS.sea,t);
    // 협정서
    const docOn=t<E.chat;vis(D,docOn);
    if(docOn){const n1=Math.round(L1.length*clamp01((t-0.5)/1.1)),n2=Math.round(L2.length*clamp01((t-1.7)/0.9));
      p1.innerHTML=n1>=L1.length?'제1조. <b>ㅋ는 다섯 개 이상</b> 친다.':L1.slice(0,n1);p2.textContent=L2.slice(0,n2);
      sgA.textContent=t>=E.sign-0.5?'초록♥':'';sgF.textContent=t>=E.sign-0.25?'보라♥':'';
      D.style.transform=`scale(${0.9+0.1*pop(t/0.3)})`}
    vis(stp,t>=E.sign&&docOn);if(t>=E.sign)stp.style.transform=`translateX(-50%) rotate(-12deg) scale(${1.6-0.6*pop((t-E.sign)/0.2)})`;
    // 단톡방
    const chOn=t>=E.chat&&t<E.wide+0.3;vis(P.el,chOn);vis(bd,chOn);
    rows.forEach((row,i)=>showRow(row,t,E.chat+i*0.22));if(chOn)P.el.style.transform=`scale(${0.85+0.15*pop((t-E.chat)/0.3)})`;
    // 바다
    ppl.forEach((q,i)=>{if(q.inSea){q.p.position.y=-0.7+Math.abs(Math.sin(t*3+q.ph*6))*0.12;armUp(q.p,i%2,0.6+0.4*Math.sin(t*5+i));setFace(q.p,true)}else{bounce(q.p,t,q.ph,0.1,2.2);wave(q.p,t,i%2,q.ph);setFace(q.p,true)}});
    spl.forEach((q,i)=>{const lt=(t*1.3+q.ph)%1;q.s.visible=true;q.s.position.set(-8+q.ph*16,-0.2+lt*1.4,-3-(i%4)*1.2);const k=Math.sin(lt*Math.PI);q.s.scale.set(q.s.userData.base[0]*k,q.s.userData.base[1]*k,1)});
    vis(sb,t>=at(si,'n7',0.2)&&t<E.end);if(t>=at(si,'n7',0.2))popX(sb,t,at(si,'n7',0.2));
    const endOn=t>=E.end;vis(dim,endOn);vis(e1,endOn);vis(e2,endOn);if(endOn){dim.style.opacity=clamp01((t-E.end)/0.3)*0.7;popEl(e1,t,E.end+0.1);popEl(e2,t,E.end+0.3)}
    const k=ease((t-E.wide)/6);setCam(C,lerp3([0,2.4,9],[0,6,15],clamp01(k)),[0,1.2,-2],52);
    caption(si,t);renderer.render(scene,C);
  };
};
const TCOLS=[0xff8fb3,0xffd84d,0x8fd8ff,0xb6ff8f,0xffb36b,0xc9a8ff];

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';bgEl.style.background='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
