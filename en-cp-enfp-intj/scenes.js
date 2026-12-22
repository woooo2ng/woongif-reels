
// ================= 장소 빌더 =================
function bookshelf(scene,x,z,w=1.3,h=2.4,col=0xe9e4da){const g=new THREE.Group();const side=lamb(col);
  for(const s of[-1,1]){const b=new THREE.Mesh(new THREE.BoxGeometry(0.05,h,0.34),side);b.position.set(s*w/2,h/2,0);g.add(b)}
  const back=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.02),lamb(new THREE.Color(col).multiplyScalar(0.85).getHex()));back.position.set(0,h/2,-0.16);g.add(back);
  const r=rng(Math.round(x*91+z*13)+7);const cols=[0x26307a,0x7a8cff,0x3a3d48,0xa8b4e8,0x8a6a4a,0xc9c2b0,0x5a6f9a,0xe8d8a8];
  for(let k=0;k<5;k++){const y=0.05+k*h/5;const sh=new THREE.Mesh(new THREE.BoxGeometry(w,0.04,0.34),side);sh.position.set(0,y,0);g.add(sh);
    let cx=-w/2+0.06;while(cx<w/2-0.08){if(r()<0.12){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.12,10),lamb(0xffffff));c.position.set(cx+0.05,y+0.08,0);g.add(c);cx+=0.14;continue}
      const bh=0.26+r()*0.14,bw=0.045+r()*0.03;const b=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,0.24),lamb(pick(r,cols)));b.position.set(cx+bw/2,y+0.02+bh/2,0);if(r()<0.08)b.rotation.z=-0.3;g.add(b);cx+=bw+0.006}}
  const tp=new THREE.Mesh(new THREE.BoxGeometry(w+0.04,0.05,0.36),side);tp.position.y=h;g.add(tp);
  g.position.set(x,0,z);scene.add(g);contact(scene,x,z,w*0.55,0.25);return g}
function windowNight(scene,x,y,z,w=1.5,h=1.4,o={}){const t=canvasTex(300,280,(c,W2,H2)=>{const gr=c.createLinearGradient(0,0,0,H2);gr.addColorStop(0,o.top||'#141a44');gr.addColorStop(1,o.bot||'#3a3f80');c.fillStyle=gr;c.fillRect(0,0,W2,H2);
  const r=rng(44);for(let i=0;i<10;i++){const bw=20+r()*30,bh=60+r()*120,bx=i*30-10;c.fillStyle='#232750';c.fillRect(bx,H2-bh,bw,bh);for(let yy=H2-bh+8;yy<H2-6;yy+=14)for(let xx=bx+4;xx<bx+bw-4;xx+=9)if(r()<0.4){c.fillStyle='#ffe39a';c.fillRect(xx,yy,4,6)}}
  c.fillStyle='#fff';for(let i=0;i<18;i++)c.fillRect(r()*W2,r()*H2*0.45,2,2);if(o.moon!==false){c.fillStyle='#fff3c8';c.beginPath();c.arc(W2*0.75,H2*0.2,16,0,7);c.fill()}
  c.strokeStyle='#f4f0ea';c.lineWidth=12;c.strokeRect(0,0,W2,H2);c.lineWidth=7;c.beginPath();c.moveTo(W2/2,0);c.lineTo(W2/2,H2);c.stroke()});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}));m.position.set(x,y,z);scene.add(m);
  const sill=new THREE.Mesh(new THREE.BoxGeometry(w+0.15,0.05,0.14),lamb(0xf4f0ea));sill.position.set(x,y-h/2-0.02,z+0.06);scene.add(sill);return m}
function wallClock(scene,x,y,z,s=0.32){const g=new THREE.Group();const f=new THREE.Mesh(new THREE.CylinderGeometry(s,s,0.05,28),lamb(0xffffff));f.rotation.x=Math.PI/2;g.add(f);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(s,0.025,8,28),lamb(0x26307a));g.add(rim);
  for(let i=0;i<12;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.02,0.05,0.01),basic(0x333333));const a=i/12*Math.PI*2;d.position.set(Math.sin(a)*s*0.82,Math.cos(a)*s*0.82,0.03);d.rotation.z=-a;g.add(d)}
  const hh=new THREE.Group(),mh=new THREE.Group();const hm=new THREE.Mesh(new THREE.BoxGeometry(0.03,s*0.5,0.01),basic(0x222222));hm.position.y=s*0.25;hh.add(hm);
  const mm=new THREE.Mesh(new THREE.BoxGeometry(0.02,s*0.75,0.01),basic(0x222222));mm.position.y=s*0.37;mh.add(mm);hh.position.z=0.035;mh.position.z=0.04;g.add(hh);g.add(mh);
  g.position.set(x,y,z);scene.add(g);g.userData.set=(hr)=>{hh.rotation.z=-(hr%12)/12*Math.PI*2;mh.rotation.z=-(hr%1)*Math.PI*2};return g}
function deskSet(scene,x,z,o={}){const g={};const tb=table(scene,x,z,1.5,0.7,0.76,0xf4f0ea);
  const mon=new THREE.Group();const fr=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.55,0.04),lamb(0x1d1f2a));mon.add(fr);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.84,0.49),new THREE.MeshBasicMaterial({map:o.screen||canvasTex(420,245,(c,w,h)=>{c.fillStyle='#1b2140';c.fillRect(0,0,w,h);const r=rng(3);for(let i=0;i<14;i++){c.fillStyle=['#7a8cff','#9df2c8','#ffd84d','#ffffff'][i%4];c.fillRect(16+(i%3)*12,14+i*16,60+r()*220,7)}})}));scr.position.z=0.021;mon.add(scr);
  const st=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.25,0.06),lamb(0x55555f));st.position.y=-0.38;mon.add(st);mon.position.set(x,0.76+0.5,z-0.15);scene.add(mon);g.scr=scr;
  const kb=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.025,0.16),lamb(0xe6e6ee));kb.position.set(x,0.79,z+0.12);scene.add(kb);
  // 체스판 + 말
  const cb=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.025,0.3),new THREE.MeshLambertMaterial({map:canvasTex(160,160,(c,w,h)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#3a3d48':'#f4ecd8';c.fillRect(i*20,j*20,20,20)}})}));cb.position.set(x+0.55,0.79,z+0.05);scene.add(cb);
  [[0.48,0.0,0xf4ecd8],[0.6,0.1,0x26307a],[0.52,0.12,0x26307a],[0.64,-0.04,0xf4ecd8]].forEach(([dx,dz,c],i)=>{const pc=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.026,0.07+(i%2)*0.03,10),smooth(c));pc.position.set(x+dx,0.84,z+dz);scene.add(pc)});
  // 스탠드
  const lp=new THREE.Group();const lb=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.09,0.03,14),lamb(0x26307a));lp.add(lb);const la=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.45,6),lamb(0x26307a));la.position.set(0,0.22,0);la.rotation.z=0.3;lp.add(la);
  const lh=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.14,14,1,true),new THREE.MeshLambertMaterial({color:0x26307a,side:THREE.DoubleSide}));lh.position.set(-0.08,0.44,0);lh.rotation.z=0.9;lp.add(lh);
  const lg=glowSprite('rgba(255,225,160,1)',0.9);lg.position.set(-0.14,0.36,0);lp.add(lg);lp.position.set(x-0.6,0.79,z-0.1);scene.add(lp);g.lamp=lg;
  // 책 더미 + 머그
  for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.26,0.05,0.18),lamb([0x26307a,0xa8b4e8,0x8a6a4a][i]));b.position.set(x-0.35,0.815+i*0.05,z+0.18);b.rotation.y=i*0.15;scene.add(b)}
  const mg=mug(0x7a8cff);mg.position.set(x+0.3,0.79,z+0.2);scene.add(mg);
  return g}
function chair(scene,x,z,ry=0,col=0x3a3d48){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.08,0.48),lamb(col));s.position.y=0.48;g.add(s);
  const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.55,0.06),lamb(col));b.position.set(0,0.78,-0.22);g.add(b);
  const p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.42,6),lamb(0x55555f));p.position.y=0.24;g.add(p);const bs=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.24,0.03,10),lamb(0x55555f));bs.position.y=0.03;g.add(bs);
  g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);return g}
// INTJ 자취방 (S1·S2·S3·S5에서 같은 방)
function intjRoom(scene,o={}){const dark=!!o.dark;
  niceRoom(scene,{wall:dark?'#2e3358':'#c9cfe6',wacc:dark?'rgba(255,255,255,0.05)':'rgba(255,255,255,0.35)',pat:'stripe',floor:dark?'#6a5240':'#b48e6a',wz:-1.8,base:0xf4f0ea});
  const bs=bookshelf(scene,-2.0,-1.55,1.2,2.5);
  windowNight(scene,0.25,2.2,-1.78,1.4,1.2,o.win||{});curtains(scene,0.25,2.25,-1.72,1.9,1.5,0x3a4690);
  const ds=deskSet(scene,1.9,-1.2,o);const ch=chair(scene,1.9,-0.45,Math.PI,0x26307a);
  const ck=wallClock(scene,-0.95,2.75,-1.77,0.26);
  wallFrame(scene,1.95,2.45,-1.77,0.7,0.5,(x,w,h)=>{x.fillStyle='#e6eaff';x.fillRect(0,0,w,h);x.strokeStyle='#26307a';x.lineWidth=6;for(let i=0;i<5;i++){x.beginPath();x.arc(w*0.5,h*0.55,20+i*22,Math.PI,0);x.stroke()}});
  rug(scene,0.1,0.2,2.6,1.6,'#dfe3f5','#7a8cff');
  const sf=sofa(scene,0.1,-0.85,0x8a93b8,2.2);
  const cu=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.36,0.14),lamb(0x7a8cff));cu.position.set(-0.75,0.72,-0.95);cu.rotation.z=0.15;scene.add(cu);
  pottedPlant(scene,-1.1,-1.4,1.0,0x3a3d48);floorLamp(scene,1.05,-1.45,true);
  return {ds,ck,sf}}
// ENFP 방 (S2·S3)
function enfpRoom(scene,o={}){const night=!!o.night;
  niceRoom(scene,{wall:night?'#5a4a78':'#ffe1ec',wacc:night?'rgba(255,255,255,0.06)':'rgba(255,255,255,0.5)',pat:'dot',floor:night?'#7a5a48':'#d2a77c',wz:-1.8,wains:night?0x6a5a88:0xffc8dc});
  wallFrame(scene,-1.6,2.5,-1.77,0.6,0.8,artBlob);wallFrame(scene,-0.7,2.6,-1.77,0.5,0.5,artSun);wallFrame(scene,1.6,2.55,-1.77,0.7,0.55,artWave);
  const fl=fairyLights(scene,-2.6,2.6,3.1,-1.7,16);
  // 폴라로이드 줄
  for(let i=0;i<6;i++){const ph=new THREE.Mesh(new THREE.PlaneGeometry(0.22,0.26),new THREE.MeshLambertMaterial({map:canvasTex(88,104,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle=['#ffb3d1','#9dd8ff','#ffe08a','#b8f0c8'][i%4];c.fillRect(8,8,w-16,h-30)})}));ph.position.set(0.1+i*0.28,1.95-Math.sin(i/5*Math.PI)*0.08,-1.76);ph.rotation.z=(i%2?0.08:-0.08);scene.add(ph)}
  return {fl}}
function guitarStand(scene,x,z,dusty){const g=guitar();g.rotation.set(0,0,Math.PI/2-0.15);g.position.set(x,0.95,z);scene.add(g);
  const st=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.06,0.3),lamb(0x333333));st.position.set(x+0.05,0.03,z);scene.add(st);
  const amp=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.4,0.3),new THREE.MeshLambertMaterial({map:canvasTex(120,110,(c,w,h)=>{c.fillStyle='#222';c.fillRect(0,0,w,h);c.fillStyle='#555';c.fillRect(10,30,w-20,h-40);c.fillStyle='#ffd84d';c.fillRect(10,10,40,10)})}));amp.position.set(x+0.5,0.2,z);scene.add(amp);contact(scene,x+0.3,z,0.5,0.3);return g}
function kettlebell(col=0xff6b5a){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(0.13,16,12),lamb(col));b.position.y=0.13;g.add(b);const h=new THREE.Mesh(new THREE.TorusGeometry(0.08,0.022,8,16,Math.PI),lamb(0x333333));h.position.y=0.24;g.add(h);return g}
function ovenSet(scene,x,z){const tb=table(scene,x,z,1.0,0.55,0.8,0xffffff);
  const ov=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.36,0.4),lamb(0xf4f0ea));ov.position.set(x-0.15,0.98,z-0.03);scene.add(ov);
  const dw=new THREE.Mesh(new THREE.PlaneGeometry(0.38,0.24),basic(0x3a2a20));dw.position.set(x-0.18,0.98,z+0.175);scene.add(dw);
  const tray=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.02,0.24),lamb(0x9a9aa8));tray.position.set(x+0.28,0.82,z+0.05);scene.add(tray);
  for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.02,12),lamb(0xd9963a));c.position.set(x+0.18+(i%3)*0.1,0.84,z-0.02+Math.floor(i/3)*0.11);scene.add(c)}
  const bowl=new THREE.Mesh(new THREE.SphereGeometry(0.11,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2),lamb(0xa8d8ff));bowl.position.set(x+0.35,0.92,z-0.15);scene.add(bowl);return ov}
function dustOn(scene,x,y,z,s=1){const g=new THREE.Group();const d=glowSprite('rgba(170,165,160,1)',1.1*s);d.material.blending=THREE.NormalBlending;d.material.opacity=0;g.add(d);
  const web=new THREE.Mesh(new THREE.PlaneGeometry(0.5*s,0.5*s),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:0,map:canvasTex(160,160,(c,w,h)=>{c.strokeStyle='rgba(240,240,240,0.9)';c.lineWidth=2;for(let a=0;a<6;a++){c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a*0.28)*w*1.4,Math.sin(a*0.28)*h*1.4);c.stroke()}for(let r=20;r<160;r+=26){c.beginPath();c.arc(0,0,r,0,Math.PI/2);c.stroke()}})}));
  web.position.set(-0.25*s,0.25*s,0.05);g.add(web);g.position.set(x,y,z);scene.add(g);g.userData={d,web};return g}
function setDust(g,k){g.userData.d.material.opacity=0.55*k;g.userData.web.material.opacity=k}
function poof(scene){const a=[];for(let i=0;i<8;i++){const s=glowSprite('rgba(255,255,255,1)',0.5);s.material.blending=THREE.NormalBlending;scene.add(s);s.visible=false;a.push({s,a:i/8*Math.PI*2})}
  return (t,t0,x,y,z)=>a.forEach(q=>{const lt=t-t0;q.s.visible=lt>0&&lt<0.6;if(!q.s.visible)return;const k=lt/0.6;q.s.position.set(x+Math.cos(q.a)*k*0.6,y+Math.sin(q.a)*k*0.6,z);q.s.material.opacity=0.9*(1-k);q.s.scale.setScalar(0.4+k*0.5)})}
function stampSprite(text,col='#e2455a'){const s=labelSprite(text,{fs:68,bg:'#ffffff',fg:col,size:0.0034,r:12});return s}
function rotZero(p){p.rotation.set(0,p.rotation.y,0)}
function seatPerson(p,hipY=0.56){sitPose(p);p.userData.hip.position.y=hipY}
function huddle(p){const u=p.userData;u.hip.position.y=0.3;u.legs.forEach(l=>l.rotation.x=-1.9);u.arms.forEach(a=>{a.rotation.x=-1.35;a.rotation.z=0});u.arms[0].rotation.z=0.25;u.arms[1].rotation.z=-0.25}
function crouch(p){const u=p.userData;u.hip.position.y=0.42;u.legs.forEach(l=>l.rotation.x=-1.6);u.hip.rotation.x=0.35;u.head.rotation.x=0.25}
function lerp3(a,b,k){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}
function camMove(cam,p0,p1,l0,l1,k){const p=lerp3(p0,p1,k),l=lerp3(l0,l1,k);cam.position.set(...p);cam.lookAt(...l)}
function blanket(col=0xffc8dc){const m=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.42,0.6,18,1,true,-Math.PI*0.85,Math.PI*1.7),new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));m.position.y=0.32;return m}
function snack(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.28,0.06),new THREE.MeshLambertMaterial({map:canvasTex(110,140,(c,w,h)=>{c.fillStyle='#ff8fc8';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font=`900 30px ${FONT}`;c.textAlign='center';c.fillText('JELLY',w/2,50);['#ffd84d','#7dffb0','#7a8cff'].forEach((cc,i)=>{c.fillStyle=cc;c.beginPath();c.arc(28+i*27,98,11,0,7);c.fill()})})}));g.add(b);return g}

// ---------- S0: 카페 소개팅 → 가게 앞 길고양이 (타이틀) ----------
S[0]=()=>{
  const r=rng(5001);
  bgEl.style.background='linear-gradient(#f7e3cf,#f2d4bb 60%,#e8c4a8)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xfff0e0,ground:0x8a6a50,hemi:1.45,dir:1.0,sun:0xffe0c0,dpos:[3,9,6]});
  niceRoom(scene,{wall:'#f3dcc4',wacc:'rgba(255,255,255,0.35)',pat:'stripe',floor:'#a8784f',wz:-1.8,wains:0x8fb59a});
  // 메뉴판
  const menu=new THREE.Mesh(new THREE.PlaneGeometry(1.3,0.95),new THREE.MeshLambertMaterial({map:canvasTex(390,285,(c,w,h)=>{c.fillStyle='#2f3a33';c.fillRect(0,0,w,h);c.strokeStyle='#c9a46a';c.lineWidth=10;c.strokeRect(0,0,w,h);
    c.fillStyle='#fff';c.font=`900 38px ${FONT}`;c.textAlign='center';c.fillText('MENU',w/2,48);c.font=`700 28px ${FONT}`;c.textAlign='left';
    [['Americano','4.5'],['Latte','5.0'],['Berry cake','6.5'],['Croffle','5.5']].forEach(([a,b],i)=>{c.fillStyle='#fff';c.fillText(a,30,100+i*44);c.textAlign='right';c.fillStyle='#ffd84d';c.fillText(b,w-30,100+i*44);c.textAlign='left'})})}));
  menu.position.set(-1.3,2.45,-1.77);scene.add(menu);
  // 카운터 + 커피머신 + 케이크 진열장
  const ct=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.0,0.6),new THREE.MeshLambertMaterial({map:plankTex('#e8d2b0','rgba(120,80,40,0.3)','ct')}));ct.position.set(-1.55,0.5,-1.3);scene.add(ct);
  const ctop=new THREE.Mesh(new THREE.BoxGeometry(1.66,0.05,0.66),lamb(0xffffff));ctop.position.set(-1.55,1.02,-1.3);scene.add(ctop);
  const em=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.38,0.35),lamb(0xc8ccd6));em.position.set(-1.9,1.24,-1.35);scene.add(em);
  const emt=new THREE.Mesh(new THREE.BoxGeometry(0.47,0.05,0.37),lamb(0x3a3d48));emt.position.set(-1.9,1.45,-1.35);scene.add(emt);
  const glass=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.32,0.4),new THREE.MeshLambertMaterial({color:0xdff4ff,transparent:true,opacity:0.35}));glass.position.set(-1.25,1.2,-1.25);scene.add(glass);
  for(let i=0;i<3;i++){const ck=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.09,12,1,false,0,Math.PI*1.6),lamb([0xfff0f4,0x8a5a3a,0xffe39a][i]));ck.position.set(-1.43+i*0.18,1.1,-1.25);scene.add(ck);
    const st=new THREE.Mesh(new THREE.SphereGeometry(0.025,8,6),lamb(0xe23b5a));st.position.set(-1.43+i*0.18,1.17,-1.25);scene.add(st)}
  shelfWithStuff(scene,1.4,2.2,-1.7,1.5);shelfWithStuff(scene,1.4,1.65,-1.7,1.5);
  windowNight(scene,1.45,1.15,-1.78,1.3,0.75,{top:'#a8d8ff',bot:'#dff0ff',moon:false});
  pendant(scene,-0.05,3.05,0.25,0xf2b65a);pendant(scene,1.2,3.05,-0.6,0x8fb59a);
  pottedPlant(scene,2.1,-1.1,1.2);pottedPlant(scene,-2.4,-0.6,1.1,0x7a8cff);
  // 테이블 + 케이크 + 커피
  table(scene,0,0.25,0.9,0.75,0.74,0xffffff);
  const plate=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.14,0.015,20),lamb(0xffffff));plate.position.set(-0.12,0.775,0.3);scene.add(plate);
  const cks=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.1,16,1,false,0,Math.PI*0.5),lamb(0xfff0f4));cks.position.set(-0.12,0.83,0.3);scene.add(cks);
  const stb=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),lamb(0xe23b5a));stb.position.set(-0.1,0.9,0.33);scene.add(stb);
  const m1=mug(0xffffff);m1.position.set(0.25,0.77,0.2);scene.add(m1);const m2=mug(0xffc8dc);m2.position.set(-0.3,0.77,0.12);scene.add(m2);
  chair(scene,-0.75,0.25,Math.PI/2,0x8fb59a);chair(scene,0.75,0.25,-Math.PI/2,0x8fb59a);
  const E=mkE();E.position.set(-0.72,0,0.3);E.rotation.y=Math.PI/2-0.25;seatPerson(E);scene.add(E);
  const Wm=mkW();Wm.position.set(0.72,0,0.3);Wm.rotation.y=-Math.PI/2+0.3;seatPerson(Wm);scene.add(Wm);
  const ph=phoneMesh();ph.scale.setScalar(0.9);holdObj(E,1,ph,-0.6,0.1);ph.visible=false;
  const flash=glowSprite('rgba(255,255,255,1)',0.9);flash.position.set(-0.3,1.3,0.5);flash.visible=false;scene.add(flash);
  const TK=['What is your MBTI?!','This cake is insane!!','Last night in my dream!!','hahahaha','Do you like cats?!'];
  const tb=TK.map(s=>{const b=bE(s,{fs:62,size:0.0021});scene.add(b);return b});
  // 바깥: 카페 앞 길
  const s2=new THREE.Scene();s2.fog=new THREE.Fog(0xf6c9a8,14,40);addLights(s2,{sky:0xffd8b8,ground:0x6a5a60,hemi:1.3,dir:1.0,sun:0xffb890,dpos:[-6,6,8]});
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(0x6b6f78));gr.rotation.x=-Math.PI/2;gr.position.z=4;s2.add(gr);
  sidewalk(s2,0.2,40,3.2);
  const fac=new THREE.Mesh(new THREE.BoxGeometry(5.2,3.4,0.3),new THREE.MeshLambertMaterial({map:plankTex('#f3dcc4','rgba(160,110,70,0.25)','fac')}));fac.position.set(0,1.7,-1.5);s2.add(fac);
  const bigw=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.4),new THREE.MeshBasicMaterial({map:canvasTex(300,210,(c,w,h)=>{c.fillStyle='#ffd99a';c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,0.35)';c.fillRect(20,0,30,h);c.fillStyle='#8a5a3a';c.fillRect(0,h-40,w,40);
    for(let i=0;i<4;i++){c.fillStyle='#f2b65a';c.beginPath();c.arc(40+i*70,26,14,0,7);c.fill()}c.strokeStyle='#2f3a33';c.lineWidth=10;c.strokeRect(0,0,w,h)})}));bigw.position.set(-1.1,1.3,-1.34);s2.add(bigw);
  const door=new THREE.Mesh(new THREE.PlaneGeometry(0.9,2.0),new THREE.MeshLambertMaterial({map:canvasTex(140,300,(c,w,h)=>{c.fillStyle='#8fb59a';c.fillRect(0,0,w,h);c.fillStyle='#ffe7b0';c.fillRect(18,20,w-36,140);c.fillStyle='#ffd84d';c.fillRect(w-30,170,10,40)})}));door.position.set(1.2,1.0,-1.34);s2.add(door);
  const awn=new THREE.Mesh(new THREE.BoxGeometry(5.0,0.08,0.9),new THREE.MeshLambertMaterial({map:canvasTex(400,60,(c,w,h)=>{for(let i=0;i<10;i++){c.fillStyle=i%2?'#ffffff':'#ff8fc8';c.fillRect(i*40,0,40,h)}})}));awn.position.set(0,2.55,-1.0);awn.rotation.x=0.35;s2.add(awn);
  const val=new THREE.Mesh(new THREE.PlaneGeometry(5.0,0.22),new THREE.MeshBasicMaterial({map:canvasTex(400,30,(c,w,h)=>{for(let i=0;i<20;i++){c.fillStyle=i%2?'#ffffff':'#ff8fc8';c.beginPath();c.moveTo(i*20,0);c.lineTo(i*20+20,0);c.lineTo(i*20+10,h);c.fill()}})}));val.position.set(0,2.28,-0.58);s2.add(val);
  shopSign(s2,'CAFE COZY',0,3.0,-1.33,1.9,'#2f3a33','#ffe7b0');
  const ab=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.75,0.05),new THREE.MeshLambertMaterial({map:canvasTex(100,150,(c,w,h)=>{c.fillStyle='#2f3a33';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font=`900 20px ${FONT}`;c.textAlign='center';c.fillText('TODAY',w/2,40);c.fillText('CAKE',w/2,66);c.fillStyle='#ffd84d';c.fillText('Berry ♥',w/2,100)})}));ab.position.set(0.3,0.4,-0.6);ab.rotation.x=-0.15;s2.add(ab);
  pottedPlant(s2,-2.3,-1.0,1.3);pottedPlant(s2,2.3,-1.0,1.3,0x7a8cff);streetLamp(s2,2.9,1.4);
  for(let i=0;i<5;i++){const b=makeBuilding(r,3,6+r()*5,3,{lit:0.2});b.position.set(-8+i*4,b.position.y,-4.5);s2.add(b)}
  const cat=mkCat(0xf7b56a);cat.scale.setScalar(1.35);cat.position.set(-0.1,0.02,0.7);cat.rotation.y=Math.PI*0.9;s2.add(cat);
  const hp=hotpack();hp.visible=false;s2.add(hp);
  const E2=mkE();E2.position.set(-1.5,0,0.7);E2.rotation.y=Math.PI/2;s2.add(E2);
  const W2=mkW();W2.position.set(0.9,0,0.2);W2.rotation.y=-0.6;s2.add(W2);
  const ebC=bE('Cold, huh~? Sit on this',{fs:62,size:0.0021});s2.add(ebC);
  const after=bW('(…2nd date OK)',{fs:64,size:0.0022});s2.add(after);
  const hearts=sprinkleHearts(s2,4,r,{x:-0.5,z:0.4,w:0.5,col:'#ff8fb3',size:0.004});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200),cam2=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const [tag,t1,t2]=titleUI();
  const sc=el(`<div class="score"><div class="sh"><span>INTJ secret scorecard</span><span>✎</span></div><div class="sl" id="l0"><span>Talks too much</span><b>-10</b></div><div class="sl" id="l1"><span>Laughs too loud</span><b>-10</b></div><div class="sl" id="l2"><span>12 cake photos</span><b>-5</b></div><div class="sl" id="l3"><span>Heat pack for cat</span><b class="g">+100</b></div><div class="tot"><span style="color:#fff">Total</span><span id="tt">50</span></div></div>`);
  const L=[0,1,2,3].map(i=>sc.querySelector('#l'+i)),TT=sc.querySelector('#tt');
  const ch=chip('First impression 25 · Final 125',230);ch.style.fontSize='50px';
  const C1=capAt(0,1),C2=capAt(0,2),C3=capAt(0,3),CUT=C3+0.05,PACK=C3+1.0,P100=C3+2.4,AFT=P100+0.5,CH=P100+0.75;
  const LT=[C2+0.35,C2+1.05,C2+1.75];
  ev(0,0.05,'pop',0.6);ev(0,0.7,'pop',0.6);ev(0,1.6,'pop',0.6);ev(0,C1,'page',1);
  LT.forEach((t,i)=>ev(0,t,'beep',0.7));ev(0,C2+1.65,'shutter',0.9);ev(0,C2+1.85,'shutter',0.9);
  ev(0,CUT,'swoosh',0.8);ev(0,C3+0.3,'steps',0.6);ev(0,C3+0.55,'meow',1);ev(0,PACK,'pop',0.5);ev(0,PACK+0.5,'meow2',1);ev(0,P100,'sparkle',1.2);ev(0,P100+0.05,'ping',1);ev(0,AFT,'pop',0.6);ev(0,CH,'ping',0.8);
  return t=>{
    titleOut(tag,t1,t2,t,C1-0.35);
    // 채점표
    if(t>C1){popEl(sc,t,C1);}else sc.style.opacity=0;
    L.forEach((l,i)=>{const t0=i<3?LT[i]:P100;l.style.display=t>t0?'flex':'none';l.style.transform=`scale(${pop((t-t0)/0.25)})`});
    let tot=50;LT.forEach((t0,i)=>{if(t>t0)tot-=[10,10,5][i]});if(t>P100)tot=Math.round(25+100*ease((t-P100)/0.45));TT.textContent=tot;
    TT.style.display='inline-block';TT.style.transform=t>P100&&t<P100+0.8?`scale(${1.25+Math.sin(t*40)*0.12})`:'scale(1)';TT.style.color=t>P100?'#7dffb0':(t>LT[0]?'#ff7b8f':'#ffd84d');
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    if(t<CUT){
      // ENFP 수다: 팔 휘젓기 + 말풍선 2개씩
      const eu=E.userData;const talk=t<LT[2]+0.2;eFace(E,(t*5)%1<0.5?'grin':'oh');
      eu.arms[0].rotation.x=-0.9+Math.sin(t*7)*0.5;eu.arms[0].rotation.z=-0.3+Math.sin(t*5)*0.2;
      const shoot=t>C2+1.5&&t<C2+2.1;ph.visible=shoot;eu.arms[1].rotation.x=shoot?-2.1:-0.9+Math.sin(t*6+1)*0.4;eu.head.rotation.z=Math.sin(t*4)*0.1;
      flash.visible=shoot&&((t-C2-1.6)%0.2<0.07);
      tb.forEach((b,i)=>{const t0=0.05+i*0.85;const on=t>t0&&t<t0+1.6;b.position.set(-0.95+(i%2)*0.25,1.85+(i%2)*0.26,0.3);scaleBubble(b,on?pop((t-t0)/0.22):0)});
      const wu=Wm.userData;wFace(Wm,'flat');wu.arms.forEach(a=>a.rotation.x=-1.0);wu.head.rotation.y=Math.sin(t*0.6)*0.05;wGlint(Wm,LT.some(x=>t>x&&t<x+0.25));
      cam.position.set(-0.1,2.15,6.2-t*0.06);cam.lookAt(-0.05,1.9,0.0);
      caption(0,t);renderer.render(scene,cam);return}
    // 바깥
    const lt=t-CUT;const eu=E2.userData;
    const wk=clamp01(lt/0.7);E2.position.x=-1.5+wk*0.75;if(lt<0.7){walkPose(E2,lt*8,0.45);rotZero(E2)}else{standPose(E2);crouch(E2)}
    eFace(E2,t>P100-0.2?'grin':'smile');
    if(lt>0.7){eu.arms[1].rotation.x=-1.0-Math.min(1,(t-PACK+0.3)/0.3)*0.2;eu.arms[0].rotation.x=-0.6}
    hp.visible=t>PACK-0.3;const hk=ease((t-PACK+0.3)/0.4);hp.position.set(-0.45+hk*0.33,0.35-hk*0.33,0.75-hk*0.05);
    const ck=ease((t-PACK-0.3)/0.5);cat.position.set(-0.1-ck*0.02,0.02+(ck>0.99?0.02:0),0.7);if(t>PACK-0.3&&t<PACK+0.4)catWalk(cat,t*12);else catStill(cat);
    cat.userData.tail.rotation.z=0.5+Math.sin(t*3)*0.3;cat.userData.head.rotation.z=t>PACK+0.4?Math.sin(t*2)*0.15:0;
    ebC.position.set(-0.8,1.6,0.7);scaleBubble(ebC,t>CUT+0.6&&t<P100?pop((t-CUT-0.6)/0.22):0);
    updHearts(hearts,t,PACK+0.6,0.7,0.8);
    wFace(W2,t>AFT?'smileblush':(t>P100?'blush':'flat'));wGlint(W2,t>P100&&t<P100+0.3);
    after.position.set(0.95,1.95,0.2);scaleBubble(after,t>AFT?pop((t-AFT)/0.25):0);
    const zk=ease((t-P100+0.3)/1.2);
    camMove(cam2,[-0.2,1.9,6.6],[0.0,1.8,5.6],[-0.25,1.35,0],[0.05,1.35,0],ease(lt/2.5)*0.6+zk*0.4);
    caption(0,t);renderer.render(s2,cam2);
  };
};

// ---------- S1: INTJ 방 — "혼자 있고 싶어" → 투명인간 모드 4분 12초 ----------
S[1]=()=>{
  bgEl.style.background='linear-gradient(#1a1f45,#2e3568)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xd8dcff,ground:0x4a3a40,hemi:1.25,dir:0.8,sun:0xffe2c0,dpos:[3,8,6]});
  const R=intjRoom(scene,{});R.ck.userData.set(8.2);
  const Wm=mkW();Wm.position.set(0.35,0,-0.75);seatPerson(Wm,0.62);scene.add(Wm);
  const book=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.24,0.04),lamb(0x26307a));holdObj(Wm,1,book,-0.62,0.18);book.rotation.x=-0.6;
  const E=mkE();E.position.set(-1.3,0,0.4);E.rotation.y=0.6;scene.add(E);
  const sign=signOn(E);sign.visible=false;
  const wb=bW('I want to be alone today.',{fs:64,size:0.0022});scene.add(wb);
  const eb=bE('Okay! I will go invisible!',{fs:62,size:0.0021});scene.add(eb);
  const th=cloudSprite('(…bored)','#ffffff',0.0024);scene.add(th);
  const eb2=bE('What did you eat for dinner?!!',{fs:66,size:0.0024});scene.add(eb2);
  const tape=E.userData.tape;
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const tm=el(`<div class="timer">0:00</div>`);
  const ch=chip('Invisible for 4 min 12 sec',230);ch.style.fontSize='50px';
  const C1=capAt(1,1),C2=capAt(1,2),BUR=C2+0.3,CH=BUR+0.45;
  ev(1,0.3,'pop',0.6);ev(1,1.3,'gasp',0.8);ev(1,2.1,'pop',0.7);ev(1,2.7,'steps',0.7);ev(1,C1-0.2,'kick',0.6);ev(1,C1,'clack',0.8);
  for(let i=0;i<14;i++)ev(1,C1+0.15+i*((C2+0.25-C1-0.15)/14),'tick',0.6);ev(1,C1+0.9,'groan',0.6);ev(1,BUR,'boing',1);ev(1,BUR+0.05,'pop',0.8);ev(1,CH,'ping',0.8);
  return t=>{
    const eu=E.userData;
    // ENFP: 놀람 → 말하며 구석으로 → 쪼그려 앉기 → 꼼지락 → 폭발
    const WS=2.7,WE=3.9;
    if(t<WS){standPose(E);rotZero(E);eFace(E,t>1.2&&t<2.1?'oh':'grin');if(t>2.1){eu.arms[1].rotation.x=-2.6;eu.arms[1].rotation.z=0.3}}
    else if(t<WE){const k=(t-WS)/(WE-WS);E.position.set(-1.3-k*0.15,0,0.4-k*0.55);E.rotation.y=0.6-k*0.3;walkPose(E,t*8,0.45);eFace(E,'grin')}
    else if(t<BUR){E.position.set(-1.45,0,-0.15);E.rotation.y=0.35;huddle(E);const fid=clamp01((t-C1)/(C2-C1));
      E.position.x=-1.45+Math.sin(t*30)*0.015*fid;eu.head.rotation.z=Math.sin(t*9)*0.12*fid;eu.arms[0].rotation.z=0.25+Math.sin(t*14)*0.2*fid;eFace(E,t>C1-0.35?'tape':'grin')}
    else{const k=clamp01((t-BUR)/0.25);E.position.set(-1.45,hop(t,BUR,BUR+0.4,0.35),-0.15);standPose(E);rotZero(E);armUp(E,0,1);armUp(E,1,1);eFace(E,'grin')}
    sign.visible=t>C1-0.35;scaleBubble(sign,t>C1-0.35?pop((t-C1+0.35)/0.25):0);
    // 튕겨 나가는 테이프
    if(t>BUR){tape.visible=true;const k=t-BUR;tape.position.set(0.15+k*0.6,0.16+k*1.2-k*k*2.2,0.26);tape.rotation.z=k*9}else tape.position.set(0,0.16,0.255);
    wb.position.set(0.45,1.85,-0.75);scaleBubble(wb,t>0.25&&t<2.3?pop((t-0.25)/0.22):0);
    eb.position.set(-1.0,2.0,0.4);scaleBubble(eb,t>2.1&&t<C1-0.2?pop((t-2.1)/0.22):0);
    th.position.set(-0.8,2.15,-0.15);scaleBubble(th,t>C1+0.8&&t<BUR?pop((t-C1-0.8)/0.25):0);
    eb2.position.set(-1.1,1.9,-0.15);scaleBubble(eb2,t>BUR?pop((t-BUR)/0.2):0);
    // INTJ: 책 → 폭발에 한숨, 입꼬리 살짝
    const wu=Wm.userData;wu.arms.forEach(a=>a.rotation.x=-1.1);wu.head.rotation.x=t<BUR?0.12:-0.05;wu.head.rotation.y=t>BUR+0.1?0.45:(t<2.3?0.25:0);
    wFace(Wm,t>BUR+0.5?'smile':(t>BUR?'oh':'flat'));
    // 타이머
    if(t>C1){popEl(tm,t,C1,'translateX(-50%) ');const k=clamp01((t-C1-0.1)/(C2+0.25-C1-0.1));const s=Math.round(k*252);tm.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
      tm.style.background=t>BUR?'#e2455a':'#26307a';}else tm.style.opacity=0;
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    const k=ease((t-WE)/0.8);
    camMove(cam,[-0.2,1.95,6.4],[-0.5,1.75,5.2],[-0.3,1.45,-0.5],[-0.65,1.35,-0.5],k);
    caption(1,t);renderer.render(scene,cam);
  };
};

// ---------- S2: ENFP 취미방(기타·크로스핏·베이킹) → INTJ 엑셀 '취미 생존 기간' ----------
S[2]=()=>{
  const r=rng(5201);
  bgEl.style.background='linear-gradient(#ffd6e6,#ffe9f1)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xfff0f6,ground:0x8a6a70,hemi:1.5,dir:0.95,dpos:[3,9,7]});
  enfpRoom(scene,{});
  guitarStand(scene,-2.0,-0.9);
  const mat=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.02,1.4),lamb(0x7dffb0));mat.position.set(0,0.01,-0.6);scene.add(mat);
  const kb=kettlebell();kb.position.set(0.45,0,-0.9);scene.add(kb);const kb2=kettlebell(0x7a8cff);kb2.position.set(0.7,0,-0.6);kb2.scale.setScalar(0.8);scene.add(kb2);
  const card=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.27),new THREE.MeshLambertMaterial({map:canvasTex(168,108,(c,w,h)=>{c.fillStyle='#222';c.fillRect(0,0,w,h);c.fillStyle='#ffd84d';c.font=`900 24px ${FONT}`;c.fillText('CROSSFIT',12,36);c.fillStyle='#fff';c.font=`700 18px ${FONT}`;c.fillText('3-MONTH PASS',12,70)})}));card.position.set(0.1,1.8,-1.76);scene.add(card);
  ovenSet(scene,2.0,-1.1);
  const D=[dustOn(scene,-1.95,1.2,-0.7,1.1),dustOn(scene,0.3,0.6,-0.6,1.1),dustOn(scene,2.0,1.3,-0.8,1.1)];
  const X=[-1.6,0.0,1.55];const clones=X.map((x,i)=>{const p=mkE();p.position.set(x,0,0.15);scene.add(p);return p});
  const gt=guitar();gt.position.set(-0.32,0.28,0.24);gt.rotation.z=0.45;clones[0].userData.hip.add(gt);
  const db=kettlebell();clones[1].userData.arms[1].add(db);db.position.set(0,-0.75,0);
  const whisk=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.05,0.25,8),lamb(0xcccccc));holdObj(clones[2],1,whisk,-0.65,0.1);
  const TB=['I am a guitarist now!!','Joined a CrossFit gym!!','I will be a baker!!'].map(s=>{const b=bE(s,{fs:60,size:0.0026});scene.add(b);return b});
  const ST=[['Guitar 3 days','#888'],['CrossFit 2 days','#888'],['Baking 4 days','#888']].map(([s])=>{const b=stampSprite(s);scene.add(b);return b});
  const pf=[0,1,2].map(()=>poof(scene));
  // INTJ 책상 장면
  const s2=new THREE.Scene();addLights(s2,{sky:0xd8dcff,ground:0x4a3a40,hemi:1.25,dir:0.8,sun:0xffe2c0,dpos:[3,8,6]});
  intjRoom(s2,{});const Wm=mkW();Wm.position.set(1.9,0,-0.45);Wm.rotation.y=Math.PI*0.72;seatPerson(Wm,0.66);s2.add(Wm);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200),cam2=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const sh=el(`<div class="sheet"><div class="bar">▦ Boyfriend hobby survival.xlsx</div><table>
<tr class="h"><td class="n"></td><td>Hobby</td><td>Lasted</td></tr>
<tr id="r0"><td class="n">1</td><td>Guitar</td><td>3 days</td></tr>
<tr id="r1"><td class="n">2</td><td>CrossFit</td><td>2 days</td></tr>
<tr id="r2"><td class="n">3</td><td>Baking</td><td>4 days</td></tr>
<tr class="avg" id="r3"><td class="n">4</td><td>Average</td><td>3 days</td></tr>
<tr class="me" id="r4"><td class="n">5</td><td id="ta"></td><td id="tb"></td></tr></table></div>`);
  sh.style.top='330px';const RW=[0,1,2,3,4].map(i=>sh.querySelector('#r'+i)),TA=sh.querySelector('#ta'),TBc=sh.querySelector('#tb');
  const ch=chip('Hobby avg: 3 days · Dating: day 500',230);ch.style.fontSize='50px';
  const C1=capAt(2,1),C2=capAt(2,2),C3=capAt(2,3),CUT=C2-0.05,TYP=C3-0.4,CH=C3+1.0;
  ev(2,0.3,'strum',1);ev(2,0.9,'thud',0.6);ev(2,1.5,'beep',0.6);ev(2,1.6,'pop',0.5);
  [0,1,2].forEach(i=>{ev(2,C1+0.1+i*0.55,'pop',0.9);ev(2,C1+0.25+i*0.55,'stamp',0.8)});ev(2,CUT,'swoosh',0.8);
  for(let i=0;i<4;i++)ev(2,CUT+0.3+i*0.25,'key',1);for(let i=0;i<12;i++)ev(2,TYP+i*0.11,'key',1);ev(2,C3+0.95,'sparkle',1);ev(2,CH,'ping',0.8);
  return t=>{
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    if(t<CUT){sh.style.opacity=0;
      clones.forEach((p,i)=>{const gone=C1+0.1+i*0.55;p.visible=t<gone;const u=p.userData;standPose(p);rotZero(p);eFace(p,'grin');
        if(i===0){u.arms[1].rotation.x=-0.75+Math.sin(t*14)*0.25;u.arms[1].rotation.z=0.35;u.arms[0].rotation.x=-1.15;u.arms[0].rotation.z=-0.55;u.hip.position.y=0.8+Math.abs(Math.sin(t*7))*0.05}
        if(i===1){const k=Math.abs(Math.sin(t*5));u.arms[1].rotation.x=-0.2-k*2.6;u.hip.position.y=0.8-k*0.12;u.legs.forEach(l=>l.rotation.x=-k*0.5)}
        if(i===2){u.arms[1].rotation.x=-1.2;u.arms[1].rotation.z=Math.sin(t*16)*0.4;u.arms[0].rotation.x=-1.0;u.head.rotation.z=Math.sin(t*5)*0.1}
        pf[i](t,gone-0.05,X[i],1.2,0.2);
        TB[i].position.set(X[i],2.0+(i===1?0.25:0),0.15);scaleBubble(TB[i],t>0.15+i*0.55&&t<gone?pop((t-0.15-i*0.55)/0.22):0);
        ST[i].position.set(X[i]*0.75+(i===1?0.3:0),1.15+(i===1?-0.4:0),0.5);scaleBubble(ST[i],t>gone+0.12?pop((t-gone-0.12)/0.2):0);ST[i].material.rotation=-0.15;
        setDust(D[i],ease((t-gone)/0.6))});
      camMove(cam,[0,2.0,8.6],[0,1.9,8.0],[0,1.45,-0.5],[0,1.45,-0.5],ease(t/CUT));
      caption(2,t);renderer.render(scene,cam);return}
    // 엑셀
    popEl(sh,t,CUT);sh.style.transform+=' ';
    RW.forEach((rw,i)=>{const t0=CUT+0.25+i*0.25;rw.style.opacity=i<4?(t>t0?1:0):(t>TYP-0.15?1:0)});
    const s1='INTJ (me)',s2t='ongoing · day 500';const n=Math.max(0,Math.floor((t-TYP)/0.11));
    TA.innerHTML=s1.slice(0,Math.min(n,s1.length))+(n<s1.length&&t>TYP?'<span class="cur"></span>':'');
    const n2=n-s1.length;TBc.innerHTML=n2>0?s2t.slice(0,n2)+(n2<s2t.length?'<span class="cur"></span>':''):'';
    if(t>C3+0.95){TBc.style.color='#e2455a';TBc.style.transform=`scale(${1+0.15*Math.max(0,1-(t-C3-0.95)/0.3)})`;TBc.style.display='table-cell'}
    const wu=Wm.userData;wu.arms.forEach(a=>{a.rotation.x=-1.25;a.rotation.z=0});wu.arms[0].rotation.x=-1.25+Math.sin(t*20)*(t>TYP&&t<C3+0.9?0.08:0);
    const tk=ease((t-C3-0.95)/0.35);Wm.rotation.y=Math.PI-tk*(Math.PI+0.55);wFace(Wm,t>C3+1.0?'blush':'flat');
    camMove(cam2,[0.2,1.85,3.4],[0.4,1.8,3.0],[1.5,1.75,-0.6],[1.55,1.72,-0.6],ease((t-CUT)/3));
    caption(2,t);renderer.render(s2,cam2);
  };
};

// ---------- S3: ENFP 삐짐(SNS 증거 4장) → INTJ 코르크보드 → 302호 현관 ----------
S[3]=()=>{
  bgEl.style.background='linear-gradient(#3a3060,#5a4a78)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xffd8ec,ground:0x3a2a40,hemi:1.1,dir:0.6,sun:0xffd0e0,dpos:[3,8,6]});
  enfpRoom(scene,{night:true});windowNight(scene,1.5,2.2,-1.78,1.2,1.0,{});
  bed(scene,0,-0.6,0xff8fc8,1.9);
  const E=mkE();E.position.set(0,0.55,-0.35);seatPerson(E,0.56);scene.add(E);
  const pil=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.38,0.2),smooth(0xffe0ea));pil.position.set(0,0.42,0.24);E.userData.hip.add(pil);
  const rc=glowSprite('rgba(130,150,255,1)',0.9);rc.position.set(0.2,1.15,0.0);scene.add(rc);
  // 증거 카드(DOM)
  const ev4=[
    ['Status message',`<div style="font-size:64px;text-align:center;padding:12px 0">…</div>`,80,260],
    ['Profile pic',`<div class="pic" style="background:linear-gradient(#999,#555);display:flex;align-items:center;justify-content:center;color:#ddd;font-size:34px">B&amp;W</div>`,600,260],
    ['Story',`<div class="pic" style="background:linear-gradient(#5a6b8a,#2e3a55);position:relative"><div style="position:absolute;left:14px;bottom:12px;background:#fff;border-radius:12px;padding:4px 14px;font-size:28px">♪ Sad song</div><div style="position:absolute;inset:0;background:repeating-linear-gradient(100deg,transparent 0 22px,rgba(255,255,255,.25) 22px 24px)"></div></div>`,80,560],
    ['Text to a friend',`<div style="background:#ffe86b;border-radius:20px;padding:12px 20px;display:inline-block">haha it is fine</div>`,600,560]];
  const cards=ev4.map(([h,b,x,y])=>{const c=el(`<div class="evd" style="left:${x}px;top:${y}px"><div class="eh">${h}</div><div class="eb">${b}</div></div>`);return c});
  // 코르크보드 방
  const s2=new THREE.Scene();addLights(s2,{sky:0xd8dcff,ground:0x4a3a40,hemi:1.2,dir:0.8,sun:0xffe2c0,dpos:[2,8,6]});intjRoom(s2,{});
  const pinCv=document.createElement('canvas');pinCv.width=720;pinCv.height=480;const pinT=new THREE.CanvasTexture(pinCv);pinT.colorSpace=THREE.SRGBColorSpace;
  const PN=[[110,110,'Status …'],[600,110,'B&W pic'],[110,380,'Sad song'],[600,380,'haha fine']];
  function drawBoard(k,concl){const c=pinCv.getContext('2d');c.fillStyle='#c79a62';c.fillRect(0,0,720,480);const rr2=rng(8);for(let i=0;i<500;i++){c.fillStyle=`rgba(90,55,25,${0.1+rr2()*0.15})`;c.fillRect(rr2()*720,rr2()*480,3,3)}
    c.strokeStyle='#8a5a2a';c.lineWidth=18;c.strokeRect(0,0,720,480);
    c.strokeStyle='#e2253a';c.lineWidth=5;PN.forEach(([x,y],i)=>{const kk=clamp01(k*4-i);if(kk<=0)return;c.beginPath();c.moveTo(x,y);c.lineTo(x+(360-x)*kk,y+(245-y)*kk);c.stroke()});
    PN.forEach(([x,y,s],i)=>{c.save();c.translate(x,y);c.rotate((i%2?0.06:-0.05));c.fillStyle='#fffdf4';c.fillRect(-95,-55,190,110);c.fillStyle='#ff8fc8';c.fillRect(-95,-55,190,22);c.fillStyle='#333';c.font=`900 30px ${FONT}`;c.textAlign='center';c.fillText(s,0,22);
      c.fillStyle='#e2253a';c.beginPath();c.arc(0,-55,10,0,7);c.fill();c.restore()});
    if(concl>0){c.save();c.translate(360,245);c.scale(concl,concl);c.fillStyle='#ffd84d';c.fillRect(-150,-60,300,120);c.fillStyle='#26307a';c.font=`900 26px ${FONT}`;c.textAlign='center';c.fillText('Conclusion',0,-24);c.font=`900 28px ${FONT}`;c.fillText('Yesterday I was',0,12);c.fillText('on my phone',0,46);c.restore()}
    pinT.needsUpdate=true}
  const board=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.13),new THREE.MeshLambertMaterial({map:pinT}));board.position.set(-0.45,1.5,-0.25);s2.add(board);
  const bfr=new THREE.Mesh(new THREE.BoxGeometry(1.78,1.21,0.05),lamb(0x6a4a2a));bfr.position.set(-0.45,1.5,-0.28);s2.add(bfr);
  for(const sx of[-1,1]){const lg=new THREE.Mesh(new THREE.BoxGeometry(0.05,1.0,0.05),lamb(0x6a4a2a));lg.position.set(-0.45+sx*0.7,0.48,-0.35);lg.rotation.x=0.12;s2.add(lg)}
  const W2=mkW();W2.position.set(0.72,0,-0.05);W2.rotation.y=-Math.PI*0.68;s2.add(W2);
  // 현관(302호)
  const s3=new THREE.Scene();s3.fog=new THREE.Fog(0xd8d4e8,10,30);addLights(s3,{sky:0xfff0d8,ground:0x6a6070,hemi:1.3,dir:0.9,dpos:[2,8,6]});
  niceRoom(s3,{wall:'#e8e2d6',wacc:'rgba(0,0,0,0.04)',pat:'dot',floor:'#b9b2a6',wz:-1.2,wains:0xa8a0b8});
  const fr=new THREE.Mesh(new THREE.BoxGeometry(1.15,2.25,0.08),lamb(0x6a5a50));fr.position.set(0,1.12,-1.16);s3.add(fr);
  const dpiv=new THREE.Group();dpiv.position.set(-0.5,0,-1.1);s3.add(dpiv);const dr=new THREE.Mesh(new THREE.BoxGeometry(1.0,2.1,0.06),lamb(0x7a8a9a));dr.position.set(0.5,1.05,0);dpiv.add(dr);
  const nb=new THREE.Mesh(new THREE.PlaneGeometry(0.3,0.15),new THREE.MeshBasicMaterial({map:canvasTex(120,60,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#333';c.font=`900 40px ${FONT}`;c.textAlign='center';c.fillText('302',w/2,45)})}));nb.position.set(0.5,1.75,0.04);dpiv.add(nb);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(0.04,10,8),lamb(0xd8c070));knob.position.set(0.88,1.0,0.05);dpiv.add(knob);
  const inside=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.1),basic(0xffe0b0));inside.position.set(0,1.05,-1.2);s3.add(inside);
  const mat=new THREE.Mesh(new THREE.PlaneGeometry(1.0,0.55),lamb(0x8a6a4a));mat.rotation.x=-Math.PI/2;mat.position.set(0,0.01,-0.7);s3.add(mat);
  const shoes=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.5,0.3),lamb(0xf4f0ea));shoes.position.set(1.1,0.25,-1.0);s3.add(shoes);
  const ceil=glowSprite('rgba(255,240,200,1)',1.0);ceil.material.opacity=0.5;ceil.position.set(0,2.6,-0.5);s3.add(ceil);
  const E3=mkE();E3.position.set(0.05,0,-1.05);s3.add(E3);
  const W3=mkW();W3.position.set(0.75,0,0.2);W3.rotation.y=-Math.PI*0.78;s3.add(W3);
  const sn=snack();holdObj(W3,1,sn,-0.66,0.12);
  const wb3=bW('Sorry about the phone.',{fs:62,size:0.0022});s3.add(wb3);
  const eb3=bE('…Are you a detective?!',{fs:66,size:0.0025});s3.add(eb3);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200),cam2=new THREE.PerspectiveCamera(50,W/H,0.1,200),cam3=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('Hurt: all social media · Cause: 10 min',230);ch.style.fontSize='44px';
  const C1=capAt(3,1),B0=C1-0.05,CON=C1+2.0,DOOR=C1+2.55,SAY=DOOR+0.35,TAN=SAY+0.95,CH=TAN+0.2;
  [0,1,2,3].forEach(i=>ev(3,0.35+i*0.75,'popup',1));ev(3,0.2,'rain',0.6);ev(3,B0,'swoosh',0.8);[0,1,2,3].forEach(i=>ev(3,B0+0.3+i*0.35,'tick',1.2));ev(3,CON,'stamp',0.9);ev(3,CON+0.05,'sparkle',0.8);
  ev(3,DOOR-0.1,'dingdong',0.9);ev(3,DOOR+0.2,'door',0.8);ev(3,TAN,'boing',0.8);ev(3,CH,'ping',0.7);
  return t=>{
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    if(t<B0){
      cards.forEach((c,i)=>{const t0=0.35+i*0.75;if(t>t0){popEl(c,t,t0,`rotate(${i%2?2:-2}deg) `)}else c.style.opacity=0});
      eFace(E,'pout');E.userData.head.rotation.z=Math.sin(t*1.5)*0.05;E.userData.arms.forEach(a=>a.rotation.x=-1.3);rc.material.opacity=0.6+0.3*Math.sin(t*3);
      cam.position.set(0,2.5,5.4-t*0.05);cam.lookAt(0,2.3,-0.4);caption(3,t);renderer.render(scene,cam);return}
    cards.forEach(c=>c.style.opacity=0);
    if(t<DOOR){drawBoard(clamp01((t-B0-0.25)/1.5),t>CON?pop((t-CON)/0.3):0);
      const wu=W2.userData;wFace(W2,'flat');wGlint(W2,(t-B0)%0.8<0.12);standPose(W2);wu.arms[1].rotation.x=-1.6;wu.arms[1].rotation.z=0.35;wu.arms[0].rotation.x=-0.9;wu.arms[0].rotation.z=-0.3;
      camMove(cam2,[-0.22,1.95,5.4],[-0.22,1.9,4.9],[-0.22,1.55,-0.3],[-0.22,1.55,-0.3],ease((t-B0)/2.5));
      caption(3,t);renderer.render(s2,cam2);return}
    const dk=ease((t-DOOR)/0.45);dpiv.rotation.y=-dk*1.5;
    E3.position.z=-1.05+dk*0.35;eFace(E3,t>TAN?'oh':'pout');standPose(E3);
    if(t>TAN){armUp(E3,0,0.6);armUp(E3,1,0.6);E3.userData.hip.position.y=0.8+hop(t,TAN,TAN+0.3,0.08)}
    wFace(W3,'flat');W3.userData.arms[1].rotation.x=t>SAY-0.2?-1.45:-0.3;
    wb3.position.set(0.55,1.9,0.2);scaleBubble(wb3,t>SAY&&t<TAN+0.1?pop((t-SAY)/0.22):0);
    eb3.position.set(-0.05,2.2,-0.7);scaleBubble(eb3,t>TAN?pop((t-TAN)/0.2):0);
    cam3.position.set(-0.2,1.9,4.6);cam3.lookAt(0.25,1.45,-0.5);
    caption(3,t);renderer.render(s3,cam3);
  };
};

// ---------- S4: 편의점 앞 "예상 구독자 1명. 나." → 고깃집 "제 남자친구 팩폭은, 제가 합니다." ----------
S[4]=()=>{
  const r=rng(5401);
  bgEl.style.background='linear-gradient(#1a2040,#2e3a66)';
  const scene=new THREE.Scene();addLights(scene,{sky:0xcfe8ff,ground:0x3a3a48,hemi:1.15,dir:0.6,sun:0xdfe8ff,dpos:[2,8,6]});
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(0x55596a));gr.rotation.x=-Math.PI/2;gr.position.z=4;scene.add(gr);sidewalk(scene,0.6,40,3.6);
  const st=new THREE.Mesh(new THREE.BoxGeometry(5.6,3.2,0.3),lamb(0xf2f2f2));st.position.set(0,1.6,-1.6);scene.add(st);
  const gw=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.8),new THREE.MeshBasicMaterial({map:canvasTex(420,180,(c,w,h)=>{c.fillStyle='#f6fbff';c.fillRect(0,0,w,h);const cs=['#ff6b6b','#ffd84d','#6bc5ff','#7be38a','#c58bff','#ff9f4d'];
    for(let j=0;j<3;j++){c.fillStyle='#d8dde6';c.fillRect(0,48+j*52,w,6);for(let i=0;i<26;i++){c.fillStyle=cs[(i*7+j)%6];c.fillRect(6+i*16,18+j*52,11,30)}}c.strokeStyle='#bfc6d4';c.lineWidth=6;c.strokeRect(0,0,w,h);for(let i=1;i<4;i++){c.beginPath();c.moveTo(i*w/4,0);c.lineTo(i*w/4,h);c.stroke()}})}));gw.position.set(-0.3,1.25,-1.44);scene.add(gw);
  const glw=glowSprite('rgba(220,240,255,1)',5);glw.position.set(-0.3,1.3,-1.2);glw.material.opacity=0.35;scene.add(glw);
  shopSign(scene,'24H STORE',0,2.75,-1.43,3.2,'#26a05a','#ffffff');
  const band=new THREE.Mesh(new THREE.BoxGeometry(5.6,0.12,0.32),lamb(0x26a05a));band.position.set(0,2.4,-1.45);scene.add(band);
  // 파라솔 테이블
  const tb=table(scene,0,0.35,0.9,0.9,0.72,0xf4f4f4);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,2.2,8),lamb(0xdddddd));pole.position.set(0,1.1,0.35);scene.add(pole);
  const um=new THREE.Mesh(new THREE.ConeGeometry(1.4,0.45,8,1,true),new THREE.MeshLambertMaterial({map:canvasTex(256,64,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#ffffff':'#26a05a';c.fillRect(i*32,0,32,h)}}),side:THREE.DoubleSide}));um.position.set(0,2.35,0.35);scene.add(um);
  const ramen=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.07,0.12,14),lamb(0xe23b3b));ramen.position.set(-0.15,0.81,0.3);scene.add(ramen);const steam=steamPuffs(scene,-0.15,0.9,0.3,3);
  const bm=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.05,0.13,10),lamb(0xffe08a));bm.position.set(0.22,0.81,0.4);scene.add(bm);
  vending(scene,2.4,-1.0,-0.2);streetLamp(scene,-2.7,1.6);
  stool(scene,-0.7,0.4,0x26a05a,0.45);stool(scene,0.7,0.4,0x26a05a,0.45);
  const E=mkE();E.position.set(-0.7,0,0.45);E.rotation.y=Math.PI/2-0.3;seatPerson(E,0.5);scene.add(E);
  const Wm=mkW();Wm.position.set(0.7,0,0.45);Wm.rotation.y=-Math.PI/2+0.35;seatPerson(Wm,0.5);scene.add(Wm);
  const eb=bE('Should I be a YouTuber?!',{fs:64,size:0.0022});scene.add(eb);
  const wb=bW('Expected subscribers: 1. Me.',{fs:64,size:0.0022});scene.add(wb);
  // 고깃집
  const s2=new THREE.Scene();addLights(s2,{sky:0xffe0c0,ground:0x4a3020,hemi:1.25,dir:0.8,sun:0xffd0a0,dpos:[2,8,5]});
  niceRoom(s2,{wall:'#e9c79a',wacc:'rgba(120,60,20,0.08)',pat:'stripe',floor:'#6a4a38',wz:-1.6,wains:0x8a5a3a});
  menuStrips(s2,-1.6,2.3,-1.55,['RIBS','WINGS','FRIES','BEER','COLA','PIE']);
  const poster=new THREE.Mesh(new THREE.PlaneGeometry(0.8,1.0),new THREE.MeshLambertMaterial({map:canvasTex(200,250,(c,w,h)=>{c.fillStyle='#fff4d8';c.fillRect(0,0,w,h);c.fillStyle='#e23b3b';c.font=`900 46px ${FONT}`;c.textAlign='center';c.fillText('ONE',w/2,70);c.fillText('MORE?',w/2,130);c.fillStyle='#3a8a4a';c.fillRect(w/2-14,150,28,80)})}));poster.position.set(1.4,2.2,-1.55);s2.add(poster);
  const tbl=new THREE.Mesh(new THREE.CylinderGeometry(0.75,0.75,0.08,24),lamb(0x8a6040));tbl.position.set(0,0.72,0);s2.add(tbl);const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.3,0.7,12),lamb(0x55555f));leg.position.set(0,0.35,0);s2.add(leg);contact(s2,0,0,0.8);
  const grill=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.06,20),lamb(0x333333));grill.position.set(0,0.79,0);s2.add(grill);
  for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.02,0.07),lamb(0xd98a6a));m.position.set(-0.12+(i%2)*0.2,0.83,-0.08+Math.floor(i/2)*0.16);s2.add(m)}
  const duct=new THREE.Mesh(new THREE.CylinderGeometry(0.18,0.18,1.6,14),lamb(0xc8ccd6));duct.position.set(0,2.9,0);s2.add(duct);const hood=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.38,0.25,14),lamb(0xc8ccd6));hood.position.set(0,2.05,0);s2.add(hood);
  const smk=steamPuffs(s2,0,0.9,0,4);
  [[-0.35,0.45],[0.35,0.45],[0.5,-0.3]].forEach(([x,z])=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.04,0.2,10),new THREE.MeshLambertMaterial({color:0x3fae5a,transparent:true,opacity:0.85}));b.position.set(x,0.86,z);s2.add(b)});
  const cupW=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.03,0.07,10),new THREE.MeshLambertMaterial({color:0xdff4ff,transparent:true,opacity:0.7}));s2.add(cupW);
  const E2=mkE();E2.position.set(-0.48,0,-0.6);E2.rotation.y=0.25;seatPerson(E2,0.5);s2.add(E2);
  const W2=mkW();W2.position.set(0.48,0,-0.6);W2.rotation.y=-0.25;seatPerson(W2,0.5);s2.add(W2);
  const fr=[[-0.95,0.2,Math.PI*0.5,0x8cc9a0],[0.95,0.2,-Math.PI*0.5,0xe0c070]].map(([x,z,ry,c],i)=>{const p=guestPerson(rng(80+i),i);p.position.set(x,0,z);p.rotation.y=ry;seatPerson(p,0.5);s2.add(p);return p});
  const fb=makeBubble('Dude, you are all talk, lol',{bg:'#ffffff',fg:'#333',fs:62,size:0.0021});s2.add(fb);
  const wb2=bW('Nobody roasts my boyfriend but me.',{fs:62,size:0.0019});s2.add(wb2);
  const dots=[0,1].map(()=>{const b=makeBubble('……',{bg:'#e8f4ff',fg:'#3a6a9a',fs:60,size:0.0018});s2.add(b);return b});
  const ice=glowSprite('rgba(170,220,255,1)',1.6);ice.material.blending=THREE.NormalBlending;s2.add(ice);const ice2=ice.clone();ice2.material=ice.material.clone();s2.add(ice2);
  const red=glowSprite('rgba(255,70,90,1)',1.4);s2.add(red);
  const hearts=sprinkleHearts(s2,5,r,{x:-0.48,z:-0.6,w:0.5,col:'#ff4f8b',size:0.005});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200),cam2=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('ENFP roasting rights: INTJ only',230);ch.style.fontSize='48px';
  const C1=capAt(4,1),C2=capAt(4,2),CUT=C1-0.05,FR=C1+0.1,SL=C2-0.05,HE=C2+0.9,CH=C2+1.3;
  ev(4,0.3,'pop',0.7);ev(4,1.7,'pop',0.7);ev(4,2.6,'groan',0.7);ev(4,CUT,'swoosh',0.8);ev(4,FR,'pop',0.7);ev(4,SL,'thud',1.2);ev(4,SL+0.02,'clack',1);ev(4,SL+0.25,'beep',0.4);ev(4,HE,'sparkle',1);ev(4,CH,'ping',0.8);
  return t=>{
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    if(t<CUT){steam(t);
      const eu=E.userData;eFace(E,t>2.4?'frown':'grin');eu.arms[0].rotation.x=t<1.8?-2.4:-0.9;eu.arms[0].rotation.z=t<1.8?-0.3:0;eu.arms[1].rotation.x=-1.0;
      eu.head.rotation.x=t>2.4?0.3:0;eu.hip.rotation.x=t>2.4?0.18:0;
      wFace(Wm,'flat');Wm.userData.arms.forEach(a=>a.rotation.x=-1.0);wGlint(Wm,t>1.6&&t<1.85);
      eb.position.set(-0.35,1.75,0.45);scaleBubble(eb,t>0.25&&t<2.0?pop((t-0.25)/0.22):0);
      wb.position.set(0.35,2.0,0.45);scaleBubble(wb,t>1.6?pop((t-1.6)/0.22):0);
      camMove(cam,[0,2.0,6.4],[0,1.9,5.8],[0,1.45,0],[0,1.45,0],ease(t/CUT));
      caption(4,t);renderer.render(scene,cam);return}
    smk(t);
    const slam=t>SL;
    const wu=W2.userData;wFace(W2,slam?'cold':'flat');wGlint(W2,slam&&t<SL+0.5);
    wu.arms[1].rotation.x=slam?-1.0+Math.max(0,0.5-(t-SL)*3):-1.4;wu.arms[0].rotation.x=-1.0;
    cupW.position.set(0.35,0.8+(slam?0:0.18)+(t>SL-0.25&&!slam?0.1:0),-0.35);
    red.position.set(0.48,1.5,-0.8);red.material.opacity=slam?0.45+0.15*Math.sin(t*20):0;red.visible=slam;
    fr.forEach((p,i)=>{const u=p.userData;if(!slam){u.arms[0].rotation.x=-1.6+Math.sin(t*9+i)*0.2;u.head.rotation.z=Math.sin(t*6+i)*0.1}
      else{u.arms.forEach(a=>a.rotation.x=-0.9);u.head.rotation.z=0;p.position.x=[-0.95,0.95][i]+Math.sin(t*50+i)*(t<SL+0.3?0.01:0)}});
    [ice,ice2].forEach((s,i)=>{s.position.set([-0.95,0.95][i],1.4,[0.2,0.2][i]);s.visible=t>SL+0.3;s.material.opacity=0.55});
    dots.forEach((b,i)=>{b.position.set([-1.0,1.0][i],1.7,[0.2,0.2][i]);scaleBubble(b,t>SL+0.4&&t<SL+1.2?pop((t-SL-0.4)/0.2):0)});
    fb.position.set(-0.55,1.95,0.2);scaleBubble(fb,t>FR&&t<SL?pop((t-FR)/0.22):0);
    eFace(E2,t>HE?'heart':(slam?'oh':'frown'));E2.userData.head.rotation.x=!slam?0.25:0;
    wb2.position.set(0.15,2.1,-0.6);scaleBubble(wb2,slam?pop((t-SL)/0.22):0);
    updHearts(hearts,t,HE,1.9,0.8);
    const shake=slam&&t<SL+0.25?Math.sin(t*90)*0.03:0;
    camMove(cam2,[0+shake,2.3,5.4],[0.1,2.15,4.6],[0,1.45,-0.2],[0.05,1.45,-0.2],ease((t-CUT)/3.5));
    caption(4,t);renderer.render(s2,cam2);
  };
};

// ---------- S5: 무너지는 밤 → 다시 투명인간 4시간 ----------
S[5]=()=>{
  bgEl.style.background='linear-gradient(#0e1230,#1e2450)';
  const failT=canvasTex(420,245,(c,w,h)=>{c.fillStyle='#f4f5fa';c.fillRect(0,0,w,h);c.fillStyle='#26307a';c.fillRect(0,0,w,34);c.fillStyle='#fff';c.font=`700 18px ${FONT}`;c.fillText('Final result notice',12,23);
    c.fillStyle='#e2455a';c.font=`900 64px ${FONT}`;c.textAlign='center';c.fillText('REJECTED',w/2,150);c.fillStyle='#888';c.font=`700 20px ${FONT}`;c.fillText('Unfortunately, not this time…',w/2,195)});
  const scene=new THREE.Scene();addLights(scene,{sky:0x8a94d8,ground:0x201830,hemi:0.85,dir:0.35,sun:0xc8d0ff,dpos:[2,8,6]});
  const R=intjRoom(scene,{dark:true,screen:failT,win:{top:'#06081c',bot:'#141a44'}});R.ck.userData.set(10);
  const glow=glowSprite('rgba(200,210,255,1)',2.2);glow.position.set(1.9,1.3,-1.1);glow.material.opacity=0.5;scene.add(glow);
  // 벽 포스트잇 플랜 A~F 전부 X
  const notes=new THREE.Mesh(new THREE.PlaneGeometry(1.2,0.55),new THREE.MeshLambertMaterial({transparent:true,map:canvasTex(480,220,(c,w,h)=>{['A','B','C','D','E','F'].forEach((s,i)=>{const x=10+(i%3)*158,y=8+Math.floor(i/3)*106;c.fillStyle=['#ffe08a','#ffc8dc','#b8f0c8'][i%3];c.fillRect(x,y,140,96);
    c.fillStyle='#333';c.font=`900 30px ${FONT}`;c.fillText('Plan '+s,x+16,y+56);c.strokeStyle='#e2253a';c.lineWidth=8;c.beginPath();c.moveTo(x+10,y+10);c.lineTo(x+130,y+86);c.moveTo(x+130,y+10);c.lineTo(x+10,y+86);c.stroke()})})}));
  notes.position.set(1.9,2.3,-1.76);scene.add(notes);
  const Wm=mkW();Wm.position.set(1.9,0,-0.45);Wm.rotation.y=Math.PI*0.9;seatPerson(Wm,0.66);scene.add(Wm);
  // 카톡 미니
  const kp=el(`<div class="kphone" style="left:90px;width:560px;top:250px;height:500px"><div class="kscr"><div class="khd"><div class="kav"></div>ENFP ♥</div><div class="kms"></div></div></div>`);
  const ms=kp.querySelector('.kms');const add=(me,txt)=>{const d=document.createElement('div');d.className='krw'+(me?' me':'');d.innerHTML=(me?'':'<div class="kav"></div>')+`<div class="kb">${txt}</div>`;d.style.transform='scale(0)';ms.appendChild(d);return d};
  const m1=add(false,'Did you get the results?'),m2=add(true,'I am fine. Alone tonight.');
  // 현관 안쪽 시점
  const s2=new THREE.Scene();addLights(s2,{sky:0x9aa0d8,ground:0x201830,hemi:0.9,dir:0.4,dpos:[2,8,6]});
  niceRoom(s2,{wall:'#2e3358',wacc:'rgba(255,255,255,0.04)',pat:'stripe',floor:'#5a4a40',wz:-1.4});
  const fr=new THREE.Mesh(new THREE.BoxGeometry(1.15,2.25,0.08),lamb(0x4a3a40));fr.position.set(0,1.12,-1.36);s2.add(fr);
  const hall=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.1),basic(0xfff0c8));hall.position.set(0,1.05,-1.45);s2.add(hall);
  const hg=glowSprite('rgba(255,236,190,1)',3);hg.position.set(0,1.2,-1.0);s2.add(hg);
  const dpiv=new THREE.Group();dpiv.position.set(0.5,0,-1.32);s2.add(dpiv);const dr=new THREE.Mesh(new THREE.BoxGeometry(1.0,2.1,0.06),lamb(0x6a6a80));dr.position.set(-0.5,1.05,0);dpiv.add(dr);
  const shoes=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.6,0.28),lamb(0x3a3d48));shoes.position.set(-1.05,0.3,-1.15);s2.add(shoes);
  const E=mkE();E.position.set(0,0,-1.6);signOn(E);s2.add(E);
  const roll=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.6,14),lamb(0xffc8dc));roll.rotation.z=Math.PI/2;roll.position.set(0,0.3,0.32);E.userData.hip.add(roll);
  // 소파 둘
  const s3=new THREE.Scene();addLights(s3,{sky:0x8a94d8,ground:0x201830,hemi:0.85,dir:0.35,sun:0xc8d0ff,dpos:[2,8,6]});
  const winC=document.createElement('canvas');
  const R3=intjRoom(s3,{dark:true,screen:failT,win:{top:'#06081c',bot:'#141a44'}});
  const lamp=glowSprite('rgba(255,210,150,1)',2.6);lamp.position.set(1.05,1.6,-1.4);lamp.material.opacity=0.6;s3.add(lamp);
  const W3=mkW();W3.position.set(0.8,0,-0.75);seatPerson(W3,0.62);s3.add(W3);
  const E3=mkE();E3.position.set(-0.2,0,-0.75);seatPerson(E3,0.6);signOn(E3);s3.add(E3);
  const bk=blanket();bk.scale.set(1.1,1.0,1.1);W3.userData.hip.add(bk);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200),cam2=new THREE.PerspectiveCamera(50,W/H,0.1,200),cam3=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const clk=chip('PM 10:00',330);clk.style.fontSize='56px';
  const ch=chip('Invisible time: 4 min → 4 hours',230);ch.style.fontSize='48px';
  const C1=capAt(5,1),C2=capAt(5,2),M1=0.9,M2=1.5,DOOR=C1-0.05,SOFA=C1+2.2,LEAN=C2+0.2,CH=C2+1.25;
  ev(5,0.2,'groan',0.4);ev(5,M1,'msgJ',1);ev(5,M2,'msg2',1);ev(5,DOOR,'swoosh',0.6);ev(5,DOOR+0.3,'door',1);ev(5,DOOR+0.9,'steps',0.6);
  ev(5,SOFA,'swoosh',0.5);for(let i=0;i<8;i++)ev(5,SOFA+0.4+i*0.35,'tick',0.5);ev(5,LEAN,'sniff',0.6);ev(5,CH,'ping',0.6);
  return t=>{
    if(t>CH)chipPop(ch,t,CH);else ch.style.opacity=0;
    if(t<DOOR){clk.style.opacity=0;
      const wu=Wm.userData;wFace(Wm,'sad');wu.head.rotation.x=0.35;wu.arms.forEach(a=>a.rotation.x=-1.4);wu.hip.rotation.x=0.15;
      if(t>M1-0.15){popEl(kp,t,M1-0.15)}else kp.style.opacity=0;
      m1.style.transform=`scale(${pop((t-M1)/0.25)})`;m2.style.transform=`scale(${pop((t-M2)/0.25)})`;
      camMove(cam,[0.5,1.95,2.4],[0.65,1.85,2.0],[2.0,1.35,-1.1],[2.0,1.32,-1.1],ease(t/DOOR));
      caption(5,t);renderer.render(scene,cam);return}
    kp.style.opacity=0;
    if(t<SOFA){clk.style.opacity=0;const lt=t-DOOR;dpiv.rotation.y=ease(lt/0.5)*1.4;
      const wk=clamp01((lt-0.6)/1.2);E.position.set(0,0,-1.6+wk*1.3);if(lt>0.6&&lt<1.8)walkPose(E,lt*7,0.35);else standPose(E);eFace(E,'tape');
      E.userData.arms.forEach(a=>{a.rotation.x=-1.2});
      cam2.position.set(0.4,1.8,4.2);cam2.lookAt(0,1.4,-1.0);caption(5,t);renderer.render(s2,cam2);return}
    // 소파: 시간 흐름 + 기대기
    const k=clamp01((t-SOFA-0.3)/(CH-SOFA-0.3));const hr=22+k*4;R3.ck.userData.set(hr);
    clk.textContent=hr<24?`PM ${Math.floor(hr-12)}:${String(Math.floor((hr%1)*60)).padStart(2,'0')}`:`AM ${Math.max(1,Math.floor(hr-24))===0?12:Math.floor(hr-24)}:${String(Math.floor((hr%1)*60)).padStart(2,'0')}`;
    if(hr>=24&&hr<25)clk.textContent=`AM 12:${String(Math.floor((hr%1)*60)).padStart(2,'0')}`;
    popEl(clk,t,SOFA+0.1,'translateX(-50%) ');
    eFace(E3,'tape');const eu=E3.userData;eu.arms.forEach(a=>a.rotation.x=-0.9);
    const lk=ease((t-LEAN)/0.8);const wu=W3.userData;huddle(W3);wu.hip.position.y=0.5;
    wu.hip.rotation.z=lk*0.3;wu.head.rotation.z=lk*0.22;wFace(W3,t>LEAN?'sad':'sad');wTears(W3,t,t>LEAN+0.4);
    bk.visible=true;
    const zk=ease((t-SOFA)/(CH+1-SOFA));
    camMove(cam3,[0.1,1.9,4.6],[0.15,1.75,3.6],[0.12,1.45,-0.8],[0.15,1.4,-0.8],zk);
    caption(5,t);renderer.render(s3,cam3);
  };
};

// ---------- S6: 눈 오는 밤 골목 (질문 엔딩) ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#121735,#28306a 60%,#3e3f7a)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a3068,12,36);addLights(scene,{sky:0x9aa8ff,ground:0x202040,hemi:1.25,dir:0.6,sun:0xd0d8ff});
  const r=rng(5601);stars(scene,160,r,{y0:5,h:20,z:-24,w:60});
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(0xe8eef8));gr.rotation.x=-Math.PI/2;scene.add(gr);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(2.6,60),lamb(0xb8c0d8));road.rotation.x=-Math.PI/2;road.position.set(0,0.005,-10);scene.add(road);
  for(let i=0;i<6;i++){for(const s of[-1,1]){const h=makeHouse(r,{w:2.2,h:2.2});h.position.set(s*2.9,0,-1.5-i*3.2);h.rotation.y=-s*Math.PI/2;scene.add(h);
    const sn=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.12,2.3),lamb(0xffffff));sn.position.set(s*2.9,2.25,-1.5-i*3.2);scene.add(sn)}}
  streetLamp(scene,-1.6,-0.5);streetLamp(scene,1.6,-5);
  const lg1=glowSprite('rgba(255,230,170,1)',2.4);lg1.position.set(-1.6,3.25,-0.5);scene.add(lg1);
  const fl=fairyLights(scene,-2.0,2.0,3.0,-3.0,14);
  tree(scene,-2.2,1.2,0.9,0xffffff);
  const snow=[];for(let i=0;i<160;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.025,6,5),basic(0xffffff));scene.add(s);snow.push({s,x:(r()-0.5)*8,z:-6+r()*9,y0:r()*6,v:0.4+r()*0.4,ph:r()*6})}
  const E=mkE();E.position.set(-0.45,0,0.4);E.rotation.y=0.15;scene.add(E);
  const scarf=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.05,8,20),lamb(0xffd84d));scarf.rotation.x=Math.PI/2;scarf.position.y=0.62;E.userData.hip.add(scarf);
  const Wm=mkW();Wm.position.set(0.5,0,0.45);Wm.rotation.y=-0.15;scene.add(Wm);
  const inf=labelSprite('∞ pts',{fs:80,bg:'#26307a',fg:'#ffd84d',size:0.002,r:22});inf.center.set(0.5,0);inf.position.set(0.55,1.95,0.45);scene.add(inf);
  const hb=makeBubble('♥',{bg:'#ffe0f0',fg:'#e2557a',fs:80,size:0.0034});hb.position.set(-0.45,2.2,0.4);scene.add(hb);
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:96px">Do you know any<br><span style="color:${C_E}">ENFP</span>×<span style="color:${C_W}">INTJ</span><br>couples?</div><div class="end2 out" style="top:850px">Tag them in the comments!</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');const T2=capAt(6,1);
  ev(6,0.1,'pop',0.6);ev(6,0.5,'sparkle',0.6);ev(6,0.55,'ping',0.6);ev(6,T2,'pop',0.6);
  return t=>{
    armUp(E,0,1);E.userData.arms[0].rotation.z=-2.5+Math.sin(t*8)*0.35;eFace(E,'grin');E.userData.hip.position.y=0.8+Math.abs(Math.sin(t*6))*0.05;
    armUp(Wm,1,1);Wm.userData.arms[1].rotation.z=2.6+Math.sin(t*5)*0.2;wFace(Wm,'smileblush');
    snow.forEach(q=>{const y=((q.y0-t*q.v)%6+6)%6;q.s.position.set(q.x+Math.sin(t+q.ph)*0.2,y,q.z)});
    fl.forEach((b,i)=>b.material.opacity=0.7+0.3*Math.sin(t*4+i));
    scaleBubble(inf,pop((t-0.5)/0.3));hb.visible=false;
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    e2.style.transform=`scale(${pop((t-T2)/0.3)})`;e2.style.opacity=clamp01((t-T2)/0.1);
    cam.position.set(0,1.4,5.6-t*0.12);cam.lookAt(0,2.2,0);
    renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
