// ---------- 공용 ----------
const S=[];
const _a=new THREE.Vector3(),_b=new THREE.Vector3();
function addFace(p){const h=p.userData.head;
  const sm=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.013,4,10,Math.PI),basic(0x5a2a2a));sm.rotation.z=Math.PI;sm.position.set(0,0.165,0.245);h.add(sm);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(0.085,0.016,0.01),basic(0x5a2a2a));fl.position.set(0,0.145,0.248);h.add(fl);
  p.userData.smile=sm;p.userData.flat=fl;setFace(p,false);return p}
function setFace(p,smile){p.userData.smile.visible=smile;p.userData.flat.visible=!smile}
function fem(r,o){const p=makePerson(r,{shirt:o.shirt,pants:o.pants??0x55506a,hair:o.hair??0x5a3826});const u=p.userData,h=u.head;
  const m=smooth(o.hair??0x5a3826);h.children[1].visible=false;
  const cap=new THREE.Mesh(new THREE.SphereGeometry(0.272,32,18,0,Math.PI*2,0,Math.PI*0.5),m);cap.position.y=0.25;cap.rotation.x=-0.42;h.add(cap);
  const bang=new THREE.Mesh(new THREE.SphereGeometry(0.2,28,18),m);bang.scale.set(1.15,0.36,0.62);bang.position.set(0.03,0.43,0.12);bang.rotation.z=0.22;h.add(bang);
  const cg=(a,l)=>new THREE.CapsuleGeometry(a,l,8,20);
  if(o.bob){const back=new THREE.Mesh(cg(0.25,0.1),m);back.scale.set(1.18,1,0.78);back.position.set(0,0.17,-0.06);h.add(back);
    for(const sx of[-1,1]){const sd=new THREE.Mesh(cg(0.085,0.14),m);sd.position.set(sx*0.23,0.14,0.07);h.add(sd)}}
  else{const back=new THREE.Mesh(cg(0.2,0.5),m);back.scale.set(1.3,1,0.55);back.position.set(0,0.0,-0.13);h.add(back);
    for(const sx of[-1,1]){const sd=new THREE.Mesh(cg(0.07,0.42),m);sd.position.set(sx*0.225,0.06,0.05);sd.rotation.z=sx*0.06;h.add(sd)}}
  for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.065,0.018,0.02),lamb(0x1a1a1a));l.position.set(sx*0.09,0.29,0.236);h.add(l)}
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.36,0.36,12),lamb(o.skirt??new THREE.Color(o.shirt).lerp(new THREE.Color(0xffffff),0.3).getHex()));sk.position.y=-0.14;u.hip.add(sk);
  return p}
const SH=[0x6c8ebf,0xd98c8c,0x8cc9a0,0xe0c070,0xa58cd0,0x7fb7c9,0xe39a6b,0xc7a3c9,0x90b86c,0xf28b8b,0x8bd1f2];
function person(r,o={}){const shirt=o.shirt??pick(r,SH);const p=o.f?fem(r,{...o,shirt}):makePerson(r,{shirt,pants:o.pants});addFace(p);setFace(p,o.smile??true);return p}



function handW(p,side,out){p.userData.arms[side].children[1].getWorldPosition(out);return out}
function holdAt(scene,obj,p,side,dz=0.14,dy=0.08){scene.updateMatrixWorld();handW(p,side,obj.position);obj.position.z+=dz;obj.position.y+=dy}
function face(p,deg){p.rotation.y=deg}
// 카드형 텍스트 (여러 줄 가능, 캐시)
const CARD={};
function cardTex(text,o){const key=text+'|'+(o.bg||'')+(o.fg||'')+(o.fs||0);if(CARD[key])return CARD[key];
  const fs=o.fs||60,lines=text.split('\n');const c=document.createElement('canvas'),x=c.getContext('2d');x.font=`900 ${fs}px ${FONT}`;
  const tw=Math.max(...lines.map(l=>x.measureText(l).width),fs);const pad=fs*0.5,lh=fs*1.3;
  c.width=Math.ceil(tw+pad*2)+8;c.height=Math.ceil(lines.length*lh+pad*1.2)+12;x.translate(4,4);
  x.fillStyle='rgba(0,0,0,0.2)';rr(x,0,6,c.width-8,c.height-14,o.r??24);x.fill();
  x.fillStyle=o.bg||'#fff';rr(x,0,0,c.width-8,c.height-14,o.r??24);x.fill();
  if(o.border){x.lineWidth=6;x.strokeStyle=o.border;rr(x,3,3,c.width-14,c.height-20,o.r??24);x.stroke()}
  x.fillStyle=o.fg||'#333';x.textAlign=o.align||'center';x.textBaseline='middle';x.font=`900 ${fs}px ${FONT}`;
  lines.forEach((l,i)=>x.fillText(l,o.align==='left'?pad:(c.width-8)/2,pad*0.6+lh*(i+0.5)));
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return CARD[key]={t,w:c.width,h:c.height}}
function card(text,o={}){const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false}));s.renderOrder=10;s.center.set(0.5,0);s.userData.o=o;setCard(s,text);scaleBubble(s,0);return s}
function setCard(s,text){if(s.userData.txt===text)return;const o=s.userData.o;const {t,w,h}=cardTex(text,o);s.material.map=t;s.material.needsUpdate=true;const k=o.size||0.0042;s.userData.base=[w*k,h*k];s.scale.set(w*k,h*k,1);s.userData.txt=text}
// 말풍선 (방 로컬 좌표)
function B(R,x,y,text,o={}){const b=makeBubble(text,{bg:o.bg||R.light,fg:o.fg||'#2b2b3a',fs:o.fs||64,size:o.size||0.005});b.renderOrder=11;b.position.set(x,y,o.z??0.9);R.g.add(b);scaleBubble(b,0);return b}
function popB(b,lt,t0,t1=99){scaleBubble(b,lt<t0||lt>t1?0:pop((lt-t0)/0.25))}
// 건네주기: 준 사람 오른팔(1) → 받는 사람 왼팔(0)

// ---------- 아파트 단면 (4층 × 4칸, 지그재그 순서) ----------
const RW=6,RH=4.5,RD=4,GX=6.3,GY=4.8;
function roomPos(i){const row=Math.floor(i/4),w=i%4,col=row%2==0?w:3-w;return [(col-1.5)*GX,(3-row)*GY]}
function camPose(i){const [x,y]=roomPos(i);return {p:new THREE.Vector3(x,y+2.35,11.4),l:new THREE.Vector3(x,y+1.95,0)}}
const lighten=(hex,k)=>'#'+new THREE.Color(hex).lerp(new THREE.Color(0xffffff),k).getHexString();
function plate(text,col){const t=canvasTex(512,128,(x,w,h)=>{x.fillStyle='#ffffff';rr(x,4,4,w-8,h-8,40);x.fill();x.fillStyle=col;x.font=`900 92px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2+6)});
  return new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.4),new THREE.MeshBasicMaterial({map:t,transparent:true}))}
function buildRoom(scene,i,act){
  const [x,y]=roomPos(i);const [name,col]=TYPES[i];const g=new THREE.Group();g.position.set(x,y,0);scene.add(g);
  const wood=lamb(0xd9b98f),fac=lamb(0xf4ece0);
  const fl=new THREE.Mesh(new THREE.BoxGeometry(GX,0.3,RD+0.4),fac);fl.position.set(0,-0.15,0);g.add(fl);
  const fl2=new THREE.Mesh(new THREE.BoxGeometry(RW,0.02,RD),wood);fl2.position.set(0,0.011,0);g.add(fl2);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(GX-RW,RH,RD+0.4),fac);w.position.set(s*GX/2,RH/2,0);g.add(w)}
  const wallCol=lighten(col,0.62);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(RW,RH),lamb(new THREE.Color(wallCol).getHex()));bw.position.set(0,RH/2,-RD/2);g.add(bw);
  const strip=new THREE.Mesh(new THREE.PlaneGeometry(RW,0.5),lamb(new THREE.Color(lighten(col,0.35)).getHex()));strip.position.set(0,0.25,-RD/2+0.01);g.add(strip);
  
  const R={scene,g,i,D:DURS[i+1]-0.35,col,light:lighten(col,0.75),act,r:rng(500+i*37),x,y,wall:bw};
  const upd=ROOM[i](R);upd(0);return {R,upd};
}
function building(scene,o={}){const showSign=o.sign;
  const top=new THREE.Mesh(new THREE.BoxGeometry(GX*4+0.4,0.6,RD+0.6),lamb(0xe8dccb));top.position.set(0,4*GY-0.15,0);scene.add(top);
  const sign=card('새해 아파트',{fs:70,bg:'#d8344a',fg:'#fff',size:0.012});sign.material.depthTest=true;sign.position.set(0,4*GY+0.2,0);scene.add(sign);scaleBubble(sign,showSign?1:0);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(400,400),lamb(o.ground??0xb6cf8a));g.rotation.x=-Math.PI/2;g.position.y=-0.3;scene.add(g);
  const walk=new THREE.Mesh(new THREE.PlaneGeometry(GX*4+4,4),lamb(0xd8d2c6));walk.rotation.x=-Math.PI/2;walk.position.set(0,-0.29,RD/2+2);scene.add(walk);
  const r=rng(9);for(let k=0;k<12;k++){const t=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.16,1.6,6),lamb(0x7a5a3c));tr.position.y=0.8;t.add(tr);
    const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(1.1,0),lamb(o.tree??0x6fae6a));cr.position.y=2.2;t.add(cr);const side=k%2?1:-1;t.position.set(side*(GX*2+2+r()*8),-0.3,-3-r()*10);scene.add(t)}
}
function world(active,o={}){
  const scene=new THREE.Scene();addLights(scene,{hemi:(o.hemi??1.55)*0.85,dir:(o.dir??1.5)*0.6,dpos:[3,10,14]});{const f=new THREE.DirectionalLight(0xfff4ea,1.35);f.position.set(1,3,20);scene.add(f)}
  building(scene,o);const rooms=[];for(let i=0;i<16;i++){if(active>=0){const p=roomPos(i),q=roomPos(active),pv=roomPos(Math.max(0,active-1));const near=a=>Math.abs(p[0]-a[0])<GX*1.1&&Math.abs(p[1]-a[1])<GY*1.1;if(!near(q)&&!near(pv))continue}rooms[i]=buildRoom(scene,i,i===active)}return {scene,rooms};
}
const SKY='linear-gradient(#8fc4f5,#cfe6ff 50%,#fff3e6)';


function phone(R){const p=new THREE.Group();p.add(new THREE.Mesh(new THREE.BoxGeometry(0.2,0.36,0.035),lamb(0x22222a)));const s=new THREE.Mesh(new THREE.PlaneGeometry(0.17,0.32),basic(0xd8ecff));s.position.z=-0.02;s.rotation.y=Math.PI;p.add(s);R.scene.add(p);return p}
// 폰 보기 자세: k=0..1
function look(R,m,ph,k=1,side=1){const u=m.userData;u.arms[side].rotation.x=-1.35*k;u.arms[side].rotation.z=(side?-0.32:0.32)*k;u.head.rotation.x=0.24*k;R.scene.updateMatrixWorld();handW(m,side,_a);ph.position.copy(_a);ph.position.y+=0.14;ph.position.z+=0.06;ph.rotation.set(-0.5*k,m.rotation.y,0)}
function C(R,x,y,text,o={}){const c=card(text,{fs:o.fs||52,bg:o.bg||'#ffffff',fg:o.fg||'#3a3550',border:o.border??R.col,size:o.size||0.0062,r:o.r??22,align:o.align});c.position.set(x,y,o.z??0.9);R.g.add(c);return c}
function popC(c,lt,t0,t1=99){scaleBubble(c,lt<t0||lt>t1?0:pop((lt-t0)/0.22))}
function table(R,x,z,w=1.8,h=0.85){const tb=new THREE.Mesh(new THREE.BoxGeometry(w,0.08,0.9),lamb(0xc9a27a));tb.position.set(x,h,z);R.g.add(tb);for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,h,0.08),lamb(0xa98258));l.position.set(x+sx*(w/2-0.1),h/2,z);R.g.add(l)}}
function chair(R,x,z,c=0x9b88d6){const s=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.55,0.6),lamb(c));s.position.set(x,0.28,z);R.g.add(s)}
const nodf=(t,f=6)=>Math.sin(t*f)*0.06;
// ---------- 방별 장면 (lt = 방 안 시간, F(x) = 장면 길이의 x 지점) ----------
