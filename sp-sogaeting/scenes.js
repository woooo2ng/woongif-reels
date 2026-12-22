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
function boxTex(col,back){return canvasTex(128,176,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);
  x.fillStyle='#fff';x.fillRect(0,18,w,34);x.fillStyle=col;x.font=`900 28px ${FONT}`;x.textAlign='center';x.fillText('11.11',w/2,46);
  if(back){x.fillStyle='#fff';x.fillRect(12,110,w-24,40)}
  else{x.lineCap='round';for(let i=0;i<4;i++){x.strokeStyle='#e8c08a';x.lineWidth=9;x.beginPath();x.moveTo(22+i*24,165);x.lineTo(40+i*24,120);x.stroke();
    x.strokeStyle='#5a3220';x.beginPath();x.moveTo(40+i*24,120);x.lineTo(62+i*24,68);x.stroke()}}})}
const BOXT={};
function pepBox(col='#e8303a'){const k=col;if(!BOXT[k])BOXT[k]=[new THREE.MeshLambertMaterial({map:boxTex(col,false)}),new THREE.MeshLambertMaterial({map:boxTex(col,true)}),lamb(new THREE.Color(col).getHex())];
  const M=BOXT[k];const b=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.42,0.09),[M[2],M[2],M[2],M[2],M[0],M[1]]);const g=new THREE.Group();g.add(b);g.userData.body=b;return g}
function stick(){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(0.024,0.024,0.3,6),lamb(0x5a3220));c.position.y=0.05;g.add(c);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(0.021,0.021,0.1,6),lamb(0xe6c08a));b.position.y=-0.15;g.add(b);return g}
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
function handover(R,gv,m,box,lt,o={}){
  const a=ease(lt/0.22),back=1-ease((lt-0.55)/0.25);gv.userData.arms[1].rotation.x=-1.35*Math.min(a,back);
  if(o.recv!==false)m.userData.arms[0].rotation.x=-(o.hold??1.15)*ease((lt-0.12)/0.25);
  R.scene.updateMatrixWorld();const k=ease((lt-0.28)/0.25);
  handW(gv,1,_a);handW(m,0,_b);box.position.lerpVectors(_a,_b,k);box.position.z+=0.14;box.position.y+=0.08;box.rotation.set(0,0,0);
}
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
  
  cozy(g,i);
  const R={scene,g,i,D:DURS[i+1]-0.35,col,light:lighten(col,0.75),act,r:rng(500+i*37),x,y,wall:bw};
  const upd=ROOM[i](R);upd(0);return {R,upd};
}
function building(scene,o={}){const showSign=o.sign;
  const top=new THREE.Mesh(new THREE.BoxGeometry(GX*4+0.4,0.6,RD+0.6),lamb(0xe8dccb));top.position.set(0,4*GY-0.15,0);scene.add(top);
  const sign=card('크리스마스 아파트',{fs:70,bg:'#d8344a',fg:'#fff',size:0.012});sign.material.depthTest=true;sign.position.set(0,4*GY+0.2,0);scene.add(sign);scaleBubble(sign,showSign?1:0);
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

// ---------- 공용 소품 ----------
const BULB=[0xff6b6b,0xffd84d,0x6fd38a,0x6fb8ff,0xff9ed0];
function cozy(g,i){ // 방마다 전구 줄 + 눈 오는 창문
  for(let k=0;k<11;k++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),basic(BULB[(k+i)%5]));const x=-2.8+k*0.56;b.position.set(x,RH-0.28-0.16*Math.abs(Math.sin(k*1.05)),-RD/2+0.12);g.add(b)}
  const fr=new THREE.Mesh(new THREE.BoxGeometry(1.3,1.3,0.06),lamb(0xffffff));fr.position.set(-2.0,2.55,-RD/2+0.05);g.add(fr);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.12,1.12),basic(0x2c3a72));gl.position.set(-2.0,2.55,-RD/2+0.09);g.add(gl);
  const r=rng(70+i);for(let k=0;k<9;k++){const s=new THREE.Mesh(new THREE.CircleGeometry(0.03,8),basic(0xffffff));s.position.set(-2.5+r()*1.0,2.05+r()*1.0,-RD/2+0.1);g.add(s)}
  const b1=new THREE.Mesh(new THREE.BoxGeometry(0.05,1.2,0.03),lamb(0xffffff));b1.position.set(-2.0,2.55,-RD/2+0.11);g.add(b1);const b2=b1.clone();b2.rotation.z=Math.PI/2;g.add(b2);
}
function xtree(R,x,z,s=1){const t=new THREE.Group();for(let k=0;k<3;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(0.62-k*0.15,0.7,8),lamb(0x3f8f5f));c.position.y=0.55+k*0.42;t.add(c)}
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.3,6),lamb(0x7a5a3c));tr.position.y=0.12;t.add(tr);
  for(let k=0;k<8;k++){const a=k*2.4,h=0.45+k*0.13,rad=0.56-k*0.055;const b=new THREE.Mesh(new THREE.SphereGeometry(0.055,8,6),basic(BULB[k%5]));b.position.set(Math.cos(a)*rad*0.6,h,Math.abs(Math.sin(a))*rad*0.6+0.12);t.add(b)}
  const st=new THREE.Mesh(new THREE.OctahedronGeometry(0.12),basic(0xffd84d));st.position.y=1.85;t.add(st);t.position.set(x,0,z);t.scale.setScalar(s);R.g.add(t);return t}
function phone(R){const p=new THREE.Group();p.add(new THREE.Mesh(new THREE.BoxGeometry(0.2,0.36,0.035),lamb(0x22222a)));const s=new THREE.Mesh(new THREE.PlaneGeometry(0.17,0.32),basic(0xd8ecff));s.position.z=-0.02;s.rotation.y=Math.PI;p.add(s);R.scene.add(p);return p}
// 폰 보기 자세: k=0..1
function look(R,m,ph,k=1,side=1){const u=m.userData;u.arms[side].rotation.x=-1.35*k;u.arms[side].rotation.z=(side?-0.32:0.32)*k;u.head.rotation.x=0.24*k;R.scene.updateMatrixWorld();handW(m,side,_a);ph.position.copy(_a);ph.position.y+=0.14;ph.position.z+=0.06;ph.rotation.set(-0.5*k,m.rotation.y,0)}
function C(R,x,y,text,o={}){const c=card(text,{fs:o.fs||52,bg:o.bg||'#ffffff',fg:o.fg||'#3a3550',border:o.border??R.col,size:o.size||0.0062,r:o.r??22,align:o.align});c.position.set(x,y,o.z??0.9);R.g.add(c);return c}
function popC(c,lt,t0,t1=99){scaleBubble(c,lt<t0||lt>t1?0:pop((lt-t0)/0.22))}
function table(R,x,z,w=1.8,h=0.85){const tb=new THREE.Mesh(new THREE.BoxGeometry(w,0.08,0.9),lamb(0xc9a27a));tb.position.set(x,h,z);R.g.add(tb);for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,h,0.08),lamb(0xa98258));l.position.set(x+sx*(w/2-0.1),h/2,z);R.g.add(l)}}
function chair(R,x,z,c=0x9b88d6){const s=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.55,0.6),lamb(c));s.position.set(x,0.28,z);R.g.add(s)}
const nodf=(t,f=6)=>Math.sin(t*f)*0.06;
// ---------- 방별 장면 (lt = 방 안 시간, F(x) = 장면 길이의 x 지점) ----------
const ROOM=[];
// 1 ISTP: 굳이? → 자기 전에 이불 속에서 다시
ROOM[0]=R=>{const F=x=>x*R.D;xtree(R,2.4,-1.3,0.95);
  const m=person(R.r,{shirt:0x4a5468,smile:false});m.position.set(0.1,0,0.6);R.g.add(m);const ph=phone(R);
  const bed=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.5,1.3),lamb(0xb98a5e));base.position.y=0.3;bed.add(base);const mt=new THREE.Mesh(new THREE.BoxGeometry(3.3,0.2,1.24),lamb(0xffffff));mt.position.y=0.62;bed.add(mt);
  const pil=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.22,1.0),lamb(0xe6eeff));pil.position.set(-1.2,0.8,0);bed.add(pil);
  const bl=new THREE.Mesh(new THREE.BoxGeometry(2.3,0.62,1.4),lamb(0xe0b84a));bl.position.set(0.62,0.95,0.02);bed.add(bl);bed.position.set(-0.2,0,0.3);R.g.add(bed);
  const s=person(R.r,{shirt:0x4a5468,smile:false});s.rotation.z=Math.PI/2;s.position.set(0.55,0.93,0.3);R.g.add(s);
  const ph2=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.36,0.03),lamb(0x22222a));ph2.position.set(-0.5,1.55,0.95);ph2.rotation.set(0,0.5,0.5);R.g.add(ph2);const gl=glowSprite('rgba(90,130,200,1)',1.5);gl.position.set(-0.7,1.35,0.75);R.g.add(gl);
  const dark=new THREE.Mesh(new THREE.PlaneGeometry(RW,RH),new THREE.MeshBasicMaterial({color:0x101a48,transparent:true,opacity:0.5,depthWrite:false}));dark.position.set(0,RH/2,0.1);R.g.add(dark);
  const b1=B(R,0.1,2.45,'굳이?',{fs:84}),ck=C(R,0.6,3.3,'AM 1:12',{border:''}),b2=B(R,-0.4,2.1,'…한 번만 더 볼까',{fs:62});
  return lt=>{const n=lt>=F(0.5);standPose(m);const away=ease((lt-F(0.33))/0.2);look(R,m,ph,1-away);m.userData.arms[1].rotation.x=-1.35*(1-away);m.visible=ph.visible=!n;bed.visible=s.visible=ph2.visible=gl.visible=dark.visible=n;
    m.userData.head.rotation.z=lt>F(0.18)&&!n?0.14:0;popB(b1,lt,F(0.16),F(0.5));popC(ck,lt,F(0.5));popB(b2,lt,F(0.62));gl.material.opacity=0.8+0.2*Math.sin(lt*9)}};
// 2 ENFP: 전화하면서 왔다 갔다
ROOM[1]=R=>{const F=x=>x*R.D;xtree(R,2.4,-1.3);const m=person(R.r,{shirt:0xff8fc8,f:true});R.g.add(m);const ph=phone(R);
  const b1=B(R,0,2.5,'이상한 사람 나오면 어떡해?!',{fs:60}),b2=B(R,0,2.5,'나 진짜 하지 말까?!?!',{fs:62}),cl=C(R,0.5,3.5,'통화 중 · 47분째',{fs:46,z:-1.4});
  return lt=>{const x=Math.sin(lt*2.3)*0.75;const dir=Math.cos(lt*2.3);walkPose(m,lt*13,0.5);m.position.set(x,0,0.6);m.rotation.y=dir*0.75;
    m.userData.arms[1].rotation.set(-2.5,0,-0.5);m.userData.arms[0].rotation.x=-0.8+Math.sin(lt*12)*0.6;R.scene.updateMatrixWorld();m.userData.head.getWorldPosition(_a);ph.position.set(_a.x+0.3*Math.cos(m.rotation.y),_a.y+0.22,_a.z-0.3*Math.sin(m.rotation.y)+0.04);ph.rotation.set(0,m.rotation.y+1.57,0.1);
    setFace(m,false);b1.position.x=b2.position.x=x*0.35;popB(b1,lt,F(0.2),F(0.66));popB(b2,lt,F(0.67));scaleBubble(cl,1)}};
// 3 ISTJ: 노트북으로 후기 검색
ROOM[2]=R=>{const F=x=>x*R.D;xtree(R,2.45,-1.4,0.9);chair(R,0.1,-0.35,0x5f7fb5);const m=person(R.r,{shirt:0x7fa8e0,smile:false});m.position.set(0.1,0,-0.3);sitPose(m);R.g.add(m);table(R,0.1,0.75,2.0,0.72);
  const lb=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.04,0.45),lamb(0x8d95a5));lb.position.set(0.1,0.79,0.75);R.g.add(lb);const ls=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.5,0.03),lamb(0xaab2c2));ls.position.set(0.1,1.03,0.98);ls.rotation.x=0.18;R.g.add(ls);
  const inp=C(R,0,2.35,' ',{fs:56,r:40}),c2=C(R,0,3.15,'후기 1개째 확인 중',{fs:48,border:'',bg:'#2b5fa8',fg:'#fff'});
  const q1='이 소개팅 사기',q2='이 소개팅 진짜 후기';
  return lt=>{const a=m.userData.arms;a[0].rotation.x=-1.05+Math.sin(lt*26)*0.09;a[1].rotation.x=-1.05-Math.sin(lt*26)*0.09;m.userData.head.rotation.x=0.18;
    let t;if(lt<F(0.42))t=q1.slice(0,Math.round(q1.length*clamp01((lt-0.1)/(F(0.3)))));else t=q2.slice(0,Math.round(q2.length*clamp01((lt-F(0.42))/F(0.2))));
    setCard(inp,(t||'')+(Math.floor(lt*5)%2?'|':' '));scaleBubble(inp,1);const n=Math.max(1,Math.round(clamp01((lt-F(0.62))/F(0.32))*87));setCard(c2,`후기 ${n}개째 확인 중`);popC(c2,lt,F(0.62))}};
// 4 INFP: 설렘 → 시무룩, 창 닫기
ROOM[3]=R=>{const F=x=>x*R.D;xtree(R,2.4,-1.3);const cu=new THREE.Mesh(new THREE.CylinderGeometry(0.85,0.95,0.35,20),lamb(0xd9c8ff));cu.position.set(0,0.18,0.2);R.g.add(cu);
  const m=person(R.r,{shirt:0xb9a3f0,f:true});m.position.set(0,0,0.35);sitPose(m);m.userData.hip.position.y=0.62;R.g.add(m);const ph=phone(R);
  const hs=[];for(let k=0;k<6;k++){const h=textSprite('♥',76,'#ff8fb3',0.006);R.g.add(h);hs.push({h,ph:k/6,x:(k-2.5)*0.35})}
  const b1=B(R,0,2.35,'헐 설렌다…',{fs:68}),b2=B(R,0,2.35,'나를 누가 좋아하겠어…',{fs:62,bg:'#d5d7e6'}),c=C(R,0,3.25,'✕ 창 닫기',{fs:54,bg:'#4a4560',fg:'#fff',border:''});
  return lt=>{const sad=lt>F(0.44);m.userData.arms.forEach((a,j)=>{a.rotation.x=-1.2;a.rotation.z=j?-0.28:0.28});R.scene.updateMatrixWorld();handW(m,0,_a);handW(m,1,_b);ph.position.lerpVectors(_a,_b,0.5);ph.position.y+=0.14;ph.rotation.x=-0.7;
    m.userData.head.rotation.x=sad?0.42:0.05;m.userData.head.rotation.z=sad?0.1:Math.sin(lt*7)*0.1;setFace(m,!sad);popB(b1,lt,F(0.2),F(0.44));popB(b2,lt,F(0.46));popC(c,lt,F(0.78));ph.visible=lt<F(0.92);
    hs.forEach(q=>{const l=(lt*0.9+q.ph)%1;const k=sad?0:Math.sin(l*Math.PI);q.h.position.set(q.x,1.7+l*1.3,0.2);q.h.scale.set(q.h.userData.base[0]*k,q.h.userData.base[1]*k,1)})}};
// 5 ESTP: 가위바위보 내기
ROOM[4]=R=>{const F=x=>x*R.D;xtree(R,2.55,-1.5,0.85);const m=person(R.r,{shirt:0xff6b6b});m.position.set(0.95,0,0.5);m.rotation.y=-0.75;R.g.add(m);
  const f1=person(R.r,{shirt:0x6c8ebf});f1.position.set(-1.05,0,0.5);f1.rotation.y=0.75;R.g.add(f1);const f2=person(R.r,{shirt:0xe0c070,f:true});f2.position.set(-0.1,0,-0.75);R.g.add(f2);
  const b0=B(R,0,2.75,'진 사람이 신청하기 ㅋㅋ',{fs:62}),h1=C(R,-0.55,2.1,'주먹',{fs:60}),h2=C(R,0.55,2.1,'가위',{fs:60}),b1=B(R,1.15,2.45,'아 ㅋㅋㅋㅋ',{fs:66}),b2=B(R,-1.0,2.45,'신청해 신청해',{fs:60});
  return lt=>{[m,f1,f2].forEach(standPose);const t0=F(0.5);const sh=lt<t0?Math.abs(Math.sin(lt*8)):0;m.userData.arms[0].rotation.x=-1.2-0.5*sh;f1.userData.arms[1].rotation.x=-1.2-0.5*sh;
    popB(b0,lt,0.05,t0-0.05);popC(h1,lt,t0,F(0.72));popC(h2,lt,t0,F(0.72));
    if(lt>F(0.72)){const e=lt-F(0.72);m.userData.arms.forEach((a,j)=>{a.rotation.x=-2.75;a.rotation.z=j?-0.35:0.35});m.userData.head.rotation.x=0.3;for(const f of[f1,f2]){f.userData.hip.position.y=0.8+Math.abs(Math.sin(e*13))*0.12}armUp(f1,1,1);armUp(f2,0,1);armUp(f2,1,1)}else m.userData.head.rotation.x=0;
    popB(b1,lt,F(0.72));popB(b2,lt,F(0.78))}};
// 6 INTJ: 안 믿는데 조건은 다 읽음
ROOM[5]=R=>{const F=x=>x*R.D;xtree(R,2.4,-1.3);const m=person(R.r,{shirt:0x5d6aa8,smile:false});m.position.set(0,0,0.6);R.g.add(m);const ph=phone(R);
  const b1=B(R,0,2.45,'이런 걸로 만나질 리가.',{fs:64}),c=C(R,0,2.4,'신청 조건 0% 읽음',{fs:56});
  return lt=>{standPose(m);look(R,m,ph,1);m.userData.arms[0].rotation.set(-0.9,0,0.75);m.userData.head.rotation.y=lt>F(0.22)&&lt<F(0.58)?Math.sin((lt-F(0.22))*11)*0.28:0;
    popB(b1,lt,F(0.2),F(0.58));const p=Math.round(clamp01((lt-F(0.6))/F(0.27))*100);setCard(c,p>=100?'신청 조건 100% 읽음 ✔':`신청 조건 ${p}% 읽음`);popC(c,lt,F(0.6));m.userData.arms[1].rotation.x+=lt>F(0.6)&&p<100?Math.sin(lt*22)*0.05:0}};
// 7 ESFJ: 같이 할 친구 구하기
ROOM[6]=R=>{const F=x=>x*R.D;xtree(R,2.5,-1.5,0.85);const m=person(R.r,{shirt:0xff9e8a,f:true});m.position.set(-0.55,0,0.6);m.rotation.y=0.6;R.g.add(m);const f=person(R.r,{shirt:0x7fb7c9,smile:false});f.position.set(1.0,0,0.5);f.rotation.y=-0.5;R.g.add(f);
  const b1=B(R,-0.45,2.6,'혼자 하긴 좀 그래서…',{fs:60}),b2=B(R,-0.45,2.6,'같이 하자, 응??',{fs:66}),b3=B(R,1.35,2.15,'나…?',{fs:66});
  return lt=>{standPose(m);standPose(f);const k=ease((lt-F(0.5))/0.25);m.userData.arms[1].rotation.x=-1.4*k;m.userData.arms[0].rotation.x=-1.4*k;m.position.x=-0.55+0.62*k;const sh=k*Math.sin(lt*17)*0.09;f.rotation.z=sh;f.position.x=1.0+sh;f.userData.head.rotation.y=k*-0.3;
    popB(b1,lt,F(0.18),F(0.52));popB(b2,lt,F(0.54));popB(b3,lt,F(0.76))}};
// 8 ISFP: 신청 버튼 앞에서
ROOM[7]=R=>{const F=x=>x*R.D;xtree(R,2.4,-1.3);const cu=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.55,1.1),lamb(0x8fd8b4));cu.position.set(0,0.28,0.0);R.g.add(cu);const bk=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.0,0.3),lamb(0x7cc8a2));bk.position.set(0,0.8,-0.55);R.g.add(bk);
  const m=person(R.r,{shirt:0x6fc79e,f:true,bob:true,smile:false});m.position.set(0,0.12,0.25);sitPose(m);R.g.add(m);const ph=phone(R);
  const bt=C(R,0,2.2,'신청하기',{fs:78,bg:'#ff5a7a',fg:'#fff',border:'',r:40}),c=C(R,0,3.3,'D-3',{fs:62}),b=B(R,0,2.3,'내일 해야지…',{fs:68}),off=C(R,0,2.2,'신청 기간이 지났어요',{fs:62,bg:'#8b8f9c',fg:'#fff',border:'',r:40}),b2=B(R,0,1.98,'…어?',{fs:60});
  return lt=>{m.userData.arms[0].rotation.set(-1.2,0,0.25);R.scene.updateMatrixWorld();handW(m,0,_a);ph.position.copy(_a);ph.position.y+=0.14;ph.position.x+=0.08;ph.rotation.x=-0.6;
    const over=lt>=F(0.68);const d=lt<F(0.36)?0:lt<F(0.47)?1:lt<F(0.58)?2:3;setCard(c,over?'마감':['D-3','D-2','D-1','D-DAY'][d]);const pt=over?F(0.68):[0,F(0.36),F(0.47),F(0.58)][d];scaleBubble(c,d||over?0.8+0.2*pop((lt-pt)/0.2):1);
    popC(bt,lt,0,F(0.24));popB(b,lt,F(0.26),F(0.68));popC(off,lt,F(0.68));m.userData.head.rotation.x=over?-0.12:0.2;m.userData.head.rotation.z=!over&&lt>F(0.26)?0.2:0;
    if(over){off.position.y=2.75;c.position.y=3.55;popB(b2,lt,F(0.8))}else scaleBubble(b2,0)}};
// 9 ENTP: 말은 그렇게 하면서 궁합표
ROOM[8]=R=>{const F=x=>x*R.D;xtree(R,2.55,-1.5,0.85);const m=person(R.r,{shirt:0xffa94d});m.position.set(0.65,0,0.6);m.rotation.y=-0.4;R.g.add(m);const f=person(R.r,{shirt:0xa58cd0,f:true,smile:false});f.position.set(-1.35,0,0.5);f.rotation.y=0.6;R.g.add(f);const ph=phone(R);
  const b1=B(R,0.25,2.55,'MBTI로 사람을 어떻게 알아?',{fs:56}),b2=B(R,-1.25,2.45,'근데 뭐 봐?',{fs:60}),c=C(R,0.8,3.1,'궁합표 정독 중',{fs:58,bg:'#ffa94d',fg:'#3a2200',border:''});
  return lt=>{standPose(m);standPose(f);const k=ease((lt-F(0.6))/0.2);look(R,m,ph,1);if(k<1)m.userData.head.rotation.x=0.24*k;m.userData.arms[0].rotation.x=-(1-k)*(0.9+Math.sin(lt*11)*0.4);m.rotation.y=-0.4+0.4*k;
    popB(b1,lt,F(0.18),F(0.6));popB(b2,lt,F(0.62));popC(c,lt,F(0.76))}};
// 10 ISFJ: 두리번
ROOM[9]=R=>{const F=x=>x*R.D;xtree(R,2.4,-1.3);const m=person(R.r,{shirt:0x95d38e,f:true,bob:true,smile:false});m.position.set(0,0,0.6);R.g.add(m);const ph=phone(R);
  const b1=B(R,0,2.45,'아는 사람이 보면 어떡하지…',{fs:60}),b2=B(R,0,2.45,'이름 안 나오겠지…??',{fs:62});const sw=[-1,1].map(s=>{const d=new THREE.Mesh(new THREE.SphereGeometry(0.07,14,10),basic(0x7cc8ff));d.scale.y=1.5;R.g.add(d);return {d,s}});
  return lt=>{standPose(m);look(R,m,ph,1);m.userData.arms[0].rotation.set(-1.35,0,0.45);const t=Math.sin(lt*5.2);m.userData.head.rotation.set(0,Math.sign(t)*Math.min(1,Math.abs(t)*2.2)*0.95,0);m.userData.hip.position.y=0.76;
    sw.forEach(q=>{const l=(lt*1.4+(q.s>0?0.5:0))%1;q.d.position.set(q.s*(0.34+l*0.2),1.95-l*0.3,0.75);q.d.visible=l<0.8});popB(b1,lt,F(0.2),F(0.64));popB(b2,lt,F(0.66))}};
// 11 ESTJ: 일정표
ROOM[10]=R=>{const F=x=>x*R.D;const m=person(R.r,{shirt:0x4fae92,smile:false});m.position.set(-1.0,0,0.6);m.rotation.y=0.55;R.g.add(m);
  const mk=(on)=>canvasTex(512,440,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#d8344a';x.fillRect(0,0,w,84);x.fillStyle='#fff';x.font=`900 58px ${FONT}`;x.textAlign='center';x.fillText('12월',w/2,62);x.font=`900 46px ${FONT}`;
    for(let d=0;d<12;d++){const cx=74+(d%4)*121,cy=150+Math.floor(d/4)*105;const n=20+d;if(n===24&&on){x.fillStyle='#ffd84d';x.beginPath();x.arc(cx,cy-16,50,0,7);x.fill()}x.fillStyle=n===24||n===25?'#d8344a':'#444';x.fillText(n,cx,cy)}});
  const T0=new THREE.MeshBasicMaterial({map:mk(false)}),T1=new THREE.MeshBasicMaterial({map:mk(true)});const cal=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.8),T0);cal.position.set(1.25,1.75,-0.6);R.g.add(cal);const cb=new THREE.Mesh(new THREE.BoxGeometry(2.24,1.94,0.06),lamb(0x8a6a4a));cb.position.set(1.25,1.75,-0.65);R.g.add(cb);
  const b1=B(R,-0.55,2.75,'그래서 언제 만나는데?',{fs:62}),c=C(R,1.2,0.12,'24일 비움 ✔',{fs:58});
  return lt=>{standPose(m);const k=ease((lt-F(0.55))/0.2);m.userData.arms[0].rotation.x=-0.5;m.userData.arms[1].rotation.x=-1.65*k;m.position.x=-1.0+0.35*k;m.rotation.y=0.55+0.6*k;cal.material=lt>F(0.68)?T1:T0;popB(b1,lt,F(0.2));popC(c,lt,F(0.72))}};
// 12 INFJ: 관심 없는 척
ROOM[11]=R=>{const F=x=>x*R.D;xtree(R,2.55,-1.5,0.85);const m=person(R.r,{shirt:0xc995e6,f:true,smile:false});m.position.set(0.75,0,0.6);R.g.add(m);const f=person(R.r,{shirt:0x90b86c});f.position.set(-1.35,0,0.5);f.rotation.y=0.6;R.g.add(f);const ph=phone(R);
  const b0=B(R,-1.1,2.45,'너 이거 봤어?',{fs:60}),b1=B(R,0.75,2.5,'아니? 관심 없는데',{fs:62}),c=C(R,0.7,2.45,'캡처 저장됨 · 7장',{fs:56});let fl=R.act?div('flash'):null;
  return lt=>{standPose(m);standPose(f);const a=lt>F(0.6);f.rotation.y=a?-2.4:0.6;if(a)f.position.x=-1.35-ease((lt-F(0.6))/0.6)*0.5;walkPose(f,a?lt*10:0,a?0.4:0);m.rotation.y=a?0:0.55;
    look(R,m,ph,a?ease((lt-F(0.6))/0.2):0);ph.visible=a;if(!a)m.userData.head.rotation.set(-0.08,0.35,0);else m.userData.head.rotation.y=0;popB(b0,lt,0.05,F(0.27));popB(b1,lt,F(0.28),F(0.6));popC(c,lt,F(0.72));
    if(fl)fl.style.opacity=0.8*clamp01(1-Math.abs(lt-F(0.7))/0.07)}};
// 13 ESFP: 동네방네
ROOM[12]=R=>{const F=x=>x*R.D;xtree(R,2.6,-1.6,0.8);const m=person(R.r,{shirt:0xb9e84d,f:true});m.position.set(0.55,0,0.7);R.g.add(m);const f1=person(R.r,{shirt:0x6c8ebf}),f2=person(R.r,{shirt:0xe39a6b,f:true});f1.position.set(-1.6,0,-0.1);f2.position.set(-0.75,0,-0.7);f1.rotation.y=0.6;f2.rotation.y=0.4;R.g.add(f1,f2);
  const b1=B(R,0.3,2.95,'야 나 이거 한다?!',{fs:70}),c=C(R,0.75,3.0,'신청 완료 0건',{fs:62,bg:'#3a3550',fg:'#fff',border:''}),b2=B(R,-1.15,2.3,'…했어?',{fs:62});
  return lt=>{[m,f1,f2].forEach(standPose);const j=lt<F(0.6);if(j){armUp(m,0,1);armUp(m,1,1);m.userData.hip.position.y=0.8+Math.abs(Math.sin(lt*9))*0.24;armUp(f1,1,0.7+0.3*Math.sin(lt*14));armUp(f2,0,0.7+0.3*Math.sin(lt*14))}else{m.userData.arms[1].rotation.set(-2.6,0,-0.55);m.userData.head.rotation.z=0.12}m.userData.head.rotation.y=j?0:0.35;setFace(m,true);if(!j){setFace(f1,false);setFace(f2,false)}else{setFace(f1,true);setFace(f2,true)}
    popB(b1,lt,0.08,F(0.6));popB(b2,lt,F(0.64));popC(c,lt,F(0.76))}};
// 14 INTP: 댓글 정독
ROOM[13]=R=>{const F=x=>x*R.D;xtree(R,2.4,-1.3);const m=person(R.r,{shirt:0x5fbccc,smile:false});m.position.set(-0.1,-0.42,0.6);sitPose(m);R.g.add(m);const bean=new THREE.Mesh(new THREE.SphereGeometry(0.85,24,18),lamb(0x4a9aa8));bean.scale.set(1.15,0.7,0.8);bean.position.set(-0.1,0.42,-0.25);R.g.add(bean);const ph=phone(R);
  const b1=B(R,-0.1,2.0,'어떻게 매칭되는 거지…',{fs:62}),c=C(R,0,2.9,'댓글 0개째',{fs:58});
  const cm=['이거 진짜 돼요?','저도 궁금','알고리즘 뭐예요','22','오 신기'].map((t,k)=>C(R,k%2?1.15:-1.15,0,t,{fs:46,border:'',size:0.006,z:0.3}));
  return lt=>{m.userData.arms.forEach((a,j)=>a.rotation.set(-1.25,0,j?-0.28:0.28));R.scene.updateMatrixWorld();handW(m,0,_a);handW(m,1,_b);ph.position.lerpVectors(_a,_b,0.5);ph.position.y+=0.14;ph.rotation.x=-0.6;m.userData.head.rotation.x=0.22;
    popB(b1,lt,F(0.18),F(0.62));const n=Math.round(clamp01((lt-F(0.25))/F(0.68))*40);setCard(c,`댓글 ${n}개째`);popC(c,lt,F(0.2));cm.forEach((q,k)=>{const l=(lt*0.75+k/5)%1;q.position.y=0.5+l*2.0;const s=lt<F(0.62)?0:Math.sin(l*Math.PI);scaleBubble(q,s)})}};
// 15 ENFJ: 친구 등 떠밀기
ROOM[14]=R=>{const F=x=>x*R.D;xtree(R,2.6,-1.6,0.8);const m=person(R.r,{shirt:0xffa0c8,f:true});m.position.set(-0.75,0,0.6);m.rotation.y=0.4;R.g.add(m);const f=person(R.r,{shirt:0x8c93a8,smile:false});chair(R,1.35,0.2,0x8f7fc0);f.position.set(1.35,0,0.3);sitPose(f);f.rotation.y=-0.35;R.g.add(f);const ph=phone(R);
  const b1=B(R,-0.6,2.5,'나? 난 괜찮아~',{fs:64}),b2=B(R,-0.6,2.5,'너는 해야지!!',{fs:68}),c=C(R,1.05,3.3,'링크 도착 (5)',{fs:54,bg:'#ffe86b',border:''}),b3=B(R,1.45,1.95,'또…?',{fs:62});
  return lt=>{standPose(m);const k=ease((lt-F(0.5))/0.2);look(R,m,ph,k);m.userData.head.rotation.x=0;m.userData.arms[0].rotation.x=lt<F(0.5)?-1.3+Math.sin(lt*16)*0.25:0;m.userData.arms[0].rotation.z=lt<F(0.5)?Math.sin(lt*16)*0.4:0;ph.visible=k>0.1;
    sitPose(f);f.userData.head.rotation.x=lt>F(0.7)?0.3:0;popB(b1,lt,F(0.18),F(0.52));popB(b2,lt,F(0.54));popC(c,lt,F(0.68));popB(b3,lt,F(0.8))}};
// 16 ENTJ: 3분 컷
ROOM[15]=R=>{const F=x=>x*R.D;xtree(R,2.4,-1.3);const m=person(R.r,{shirt:0x9a7ae0,smile:false});m.position.set(0,0,0.6);R.g.add(m);const ph=phone(R);
  const b1=B(R,0,2.45,'안 되면 말고.',{fs:70}),c=C(R,0,3.2,'00:00',{fs:64}),b2=B(R,0,2.45,'다음.',{fs:76});
  return lt=>{standPose(m);const w=ease((lt-F(0.68))/0.18);look(R,m,ph,1-w);ph.visible=w<0.9;if(w<0.1)m.userData.arms[1].rotation.x+=Math.sin(lt*30)*0.05;const s=Math.round(clamp01((lt-F(0.15))/F(0.5))*180);setCard(c,s>=180?'3분 · 신청 끝 ✔':`0${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`);scaleBubble(c,1);
    popB(b1,lt,F(0.18),F(0.7));popB(b2,lt,F(0.74));if(lt>F(0.76)){m.rotation.y=ease((lt-F(0.76))/0.25)*0.9;walkPose(m,(lt-F(0.76))*9,0.45);m.position.x=(lt-F(0.76))*0.6}else{m.rotation.y=0;m.position.x=0}}};
// ---------- 장면 ----------
const ACT=0.35;
const NSKY='linear-gradient(#141b46,#2c3570 50%,#6a5f9a)';
function snow(scene,n,o){const g=new THREE.BufferGeometry();const r=rng(5),P=[];for(let i=0;i<n;i++)P.push((r()-0.5)*o.w,r()*o.h,o.z0+r()*o.dz);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));const pt=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:o.s||0.16,map:glowTex('rgba(255,255,255,1)'),transparent:true,depthWrite:false}));scene.add(pt);return t=>{const a=g.attributes.position;for(let i=0;i<n;i++){a.array[i*3+1]=((P[i*3+1]-t*1.6)%o.h+o.h)%o.h+(o.y||0);a.array[i*3]=P[i*3]+Math.sin(t+i)*0.2}a.needsUpdate=true}}
const NB={ground:0xe8eef8,tree:0x4f8a72,hemi:1.5,dir:1.3};
S[0]=()=>{bgEl.style.background=NSKY;const {scene,rooms}=world(-1,{sign:false,...NB});const sn=snow(scene,260,{w:60,h:34,z0:3,dz:26,s:0.3});
  const C=new THREE.PerspectiveCamera(55,W/H,0.1,400);
  ui.innerHTML='<div class="tag" style="white-space:nowrap">웅이프가 연 크리스마스</div><div class="title1 out" style="font-size:138px">MBTI 소개팅</div><div class="title2 out" style="color:#ff8fa6;font-size:168px">현실 반응</div>';
  const tag=ui.querySelector('.tag'),t1=ui.querySelector('.title1'),t2=ui.querySelector('.title2');
  const P0=new THREE.Vector3(0,10,46),L0=new THREE.Vector3(0,16.2,0);const E=camPose(0);
  return t=>{const D=DURS[0];rooms.forEach(q=>q.upd(0.6+t*0.8));sn(t);const z=ease((t-(D-0.7))/0.7);C.position.lerpVectors(P0,E.p,z);C.position.z-=(1-z)*t*1.1;C.lookAt(new THREE.Vector3().lerpVectors(L0,E.l,z));
    const fo=1-clamp01((t-(D-0.55))/0.25);tag.style.transform=`translateX(-50%) scale(${pop((t+0.2)/0.3)})`;tag.style.opacity=fo;
    t1.style.transform=`scale(${pop((t+0.15)/0.35)})`;t1.style.opacity=fo;t2.style.transform=`scale(${pop((t-0.1)/0.35)})`;t2.style.opacity=clamp01((t-0.05)/0.1)*fo;
    renderer.render(scene,C)}};
for(let i=0;i<16;i++)S[i+1]=()=>{bgEl.style.background=NSKY;const [name,col,desc]=TYPES[i];const {scene,rooms}=world(i,NB);const C=new THREE.PerspectiveCamera(55,W/H,0.1,400);
  const tg=div('ptag','MBTI 소개팅 봤을 때'),mb=div('mb out',name),cp=div('cap out',desc);div('num',`${i+1}/16`);mb.style.color=col;
  const A=camPose(Math.max(0,i-1)),E=camPose(i);const upd=rooms[i].upd;
  return t=>{const k=i===0?1:ease(t/ACT);C.position.lerpVectors(A.p,E.p,k);C.position.z-=0.12*t;C.lookAt(new THREE.Vector3().lerpVectors(A.l,E.l,k));upd(Math.max(0,t-ACT+0.15));
    mb.style.transform=`scale(${pop((t-0.05)/0.3)})`;mb.style.opacity=clamp01((t-0.05)/0.08);cp.style.transform=`scale(${0.85+0.15*pop((t-0.1)/0.18)})`;cp.style.opacity=clamp01((t-0.1)/0.1);renderer.render(scene,C)}};
S[17]=()=>{bgEl.style.background=NSKY;const {scene,rooms}=world(-1,{sign:false,...NB});const sn=snow(scene,300,{w:60,h:34,z0:3,dz:30,s:0.3});const r=rng(77);
  const C=new THREE.PerspectiveCamera(55,W/H,0.1,400);const ppl=[person(r,{shirt:0xffa94d}),person(r,{shirt:0xff8fc8,f:true}),person(r,{shirt:0x8fbfff})];
  const phs=ppl.map((p,k)=>{p.position.set((k-1)*2.0,-0.3,25);scene.add(p);const g=glowSprite('rgba(80,120,190,1)',0.9);scene.add(g);const q=phone({scene});return [q,g]});
  const e1=div('end1 out','여러분은<br>어떤 유형인가요?'),e2=div('end2 out','댓글에 신청 못 누르는 친구 태그!'),e3=div('end3','고민 중이라면, 오늘 밤 12시까지');
  const A=camPose(15),P1=new THREE.Vector3(0,4.5,42),L1=new THREE.Vector3(0,11,0);
  return t=>{sn(t);rooms.forEach(q=>q.upd(1+t));const k=ease(t/0.9);C.position.lerpVectors(A.p,P1,k);C.lookAt(new THREE.Vector3().lerpVectors(A.l,L1,k));C.position.z+=t*0.12;
    ppl.forEach((p,j)=>{standPose(p);armUp(p,1,1);p.userData.arms[1].rotation.z=0.18+Math.sin(t*7+j)*0.35;p.userData.arms[0].rotation.x=-1.2;scene.updateMatrixWorld();handW(p,0,_a);phs[j][0].position.set(_a.x,_a.y+0.14,_a.z+0.05);phs[j][0].rotation.x=-0.4;phs[j][1].position.set(_a.x,_a.y+0.2,_a.z-0.02)});
    e1.style.opacity=clamp01((t-0.25)/0.1);e1.style.transform=`scale(${pop((t-0.25)/0.3)})`;e2.style.opacity=clamp01((t-1.0)/0.1);e2.style.transform=`scale(${pop((t-1.0)/0.3)})`;
    const k3=pop((t-(DURS[17]-2.0))/0.3);e3.style.opacity=clamp01((t-(DURS[17]-2.0))/0.1);e3.style.transform=`translateX(-50%) scale(${k3})`;renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
