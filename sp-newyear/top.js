// ===== 새해 특집: MBTI별 새해 계획, 3일 뒤 (16유형) · 내레이션 없음, 말풍선+효과음 =====
const C_E='#9cc9ff',C_W='#ff8fa8',EB={bg:'#fff',fg:'#333'},WB=EB;
const COL={ISFP:'#6fe0aa',ESTJ:'#66c2a5',INFP:'#c3a6ff',INTJ:'#8fa0ff',ESFP:'#c8ff4d',INTP:'#5fd0dc',ESFJ:'#ff9e8a',INFJ:'#e0a3ff',ESTP:'#ff6b6b',ISFJ:'#a8e6a1',ENTJ:'#b08cff',ISTJ:'#8fbfff',ENFJ:'#ffa0c8',ENTP:'#ffa94d',ENFP:'#ff8fc8',ISTP:'#ffd166'};
const hx=s=>parseInt(s.slice(1),16);
const EV=[];let evS=-1;function ev(name,t){EV.push([evS,name,+t.toFixed(3)])}
window.getEV=()=>EV;
window.DUR=[];
{const st=document.createElement('style');st.textContent=`
.ptag{position:absolute;left:50%;transform:translateX(-50%);top:205px;background:#ffd84d;color:#3a2a00;font-weight:900;font-size:44px;padding:5px 26px;border-radius:16px;white-space:nowrap}
.ty{position:absolute;left:0;right:0;top:262px;text-align:center;font-size:176px;letter-spacing:-4px;line-height:1.25}
.dt{position:absolute;left:50%;top:482px;white-space:nowrap;background:#fff;color:#d8344a;font-weight:900;font-size:52px;padding:8px 34px;border-radius:999px;box-shadow:0 8px 20px rgba(0,0,0,.18)}
.dt.b{background:#ff5a6e;color:#fff}
.say{position:absolute;left:0;top:0;white-space:nowrap;text-align:center;font-weight:900;font-size:62px;line-height:1.28;color:#2b2b3a;background:#fff;border-radius:48px;padding:20px 40px;box-shadow:0 8px 20px rgba(0,0,0,.2);transform-origin:50% 100%}
.say i{position:absolute;bottom:-26px;width:0;height:0;border:20px solid transparent;border-top:28px solid #fff;border-bottom:0;margin-left:-20px}
.chp{position:absolute;left:50%;white-space:nowrap;background:#2b2b3a;color:#fff;font-weight:900;font-size:50px;padding:12px 36px;border-radius:22px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.sheet{position:absolute;left:0;top:0;width:1080px;height:1920px;background:#fffdf8;transform-origin:50% 0;overflow:hidden}
.sheet .r{height:420px;background:#e2455a;color:#fff;font-size:190px;font-weight:900;display:flex;align-items:flex-end;justify-content:center;padding-bottom:30px;box-sizing:border-box}
.sheet .n{font-size:900px;font-weight:900;color:#2b2b3a;text-align:center;line-height:1.25;letter-spacing:-30px}
.sheet .s{font-size:96px;font-weight:900;color:#e2455a;text-align:center;margin-top:-60px}
`;document.head.appendChild(st)}
// ---------- 캐릭터(2등신·매끈한 얼굴) ----------
function mkP(o={}){const sk=o.skin??SKIN_P;const p=makePerson(rng(o.seed||5),{shirt:o.shirt??0xffffff,pants:o.skirt?sk:(o.pants??0x3a4258)});const u=p.userData,h=u.head;
  h.children[0].material=skinMat(sk);u.arms.forEach(a=>a.children[1].material=lamb(sk));h.children[1].visible=false;hideDefaultFace(h);
  u.eyes=[];u.hl=[];u.brow=[];
  for(const sx of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.043,20,16),basic(0x2a1a14));e.scale.set(0.9,1.2,0.5);e.position.set(sx*0.095,0.25,0.232);h.add(e);u.eyes.push(e);
    const hl=new THREE.Mesh(new THREE.SphereGeometry(0.014,12,8),basic(0xffffff));hl.position.set(sx*0.095+0.014,0.27,0.252);h.add(hl);u.hl.push(hl);
    const b=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.017,0.012),basic(o.hair??0x3a2a22));b.position.set(sx*0.095,0.335,0.236);h.add(b);u.brow.push(b);
    const ck=new THREE.Mesh(new THREE.CircleGeometry(0.043,20),new THREE.MeshBasicMaterial({color:0xff9fb8,transparent:true,opacity:0.7}));ck.position.set(sx*0.15,0.175,0.216);ck.rotation.y=sx*0.35;h.add(ck)}
  const T=(r,c)=>new THREE.Mesh(new THREE.TorusGeometry(r,0.011,8,16,Math.PI),basic(c));
  const sm=T(0.042,0xb8405e);sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);
  const fr=T(0.034,0xb8405e);fr.position.set(0,0.135,0.245);h.add(fr);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(0.075,0.014,0.01),basic(0x9a3a4a));fl.position.set(0,0.155,0.247);h.add(fl);
  const oh=new THREE.Mesh(new THREE.SphereGeometry(0.028,12,10),basic(0x8a2a44));oh.scale.set(1,1.2,0.4);oh.position.set(0,0.15,0.242);h.add(oh);
  const big=new THREE.Mesh(new THREE.SphereGeometry(0.055,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2),basic(0x8a2a44));big.scale.set(1.1,1.1,0.4);big.position.set(0,0.185,0.238);h.add(big);
  u.m={smile:sm,frown:fr,flat:fl,oh,big};
  const hm=smooth(o.hair??0x3a2a22),add=(g,f)=>{const m=new THREE.Mesh(g,hm);f(m);h.add(m);return m};
  add(new THREE.SphereGeometry(0.263,40,20,0,Math.PI*2,0,Math.PI*0.5),m=>{m.position.y=0.26;m.rotation.x=-0.28});
  const st=o.style||'short';
  if(st==='short'){add(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.62),m=>m.position.y=0.25);add(new THREE.SphereGeometry(0.2,32,16),m=>{m.scale.set(1,0.22,0.5);m.position.set(0.03,0.41,0.12);m.rotation.z=-0.2})}
  if(st==='up'){add(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.6),m=>m.position.y=0.25);add(new THREE.SphereGeometry(0.2,32,16),m=>{m.scale.set(0.95,0.3,0.6);m.position.set(0,0.48,0.06);m.rotation.x=-0.5})}
  if(st==='spike'){add(new THREE.SphereGeometry(0.266,40,24,Math.PI,Math.PI,0,Math.PI*0.6),m=>m.position.y=0.25);for(const[x,z,r]of[[-0.13,0.08,0.5],[0,0.1,0],[0.13,0.08,-0.5],[-0.07,-0.05,0.3],[0.07,-0.05,-0.3]])add(new THREE.ConeGeometry(0.08,0.17,16),m=>{m.position.set(x,0.53,z);m.rotation.z=r;m.rotation.x=0.25})}
  if(st==='bob'||st==='long'||st==='pony'||st==='buns'){
    add(new THREE.SphereGeometry(0.2,32,16),m=>{m.scale.set(0.97,0.22,0.43);m.position.set(st==='long'?0.05:0,0.395,0.143);m.rotation.z=st==='long'?0.3:0});
    add(new THREE.SphereGeometry(0.268,40,24,Math.PI*0.8,Math.PI*1.4,0,Math.PI*(st==='bob'||st==='long'?0.78:0.62)),m=>{m.position.y=0.25;m.scale.set(1.05,1,1.02)})}
  if(st==='long'){add(new THREE.SphereGeometry(0.25,32,20),m=>{m.scale.set(1.05,1.45,0.6);m.position.set(0,0.02,-0.1)});for(const s of[-1,1])add(new THREE.CapsuleGeometry(0.055,0.26,8,16),m=>m.position.set(s*0.235,0.06,0.03))}
  if(st==='pony')add(new THREE.CapsuleGeometry(0.085,0.3,8,16),m=>{m.position.set(0.2,0.2,-0.24);m.rotation.z=0.5});
  if(st==='buns')for(const s of[-1,1])add(new THREE.SphereGeometry(0.1,24,16),m=>m.position.set(s*0.2,0.47,-0.02));
  if(o.glasses)for(const s of[-1,1]){const g=new THREE.Mesh(new THREE.TorusGeometry(0.072,0.01,8,24),basic(0x2a2a33));g.position.set(s*0.095,0.25,0.258);h.add(g)}
  if(o.skirt){const k=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,16),lamb(o.skirt));k.position.y=-0.14;u.hip.add(k);u.skirt=k;u.hip.children[0].scale.x=0.92}
  p.scale.setScalar(0.8);h.scale.setScalar(1.4);h.position.y=0.62;addShadow(p);face(p,o.face||'smile');return p}
function face(p,m){const u=p.userData;for(const k in u.m)u.m[k].visible=false;const mm={happy:'big',sad:'frown',angry:'frown',sly:'smile',sleepy:'flat',shock:'oh'}[m]||m;u.m[mm].visible=true;
  const ey=m==='sleepy'?0.35:m==='sly'?0.6:1.2;u.eyes.forEach(e=>e.scale.y=ey);u.hl.forEach(e=>e.visible=m!=='sleepy'&&m!=='sly');
  u.brow.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=m==='angry'?s*0.45:m==='sad'?-s*0.35:0;b.position.y=m==='oh'||m==='shock'?0.36:m==='angry'?0.318:0.338;b.scale.y=m==='angry'?1.5:1;b.position.z=m==='angry'?0.25:0.236})}
const ME={ // 유형별 고정 디자인
 ISFP:{style:'bob',hair:0x1e1a1c,skirt:0xa9c8ea},ESTJ:{style:'up',hair:0x2a2220,pants:0x2c4058},INFP:{style:'long',hair:0x8a5a3c,skirt:0xfff0d8},INTJ:{style:'short',hair:0x1d1d24,glasses:1,pants:0x2b2b38},
 ESFP:{style:'pony',hair:0xb0623a,skirt:0xff8fb8},INTP:{style:'short',hair:0x4a3426,glasses:1,pants:0x55506a},ESFJ:{style:'pony',hair:0x6b4530,pants:0x46506e},INFJ:{style:'long',hair:0x2a2030,skirt:0x6a5a8a},
 ESTP:{style:'spike',hair:0x2a1c18,pants:0x2b2f3a},ISFJ:{style:'bob',hair:0x7a5236,skirt:0xf7e6c8},ENTJ:{style:'up',hair:0x1d1d24,pants:0x2b2438},ISTJ:{style:'short',hair:0x1d1d24,pants:0x2c3448},
 ENFJ:{style:'long',hair:0x6b4530,skirt:0x4a5078},ENTP:{style:'spike',hair:0x8a5a30,pants:0x3d3a36},ENFP:{style:'buns',hair:0x9a5a34,skirt:0xffd84d},ISTP:{style:'short',hair:0x2f2a2a,pants:0x33384a}};
const me=(k,o={})=>mkP({...ME[k],shirt:hx(COL[k]),seed:k.charCodeAt(1)*7,...o});
const friend=(i,o={})=>mkP({seed:40+i,...[{style:'short',hair:0x4a3426,shirt:0x7fa8d8},{style:'bob',hair:0x3a2a22,shirt:0xffc8a8,skirt:0x8a7ab8},{style:'spike',hair:0x2a2220,shirt:0x9ad19a},{style:'long',hair:0x5a3a2a,shirt:0xffe08a,skirt:0x6a8ab8}][i%4],...o});
// ---------- 포즈 ----------
function arm(p,i,x,z=0){const a=p.userData.arms[i];a.rotation.x=x;a.rotation.z=z}
function sit(p,y=0.1){sitPose(p);p.position.y=y}
function put(g,p,x,z,ry=0){p.position.x=x;p.position.z=z;p.rotation.y=ry;g.add(p);return p}
function bob(p,t,a=0.03,f=7){p.userData.hip.position.y=p.userData.hy??(p.userData.hy=p.userData.hip.position.y);p.userData.hip.position.y+=Math.abs(Math.sin(t*f))*a}
// ---------- 말풍선(DOM): 화면 밖으로 안 나가게 가둠 ----------
const _v=new THREE.Vector3();
function say(p,text,t0,o={}){const e=el(`<div class="say">${text}<i></i></div>`);if(o.fs)e.style.fontSize=o.fs+'px';e.style.opacity=0;const tail=e.querySelector('i');ev(o.ev||'pop',t0);
  return(t,cam)=>{const on=t>=t0&&(o.t1==null||t<o.t1);e.style.display=on?'block':'none';if(!on)return;
    p.userData.head.updateWorldMatrix(true,false);_v.set(0,o.up??0.62,0).applyMatrix4(p.userData.head.matrixWorld).project(cam);
    const w=e.offsetWidth,h=e.offsetHeight,ax=(_v.x+1)/2*W+(o.dx||0),ay=(1-_v.y)/2*H+(o.dy||0)-26;
    const x=Math.max(36,Math.min(W-36-w,ax-w/2)),y=Math.max(o.minY??575,ay-h);const tx=Math.max(60,Math.min(w-60,ax-(o.dx||0)-x));tail.style.left=tx+'px';
    const k=pop((t-t0)/0.22);e.style.transformOrigin=`${tx}px 100%`;e.style.transform=`translate(${x}px,${y}px) scale(${k})`;e.style.opacity=clamp01((t-t0)/0.06)}}
function chp(text,top,t0){const e=el(`<div class="chp" style="top:${top}px">${text}</div>`);ev('ping',t0);return t=>{e.style.transform=`translateX(-50%) scale(${pop((t-t0)/0.25)})`;e.style.opacity=clamp01((t-t0)/0.06)}}
function sheet(n,sub=''){return el(`<div class="sheet"><div class="r">1월</div><div class="n">${n}</div><div class="s">${sub}</div></div>`)}
// 한 유형 = 1월 1일(A) → 달력 한 장 뜯김 → 3일 뒤(B)
function type(k,flip,dur,build){const i=S.length;DUR[i]=dur;S[i]=()=>{
  const scene=new THREE.Scene();const A=new THREE.Group(),B=new THREE.Group();scene.add(A,B);
  const cam=new THREE.PerspectiveCamera(36,W/H,0.1,200);const cA={p:[0,1.75,6.4],l:[0,1.62,0]},cB={...cA};
  const u=build({scene,A,B,cA,cB,F:flip});
  const tag=el('<div class="ptag">MBTI별 새해 계획</div>'),ty=el(`<div class="ty out" style="color:${COL[k]}">${k}</div>`),d=el('<div class="dt">1월 1일</div>');
  let sh=null;if(flip<dur){sh=sheet('1');ev('rip',flip-0.02)}ev('type',0);
  return t=>{const b=t>=flip;A.visible=!b;B.visible=b;const c=b?cB:cA,tt=b?t-flip:t,z=1-0.035*Math.min(1,tt/2);
    cam.position.set(c.p[0]*z,c.p[1],c.p[2]*z);cam.lookAt(...c.l);cam.updateMatrixWorld();cam.updateProjectionMatrix();
    d.textContent=b?'미리 보는 1월 3일':'1월 1일';d.className=b?'dt b':'dt';d.style.transform=`translateX(-50%) scale(${b?0.7+0.3*pop((t-flip-0.12)/0.25):pop((t+0.06)/0.2)})`;
    ty.style.transform=`scale(${0.7+0.3*pop((t+0.05)/0.25)})`;
    if(sh){const q=(t-flip)/0.34;sh.style.display=q>=0&&q<1?'block':'none';sh.style.transform=`translateY(${-2100*q*q}px) rotate(${-14*q}deg)`}
    u(t,tt,b,cam);renderer.render(scene,cam)}}}
// ---------- 소품 ----------
const M=(g,c,x=0,y=0,z=0)=>{const m=new THREE.Mesh(g,typeof c==='number'?lamb(c):c);m.position.set(x,y,z);return m};
const Bx=(w,h,d,c,x,y,z)=>M(new THREE.BoxGeometry(w,h,d),c,x,y,z);
function board(g,w,h,x,y,z,draw,fr=0xffffff){const q=new THREE.Group();q.add(Bx(w+0.08,h+0.08,0.04,fr,0,0,0));const t=canvasTex(Math.round(w*360),Math.round(h*360),draw);const pl=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));pl.position.z=0.024;q.add(pl);q.position.set(x,y,z);g.add(q);q.userData.pl=pl;return q}
const txt=(x,s,px,py,f,c='#333',al='center')=>{x.font=`900 ${f}px ${FONT}`;x.fillStyle=c;x.textAlign=al;x.textBaseline='middle';x.fillText(s,px,py)};
function calBoard(g,x,y,z,s=1,circ=0){return board(g,1.1*s,1.15*s,x,y,z,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#e2455a';c.fillRect(0,0,w,h*0.22);txt(c,'1월',w/2,h*0.12,h*0.13,'#fff');for(let d=1;d<=31;d++){const k=d+4,cx=w*(0.1+0.133*(k%7)),cy=h*(0.33+0.125*Math.floor(k/7));txt(c,d,cx,cy,h*0.065,k%7===0||d===1?'#e2455a':'#444');if(d===circ){c.strokeStyle='#ff5a6e';c.lineWidth=7;c.beginPath();c.arc(cx,cy,h*0.062,0,7);c.stroke()}}})}
function laptop(){const g=new THREE.Group();g.add(Bx(0.5,0.03,0.34,0xb8bec8,0,0.015,0));const s=Bx(0.5,0.34,0.03,0x8a92a0,0,0.18,0.17);s.rotation.x=0.2;g.add(s);return g}
function boxP(s,c=0xd9a868){const g=new THREE.Group();g.add(Bx(s,s*0.75,s*0.8,c,0,s*0.375,0),Bx(s*0.18,s*0.76,s*0.81,0xf2dcb0,0,s*0.38,0));return g}
function window2(g,x,y,z,sky){g.add(Bx(1.15,1.25,0.05,0xffffff,x,y,z));const p=new THREE.Mesh(new THREE.PlaneGeometry(1.02,1.12),basic(sky));p.position.set(x,y,z+0.03);g.add(p);g.add(Bx(0.05,1.12,0.03,0xffffff,x,y,z+0.04),Bx(1.02,0.05,0.03,0xffffff,x,y,z+0.04))}
function room(s,wall,floor,o={}){bgEl.style.background=wall;addLights(s,{hemi:o.hemi??2.3,dir:o.dir??1.5,sky:o.sky??0xffffff,ground:0xc8b8a8,dpos:[3,7,8]});niceRoom(s,{wall,floor,pat:o.pat||'dot',wz:-1.7})}
function headset(p,c=0xff8fa8){const h=p.userData.head;const b=new THREE.Mesh(new THREE.TorusGeometry(0.285,0.022,10,30,Math.PI),smooth(c));b.position.y=0.27;h.add(b);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.075,0.07,20),smooth(c));e.rotation.z=Math.PI/2;e.position.set(s*0.275,0.24,0);h.add(e)}}
function notes(g,n,x0,y0,z){const a=[];for(let i=0;i<n;i++){const s=textSprite(i%2?'♪':'♬',80,'#fff',0.0034);g.add(s);a.push(s)}return t=>a.forEach((s,i)=>{const k=(t*0.5+i/n)%1;s.position.set(x0+(i%2?1:-1)*(0.42+k*0.25),y0+k*0.7,z);s.material.opacity=Math.sin(k*Math.PI)})}
function sweat(p,sx=0.3){const d=drop();d.position.set(sx,0.38,0.12);p.userData.head.add(d);return d}
function night(g){const d=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshBasicMaterial({color:0x1a2050,transparent:true,opacity:0.42,depthTest:false}));d.position.set(0,1.5,2.9);d.renderOrder=-1;return d}
