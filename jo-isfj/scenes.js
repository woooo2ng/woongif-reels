// ===== 온 세상이 ISFJ인데, 조선시대라면? (도둑편) =====
const TP=[{kind:'cv',col:0x8fc4a0},{kind:'cv',col:0xf0ece0},{kind:'gr',col:0xf6d27a,skirt:0xd8604a,belt:0xd8604a},{kind:'cv',col:0xe8a07a},{kind:'cv',col:0x8fb4e0},{kind:'gr',col:0xa8d8c8,skirt:0x4f6fb0,belt:0x4f6fb0}];
const MK=['blk','grn','blu','pur','yel','pink'];
function pointP(p,t,k=1){standPose(p);const s=Math.sin(t*46)*0.03;p.userData.arms[1].rotation.set((-1.62+s)*k,0,-0.12);p.userData.arms[0].rotation.set(0.25,0,-0.7);p.userData.head.rotation.set(0.06,0,0)}
function titleAnim(T,t,tEnd){T.forEach((el,k)=>{el.style.opacity=t<tEnd?1:clamp01(1-(t-tEnd)/0.15);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${t<0.22?1.16-0.16*ease(t/0.22):1})`})}
function shiver(p,t,a=0.012){p.position.x+=Math.sin(t*62)*a}

// 냉골 방: 뒤쪽 문 활짝, 밖은 달밤
function coldRoom(scene){const e=lamb(0xbf9f78),wd=lamb(0x6a4a30);const f=new THREE.Mesh(new THREE.PlaneGeometry(9,8),lamb(0xb99a68));f.rotation.x=-Math.PI/2;f.position.z=1;scene.add(f);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(2.6,5),e);w.position.set(s*2.25,2.5,-2.4);scene.add(w);const c=new THREE.Mesh(new THREE.BoxGeometry(0.2,3,0.24),wd);c.position.set(s*1.0,1.5,-2.38);scene.add(c);const sw=new THREE.Mesh(new THREE.PlaneGeometry(9,5),lamb(0xa98a66));sw.rotation.y=-s*Math.PI/2;sw.position.set(s*3.2,2.5,1);scene.add(sw);
    const d=doorP(0.95,2.6);d.position.set(s*1.55,0.02,-2.2);d.rotation.y=-s*0.35;scene.add(d)}
  const tp=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4),e);tp.position.set(0,3.95,-2.4);scene.add(tp);const bm=new THREE.Mesh(new THREE.BoxGeometry(6.6,0.22,0.26),wd);bm.position.set(0,2.82,-2.36);scene.add(bm);for(const z of[-1,1.2]){const b=new THREE.Mesh(new THREE.BoxGeometry(6.6,0.24,0.24),wd);b.position.set(0,4.4,z);scene.add(b)}
  for(const [x,y,s] of[[-2.2,1.7,0.3],[2.3,2.3,0.36]]){const p=rbox(s*1.4,0.02,s*1.2,0.04,0xe6d8b8);p.rotation.set(Math.PI/2,0,0.2);p.position.set(x,y,-2.37);scene.add(p)}
  const tb=soban();tb.position.set(-2.1,0,-1.2);scene.add(tb);const bw=bowl(0xd8dde4,0.22);bw.position.set(-2.1,0.37,-1.2);scene.add(bw);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(40,20),lamb(0x6f7096));g.rotation.x=-Math.PI/2;g.position.set(0,-0.05,-12.4);scene.add(g);const dm=dam(12);dm.position.z=-6;scene.add(dm);moonS(scene,0.55,3.6,-14,0.95)}

// ===== 0. 훅: 복면 도둑이 문을 쾅 → 냉골 → 바닥이 왜 이렇게 차? =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(9101);const scene=new THREE.Scene();coldRoom(scene);nightL(scene,1);
  const R=rob(r),H=hom(r);quiltB(H);scene.add(R,H);const pf=puff(scene,5),pf2=puff(scene,3);const C=cam(50),T=titleUI(),fl=div('flash'),tEnd=endOf(si,'n1',0.05),ch=chip('방 온도 2도',230);ch.style.background='#d8eeff';ch.style.color='#1f4a78';ch.style.fontSize='66px';vis(ch,false);
  return t=>{setSky(...NIGHT);titleAnim(T,t,tEnd);
    const touch=t>=E.touch&&t<E.h2;
    // 도둑
    R.position.set(0.5,0,-1.0);R.rotation.y=-0.12;pointP(R,t);const u=R.userData;brow(R,1);eyeSet(R,0.95);bokTalk(R,si,['d1','d2','d3'],t);
    if(t<E.wide){const q=ease(t/0.35);R.position.set(0.02,0.12*(1-q),-1.75+0.35*q);R.rotation.y=0}
    if(t>=E.h1){brow(R,t>=E.cough?-0.5:0.5);if(t>=E.cough)eyeSet(R,1.25,-0.02,-0.02)}
    if(touch){const k=ease((t-E.touch)/0.25);R.position.set(0.42,0,0.3);R.rotation.y=-0.25;kneel(R,t<E.d2-0.1?0.68*k:0.12);u.arms[1].rotation.set(-0.8,0,0.1);u.arms[0].rotation.set(-0.8,0,-0.1);const up=ease((t-E.d2)/0.25);u.head.rotation.set(0.55-0.62*up,0,t>=E.d2+0.9?0.16:0);brow(R,t>=E.d2?-0.7:0);eyeSet(R,1.2*blink(t,0.32),0,t<E.d2?-0.025:0)}
    if(t>=E.d3){const k=ease((t-E.d3-0.1)/0.3);R.position.set(0.2,0,0.2);R.rotation.y=0;standPose(R);u.head.rotation.set(0.4*k,0.0,0);u.arms[1].rotation.set(-2.45*k,0,-0.42*k);u.arms[0].rotation.set(0,0,-0.5);u.hip.position.y=0.8-0.03*k;brow(R,-0.4);eyeSet(R,k>0.5?0.15:1)}
    // 집주인
    const v=H.userData;H.position.set(-0.42,0,1.25);H.rotation.y=0.18;const sh=t>=E.touch&&t<E.h2?0.006:0.012;shiver(H,t,sh);setFace(H,false);brow(H,-1);eyeSet(H,1.3*blink(t,0.6));v.head.rotation.set(0,t<E.h1?0.35:0.1,0);const cg=t>=E.cough&&t<E.cough+0.75;if(cg){const s=Math.max(0,Math.sin((t-E.cough)*17));v.head.rotation.x=0.3*s;eyeSet(H,0.12)}if(t>=E.h2){v.head.rotation.set(0.12,0.1,0);eyeSet(H,1.15*blink(t,0.2),0,-0.01)}mouth(H,si,['h1','h2'],t);if(cg){v.mo.visible=true;v.mo.scale.set(1,0.9,0.4);noFace(H)}
    H.visible=!(t<E.wide||t>=E.d3);tears(H,t,t>=E.h2?0.55:0);
    updPuff(pf,t,headPos(H),H.visible);updPuff(pf2,t,headPos(R),t>=E.d3+0.35);
    if(t<E.wide){const k=ease(t/E.wide),s=t<0.3?Math.sin(t*95)*0.07*(1-t/0.3):t>=E.hit?Math.sin((t-E.hit)*90)*0.05*Math.max(0,1-(t-E.hit)/0.25):0;setCam(C,lerp3([0.24+s,1.05,1.1],[0.12+s,1.25,0.35],k),[0.02,1.86,-1.4],56-4*k)}
    else if(t<E.h1){const k=ease((t-E.wide)/3.6);setCam(C,lerp3([0.02,1.75,6.0],[0.0,1.65,5.0],k),lerp3([0.02,1.72,0],[0,1.66,0],k),50)}
    else if(t<E.touch){const k=ease((t-E.h1)/2.9);setCam(C,lerp3([-0.1,1.35,3.75],[-0.28,1.32,3.15],k),lerp3([-0.12,1.4,1],[-0.22,1.38,1],k),50)}
    else if(touch){const k=ease((t-E.touch)/0.35),k2=ease((t-E.d2)/2.6);setCam(C,t<E.d2-0.1?lerp3([1.9,1.25,4.3],[1.75,1.1,3.9],k):lerp3([0.42,1.2,2.25],[0.4,1.2,1.9],k2),t<E.d2-0.1?[0.3,0.75,0.75]:[0.38,1.05,0.35],t<E.d2-0.1?46:46);if(t<E.d2+9)H.visible=false;pf.forEach(s=>s.visible=false)}
    else if(t<E.d3){const k=ease((t-E.h2)/2.1);setCam(C,lerp3([-0.36,1.35,3.0],[-0.4,1.33,2.65],k),[-0.42,1.14,1.25],46)}
    else{const k=ease((t-E.d3)/1.3);setCam(C,lerp3([0.2,1.45,2.35],[0.2,1.5,2.05],k),[0.2,1.42,0.2],48)}
    const co=t>=E.chip&&t<E.h2;vis(ch,co);if(co)chipPop(ch,t,E.chip);
    flashCut(fl,t,t>=E.wide?E.wide:E.hit,0.3);caption(si,Math.max(t,0.06));renderer.render(scene,C)};
};

// 집주인네 마당(밤)
function homeYard(scene,o={}){gnd(scene,o.g??0x8580a0);const h=choga();h.position.set(o.hx??0,0,o.hz??-4.2);scene.add(h);const d=dam(16);d.position.set(0,0,-7.6);scene.add(d);tree(scene,-4.2,-6.2,1.7,o.t??0x4f6a6a);tree(scene,4.6,-8.6,2.2,o.t??0x4f6a6a);
  for(const [x,z,s] of[[-2.9,-1.7,0.42],[-2.35,-1.5,0.3],[-3.2,-1.1,0.34]]){const j=ball(s,s*1.05,s,0x5a3a30);j.position.set(x,s,z);scene.add(j);const l=new THREE.Mesh(new THREE.CylinderGeometry(s*0.62,s*0.66,0.09,24),smooth(0x7a5244));l.position.set(x,s*2.02,z);scene.add(l)}return h}

// ===== 1. 장작 패는 도둑 → 고구마라도 가져가세요!! =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(9101);const scene=new THREE.Scene();nightL(scene,1.02);homeYard(scene);moonS(scene,2.1,10.2,-20,1.3);stars(scene,60,r,{w:40,y0:5,h:18,z:-26,size:0.12});
  const R=rob(r),H=hom(r),H0=hom(r);quiltB(H0);scene.add(R,H,H0);giveAxe(R);H0.position.set(-0.95,0.34,-2.35);const pl=new THREE.PointLight(0xffb060,9,9,1.3);pl.position.set(0,1.6,-2.1);scene.add(pl);
  const bl=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.38,0.42,16),[lamb(0x7a5030),basic(0xd8b078),lamb(0x7a5030)]);bl.position.set(0.15,0.21,1.75);scene.add(bl);
  const hv=[0,1].map(()=>{const m=logM();m.rotation.x=Math.PI/2;scene.add(m);return m});
  const logs=[];{const R0=rng(3);for(let row=0;row<9;row++)for(let i=0;i<9-Math.floor(row*0.6);i++){const m=logM();m.position.set(1.05+i*0.25+(row%2)*0.12,0.14+row*0.225,0.05+R0()*0.06);scene.add(m);logs.push(m)}}
  const smoke=steam(scene,6);const bk=goBasket();scene.add(bk);const C=cam(50),fl=div('flash'),c1=chip('훔친 것 0개',230),c2=chip('팬 장작 200개',350);c2.style.background='#ff8a3c';c2.style.color='#fff';[c1,c2].forEach(c=>c.style.fontSize='64px');const cs=[E.c0,E.c1,E.c2];const hs=sprinkleHearts(scene,4,r,{x:-0.62,z:1.0,w:0.7,size:0.0026});
  return t=>{setSky(...NIGHT);const A=t<E.h3,B=!A&&t<E.d4,G=t>=E.d4&&t<E.grab,D=t>=E.grab,W=t>=E.win;const u=R.userData,v=H.userData;
    const n=cs.filter(c=>t>=c).length;logs.forEach((m,i)=>{const on=i<(n>=3?999:n*22);m.visible=on;m.scale.setScalar(on&&n<4?Math.min(1,0.6+0.4*pop((t-(cs[Math.max(0,n-1)]||0))/0.2)):1)});
    H0.visible=A;H.visible=!A;R.visible=!B;bl.visible=A;u.club.visible=A;bk.visible=t>=E.h5;
    updSteam(smoke,t,2.2,3.1,-4.3,true);smoke.forEach((s,i)=>{s.scale.multiplyScalar(1.3);s.position.y+=((t*0.7+i/6)%1)*0.8});
    if(A){let nx=cs.find(c=>c>t-0.12);const L=cs.filter(c=>t>=c).pop();const since=L==null?9:t-L,to=nx==null?9:nx-t;R.position.set(0.15,0,0.95);R.rotation.y=0;standPose(R);wideLegs(R,1);const a=to<0.16&&to>0?UP+(1.95)*(1-to/0.16)*(1-to/0.16):since<0.12?-1.2:since<0.36?-1.2+(UP+1.2)*ease((since-0.12)/0.2):UP+0.05;swing(R,a);u.hip.rotation.x=a>-2?0.22:0;brow(R,1);eyeSet(R,0.9);bokTalk(R,si,[],t);sweat(R,t,1);u.head.rotation.set(0.15,0,0);
      hv.forEach((m,i)=>{const s=i?1:-1;const f=since<0.36?since:0;m.visible=true;if(f>0){m.position.set(0.15+s*(0.12+f*3.2),0.75+f*2.2-f*f*9,1.75+f*0.6);m.rotation.z=s*f*8}else{m.position.set(0.15+s*0.05,0.73,1.75);m.rotation.z=0;m.visible=since>0.36||L==null}});
      setFace(H0,false);brow(H0,-0.7);eyeSet(H0,1.4*blink(t,0.9),0.02);H0.rotation.y=0.45}
    else hv.forEach(m=>m.visible=false);
    if(!A){H0.visible=false;standPose(H);v.hip.rotation.set(0,0,0);setFace(H,false)}
    if(B){H.position.set(-0.5,0.0,0.4);H.rotation.y=0.12;const w=Math.sin(t*9)*0.05;v.arms[0].rotation.set(-1.15+w,0,0.6);v.arms[1].rotation.set(-1.15-w,0,-0.6);brow(H,-1);eyeSet(H,1.2*blink(t,0.35));v.head.rotation.set(0.05,0,0.08*Math.sin(t*3));mouth(H,si,['h3'],t);sweat(H,t,1)}
    if(!A&&!B){standPose(R);u.hip.rotation.set(0,0,0);bokTalk(R,si,['d4','d5'],t);sweat(R,t,0)}
    if(G){const k=clamp01((t-E.go)/1.75);R.position.set(0.25+0.45*k,0,0.9+1.0*k);R.rotation.y=0.25;if(t>=E.go)walkPose(R,(t-E.go)*8,0.4);u.arms[0].rotation.set(-2.5+0.0,0,-0.35+0.35*Math.sin(t*11));brow(R,-0.1);eyeSet(R,0.95*blink(t,0.1),0.0);u.head.rotation.set(0,-0.2,0);
      H.position.set(-0.55,0,0.3);H.rotation.y=0.6;v.arms[0].rotation.set(-0.9,0,0.6);v.arms[1].rotation.set(-0.9,0,-0.6);brow(H,-1);eyeSet(H,1.3,0.02);const lu=ease((t-E.grab+0.35)/0.35);if(lu>0){H.position.set(-0.55+0.35*lu,0,0.3+1.0*lu);walkPose(H,t*16,0.6);v.arms[0].rotation.set(-1.5,0,0);v.arms[1].rotation.set(-1.5,0,0);mouth(H,si,[],t)}}
    if(D){const j=t<E.h5?Math.sin(t*20)*0.03:0;R.position.set(0.52+j,0,1.0);H.position.set(-0.52+j,0,1.0);R.rotation.y=-0.95;H.rotation.y=0.95;brow(H,t<E.h5?-1:0.6);eyeSet(H,1.3*blink(t,0.4),0.015);mouth(H,si,['h4','h5'],t);brow(R,-0.8);eyeSet(R,1.35*blink(t,0.7),-0.015);v.arms[0].rotation.set(-1.45,0,0.3);v.arms[1].rotation.set(-1.45,0,0.45);u.arms[0].rotation.set(-0.5,0,-0.2);u.arms[1].rotation.set(-0.9,0,0.35);
      if(t>=E.h5){const o=t>=E.d5?Math.sin((t-E.d5)*2*Math.PI/0.64)*0.2:-0.12*(1-pop((t-E.h5)/0.25));bk.position.set(o*0.9+0.0,1.2+0.03*Math.sin(t*18),1.42);bk.rotation.set(0.2,0,-o*0.5);for(const w of[v,u]){w.arms[0].rotation.set(-1.3,0,0.25);w.arms[1].rotation.set(-1.3,0,-0.05)}H.position.x=-0.55+o*0.35;R.position.x=0.55+o*0.35;v.hip.rotation.x=0.1+o*0.4;u.hip.rotation.x=0.05-o*0.4;if(t>=E.d5){eyeSet(H,1.25);brow(H,0.9);brow(R,0.6)}}
      if(W){const k=pop((t-E.win)/0.22);R.position.set(0.42,0,1.25);R.rotation.y=0;u.hip.rotation.x=0;u.arms[0].rotation.set(-1.15,0,0.38);u.arms[1].rotation.set(-1.15,0,-0.38);bk.position.set(0.42,1.2+0.0*k,1.8);bk.rotation.set(0.25,0,0);bk.scale.setScalar(1.05*(0.8+0.2*k));brow(R,-1);eyeSet(R,1.45*blink(t,0.5),0,0);H.position.set(-0.55,0,0.55);H.rotation.y=0.25;v.hip.rotation.x=0;v.arms[0].rotation.set(-1.2,0,0.6);v.arms[1].rotation.set(-1.2,0,-0.6);setFace(H,true);brow(H,-0.6);eyeSet(H,0.15);mouth(H,si,[],t)}}
    updHearts(hs,t,W?E.win:1e9,1.9,0.8);if(!W)hs.forEach(q=>q.h.visible=false);
    if(A){const k=ease(t/1.5),L=cs.filter(c=>t>=c).pop(),q=L==null?1:t-L,s=q<0.14?Math.sin(q*110)*0.05*(1-q/0.14):0;setCam(C,lerp3([0.35,1.35+s,6.3],[0.35,1.5+s,6.8],k),[0.4,1.75,0],50)}
    else if(B){const k=ease((t-E.h3)/3);setCam(C,lerp3([-0.42,1.5,2.9],[-0.46,1.52,2.45],k),[-0.5,1.66,0.4],48)}
    else if(G){setCam(C,[0.1,1.45,5.3],[0.12,1.75,0.9],48)}
    else if(!W){const k=ease((t-E.grab)/2),k2=ease((t-E.h5)/0.4);setCam(C,lerp3([0,1.5,4.6],[0,1.5,4.4-0.1*k2],k),[0,1.6,1.0],48)}
    else setCam(C,[0,1.5,4.3],[0,1.68,1.0],48);
    const co=A&&t>=E.chip;vis(c1,co);vis(c2,co&&t>=E.chip+0.2);if(co){chipPop(c1,t,E.chip);chipPop(c2,t,E.chip+0.2);c2.textContent=`팬 장작 ${[12,64,131,200][n]}개`}
    flashCut(fl,t,W?E.win:t>=E.h5?E.h5:9e9,0.22);caption(si,t);renderer.render(scene,C)};
};

// 이부자리(위에서)
function bedTop(scene,r,p,q){const f=floorP(scene,14,14,'#8a7a6a','#7c6e60',3,3);const g=sleeper(r,{p,kind:'x',q});g.userData.hs.forEach(h=>h.visible=true);scene.add(g);return g}

// ===== 2. 받기만 하고, 어떻게 그냥 있어 → 서로의 담 넘기 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(9101);const C=cam(50),fl=div('flash');
  // A 도둑네 잠자리
  const A=new THREE.Scene();nightL(A,0.8);const Ra=rob(r);const Bd=bedTop(A,r,Ra,[0x4a5a8a,0xc8b070]);const gb=goBasket();gb.scale.setScalar(0.85);A.add(gb);const gs=steam(A,5);const gl=glowSprite('rgba(255,190,90,1)',1.6);A.add(gl);const Ru=rob(r);quiltB(Ru,0x4a5a8a,0xc8b070);A.add(Ru);
  // B 집주인네 마당
  const B=new THREE.Scene();const hB=new THREE.HemisphereLight(0xc8d0ff,0x7a7090,1.5),dB=new THREE.DirectionalLight(0xfff0d8,1.4);dB.position.set(3,7,8);B.add(hB,dB);gnd(B,0xb8a98a);const db=dam(12);db.position.z=-1.6;B.add(db);const mB=moonS(B,-1.1,5.2,-16,1.1);tree(B,-3,-4.5,1.8,0x6f9a78);tree(B,3.4,-5,2.1,0x6f9a78);const Rb=rob(r),Hb=hom(r);B.add(Rb,Hb);const sk=sack();B.add(sk);const gn=glowSprite('rgba(255,255,255,1)',1);gn.material.depthTest=false;gn.renderOrder=20;B.add(gn);
  // C 담 하나를 사이에 두고(옆에서)
  const D=new THREE.Scene();nightL(D,1.05);gnd(D,0x8580a0);const dc=dam(12);dc.rotation.y=Math.PI/2;dc.position.z=-1;D.add(dc);{const e=dam(9);e.position.set(0,0,-6.5);D.add(e);const a=choga();a.position.set(-4.9,0,-3.4);a.scale.setScalar(0.9);D.add(a);const b=choga();b.position.set(4.9,0,-3.4);b.scale.setScalar(0.9);D.add(b)}moonS(D,0,6.7,-18,1.5);stars(D,50,r,{w:40,y0:5,h:18,z:-26,size:0.12});
  const Rc=rob(r),Hc=hom(r);bokOn(Hc,true);D.add(Rc,Hc);const bR=boja('blu'),bH=boja('yel');D.add(bR,bH);const GI=[()=>sack(),()=>boja('pink'),()=>goBasket(),()=>boja('grn'),()=>{const g=new THREE.Group();g.add(ball(0.3,0.34,0.3,0x5a3a30));return g},()=>boja('pur')];
  const pil=[[],[]];const Hn=E.hops.length;for(let i=0;i<Hn;i++){const s=i%2;const g=GI[(i+s*2)%6]();const k=Math.floor(i/2);g.position.set((s?-1:1)*(1.45+(k%3)*0.42),(Math.floor(k/3))*0.62+([1,3,4,5].includes((i+s*2)%6)?0.34:(i+s*2)%6===2?0.1:0),0.55-(k%2)*0.5);D.add(g);pil[s].push({g,i})}
  const ch=chip('답례 1번째',230);ch.style.fontSize='76px';vis(ch,false);const NUM=[1,2,3,5,8,13,20,28,37,47];
  return t=>{const a=t<E.jump,b=!a&&t<E.mon,c=t>=E.mon;let sc=A;
    if(a){setSky('#15182e','#23264a');const up=t>=E.up;Bd.userData.p.visible=!up;breathe(Bd,t);const u=Ra.userData;brow(Ra,-0.8);const lk=t<1.0?0:1;eyeSet(Ra,(t<0.35?0.12:1.35)*blink(t,0.55),t>0.5&&t<0.9?0.03:0,lk?-0.028:0);bokTalk(Ra,si,['d6'],t);gb.position.set(0,0.8,0.42);gb.visible=!up;updSteam(gs,t,0,1.0,0.4,!up);gl.position.set(0,0.95,0.5);gl.material.opacity=up?0:0.26+0.06*Math.sin(t*5);Bd.userData.hs.forEach(h=>h.visible=!up);
      Ru.visible=up;if(up){const k=pop((t-E.up)/0.2);Ru.position.set(0,0.1,0.15);Ru.scale.set(1,0.7+0.3*k,1);Ru.userData.hip.position.y=0.42;brow(Ru,1);eyeSet(Ru,1.2);bokTalk(Ru,si,[],t);Bd.visible=false}else Bd.visible=true;
      if(!up){const k=ease(t/3);setCam(C,lerp3([0,3.0,1.35],[0,2.6,1.15],k),lerp3([0,0.5,0.0],[0,0.5,-0.1],k),42)}else setCam(C,[0,1.5,2.75],[0,1.35,0.15],48)}
    else if(b){sc=B;const mo=t>=E.morn;setSky(mo?'#8fd0f5':NIGHT[0],mo?'#ffe9c8':NIGHT[1]);hB.color.set(mo?0xfff6ea:0xc8d0ff);hB.intensity=mo?1.8:1.4;dB.intensity=mo?1.8:1.25;mB.visible=!mo;B.children.forEach(o=>{if(o.isSprite&&o!==gn)o.visible=!mo});
      Rb.visible=!mo;const u=Rb.userData;const q=clamp01((t-E.jump)/(E.land-E.jump));const L=t>=E.land;
      if(!mo){standPose(Rb);Rb.position.set(0.25,L?0:4*2.15*q*(1-q)+0.0,-3.0+3.7*q);if(!L){u.legs[0].rotation.x=-0.9;u.legs[1].rotation.x=0.7;u.arms[0].rotation.set(-2.8,0,-0.12);u.arms[1].rotation.set(-2.8,0,0.12)}else{const d=ease((t-E.land-0.12)/0.35);u.hip.position.y=0.8-0.12*Math.sin(Math.min(1,(t-E.land)/0.3)*Math.PI);u.arms[0].rotation.set(-2.8+1.9*d,0,-0.12);u.arms[1].rotation.set(-2.8+1.9*d,0,0.12);u.hip.rotation.x=0.35*d;if(t>=E.put+0.12){u.hip.rotation.x=0;u.arms[0].rotation.set(0,0,-0.2);u.arms[1].rotation.set(-1.9,0,-0.3);u.head.rotation.y=Math.sin((t-E.put)*14)*0.5}}brow(Rb,0.7);eyeSet(Rb,1.1);bokTalk(Rb,si,[],t);
        const d=ease((t-E.land-0.12)/0.35);sk.position.set(0.25,(Rb.position.y+1.95)*(1-d),Rb.position.z+0.75*d);sk.rotation.set(0,0,0);if(L)sk.position.z=0.7+0.65*d}
      else{sk.position.set(0.5,0,1.0)}
      Hb.visible=mo;if(mo){const v=Hb.userData;standPose(Hb);const tie=t>=E.tie;const en=ease((t-E.morn)/0.4);Hb.position.set(-0.55+0.35*0-0.9*(1-en),0,0.55);Hb.rotation.y=0.15;if(en<1)walkPose(Hb,t*13,0.5);const on=t>=E.tie+0.2;bokOn(Hb,on);if(!on)setFace(Hb,false);brow(Hb,on?1:t<E.h6?-0.9:-0.5);eyeSet(Hb,(t<E.h6?1.45:1.05)*(tie&&!on?0.1:blink(t,0.5)),t<E.h6?0.03:0,t<E.h6?-0.02:0);v.head.rotation.set(0,t<E.h6?0.35:0,0);if(!on)mouth(Hb,si,['h6'],t);if(tie&&!on){v.arms[0].rotation.set(-2.5,0,0.25);v.arms[1].rotation.set(-2.5,0,-0.25)}else if(on){hips(Hb,1)}else if(t>=E.h6){v.arms[0].rotation.set(-0.95,0,0.6);v.arms[1].rotation.set(-0.95,0,-0.6)}
        const g=clamp01((t-E.tie-0.25)/0.35);gn.visible=g>0&&g<1;const hp=headPos(Hb);gn.position.set(hp.x+0.13,hp.y+0.29,hp.z+0.4);gn.scale.setScalar(0.01+0.75*Math.sin(g*Math.PI))}else gn.visible=false;
      if(!mo){const s=L&&t<E.land+0.18?Math.sin((t-E.land)*100)*0.04:0;setCam(C,[0.1,1.75+s,6.6],[0.15,1.95,0],50)}else if(t<E.h6-0.02)setCam(C,[0,1.55,4.9],[0,1.65,0.6],48);else{const k=t<E.tie?ease((t-E.h6)/2.7):1,k2=ease((t-E.tie)/0.4);setCam(C,lerp3([-0.42,1.5,3.0],[-0.5,1.52,2.6-0.25*k2],k),[-0.55,1.7,0.55],46)}}
    else{sc=D;let i=0;while(i<Hn-1&&t>=E.hops[i+1])i++;const t0=E.hops[i],d=(i<Hn-1?E.hops[i+1]:t0+0.45)-t0,q=clamp01((t-t0)/(d*0.86));setSky(...(i%2?['#141a44','#4a4f92']:NIGHT));const rb=i%2===0;const P=rb?Rc:Hc,O=rb?Hc:Rc,bn=rb?bR:bH,bo=rb?bH:bR;const s=rb?1:-1;
      standPose(P);P.position.set(s*(-1.35+2.7*q),4*2.3*q*(1-q),0.75);P.rotation.y=s*Math.PI/2*0.72;const u=P.userData;u.legs[0].rotation.x=-1.0*Math.sin(q*Math.PI);u.legs[1].rotation.x=0.8*Math.sin(q*Math.PI);u.arms[0].rotation.set(-2.95,0,-0.42);u.arms[1].rotation.set(-2.95,0,0.42);brow(P,1);eyeSet(P,1.05);bokTalk(P,si,[],t);const z=0.62+0.1*i;bn.visible=q<0.96;bn.position.set(P.position.x,P.position.y+1.98+0.26*z,0.75);bn.scale.setScalar(z);bn.rotation.z=Math.sin(t*14)*0.1;
      standPose(O);O.position.set(s*1.75*(0+1)*(1),0,-1.6);O.rotation.y=0;O.visible=false;bo.visible=false;P.visible=true;
      pil.forEach(L=>L.forEach(o=>{const te=E.hops[o.i]+((o.i<Hn-1?E.hops[o.i+1]:E.hops[o.i]+0.45)-E.hops[o.i])*0.86;const k=pop((t-te)/0.16);o.g.visible=t>=te;o.g.scale.setScalar(0.62*Math.max(0.01,k))}));
      const k=ease((t-E.mon)/4);setCam(C,lerp3([0,1.6,7.6],[0,1.75,8.3],k),[0,3.0,-0.5],50);ch.textContent=`답례 ${NUM[Math.min(i,9)]}번째`;chipPop(ch,t,Math.max(E.mon,t0)-0.18)}
    vis(ch,c);flashCut(fl,t,c?9e9:t>=E.tie+0.2?E.tie+0.2:t>=E.morn?E.morn:9e9,0.7);caption(si,t);renderer.render(sc,C)};
};

// ===== 3. 한 달 만에 온 마을이 도둑 → 꽉 찬 곳간 =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(9303);const C=cam(50),fl=div('flash');
  const A=new THREE.Scene();nightL(A,1.05);gnd(A,0x8580a0);const d0=dam(12);d0.position.z=-0.3;A.add(d0);moonS(A,0,5.6,-16,1.5);stars(A,50,r,{w:40,y0:5,h:18,z:-26,size:0.12});tree(A,-3,-3.4,2,0x4f6a6a);tree(A,3.2,-3.8,2.3,0x4f6a6a);
  const P1=person(r,{...TP[0],skin:0xf3cfae}),P2=person(r,{...TP[4],skin:0xebb995});bok(P1,'grn');bok(P2,'pur');[P1,P2].forEach(p=>{bokOn(p,true);glossy(p);A.add(p)});const b1=boja('yel'),b2=boja('pink');P1.userData.hip.add(b1);P2.userData.hip.add(b2);for(const b of[b1,b2]){b.position.set(0,0.5,-0.5);b.scale.setScalar(1.05)}
  // 마을 부감
  const V=new THREE.Scene();nightL(V,1.05);gnd(V,0x7d7a9c);const HS=[],HK=[],DM=[],hp=[[],[],[],[],[],[]];const R0=rng(12);for(let j=0;j<11;j++)for(let i=0;i<9;i++){const x=(i-4)*4.5+(j%2)*1.4,z=2-j*4.6;((i+j)%3?HS:HK).push([x,z-2.1,0,0.62]);DM.push([x,z,0,1]);for(let k=0;k<4;k++){hp[(i*3+j*5+k*7)%6].push([x-1.45+k*0.95+R0()*0.2,z+(k%2?-0.36:0.36),k%2?0:Math.PI,1,0.62])}}
  inst(V,choga(),HS);inst(V,hanok(4.4,2.0,2.2,1),HK);inst(V,dam(3.9),DM);const GP=hp.map((L,i)=>{const g=new THREE.Group();V.add(g);const p=person(rng(90+i),{...TP[i],skin:SKIN[i%3]});bok(p,MK[i]);bokOn(p,true);brow(p,0.5);p.position.y=0;hang(p,1,i*1.7);p.position.y=0;const b=boja(MK[(i+2)%6]);b.position.set(0,0.42,-0.5);p.userData.hip.add(b);inst(g,p,L);return g});
  const WK=TP.map((o,i)=>{const p=person(rng(60+i),{...o,skin:SKIN[i%3]});bok(p,MK[(i+1)%6]);bokOn(p,true);const b=boja(MK[(i+3)%6]);b.position.set(0,0.5,-0.5);p.userData.hip.add(b);V.add(p);return p});
  // 곳간
  const G=new THREE.Scene();nightL(G,0.95);gnd(G,0x8580a0);{const w=lamb(0xe2d3b4),wd=lamb(0x6a4a30);for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(2.6,3.4,0.3),w);m.position.set(s*2.75,1.7,0);G.add(m);const c=new THREE.Mesh(new THREE.BoxGeometry(0.26,3.1,0.4),wd);c.position.set(s*1.5,1.55,0.05);G.add(c);const sd=new THREE.Mesh(new THREE.PlaneGeometry(3,3.2),lamb(0x8a7050));sd.rotation.y=-s*Math.PI/2;sd.position.set(s*1.48,1.6,-1.5);G.add(sd);const dr=new THREE.Group();for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.33,2.6,0.1),lamb(i%2?0x9c6640:0x8f5a36));b.position.set(s*(0.17+i*0.34),1.32,0);dr.add(b)}dr.position.set(s*1.5,0,0.3);dr.rotation.y=-s*0.55;G.add(dr)}
    const bk=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.4),lamb(0x7a6044));bk.position.set(0,1.7,-3);G.add(bk);const fl2=new THREE.Mesh(new THREE.PlaneGeometry(3,3),lamb(0x9a7a50));fl2.rotation.x=-Math.PI/2;fl2.position.set(0,0.02,-1.5);G.add(fl2);const tp=new THREE.Mesh(new THREE.BoxGeometry(8.2,1.5,0.34),w);tp.position.set(0,3.65,0);G.add(tp);const lt=new THREE.Mesh(new THREE.BoxGeometry(3.3,0.26,0.42),wd);lt.position.set(0,2.95,0.05);G.add(lt);roof(G,0,4.75,-0.3,9.4,3.0);
    const sg=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.6,0.08),[wd,wd,wd,wd,new THREE.MeshBasicMaterial({map:signTex('곳간')}),wd]);sg.position.set(0,3.42,0.24);G.add(sg)}const gL=new THREE.PointLight(0xffc070,10,8,1.2);gL.position.set(0,2.4,1.2);G.add(gL);
  const IT=[];{const mk=[()=>sack(),()=>boja('pink'),()=>sack(),()=>boja('grn'),()=>goBasket(),()=>sack(),()=>boja('yel'),()=>boja('blu')];const R1=rng(4);const row=[[4,-1.7],[4,-1.05],[4,-0.45]];let n=0;for(let lv=0;lv<4;lv++)for(const [m,z] of row)for(let i=0;i<m;i++){const k=(n*5+lv)%8,g=mk[k]();const isS=[0,2,5].includes(k);const s=0.86;g.scale.setScalar(s);const y=lv*0.72+(isS?0:k===4?0.12:0.32);g.position.set(-1.1+i*0.74+(lv%2)*0.05,y,z);G.add(g);IT.push({g,s,y,ph:n});n++}IT.sort((a,b)=>a.y-b.y||a.ph-b.ph);for(let i=0;i<11;i++){const k=(i*3+1)%8,g=mk[k]();const isS=[0,2,5].includes(k);const y=isS?0:k===4?0.1:0.3;g.position.set(-1.35+(i%6)*0.56,y,0.75+Math.floor(i/6)*0.7);G.add(g);IT.push({g,s:0.8,y})}}
  const c1=chip('도둑 3,000명',230),c2=chip('없어진 물건 0개',350);[c1,c2].forEach(c=>c.style.fontSize='66px');c1.style.background='#26262f';c1.style.color='#fff';
  return t=>{const a=t<E.out,v=!a&&t<E.barn;setSky(...NIGHT);let sc=A;
    if(a){const k=ease(t/E.meet);[[P1,-1,'m1'],[P2,1,'m2']].forEach(([p,s,nm],i)=>{const u=p.userData;standPose(p);u.hip.rotation.set(0,0,0);p.position.set(s*(1.25-0.62*k),0,0.75);p.rotation.y=-s*0.95;if(k<1){walkPose(p,t*13,0.45)}const hi=t>=E.meet;brow(p,hi?-0.8:0.6);eyeSet(p,(hi&&t<E.m1?1.5:1.15)*blink(t,0.3+i*0.35),hi?-s*0.012:0);bokTalk(p,si,[nm],t);const sp=i===0?t>=E.m1+0.65&&t<E.m2:t>=E.m2+0.2&&t<E.bow;u.arms[0].rotation.set(-0.3,0,-0.1);u.arms[1].rotation.set(-0.3,0,0.1);if(sp){u.arms[i?1:0].rotation.set(-1.7,0,i?1.0:-1.0);if(i)u.arms[0].rotation.set(-1.4+0.2*Math.sin(t*18),0,0.1);u.hip.rotation.x=0.16}if(t>=E.bow){const q=Math.sin(clamp01((t-E.bow)/0.4)*Math.PI);u.hip.rotation.x=0.5*q;p.position.x=s*(0.63+0.24*q)}});
      const k2=ease(t/4.5);setCam(C,lerp3([0,1.5,5.4],[0,1.55,4.7],k2),[0,1.72,0.3],48)}
    else if(v){sc=V;GP.forEach((g,i)=>{g.position.y=0.13*Math.sin(t*6+i*1.3)});WK.forEach((p,i)=>{walkPose(p,t*12+i,0.6);const s=i%2?1:-1;p.position.set(s*(-5+((t*2.4+i*1.9)%10)),0,3.7-i*4.6+0.0);p.rotation.y=s*Math.PI/2;brow(p,0.5)});const k=ease((t-E.out)/2.9);setCam(C,lerp3([0,2.6,7.2],[0,17,17],k),lerp3([0,1.7,0],[0,0,-8.5],k),50)}
    else{sc=G;const T0=E.barn+0.1,n=IT.length,dd=(E.full-T0-0.3)/n;IT.forEach((q,i)=>{const lt=t-T0-i*dd;q.g.visible=lt>0;const k=clamp01(lt/0.16);q.g.position.y=q.y+0.9*(1-k)*(1-k);const w=t>=E.full?Math.sin((t-E.full)*40+i)*0.02*Math.max(0,1-(t-E.full)/0.4):0;q.g.rotation.z=w*3;q.g.scale.setScalar(q.s*(0.7+0.3*k))});const k=ease((t-E.barn)/3.6);setCam(C,lerp3([0.1,1.6,5.4],[0,1.75,6.9],k),lerp3([0,1.95,0],[0,2.2,0],k),50)}
    const co=v&&t>=E.chip;vis(c1,co);vis(c2,co&&t>=E.chip+0.25);if(co){chipPop(c1,t,E.chip);chipPop(c2,t,E.chip+0.25)}flashCut(fl,t,a||v?9e9:E.barn,0.25);caption(si,t);renderer.render(sc,C)};
};

// ===== 4. 포도대장 출동 → 손이 다 트셨어요 → 그날 밤 =====
function soot(p){// 튼 손: 붉은 손 + 갈라진 금
  p.userData.arms.forEach(a=>{const h=a.children[1];h.material=lamb(0xe58a72);for(const [x,y,l,rz] of[[0,0.02,0.09,0.5],[0.03,-0.03,0.06,-0.7],[-0.035,-0.01,0.05,1.2]])for(const f of[1,-1]){const m=new THREE.Mesh(new THREE.BoxGeometry(l,0.006,0.004),basic(0xb8301e));m.position.set(x,y,f*0.067);m.rotation.z=rz;h.add(m);const b=new THREE.Mesh(new THREE.BoxGeometry(l*0.9,0.009,0.004),basic(0xb8301e));b.position.set(x,-0.067,y);b.rotation.set(Math.PI/2,0,rz);h.add(b)}})}
S[4]=()=>{
  const si=4,E=EV(si),r=rng(9404);const C=cam(50),fl=div('flash');
  const A=new THREE.Scene();dusk(A,1.08);gnd(A,0xb09080);{const d=dam(18);d.position.z=-4.6;A.add(d);const h=choga();h.position.set(-3.6,0,-8);A.add(h);const h2=hanok(5,2.2,2.4);h2.position.set(3.8,0,-8);A.add(h2);const d2=dam(18);d2.position.z=11;A.add(d2);const h3=choga();h3.position.set(-3.4,0,14);h3.rotation.y=Math.PI;A.add(h3);const h4=choga();h4.position.set(3.6,0,14.4);h4.rotation.y=Math.PI;A.add(h4)}
  const D=pdj(r);soot(D);A.add(D);const R=rob(r),H=hom(r);bokOn(H,true);A.add(R,H);const SO=[];for(let i=0;i<6;i++){const p=person(r,{kind:'reb',skin:SKIN[i%3]});p.position.set((i-2.5)*0.92,0,-1.9-(i%2)*0.7);setFace(p,false);brow(p,0.6);A.add(p);p.userData.arms[1].rotation.set(-0.7,0,0.1);SO.push(p)}const TC=[-2.1,-0.9,0.95,2.15].map((x,i)=>torch(A,x,2.0,-1.5-(i%2)*0.5,false,1));
  const VL=[];for(let i=0;i<14;i++){const o=TP[i%6];const p=person(rng(90+i),{...o,skin:SKIN[i%3]});bok(p,MK[(i+1)%6]);bokOn(p,true);glossy(p);A.add(p);VL.push(p)}
  // 선물 더미(포도대장에게 둘둘)
  const hd=D.userData;const GF=[];const add=(par,m)=>{par.add(m);GF.push(m);return m};const ring=(par,y,rad,tb,c,sy=0.85)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(rad,tb,14,44),smooth(c));m.rotation.x=Math.PI/2;m.scale.y=sy;m.position.y=y;return add(par,m)};
  ring(hd.hip,0.6,0.25,0.085,0xe8504a);hd.arms.forEach(a=>{const m=ball(0.13,0.14,0.12,0x4f8fd8);m.position.y=-0.6;const g=new THREE.Group();g.add(m);const th=ball(0.05,0.07,0.05,0x4f8fd8);th.position.set(0.11,-0.55,0.05);g.add(th);const cf=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.035,8,24),smooth(0xffffff));cf.rotation.x=Math.PI/2;cf.position.y=-0.46;g.add(cf);add(a,g)});ring(hd.hip,0.69,0.26,0.08,0xf6c84e);{const g=quiltShawl();add(hd.hip,g)}ring(hd.hip,0.77,0.265,0.07,0x5fb58a);{const g=new THREE.Group();for(const s of[-1,1]){const m=ball(0.075,0.115,0.115,0xffffff);m.position.set(s*0.275,0.24,0);g.add(m)}add(hd.head,g)}
  const bw=new THREE.Group();{const b=bowl(0xf4f6f4,0.2);bw.add(b);bw.add(disc(0.165,0xf0a83a,0.19));A.add(bw)}const st=steam(A,5);const hs=sprinkleHearts(A,7,r,{x:0,z:0.6,w:1.7,size:0.0034});
  // 그날 밤 이부자리
  const B=new THREE.Scene();nightL(B,0.8);const Db=pdj(r);glossy(Db,true);soot(Db);const Bd=bedTop(B,r,Db,[0x7a4a9a,0xe8c050]);{const sc=new THREE.Mesh(new THREE.TorusGeometry(0.25,0.085,14,44),smooth(0xe8504a));sc.rotation.x=Math.PI/2;sc.position.y=0.64;Db.userData.hip.add(sc);const g=new THREE.Group();for(const [k,x,y,z,s] of[['pink',-0.4,0.86,0.5,0.62],['yel',0.4,0.86,0.52,0.62],['grn',0,0.9,0.72,0.66],['blu',-0.45,0.86,1.1,0.62],['pur',0.45,0.86,1.1,0.62]]){const b=boja(k);b.position.set(x,y,z);b.scale.setScalar(s);B.add(b)}}Bd.userData.hs.forEach(h=>{h.material=smooth(0x4f8fd8)});
  // 담 위의 포도대장
  const W=new THREE.Scene();nightL(W,1.08);gnd(W,0x8580a0);const dw=dam(12);W.add(dw);moonS(W,0.95,5.1,-16,1.7);stars(W,60,r,{w:40,y0:4,h:18,z:-26,size:0.12});tree(W,-3.1,-4,2.2,0x4f6a6a);tree(W,3.6,-4.6,2.1,0x4f6a6a);const Dw=pdj(r);bokOn(Dw,true);W.add(Dw);const bb=boja('pink');bb.scale.setScalar(2.05);Dw.userData.hip.add(bb);bb.position.set(0,0.62,-0.72);Dw.userData.arms.forEach(a=>{const m=ball(0.13,0.14,0.12,0x4f8fd8);m.position.y=-0.6;a.add(m)});sweat(Dw,0,1);
  const dm=div('dim'),e1=div('end1 out','다음 조선시대편은?'),e2=div('end2 out','팔로우하고 기다려 주세요');
  return t=>{let sc=A;const cl=t<E.kneel||(t>=E.hit2-0.02&&t<E.look),crowd=t>=E.cA,bur=t>=E.bury;setSky(...(t<E.bed?DK:NIGHT));
    if(t<E.bed){TC.forEach(q=>flick(q,t));const u=D.userData;D.position.set(0,0,0);D.rotation.y=0;pointP(D,t);setFace(D,false);brow(D,1);eyeSet(D,1);mouth(D,si,['c1','c2'],t);
      if(t>=E.look){brow(D,t>=E.d7?-0.6:0.2);eyeSet(D,1.2*blink(t,0.35),0,t>=E.cA-0.6&&!crowd?-0.02:0);if(crowd){const k=ease((t-E.cA)/0.25);u.arms[1].rotation.set(-1.62+0.9*k,0,-0.12);u.arms[0].rotation.set(-0.7*k,0,0.1);brow(D,-1);eyeSet(D,1.5,Math.sin(t*9)*0.02)}}
      if(bur){standPose(D);u.head.rotation.set(0,0,Math.sin(t*10)*0.03);u.arms[0].rotation.set(-1.15,0,0.02);u.arms[1].rotation.set(-1.15,0,-0.02);const all=t>=E.bury+0.95;brow(D,-1);eyeSet(D,1.45*(all?1:1),0,all?-0.0:0);tears(D,t,0);u.mo.visible=false}
      GF.forEach((m,i)=>{const lt=t-(E.bury+[0.0,0.13,0.2,0.3,0.42,0.55,0.68][i]);m.visible=lt>0;const k=pop(lt/0.2);m.scale.setScalar(Math.max(0.01,k));if(m.geometry&&m.geometry.type==='TorusGeometry')m.scale.y*=0.85});
      const bo=t>=E.bury+0.8;bw.visible=bo;bw.position.set(0,1.12,0.72);bw.scale.setScalar(0.55*pop((t-E.bury-0.8)/0.2)||0.01);updSteam(st,t,0,1.2,0.72,bo);st.forEach(q=>q.material.opacity*=0.45);updHearts(hs,t,E.cA,1.5,1.2);if(!crowd)hs.forEach(q=>q.h.visible=false);
      SO.forEach((p,i)=>{p.visible=!(t>=E.kneel&&t<E.hit2)&&!bur||bur;eyeSet(p,1);if(crowd){brow(p,-0.8);eyeSet(p,1.4)}});
      // 마을 사람들
      const kn=t<E.cA;D.visible=!(t>=E.kneel&&t<E.hit2-0.02)&&!(t>=E.look&&t<E.hand)&&!(t>=E.d7-0.02&&t<E.cA);const vs=!cl&&!(t>=E.hand&&t<E.d7-0.02);[R,H,...VL].forEach(p=>p.visible=vs);[R,H,...VL].forEach((p,i)=>{const w=p.userData;if(kn){const row=i<2?0:1+Math.floor((i-2)/5),cn=i<2?(i?-0.55:0.45):((i-2)%5-2)*0.95+(row%2?0:0.2);p.position.set(cn,0,2.7+row*1.05);p.rotation.y=Math.PI;kneel(p,0);w.arms[0].rotation.set(-0.7,0,0.25);w.arms[1].rotation.set(-0.7,0,-0.25);brow(p,-0.9);eyeSet(p,1.2*blink(t,i*0.17));bokTalk(p,si,i===0?['d7']:[],t);w.head.rotation.set(t<E.look?0.25:0,0,0)}
        else{const n=16,ang=-Math.PI*0.62+i/(n-1)*Math.PI*1.24+(i%2)*0.05;const rr=(i<2?1.05:1.35+(i%3)*0.42);const k=ease((t-E.cA-0.02*(i%5))/0.55);const jj=i-2,tx=i<2?(i?-0.86:0.86):((jj%7)-3)*0.66+(jj>6?0.33:0),tz=i<2?0.1:jj<7?-0.55:-1.15;const sx=((i%5)-2)*0.95,sz=2.7+Math.floor(i/5)*1.0;p.position.set(sx+(tx-sx)*k,0,sz+(tz-sz)*k);standPose(p);w.hip.position.z=0;w.hip.rotation.set(0,0,0);w.skirt.scale.y=1;w.skirt.position.y=['gr'].includes(TP[i%6].kind)&&i>1?-0.34:-0.14;if(k<1){walkPose(p,t*17+i,0.6);p.rotation.y=Math.atan2(tx-sx,tz-sz)}else p.rotation.y=Math.atan2(-tx*0.55,1);w.head.rotation.set(0,0,Math.sin(t*8+i)*0.06);w.arms[0].rotation.set(-1.5+0.2*Math.sin(t*13+i),0,0.2);w.arms[1].rotation.set(-1.5-0.2*Math.sin(t*13+i),0,-0.2);brow(p,-1);eyeSet(p,1.3*blink(t,i*0.13));w.bl.scale.setScalar(1)}});
      const sh=x=>t>=x&&t<x+0.25?Math.sin((t-x)*92)*0.06*(1-(t-x)/0.25):0;
      if(t<E.kneel){const k=ease(t/2.2),s=sh(0.02)+sh(E.hit);setCam(C,lerp3([0.28+s,1.05,2.5],[0.12+s,1.25,1.8],k),[0.04,1.88,0],54)}
      else if(t<E.hit2-0.02){const k=ease((t-E.kneel)/1);setCam(C,lerp3([0,2.3,-0.75],[0,2.1,-0.4],k),[0,0.95,3.9],54)}
      else if(t<E.look){const s=sh(E.hit2);setCam(C,[0.1+s,1.3,1.6],[0.04,1.86,0],52)}
      else if(t<E.hand){setCam(C,[0.3,1.25,0.55],[0.42,1.2,2.7],46)}
      else if(t<E.d7-0.02){const h=D.userData.arms[1].children[1];D.updateMatrixWorld(true);const v=h.getWorldPosition(new THREE.Vector3());const k=ease((t-E.hand)/0.5);setCam(C,[v.x+0.2,v.y+0.1,v.z+1.0-0.2*k],[v.x,v.y+0.06,v.z],34)}
      else if(!crowd){const k=ease((t-E.d7)/2.6);setCam(C,lerp3([0.3,1.25,0.75],[0.36,1.22,1.05],k),[0.44,1.2,2.7],46)}
      else if(!bur){const k=ease((t-E.cA)/1.3);setCam(C,lerp3([0,1.8,6.2],[0,1.7,5.0],k),[0,1.62,0],50)}
      else{const k=ease((t-E.bury)/1.4);setCam(C,lerp3([0,1.5,3.6],[0,1.5,2.9],k),[0,1.6,0],48)}}
    else if(t<E.wall){sc=B;breathe(Bd,t);setFace(Db,false);brow(Db,-0.5);const q=t-E.bed;eyeSet(Db,(q<0.4?0.12:1.15)*blink(t,0.7),q>0.5&&q<0.85?-0.03:q>=0.85&&q<1.2?0.03:0);mouth(Db,si,['c3'],t);const k=ease(q/3.4);setCam(C,lerp3([0,3.1,1.35],[0,2.7,1.15],k),lerp3([0,0.5,0.05],[0,0.5,-0.05],k),44)}
    else{sc=W;const q=t-E.wall,ph=q*9;Dw.position.set(-0.15+0.05*Math.sin(q*3.4),0,-0.42);hang(Dw,1,ph);Dw.position.y=0.6+0.26*Math.abs(Math.sin(q*2.6))*(q<5?1:1);Dw.rotation.z=0.07*Math.sin(q*5.2);const u=Dw.userData;u.head.rotation.set(-0.05,0,0.09*Math.sin(q*6));brow(Dw,1);eyeSet(Dw,(Math.sin(q*2.6*2)>0.2?0.35:1)*1.05);sweat(Dw,t,1);bb.rotation.z=0.12*Math.sin(q*5.2+1);const k=ease(q/2.6),z=pop(q/0.25);setCam(C,lerp3([0,1.85,4.1],[0,1.9,5.3],k),lerp3([-0.05,2.45,0],[0,2.85,0],k),48)}
    const en=t>=E.end;[dm,e1,e2].forEach(e=>vis(e,en));if(en){dm.style.opacity=0.28*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    flashCut(fl,t,t>=E.wall?E.wall:t>=E.bed?9e9:bur?E.bury:t>=E.hand?E.hand:t<0.3?0:9e9,0.3);caption(si,t);renderer.render(sc,C)};
};
function quiltShawl(){const g=new THREE.Group();const pts=[[0.62,-0.34],[0.6,0.0],[0.52,0.35],[0.38,0.58],[0.26,0.7]].map(a=>new THREE.Vector2(...a));g.add(new THREE.Mesh(new THREE.LatheGeometry(pts,40,Math.PI*0.3,Math.PI*1.4),CL.grn));return g}

// ===== 5. 커버 =====
S[5]=()=>{window.noCap=true;ui.classList.add('cover');const r=rng(9101);const scene=new THREE.Scene();nightL(scene,1.12);gnd(scene,0x8580a0);const d=dam(12);scene.add(d);moonS(scene,0,4.3,-16,2.6);stars(scene,60,r,{w:40,y0:4,h:18,z:-26,size:0.12});tree(scene,-3.2,-4,2.2,0x4f6a6a);tree(scene,3.4,-4.4,2.2,0x4f6a6a);
  const R=rob(r);scene.add(R);R.position.set(0,0,-0.42);hang(R,1,1);R.position.y=0.78;brow(R,1);eyeSet(R,1.1);const b=boja('pink');b.scale.setScalar(1.75);b.position.set(0,0.55,-0.68);R.userData.hip.add(b);const sk=sack();sk.scale.setScalar(0.72);sk.position.set(0.46,1.2,0.5);sk.rotation.y=-0.2;const g=goBasket();g.scale.setScalar(0.85);g.position.set(-0.42,1.42,0.6);scene.add(sk,g);titleUI();const C=cam(50);
  return()=>{setSky(...NIGHT);setCam(C,[0,1.75,3.1],[0,2.62,0],50);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
window.TXT_=n=>TXT[n].map(x=>Array.isArray(x)?x[0]:x);window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
