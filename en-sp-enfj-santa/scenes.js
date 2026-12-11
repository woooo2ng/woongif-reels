// ===== 장면: 온 세상이 ESFJ인데 산타가 온다면? =====
const ENFJB={bg:'#ffe6cc',fg:'#b8541a',fs:70};
function bubN(p,o={}){return bub(p,'ENFJ',{...ENFJB,y:o.y??2.15,size:o.size||0.0024})}
function bubT(p,text,o={}){return bub(p,text,{bg:o.bg||'#ffffff',fg:o.fg||'#2b2b3a',fs:o.fs||66,y:o.y??2.2,x:o.x||0,size:o.size||0.0024})}
function talkBeard(S0,t,on){S0.userData.beard.position.y=-0.03-(on?Math.abs(Math.sin(t*18))*0.018:0)}
function talkMouth(p,t,on){const u=p.userData;if(on){u.mouth.visible=Math.sin(t*22)>-0.3;if(u.flat)u.flat.visible=!u.mouth.visible;u.smile.visible=false}}
function nightSky(){sky('#16204a','#33468a','#8aa2d8')}
function seatInSleigh(sa,sl){sl.add(sa);sa.position.set(0,0.32,-0.15);sitPose(sa);sa.userData.legs.forEach(l=>l.rotation.x=-1.35);sa.userData.arms.forEach(a=>{a.rotation.x=-1.1})}
const NSH=[0xf2a6b8,0x9cc3ec,0xa8dcb4,0xf4cf7a,0xc9b3e6,0xf5b38a,0x8fd3d6,0xe7a0a0];
function makeNb(i,o={}){const p=makeHero({shirt:o.shirt??NSH[i%NSH.length],pants:o.pants??[0x4a5578,0x6a5a48,0x3d4a62][i%3],hair:[0x2a2220,0x4a3426,0x1d1d24,0x6b4a2f][i%4],skin:[0xf3cfae,0xebb995,0xf0c9a5][i%3],long:o.long??(i%2===1)});flatMouth(p);mood(p,'smile');eyesK(p,0.85);return p}
function lookAt2(p,x,z){p.rotation.y=Math.atan2(x-p.position.x,z-p.position.z)}
function clapPose(p,t,ph=0){const u=p.userData;const k=Math.abs(Math.sin(t*13+ph));u.arms[0].rotation.x=-1.25;u.arms[1].rotation.x=-1.25;u.arms[0].rotation.z=-0.55+0.4*k;u.arms[1].rotation.z=0.55-0.4*k}
function cheer(p,t,ph=0){armUp(p,0,1);armUp(p,1,1);p.userData.arms[0].rotation.z=-0.35-0.2*Math.sin(t*10+ph);p.userData.arms[1].rotation.z=0.35+0.2*Math.sin(t*10+ph);p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*8+ph))*0.06}
function sceneLights(scene){return scene.children.filter(o=>o.isLight).map(l=>({l,i:l.intensity}))}
function dimLights(Ls,k){Ls.forEach(q=>q.l.intensity=q.i*k)}
function confetti(scene,n,r,o){const cols=[0xff5a5f,0xffd84d,0x5fd38a,0x5fb0ff,0xff9ad8,0xffffff];const a=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.09,0.05),new THREE.MeshBasicMaterial({color:cols[i%6],side:THREE.DoubleSide}));scene.add(m);m.visible=false;
    a.push({m,x:o.x+(r()-0.5)*o.w,z:o.z+(r()-0.5)*o.d,vx:(r()-0.5)*1.6,vy:2.2+r()*2.4,vz:(r()-0.5)*1.6,ph:r()*6,rs:2+r()*6})}
  return (t,t0)=>{a.forEach(q=>{const d=t-t0;q.m.visible=d>0&&d<6;if(!q.m.visible)return;const y=o.y+q.vy*Math.min(d,0.5)*1.4-Math.max(0,d-0.5)*0.55;
    q.m.position.set(q.x+q.vx*Math.min(d,0.6)+Math.sin(d*3+q.ph)*0.15,Math.max(0.02,y),q.z+q.vz*Math.min(d,0.6));q.m.rotation.set(d*q.rs,d*q.rs*0.7,q.ph)})}}
function textPlane(text,w,h,o={}){const cw=Math.round(w*200),ch=Math.round(h*200);return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({transparent:!!o.tr,side:THREE.DoubleSide,map:canvasTex(cw,ch,(x,W2,H2)=>{if(o.bg){x.fillStyle=o.bg;rr(x,0,0,W2,H2,o.r??30);x.fill()}let fs=o.fs||Math.round(H2*0.55);x.font=`900 ${fs}px "Inter"`;while(x.measureText(text).width>W2*0.9&&fs>8){fs--;x.font=`900 ${fs}px "Inter"`}x.fillStyle=o.fg||'#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(text,W2/2,H2/2+4)})}))}
// 잔칫상
function feastTable(r,w=3.2,d=1.2){const g=new THREE.Group();
  const top=new THREE.Mesh(new THREE.BoxGeometry(w,0.1,d),lamb(0xf6efe4));top.position.y=0.78;g.add(top);
  const cloth=new THREE.Mesh(new THREE.BoxGeometry(w*0.98,0.02,0.36),lamb(0xd8343c));cloth.position.y=0.84;g.add(cloth);
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.76,0.1),lamb(0x8a6a4a));l.position.set(sx*(w/2-0.15),0.38,sz*(d/2-0.12));g.add(l)}
  const dishes=[];const fc=[0xe0a050,0xd85a3a,0x8cc96a,0xf2d06a,0xc9784a,0xf5e6c8];
  for(let i=0;i<9;i++){const dg=new THREE.Group();const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.16,0.05,20),lamb(0xffffff));dg.add(pl);
    const fd=new THREE.Mesh(new THREE.SphereGeometry(0.15,12,8,0,Math.PI*2,0,Math.PI/2),lamb(fc[i%6]));fd.position.y=0.02;fd.scale.y=0.7;dg.add(fd);
    dg.position.set(-w/2+0.35+(i%5)*((w-0.7)/4),0.86,i<5?-0.25:0.25);if(i>=5)dg.position.x+= (w-0.7)/8;g.add(dg);dishes.push(dg)}
  const turkey=new THREE.Mesh(new THREE.SphereGeometry(0.28,16,12),lamb(0xc9784a));turkey.scale.set(1.3,0.8,1);turkey.position.set(0,1.0,0);g.add(turkey);
  for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.3,8),lamb(0xfaf3e0));c.position.set(-1.1+i*0.75,1.0,0.0);g.add(c);const f=glowSprite('rgba(255,200,110,1)',0.35);f.position.set(-1.1+i*0.75,1.2,0);g.add(f)}
  g.userData={dishes,turkey};return g}
function plate(c){const g=new THREE.Group();const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.16,0.05,20),lamb(0xffffff));g.add(pl);const fd=new THREE.Mesh(new THREE.SphereGeometry(0.14,12,8,0,Math.PI*2,0,Math.PI/2),lamb(c));fd.scale.y=0.7;fd.position.y=0.02;g.add(fd);return g}
function chair(){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.08,0.6),lamb(0x9a6a44));s.position.y=0.5;g.add(s);const b=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.7,0.08),lamb(0x9a6a44));b.position.set(0,0.88,-0.28);g.add(b);
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.5,0.06),lamb(0x7a5034));l.position.set(sx*0.25,0.25,sz*0.25);g.add(l)}return g}
// 쿠키·우유
function cookie(){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,0.035,14),lamb(0xd9a35c));g.add(c);for(let i=0;i<3;i++){const ch=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.02,0.03),lamb(0x5a3420));ch.position.set(Math.cos(i*2.1)*0.05,0.02,Math.sin(i*2.1)*0.05);g.add(ch)}return g}
function milk(){const g=new THREE.Group();const gl=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.24,14),new THREE.MeshLambertMaterial({color:0xdfeeff,transparent:true,opacity:0.55}));gl.position.y=0.12;g.add(gl);
  const m=new THREE.Mesh(new THREE.CylinderGeometry(0.064,0.056,0.21,14),lamb(0xffffff));m.position.y=0.11;g.add(m);g.userData.m=m;return g}
function setMilk(g,k){const m=g.userData.m;m.scale.y=Math.max(0.02,k);m.position.y=0.005+0.105*Math.max(0.02,k)}
// 반찬통·귤
const LIDC=[0x5fb0ff,0xff7a8a,0x5fd38a,0xffc94d,0xb38cff];
function banchan(i){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.16,0.3),new THREE.MeshLambertMaterial({color:0xf4f8fb,transparent:true,opacity:0.92}));b.position.y=0.08;g.add(b);
  const f=new THREE.Mesh(new THREE.BoxGeometry(0.38,0.1,0.26),lamb([0xd8443a,0xe8c060,0x7ab85a,0xd87a3a,0x9a5a3a][i%5]));f.position.y=0.07;g.add(f);
  const lid=new THREE.Mesh(new THREE.BoxGeometry(0.44,0.05,0.32),lamb(LIDC[i%5]));lid.position.y=0.18;g.add(lid);return g}
function tangerines(){const g=new THREE.Group();for(let i=0;i<7;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(0.09,12,10),smooth(0xff9a2a));o.position.set(Math.cos(i*0.9)*0.1*(i%3),0.09+Math.floor(i/3)*0.12,Math.sin(i*0.9)*0.1*(i%3));g.add(o)}
  const net=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8),new THREE.MeshBasicMaterial({color:0xd84030,wireframe:true}));net.position.y=0.17;net.scale.y=1.2;g.add(net);return g}
// 선물 몽타주 소품
function sock(){const g=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.34,0.08),lamb(0xd8343c));a.position.y=0.17;g.add(a);const f=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.12,0.08),lamb(0xd8343c));f.position.set(0.05,0.04,0);g.add(f);
  const c=new THREE.Mesh(new THREE.BoxGeometry(0.19,0.08,0.09),lamb(WHITE));c.position.y=0.33;g.add(c);return g}
function workbook(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.56,0.06),lamb(0x3a6ac9));g.add(b);
  const t=new THREE.Mesh(new THREE.PlaneGeometry(0.38,0.5),new THREE.MeshBasicMaterial({map:canvasTex(190,250,(x,w,h)=>{x.fillStyle='#3a6ac9';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='900 38px "Inter"';x.textAlign='center';x.fillText('MATH',w/2,70);x.fillText('BOOK',w/2,115);x.fillStyle='#ffd84d';x.font='900 30px "Inter"';x.fillText('3,000 Qs',w/2,190)})}));t.position.z=0.031;g.add(t);return g}
function potato(){const p=new THREE.Mesh(new THREE.IcosahedronGeometry(0.16,1),lamb(0xb08850));p.scale.set(1.3,0.95,1);return p}
function openBox(col){const g=giftBox(col,0xffffff,0.7);g.userData.lid.visible=false;const inside=new THREE.Mesh(new THREE.PlaneGeometry(0.55,0.55),basic(0x5a2a2a));inside.rotation.x=-Math.PI/2;inside.position.y=0.48;g.add(inside);return g}


// ESFJ편 아이: ISTP편 줄무늬 잠옷 아이와 다르게 — 양갈래 여자아이(하트 잠옷) / 몽타주용 다른 아이들
function makeKid2(o={}){
  const p=makeHero({shirt:o.shirt??0xf7b3c8,pants:o.pants??o.shirt??0xf7b3c8,shoe:0xffffff,hair:o.hair??0x5a3a2a,skin:o.skin??0xf6d3b4,long:false});const u=p.userData;
  u.head.scale.setScalar(1.22);u.head.position.y=0.64;
  if(o.pig!==false){for(const sx of[-1,1]){const pt=new THREE.Mesh(new THREE.SphereGeometry(0.12,32,20),smooth(o.hair??0x5a3a2a));pt.position.set(sx*0.29,0.34,-0.04);pt.scale.set(0.9,1.15,0.9);u.head.add(pt);
    const tie=new THREE.Mesh(new THREE.TorusGeometry(0.045,0.018,10,20),smooth(0xff5a7a));tie.position.set(sx*0.22,0.37,-0.03);tie.rotation.y=Math.PI/2;u.head.add(tie)}}
  if(o.bangs!==false){const fr=new THREE.Mesh(new THREE.SphereGeometry(0.2,40,20,0,Math.PI*2,0,Math.PI*0.3),smooth(o.hair??0x5a3a2a));fr.position.set(0,0.3,0.0);fr.rotation.x=0.7;fr.scale.set(1.12,1,0.85);u.head.add(fr)}
  // 잠옷 무늬(하트·별·물방울 점)
  const dc=o.dot??0xffffff;for(let i=0;i<6;i++){const d=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.07,0.01),basic(dc));d.position.set(-0.16+(i%3)*0.16,0.16+Math.floor(i/3)*0.28,0.165);d.rotation.z=0.785;u.hip.add(d)}
  flatMouth(p);mood(p,'smile');eyesK(p,0.85);p.scale.setScalar(o.s??0.68);return p;
}


// ===================== ENFJ 산타편 전용 =====================
function makeKidN(){return makeKid2({shirt:0x8fd3b0,pants:0x8fd3b0,dot:0xffffff,hair:0x4a3020})}
// 창문 커튼(두 장, 가운데 틈 + 산타 배 볼록)
function makeCurtain(){
  const g=new THREE.Group();const mat=lamb(0xb83a4a),mat2=lamb(0xa03040);
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,2.1,10),lamb(GOLD));rod.rotation.z=Math.PI/2;rod.position.y=3.95;g.add(rod);
  const P=[];for(const s of[-1,1]){const pn=new THREE.Group();g.add(pn);
    for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(0.19,3.9,0.12),i%2?mat2:mat);f.position.set(s*(0.1+i*0.18),1.95,(i%2)*0.06);pn.add(f)}
    const bl=new THREE.Mesh(new THREE.SphereGeometry(0.24,20,16),mat);bl.scale.set(0.9,1.15,0.7);bl.position.set(s*0.12,1.05,0.1);pn.add(bl);bl.visible=false;
    const tie=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.03,8,16),lamb(GOLD));tie.position.set(s*0.88,1.3,0.12);pn.add(tie);
    P.push({pn,bl,s})}
  g.userData.P=P;return g;
}
function setCurtain(c,gap,bulge){c.userData.P.forEach(q=>{q.pn.position.x=q.s*gap*1.4;q.bl.visible=false;q.bl.scale.set(0.9*bulge,1.15*bulge,0.7*bulge)})}
// 아이가 산타 주려고 준비한 것: 쿠키 접시 + 손편지 5장 + 핫팩 + 무릎 보호대
function makeOffer(){
  const g=new THREE.Group();
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.21,0.05,22),lamb(0xffffff));g.add(pl);
  for(let i=0;i<5;i++){const c=cookie();c.position.set(Math.cos(i*1.25)*0.12*(i?1:0),0.04+(i?0:0.03),Math.sin(i*1.25)*0.12*(i?1:0));c.rotation.z=(i%2)*0.2;g.add(c)}
  const lt=new THREE.Group();lt.position.set(0.34,0.0,0.05);g.add(lt);
  for(let i=0;i<5;i++){const e=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.012,0.17),lamb(i%2?0xfff3e0:0xffffff));e.position.y=0.01+i*0.016;e.rotation.y=i*0.12-0.25;lt.add(e)}
  const hrt=textSprite('♥',80,'#ff5a7a',0.0018);hrt.position.set(0,0.12,0);lt.add(hrt);
  const hp=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.03,0.14),new THREE.MeshLambertMaterial({map:canvasTex(200,140,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#ff7a2a';x.font='900 56px "Inter"';x.textAlign='center';x.textBaseline='middle';x.fillText('HEAT',w/2,h/2+3)})}));
  hp.position.set(-0.34,0.02,0.02);g.add(hp);
  const kp=new THREE.Mesh(new THREE.SphereGeometry(0.11,18,12),smooth(0x3a5a9a));kp.scale.set(1,0.55,0.8);kp.position.set(-0.3,0.05,-0.18);g.add(kp);
  g.userData={plate:pl,letters:lt,hotpack:hp,knee:kp};return g;
}
// 곰인형(작년에 갖고 싶다던 선물)
function makeBear(s=1){
  const g=new THREE.Group();const c=0xc98a5a,l=0xf0d2b0;
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,24,18),smooth(c));b.scale.set(1,1.1,0.9);b.position.y=0.22;g.add(b);
  const bl=new THREE.Mesh(new THREE.SphereGeometry(0.13,20,14),smooth(l));bl.scale.set(1,1.1,0.5);bl.position.set(0,0.2,0.15);g.add(bl);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.18,24,18),smooth(c));h.position.y=0.55;g.add(h);
  for(const s2 of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.07,16,12),smooth(c));e.position.set(s2*0.14,0.7,0);g.add(e);
    const ei=new THREE.Mesh(new THREE.SphereGeometry(0.04,12,8),smooth(l));ei.position.set(s2*0.14,0.7,0.04);g.add(ei);
    const ey=new THREE.Mesh(new THREE.SphereGeometry(0.022,10,8),basic(0x1a1a1a));ey.position.set(s2*0.065,0.59,0.16);g.add(ey);
    const ar=new THREE.Mesh(new THREE.SphereGeometry(0.08,14,10),smooth(c));ar.scale.set(0.8,1.4,0.8);ar.position.set(s2*0.22,0.28,0.04);g.add(ar);
    const lg=new THREE.Mesh(new THREE.SphereGeometry(0.09,14,10),smooth(c));lg.scale.set(0.9,0.8,1.3);lg.position.set(s2*0.12,0.05,0.06);g.add(lg)}
  const sn=new THREE.Mesh(new THREE.SphereGeometry(0.07,16,12),smooth(l));sn.scale.set(1.1,0.8,0.8);sn.position.set(0,0.52,0.15);g.add(sn);
  const ns=new THREE.Mesh(new THREE.SphereGeometry(0.025,10,8),basic(0x2a1a1a));ns.position.set(0,0.54,0.21);g.add(ns);
  const bw=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.022,8,16),smooth(0xe2335a));bw.position.set(0,0.4,0.15);bw.scale.set(1.6,0.9,1);g.add(bw);
  g.scale.setScalar(s);return g;
}
function makeTears(p,o={}){const arr=[];for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(0.02,8,6),basic(0x7ec8ff));p.userData.head.add(m);m.visible=false;arr.push({m,s:i%2?1:-1,ph:(i>>1)/5+(i%2)*0.1})}arr.z=o.z??0.25;return arr}
function updTears(arr,t,on){arr.forEach(q=>{const d=(t*1.5+q.ph)%1;q.m.visible=on;q.m.position.set(q.s*(0.1+d*0.05),0.22-d*0.22,arr.z+d*0.04);q.m.scale.setScalar(1-d*0.5)})}
function cryFace(p,t){eyesK(p,0.18);mood(p,'open');p.userData.head.rotation.z=Math.sin(t*9)*0.04}
function kneel(p){const u=p.userData;u.hip.position.y=0.42;u.legs.forEach(l=>l.rotation.x=-1.5)}
function enfjRoom(scene){
  const R=livingRoom(scene,{wall:0xf6e6d6});R.tv.visible=false;R.tvg.visible=false;
  R.tree.position.set(0.5,0,-2.35);R.tree.scale.setScalar(0.9);
  const cur=makeCurtain();cur.position.set(-4.7,0,-2.55);scene.add(cur);R.cur=cur;
  return R;
}
const HIDE=new THREE.Vector3(-4.7,0,-2.98),GIFT=new THREE.Vector3(0.5,0,-1.25),FP=new THREE.Vector3(-2.4,0,-2.7);
function walkTo(p,a,b,k,t,sp=8){p.position.lerpVectors(a,b,ease(k));if(k>0&&k<1){walkPose(p,t*sp,0.45);p.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)}}

// ===== S0 타이틀(B안): 0초 선물 앞 → 걸어가다 멈칫 → 규칙 칩 → '여는 것만 보고 갈까?' → 커튼 뒤로 쏙 =====
S[0]=()=>{
  sky('#2a2238','#4a3a52','#6a5060');
  const scene=roomScene();const Ls=sceneLights(scene);const R=enfjRoom(scene);
  const gift=giftBox(0xe2335a,GOLD,0.8);gift.position.copy(GIFT);gift.rotation.y=0.3;scene.add(gift);
  const gs=sprk(scene,8,rng(77),{x:GIFT.x,y:0.7,z:GIFT.z,w:0.9,h:0.6,d:0.6,col:'#fff7c2',size:0.0016});
  const sa=makeSanta();scene.add(sa);const sb=bubN(sa,{y:2.35,size:0.0019});const tb=bubT(sa,'…?',{y:2.4,size:0.0022});
  const ST=MK('stop'),LK=MK('look'),RU=MK('rule'),HD=MK('hide');
  const ck=chip('Santa Rule #1 · <b>Drop gifts. Leave.</b>',1390);ck.style.fontSize='46px';
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);const tl=title();
  const A0=new THREE.Vector3(-0.05,0,-1.3),STOP=new THREE.Vector3(-0.75,0,-1.5);
  return t=>{updRoom(R,t);dimLights(Ls,0.8);updSprk(gs,t,LK,HD);
    resetP(sa);const u=sa.userData;eyesK(sa,0.75);mood(sa,'smile');
    if(t<ST){walkTo(sa,A0,STOP,t/ST*0.999+0.001,t);sa.rotation.y=-Math.PI/2}
    else if(t<HD){sa.position.copy(STOP);
      if(t<LK){sa.rotation.y=-Math.PI/2;u.hip.position.y=0.8+0.03*Math.sin((t-ST)*30)}
      else{const k=ease((t-LK)/0.22);sa.rotation.y=-Math.PI/2+(Math.PI/2+1.05)*k;eyesW(sa,1.3);u.head.rotation.z=0.12*k;mood(sa,speaking(0,'s1',t)?'open':'flat')}
      if(speaking(0,'s1',t)){u.arms[0].rotation.x=-0.6;u.arms[0].rotation.z=-0.3}}
    else if(t<HD+0.45){walkTo(sa,STOP,HIDE,(t-HD)/0.45,t,12)}
    else{sa.position.copy(HIDE);sa.rotation.y=0;u.head.rotation.y=0.15;eyesW(sa,1.15);mood(sa,'smile')}
    talkBeard(sa,t,speaking(0,'s1',t));
    showB(sb,t,0.15,LK);showB(tb,t,LK+0.1,HD);
    const hid=t>HD+0.4;const sw=t>HD+0.3&&t<HD+0.7?Math.sin((t-HD-0.3)/0.4*Math.PI)*0.12:0;
    setCurtain(R.cur,hid?0.1+0.02*Math.sin(t*3):sw,0);
    chipPop(ck,t,RU);if(t>HD)ck.style.opacity=0;
    if(t<HD){const d=t;cam.position.set(1.7-d*0.05,2.6,3.1-d*0.08);cam.lookAt(-0.25,2.15,-1.4)}
    else if(t<HD+0.45){cam.position.set(-2.0,2.4,2.4);cam.lookAt(-3.2,1.6,-2.2)}
    else{const d=t-HD-0.45;cam.position.set(-4.3-d*0.03,2.2,0.6-d*0.08);cam.lookAt(-4.7,1.85,-2.6)}
    tl(t,t>MK('s1')-0.05);caption(0,t);renderer.render(scene,cam);
  };
};

// ===== S1 (C안) 커튼 뒤 상상: 생각 풍선 3컷 → 산타가 먼저 오열 → '상상만으로 휴지 3장' =====
function kidSVG(v){
  const face=`<circle cx="160" cy="150" r="70" fill="#f6d3b4"/><path d="M90 140 a70 70 0 0 1 140 0 z" fill="#4a3020"/><circle cx="92" cy="105" r="26" fill="#4a3020"/><circle cx="228" cy="105" r="26" fill="#4a3020"/>
   <rect x="110" y="215" width="100" height="70" rx="18" fill="#8fd3b0"/><rect x="120" y="160" width="18" height="8" rx="4" fill="#f2a3a3" opacity=".9"/><rect x="182" y="160" width="18" height="8" rx="4" fill="#f2a3a3" opacity=".9"/>`;
  const eyesOpen=`<rect x="134" y="138" width="9" height="13" fill="#222"/><rect x="177" y="138" width="9" height="13" fill="#222"/>`;
  const eyesHappy=`<path d="M130 146 q8 -10 16 0" stroke="#222" stroke-width="5" fill="none"/><path d="M174 146 q8 -10 16 0" stroke="#222" stroke-width="5" fill="none"/>`;
  const box=`<rect x="200" y="210" width="90" height="70" fill="#e2335a"/><rect x="238" y="210" width="14" height="70" fill="#f2c14e"/><rect x="190" y="190" width="110" height="24" fill="#e2335a" transform="rotate(-18 245 200)"/>`;
  const bear=`<circle cx="160" cy="250" r="38" fill="#c98a5a"/><circle cx="160" cy="210" r="28" fill="#c98a5a"/><circle cx="138" cy="188" r="11" fill="#c98a5a"/><circle cx="182" cy="188" r="11" fill="#c98a5a"/><circle cx="160" cy="218" r="10" fill="#f0d2b0"/>`;
  const tears=`<path d="M136 160 q-6 22 0 40" stroke="#7ec8ff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M184 160 q6 22 0 40" stroke="#7ec8ff" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const sp=`<text x="270" y="90" font-size="44" fill="#ffd84d" font-weight="900">✦</text><text x="30" y="80" font-size="34" fill="#ffd84d" font-weight="900">✦</text>`;
  const body=v===0?face+eyesOpen+`<ellipse cx="160" cy="185" rx="12" ry="15" fill="#7a2a2a"/>`+box+sp
    :v===1?face+eyesHappy+`<path d="M145 180 q15 14 30 0" stroke="#7a2a2a" stroke-width="5" fill="none"/>`+bear+`<text x="250" y="120" font-size="54" fill="#ff5a7a">♥</text>`
    :face+eyesHappy+`<ellipse cx="160" cy="188" rx="14" ry="16" fill="#7a2a2a"/>`+bear+tears;
  return `<svg viewBox="50 55 250 235" width="100%" height="100%">${body}</svg>`;
}
S[1]=()=>{
  sky('#2a2238','#4a3a52','#6a5060');
  const scene=roomScene();const Ls=sceneLights(scene);const R=enfjRoom(scene);
  const sa=makeSanta();scene.add(sa);sa.position.copy(HIDE);const st=makeTears(sa,{z:0.3});
  const TK=MK('think'),PN=MK('panels'),SC=MK('scry'),CK=MK('chip1');
  const cl=document.createElement('div');cl.style.cssText='position:absolute;left:150px;top:200px;width:780px;height:560px;opacity:0';
  cl.innerHTML=`<div style="position:absolute;inset:0;background:#fff;border-radius:46% 54% 48% 52% / 55% 50% 50% 45%;box-shadow:0 18px 40px rgba(0,0,0,.3)"></div>
   <div style="position:absolute;left:96px;top:-26px;width:170px;height:170px;border-radius:50%;background:#fff"></div><div style="position:absolute;left:470px;top:-36px;width:200px;height:200px;border-radius:50%;background:#fff"></div>
   <div style="position:absolute;left:-30px;top:200px;width:160px;height:160px;border-radius:50%;background:#fff"></div><div style="position:absolute;right:-30px;top:220px;width:160px;height:160px;border-radius:50%;background:#fff"></div>
   <div class="pn" style="position:absolute;left:130px;top:40px;width:520px;height:440px"></div>
   <div class="lb" style="position:absolute;left:0;right:0;top:478px;text-align:center;font-weight:900;font-size:46px;color:#b8541a"></div>
   <div style="position:absolute;left:400px;top:600px;width:60px;height:60px;border-radius:50%;background:#fff"></div><div style="position:absolute;left:440px;top:690px;width:36px;height:36px;border-radius:50%;background:#fff"></div>`;
  ui.appendChild(cl);const pn=cl.querySelector('.pn'),lb=cl.querySelector('.lb');
  const LBS=['(Opening it…)','(A teddy bear!!)','("Best Santa ever!!")'];
  const ck=chip('Just imagining it · <b>3 tissues</b>',1400);
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  return t=>{updRoom(R,t);dimLights(Ls,0.72);
    resetP(sa);const u=sa.userData;sa.position.copy(HIDE);sa.rotation.y=0;eyesK(sa,0.35);mood(sa,'smile');
    u.arms.forEach((a,i)=>{a.rotation.x=-0.3-0.12*Math.sin(t*11+i*2);a.rotation.z=(i?0.08:-0.08)});u.head.rotation.x=-0.12;
    const cry=t>SC;if(cry)cryFace(sa,t);updTears(st,t,cry);
    talkBeard(sa,t,speaking(1,'s2',t));
    setCurtain(R.cur,0.12+0.02*Math.sin(t*3),0);
    const k=pop((t-TK)/0.35);cl.style.opacity=clamp01((t-TK)/0.12);cl.style.transform=`scale(${0.5+0.5*k})`;cl.style.transformOrigin='60% 100%';
    let v=0;PN.forEach((x,i)=>{if(t>=x)v=i});if(pn.dataset.v!=v){pn.dataset.v=v;pn.innerHTML=kidSVG(v);lb.textContent=LBS[v]}
    const pk=pop((t-PN[v])/0.25);pn.style.transform=`scale(${0.8+0.2*pk})`;
    chipPop(ck,t,CK);
    cam.position.set(-4.7,2.0,0.35-t*0.06);cam.lookAt(-4.7,1.97,-2.6);
    caption(1,t);renderer.render(scene,cam);
  };
};

// ===== S2 반전: 커튼 틈 시점 → 소파 쪽 패닝 → 눈 두 개 → 아이 공개 → 위아래 분할 속마음 → '문제는,' =====
S[2]=()=>{
  sky('#2a2238','#4a3a52','#6a5060');
  const scene=roomScene();const Ls=sceneLights(scene);const R=enfjRoom(scene);
  const gift=giftBox(0xe2335a,GOLD,0.8);gift.position.set(GIFT.x+0.1,0,GIFT.z+0.1);gift.rotation.y=0.3;scene.add(gift);
  const sa=makeSanta();scene.add(sa);sa.position.copy(HIDE);
  const kid=makeKidN();scene.add(kid);const KP=new THREE.Vector3(1.0,0,3.25);kid.position.copy(KP);
  const off=makeOffer();kid.add(off);off.position.set(0,0.78,0.42);off.scale.setScalar(1.25);
  const sbN=bubN(sa,{y:2.4,size:0.0017}),kbN=bubN(kid,{y:2.25,size:0.0026});
  const sbH=bubT(sa,'Thump thump',{y:2.4,size:0.0016,bg:'#ffe6cc',fg:'#b8541a'}),kbH=bubT(kid,'Thump thump',{y:1.75,size:0.0021,bg:'#ffe6cc',fg:'#b8541a'});[sbN,sbH].forEach(b=>{b.material.depthTest=false;b.renderOrder=9});
  const gl=[-1,1].map(s=>{const g=glowSprite('rgba(255,245,200,1)',0.35);scene.add(g);g.userData.s=s;return g});
  const PN=MK('pan'),GL=MK('glint'),RV=MK('reveal'),SP=MK('split'),CK=MK('chip2'),N3=MK('n3');
  const ck=chip('Santa: <b>waiting</b> · Kid: <b>waiting</b>',1400);ck.style.fontSize='46px';
  const lab=document.createElement('div');lab.style.cssText='position:absolute;left:0;right:0;top:958px;height:8px;background:#fff;opacity:0';ui.appendChild(lab);
  const tagA=document.createElement('div');tagA.className='clock';tagA.style.cssText+='top:830px;left:300px;font-size:40px;padding:6px 22px';tagA.textContent='Behind the curtain';ui.appendChild(tagA);
  const tagB=document.createElement('div');tagB.className='clock';tagB.style.cssText+='top:990px;left:300px;font-size:40px;padding:6px 22px';tagB.textContent='Behind the couch';ui.appendChild(tagB);
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200),camA=new THREE.PerspectiveCamera(40,W/(H/2),0.1,200),camB=new THREE.PerspectiveCamera(40,W/(H/2),0.1,200);
  return t=>{updRoom(R,t);dimLights(Ls,0.72);
    resetP(sa);const u=sa.userData;sa.position.copy(HIDE);sa.rotation.y=0;eyesK(sa,0.8);mood(sa,'smile');
    setCurtain(R.cur,(t>MK('split')?0.17:0.1)+0.02*Math.sin(t*3),1);
    resetP(kid);const k=kid.userData;
    const split=t>SP;
    if(!split&&t<RV){kid.position.set(KP.x,0.22,KP.z);kid.rotation.y=Math.PI;eyesW(kid,1.3);off.visible=false}
    else{kid.position.copy(KP);kid.rotation.y=0;sitPose(kid);k.legs.forEach(l=>l.rotation.x=-1.2);k.hip.position.y=0.42;k.arms.forEach(a=>{a.rotation.x=-1.0;a.rotation.z=0});off.visible=true;off.position.set(0,0.62,0.42);
      eyesK(kid,speaking(2,'k1',t)?0.9:0.4+0.4*Math.abs(Math.sin(t*1.5)));mood(kid,'smile');k.head.rotation.x=-0.1}
    if(split){u.arms.forEach((a,i)=>{a.rotation.x=-0.3-0.12*Math.sin(t*11+i*2);a.rotation.z=(i?0.08:-0.08)});eyesK(sa,speaking(2,'s3',t)?1.0:0.35)}
    talkBeard(sa,t,speaking(2,'s3',t));if(speaking(2,'k1',t)){k.mouth.visible=Math.sin(t*20)>0;k.smile.visible=!k.mouth.visible}
    // 눈 반짝(소파 위)
    gl.forEach(g=>{const on=t>GL&&t<RV;g.visible=on;const hp=new THREE.Vector3(g.userData.s*0.09,0.25,0.26).applyMatrix4(k.head.matrixWorld);kid.updateMatrixWorld(true);g.position.copy(hp);const s=0.35*(on?0.6+0.6*Math.abs(Math.sin((t-GL)*6)):0);g.scale.set(s,s,1)});
    showB(kbN,t,RV+0.1,SP);showB(sbN,t,N3+0.9);showB(sbH,t,SP+0.2,N3+0.8);showB(kbH,t,SP+0.2,RV+100);if(t>N3+0.8)scaleBubble(kbH,0);
    chipPop(ck,t,CK);if(t>N3-0.1)ck.style.opacity=0;
    const tg=split?1:0;lab.style.opacity=tg;tagA.style.opacity=tg;tagB.style.opacity=tg;
    if(!split){
      renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);
      if(t<RV){const p=ease((t-PN)/1.2);const look=new THREE.Vector3().lerpVectors(new THREE.Vector3(GIFT.x,0.6,GIFT.z),new THREE.Vector3(KP.x,1.25,KP.z-0.3),p);
        cam.position.set(-4.55,1.9,-2.25);cam.lookAt(look);const z=ease((t-GL)/0.6);cam.fov=46-18*z;cam.updateProjectionMatrix()}
      else{cam.fov=46;cam.updateProjectionMatrix();const d=t-RV;cam.position.set(1.9,1.75,5.6-d*0.2);cam.lookAt(1.0,1.2,3.2)}
      caption(2,t);renderer.render(scene,cam);return}
    renderer.setScissorTest(true);
    camA.position.set(-4.7,2.05,-0.25);camA.lookAt(-4.7,2.15,-2.7);
    camB.position.set(1.25,1.3,5.3);camB.lookAt(1.0,1.42,3.25);
    renderer.setViewport(0,H/2,W,H/2);renderer.setScissor(0,H/2,W,H/2);renderer.render(scene,camA);
    renderer.setViewport(0,0,W,H/2);renderer.setScissor(0,0,W,H/2);renderer.render(scene,camB);
    renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);caption(2,t);
  };
};

// ===== S3 메모 전쟁: 쿠키 접시 밀기 ↔ 선물 밀기 → 포스트잇 폭주 → 날 밝아짐 =====
S[3]=()=>{
  sky('#2a2238','#4a3a52','#6a5060');
  const scene=roomScene();const Ls=sceneLights(scene);const R=enfjRoom(scene);const r=rng(4303);
  const gift=giftBox(0xe2335a,GOLD,0.8);scene.add(gift);
  const off=makeOffer();scene.add(off);off.scale.setScalar(1.3);
  const sa=makeSanta();scene.add(sa);const kid=makeKidN();scene.add(kid);
  const PU=MK('push'),MM=MK('memo'),DW=MK('dawn'),CK=MK('chip3');
  // 바닥 포스트잇(3D)
  const COLS=['#fff27a','#ffc2d6','#bff0c8','#c8e0ff','#ffd8a8'];
  const notes=MM.map((x,i)=>{const c=COLS[i%5];const m=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.42),new THREE.MeshLambertMaterial({map:canvasTex(120,120,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,0,w,14);g.fillStyle='#e2335a';g.font='900 54px "Inter"';g.textAlign='center';g.textBaseline='middle';g.fillText(i%3?'♥':'!!',w/2,h/2+6)}),side:THREE.DoubleSide}));
    m.rotation.x=-Math.PI/2;m.rotation.z=(r()-0.5)*1.2;const a=r()*Math.PI*2,rad=0.5+r()*1.9;m.position.set(-0.05+Math.cos(a)*rad*1.1,0.02+i*0.0015,0.0+Math.sin(a)*rad*0.8);scene.add(m);return m});
  // 큰 메모(DOM, 읽히게)
  const TXTS=[['You worked\nso hard ♡','#fff27a',-6],['Open it ♡','#ffc2d6',5],['Eat before\nit gets cold!!','#bff0c8',-4],['You wanted this\nlast year, right?!','#c8e0ff',6],['Stick on the\nheat pack!!','#ffd8a8',-7],['Seriously,\nopen it!!','#fff27a',4]];
  const POS=[[70,400],[560,450],[90,700],[530,760],[70,1000],[560,1020]];
  const big=TXTS.map(([s,c,rot],i)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;left:${POS[i][0]}px;top:${POS[i][1]}px;width:460px;min-height:190px;padding:26px 28px;box-sizing:border-box;background:${c};box-shadow:0 14px 30px rgba(0,0,0,.28);font-weight:900;font-size:52px;line-height:1.25;color:#3a2a2a;white-space:pre-line;text-align:center;display:flex;align-items:center;justify-content:center;opacity:0;letter-spacing:-1px`;d.textContent=s;d.dataset.r=rot;ui.appendChild(d);return d});
  const who=['k','s','k','s','k','s'];
  const ck0=chip('AM 4:00 · Opened <b>0</b>');const ck=chip('Notes <b>0</b> · Opened <b>0</b> · Sunrise in <b>10 min</b>');ck.style.fontSize='38px';
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  const plateP=[[-0.6,1.7],[-0.6,0.5],[-0.6,0.5],[-0.6,-0.5],[-0.6,-0.5]],giftP=[[0.6,-1.4],[0.6,-1.4],[0.6,-0.2],[0.6,-0.2],[0.6,0.9]];
  return t=>{updRoom(R,t);const dk=ease((t-DW)/2.0);dimLights(Ls,0.72+0.4*dk);
    sky(mixc('#2a2238','#ffb48a',dk),mixc('#4a3a52','#ffd6b0',dk),mixc('#6a5060','#fff0d8',dk));
    // 접시는 push 0,2 / 선물은 1,3 에서만 움직임
    const pp=[[-0.6,1.7]];const gp=[[0.6,-1.4]];
    const pk=(i)=>ease(clamp01((t-PU[i])/0.3));
    const pz=1.7-1.2*pk(0)-1.0*pk(2),gz=-1.4+1.2*pk(1)+1.1*pk(3);
    off.position.set(-0.6,0.03,pz);gift.position.set(0.6,0,gz);gift.rotation.y=0.3;
    // 아이: 0,2에 쏙 나와 밀고 쏙 / 산타: 1,3
    const dart=(p,i,from,to)=>{const d=t-PU[i]+0.25;if(d<0||d>0.95){p.visible=false;return}p.visible=true;resetP(p);
      const k1=d<0.3?ease(d/0.3):d<0.6?1:1-ease((d-0.6)/0.35);p.position.lerpVectors(from,to,k1);p.rotation.y=Math.atan2(to.x-from.x,to.z-from.z)*(d<0.6?1:1)+(d>0.6?Math.PI:0);walkPose(p,t*14,0.6);
      if(d>0.25&&d<0.6){p.userData.arms.forEach(a=>a.rotation.x=-1.4)}};
    let kv=false,sv=false;
    for(const i of[0,2]){const d=t-PU[i]+0.25;if(d>=0&&d<=0.95){dart(kid,i,new THREE.Vector3(-0.6,0,3.3),new THREE.Vector3(-0.6,0,(i?0.5:1.7)+0.55));kv=true}}
    for(const i of[1,3]){const d=t-PU[i]+0.25;if(d>=0&&d<=0.95){dart(sa,i,new THREE.Vector3(-3.6,0,-2.4),new THREE.Vector3(0.6,0,(i===1?-1.4:-0.2)-0.75));sv=true}}
    kid.visible=kv;sa.visible=sv;if(sv)mood(sa,'smile');if(kv)mood(kid,'smile');
    // 포스트잇
    const nm=MM.filter(x=>t>x).length;notes.forEach((m,i)=>{const k=t>MM[i]?pop((t-MM[i])/0.2):0;m.visible=k>0.01;m.scale.setScalar(Math.max(0.01,k))});
    big.forEach((d,i)=>{const t0=MM[i];const k=t>t0?pop((t-t0)/0.22):0;const fade=t>5.6?1-clamp01((t-5.6)/0.3):1;d.style.opacity=t>t0?fade:0;d.style.transform=`rotate(${d.dataset.r}deg) scale(${0.6+0.4*k})`});
    const total=t<MM[MM.length-1]?Math.round(nm*52/MM.length):52;
    chipPop(ck0,t,0.15);if(t>CK-0.1)ck0.style.opacity=0;chipSet(ck,`Notes <b>${total}</b> · Opened <b>0</b> · Sunrise in <b>10 min</b>`);chipPop(ck,t,CK);
    const d=t;cam.position.set(0.2+d*0.02,7.6+d*0.06,4.4+d*0.05);cam.lookAt(0.0,0,-0.15);
    caption(3,t);renderer.render(scene,cam);
  };
};

// ===== S4 동시에 튀어나와 서로 내밀기 → 정적 → 서로 받아서 쿠키·곰인형 → 아이/산타 오열 =====
function holdAt(p,obj,x,y,z){p.updateMatrixWorld(true);obj.position.copy(new THREE.Vector3(x,y,z).applyMatrix4(p.matrixWorld))}
S[4]=()=>{
  sky('#ffb48a','#ffd6b0','#fff0d8');
  const scene=roomScene();const R=enfjRoom(scene);R.sofa.visible=false;
  const gift=giftBox(0xe2335a,GOLD,0.6);scene.add(gift);const bear=makeBear(1.0);scene.add(bear);
  const off=makeOffer();scene.add(off);off.scale.setScalar(1.1);
  const ck1=cookie();ck1.scale.setScalar(1.3);scene.add(ck1);
  const sa=makeSanta();scene.add(sa);const kid=makeKidN();scene.add(kid);
  const st=makeTears(sa,{z:0.3}),kt=makeTears(kid);
  const sx=bubT(sa,'!!',{y:2.4,size:0.0022,bg:'#fff3b0',fg:'#a35a00'}),kx=bubT(kid,'!!',{y:2.3,size:0.0032,bg:'#fff3b0',fg:'#a35a00'});
  const JP=MK('jump'),FZ=MK('freeze'),OP=MK('open'),BR=MK('bear'),K3=MK('k3'),S5=MK('s5'),CR=MK('cry'),CK=MK('chip4');
  const ck=chip('Happy tears <b>×2</b> · Tissues <b>1 box</b>');
  const SA=new THREE.Vector3(-0.7,0,0.25),KD=new THREE.Vector3(0.55,0,0.3);
  const S0=new THREE.Vector3(-3.6,0,-1.6),K0=new THREE.Vector3(3.0,0,1.6);
  const SROT=0.95,KROT=-0.95;
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  return t=>{updRoom(R,t);setCurtain(R.cur,0,0);
    resetP(sa);resetP(kid);const u=sa.userData,k=kid.userData;
    // 달려 나오기
    const jk=clamp01((t-JP)/0.6);sa.position.lerpVectors(S0,SA,ease(jk));kid.position.lerpVectors(K0,KD,ease(jk));
    if(jk<1){walkPose(sa,t*15,0.6);walkPose(kid,t*15,0.6);sa.rotation.y=Math.atan2(SA.x-S0.x,SA.z-S0.z);kid.rotation.y=Math.atan2(KD.x-K0.x,KD.z-K0.z)}
    else{sa.rotation.y=SROT;kid.rotation.y=KROT}
    eyesK(sa,0.9);eyesK(kid,0.9);mood(sa,'smile');mood(kid,'smile');
    const swap=ease(clamp01((t-OP)/0.35));
    // 내밀기(달리는 동안부터 두 손으로)
    if(t<OP+0.35){const ext=t<FZ?0.55:0.62;
      u.arms.forEach((a,i)=>{a.rotation.x=-1.35;a.rotation.z=i?-0.25:0.25});k.arms.forEach((a,i)=>{a.rotation.x=-1.3;a.rotation.z=i?-0.3:0.3})}
    if(t>JP+0.2&&t<FZ){mood(sa,'open');mood(kid,'open');eyesW(sa,1.1);eyesW(kid,1.1)}
    if(t>=FZ&&t<OP){eyesW(sa,1.45);eyesW(kid,1.45);mood(sa,'flat');mood(kid,'flat')}
    showB(sx,t,FZ,OP);showB(kx,t,FZ,OP);
    // 들고 있는 위치(손 앞)
    const gS=new THREE.Vector3(),gK=new THREE.Vector3(),pS=new THREE.Vector3(),pK=new THREE.Vector3();
    sa.updateMatrixWorld(true);kid.updateMatrixWorld(true);
    gS.copy(new THREE.Vector3(0,1.02,0.62).applyMatrix4(sa.matrixWorld));pS.copy(new THREE.Vector3(0,1.25,0.6).applyMatrix4(sa.matrixWorld));
    gK.copy(new THREE.Vector3(0,0.78,0.62).applyMatrix4(kid.matrixWorld));pK.copy(new THREE.Vector3(0,1.0,0.6).applyMatrix4(kid.matrixWorld));
    // 선물: 산타 손 → 아이 손 → (곰인형 나오면) 아이 뒤 바닥
    gift.visible=true;gift.rotation.y=kid.rotation.y;
    if(t<BR+0.15){gift.position.lerpVectors(gS,gK,swap);gift.rotation.y=(1-swap)*sa.rotation.y+swap*kid.rotation.y}
    else{const fl=new THREE.Vector3(0.25,0,-0.55).applyMatrix4(kid.matrixWorld);fl.y=0;gift.position.copy(fl)}
    const lid=gift.userData.lid;const lk=ease(clamp01((t-OP-0.4)/0.35));lid.position.set(0.75*lk,0.5-0.5*lk+0.25*Math.sin(lk*Math.PI),0);lid.rotation.z=-1.2*lk;
    // 쿠키 접시: 아이 손 → 산타 손
    off.position.lerpVectors(pK,pS,swap);off.rotation.y=(1-swap)*kid.rotation.y+swap*sa.rotation.y;off.rotation.x=0;
    // 쿠키 한 입
    ck1.visible=t>OP+0.35&&t<BR+1.2;if(ck1.visible){const ck=ease(clamp01((t-OP-0.35)/0.3));const mouth=new THREE.Vector3(0,0.15,0.34).applyMatrix4(u.head.matrixWorld);ck1.position.lerpVectors(pS,mouth,ck);ck1.rotation.x=1.2*ck;ck1.scale.setScalar(1.3*(t>OP+0.75?Math.max(0.3,1-(t-OP-0.75)*0.8):1));
      u.arms[1].rotation.x=-1.35-1.0*ck;mood(sa,'open')}
    // 곰인형: 상자에서 튀어나와 아이 품으로
    const bk=t>BR?pop((t-BR)/0.3):0;bear.visible=bk>0.01;
    if(bear.visible){const hug=new THREE.Vector3(0,0.82,0.34).applyMatrix4(kid.matrixWorld);bear.position.copy(hug);bear.position.y-=0.32;bear.rotation.y=kid.rotation.y;bear.scale.setScalar(0.75*bk);
      k.arms.forEach((a,i)=>{a.rotation.x=-1.15;a.rotation.z=i?-0.55:0.55})}
    if(t>OP+0.35&&t<BR){k.arms.forEach((a,i)=>{a.rotation.x=-1.3;a.rotation.z=i?-0.3:0.3});eyesW(kid,1.2)}
    if(t>OP+0.35){u.arms[0].rotation.x=-1.3;u.arms[0].rotation.z=0.25}
    const scry=t>S5-0.1,kcry=t>K3;
    if(kcry)cryFace(kid,t);if(scry)cryFace(sa,t);
    talkBeard(sa,t,speaking(4,'s5',t)||speaking(4,'s4',t));
    updTears(st,t,scry);updTears(kt,t,kcry);
    chipPop(ck,t,CK);
    // 카메라
    if(t<FZ){cam.position.set(-0.1,2.5,6.6);cam.lookAt(-0.1,1.3,0.0)}
    else if(t<K3){const d=t-FZ;cam.position.set(-0.05,2.1,4.4-d*0.15);cam.lookAt(-0.05,1.25,0.3)}
    else if(t<S5){const d=t-K3;const f=new THREE.Vector3(Math.sin(-0.25),0,Math.cos(-0.25));cam.position.set(KD.x+f.x*1.95-d*0.02,1.35,KD.z+f.z*1.95);cam.lookAt(KD.x-0.1,0.9,KD.z)}
    else if(t<CR){const d=t-S5;const f=new THREE.Vector3(Math.sin(SROT),0,Math.cos(SROT));cam.position.set(SA.x+f.x*2.0,2.15,SA.z+f.z*2.0-d*0.04);cam.lookAt(SA.x,1.75,SA.z)}
    else{const d=t-CR;cam.position.set(-0.05,2.3+d*0.08,4.0+d*0.35);cam.lookAt(-0.05,1.25,0.3)}
    caption(4,t);renderer.render(scene,cam);
  };
};

// ===== S5 엔딩: 이륙 '두고만 간다!!' → 걱정 카톡 폭탄 → '…썰매, 돌려.' → 유턴 → 엔딩 카드 =====
S[5]=()=>{
  const scene=nightScene();const r=rng(4501);snowGround(scene,0xf4f7ff);
  scene.children.filter(o=>o.isLight).forEach(l=>l.intensity*=1.25);
  const house=makeXHouse(r,{w:3.4,h:2.4,wall:0xf6dcc4,roof:0x8a3a3a});scene.add(house);
  for(const [x,z] of[[-6,-3],[6.5,-4],[-9,-8],[9,-9]]){const h=makeXHouse(r,{w:2.8,h:2.0});h.position.set(x,0,z);scene.add(h)}
  for(const [x,z] of[[-3.2,1.5],[3.4,1.2]]){const tr=xmasTree(0.8,{snow:true,lights:false,seed:x});tr.position.set(x,0,z);scene.add(tr)}
  const sl=makeSleigh();scene.add(sl);
  const deer=[[-0.4,2.4],[0.4,2.4],[-0.4,3.9],[0.4,3.9]].map(([x,z])=>{const d=makeDeer();d.position.set(x,0,z);d.scale.setScalar(0.8);sl.add(d);return d});
  const sa=makeSanta();seatInSleigh(sa,sl);const st=makeTears(sa,{z:0.3});
  const phone=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.3,0.03),lamb(0x1d1d22));sa.userData.arms[1].add(phone);phone.position.set(0,-0.66,0.08);phone.rotation.x=-0.4;
  const kid=makeKidN();scene.add(kid);kid.position.set(0.6,0,1.9);const kb=bubN(kid,{y:2.3,size:0.0034});
  const clouds=[];for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),smooth(0xffffff));c.scale.set(2.2,0.8,1.2);c.visible=false;scene.add(c);clouds.push({c,x:(r()-0.5)*30,y:22+r()*10,z:-8-r()*20})}
  // 카톡
  const ph=document.createElement('div');ph.className='phone';ph.style.top='170px';ph.style.height='900px';ph.style.left='170px';ph.style.width='740px';
  ph.innerHTML=`<div class="screen" style="background:#b9d3e8"><div class="sbar"><span>7:42</span><span>▮▮▮ 81%</span></div><div class="head">Lily ♡</div><div class="msgs"></div></div>`;ui.appendChild(ph);const msgs=ph.querySelector('.msgs');
  const M5=['Santa, are you getting home okay?? T_T','It\'s freezing out there!\nDid you stick on the heat pack??','If your knees hurt,\ntext me right away!!','Did the reindeer eat?'];
  const AV='<div class="av" style="background:#ffc49a;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:30px">L</div>';
  const rows=M5.map(s=>{const d=document.createElement('div');d.className='row';d.innerHTML=`${AV}<div class="b" style="white-space:pre-line">${s}</div>`;d.style.display='none';msgs.appendChild(d);return d});
  const prow=document.createElement('div');prow.className='row';prow.style.display='none';
  prow.innerHTML=`${AV}<div style="width:330px;height:250px;border-radius:26px;overflow:hidden;background:linear-gradient(#ffe6cc,#ffc2d6);position:relative;box-shadow:0 2px 8px rgba(0,0,0,.12)">
   <svg viewBox="0 0 330 250" width="330" height="250"><circle cx="110" cy="120" r="52" fill="#f6d3b4"/><path d="M58 112 a52 52 0 0 1 104 0 z" fill="#4a3020"/><circle cx="92" cy="125" r="6" fill="#222"/><circle cx="128" cy="125" r="6" fill="#222"/><path d="M96 145 q14 12 28 0" stroke="#7a2a2a" stroke-width="5" fill="none"/>
   <circle cx="232" cy="118" r="50" fill="#f3cfae"/><path d="M182 128 q50 90 100 0 z" fill="#fff"/><path d="M186 102 l46 -70 l46 70 z" fill="#d8343c"/><rect x="182" y="96" width="100" height="16" rx="8" fill="#fff"/><circle cx="216" cy="118" r="6" fill="#222"/><circle cx="248" cy="118" r="6" fill="#222"/>
   <text x="165" y="232" font-size="40" text-anchor="middle" fill="#e2335a" font-weight="900">♥</text></svg></div>`;msgs.appendChild(prow);
  const ck=chip('Delivered <b>1</b> / 2 billion · U-turns <b>1</b>');
  const dim=document.createElement('div');dim.className='fl';dim.style.background='rgba(40,24,30,1)';ui.appendChild(dim);
  const e0=document.createElement('div');e0.className='end0';e0.textContent='Christmas Special';ui.appendChild(e0);
  const e1=document.createElement('div');e1.className='end1 out';e1.textContent='Which type is next?';ui.appendChild(e1);
  const e2=document.createElement('div');e2.className='end2 out';e2.textContent='Tell us in the comments.';ui.appendChild(e2);
  const DG=MK('ding'),TY=MK('teary'),S7=MK('s7'),TU=MK('turn'),CK=MK('chip5'),CD=MK('card');
  const speed=[];for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.03,1.2),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.7}));scene.add(m);m.visible=false;speed.push(m)}
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,300);
  return t=>{
    sky('#ffb89a','#ffdcc0','#fff3e2');twinkle(house.userData.bulbs,t);
    const air=t>0.3&&t<TU+1.6;const back=t>TU+0.9;
    deer.forEach((d,i)=>gallop(d,t,i,air?1:0.1));
    resetP(sa);const u=sa.userData;sitPose(sa);u.legs.forEach(l=>l.rotation.x=-1.35);u.arms.forEach(a=>a.rotation.x=-1.1);eyesK(sa,0.7);mood(sa,'smile');
    phone.visible=t>DG[0]-0.2&&t<TY+0.4;
    // 썰매 위치
    if(t<DG[0]-0.3){const k=ease((t-0.3)/2.4);sl.position.set(-1.0+6*k,0.2+14*k*k,4.0-6*k);sl.rotation.set(-0.25*Math.min(1,k*3),0.5,0);if(t<2.0){wave(sa,t,1)}}
    else if(t<TU){sl.position.set(0,24,-10);sl.rotation.set(-0.05,0.5,0)}
    else if(!back){const k=ease((t-TU)/0.9);sl.position.set(0,24,-10);sl.rotation.set(-0.05,0.5+Math.PI*k,-0.6*Math.sin(k*Math.PI))}
    else{const k=ease((t-TU-0.9)/1.6);sl.position.set(6.0-7.2*k,14*(1-k)*(1-k)+0.0,-2.0+4.8*k);sl.rotation.set(0,-2.2+0.8*k,0)}
    if(t>DG[0]-0.2&&t<TY){u.arms[1].rotation.x=-1.4;u.head.rotation.x=0.35;eyesK(sa,0.9)}
    if(t>TY&&t<TU+0.9){eyesK(sa,0.35);updTears(st,t,true);mood(sa,'flat');u.head.rotation.x=0.1}else updTears(st,t,false);
    if(back){const lk=ease((t-TU-0.9-1.2)/0.5);mood(sa,'smile');eyesK(sa,0.4);u.legs.forEach(l=>l.rotation.x=-1.35*(1-lk));u.hip.position.y=0.56+0.24*lk;sa.position.set(0,0.32+0.45*lk,-0.15);sa.rotation.y=1.55*lk;wave(sa,t,1);wave(sa,t,0,1);phone.visible=false}else{sa.position.set(0,0.32,-0.15);sa.rotation.y=0}
    talkBeard(sa,t,speaking(5,'s6',t)||speaking(5,'s7',t));
    // 아이(마지막에 현관 앞)
    resetP(kid);kid.visible=back;if(back){wave(kid,t,1);wave(kid,t,0,1);mood(kid,'smile');eyesK(kid,0.4)}showB(kb,t,TU+1.2,CD);
    // 구름·속도선(하늘 장면)
    const sky2=t>DG[0]-0.3&&t<TU+0.9;clouds.forEach((q,i)=>{q.c.visible=sky2;q.c.position.set(((q.x-(t*6))%30+45)%30-15,q.y,q.z)});
    speed.forEach((m,i)=>{m.visible=sky2;m.position.set(sl.position.x-1.5+(i%5)*0.7,sl.position.y+0.8+(i%3)*0.4,sl.position.z+((t*20+i*1.7)%8)-3);m.rotation.x=Math.PI/2});
    // 카톡
    const show=t>DG[0]-0.15&&t<TY;ph.style.display=show?'block':'none';
    rows.forEach((d,i)=>d.style.display=t>DG[i]?'flex':'none');prow.style.display=t>DG[4]?'flex':'none';
    const pk=pop((t-DG[0]+0.15)/0.3);ph.style.transform=`scale(${0.6+0.4*pk})`;
    chipPop(ck,t,CK);if(t>CD)ck.style.opacity=0;
    const ek=clamp01((t-CD)/0.3);dim.style.opacity=ek*0.82;e0.style.opacity=ek;e0.style.transform=`translateX(-50%) scale(${pop((t-CD)/0.3)})`;
    e1.style.opacity=clamp01((t-CD-0.15)/0.15);e1.style.transform=`scale(${pop((t-CD-0.15)/0.35)})`;e2.style.opacity=clamp01((t-CD-0.45)/0.2);e2.style.transform=`scale(${pop((t-CD-0.45)/0.35)})`;
    // 카메라
    if(t<DG[0]-0.3){cam.position.set(1.5,3.2,13.5);cam.lookAt(sl.position.x*0.6,2.6+sl.position.y*0.55,0)}
    else if(t<TY){cam.position.set(3.8,27.2,-7.2);cam.lookAt(-0.1,25.3,-10.2)}
    else if(t<TU){const d=t-TY;cam.position.set(1.05-d*0.03,26.0,-9.25);cam.lookAt(-0.05,25.75,-10.1)}
    else if(!back){cam.position.set(2.5,26.0,-4.0);cam.lookAt(0,24.5,-10)}
    else{const d=t-TU-0.9;cam.position.set(0.6,3.4,12.0-d*0.15);cam.lookAt(-0.2,2.3,0)}
    caption(5,t,CD);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
