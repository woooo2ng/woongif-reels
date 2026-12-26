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
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag">WHAT IF · WAR</div><div class="title1 out" style="top:320px;font-size:100px;word-spacing:14px">What if everyone</div><div class="title2 out" style="color:${C_P};top:445px;font-size:170px;word-spacing:14px">was ENFJ</div><div class="title3 out" style="top:650px;font-size:92px;white-space:nowrap;word-spacing:12px">and war broke out?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
function kphone(title,sub,o={}){const el=div('kphone',`<div class="screen"><div class="head">${title}<small>${sub||''}</small></div><div class="msgs"></div><div class="inp"><div class="box"></div><div class="sd">Send</div></div></div>`);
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