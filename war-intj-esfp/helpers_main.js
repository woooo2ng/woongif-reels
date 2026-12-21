// ================= INTJ 나라 vs ESFP 나라 (60계치킨 크크크 골드) — 공용 부품 =================
const IB={bg:'#e2e6ff',fg:'#262b66'},EB2={bg:'#f0ffc8',fg:'#3a5200'};
const IS={shirt:0x4b5190,pants:0x2f3463,helm:0x3d4280};
const ESO={shirt:0xa9d64a,pants:0x6a8a2a,helm:0xc4ea6a};
const GEN_I={shirt:0x3d4280,pants:0x262a52,cap:0x30346a};
const GEN_E={shirt:0x9cc83e,pants:0x5a7a22,cap:0x86b532};
const PARTY=[0xff8fb3,0xffd84d,0x8bd1f2,0xc8ff4d,0xffa45c,0xb58bf2];
function iS(r){const p=brows(soldier(r,IS),-0.2);setFace(p,false);return p}
function fixSkin(p,c){p.traverse(o=>{if(o.isMesh&&o.material&&SKIN.includes(o.material.color&&o.material.color.getHex()))o.material=o.material.flatShading?lamb(c):smooth(c)});return p}
function iG(r){const p=fixSkin(brows(general(r,GEN_I),-0.28),0xf3cfae);setFace(p,false);return p}
function eS(r){const p=soldier(r,{...ESO,shirt:pick(r,[0xa9d64a,0xb7e05a,0x9fcf40])});setFace(p,true);return p}
function eG(r){const p=fixSkin(general(r,GEN_E),0xebb995);setFace(p,true);return p}
function wave(p,t,side=1,ph=0){const a=p.userData.arms[side];a.rotation.x=-2.7;a.rotation.z=(side?1:-1)*(0.35+Math.sin((t+ph)*9)*0.35)}
function eyes(p){const h=p.userData.head;return [h.children[2],h.children[4]]}
function eyeClose(p,k=1){eyes(p).forEach(e=>e.scale.y=1-0.85*k)}
function talker(p){if(p.userData.mouth)return p.userData.mouth;const m=new THREE.Mesh(new THREE.SphereGeometry(0.055,16,10),basic(0x5a2a2a));m.position.set(0,0.155,0.236);m.scale.set(1,0.5,0.35);m.visible=false;p.userData.head.add(m);p.userData.mouth=m;return m}
function talk(p,si,names,t){const m=talker(p);let k=0;for(const nm of names){const L=LN(si,nm),e=TM[si].env&&TM[si].env[nm];if(!L||!e)continue;const lt=t-(LEAD+L[0]);if(lt>=0&&lt<L[1]){k=e[Math.min(e.length-1,Math.floor(lt*30))]||0;k=Math.max(k,0.08)}}
  const u=p.userData;if(k>0.05){if(!u._sm)u._sm=[u.smile.visible,u.flat.visible];u.smile.visible=false;u.flat.visible=false;m.visible=true;m.scale.y=0.25+0.95*k}
  else{m.visible=false;if(u._sm){u.smile.visible=u._sm[0];u.flat.visible=u._sm[1];u._sm=null}}}
function popX(el,t,t0){el.style.transform=`translateX(-50%) scale(${pop((t-t0)/0.3)})`;el.style.opacity=clamp01((t-t0)/0.08)}
function vis(el,on){el.style.display=on?'':'none'}
function titleUI(){ui.insertAdjacentHTML('beforeend',`<div class="tag">INTJ vs ESFP × 전쟁편</div><div class="title1 out" style="color:${C_I};font-size:150px;letter-spacing:-4px;top:315px">INTJ 나라와</div><div class="title2 out" style="color:${C_E};top:480px">ESFP 나라가</div><div class="title3 out" style="top:655px">전쟁이 난다면?</div>`);
  return ['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s))}
// 팔꿈치 있는 팔(2마디) + 간단 IK: 손을 목표 지점(월드)에 가져다 놓음
function addElbow(p,side){const a=p.userData.arms[side];a.children.forEach(c=>c.visible=false);const col=a.children[0].material,sk=a.children[1].material;
  const up=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.31,0.17),col);up.position.y=-0.15;a.add(up);
  const el=new THREE.Group();el.position.y=-0.3;a.add(el);
  const fo=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.3,0.16),col);fo.position.y=-0.15;el.add(fo);
  const hd=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.13,0.13),sk);hd.position.y=-0.34;el.add(hd);
  (p.userData.el||(p.userData.el={}))[side]=el;return el}
const _S=new THREE.Vector3(),_T=new THREE.Vector3(),_P=new THREE.Vector3(),_Y=new THREE.Vector3(0,-1,0),_q=new THREE.Quaternion();
function ikArm(p,side,targetW,poleL){const u=p.userData,a=u.arms[side],el=u.el[side];p.updateMatrixWorld(true);
  const T=u.hip.worldToLocal(_T.copy(targetW));const S=_S.copy(a.position);const L1=0.3,L2=0.34;
  const D=T.clone().sub(S);let d=D.length();const dm=L1+L2-0.005;if(d>dm){D.setLength(dm);d=dm}const n=D.clone().normalize();
  const a1=(L1*L1-L2*L2+d*d)/(2*d),hh=Math.sqrt(Math.max(0,L1*L1-a1*a1));
  const pole=_P.copy(poleL||new THREE.Vector3(side?0.6:-0.6,-1,-0.4));const v=pole.sub(n.clone().multiplyScalar(pole.dot(n))).normalize();
  const E=S.clone().add(n.clone().multiplyScalar(a1)).add(v.multiplyScalar(hh));
  a.quaternion.setFromUnitVectors(_Y,E.clone().sub(S).normalize());
  const f=S.clone().add(D).sub(E).normalize().applyQuaternion(_q.copy(a.quaternion).invert());el.quaternion.setFromUnitVectors(_Y,f)}
function handW(p,side){p.updateMatrixWorld(true);return p.userData.el[side].localToWorld(new THREE.Vector3(0,-0.34,0))}
function faceCam(obj,camPos){const p=new THREE.Vector3();obj.getWorldPosition(p);const par=obj.parent;par.updateMatrixWorld(true);
  const lc=par.worldToLocal(camPos.clone());const lp=par.worldToLocal(p.clone());obj.rotation.set(0,Math.atan2(lc.x-lp.x,lc.z-lp.z),0)}
// 사진에서 오려 낸 북채(손에 든 치킨): 끝은 손, 살은 목표 쪽, 면은 카메라 쪽
function photoDrum(){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.33,0.33*402/900),new THREE.MeshBasicMaterial({map:imgTex(DRUM_IMG),transparent:true,alphaTest:0.4,side:THREE.DoubleSide}));m.material.color.setRGB(0.97,0.95,0.92);
  {const sm=new THREE.MeshLambertMaterial({color:0xfffbf2});const sc=new THREE.Group();for(const [x,y,r] of [[0.125,0.0,0.04],[0.1,0.02,0.03],[0.14,-0.02,0.028],[0.085,-0.015,0.022]]){const b=new THREE.Mesh(new THREE.SphereGeometry(r,16,10),sm);b.scale.z=0.35;b.position.set(x,y,0.012);sc.add(b)}sc.visible=false;m.add(sc);m.userData.sauce=sc}return m}
function placePhoto(c,tipW,toW,camPos){const x=toW.clone().sub(tipW).normalize();const ctr=tipW.clone().add(x.clone().multiplyScalar(0.14));
  let z=camPos.clone().sub(ctr).normalize();z.sub(x.clone().multiplyScalar(z.dot(x))).normalize();const y=new THREE.Vector3().crossVectors(z,x);
  c.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z));c.position.copy(ctr)}
// 치킨을 손(tip)에서 목표 지점(meat) 쪽으로 향하게 월드에 놓음
const _X=new THREE.Vector3(1,0,0);
function placeChicken(c,tipW,toW){const dir=toW.clone().sub(tipW).normalize();c.quaternion.setFromUnitVectors(_X,dir);c.position.copy(tipW).add(dir.multiplyScalar(0.1))}
// 엎드린 자세(포복): 그룹 안에서 몸을 눕히고 고개만 들게
function proneGroup(p){const g=new THREE.Group();g.add(p);p.rotation.set(Math.PI/2,0,0);p.position.set(0,0.2,0.75);standPose(p);g.userData.p=p;return g}
function proneUpd(g,t,crawl=1,look=1){const p=g.userData.p,u=p.userData;u.head.rotation.x=-1.15*look;
  const s=Math.sin(t*6)*crawl;u.legs[0].rotation.x=s*0.3;u.legs[1].rotation.x=-s*0.3;
  if(!u.el){addElbow(p,0);addElbow(p,1)}
  for(const sd of[0,1]){const k=sd?-s:s;const tw=p.localToWorld(new THREE.Vector3((sd?0.3:-0.3),0.8+0.62+0.12*k,-0.55));tw.y=Math.max(0.06,g.position.y+0.06);ikArm(p,sd,tw,new THREE.Vector3(sd?0.8:-0.8,0,-1))}}
// 풀숲 위장
function camo(p,r){const u=p.userData;const add=(par,n,rad,y,col)=>{for(let i=0;i<n;i++){const l=new THREE.Mesh(new THREE.IcosahedronGeometry(rad*(0.7+r()*0.6),0),lamb(pick(r,[0x5e9c48,0x6fae55,0x4f8a3d,0x7cbf5e])));
    const a=r()*Math.PI*2,b=(r()-0.5)*1.2;l.position.set(Math.cos(a)*0.28,y+b*0.25,Math.sin(a)*0.2);par.add(l)}};
  add(u.head,7,0.12,0.42,0);add(u.hip,10,0.13,0.35,0);return p}
// 지도 테이블 + 핀
const MAPI_T=canvasTex(512,360,(x,w,h)=>{x.fillStyle='#e9e1c4';x.fillRect(0,0,w,h);x.fillStyle='#c7d0f0';x.beginPath();x.ellipse(140,170,120,110,0.2,0,7);x.fill();x.fillStyle='#dff3b0';x.beginPath();x.ellipse(380,180,120,120,-0.2,0,7);x.fill();
  x.strokeStyle='#7a6a4a';x.setLineDash([10,8]);x.lineWidth=5;x.beginPath();x.moveTo(262,10);x.bezierCurveTo(240,120,290,240,262,350);x.stroke();x.setLineDash([]);
  x.strokeStyle='rgba(200,40,40,.7)';x.lineWidth=3;const r=rng(9);for(let i=0;i<22;i++){x.beginPath();x.moveTo(140+r()*60,150+r()*60);x.lineTo(300+r()*170,60+r()*250);x.stroke()}});
function mapTable(scene,x,z){const T=table(scene,x,z,2.8,1.6,0x6b5238);const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.45),new THREE.MeshLambertMaterial({map:MAPI_T}));m.rotation.x=-Math.PI/2;m.position.set(x,0.905,z);scene.add(m);return T}
function pin(col=0xe23b3b){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,0.14,5),lamb(0xcccccc));s.position.y=0.07;g.add(s);const h=new THREE.Mesh(new THREE.SphereGeometry(0.03,10,8),lamb(col));h.position.y=0.15;g.add(h);return g}
// 함정(땅에 그려진 X 원판)
const TRAP_T=canvasTex(128,128,(x,w,h)=>{x.fillStyle='#4a3a2a';x.beginPath();x.arc(64,64,60,0,7);x.fill();x.strokeStyle='#e23b3b';x.lineWidth=12;x.beginPath();x.moveTo(30,30);x.lineTo(98,98);x.moveTo(98,30);x.lineTo(30,98);x.stroke()});
function trap(){const g=new THREE.Group();g.position.y=0.0;
  const dirt=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.5,0.05,12),lamb(0x6b5236));dirt.position.y=0.025;g.add(dirt);
  const body=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.32,0.1,16),lamb(0x56603a));body.position.y=0.08;g.add(body);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.025,6,20),lamb(0x3f4730));rim.rotation.x=Math.PI/2;rim.position.y=0.13;g.add(rim);
  const plate=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.19,0.05,14),lamb(0x3b4229));plate.position.y=0.15;g.add(plate);
  for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.03,0.05),lamb(0x2c3120));const a=i/4*Math.PI*2+0.4;s.position.set(Math.cos(a)*0.24,0.14,Math.sin(a)*0.24);g.add(s)}
  const btn=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.04,10),basic(0xe23b3b));btn.position.y=0.19;g.add(btn);
  return g}
// 푸드트럭
function foodTruck(col,sign){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.7,1.5),lamb(col));b.position.y=1.15;g.add(b);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(0.9,1.2,1.5),lamb(new THREE.Color(col).multiplyScalar(0.85).getHex()));cab.position.set(1.7,0.9,0);g.add(cab);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.5,0.8),basic(0x3a3040));win.position.set(-0.2,1.3,0.76);g.add(win);
  const aw=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.06,0.6),lamb(0xffffff));aw.position.set(-0.2,1.85,1.0);aw.rotation.x=0.35;g.add(aw);
  for(const x of[-0.8,1.3])for(const z of[-0.75,0.75]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.18,12),lamb(0x222222));w.rotation.x=Math.PI/2;w.position.set(x,0.3,z);g.add(w)}
  const s=labelSprite(sign,{bg:'#fff3c4',fg:'#5a3500',fs:60,size:0.006});s.position.set(-0.2,2.45,0.4);g.add(s);return g}
function banner(scene,text,x,z,w=6){const g=new THREE.Group();for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,3.4,6),lamb(0xdddddd));p.position.set(s*w/2,1.7,0);g.add(p)}
  const t=canvasTex(1024,190,(c,W,H)=>{c.fillStyle='#ff5fa8';c.fillRect(0,0,W,H);c.fillStyle='#ffe14d';c.fillRect(0,0,W,16);c.fillRect(0,H-16,W,16);c.fillStyle='#fff';c.font=`900 120px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W/2,H/2+6)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*190/1024),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}));m.position.y=2.8;g.add(m);g.position.set(x,0,z);scene.add(g);return g}
function stringLights(scene,x0,x1,y,z,n=16){const a=[];for(let i=0;i<n;i++){const k=i/(n-1);const b=new THREE.Mesh(new THREE.SphereGeometry(0.07,8,6),basic(PARTY[i%PARTY.length]));b.position.set(x0+(x1-x0)*k,y-Math.sin(k*Math.PI)*0.5,z);scene.add(b);a.push(b)}return a}
function campfire(scene,x,z){const g=new THREE.Group();for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,1.0,6),lamb(0x6b4a2f));l.rotation.z=Math.PI/2;l.rotation.y=i*Math.PI/5;l.position.y=0.1;g.add(l)}
  const f=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.9,7),basic(0xffa23a));f.position.y=0.5;g.add(f);const f2=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.6,7),basic(0xfff07a));f2.position.y=0.45;g.add(f2);
  const gl=glowSprite('rgba(255,170,60,1)',4);gl.position.y=0.6;g.add(gl);g.userData={f,f2};g.position.set(x,0,z);scene.add(g);return g}
// ---------- 60계치킨 크크크 골드 ----------
// 광고주 제공 소스: img/box_front.jpg(크크크 골드 스티커), img/top.png(탑뷰 누끼), img/combo.png(콤보 누끼)
function loadImg(src){const im=new Image();im.src=src;return im}
const BOX_IMG=loadImg('img/box_front.jpg'),TOP_IMG=loadImg('img/top.png'),COMBO_IMG=loadImg('img/combo.png');
const HEAP_IMG=loadImg('img/heap.png'),DRUM_IMG=loadImg('img/drum_photo.png');
const IMGS=[BOX_IMG,TOP_IMG,COMBO_IMG,HEAP_IMG,DRUM_IMG];
function imgTex(im){const t=new THREE.Texture(im);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t}
function boxFrontTex(){return canvasTex(1536,576,(x,w,h)=>{x.drawImage(BOX_IMG,0,0,w,h)})}
function topTex(){return canvasTex(1024,740,(x,w,h)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.drawImage(TOP_IMG,0,(1017-740)/2,1024,740,0,0,w,h)})}
// 로우폴리 크크크 골드 조각: 주황 튀김옷 + 치즈가루(노랑) + 파슬리(초록) 점
const CRUST=[0xe8902e,0xef9a35,0xe3862a,0xf0a03c];
function specks(g,r,n,rx,ry,rz,cy=0){for(let i=0;i<n;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(0.011,0.011,0.011),basic(i%4===0?0x4f8a3d:(i%2?0xffd24a:0xffe58a)));
  const a=r()*Math.PI*2,b=Math.acos(2*r()-1);s.position.set(Math.cos(a)*Math.sin(b)*rx,cy+Math.cos(b)*ry,Math.sin(a)*Math.sin(b)*rz);s.rotation.set(r()*3,r()*3,0);g.add(s)}}
function drumstick(r){const g=new THREE.Group();const col=lamb(pick(r,CRUST));
  const m=new THREE.Mesh(new THREE.IcosahedronGeometry(0.07,1),col);m.scale.set(1.0,0.85,1.25);g.add(m);
  const nk=new THREE.Mesh(new THREE.CylinderGeometry(0.028,0.05,0.09,7),col);nk.rotation.x=Math.PI/2;nk.position.z=-0.11;g.add(nk);
  const bn=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.018,0.05,6),lamb(0xf3e6cc));bn.rotation.x=Math.PI/2;bn.position.z=-0.175;g.add(bn);
  const kn=new THREE.Mesh(new THREE.SphereGeometry(0.022,6,5),lamb(0xf3e6cc));kn.position.z=-0.2;g.add(kn);
  specks(g,r,16,0.072,0.06,0.088);return g}
function wing(r){const g=new THREE.Group();const col=lamb(pick(r,CRUST));
  const a=new THREE.Mesh(new THREE.IcosahedronGeometry(0.055,1),col);a.scale.set(1.5,0.6,0.9);a.position.x=-0.04;g.add(a);
  const b=new THREE.Mesh(new THREE.IcosahedronGeometry(0.045,1),col);b.scale.set(1.4,0.55,0.8);b.position.set(0.07,0,0.03);b.rotation.y=-0.5;g.add(b);
  specks(g,r,12,0.09,0.04,0.06);return g}
// Blender로 만든 조각(img/chicken.glb: 북채 2종 + 날개) — 튀김옷은 광고주 사진에서 딴 질감
const {GLTFLoader}=await import('./node_modules/three/examples/jsm/loaders/GLTFLoader.js');
const CHK=[];
{const gl=await new GLTFLoader().loadAsync('img/chicken.glb');gl.scene.updateMatrixWorld(true);
  const mats={};const fix=m=>{const k=m.name;if(!mats[k]){if(m.map){m.map.colorSpace=THREE.SRGBColorSpace;m.map.anisotropy=8}mats[k]=m.map?new THREE.MeshLambertMaterial({map:m.map}):new THREE.MeshLambertMaterial({color:m.color})}return mats[k]};
  gl.scene.children.forEach(node=>{const grp=new THREE.Group();node.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);grp.add(new THREE.Mesh(g,fix(o.material)))});
    const bb=new THREE.Box3().setFromObject(grp),c=new THREE.Vector3(),sz=new THREE.Vector3();bb.getCenter(c);bb.getSize(sz);
    const type=node.name.startsWith('wing')?'wing':node.name.startsWith('lump')?'lump':'drum';const s=({drum:0.3,wing:0.21,lump:0.17})[type]/Math.max(sz.x,sz.y,sz.z);
    grp.children.forEach(m=>{m.geometry.translate(-c.x,-c.y,-c.z);m.geometry.scale(s,s,s);m.geometry.computeVertexNormals()});
    CHK.push({grp,type,wing:type!=='drum'})});
  Object.values(mats).forEach(m=>{if(m.map){m.map.wrapS=m.map.wrapT=THREE.RepeatWrapping;m.map.repeat.set(1.5,1.5);m.map.needsUpdate=true}});}
function pieceOf(type,r){const L=CHK.filter(x=>x.type===type);if(!L.length)return drumstick(r);return L[Math.floor(r()*L.length)].grp.clone()}
function chickenPiece(r){const u=r();return pieceOf(u<0.5?'drum':u<0.75?'lump':'wing',r)}
function drumPiece(r){return pieceOf('drum',r)}
function chickenBox(r){const g=new THREE.Group();const W=0.62,Hh=0.232,D=0.46;
  const side=lamb(0x2a2622);const front=new THREE.MeshLambertMaterial({map:boxFrontTex()});
  const b=new THREE.Mesh(new THREE.BoxGeometry(W,Hh,D),[side,side,lamb(0x2a2622),side,front,side]);b.position.y=Hh/2;g.add(b);
  const bed=new THREE.Mesh(new THREE.PlaneGeometry(W*0.96,D*0.96),basic(0xf4ead6));bed.rotation.x=-Math.PI/2;bed.position.y=Hh-0.06;g.add(bed);
  // 사진처럼 수북하게: 4층 무더기, 박스 옆면 밖으로 안 삐져나오게
  const pcs=[];const hw=W*1.06,hh=hw*844/1400;
  const heap=new THREE.Mesh(new THREE.PlaneGeometry(hw,hh),new THREE.MeshBasicMaterial({map:imgTex(HEAP_IMG),transparent:true,alphaTest:0.4,side:THREE.DoubleSide}));
  heap.material.color.setRGB(0.97,0.95,0.92);heap.position.set(0,Hh-0.1+hh/2,0.02);g.add(heap);
  const lidP=new THREE.Group();lidP.position.set(0,Hh,-D/2);g.add(lidP);
  const lid=new THREE.Mesh(new THREE.BoxGeometry(W,0.03,D),[side,side,new THREE.MeshLambertMaterial({map:boxFrontTex()}),side,side,side]);lid.position.set(0,0.015,D/2);lidP.add(lid);
  g.userData={lidP,pcs,front:b,heap};return g}
function sauceCup(){const g=new THREE.Group();
  // 낮고 넓은 종지 + 테두리 위로 볼록 올라온 흰 골드 소스(명암 있게)
  const c=new THREE.Mesh(new THREE.CylinderGeometry(0.088,0.068,0.05,24,1,true),new THREE.MeshLambertMaterial({color:0xc3c9d2,side:THREE.DoubleSide}));c.position.y=0.025;g.add(c);
  const bot=new THREE.Mesh(new THREE.CircleGeometry(0.068,24),lamb(0xb7bec8));bot.rotation.x=-Math.PI/2;bot.position.y=0.002;g.add(bot);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(0.088,0.006,6,28),lamb(0xd5dae1));rim.rotation.x=Math.PI/2;rim.position.y=0.05;g.add(rim);
  const sm=new THREE.MeshLambertMaterial({color:0xfffbf2});
  const fill=new THREE.Mesh(new THREE.CylinderGeometry(0.084,0.07,0.04,24),sm);fill.position.y=0.024;g.add(fill);
  const mound=new THREE.Mesh(new THREE.SphereGeometry(0.084,28,14,0,Math.PI*2,0,Math.PI/2),sm);mound.scale.y=0.38;mound.position.y=0.044;g.add(mound);
  const swirl=new THREE.Mesh(new THREE.SphereGeometry(0.03,16,10),sm);swirl.scale.set(1,0.6,1);swirl.position.set(0.01,0.07,-0.005);g.add(swirl);
  const hi=new THREE.Mesh(new THREE.CircleGeometry(0.012,10),basic(0xffffff));hi.rotation.x=-Math.PI/2;hi.position.set(-0.03,0.0765,0.02);g.add(hi);
  return g}
function ringLight(){const g=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,1.5,6),lamb(0x333333));st.position.y=0.75;g.add(st);
  const r=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.04,8,30),basic(0xfffbe8));r.position.y=1.6;g.add(r);
  const ph=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.18,0.02),lamb(0x222222));ph.position.y=1.6;g.add(ph);
  const gl=glowSprite('rgba(255,250,230,1)',1.6);gl.position.y=1.6;gl.material.opacity=0.5;g.add(gl);return g}
// 손에 치킨 들기
function holdChicken(p,r,side=1){const c=drumPiece(r);p.userData.arms[side].add(c);c.position.set(0,-0.68,0.05);c.visible=false;return c}
function eatPose(p,k=1,side=1){const a=p.userData.arms[side];a.rotation.x=-2.35*k;a.rotation.z=(side?-0.55:0.55)*k}
function thumbUp(p,k=1,side=0){const a=p.userData.arms[side];a.rotation.x=-1.4*k;a.rotation.z=(side?-0.3:0.3)*k}
function offerPose(p,k=1){const u=p.userData;u.arms[0].rotation.x=-1.45*k;u.arms[1].rotation.x=-1.45*k;u.arms[0].rotation.z=0.25*k;u.arms[1].rotation.z=-0.25*k}
function headphones(p){const h=p.userData.head;const band=new THREE.Mesh(new THREE.TorusGeometry(0.28,0.025,8,24,Math.PI),smooth(0x2a2a30));band.position.y=0.26;h.add(band);
  for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.07,16),smooth(0x2a2a30));c.rotation.z=Math.PI/2;c.position.set(s*0.27,0.24,0);h.add(c)}return p}
function laptop(){const g=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.03,0.5),lamb(0x9aa0aa));g.add(base);
  const c=document.createElement('canvas');c.width=768;c.height=480;const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const lid=new THREE.Group();lid.position.set(0,0.015,-0.24);g.add(lid);
  const back=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.48,0.02),lamb(0x9aa0aa));back.position.set(0,0.24,0);lid.add(back);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.44),new THREE.MeshBasicMaterial({map:tex}));scr.position.set(0,0.24,0.012);lid.add(scr);lid.rotation.x=-0.18;
  g.userData={c,ctx:c.getContext('2d'),tex,lid,scr};return g}
// 라이브 방송 화면(DOM)
function liveUI(o={}){const el=div('live',`<div class="lv"><b>LIVE</b><span class="vw">시청자 8.7만</span></div><div class="lvt">${o.title||'ESFP 장군 · 크크크 먹방'}</div><div class="chat"></div>`);
  return {el,chat:el.querySelector('.chat'),vw:el.querySelector('.vw')}}
function chatRow(L,who,text,o={}){const d=document.createElement('div');d.className='cr'+(o.hl?' hl':'')+(o.big?' big':'');d.innerHTML=`<b style="color:${o.col||'#ffd84d'}">${who}</b> ${text}`;L.chat.appendChild(d);d.style.display='none';return d}
function showChat(rows,t){let on=rows.filter(q=>t>=q.t);if(on.some(q=>q.el.classList.contains('big')))on=on.filter(q=>q.el.classList.contains('big'));rows.forEach(q=>{q.el.style.display='none'});on.slice(-6).forEach(q=>{q.el.style.display='block';const k=pop((t-q.t)/0.2);q.el.style.transform=`scale(${0.8+0.2*k})`;q.el.style.opacity=clamp01((t-q.t)/0.08)})}
{const st=document.createElement('style');st.textContent=`
.tag{white-space:nowrap}
.clock{top:340px !important}
.vsl{position:absolute;left:535px;top:830px;width:10px;height:1090px;background:#fff;box-shadow:0 0 18px rgba(0,0,0,.25)}
.vsb{position:absolute;left:50%;top:1450px;transform:translateX(-50%);width:150px;height:150px;border-radius:50%;background:#2a2a2a;color:#ffd84d;font-size:72px;font-weight:900;display:flex;align-items:center;justify-content:center;border:8px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.35)}
.title3{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:120px;letter-spacing:-3px}
.title1{top:320px;font-size:120px}
.title2{top:455px;font-size:150px;letter-spacing:-4px}
.live{position:absolute;inset:0;pointer-events:none}
.live .lv{position:absolute;left:40px;top:120px;display:flex;gap:16px;align-items:center}
.live .lv b{background:#ff2d55;color:#fff;font-size:44px;font-weight:900;padding:6px 22px;border-radius:12px;letter-spacing:2px}
.live .lv span{background:rgba(0,0,0,.55);color:#fff;font-size:40px;font-weight:800;padding:6px 20px;border-radius:12px}
.live .lvt{position:absolute;left:40px;top:200px;background:rgba(0,0,0,.45);color:#fff;font-size:36px;font-weight:800;padding:6px 20px;border-radius:12px}
.live .chat{position:absolute;right:40px;top:640px;width:620px;display:flex;flex-direction:column;align-items:flex-end;gap:10px}
.live .cr{background:rgba(0,0,0,.5);color:#fff;font-size:40px;font-weight:700;padding:8px 20px;border-radius:18px;transform-origin:right center;width:max-content;max-width:620px}
.live .cr.hl{background:rgba(255,45,85,.85)}
.live .cr.big{font-size:50px;font-weight:900;padding:10px 26px;border-radius:22px;background:rgba(0,0,0,.78);border:4px solid rgba(255,255,255,.9);max-width:900px;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.live .cr.big.hl{background:#ff2d55}
.live .cr.big b{font-size:40px}
.insta2{position:absolute;inset:0;pointer-events:none}
.insta2 .hd{position:absolute;left:90px;right:90px;top:250px;height:110px;background:#fff;border-radius:40px 40px 0 0;display:flex;align-items:center;gap:20px;padding:0 30px;font-size:40px;font-weight:900;color:#222;box-sizing:border-box}
.insta2 .hd i{width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,#ffb36b,#ff5fa8 60%,#9a6bff)}
.insta2 .fr{position:absolute;left:90px;right:90px;top:360px;height:760px;border:14px solid #fff;border-top:none;border-bottom:none;box-sizing:border-box}
.insta2 .ft{position:absolute;left:90px;right:90px;top:1120px;height:120px;background:#fff;border-radius:0 0 40px 40px;padding:16px 30px;box-sizing:border-box;font-size:42px;font-weight:900;color:#222}
.insta2 .ft span{color:#e2557a}
.insta2 .ft small{display:block;font-size:36px;color:#3a6fd8;font-weight:800}
.flashw{position:absolute;inset:0;background:#fff;pointer-events:none}
.tabl2{position:absolute;left:50%;top:330px;transform:translateX(-50%);width:640px;background:#1d1f26;border-radius:44px;padding:20px;box-shadow:0 30px 70px rgba(0,0,0,.4)}
.tabl2 .sc{background:#fff;border-radius:28px;overflow:hidden}
.tabl2 .ph{height:400px;background:linear-gradient(170deg,#ffd9a8,#ffb3c8 60%,#c9b8ff);position:relative}
.tabl2 .ph i{position:absolute;bottom:40px;width:170px;height:280px;border-radius:85px 85px 30px 30px}
.tabl2 .ph i:before{content:'';position:absolute;left:35px;top:-70px;width:100px;height:100px;border-radius:50%;background:#f3cfae}
.tabl2 .ft{padding:18px 26px;font-size:40px;font-weight:900;color:#222}
.tabl2 .ft span{color:#e2557a}.tabl2 .ft small{display:block;font-size:34px;color:#3a6fd8}
.stat2{position:absolute;left:50%;top:330px;transform:translateX(-50%);display:flex;gap:30px}
.stat2 div{background:rgba(255,255,255,.95);border-radius:30px;padding:16px 46px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.stat2 small{display:block;font-size:40px;font-weight:700;color:#666}
.stat2 b{display:block;white-space:nowrap;font-size:110px;font-weight:900;color:#e2552d;line-height:1.1}
.scrfrm{position:absolute;inset:0;border:26px solid #121320;border-radius:46px;box-shadow:inset 0 0 60px rgba(0,0,0,.45);pointer-events:none}
.inp2{position:absolute;left:90px;right:90px;top:1060px;height:130px;background:#fff;border-radius:65px;box-shadow:0 20px 50px rgba(0,0,0,.45);display:flex;align-items:center;gap:24px;padding:0 40px;box-sizing:border-box}
.inp2 span{font-size:40px;font-weight:800;color:#888}
.inp2 b{flex:1;font-size:38px;white-space:nowrap;overflow:hidden;font-weight:900;color:#222}
.inp2 i{font-style:normal;color:#3a6fd8;font-weight:400}
.inp2 u{text-decoration:none;background:#ff2d55;color:#fff;font-size:38px;font-weight:900;padding:12px 26px;border-radius:40px}
.pcard{position:absolute;left:40px;top:700px;width:440px;background:#fff;border-radius:30px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.4);transform-origin:left top}
.pcard .im{height:275px;background:#fff center/contain no-repeat;margin:12px 12px 0}
.pcard .nm{padding:10px 22px 4px;font-size:30px;font-weight:800;color:#8a6a1a}
.pcard .tt{padding:0 22px 20px;font-size:46px;font-weight:900;color:#1d1d1d}
.pcard .pin{position:absolute;left:14px;top:14px;background:#ff2d55;color:#fff;font-size:26px;font-weight:900;padding:4px 14px;border-radius:10px}
.end2{position:absolute;left:0;right:0;top:520px;text-align:center;font-size:66px}
`;document.head.appendChild(st)}
