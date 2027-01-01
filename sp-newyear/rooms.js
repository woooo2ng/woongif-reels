// ---------- 새해편 소품 ----------
const bx=(g,w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?lamb(c):c);m.position.set(x,y,z);g.add(m);return m};
// 벽 달력: F0 시점에 1월 1일 → 1월 3일로 한 장 뜯김
function cal(R,f,x=-2.2,y=3.72){const g=new THREE.Group();const mk=n=>new THREE.Mesh(new THREE.PlaneGeometry(1.15,1.25),basicTex('cal'+n,230,250,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#e2455a';c.fillRect(0,0,w,72);T(c,'1월',w/2,39,50,'#fff');T(c,n,w/2,165,150,'#2b2b3a')}));
  bx(g,1.25,1.35,0.05,0xffffff,0,0,-0.03);const p3=mk('3'),p1=mk('1');p3.position.z=0.01;const hg=new THREE.Group();hg.position.set(0,0.62,0.03);p1.position.y=-0.62;hg.add(p1);g.add(p3,hg);g.position.set(x,y,-RD/2+0.08);g.scale.setScalar(0.92);R.g.add(g);
  return lt=>{const k=(lt-f)/0.3;hg.visible=k<1;if(k>0){hg.rotation.z=-0.9*k;hg.position.set(1.2*k,0.62+0.5*k-2.6*k*k,0.03+1.2*k)}else{hg.rotation.z=0;hg.position.set(0,0.62,0.03)}}}
const TX={};function basicTex(key,w,h,draw){return TX[key]||(TX[key]=new THREE.MeshBasicMaterial({map:canvasTex(w,h,draw),side:THREE.DoubleSide}))}
function T(c,s,x,y,f,col='#333',al='center'){c.font=`900 ${f}px ${FONT}`;c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y)}
function panel(g,key,w,h,x,y,z,draw,fr=0xffffff){const q=new THREE.Group();bx(q,w+0.12,h+0.12,0.05,fr,0,0,0);const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),basicTex(key,Math.round(w*200),Math.round(h*200),draw));p.position.z=0.03;q.add(p);q.position.set(x,y,z);g.add(q);return q}
function cushion(R,x,z,c){const cu=new THREE.Mesh(new THREE.CylinderGeometry(0.85,0.95,0.35,20),lamb(c));cu.position.set(x,0.18,z);R.g.add(cu);return cu}
function sweatD(p){const d=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,10),basic(0x6fc4ff));d.scale.set(0.8,1.35,0.8);d.position.set(0.3,0.42,0.1);p.userData.head.add(d);return d}
function P(R,o,x,z,ry=0,par){const p=person(R.r,o);p.position.set(x,0,z);p.rotation.y=ry;(par||R.g).add(p);return p}
const arms=(p,a,b=a,za=0,zb=0)=>{const u=p.userData.arms;u[0].rotation.set(a,0,za);u[1].rotation.set(b,0,zb)};
function AB(R){const A=new THREE.Group(),Z=new THREE.Group();R.g.add(A,Z);return[A,Z]}
function bedG(g,x,z,c){const b=new THREE.Group();bx(b,3.2,0.5,1.4,0xb98a5e,0,0.3,0);bx(b,3.1,0.2,1.34,0xffffff,0,0.62,0);bx(b,0.14,1.2,1.4,0xa57a50,-1.6,0.7,0);bx(b,0.7,0.22,1.0,0xeef2ff,-1.15,0.8,0);b.position.set(x,0,z);g.add(b);return b}
function laptopG(R,x,y,z,g=R.g){bx(g,0.8,0.04,0.45,0x8d95a5,x,y,z);const s=bx(g,0.8,0.5,0.03,0xaab2c2,x,y+0.25,z+0.22);s.rotation.x=0.18}
function tableG(g,x,z,w=1.8,h=0.72,c=0xc9a27a){bx(g,w,0.08,0.9,c,x,h,z);for(const s of[-1,1])bx(g,0.08,h,0.08,0xa98258,x+s*(w/2-0.1),h/2,z)}
const ROOM=[];
// 1 ISFP: 쿠션에 앉기 → 드러눕기
ROOM[0]=R=>{const f=0.44*R.D,c=cal(R,f);const[A,Z]=AB(R);
  const so=new THREE.Group();bx(so,3.3,0.55,1.3,0x8fdcb8,0,0.3,0);bx(so,3.3,0.8,0.25,0x7cc9a5,0,0.85,-0.55);for(const s of[-1,1])bx(so,0.28,0.85,1.3,0x7cc9a5,s*1.6,0.45,0);so.position.set(0.5,0,0);R.g.add(so);
  const m=P(R,{shirt:0x6fc79e,f:true,bob:true},0.5,0.25,0,A);sitPose(m);m.userData.hip.position.y=0.7;
  const s=P(R,{shirt:0x6fc79e,f:true,bob:true,smile:false},1.0,0.2,0,Z);s.rotation.z=Math.PI/2;s.position.y=0.86;bx(Z,1.9,0.4,1.1,0xfff0c8,1.05,0.95,0.15);bx(Z,0.5,0.16,0.9,0xffffff,-0.85,0.6,0.05);
  const b1=B(R,0.6,2.45,'첫날은 쉬는 거지~',{fs:68}),b2=B(R,0.1,2.1,'월요일부터 하자.',{fs:70});
  return lt=>{const n=lt>=f;A.visible=!n;Z.visible=n;c(lt);arms(m,-0.9);m.userData.head.rotation.z=Math.sin(lt*3)*0.08;popB(b1,lt,0.08,f);popB(b2,lt,f+0.25)}};
// 2 ESTJ: 가족 계획표
ROOM[1]=R=>{const f=0.42*R.D,c=cal(R,f);const dr=k=>(x,w,h)=>{x.fillStyle='#fffdf0';x.fillRect(0,0,w,h);x.fillStyle='#2f9a78';x.fillRect(0,0,w,70);T(x,'우리 가족 계획표',w/2,37,42,'#fff');['아빠 물 8잔','엄마 산책','동생 일기'].forEach((s,i)=>{const y=115+i*62;T(x,s,20,y,36,'#333','left');for(let j=0;j<3;j++){x.strokeStyle='#2f9a78';x.lineWidth=5;x.strokeRect(w-150+j*46,y-17,34,34);if(k&&!(i===0&&j>0))T(x,'✔',w-133+j*46,y-2,38,'#2f9a78')}})};
  const p0=panel(R.g,'estj0',2.1,1.5,1.5,3.4,-1.9,dr(0)),p1=panel(R.g,'estj1',2.1,1.5,1.5,3.4,-1.9,dr(1));
  const m=P(R,{shirt:0x3fa583,pants:0x2c4058},-0.75,0.6,0.35),d=P(R,{shirt:0xc8a888},1.0,0.5,-0.3),mo=P(R,{shirt:0xe8a0a0,f:true},2.15,0,-0.45);const sw=sweatD(d);
  const b1=B(R,-0.75,2.1,'전원 집합!!',{fs:72}),b2=B(R,-0.55,2.1,'아빠, 물 두 잔 밀렸어요.',{fs:62}),b3=B(R,1.75,1.95,'…',{fs:80});b2.position.x=-0.9;
  return lt=>{const n=lt>=f;c(lt);p0.visible=!n;p1.visible=n;[m,d,mo].forEach(standPose);armUp(m,1,n?0:1);if(n)arms(m,0,-1.3*ease((lt-f-0.2)/0.2));setFace(m,false);setFace(d,!n);setFace(mo,!n);sw.visible=lt>f+0.7;sw.position.y=0.42-((lt*0.8)%1)*0.15;popB(b1,lt,0.08,f);popB(b2,lt,f+0.2);popB(b3,lt,f+1.0)}};
// 3 INFP: 새해 첫 곡
ROOM[2]=R=>{const f=0.42*R.D,c=cal(R,f);R.wall.material=lamb(0x7d6fb8);cushion(R,0.3,0.2,0xd9c8ff);const m=person(R.r,{shirt:0xb9a3f0,f:true});m.position.set(0.3,0,0.35);sitPose(m);m.userData.hip.position.y=0.62;R.g.add(m);const ph=phone(R);
  const h=m.userData.head,bd=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.03,10,28,Math.PI),smooth(0xff7f9f));bd.position.y=0.27;h.add(bd);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,0.1,20),smooth(0xff7f9f));e.rotation.z=Math.PI/2;e.position.set(s*0.31,0.24,0);h.add(e)}
  const ns=[];for(let k=0;k<5;k++){const q=textSprite(k%2?'♪':'♬',80,'#fff',0.0062);R.g.add(q);ns.push({q,ph:k/5,x:0.3+(k%2?1:-1)*(0.7+k*0.12)})}
  const b1=B(R,0.3,2.35,'첫 곡이 올해를 정한대…',{fs:62}),b2=B(R,0.3,2.35,'…이건 가사가 좀 슬픈데.',{fs:62}),ch=C(R,0.75,3.2,'후보 84곡 · 들은 노래 0곡',{fs:46});
  return lt=>{c(lt);m.userData.arms.forEach((a,j)=>{a.rotation.x=-1.2;a.rotation.z=j?-0.28:0.28});R.scene.updateMatrixWorld();handW(m,0,_a);handW(m,1,_b);ph.position.lerpVectors(_a,_b,0.5);ph.position.y+=0.14;ph.rotation.x=-0.7;h.rotation.x=0.15;h.rotation.z=Math.sin(lt*3)*0.1;setFace(m,lt<f);
    ns.forEach(o=>{const l=(lt*0.6+o.ph)%1,k=Math.sin(l*Math.PI);o.q.position.set(o.x,1.2+l*1.1,0.3);o.q.scale.set(o.q.userData.base[0]*k,o.q.userData.base[1]*k,1)});popB(b1,lt,0.08,f);popB(b2,lt,f+0.2);popC(ch,lt,f+0.7)}};
// 4 INTJ: 몇 년도 거?
ROOM[3]=R=>{const f=0.68*R.D,c=cal(R,f);const q=P(R,{shirt:0x8cc9a0},-1.25,0.0,0.35),m=P(R,{shirt:0x5d6aa8,pants:0x2c2f40,smile:false},1.25,0.0,-0.35);table(R,0,0.5,2.9,0.72);
  const bk=new THREE.Group();bx(bk,1.0,1.15,0.45,0x34406a,0,0.57,0);bx(bk,0.92,1.17,0.36,0xfff8ea,0.05,0.58,0);const pl=new THREE.Mesh(new THREE.PlaneGeometry(0.88,0.75),basicTex('intj',220,188,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);T(x,'인생 계획',w/2,56,46,'#34406a');T(x,'2027~2037',w/2,128,40,'#e2455a')}));pl.position.set(0,0.62,0.235);bk.add(pl);R.g.add(bk);
  const b0=B(R,-1.1,2.3,'새해 계획 있어?',{fs:64}),b1=B(R,1.25,2.3,'몇 년도 거?',{fs:72}),b2=B(R,-1.1,2.3,'…집에 가도 돼?',{fs:64}),ch=C(R,0.9,3.2,'지금 2031년 설명 중',{fs:48});const t0=0.33*R.D;
  return lt=>{c(lt);standPose(q);standPose(m);const k=clamp01((lt-t0+0.12)/0.12);bk.visible=k>0;bk.position.set(0,0.76+(1-k*k)*1.3,0.5);if(lt>t0-0.3)arms(m,-1.3,0);if(lt>f)arms(m,-1.3,-1.5+Math.sin(lt*9)*0.25,0,0.3);q.userData.hip.position.y=0.8+Math.max(0,0.1-(lt-t0)*0.5)*(lt>t0?1:0);setFace(q,lt<t0);q.userData.head.rotation.x=lt>f?0.35:0;
    popB(b0,lt,0.05,t0-0.05);popB(b1,lt,t0,f);popB(b2,lt,f+0.15);popC(ch,lt,f+0.05)}};
// 5 ESFP: 아껴 쓰자 → 택배 5개
ROOM[4]=R=>{const f=0.42*R.D,c=cal(R,f);const m=P(R,{shirt:0xb9e84d,f:true},0.2,0.5);const B5=[];[[-1.35,0,0.3,1.0],[-1.3,0.78,0.25,0.8],[1.75,0,0.1,1.05],[1.8,0.82,0.1,0.8],[1.7,1.44,0.15,0.6]].forEach(([x,y,z,s])=>{const g=new THREE.Group();bx(g,s,s*0.78,s*0.85,0xd9a868,0,s*0.39,0);bx(g,s*0.2,s*0.79,s*0.86,0xf2dcb0,0,s*0.39,0);g.position.set(x,y,z);R.g.add(g);B5.push([g,y])});
  const led=new THREE.Group();bx(led,0.5,0.62,0.07,0xff8fb8,0,0,0);const lp=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.62),basicTex('led',150,186,(x,w,h)=>{x.fillStyle='#ffb8d4';x.fillRect(0,0,w,h);T(x,'가계부',w/2,58,44,'#fff');T(x,'♥',w/2,126,70,'#ff4f8a')}));lp.position.z=0.04;led.add(lp);R.scene.add(led);
  const b1=B(R,0.2,2.6,'올해는 돈 아껴 쓸 거야!',{fs:64}),b2=B(R,0.2,2.45,'가계부가 너무 예뻐서…',{fs:64}),ch=C(R,0.75,3.3,'택배 5개 도착',{fs:50});
  return lt=>{const n=lt>=f;c(lt);standPose(m);if(!n){armUp(m,0,1);armUp(m,1,1);m.userData.hip.position.y=0.8+Math.abs(Math.sin(lt*9))*0.2}else arms(m,-1.2,-1.2,0.3,-0.3);
    R.scene.updateMatrixWorld();handW(m,0,_a);handW(m,1,_b);led.visible=n;led.position.lerpVectors(_a,_b,0.5);led.position.z+=0.08;led.position.y+=0.1;m.userData.head.rotation.z=n?Math.sin(lt*4)*0.1:0;
    B5.forEach(([g,y],i)=>{const k=clamp01((lt-f-i*0.08)/0.12);g.visible=k>0;g.position.y=y+(1-k*k)*1.5});popB(b1,lt,0.08,f);popB(b2,lt,f+0.55);popC(ch,lt,f+0.3)}};
// 6 INTP: 왜 1월 1일이 새해지?
ROOM[5]=R=>{const f=0.44*R.D,c=cal(R,f);const[A,Z]=AB(R);const a=P(R,{shirt:0x5fbccc,smile:false},0.1,0.5,-0.5,A),m=P(R,{shirt:0x5fbccc,smile:false},0.5,-0.2,0,Z);tableG(Z,0.5,0.7,2.6);laptopG(R,0.5,0.78,0.65,Z);
  const r=rng(3);for(const[x,z,n,y]of[[-0.55,0.7,7,0.76],[1.5,0.7,9,0.76],[2.45,0,12,0.02],[-1.4,0,9,0.02]])for(let i=0;i<n;i++){const q=bx(Z,0.5,0.1,0.36,pick(r,[0xe8858a,0x8ab4e8,0xf2c86a,0x9ad19a,0xc9a8ff]),x,y+0.05+i*0.1,z);q.rotation.y=(r()-0.5)*0.4}
  const b1=B(R,0.55,2.4,'근데 왜 1월 1일이 새해지?',{fs:60}),b2=B(R,0.5,2.4,'…로마까지 왔네.',{fs:68}),ch=C(R,0.85,3.2,'달력의 역사 · 3일째',{fs:50});
  return lt=>{const n=lt>=f;A.visible=!n;Z.visible=n;c(lt);armUp(a,1,0);arms(a,-2.2,-0.5,-0.25,-0.5);a.userData.head.rotation.z=-0.14*ease(lt/0.4);arms(m,-1.05+Math.sin(lt*26)*0.09,-1.05-Math.sin(lt*26)*0.09);m.userData.head.rotation.x=0.18;popB(b1,lt,0.08,f);popB(b2,lt,f+0.2);popC(ch,lt,f+0.6)}};
// 7 ESFJ: 약속 줄이기 → 달력이 꽉 참
ROOM[6]=R=>{const f=0.4*R.D,c=cal(R,f);const W=['점심','생일','카페','모임','저녁','영화','등산','집들이','술','돌잔치'],CO=['#ff8f7a','#ffb84d','#6fb8ff','#7ccf8f','#c49aff'];
  // 1월 약속 달력: 칸이 n개 채워진 상태를 단계별로
  const ps=[0,4,9,15,21,27].map(n=>panel(R.g,'esfj'+n,2.75,1.75,1.35,3.47,-1.9,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#ff7f6a';x.fillRect(0,0,w,62);T(x,'1월 약속',w/2,33,42,'#fff');const cw=w/7,rh=(h-66)/4;for(let i=0;i<28;i++){const X=(i%7)*cw,Y=66+Math.floor(i/7)*rh;x.strokeStyle='#e4dcd8';x.lineWidth=3;x.strokeRect(X,Y,cw,rh);T(x,i+1,X+14,Y+17,20,'#999');const k=(i*11+3)%28;if(k<n){x.fillStyle=CO[k%5];rr(x,X+5,Y+30,cw-10,rh-37,10);x.fill();T(x,W[k%10],X+cw/2,Y+30+(rh-37)/2,W[k%10].length>2?22:27,'#fff')}}}));
  const m=P(R,{shirt:0xff9e8a,f:true},-0.75,0.6,0.15);const ph=phone(R);
  const b1=B(R,-0.15,2.05,'올해는 약속 좀 줄일 거야!',{fs:60}),b2=B(R,-0.35,2.05,'어머 당연히 가야지~!!',{fs:64}),ch=C(R,1.2,0.75,'이번 달 약속 27개',{fs:50});
  return lt=>{const n=lt>=f;c(lt);standPose(m);const k=n?Math.min(5,Math.floor((lt-f-0.05)/0.14)+1):0;ps.forEach((p,i)=>p.visible=i===k);ph.visible=n;
    if(!n)arms(m,-0.9,-0.9,0.9,-0.9);else{m.userData.hip.position.y=0.8+Math.abs(Math.sin(lt*9))*0.09;arms(m,-1.2+Math.sin(lt*10)*0.35,-2.8,0.2,0.04);R.scene.updateMatrixWorld();m.userData.head.getWorldPosition(_a);ph.position.set(_a.x+0.33,_a.y+0.24,_a.z+0.08);ph.rotation.set(0,1.3,0.12)}
    m.userData.head.rotation.z=n?Math.sin(lt*6)*0.08:0;popB(b1,lt,0.08,f);popB(b2,lt,f+0.25);popC(ch,lt,f+0.8)}};
// 8 INFJ: 새벽까지 신경 씀
ROOM[7]=R=>{const f=0.4*R.D,c=cal(R,f);const[A,Z]=AB(R);const a=P(R,{shirt:0xc995e6,f:true},0.5,0.5,0,A);
  bedG(Z,0.6,0.2,0);const m=P(R,{shirt:0xc995e6,f:true,smile:false},0.0,0.25,0,Z);sitPose(m);m.position.y=0.28;m.userData.legs.forEach(l=>l.visible=false);bx(Z,2.3,0.45,1.5,0x9a86d8,1.0,0.88,0.22);
  const dk=new THREE.Mesh(new THREE.PlaneGeometry(RW,RH),new THREE.MeshBasicMaterial({color:0x101a48,transparent:true,opacity:0.55,depthWrite:false}));dk.position.set(0,RH/2,-0.9);Z.add(dk);
  const b1=B(R,0.5,2.45,'올해는 남 신경 안 써.',{fs:66}),b2=B(R,0.3,2.35,'…근데 걔, 웃는데 눈이 슬펐어.',{fs:58}),ch=C(R,1.3,3.2,'AM 3:12',{fs:56});
  return lt=>{const n=lt>=f;A.visible=!n;Z.visible=n;c(lt);standPose(a);arms(a,-0.9,-0.9,0.9,-0.9);a.userData.head.rotation.x=-0.12;arms(m,-1.3,-1.3,0.3,-0.3);m.userData.head.rotation.z=Math.sin(lt*2)*0.06;popB(b1,lt,0.08,f);popB(b2,lt,f+0.25);popC(ch,lt,f+0.05)}};
// 9 ESTP: 그냥 하면 되지
ROOM[8]=R=>{const f=0.44*R.D,c=cal(R,f);const q=P(R,{shirt:0x8ab4e0},-0.95,-0.1,0.2);table(R,-0.95,0.6,1.7,0.72);const pp=new THREE.Mesh(new THREE.PlaneGeometry(0.85,0.68),basicTex('plan',255,204,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);T(x,'2027 계획',w/2,42,44);x.strokeStyle='#c4c8d8';x.lineWidth=4;for(let i=0;i<4;i++){x.beginPath();x.moveTo(18,88+i*30);x.lineTo(w-18,88+i*30);x.stroke()}}));pp.position.set(-0.95,1.0,0.85);pp.rotation.x=-0.6;R.g.add(pp);
  const m=P(R,{shirt:0xff6b6b},1.15,0.4,-0.4);const Z=new THREE.Group();R.g.add(Z);for(const s of[0,0.16]){const k=bx(Z,0.11,2.3,0.05,0x3aa0ff,2.0+s,1.15,0.35);k.rotation.z=-0.06}
  const h=m.userData.head,gg=new THREE.Group();const bd=new THREE.Mesh(new THREE.TorusGeometry(0.275,0.03,8,36),smooth(0x2a2a33));bd.rotation.x=Math.PI/2-0.2;bd.position.y=0.38;gg.add(bd);const gl=new THREE.Mesh(new THREE.CapsuleGeometry(0.085,0.2,10,20),smooth(0xff9a3d));gl.rotation.z=Math.PI/2;gl.scale.z=0.5;gl.position.set(0,0.42,0.25);gg.add(gl);h.add(gg);const sw=sweatD(q);
  const b1=B(R,0.75,2.45,'그걸 왜 써? 그냥 하면 되지.',{fs:60}),b2=B(R,1.1,2.45,'너 아직도 쓰냐?',{fs:68}),ch=C(R,0.85,3.25,'스키 · 번지점프 · 부산 ✔',{fs:48});
  return lt=>{const n=lt>=f;c(lt);standPose(m);Z.visible=gg.visible=n;q.userData.head.rotation.x=0.25;arms(q,-1.0,-1.25+Math.sin(lt*20)*0.06,0.2,-0.2);arms(m,n?-1.3:-0.9,n?-0.3:0,-0.3,n?0.7:0.4);m.position.y=n?Math.max(0,0.7*(1-((lt-f)/0.25)**2)):0;setFace(q,false);sw.visible=lt>f+0.7;sw.position.y=0.42-((lt*0.8)%1)*0.15;popB(b1,lt,0.08,f);popB(b2,lt,f+0.35);popC(ch,lt,f+0.1)}};
// 10 ISFJ: 귀찮은 일 거절하기 → 0.1초 만에 들어줌, 속마음은 귀찮음
ROOM[9]=R=>{const f=0.36*R.D,g=0.56*R.D,h=0.78*R.D,c=cal(R,f);const m=P(R,{shirt:0x95d38e,f:true,bob:true},0.5,0.5),q=P(R,{shirt:0x6c8ebf},-0.9,0.5,0.55);const st=new THREE.Group();for(let i=0;i<7;i++)bx(st,0.62,0.07,0.44,i%2?0xffffff:0xe2e6f0,(i%3-1)*0.015,i*0.07,0);R.scene.add(st);
  const b1=B(R,0.45,2.45,'올해는 귀찮은 일 거절할 거야!',{fs:56}),b0=B(R,-0.8,2.35,'혹시 이것 좀…',{fs:66}),b2=B(R,0.95,2.4,'네!! 괜찮아요!!',{fs:70}),ch=C(R,0.95,3.2,'고민한 시간 0.1초',{fs:50});
  // 속마음 구름
  const th=new THREE.Group();const cl=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(620,250,(x,w,hh)=>{x.fillStyle='rgba(70,72,96,0.94)';for(const[a,b2,r2]of[[0.14,0.55,66],[0.3,0.36,78],[0.5,0.34,84],[0.7,0.36,78],[0.86,0.55,66],[0.68,0.66,70],[0.32,0.66,70],[0.5,0.64,76]]){x.beginPath();x.arc(a*w,b2*hh,r2,0,7);x.fill()}T(x,'…아, 귀찮은데.',w/2,hh*0.5,62,'#fff')}),transparent:true,depthWrite:false}));cl.renderOrder=12;R.g.add(cl);const d1=new THREE.Mesh(new THREE.SphereGeometry(0.08,14,10),basic(0x50526c)),d2=new THREE.Mesh(new THREE.SphereGeometry(0.05,14,10),basic(0x50526c));R.g.add(d1,d2);
  return lt=>{const n=lt>=f,s=lt>=h;c(lt);standPose(m);standPose(q);q.visible=st.visible=n;m.position.x=n?1.15:0.5;m.rotation.y=n?-0.3:0;const k=ease((lt-g)/0.13);if(!n)arms(m,0,-2.5,0,0.3);else{arms(q,-0.95*(1-k));arms(m,-0.95*k)}setFace(m,lt>=g);st.position.set(R.x-0.42+1.38*k,R.y+0.78,1.12);
    m.userData.head.rotation.z=s?-0.08:0;popB(b1,lt,0.08,f);popB(b0,lt,f+0.08,g-0.02);popB(b2,lt,g,h);popC(ch,lt,g+0.12,h+9);
    const z=s?pop((lt-h)/0.22):0;cl.visible=d1.visible=d2.visible=z>0.01;cl.scale.set(2.75*z,1.1*z,1);cl.position.set(1.05,2.62,0.9);d1.position.set(1.42,2.1,0.8);d2.position.set(1.36,1.97,0.8)}};
// 11 ENTJ: 전부 ✔ 다음.
ROOM[10]=R=>{const f=0.4*R.D,c=cal(R,f);const L=['매출 2배','책 50권','마라톤','자격증 3개','새 사업'];const bs=[];for(let n=0;n<=5;n++)bs.push(panel(R.g,'entj'+n,2.3,2.0,1.45,3.1,-1.9,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);T(x,'2027년 목표',w/2,42,52,'#5a3ac8');L.forEach((s,i)=>{const y=112+i*62;T(x,s,30,y,44,'#333','left');x.strokeStyle='#999';x.lineWidth=5;x.strokeRect(w-82,y-21,42,42);if(i<n)T(x,'✔',w-60,y-5,58,'#e2455a')})},0xb8b0c8));
  const m=P(R,{shirt:0xa57ff0,pants:0x2b2438},-0.6,0.6,0.3);bx(m.userData.hip,0.07,0.34,0.02,0x2b2438,0,0.45,0.17);
  const b1=B(R,-0.75,2.2,'적당하네.',{fs:74}),b2=B(R,-0.75,2.2,'다음.',{fs:90});
  return lt=>{const n=Math.max(0,Math.min(5,Math.floor((lt-f-0.15)/0.1)+1));bs.forEach((b,i)=>b.visible=i===(lt<f?0:n));c(lt);standPose(m);if(lt<f)arms(m,-0.9,-0.9,0.9,-0.9);else arms(m,0,lt>f+0.8?-1.5:-2.1+Math.sin(lt*30)*0.1,0,0.35);setFace(m,lt<f);popB(b1,lt,0.08,f);popB(b2,lt,f+0.85)}};
// 12 ISTJ: 연도만 고침
ROOM[11]=R=>{const f=0.56*R.D,g=0.3*R.D,c=cal(R,f);const dr=(d,red,ck)=>(x,w,h)=>{x.fillStyle='#fffdf4';x.fillRect(0,0,w,h);T(x,'202',118,46,62);T(x,d,193,46,62,red?'#e2455a':'#333');T(x,'계획',300,46,54);['6시 기상','가계부 쓰기','주 3회 운동','책 월 2권'].forEach((s,i)=>{const y=125+i*68;T(x,s,30,y,44,'#333','left');T(x,ck?'✔':'□',w-50,y,48,'#3a6ac8')})};
  const a=panel(R.g,'istj6',2.15,1.9,1.45,3.2,-1.9,dr('6',0,1),0x8a6a4a),b=panel(R.g,'istj7',2.15,1.9,1.45,3.2,-1.9,dr('7',1,0),0x8a6a4a),d=panel(R.g,'istj8',2.15,1.9,1.45,3.2,-1.9,dr('7',0,1),0x8a6a4a);
  const m=P(R,{shirt:0x7fa8e0,pants:0x2c4058,smile:false},-0.5,0.3,0.4);bx(m.userData.hip,0.07,0.34,0.02,0x223060,0,0.45,0.17);
  const b1=B(R,-0.75,2.15,'됐다.',{fs:80}),b2=B(R,-0.75,1.95,'작년에도 다 지켰는데요.',{fs:58});b2.position.x=-0.95;
  return lt=>{const n=lt>=f;c(lt);a.visible=lt<g;b.visible=lt>=g&&!n;d.visible=n;standPose(m);if(!n)arms(m,0,-2.3+Math.sin(lt*24)*0.12*(lt<g?1:0),0,0.4);m.rotation.y=n?0.05:0.4;popB(b1,lt,g+0.1,f);popB(b2,lt,f+0.15)}};
// 13 ENFJ: 친구 계획만
ROOM[12]=R=>{const f=0.42*R.D,c=cal(R,f);const m=P(R,{shirt:0xffb3d9,f:true},0.35,0.6);const fr=[P(R,{shirt:0x6c8ebf},-1.0,-0.1,0.4),P(R,{shirt:0x90b86c},1.75,-0.1,-0.4)];const nb=bx(R.scene,0.4,0.52,0.04,0xffffff,0,0,0);const ph=phone(R);
  const b1=B(R,0.35,2.45,'다들 계획 뭐야? 적어 줄게!!',{fs:60}),b2=B(R,0.35,2.45,'운동했어? 너무 잘했다!!',{fs:62}),ch=C(R,0.6,3.25,'친구 계획 12개 · 내 계획 빈칸',{fs:44});const hs=[];for(let k=0;k<6;k++){const h=textSprite('♥',76,'#ff8fb3',0.006);R.g.add(h);hs.push({h,ph:k/6,x:0.35+(k-2.5)*0.45})}
  return lt=>{const n=lt>=f;c(lt);standPose(m);fr.forEach(p=>{standPose(p);p.visible=!n});nb.visible=!n;ph.visible=n;if(!n){arms(m,-1.2,-1.35+Math.sin(lt*24)*0.08,0.25,-0.35);holdAt(R.scene,nb,m,0,0.12,0.12);nb.rotation.x=-0.5}else{look(R,m,ph,1);m.userData.arms[0].rotation.x=-2.7;m.userData.hip.position.y=0.8+Math.abs(Math.sin(lt*7))*0.08}
    hs.forEach(q=>{const l=(lt*0.8+q.ph)%1,k=n?Math.sin(l*Math.PI):0;q.h.position.set(q.x,1.2+l*1.1,0.1);q.h.scale.set(q.h.userData.base[0]*k,q.h.userData.base[1]*k,1)});popB(b1,lt,0.08,f);popB(b2,lt,f+0.15);popC(ch,lt,f+0.6)}};
// 14 ENTP: 이것도 계획이네?
ROOM[13]=R=>{const f=0.5*R.D,c=cal(R,f);const m=P(R,{shirt:0xffa94d},0.4,0.5);const b1=B(R,0.4,2.45,'올해 계획은, 계획 안 세우기.',{fs:60}),b2=B(R,0.4,2.45,'…어?',{fs:84}),b3=B(R,0.4,2.45,'이것도 계획이네?',{fs:70});
  return lt=>{const n=lt>=f;c(lt);standPose(m);if(!n)arms(m,0,-2.6,-0.4,0.25);else arms(m,-0.7,-2.0,0.6,-0.5);const k=clamp01((lt-f-0.1)/0.2);m.position.y=Math.sin(k*Math.PI)*0.2;m.userData.head.rotation.z=lt>f+0.5?0.16:0;setFace(m,!n);popB(b1,lt,0.08,f);popB(b2,lt,f+0.1,f+0.52);popB(b3,lt,f+0.55)}};
// 15 ENFP: 머리 위 플래너
ROOM[14]=R=>{const f=0.42*R.D,c=cal(R,f);const m=P(R,{shirt:0xff8fc8,f:true},0.4,0.5);const tex=basicTex('planner',200,240,(x,w,h)=>{x.fillStyle='#ffe14d';x.fillRect(0,0,w,h);T(x,'2027',w/2,50,62,'#ff4f8a');T(x,'목표 100개',w/2,112,35);T(x,'★',40,185,54,'#ff6b6b');T(x,'♥',100,185,54,'#ff4f8a');T(x,'★',160,185,54,'#3aa0ff')});const mk=(g,s)=>{const q=new THREE.Group();bx(q,1.0,1.2,0.12,0xff8fc8,0,0,-0.08);const p=new THREE.Mesh(new THREE.PlaneGeometry(0.92,1.1),tex);p.position.z=0.0;q.add(p);q.scale.setScalar(s);g.add(q);return q};
  const pa=mk(R.g,1),pb=mk(m.userData.head,0.56);pb.position.set(0,0.62,0.05);pb.rotation.x=-0.95;const Z=new THREE.Group();R.g.add(Z);const r=rng(9);for(let i=0;i<12;i++){const q=bx(Z,0.35+r()*0.2,0.09,0.3,pick(r,[0xff8fc8,0xffe14d,0x9df2c8,0x8ab4e8,0xffffff]),(r()<0.5?-1:1)*(1+r()*1.6),0.06,-1+r()*2.2);q.rotation.y=r()*3}
  const b1=B(R,0.4,2.5,'목표 100개!! 올해는 진짜야!!',{fs:60}),b2=B(R,0.4,2.72,'근데 플래너 어디 뒀지?',{fs:64});
  return lt=>{const n=lt>=f;c(lt);standPose(m);pa.visible=!n;pb.visible=Z.visible=n;if(!n){const j=Math.abs(Math.sin(lt*9))*0.15;m.position.y=j;arms(m,-1.3,-1.3,0.3,-0.3);pa.position.set(0.4,0.92+j,1.15);m.rotation.y=0}else{m.position.y=0;arms(m,-0.5,-0.5,-0.9,0.9);m.rotation.y=Math.sin((lt-f)*4.5)*0.55}setFace(m,!n);popB(b1,lt,0.08,f);popB(b2,lt,f+0.2)}};
// 16 ISTP: 없는데. → 스트레스 0% 1등
ROOM[15]=R=>{const f=0.44*R.D,c=cal(R,f);const[A,Z]=AB(R);const q=P(R,{shirt:0xf0b090,f:true},-0.75,0.5,0.35,A),a=P(R,{shirt:0xd8aa3c,smile:false},0.95,0.5,-0.3,A);
  bx(Z,1.3,0.6,0.9,0xffe14d,0.4,0.3,0.7);bx(Z,1.36,0.08,0.96,0xffffff,0.4,0.62,0.7);const m=P(R,{shirt:0xd8aa3c,smile:false},0.4,0.7,0,Z);m.position.y=0.66;
  const tr=new THREE.Group();const cu=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.09,0.3,20),smooth(0xffc830));cu.position.y=0.32;tr.add(cu);bx(tr,0.06,0.16,0.06,0xffc830,0,0.12,0);bx(tr,0.24,0.08,0.24,0x8a5a30,0,0.03,0);R.scene.add(tr);
  const O=[[-1.7,0.2,0x66c2a5],[-0.75,-0.6,0xff8fc8,1],[1.55,-0.6,0x8fa0ff],[2.45,0.2,0xc8ff4d,1]].map(([x,z,s,f2],i)=>{const p=P(R,{shirt:s,f:!!f2,smile:false},x,z,x<0.4?0.35:-0.35,Z);return p});
  const b0=B(R,-0.6,2.35,'새해 계획은?',{fs:66}),b1=B(R,0.95,2.35,'없는데.',{fs:78}),b2=B(R,0.4,2.72,'…오.',{fs:84}),ch=C(R,0.95,3.55,'새해 계획 스트레스 0% · 1등',{fs:46,z:0.4});
  return lt=>{const n=lt>=f;A.visible=!n;Z.visible=tr.visible=n;c(lt);standPose(a);standPose(q);standPose(m);arms(m,0,-1.3,0,0.1);R.scene.updateMatrixWorld();handW(m,1,_a);tr.position.set(_a.x,_a.y+0.05,_a.z+0.12);O.forEach((p,i)=>{standPose(p);arms(p,-0.9,-0.9,0.9,-0.9);p.userData.hip.position.x=lt>f+0.8?Math.sin(lt*38+i*2)*0.03:0});popB(b0,lt,0.05,0.2*R.D);popB(b1,lt,0.21*R.D,f);popC(ch,lt,f+0.12);popB(b2,lt,f+0.75)}};
// ---------- 타이틀 · 16칸 · 엔딩 (빼빼로편과 같은 흐름) ----------
const ACT=0.35;
S[0]=()=>{bgEl.style.background=SKY;const {scene,rooms}=world(-1,{sign:true});const C=new THREE.PerspectiveCamera(55,W/H,0.1,400);
  ui.innerHTML='<div class="tag" style="white-space:nowrap">2027 새해 특집</div><div class="title1 out" style="font-size:138px">MBTI별 새해 계획</div><div class="title2 out" style="color:#ff5a6e;font-size:190px">3일 뒤</div>';
  const tag=ui.querySelector('.tag'),t1=ui.querySelector('.title1'),t2=ui.querySelector('.title2');const P0=new THREE.Vector3(0,10,46),L0=new THREE.Vector3(0,15.6,0),E=camPose(0);
  return t=>{const D=DURS[0];rooms.forEach(q=>q.upd(t*1.2));const z=ease((t-(D-0.7))/0.7);C.position.lerpVectors(P0,E.p,z);C.position.z-=(1-z)*t*1.1;C.lookAt(new THREE.Vector3().lerpVectors(L0,E.l,z));const fo=1-clamp01((t-(D-0.55))/0.25);tag.style.transform=`translateX(-50%) scale(${pop((t+0.2)/0.3)})`;tag.style.opacity=fo;
    t1.style.transform=`scale(${pop((t+0.2)/0.35)})`;t1.style.opacity=fo;t2.style.transform=`scale(${pop((t+0.1)/0.35)})`;t2.style.opacity=fo;renderer.render(scene,C)}};
for(let i=0;i<16;i++)S[i+1]=()=>{bgEl.style.background=SKY;const [name,col,desc]=TYPES[i];const {scene,rooms}=world(i);const C=new THREE.PerspectiveCamera(55,W/H,0.1,400);
  div('ptag','MBTI별 새해 계획');const mb=div('mb out',name),cp=div('cap out',desc);div('num',`${i+1}/16`);mb.style.color=col;const A=camPose(Math.max(0,i-1)),E=camPose(i);const upd=rooms[i].upd;
  return t=>{const k=i===0?1:ease(t/ACT);C.position.lerpVectors(A.p,E.p,k);C.position.z-=0.12*t;C.lookAt(new THREE.Vector3().lerpVectors(A.l,E.l,k));upd(Math.max(0,t-ACT+0.15));mb.style.transform=`scale(${pop((t-0.05)/0.3)})`;mb.style.opacity=clamp01((t-0.05)/0.08);cp.style.transform=`scale(${0.85+0.15*pop((t-0.1)/0.18)})`;cp.style.opacity=clamp01((t-0.1)/0.1);renderer.render(scene,C)}};
S[17]=()=>{const SKN='linear-gradient(#ff9a7a,#ffc98a 45%,#ffe9b8 75%)';bgEl.style.background=SKN;const {scene,rooms}=world(-1,{ground:0xe8c8a0,tree:0xd0906a});const r=rng(77);const C=new THREE.PerspectiveCamera(55,W/H,0.1,400);
  const ppl=[person(r,{shirt:0xffa94d}),person(r,{shirt:0xff8fc8,f:true}),person(r,{shirt:0x8fbfff})];ppl.forEach((p,k)=>{p.position.set((k-1)*2.0,-0.3,25);scene.add(p)});
  const e1=div('end1 out','새해 복<br>많이 받으세요!'),e2=div('end2 out','여러분은 어떤 유형인가요?');e1.style.fontSize='128px';e1.style.color='#ffe14d';e2.style.top='590px';e2.style.fontSize='62px';const A=camPose(15),P1=new THREE.Vector3(0,4.5,42),L1=new THREE.Vector3(0,11,0);
  return t=>{rooms.forEach(q=>q.upd(2.4+t*0.3));const k=ease(t/0.9);C.position.lerpVectors(A.p,P1,k);C.lookAt(new THREE.Vector3().lerpVectors(A.l,L1,k));C.position.z+=t*0.12;
    const bw=ease((t-1.55)/0.3)*(1-ease((t-2.5)/0.3));ppl.forEach((p,j)=>{standPose(p);const u=p.userData;u.hip.rotation.x=bw*0.95;u.legs.forEach(l=>l.rotation.x=-bw*0.95);if(bw<0.05){armUp(p,1,1);u.arms[1].rotation.z=0.18+Math.sin(t*7+j)*0.35}});
    e2.style.opacity=clamp01((t-0.25)/0.1);e2.style.transform=`scale(${pop((t-0.25)/0.3)})`;e1.style.opacity=clamp01((t-0.5)/0.1);e1.style.transform=`scale(${pop((t-0.5)/0.3)})`;renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}curUpd(t)};
window.getDUR=()=>DURS;
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
