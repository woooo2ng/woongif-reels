// ===== 장면: 온 세상이 ENTP인데 산타가 온다면? =====
const ENTPB={bg:'#e8defd',fg:'#4b2a9a',fs:70};
function bubE(p,o={}){return bub(p,'ENTP',{...ENTPB,y:o.y??2.15,size:o.size||0.0024})}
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
function textPlane(text,w,h,o={}){const cw=Math.round(w*200),ch=Math.round(h*200);return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({transparent:!!o.tr,side:THREE.DoubleSide,map:canvasTex(cw,ch,(x,W2,H2)=>{if(o.bg){x.fillStyle=o.bg;rr(x,0,0,W2,H2,o.r??30);x.fill()}let fs=o.fs||Math.round(H2*0.55);x.font=`900 ${fs}px "Noto Sans CJK KR"`;while(x.measureText(text).width>W2*0.9&&fs>8){fs--;x.font=`900 ${fs}px "Noto Sans CJK KR"`}x.fillStyle=o.fg||'#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(text,W2/2,H2/2+4)})}))}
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
  const t=new THREE.Mesh(new THREE.PlaneGeometry(0.38,0.5),new THREE.MeshBasicMaterial({map:canvasTex(190,250,(x,w,h)=>{x.fillStyle='#3a6ac9';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='900 38px "Noto Sans CJK KR"';x.textAlign='center';x.fillText('수학',w/2,70);x.fillText('문제집',w/2,115);x.fillStyle='#ffd84d';x.font='900 30px "Noto Sans CJK KR"';x.fillText('3,000제',w/2,190)})}));t.position.z=0.031;g.add(t);return g}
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

