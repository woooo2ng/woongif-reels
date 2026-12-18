// ---------- ESTP 외출 금지령편 공용 ----------
function title(){
  ui.insertAdjacentHTML('beforeend',`<div class="tag">ESTP × LOCKDOWN</div><div class="title1 out">What if everyone</div><div class="title2 out">was ESTP</div><div class="title3 out">and a lockdown hit?</div>`);
  const el=['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s));
  return (t,hide)=>{const o=hide?0:1;el[0].style.transform=`translateX(-50%) scale(${pop(t/0.3)})`;el[0].style.opacity=o;
    el.slice(1).forEach((e,i)=>{const t0=0.1+i*0.25;e.style.transform=`scale(${pop((t-t0)/0.35)})`;e.style.opacity=clamp01((t-t0)/0.1)*o})};
}
const SHIRTS=[0xff8a5c,0x6c8ebf,0xe0c070,0x8cc9a0,0xd98c8c,0xa58cd0,0x7fb7c9,0xe39a6b,0xc7a3c9,0x90b86c];
const HAIRS=[0x2a2220,0x4a3426,0x1d1d24,0x6b4a2f,0x3a2f2a];
const SKINS=[0xf3cfae,0xebb995,0xf0c9a5];
function person(r,o={}){return makeHero({shirt:o.shirt??pick(r,SHIRTS),pants:o.pants??pick(r,[0x33384a,0x3d3a36,0x2c4058,0x55506a]),hair:o.hair??pick(r,HAIRS),skin:o.skin??pick(r,SKINS)})}
const EB={bg:'#ffdcc6',fg:'#8a3a12',fs:70};
function ebub(p,size=0.0026,y=2.12){return bub(p,'ESTP',{bg:EB.bg,fg:EB.fg,fs:70,size,y})}
// 주인공: 흰 반팔 + 주황 츄리닝 바지
function hero(){return makeHero({shirt:0xf6f6f2,pants:0xff7a3d,hair:0x2a2220})}
// 장관: 회색 머리 + 안경 + 남색 정장 + 빨간 넥타이
function glasses(p){const g=new THREE.Group();const m=lamb(0x1d1d24);
  for(const s of[-1,1]){const r_=new THREE.Mesh(new THREE.TorusGeometry(0.055,0.011,6,18),m);r_.position.set(s*0.09,0.25,0.25);g.add(r_)}
  const br=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.012,0.012),m);br.position.set(0,0.26,0.255);g.add(br);p.userData.head.add(g);return g}
function minister(o={}){const p=makeHero({shirt:o.shirt??0x2e3a5c,pants:o.pants??0x2a3048,hair:0xb9bcc4,skin:0xebb995});const u=p.userData;
  if(!o.noTie){const tie=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.4,0.02),lamb(0xd9364a));tie.position.set(0,0.4,0.168);u.hip.add(tie);
    for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.05,0.1),lamb(0xffffff));c.position.set(s*0.08,0.63,0.15);c.rotation.z=s*-0.4;u.hip.add(c)}}
  glasses(p);
  // 콧수염
  const ms=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.035,0.03),smooth(0xb9bcc4));ms.position.set(0,0.165,0.245);u.head.add(ms);
  return p}
// 택배 기사님: 갈색 유니폼 + 모자
function courier(){const p=makeHero({shirt:0x9a6a3e,pants:0x3d3a36,hair:0x1d1d24});const u=p.userData;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.272,40,20,0,Math.PI*2,0,Math.PI*0.42),smooth(0x7a4e28));cap.position.y=0.27;u.head.add(cap);
  const brim=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.025,24,1,false,0,Math.PI),smooth(0x7a4e28));brim.rotation.y=Math.PI/2;brim.position.set(0,0.31,0.2);u.head.add(brim);
  return p}
function boxProp(w=0.5,h=0.36,d=0.4){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lamb(0xc9995e));g.add(b);
  const tp=new THREE.Mesh(new THREE.BoxGeometry(w*1.01,0.02,0.08),lamb(0xe9d6a8));tp.position.y=h/2;g.add(tp);return g}
function holdBox(p,b){const u=p.userData;u.arms.forEach(a=>a.rotation.set(-1.05,0,0));b.position.set(0,0.2,0.42);u.hip.add(b)}
// 스키 장비: 비니 + 고글
function beanie(p,col=0xff7a3d){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(0.285,40,20,0,Math.PI*2,0,Math.PI*0.5),smooth(col));b.position.y=0.27;b.scale.y=1.15;g.add(b);
  const rim=new THREE.Mesh(new THREE.CylinderGeometry(0.29,0.29,0.1,32,1,true),smooth(0xffffff));rim.position.y=0.3;g.add(rim);
  const pom=new THREE.Mesh(new THREE.SphereGeometry(0.08,20,14),smooth(0xffffff));pom.position.y=0.6;g.add(pom);p.userData.head.add(g);return g}
function goggles(p,lens=0xffb03b){const g=new THREE.Group();const strap=new THREE.Mesh(new THREE.TorusGeometry(0.265,0.025,8,32),smooth(0x2b2b3a));strap.rotation.x=Math.PI/2;g.add(strap);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.13,0.05),smooth(0x2b2b3a));fr.position.set(0,0,0.25);g.add(fr);
  const ln_=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.1,0.02),new THREE.MeshLambertMaterial({color:lens,emissive:lens,emissiveIntensity:0.25}));ln_.position.set(0,0,0.28);g.add(ln_);
  g.position.y=0.25;p.userData.head.add(g);return g}
// 아파트 동: 발코니 격자. 로컬 +z가 정면. spot(c,r)은 발코니 위 로컬 좌표
function aptBlock(o={}){const g=new THREE.Group();const cols=o.cols||3,rows=o.rows||6,fh=o.fh||2.6,bw=o.bw||2.6;
  const W_=cols*bw+0.8,H_=rows*fh+1.6;const wall=lamb(o.wall??0xe9e2d6),trim=lamb(o.trim??0xcfc6b8);
  const main=new THREE.Mesh(new THREE.BoxGeometry(W_,H_,6),wall);main.position.set(0,H_/2,-3);g.add(main);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(W_+0.3,0.4,6.3),trim);roof.position.set(0,H_+0.2,-3);g.add(roof);
  const glassM=new THREE.MeshLambertMaterial({color:0xcfe6f5,transparent:true,opacity:0.5,depthWrite:false});
  const doors=[];
  for(let c=0;c<cols;c++)for(let r_=0;r_<rows;r_++){const bx=(c-(cols-1)/2)*bw,by=1.0+r_*fh;
    const dr=new THREE.Mesh(new THREE.PlaneGeometry(bw*0.82,fh*0.74),basic(o.dark??0x41577a));dr.position.set(bx,by+fh*0.39,0.012);g.add(dr);
    const fr=new THREE.Mesh(new THREE.BoxGeometry(0.06,fh*0.74,0.04),trim);fr.position.set(bx,by+fh*0.39,0.03);g.add(fr);
    const sl=new THREE.Mesh(new THREE.BoxGeometry(bw*0.94,0.16,1.35),trim);sl.position.set(bx,by,0.67);g.add(sl);
    const rl=new THREE.Mesh(new THREE.BoxGeometry(bw*0.94,0.92,0.05),glassM);rl.position.set(bx,by+0.54,1.32);g.add(rl);
    const tr=new THREE.Mesh(new THREE.BoxGeometry(bw*0.94,0.06,0.09),trim);tr.position.set(bx,by+1.0,1.32);g.add(tr);
    for(const s of[-1,1]){const pt=new THREE.Mesh(new THREE.BoxGeometry(0.07,fh*0.95,1.35),wall);pt.position.set(bx+s*bw*0.47,by+fh*0.47,0.67);g.add(pt)}
    doors.push({c,r:r_,dr})}
  if(o.num){const s=labelSprite(o.num,{bg:'rgba(0,0,0,0)',fg:o.numCol||'#5d6a85',fs:150,size:0.011,r:0});s.position.set(0,H_-0.9,0.08);g.add(s);s.material.depthTest=true}
  g.userData={spot:(c,r_)=>new THREE.Vector3((c-(cols-1)/2)*bw,1.08+r_*fh,0.75),doors,H:H_,W:W_};
  return g}
// 눈 내림
function snowfall(scene,n,r,o={}){const g=new THREE.BufferGeometry();const P_=[],B_=[];const w=o.w||30,h=o.h||20,d=o.d||30,cx=o.x||0,cy=o.y||0,cz=o.z||0;
  for(let i=0;i<n;i++){const x=cx+(r()-0.5)*w,y=cy+r()*h,z=cz+(r()-0.5)*d;P_.push(x,y,z);B_.push(x,y,z,r())}
  g.setAttribute('position',new THREE.Float32BufferAttribute(P_,3));
  const m=new THREE.PointsMaterial({color:0xffffff,size:o.size||0.12,transparent:true,opacity:0.9,depthWrite:false});const pts=new THREE.Points(g,m);scene.add(pts);
  const md=(v,m)=>((v%m)+m)%m;
  return (t,wx=0,sp=1,wz=0)=>{const a=g.attributes.position.array;for(let i=0;i<n;i++){const ph=B_[i*4+3];
      a[i*3]=cx-w/2+md(B_[i*4]-cx+w/2+t*wx+Math.sin(t*1.3+ph*9)*0.3,w);a[i*3+1]=cy+md(B_[i*4+1]-cy-t*(o.v||1.2)*sp,h);a[i*3+2]=cz-d/2+md(B_[i*4+2]-cz+d/2+t*wz,d)}g.attributes.position.needsUpdate=true}}
// 실내 방: 바닥·뒷벽·창문
function room(scene,o={}){const g=new THREE.Group();scene.add(g);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(16,12),lamb(o.floor??0xc9a27a));fl.rotation.x=-Math.PI/2;g.add(fl);
  const bw_=new THREE.Mesh(new THREE.PlaneGeometry(16,6),lamb(o.wall??0xf0e6da));bw_.position.set(0,3,-3.5);g.add(bw_);
  const lw=new THREE.Mesh(new THREE.PlaneGeometry(12,6),lamb(o.wall2??0xe6dacb));lw.rotation.y=Math.PI/2;lw.position.set(-6,3,2.5);g.add(lw);
  const rw=new THREE.Mesh(new THREE.PlaneGeometry(12,6),lamb(o.wall2??0xe6dacb));rw.rotation.y=-Math.PI/2;rw.position.set(6,3,2.5);g.add(rw);
  const sk=new THREE.Mesh(new THREE.BoxGeometry(16,0.14,0.05),lamb(0xffffff));sk.position.set(0,0.07,-3.47);g.add(sk);
  return g}
function winTex(night){return canvasTex(512,384,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,night?'#1d2546':'#9cc0e0');gr.addColorStop(1,night?'#3a4470':'#dfeaf5');x.fillStyle=gr;x.fillRect(0,0,w,h);
  for(let i=0;i<4;i++){x.fillStyle=night?'#2a3156':'#c9d3de';x.fillRect(20+i*125,120-i%2*40,100,h);x.fillStyle=night?'#ffd98a':'#eef3f8';for(let a=0;a<3;a++)for(let b=0;b<6;b++)if((a+b+i)%3)x.fillRect(32+i*125+a*28,140-i%2*40+b*36,16,20)}
  x.fillStyle='#fff';for(let i=0;i<90;i++){x.beginPath();x.arc((i*97)%w,(i*53)%h,2+(i%3),0,7);x.fill()}
  x.fillStyle='rgba(255,255,255,.9)';x.fillRect(0,h-26,w,26)})}
function windowOn(g,x,y,z,w,h,night,ry=0){const f=new THREE.Group();f.position.set(x,y,z);f.rotation.y=ry;g.add(f);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:winTex(night)}));f.add(p);
  const fm=lamb(0xffffff);for(const [a,b,c,d] of [[0,h/2,w+0.16,0.1],[0,-h/2,w+0.16,0.1],[-w/2,0,0.1,h],[w/2,0,0.1,h],[0,0,0.07,h]]){const m=new THREE.Mesh(new THREE.BoxGeometry(c,d,0.08),fm);m.position.set(a,b,0.03);f.add(m)}
  return f}
function sofa(scene,x,z,col=0x8a9ab8,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);const m=lamb(col);
  const s=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.45,0.9),m);s.position.y=0.32;g.add(s);const b=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.7,0.25),m);b.position.set(0,0.8,-0.35);g.add(b);
  for(const sd of[-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.6,0.9),m);a.position.set(sd*1.3,0.45,0);g.add(a)}return g}
function tvProp(scene,x,y,z,tex,w=2.2,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;scene.add(g);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(w+0.12,w*0.58,0.08),lamb(0x1b1b22));g.add(fr);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(w,w*0.52),new THREE.MeshBasicMaterial({map:tex}));sc.position.z=0.045;g.add(sc);return g}
function newsTex(){return canvasTex(800,416,(x,w,h)=>{x.fillStyle='#1f3c78';x.fillRect(0,0,w,h);x.fillStyle='#e2335a';x.fillRect(0,h-110,170,110);x.fillStyle='#fff';x.fillRect(170,h-110,w-170,110);
  x.fillStyle='#fff';x.font='900 60px "Inter","Noto Sans CJK KR"';x.textBaseline='middle';x.fillText('LIVE',30,h-55);x.fillStyle='#1b2238';x.font='900 52px "Inter","Noto Sans CJK KR"';x.fillText('7-DAY LOCKDOWN',195,h-55);
  x.fillStyle='#fff';x.textAlign='center';x.font='900 120px "Inter","Noto Sans CJK KR"';x.fillText('LOCKDOWN',w/2,130);x.font='900 70px "Inter","Noto Sans CJK KR"';x.fillStyle='#9cd3ff';x.fillText('COLD SNAP -4°F',w/2,235)})}
function door(o={}){const g=new THREE.Group();const piv=new THREE.Group();g.add(piv);const w=o.w||1.2,h=o.h||2.3;
  const d=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.08),lamb(o.col??0x6f7f99));d.position.set(w/2,h/2,0);piv.add(d);
  const kb=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,8),lamb(0xd9c27a));kb.position.set(w*0.88,1.05,0.08);piv.add(kb);
  const fm=lamb(o.frame??0xffffff);for(const [a,b,c,dd] of [[w/2,h+0.05,w+0.2,0.1],[-0.05,h/2,0.1,h+0.1],[w+0.05,h/2,0.1,h+0.1]]){const m=new THREE.Mesh(new THREE.BoxGeometry(c,dd,0.14),fm);m.position.set(a,b,0);g.add(m)}
  g.userData={piv};return g}
function burst(text,col='#fff',fs=150,size=0.006){return textSprite(text,fs,col,size)}
function puffS(){const s=glowSprite('rgba(255,255,255,1)',0.5);s.material.opacity=0;return s}
function breath(p,s,t,ph=0){const k=((t+ph)%1.4)/1.4;s.position.set(0,0.12,0.35+k*0.4);s.scale.setScalar(0.15+k*0.5);s.material.opacity=k<0.6?0.6*Math.sin(k/0.6*Math.PI):0}
function crouch(p,k){const u=p.userData;u.hip.position.y=0.8-0.35*k;u.legs.forEach(l=>l.rotation.x=-1.2*k);u.hip.rotation.x=0.5*k;u.arms.forEach(a=>a.rotation.x=-1.0*k);u.head.rotation.x=0.2*k}
function pant(p,t,k=1){const u=p.userData;u.hip.rotation.x=0.55*k;u.hip.position.y=0.8-0.08*k+Math.sin(t*12)*0.015*k;u.legs.forEach(l=>l.rotation.x=-0.55*k);u.arms.forEach((a,i)=>{a.rotation.x=-0.5*k;a.rotation.z=(i?-0.25:0.25)*k});u.head.rotation.x=-0.45*k}
function yell(p,k){const u=p.userData;armUp(p,0,k*0.85);armUp(p,1,k*0.85);u.arms[0].rotation.z=-0.6*k;u.arms[1].rotation.z=0.6*k;u.head.rotation.x=-0.25*k}
function mixc(a,b,k){const A=new THREE.Color(a),B=new THREE.Color(b);return '#'+A.lerp(B,clamp01(k)).getHexString()}
function sparkEyes(p,t,t0,t1){const u=p.userData;if(!u.spk){u.spk=[-1,1].map(s=>{const sp=textSprite('✦',90,'#fff7a8',0.0016);sp.position.set(s*0.09,0.3,0.3);u.head.add(sp);return sp})}
  const on=t>t0&&t<t1;u.spk.forEach((s,i)=>{const k=on?(0.7+0.3*Math.sin(t*14+i)):0;s.visible=on;s.scale.set(s.userData.base[0]*k,s.userData.base[1]*k,1)})}
function splitRender(sA,cA,sB,cB){renderer.setScissorTest(true);
  renderer.setViewport(0,H/2,W,H/2);renderer.setScissor(0,H/2,W,H/2);renderer.render(sA,cA);
  renderer.setViewport(0,0,W,H/2);renderer.setScissor(0,0,W,H/2);renderer.render(sB,cB);
  renderer.setScissorTest(false);renderer.setViewport(0,0,W,H)}
