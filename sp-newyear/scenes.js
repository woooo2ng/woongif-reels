const ORDER=['ISFP','ESTJ','INFP','INTJ','ESFP','INTP','ESFJ','INFJ','ESTP','ISFJ','ENTJ','ISTJ','ENFJ','ENTP','ENFP','ISTP'];
function sunrise(scene){bgEl.style.background='linear-gradient(#ff9a7a,#ffc98a 45%,#ffe9b8 70%)';addLights(scene,{hemi:2.3,dir:1.5,ground:0xd8b8a0,dpos:[2,8,9]});
  const sun=new THREE.Mesh(new THREE.CircleGeometry(5,48),new THREE.MeshBasicMaterial({color:0xfff2c0,fog:false}));sun.position.set(0,5.4,-22);scene.add(sun);const gl=glowSprite('rgba(255,230,150,1)',20);gl.position.set(0,5.4,-21.5);gl.material.opacity=0.55;scene.add(gl);
  for(const[x,h,c]of[[-9,6,0xb87a8a],[0,4,0xc88a8a],[9,7,0xa86a82],[-4,4.5,0xa87288],[5,5,0xb07a8c]]){const m=new THREE.Mesh(new THREE.ConeGeometry(h*1.3,h,7),lamb(c));m.position.set(x,h/2-1,-17);scene.add(m)}
  const g=new THREE.Mesh(new THREE.PlaneGeometry(80,60),lamb(0xe8c8a0));g.rotation.x=-Math.PI/2;scene.add(g)}
function crowd(scene,lab){const a=[];ORDER.forEach((k,i)=>{const r=Math.floor(i/4),c=i%4;const p=me(k);p.position.set((c-1.5)*0.84+(r%2?0.18:-0.18),r*0.42,1.2-r*1.05);scene.add(p);if(r)scene.add(Bx(5.4,r*0.42,1.05,[0,0xf2d8b0,0xeaca9c,0xe0bc8a][r],0,r*0.21,1.2-r*1.05));
  if(lab){const b=makeBubble(k,{bg:COL[k],fg:'#2b2b3a',fs:60,size:0.0024});b.position.y=2.02;p.add(b)}a.push(p)});return a}
// 0 타이틀
DUR[0]=3.1;S[0]=()=>{const scene=new THREE.Scene();sunrise(scene);const P=crowd(scene,0);const cam=new THREE.PerspectiveCamera(38,W/H,0.1,200);cam.position.set(0,3.1,10.4);cam.lookAt(0,2.5,-0.5);
  P.forEach(p=>face(p,'happy'));
  const tag=el('<div class="tag" style="top:215px">2027 새해 특집</div>'),t1=el('<div class="title1 out" style="top:290px;font-size:150px">MBTI별</div>'),t2=el('<div class="title2 out" style="top:455px;font-size:200px;color:#ffe14d">새해 계획</div>');
  const s=el('<div class="say" style="left:50%;top:1390px;font-size:84px;padding:26px 54px">올해는 진짜 다르다!!</div>');s.style.transformOrigin='50% 50%';
  const a=sheet('1'),b=sheet('2'),c=sheet('3','3일 뒤를 미리 봤다');a.style.zIndex=3;b.style.zIndex=2;c.style.zIndex=1;[a,b,c].forEach(q=>q.style.display='none');
  ev('cheer',0.02);ev('tada',0.05);ev('flip',1.55);ev('rip',1.75);ev('rip',2.0);ev('stamp',2.22);
  return t=>{P.forEach((p,i)=>{const q=Math.abs(Math.sin(t*6.5+i*0.9));p.userData.hip.position.y=0.8+q*0.13;const up=-2.7-q*0.25;arm(p,1,up,0.25);if(i%2)arm(p,0,up,-0.25)});
    t2.style.transform=`scale(${0.92+0.08*pop(t/0.3)})`;s.style.transform=`translateX(-50%) scale(${(0.6+0.4*pop(t/0.25))*(1+0.02*Math.sin(t*30)*clamp01(1-t))})`;
    const on=t>1.55;[a,b,c].forEach(q=>q.style.display=on?'block':'none');if(on){const k=clamp01((t-1.55)/0.14);a.style.transform=t<1.75?`translateY(${1920*(1-ease(k))}px)`:`translateY(${-2300*((t-1.75)/0.26)**2}px) rotate(${-16*(t-1.75)/0.26}deg)`;if(t>2.01)a.style.display='none';
      b.style.display=t>1.69&&t<2.28?'block':'none';c.style.display=t>1.69?'block':'none';if(t>2.0)b.style.transform=`translateY(${-2300*((t-2)/0.26)**2}px) rotate(${14*(t-2)/0.26}deg)`}
    renderer.render(scene,cam)}};
// 1 ISFP
type('ISFP',1.55,3.5,({scene,A,B,F,cA,cB})=>{room(scene,'#d8f2e4','#d8b088');rug(scene,0,0.5,3.6,2.2,'#fff6e0','#9ddcbc');sofa(scene,0,-0.35,0x8fd8b4,2.3);pottedPlant(scene,-1.35,-1.1,1.1);calBoard(scene,0.95,2.15,-1.66,0.72,4);
  const mk=(g,f)=>{const p=me('ISFP',{face:f});put(g,p,-0.15,-0.25);sit(p,0.12);const bl=Bx(1.1,0.16,0.95,f==='smile'?0xffe3ea:0xffd8a8,-0.15,0.72,0.2);g.add(bl);g.add(Bx(1.1,0.55,0.08,f==='smile'?0xffe3ea:0xffd8a8,-0.15,0.47,0.68));return p};
  for(const[x,z]of[[0.12,0.45],[0.27,0.4],[0.2,0.56]])scene.add(M(new THREE.SphereGeometry(0.075,20,14),smooth(0xff9a3d),x,0.86,z));const a=mk(A,'smile'),b=mk(B,'sleepy');const cat=mkCat();cat.position.set(0.72,0.5,-0.15);cat.rotation.y=-0.9;cat.scale.setScalar(0.85);scene.add(cat);
  const s1=say(a,'첫날은 쉬는 거지~',0.12,{t1:F}),s2=say(b,'월요일부터 하자.',F+0.4);
  return(t,tt,bb,c)=>{for(const p of[a,b])p.userData.head.rotation.z=0.1+Math.sin(t*1.6)*0.05;cat.userData.tail.rotation.z=0.5+Math.sin(t*3)*0.3;s1(t,c);s2(t,c)}});
// 2 ESTJ
type('ESTJ',1.5,3.6,({scene,A,B,F,cA,cB})=>{room(scene,'#dcefe8','#cfc4b4');cA.p=cB.p=[0,1.75,6.7];
  const fr=new THREE.Group();fr.add(Bx(1.15,2.35,0.7,0xf4f6f8,0,1.175,0),Bx(1.16,0.03,0.72,0xb8c0c8,0,1.5,0),Bx(0.05,0.5,0.06,0x8a929c,-0.45,1.15,0.38),Bx(0.05,0.35,0.06,0x8a929c,-0.45,1.85,0.38));fr.position.set(0.72,0,-1.2);scene.add(fr);
  const draw=f=>(x,w,h)=>{x.fillStyle='#fffdf0';x.fillRect(0,0,w,h);x.fillStyle='#2f9a78';x.fillRect(0,0,w,h*0.17);txt(x,'우리 가족 계획표',w/2,h*0.09,w*0.1,'#fff');['아빠 물 8잔','엄마 산책','동생 일기','나 6시 기상'].forEach((s,i)=>{const y=h*(0.28+i*0.19);txt(x,s,w*0.06,y,w*0.095,'#333','left');for(let j=0;j<3;j++){x.strokeStyle='#2f9a78';x.lineWidth=5;x.strokeRect(w*(0.62+j*0.12),y-16,32,32);if(f&&!(i===0&&j===2))txt(x,'✔',w*(0.62+j*0.12)+16,y-2,34,'#2f9a78')}})};
  const pa=board(A,0.98,1.18,0.72,1.62,-0.8,draw(0)),pb=board(B,0.98,1.18,0.72,1.62,-0.8,draw(1));
  const a=put(A,me('ESTJ',{face:'angry'}),-0.5,0.1,0.35);a.userData.m.frown.visible=false;a.userData.m.big.visible=true;arm(a,1,-1.9,0.5);arm(a,0,0,-0.5);
  const b=put(B,me('ESTJ',{face:'flat'}),-0.62,0.35,0.5);arm(b,1,-1.5,0.3);const d=put(B,mkP({style:'up',hair:0x555560,shirt:0xc8a888,pants:0x6a6a78,face:'sad',glasses:1}),0.55,0.35,-0.3);const cup=M(new THREE.CylinderGeometry(0.07,0.055,0.17,16),new THREE.MeshLambertMaterial({color:0xa8e0ff,transparent:true,opacity:0.8}),0,-0.68,0.08);d.userData.arms[0].add(cup);arm(d,0,-1.1,0.2);const sw=sweat(d);
  const s1=say(a,'전원 집합!!',0.12,{t1:F}),s2=say(b,'아빠, 물<br>두 잔 밀렸어요.',F+0.4);ev('stamp',0.28);ev('sweat',F+1.35);
  return(t,tt,bb,c)=>{const k=clamp01((t-0.12)/0.16);pa.scale.setScalar(1.7-0.7*ease(k));pa.visible=t>0.1;sw.position.y=0.4-((t*0.9)%1)*0.18;s1(t,c);s2(t,c)}});
// 3 INFP
type('INFP',1.9,4.1,({scene,A,B,F,cA,cB})=>{room(scene,'#8a7cc0','#8a6a78',{hemi:1.7,dir:0.9,sky:0xd8ccff});window2(scene,0.85,2.05,-1.66,0x26306a);const st=[];for(let i=0;i<7;i++){const s=M(new THREE.SphereGeometry(0.018,8,6),basic(0xfff6d0),0.48+((i*37)%70)/90,1.7+((i*53)%80)/100,-1.6);scene.add(s)}
  fairyLights(scene,-1.5,1.5,2.95,-1.55,10);bed(scene,0,0.1,0xd8c4ff,1.9);const mk=(g,f)=>{const p=me('INFP',{face:f});put(g,p,-0.1,0.35);sit(p,0.27);headset(p);const ph=phoneMesh();holdObj(p,1,ph);ph.rotation.x=1.2;arm(p,1,-1.45,-0.35);arm(p,0,-1.3,0.35);return p};
  const a=mk(A,'smile'),b=mk(B,'sad');const na=notes(scene,4,-0.1,1.55,0.6);
  const s1=say(a,'첫 곡이 올해를 정한대…',0.12,{t1:F}),s2=say(b,'…이건 가사가 좀 슬픈데.',F+0.35),c1=chp('후보 84곡 · 들은 노래 0곡',1345,F+1.0);ev('sparkle',0.3);
  return(t,tt,bb,c)=>{for(const p of[a,b]){p.userData.head.rotation.z=Math.sin(t*2.2)*0.07;p.userData.head.rotation.x=0.12}na(t);s1(t,c);s2(t,c);c1(t)}});
// 4 INTJ
type('INTJ',2.35,4.2,({scene,A,B,F,cA,cB})=>{room(scene,'#cdd4f2','#a88a78');cA.p=cB.p=[0,1.85,7.2];table(scene,0,0.55,2.2,0.8,0.72,0xe8dcd0);shelfWithStuff(scene,0.5,2.35,-1.5,1.7);
  const binder=(w)=>{const g=new THREE.Group();g.add(Bx(0.64,0.78,w,0x34406a,0,0.39,0),Bx(0.58,0.72,w*0.8,0xfff8ea,0.04,0.45,0));board(g,0.54,0.46,0,0.42,w/2+0.005,(x,W2,H2)=>{x.fillStyle='#fff';x.fillRect(0,0,W2,H2);txt(x,'인생 계획',W2/2,H2*0.3,H2*0.24,'#34406a');txt(x,'2027~2037',W2/2,H2*0.68,H2*0.21,'#e2455a')},0x34406a);return g};
  const mk=(g,f1,f2)=>{const p=put(g,me('INTJ',{face:f1}),0.78,-0.1,-0.25),q=put(g,friend(0,{face:f2}),-0.78,-0.1,0.25);return[p,q]};
  const[a,qa]=mk(A,'flat','happy'),[b,qb]=mk(B,'flat','sleepy');const ba=binder(0.3);ba.position.set(0.02,0.75,0.55);A.add(ba);const bb2=binder(0.3);bb2.position.set(0.02,0.75,0.55);B.add(bb2);arm(b,0,-1.9,0.1);arm(b,1,-1.2,-0.3);qb.userData.head.rotation.x=0.35;
  const s0=say(qa,'새해 계획 있어?',0.1,{t1:1.0}),s1=say(a,'몇 년도 거?',1.05,{t1:F}),c1=chp('지금 2031년 설명 중',1345,F+0.75),s3=say(qb,'…집에 가도 돼?',F+0.4);ev('thud',1.12);
  return(t,tt,bb,c)=>{const k=clamp01((t-0.98)/0.14);ba.visible=t>0.98;ba.position.y=0.75+(1-k*k)*0.9;if(t>1.12)qa.userData.head.position.y=0.62+Math.max(0,0.06-(t-1.12)*0.3);if(t>1.05)face(qa,'oh');arm(a,0,t>0.9?-1.2:0,0.1);s0(t,c);s1(t,c);s3(t,c);c1(t)}});
// 5 ESFP
type('ESFP',1.45,3.6,({scene,A,B,F,cA,cB})=>{room(scene,'#f8f0b8','#e0b088',{pat:'stripe'});rug(scene,0,0.4,3.4,2.0,'#ffd1e3','#ff8fb8',true);pottedPlant(scene,1.35,-1.2,1.1,0xff8fb8);wallFrame(scene,-0.95,2.2,-1.66,0.7,0.7,artSun);
  const a=put(A,me('ESFP',{face:'happy'}),0,0.2),b=put(B,me('ESFP',{face:'smile'}),0.25,0.35,-0.15);
  const bx=[];for(const[x,y,z,s,c]of[[-0.95,0,0.1,0.85,0xd9a868],[-0.9,0.64,0.05,0.7,0xe0b47a],[-0.98,1.17,0.1,0.55,0xd9a868],[1.05,0,-0.1,0.8,0xe0b47a],[1.0,0.6,-0.1,0.6,0xd9a868]]){const q=boxP(s,c);q.position.set(x,y,z);B.add(q);bx.push([q,y])}
  const led=board(new THREE.Group(),0.42,0.5,0,-0.66,0.2,(x,w,h)=>{x.fillStyle='#ffb8d4';x.fillRect(0,0,w,h);txt(x,'가계부',w/2,h*0.35,w*0.26,'#fff');txt(x,'♥',w/2,h*0.7,w*0.4,'#ff4f8a')},0xff8fb8);b.userData.arms[0].add(led);led.rotation.x=1.15;arm(b,0,-1.15,0.2);arm(b,1,-1.15,-0.4);
  const s1=say(a,'올해는 돈 아껴 쓸 거야!',0.1,{t1:F}),s2=say(b,'가계부가 너무 예뻐서…',F+0.95),c1=chp('택배 5개 도착',1500,F+0.45);[0,1,2,3,4].forEach(i=>ev('box',F+0.14+i*0.08));
  return(t,tt,bb,c)=>{a.position.y=Math.abs(Math.sin(t*6))*0.16;arm(a,0,-2.7,-0.3);arm(a,1,-2.7,0.3);bx.forEach(([q,y],i)=>{const k=clamp01((t-F-0.05-i*0.08)/0.1);q.position.y=y+(1-k*k)*2;q.visible=t>F+i*0.08});b.userData.head.rotation.z=Math.sin(t*3)*0.08;s1(t,c);s2(t,c);c1(t)}});
// 6 INTP
type('INTP',1.6,3.9,({scene,A,B,F,cA,cB})=>{room(scene,'#b8dce4','#a08878',{hemi:2.0});calBoard(scene,0.72,2.0,-1.66,0.95,1);
  const a=put(A,me('INTP',{face:'flat'}),-0.35,0.1,0.35);arm(a,1,-2.0,0.45);arm(a,0,0,-0.1);
  table(B,0,0.75,1.9,0.75,0.74,0xd8c0a0);const b=put(B,me('INTP',{face:'oh'}),0,0.0);const lp=laptop();lp.position.set(0,0.77,0.7);B.add(lp);const gl=glowSprite('rgba(170,230,255,1)',1.4);gl.position.set(0,1.2,0.45);gl.material.opacity=0.35;B.add(gl);arm(b,0,-1.1,0.2);arm(b,1,-1.1,-0.2);
  const r=rng(3);for(const[x,z,n]of[[-0.72,0.75,6],[0.74,0.7,8],[-1.15,-0.2,10],[1.2,-0.3,7]]){const y0=Math.abs(z-0.72)<0.1?0.77:0;for(let i=0;i<n;i++){const q=Bx(0.38,0.075,0.28,pick(r,[0xe8858a,0x8ab4e8,0xf2c86a,0x9ad19a,0xc9a8ff]),x,y0+0.04+i*0.076,z);q.rotation.y=(r()-0.5)*0.4;B.add(q)}}
  const s1=say(a,'근데 왜<br>1월 1일이 새해지?',0.1,{t1:F}),s2=say(b,'…로마까지 왔네.',F+0.4),c1=chp('계획 0개 · 달력의 역사 3일째',1345,F+0.95);ev('keys',F+0.2);
  return(t,tt,bb,c)=>{a.userData.head.rotation.z=0.16*ease(t/0.5);arm(b,0,-1.1+Math.sin(t*26)*0.08,0.2);arm(b,1,-1.1-Math.sin(t*26)*0.08,-0.2);s1(t,c);s2(t,c);c1(t)}});
// 7 ESFJ
type('ESFJ',1.5,3.6,({scene,A,B,F,cA,cB})=>{room(scene,'#ffe4d8','#d8b090');cA.p=[0,1.9,7.6];cB.p=[0,2.0,7.4];cA.l=[0,1.65,0];cB.l=[0,1.6,0];
  const a=put(A,me('ESFJ',{face:'happy'}),0,0.5),f=[put(A,friend(0,{face:'happy'}),-0.95,-0.1,0.15),put(A,friend(1,{face:'happy'}),0.95,-0.1,-0.15),put(A,friend(2,{face:'happy'}),0,-0.75)];
  for(const p of[a,...f]){const hb=new THREE.Mesh(new THREE.TorusGeometry(0.262,0.022,8,40),smooth(0xff5a6e));hb.rotation.x=Math.PI/2-0.2;hb.position.y=0.37;p.userData.head.add(hb)}
  table(B,0,0.55,2.3,0.85,0.72,0xc89870);const b=put(B,me('ESFJ',{face:'happy'}),0,-0.1),g=[put(B,friend(0,{face:'happy'}),-0.9,-0.05,0.25),put(B,friend(1,{face:'happy'}),0.9,-0.05,-0.25)];
  B.add(M(new THREE.CylinderGeometry(0.34,0.3,0.1,24),0x3a3a42,0,0.8,0.6));for(let i=0;i<7;i++){const q=Bx(0.14,0.04,0.09,i%2?0xc86a52:0xe08a6a,Math.cos(i)*0.2,0.87,0.6+Math.sin(i)*0.17);q.rotation.y=i;B.add(q)}for(const x of[-0.85,-0.55,0.55,0.85])B.add(M(new THREE.CylinderGeometry(0.13,0.08,0.11,18),0xffffff,x,0.8,0.68),M(new THREE.SphereGeometry(0.11,16,10),0xfffbf0,x,0.84,0.68));const sp=steamPuffs(B,0,0.95,0.62,4);arm(b,1,-2.6,0.3);arm(b,0,-1,0.1);
  const s1=say(a,'우리 다 같이 운동하자!!',0.1,{t1:F}),s2=say(b,'여기 고기 추가요~!',F+0.4),c1=chp('운동 0번 · 같이 밥 3번',1345,F+0.85);ev('cheer2',0.15);ev('sizzle',F+0.15);
  return(t,tt,bb,c)=>{[a,...f].forEach((p,i)=>{p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*7+i))*0.1;arm(p,1,-2.7,0.25);if(i)arm(p,0,-2.7,-0.25)});g.forEach((p,i)=>{arm(p,i?0:1,-1.3-Math.max(0,Math.sin(t*8+i*2))*0.5,0);p.userData.head.rotation.x=0.1});sp(t);s1(t,c);s2(t,c);c1(t)}});
// 8 INFJ
type('INFJ',1.45,3.9,({scene,A,B,F,cA,cB})=>{const ra=new THREE.Group(),rb=new THREE.Group();A.add(ra);B.add(rb);addLights(scene,{hemi:2.1,dir:1.2,ground:0xc8b8c8,dpos:[3,7,8]});niceRoom(ra,{wall:'#eedcf8',floor:'#d0a890',pat:'dot',wz:-1.7});niceRoom(rb,{wall:'#4a4478',floor:'#54466a',pat:'dot',wz:-1.7});
  window2(A,0.8,2.1,-1.66,0xbfe4ff);window2(B,0.8,2.1,-1.66,0x1a2250);B.add(M(new THREE.SphereGeometry(0.15,20,16),basic(0xfff2c0),0.98,2.3,-1.6));
  const a=put(A,me('INFJ',{face:'sly'}),0,0.3);arm(a,0,-0.9,0.9);arm(a,1,-0.9,-0.9);bed(B,0,0.1,0x8a78c8,1.9);const b=put(B,me('INFJ',{face:'sad',shirt:0xc4a0dc}),0,-0.05);sit(b,0.3);b.userData.legs.forEach(l=>l.visible=false);B.add(Bx(1.7,0.14,1.25,0x8a78c8,0,0.86,0.55),Bx(1.7,0.5,0.1,0x8a78c8,0,0.62,1.16));arm(b,0,-1.5,0.3);arm(b,1,-1.5,-0.3);
  const s1=say(a,'올해는 남 신경 안 써.',0.1,{t1:F}),s2=say(b,'…근데 아까 걔,<br>웃는데 눈이 슬펐어.',F+0.45),c1=chp('AM 3:12',1345,F+0.3);ev('cricket',F+0.3);ev('tickk',F+0.35);
  return(t,tt,bb,c)=>{a.userData.head.rotation.x=-0.1;b.userData.head.rotation.z=Math.sin(t*1.5)*0.05;bgEl.style.background=bb?'#4a4478':'#eedcf8';s1(t,c);s2(t,c);c1(t)}});
// 9 ESTP
type('ESTP',1.95,4.1,({scene,A,B,F,cA,cB})=>{room(scene,'#ffdcd4','#b89078');cA.p=cB.p=[0,1.9,7.0];table(scene,-0.55,0.6,1.15,0.75,0.72,0xe8d8c0);
  const pap=g=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(0.62,0.5),new THREE.MeshBasicMaterial({map:canvasTex(310,250,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);txt(x,'2027 계획',w/2,50,52,'#333');x.strokeStyle='#ccd';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(20,105+i*36);x.lineTo(w-20,105+i*36);x.stroke()}})}));q.rotation.x=-0.75;q.position.set(-0.55,0.95,0.78);g.add(q)};pap(A);pap(B);
  const mk=(g,f)=>{const q=put(g,friend(0,{face:f}),-0.55,-0.02,0.15);q.userData.head.rotation.x=0.22;arm(q,1,-1.2,-0.35);arm(q,0,-1.0,0.2);return q};const qa=mk(A,'flat'),qb=mk(B,'sad');
  const a=put(A,me('ESTP',{face:'smile'}),0.68,0.2,-0.35),b=put(B,me('ESTP',{face:'happy',skin:0xf2c49c}),0.5,0.3,-0.3);arm(a,0,-0.9,-0.6);arm(a,1,0,0.5);
  const gg=new THREE.Mesh(new THREE.TorusGeometry(0.262,0.024,8,40),smooth(0x2a2a33));gg.rotation.x=Math.PI/2-0.25;gg.position.y=0.39;b.userData.head.add(gg);const gl=new THREE.Mesh(new THREE.CapsuleGeometry(0.075,0.16,10,20),smooth(0xff9a3d));gl.rotation.z=Math.PI/2;gl.scale.z=0.5;gl.position.set(0,0.44,0.235);b.userData.head.add(gl);
  for(const s of[-0.06,0.06]){const sk=Bx(0.07,1.75,0.03,0x3aa0ff,1.0+s,0.87,0.1);sk.rotation.z=-0.05;B.add(sk)}arm(b,1,-0.3,0.55);arm(b,0,-1.4,0);
  const s1=say(a,'그걸 왜 써?<br>그냥 하면 되지.',0.1,{t1:F,dx:-60}),s2=say(b,'너 아직도 쓰냐?',F+0.85,{dx:-60}),c1=chp('스키 · 번지점프 · 부산 ✔',1345,F+0.35),sw=sweat(qb,-0.32);ev('write',0.05);ev('sweat',F+1.2);
  return(t,tt,bb,c)=>{for(const q of[qa,qb])arm(q,1,-1.2+Math.sin(t*18)*0.05,-0.35);sw.position.y=0.4-((t*0.9)%1)*0.18;b.position.y=Math.max(0,0.5*(1-((t-F)/0.3)**2));s1(t,c);s2(t,c);c1(t)}});
// 10 ISFJ
type('ISFJ',1.45,4.0,({scene,A,B,F,cA,cB})=>{room(scene,'#e2f2da','#c8b8a8');cB.p=[0,1.9,6.9];pottedPlant(scene,1.4,-1.2,1.2);
  const a=put(A,me('ISFJ',{face:'angry'}),0,0.3);a.userData.m.frown.visible=false;a.userData.m.flat.visible=true;arm(a,1,-2.5,0.4);arm(a,0,0,-0.1);
  const b=put(B,me('ISFJ',{face:'happy'}),0.55,0.3,-0.25),q=put(B,friend(0,{face:'smile'}),-0.62,0.3,0.3);const st=new THREE.Group();for(let i=0;i<9;i++){const s=Bx(0.5,0.05,0.36,i%2?0xffffff:0xe4e8f0,(i%3-1)*0.012,i*0.052,0);st.add(s)}st.position.set(-0.25,0.9,0.72);B.add(st);arm(q,0,-1.3,0.3);arm(q,1,-1.3,-0.1);
  const s1=say(a,'올해는 거절도 할 거야.',0.1,{t1:F}),s0=say(q,'혹시 이것 좀…',F+0.35,{t1:F+1.02}),s2=say(b,'네!! 괜찮아요!!',F+1.05,{dx:-80}),c1=chp('고민한 시간 0.1초',1345,F+1.35);ev('ding',F+1.05);
  return(t,tt,bb,c)=>{const k=ease((t-F-1.05)/0.18);if(bb){face(b,t>F+1.05?'happy':'oh');arm(b,0,-1.35*k,0.1);arm(b,1,-1.35*k,-0.4);st.position.x=-0.25+0.55*k}s1(t,c);s0(t,c);s2(t,c);c1(t)}});
// 11 ENTJ
type('ENTJ',1.35,3.4,({scene,A,B,F,cA,cB})=>{room(scene,'#dcd0f4','#8a7a8a');
  const L=['매출 2배','책 50권','마라톤','자격증 3개','영어 회화','새 사업'];const dr=n=>(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);txt(x,'2027년 목표',w/2,h*0.11,h*0.11,'#5a3ac8');L.forEach((s,i)=>{const y=h*(0.27+i*0.125);txt(x,s,w*0.1,y,h*0.082,'#333','left');x.strokeStyle='#999';x.lineWidth=5;x.strokeRect(w*0.8,y-22,44,44);if(i<n)txt(x,'✔',w*0.8+24,y-4,64,'#e2455a')})};
  board(A,1.5,1.5,0.42,1.85,-1.5,dr(0),0xb8b0c8);const bs=[];for(let i=0;i<=6;i++){const q=board(B,1.5,1.5,0.42,1.85,-1.5,dr(i),0xb8b0c8);bs.push(q)}cA.p=cB.p=[0,1.75,7.0];
  const a=put(A,me('ENTJ',{face:'smile'}),-0.15,0.9,0),b=put(B,me('ENTJ',{face:'flat'}),-0.15,0.9,0);a.userData.head.rotation.x=0;for(const p of[a,b]){p.userData.hip.add(Bx(0.06,0.3,0.012,0x2b2438,0,0.47,0.165))}arm(a,0,-0.9,0.9);arm(a,1,-0.9,-0.9);
  a.position.x=b.position.x=-0.72;a.position.z=b.position.z=0.2;
  const s1=say(a,'적당하네.',0.1,{t1:F,fs:58}),s2=say(b,'다음.',F+1.0,{fs:80});[0,1,2,3,4,5].forEach(i=>ev('check',F+0.3+i*0.09));
  return(t,tt,bb,c)=>{const n=Math.max(0,Math.min(6,Math.floor((t-F-0.3)/0.09)+1));bs.forEach((q,i)=>q.visible=i===n);arm(b,1,t>F+0.95?-1.5:-0.2,0.2);s1(t,c);s2(t,c)}});
// 12 ISTJ
type('ISTJ',1.75,3.5,({scene,A,B,F,cA,cB})=>{room(scene,'#d4e4f8','#b89a80',{pat:'stripe'});
  const dr=(y,a,ck)=>(x,w,h)=>{x.fillStyle='#fffdf4';x.fillRect(0,0,w,h);txt(x,'202',w*0.3,h*0.14,h*0.15,'#333');txt(x,y,w*0.475,h*0.14,h*0.15,a?'#e2455a':'#333');txt(x,'계획',w*0.72,h*0.14,h*0.13,'#333');['6시 기상','가계부 쓰기','주 3회 운동','책 월 2권'].forEach((s,i)=>{const yy=h*(0.36+i*0.17);txt(x,s,w*0.1,yy,h*0.095,'#333','left');txt(x,ck?'✔':'□',w*0.86,yy,h*0.1,'#3a6ac8')})};
  const p6=board(A,1.3,1.3,0.5,1.95,-1.5,dr('6',0,1),0x8a6a4a),p7=board(A,1.3,1.3,0.5,1.95,-1.5,dr('7',1,0),0x8a6a4a);board(B,1.3,1.3,0.5,1.95,-1.5,dr('7',0,1),0x8a6a4a);
  const a=put(A,me('ISTJ',{face:'flat'}),-0.68,0.1,0.5),b=put(B,me('ISTJ',{face:'flat'}),-0.7,0.3,0.15);for(const p of[a,b])p.userData.hip.add(Bx(0.06,0.3,0.012,0x223060,0,0.47,0.165));
  const s1=say(a,'됐다.',0.95,{t1:F,dx:40}),s2=say(b,'작년에도<br>다 지켰는데요.',F+0.4),c1=chp('작년이랑 다른 점 : 연도',1345,0.95);ev('write',0.25);ev('stamp',0.7);
  return(t,tt,bb,c)=>{p6.visible=t<0.7;p7.visible=t>=0.7;p7.scale.setScalar(1+0.06*Math.max(0,1-(t-0.7)/0.15));arm(a,1,-2.0+Math.sin(t*20)*0.07*(t<0.7?1:0),0.3);s1(t,c);s2(t,c);c1(t)}});
// 13 ENFJ
type('ENFJ',1.6,3.9,({scene,A,B,F,cA,cB})=>{room(scene,'#ffe0ec','#d8b0a0');cA.p=[0,1.95,7.5];cA.l=[0,1.68,0];
  const a=put(A,me('ENFJ',{face:'happy'}),0,0.45),f=[put(A,friend(0),-0.95,-0.1,0.5),put(A,friend(3),0.95,-0.1,-0.5),put(A,friend(2),0.15,-0.85,0)];const nb=Bx(0.34,0.03,0.42,0xffffff,0,-0.66,0.1);a.userData.arms[0].add(nb);arm(a,0,-1.2,0.3);arm(a,1,-1.3,-0.35);
  const b=put(B,me('ENFJ',{face:'happy'}),-0.1,0.3);const ph=phoneMesh();holdObj(b,1,ph,-0.6,0.1);arm(b,1,-2.3,0.35);arm(b,0,-2.4,-0.5);
  const s1=say(a,'다들 올해 계획 뭐야?<br>내가 적어 줄게!!',0.1,{t1:F}),s2=say(b,'오늘 운동했어?<br>너무 잘했다!!',F+0.35),c1=chp('친구 계획 12개 · 내 계획 빈칸',1345,F+1.0),hh=sprinkleHearts(B,6,rng(4),{w:1.8,z:0.4,size:0.004});ev('write',0.3);ev('sparkle',F+0.4);
  return(t,tt,bb,c)=>{arm(a,1,-1.3+Math.sin(t*22)*0.06,-0.35);b.position.y=Math.abs(Math.sin(t*5))*0.06;updHearts(hh,t,F,0.9,1.3);s1(t,c);s2(t,c);c1(t)}});
// 14 ENTP
type('ENTP',1.7,3.5,({scene,A,B,F,cA,cB})=>{room(scene,'#ffe8c8','#a88468',{pat:'stripe'});wallFrame(scene,-0.95,2.2,-1.66,0.75,0.75,artBlob);shelfWithStuff(scene,0.85,2.1,-1.5,1.1);rug(scene,0,0.4,3.2,2,'#fff0d8','#ffa94d',true);
  const a=put(A,me('ENTP',{face:'sly'}),0,0.3,0.1),b=put(B,me('ENTP',{face:'oh'}),0,0.3);arm(a,1,-2.5,0.25);arm(a,0,0,-0.5);arm(b,1,-1.9,-0.62);arm(b,0,-0.7,0.6);
  const s1=say(a,'올해 계획은,<br>계획 안 세우기.',0.1,{t1:F}),s2=say(b,'…어?',F+0.35,{t1:F+0.8}),s3=say(b,'이것도 계획이네?',F+0.82);ev('gasp',F+0.35);
  return(t,tt,bb,c)=>{const k=clamp01((t-F-0.34)/0.2);b.position.y=Math.sin(k*Math.PI)*0.14;b.userData.head.rotation.z=t>F+0.8?0.15:0;s1(t,c);s2(t,c);s3(t,c)}});
// 15 ENFP
type('ENFP',1.55,3.7,({scene,A,B,F,cA,cB})=>{room(scene,'#ffd8ea','#e0b090');const tp=(g)=>{const q=board(new THREE.Group(),0.5,0.58,0,0,0,(x,w,h)=>{x.fillStyle='#ffe14d';x.fillRect(0,0,w,h);txt(x,'2027',w/2,h*0.24,w*0.28,'#ff4f8a');txt(x,'목표 100개',w/2,h*0.47,w*0.17,'#333');[['★','#ff6b6b',0.2],['♥','#ff4f8a',0.5],['★','#3aa0ff',0.8]].forEach(([s,c,a])=>txt(x,s,w*a,h*0.78,w*0.26,c))},0xff8fc8);q.add(Bx(0.56,0.64,0.07,0xff8fc8,0,0,-0.05));g.add(q);return q};
  const a=put(A,me('ENFP',{face:'happy'}),0,0.3);const pa=tp(A);pa.scale.setScalar(1.25);pa.position.set(0,0.78,0.85);arm(a,0,-1.3,0.25);arm(a,1,-1.3,-0.25);
  const b=put(B,me('ENFP',{face:'oh'}),0,0.3);const pb=tp(b.userData.head);pb.scale.setScalar(0.85);pb.rotation.set(-1.05,0.25,0);pb.position.set(0,0.6,0.02);arm(b,0,-0.7,-0.9);arm(b,1,-0.7,0.9);
  const r=rng(9);for(let i=0;i<13;i++){const q=Bx(0.28+r()*0.2,0.07,0.24,pick(r,[0xff8fc8,0xffe14d,0x9df2c8,0x8ab4e8,0xffffff]),(r()<0.5?-1:1)*(0.55+r()*0.9),0.04,-0.9+r()*2.0);q.rotation.y=r()*3;B.add(q)}
  const cf=[];for(let i=0;i<34;i++){const q=Bx(0.05,0.07,0.01,pick(r,[0xff6b6b,0xffe14d,0x3aa0ff,0x6fe0aa,0xffffff]),(r()-0.5)*3,0,(r()-0.5)*1.4);A.add(q);cf.push([q,r()])}
  const s1=say(a,'목표 100개!!<br>올해는 진짜야!!',0.1,{t1:F}),s2=say(b,'근데 플래너 어디 뒀지?',F+0.4,{up:0.8});ev('popper',0.08);ev('rustle',F+0.2);
  return(t,tt,bb,c)=>{a.position.y=Math.abs(Math.sin(t*6))*0.1;pa.position.y=0.78+a.position.y;cf.forEach(([q,k],i)=>{q.position.y=3.3-((t*0.9+k*1.6)%1.7)*1.9;q.rotation.set(t*5+i,t*4,i)});b.rotation.y=Math.sin((t-F)*3.6)*0.5;s1(t,c);s2(t,c)}});
// 16 ISTP
type('ISTP',1.75,5.9,({scene,A,B,F,cA,cB})=>{addLights(scene,{hemi:2.2,dir:1.5,ground:0xc8b8a8,dpos:[3,7,8]});niceRoom(A,{wall:'#f8ecc8',floor:'#b89a78',pat:'dot',wz:-1.7});niceRoom(B,{wall:'#f4d8a0',floor:'#c86a5a',pat:'stripe',wz:-3.6});bgEl.style.background='#f4d8a0';
  cB.p=[0,2.1,9.6];cB.l=[0,1.85,0];const a=put(A,me('ISTP',{face:'flat'}),0.55,0.3,-0.25),q=put(A,friend(1,{face:'happy'}),-0.6,0.3,0.3);
  const pod=new THREE.Group();pod.add(Bx(1.15,0.55,0.8,0xffe14d,0,0.275,0));pod.add(Bx(1.2,0.06,0.84,0xffffff,0,0.55,0));pod.position.set(0,0,0.6);B.add(pod);
  const b=put(B,me('ISTP',{face:'flat'}),0,0.6);b.position.y=0.58;const tr=new THREE.Group();tr.add(M(new THREE.CylinderGeometry(0.13,0.06,0.2,20),0xffc830,0,0.25,0),M(new THREE.CylinderGeometry(0.025,0.025,0.12,10),0xffc830,0,0.1,0),Bx(0.18,0.06,0.18,0x8a5a30,0,0.03,0));tr.position.set(0.02,-0.85,0.06);tr.rotation.x=1.2;b.userData.arms[1].add(tr);arm(b,1,-1.25,0.15);
  const ot=ORDER.filter(k=>k!=='ISTP'),O=[];ot.forEach((k,i)=>{const r=Math.floor(i/5),c=i%5;const p=me(k,{face:'angry'});p.position.set((c-2)*0.78+(r%2?0.12:0),0.12+r*0.42,-1.0-r*0.75);B.add(p);B.add(Bx(4.6,0.12+r*0.42,0.75,0xb85a4c,0,(0.12+r*0.42)/2,-1.0-r*0.75));arm(p,0,-0.9,0.9);arm(p,1,-0.9,-0.9);O.push(p)});
  const s0=say(q,'새해 계획은?',0.1,{t1:0.85}),s1=say(a,'없는데.',0.9,{t1:F}),c1=chp('새해 계획 스트레스 0% · 1등',1480,F+0.45),s2=say(b,'…오.',F+1.4,{fs:80,t1:F+2.4});
  const gr=['난 3일 내내<br>플래너 찾았는데!!'];const s3=say(O[14],gr[0],F+2.45,{fs:56});ev('drum',F);ev('tada',F+0.45);ev('grumble',F+2.3);
  return(t,tt,bb,c)=>{O.forEach((p,i)=>{p.userData.hip.position.x=t>F+2.3?Math.sin(t*38+i*2)*0.025:0;p.userData.hip.position.y=0.8+(t>F+2.3?Math.abs(Math.sin(t*9+i))*0.05:0)});s0(t,c);s1(t,c);s2(t,c);s3(t,c);c1(t)}});
// 17 엔딩: 16명이 같이 절
DUR[17]=3.6;S[17]=()=>{const scene=new THREE.Scene();sunrise(scene);const P=crowd(scene,0);const cam=new THREE.PerspectiveCamera(38,W/H,0.1,200);cam.position.set(0,3.1,10.4);cam.lookAt(0,2.5,-0.5);
  const t1=el('<div class="title1 out" style="top:290px;font-size:150px;color:#ffe14d">새해 복</div>'),t2=el('<div class="title1 out" style="top:470px;font-size:150px">많이 받으세요</div>');ev('bell',0.05);ev('sparkle',1.3);P.forEach(p=>face(p,'smile'));
  return t=>{const k=ease((t-0.25)/0.45)*(1-ease((t-1.3)/0.4));P.forEach((p,i)=>{const u=p.userData;u.hip.rotation.x=k*0.95;u.legs.forEach(l=>l.rotation.x=-k*0.95);arm(p,0,-0.5*k,0.25*k);arm(p,1,-0.5*k,-0.25*k);if(t>1.7){arm(p,1,-2.75,0.3+Math.sin(t*9+i)*0.22);u.hip.position.y=0.8+Math.abs(Math.sin(t*6+i))*0.05}});
    P.forEach(p=>{const w=k>0.35?2:t>1.6?1:0;if(p.userData.f!==w){face(p,w===2?'sly':w?'happy':'smile');p.userData.f=w}});if(0)P.forEach(p=>{if(p.userData.f!==1){face(p,'happy');p.userData.f=1}});t1.style.transform=`scale(${pop((t+0.03)/0.3)})`;t2.style.transform=`scale(${pop((t-0.12)/0.3)})`;renderer.render(scene,cam)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';evS=si;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>{window.ready=true});
</script></body></html>
