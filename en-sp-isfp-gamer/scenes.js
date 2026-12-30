const CURS='<svg viewBox="0 0 48 60"><path d="M4 2 L4 44 L15 35 L22 54 L31 50 L23 32 L38 31 Z" fill="#fff" stroke="#1c2030" stroke-width="4" stroke-linejoin="round"/></svg>';
function idleCrew(B,t,ty=1){B.P.forEach((p,i)=>{sitP(p,t,ty,i);face(p)})}
const NIGHT=['#4a3f9a','#9a78d0'];
// ===== 0. 픽창 10초 전 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(7101);const A=new THREE.Scene();const B=booth(A,r);const co=coachP(r);co.position.set(0.53,0.06,-0.78);co.scale.setScalar(1.12);A.add(co);const nb=nameB(B.me);
  // 스킨 고르는 화면
  const K=new THREE.Scene();K.add(new THREE.HemisphereLight(0xffffff,0x9a88d0,1.7));{const d=new THREE.DirectionalLight(0xfff0e0,1.6);d.position.set(2,6,8);K.add(d)}
  const h1=hero(r,'iron'),h2=hero(r,'flower');[h1,h2].forEach((h,i)=>{h.scale.setScalar(1.15);K.add(h);});
  const ped=[0,1].map(i=>{const g=new THREE.Group();const a=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.3,0.25,40),smooth(i?0xffc6de:0x6a6478));a.position.y=-0.13;g.add(a);const b=new THREE.Mesh(new THREE.TorusGeometry(1.15,0.045,8,50),basic(i?0xffffff:0x9a94a8));b.rotation.x=Math.PI/2;g.add(b);K.add(g);return g});
  const petals=[];for(let i=0;i<26;i++){const q=ball(0.06,0.012,0.045,pick(r,[0xffb7d8,0xffffff,0xff9fc4]));K.add(q);petals.push({q,x:(r()-0.5)*4,z:(r()-0.5)*2,p:r()*5,s:r()*6})}const halo=glowSprite('rgba(255,210,235,1)',6);halo.position.z=-1.6;halo.position.y=1.4;K.add(halo);const spk=sparkles(K,12,r);
  const CA=cam(45),CK=cam(40);
  const T=titleUI(),tEnd=E.coach-0.02;const tm=div('timer','10');const vg=div('vig');const pk=div('pick','<b></b><span></span>');const pb=pk.querySelector('b'),ps=pk.querySelector('span');const btn=div('btn','Lock In'),cu=div('cur',CURS);const ch=chip('Strategy 2 sec · Skin picking 58 sec',230);ch.classList.add('sm');ch.style.fontSize='50px';const fl=div('flash');
  const y1=at(si,'y1',-0.08);
  return t=>{setSky(...NIGHT);fullV();updBeams(B.bm,t);const n=E.count.filter(q=>q<=t).length;const left=Math.max(0,10-n);tm.textContent=left;const last=n?t-E.count[n-1]:t;tm.style.transform=`scale(${1+0.16*Math.max(0,1-last/0.2)})`;vis(tm,t<E.hush);vg.style.opacity=t<E.click?(0.35+0.03*n)*Math.max(0.35,1-last/0.6):0;
    T.forEach((el,k)=>{const t0=k*0.05;el.style.opacity=t<tEnd?1:clamp01(1-(t-tEnd)/0.15);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${1+0.14*Math.max(0,1-Math.max(0,t-t0)/0.25)})`});
    nb.visible=co.visible=t<y1||(t>=E.hush&&t<E.sheep);idleCrew(B,t,t<E.click?1.3:0);standPose(co);face(co,{brow:1});const me=B.me;
    B.crew.forEach((p,i)=>{p.userData.head.rotation.y=0.12*Math.sin(t*2+i*2);if(t<E.look)face(p,{brow:0.6})});
    const talk=t>=E.coach&&t<y1;co.userData.arms[1].rotation.x=-1.75+0.18*Math.sin(t*12)*(talk?1:0);co.userData.arms[1].rotation.z=-0.3;co.userData.hip.rotation.x=0.12;co.rotation.y=-0.22;mouth(co,si,['c1','c2'],t);
    face(me,{brow:t<E.look?0.9:0});mouth(me,si,['y1','y3'],t);
    const sk=t>=E.look&&t<E.hush;
    vis(pk,sk);vis(btn,sk);vis(cu,sk);
    if(sk){const u=t-E.look,sw=ease((t-E.swipe)/0.35),dn=t>=E.click;setSky(lerpCol('#4a4668','#ff9fc8',sw),lerpCol('#7a748f','#ffe3c8',sw));
      [h1,h2].forEach((h,i)=>{standPose(h);const x=(i-sw)*5.2;h.position.set(x,0,0);h.rotation.y=i?-0.15+0.25*Math.sin(t*1.6):0.15;h.userData.hip.position.y=0.8+0.03*Math.sin(t*3);ped[i].position.set(x,0,0);h.userData.bow.userData.ar.visible=false;h.userData.arms[0].rotation.z=-0.25;face(h,i?{smile:1,blush:0.5}:{brow:0.8})});
      if(dn){const j=pop((t-E.click)/0.3);h2.userData.arms[1].rotation.x=-2.8*j;h2.userData.arms[1].rotation.z=0.3*j;h2.position.y=0.25*Math.sin(clamp01((t-E.click)/0.3)*Math.PI)}
      halo.material.opacity=sw*0.8;petals.forEach(q=>{q.q.visible=sw>0.3;const y=3.6-((t*0.8+q.p)%4);q.q.position.set(q.x+Math.sin(t*2+q.s)*0.3,y,q.z);q.q.rotation.set(t*2+q.s,t+q.s,0)});updSpk(spk,t,[{x:-1,y:1.6,z:0.6},{x:1.05,y:2.2,z:0.5},{x:0.9,y:0.9,z:0.6},{x:-0.9,y:2.7,z:0.3}],sw>0.8?1:0);
      const two=sw>0.5;pb.textContent=two?'Spring Fairy skin':'Counter pick';ps.textContent=two?'Cuteness 100%':'72% win rate · default skin';ps.style.background=two?'#fff':'#2f2c44';ps.style.color=two?'#e0457f':'#d8d4ea';const q=pop((t-(two?E.swipe+0.17:E.look))/0.3);pk.style.transform=`scale(${0.7+0.3*q})`;
      btn.style.transform=`translateX(-50%) translateY(${dn&&t<E.click+0.12?10:0}px)`;btn.textContent=dn?'Locked in!':'Lock in';btn.style.background=dn?'#9df2c8':'#ffc83a';btn.style.boxShadow=dn&&t<E.click+0.12?'none':(dn?'0 10px 0 #4fbf90':'0 10px 0 #c88a10');btn.style.color=dn?'#134a36':'#4a3000';
      const m0=ease((t-E.look-0.15)/0.7),m1=ease((t-E.swipe-0.35)/0.7);let cx=lerp3(lerp3([900,1500],[760,1130],m0),[600,1100],m1);cu.style.left=cx[0]+'px';cu.style.top=cx[1]+'px';
      setCam(CK,[0,2.1,7.3],[0,1.55,0],40);renderer.render(K,CK)}
    else{
      if(t<E.coach){const k=ease(t/3);setCam(CA,lerp3([0,2.15,6.4],[0,2.0,5.2],k),lerp3([0,2.2,0],[0,2.05,0],k),46)}
      else if(t<y1){const k=ease((t-y1+2.8)/2.8),sh=0.012*Math.sin(t*55);setCam(CA,lerp3([0.5+sh,2.0,3.3],[0.45+sh,1.95,2.75],k),[0.3,1.55,-0.2],44)}
      else if(t<E.look){const nd=Math.sin(clamp01((t-y1)/0.45)*Math.PI);me.userData.head.rotation.x=0.28*nd;setCam(CA,[0,1.62,1.95],[0,1.32,0],42)}
      else if(t<E.sheep){B.crew.forEach((p,i)=>{const s=ease((t-E.hush-0.05)/0.18);p.rotation.y=0;p.userData.head.rotation.y=(i<2?1:-1)*(i===1||i===2?1.15:0.9)*s;face(p,{brow:-0.5,eye:1.25})});co.rotation.y=-0.2;co.userData.arms[1].rotation.x=-1.6;const c2=t>=E.c2;co.userData.arms.forEach((a,i)=>{if(c2){const k=pop((t-E.c2)/0.25);a.rotation.x=-2.75*k;a.rotation.z=(i?1:-1)*0.42*k}});face(co,{brow:c2?1.2:-0.4,eye:1.2});mouth(co,si,['c2'],t);co.userData.hip.rotation.x=c2?0.14:0.05;face(me,{dx:0.0,eye:1});
        const sh=c2?0.02*Math.sin(t*60)*Math.max(0,1-(t-E.c2)/1.2):0;setCam(CA,lerp3([sh,2.05,5.5],[sh,2.0,4.7],ease((t-E.hush)/2.5)),[0.12,1.4,0],44)}
      else{B.crew.forEach((p,i)=>{p.userData.head.rotation.y=(i<2?1:-1)*1.1;face(p,{brow:0.5})});co.userData.arms.forEach(a=>{a.rotation.x=-0.3;a.rotation.z=0});co.userData.hip.rotation.x=0.1;const dr=Math.sin((t-E.sheep)*2.2);face(me,{sweat:1,brow:-0.7,dx:0.045*Math.sign(dr)*ease(Math.abs(dr)*3)});mouth(me,si,['y3'],t);me.userData.head.rotation.x=0.1;setCam(CA,[0,1.66,2.15],[0,1.42,0],42)}
      renderer.render(A,CA)}
    const c=t>=E.chip;vis(ch,c);if(c)chipPop(ch,t,E.chip);flashCut(fl,t,E.click,0.45);caption(si,t)};
};

// ===== 1. 대포 미니언 =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(7202);const G=new THREE.Scene();const tw=laneMap(G,r);
  const me=hero(r,'flower'),su=hero(r,'shield');G.add(me,su);const hm=hpbar('ISFP','#6fe0a4',{fg:'#c9ffe6'}),hs=hpbar('Support','#6fe0a4');G.add(hm,hs);
  const mins=[];for(let i=0;i<8;i++){const foe=i<4;const m=minion(foe?0xff8a96:0x7fb2ff,foe?0xd8485a:0x3f6fd0);G.add(m);mins.push({m,foe,x:-1.35+(i%4)*0.9,z:foe?-2.4-(i%2)*0.55:0.4+(i%2)*0.5,ph:r()*6})}
  const can=[0,1,2].map(()=>{const c=cannon(0xff8a96,0xd8485a);const h=hpbar('Cannon','#ff5a6a',{v:0.12,size:0.0036});G.add(c,h);return{c,h}});const coins=[];for(let i=0;i<9;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.05,22),new THREE.MeshPhongMaterial({color:0xffc83a,shininess:80,emissive:0x5a3a00}));G.add(c);coins.push({c,a:r()*6.28,v:0.7+r()*0.6})}
  const star=[];for(let i=0;i<7;i++){const s=textSprite('✦',90,'#fff3a8',0.007);s.material.depthTest=false;G.add(s);star.push(s)}
  const bm=bub(me,'…',{y:2.75,size:0.0038,bg:'#c9ffe6'}),bs=bub(su,'?',{y:2.65,size:0.0055,bg:'#fff',fg:'#e2582d',fs:80});
  // 선수 캠
  const cams=[0,1].map(i=>{const s=new THREE.Scene();s.background=new THREE.Color(i?0x4fa890:0xf0906a);stageL(s,1.05);const p=i?isfpP(r):crewP(r,0);p.scale.setScalar(1);s.add(p);gchair(s,0,0,i?0x7fdcb4:0xff9f7a);const w=new THREE.Mesh(new THREE.PlaneGeometry(8,8),lamb(i?0x5fbf9f:0xf4a07c));w.position.set(0,1,-1.5);s.add(w);return{s,p}});const [cs,cm]=cams;
  const CG=cam(42),CC=cam(40),CF=cam(42);
  const ln=div('bar'),lv=div('bar');ln.style.cssText+='left:0;width:1080px;top:716px;height:12px';lv.style.cssText+='left:534px;width:12px;top:0;height:720px';
  const t1=div('camtag','Support'),t2=div('camtag','ISFP · Carry');t1.style.cssText+='left:28px;top:28px;background:#ffb7a0;color:#5a1f10';t2.style.cssText+='left:574px;top:28px;background:#9df2c8;color:#134a36';
  const nt=noteEl('<b>Cannon minion</b> = gives lots of gold');nt.style.top='1330px';const pl=div('plus','+Gold');const ch=chip('"It\'s fine" ×1',690);const gl=div('gloom');vis(gl,false);
  const HT=[E.hit0,E.hit1,E.hit2],Y=[at(si,'y4'),at(si,'y5'),at(si,'y6')],n2=at(si,'n2');
  return t=>{setSky('#bfe6ff','#e8f6ff');tw.userData.k.rotation.y=t;
    const split=t<E.inner,inn=t>=E.inner&&t<E.leave;let hi=-1;for(let i=0;i<3;i++)if(t>=HT[i])hi=i;
    [ln,lv,t1,t2].forEach(e=>vis(e,split));vis(gl,inn);
    // 미니언
    mins.forEach(q=>{const w=Math.abs(Math.sin(t*5+q.ph));q.m.position.set(q.x,w*0.1,q.z+0.12*Math.sin(t*4+q.ph));q.m.rotation.y=q.foe?0:Math.PI});
    can.forEach((q,i)=>{const s0=i?HT[i-1]+1.1:-9,al=t<HT[i]&&t>=s0;q.c.visible=al||(t>=HT[i]&&t<HT[i]+0.16);q.h.visible=al;const k=i?ease((t-s0)/0.9):1;q.c.position.set(-0.05,0.03*Math.abs(Math.sin(t*9)),-4.6+3.7*k);q.c.scale.setScalar(t>=HT[i]?1+0.5*(t-HT[i])/0.16:1);q.h.position.set(-0.05,1.95,q.c.position.z);q.h.userData.set(0.12)});
    coins.forEach((q,i)=>{const u=hi>=0?t-HT[hi]:9;q.c.visible=u<0.75;const k=ease((u-0.25)/0.45);const x=Math.cos(q.a)*q.v*Math.min(1,u*4),z=Math.sin(q.a)*q.v*Math.min(1,u*4)-0.9;q.c.position.set(x+(su.position.x-x)*k,0.5+Math.sin(Math.min(1,u*2.2)*Math.PI)*1.1+0.6*k,z+(su.position.z-z)*k);q.c.rotation.set(t*9+i,0,t*7)});
    star.forEach((s,i)=>{const u=hi>=0?t-HT[hi]:9;s.visible=u<0.3;const a=i/7*6.28;const d=0.4+u*4.5;s.position.set(Math.cos(a)*d,0.9+Math.sin(a)*d*0.7,-0.8)});
    // 서포터·원딜
    standPose(su);standPose(me);const hu=hi>=0?t-HT[hi]:9,pre=HT.find(h=>h>t),wu=pre!=null&&pre-t<0.22?1-(pre-t)/0.22:0;const lu=hu<0.45?1-ease(hu/0.45):ease(wu)*0.8;
    su.position.set(-1.5+0.75*lu,0,1.5-1.35*lu);su.rotation.y=Math.PI-0.45;su.userData.arms[1].rotation.x=-1.1-1.2*wu+(hu<0.2?1.4*(1-hu/0.2):0);if(hu>0.4&&hu<1.3)su.userData.hip.position.y=0.8+0.14*Math.abs(Math.sin((hu-0.4)*9));
    const aimk=pre!=null&&(hi<0||t>HT[hi]+1.0)?ease((t-(hi<0?-1:HT[hi]+1.0))/0.4):hu<0.5?1-ease(hu/0.5)*0.9:0.1;aimBow(me,aimk);me.position.set(1.35,0,1.9);me.rotation.y=Math.PI+0.5;
    if(t>=E.leave){const u=t-E.leave,k=ease(u/0.45);const d=Math.max(0,u-0.35);me.rotation.y=Math.PI+0.5+(-Math.PI/2-0.5+0.0)*k*1.0+0;me.rotation.y=(Math.PI+0.5)+( (Math.PI*1.5)-(Math.PI+0.5))*k;me.position.set(1.35-d*0.85,0,1.9+Math.min(3.2,d*1.25));if(d>0)walkPose(me,t*8,0.42);aimBow(me,0);me.userData.head.rotation.x=0.22;su.rotation.y+=(Math.atan2(me.position.x-su.position.x,me.position.z-su.position.z)-su.rotation.y)*ease((u-0.2)/0.4);su.userData.arms[1].rotation.x=-0.4}
    else me.userData.head.rotation.x=0;
    hm.position.set(me.position.x,3.05,me.position.z);hs.position.set(su.position.x,2.75,su.position.z);show(bs,t,at(si,'u4',-0.05),99);hs.visible=t<at(si,'u4',-0.05);
    if(split){ // 위: 선수 캠 2개 / 아래: 게임
      sitP(cs.p,t,1);sitP(cm.p,t,1);const gr=hi>=0&&t-HT[hi]<1.6;face(cs.p,gr?{smile:1,eye:hi===2?1.3:1}:{});if(hi===2)face(cs.p,{eye:1.25,brow:-0.7});mouth(cs.p,si,['u1','u2','u3'],t);cs.p.userData.head.rotation.y=gr?0.35:0;cs.p.userData.head.rotation.z=hi===2&&gr?0.18:0;
      let F={brow:0.4};if(hi>=0){const u=t-HT[hi];if(u<Y[hi]-HT[hi]-0.05)F={eye:1.35,brow:-0.6};else F=[{smile:1,eye:0.1},{smile:1,eye:1},{eye:0.62,brow:0.0}][hi];const nx=HT[hi+1];if(nx&&t>nx-0.75&&t<nx)F={brow:0.6}}face(cm.p,F);mouth(cm.p,si,['y4','y5','y6'],t);
      [[cs,0],[cm,540]].forEach(([q,x])=>{setCam(CC,[0,1.62,2.35],[0,1.47,0],34);half(q.s,CC,x,0,540,716)});
      CG.fov=40;CG.position.set(0,6.1,7.9);CG.lookAt(0,0.45,-0.1);half(G,CG,0,728,1080,1192);fullV()}
    else if(inn){const k=ease((t-E.inner)/1.4);sitP(cm.p,t,0);face(cm.p,{eye:0.55,dx:-0.05,brow:-0.35});cm.p.userData.head.rotation.x=0.12;fullV();CF.aspect=W/H;setCam(CF,lerp3([0,1.66,2.3],[0,1.62,1.75],k),[0,1.36,0],42);renderer.render(cm.s,CF)}
    else{fullV();CG.aspect=W/H;const u=t-E.leave;if(t<n2-0.05){setCam(CG,[-0.1,5.0,11.6],[-0.1,1.25,1.8],44)}else{const k=ease((t-n2)/3.6),x=me.position.x;setCam(CG,lerp3([x+0.4,3.8,12.2],[x+0.9,6.4,14.6],k),[x+0.35+k*0.7,1.35+0.1*k,4.4-1.4*k],42);show(bs,t,0,at(si,'u4',-0.05))}
      show(bm,t,E.leave+0.35,at(si,'y8',-0.1));hm.visible=!(t>=E.leave+0.3&&t<at(si,'y8',-0.1));renderer.render(G,CG)}
    // 칩
    const nc=E.cnt2<=t?3:E.cnt1<=t?2:E.cnt0<=t?1:0;const zz=t>=E.zero;vis(ch,(split&&nc>0)||t>=E.leave);ch.style.top=split?'655px':'230px';
    const txt=zz?'"It\'s fine" ×3 · Actually fine ×0':`"It\'s fine" ×${nc}`;if(ch.textContent!==txt)ch.textContent=txt;const c0=zz?E.zero:[0,E.cnt0,E.cnt1,E.cnt2][nc];ch.style.transform=`translateX(-50%) scale(${0.75+0.25*pop((t-c0)/0.3)})`;ch.style.opacity=1;ch.style.fontSize=zz?'52px':'58px';
    vis(nt,split&&t<4.3);if(split)popEl(nt,t,0.1,'translateX(-50%)');
    const pu=hi>=0?t-HT[hi]-0.45:9;vis(pl,split&&pu>=0&&pu<0.8);if(pu>=0&&pu<0.8){pl.style.left='110px';pl.style.top=(900-70*pu)+'px';pl.style.opacity=clamp01((0.8-pu)/0.25);pl.style.webkitTextStroke='14px #5a3a00';pl.style.paintOrder='stroke fill'}
    caption(si,t)};
};

// ===== 2. 칭찬 → 벽에 점멸 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(7303);const G=new THREE.Scene();gameLight(G,{a:0xeaf2ff,b:0x6a8a90});G.fog=new THREE.Fog(0xb8dcd8,14,34);
  {const g=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(0x74bfa0));g.rotation.x=-Math.PI/2;G.add(g);const w=new THREE.Mesh(new THREE.PlaneGeometry(5.6,60),lamb(0x7fd0e6));w.rotation.x=-Math.PI/2;w.position.y=0.01;G.add(w);for(let i=0;i<46;i++){const s=r()<0.5?-1:1;G.add(gtree(s*(4.4+r()*6),6-r()*22,0.9+r()*0.6,pick(r,[0x4fa07a,0x64b88a,0x4f98a0])))}for(let i=0;i<34;i++){const s=ball(0.2+r()*0.25,0.12+r()*0.1,0.2+r()*0.2,pick(r,[0xa8b4c4,0xc4ccd8]));const q=r()<0.5?-1:1;s.position.set(q*(2.8+r()*0.6),0.05,7-r()*22);G.add(s)}for(let i=0;i<16;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(0.28+r()*0.2,18,0.4,5.6),lamb(0x6fc48a));p.rotation.x=-Math.PI/2;p.position.set((r()-0.5)*4.8,0.03,5-r()*16);G.add(p)}}
  wallRock(G,r,0,-7.2,7.5);
  const me=hero(r,'flower');G.add(me);const hm=hpbar('ISFP','#6fe0a4',{fg:'#c9ffe6'});G.add(hm);
  const foe=['a','b','c'].map((k,i)=>{const p=hero(r,k);G.add(p);const h=hpbar('Enemy','#ff5a6a',{v:[0.9,0.8,0.95][i],size:0.0027});G.add(h);const q=bub(p,'?',{y:2.55,size:0.0042,bg:'#ffd84d',fg:'#3a2a00',fs:86});return{p,h,q}});
  const orbs=[0xc79aff,0xff8fa8,0x8fc4ff].map(c=>{const g=new THREE.Group();g.add(ball(0.2,0.2,0.2,c));const l=glowSprite('rgba(220,190,255,1)',1.5);g.add(l);G.add(g);return g});
  const gh=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.CapsuleGeometry(0.34,0.9,6,14),new THREE.MeshBasicMaterial({color:0xc9ffe6,transparent:true,opacity:0,depthWrite:false}));G.add(m);gh.push(m)}
  const gold=[0,1].map(()=>{const s=glowSprite('rgba(255,226,110,1)',3.4);G.add(s);return s});const bst=[];for(let i=0;i<5;i++){const s=textSprite('★',90,'#ffd84d',0.006);G.add(s);bst.push(s)}
  // 해설석
  const Cs=new THREE.Scene();stageL(Cs,1.0);const upd=crowdSet(Cs,r,7,{z:-3.6,w:13,y:0.2,dy:0.62,dz:-0.95,ry:0,riser:1});{const w=new THREE.Mesh(new THREE.PlaneGeometry(40,20),lamb(0x4f449a));w.position.set(0,6,-14);Cs.add(w);const f=new THREE.Mesh(new THREE.PlaneGeometry(40,30),lamb(0x4a4486));f.rotation.x=-Math.PI/2;Cs.add(f);const d=rbox(2.7,0.95,0.7,0.12,0xf4efff);d.position.set(0,0.5,0.75);Cs.add(d);const s=new THREE.Mesh(new THREE.PlaneGeometry(1.25,0.34),ledT(680,184,(x,w,h)=>{x.fillStyle='#d8d0ee';x.fillRect(0,0,w,h);x.fillStyle='#ff7fb0';rr(x,0,0,w,h,40);x.fill();x.fillStyle='#fff';x.font=`900 116px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('Caster',w/2,h/2+6)}));s.position.set(0,0.55,1.115);Cs.add(s)}
  const cb=beams(Cs,[0xff9fd0,0x9fd0ff,0xffe9a0,0x9fffd8],-6);const an=person(r,{shirt:0x4a5fb0,suit:1,tie:0xff7fb0,hair:'part',hc:0x2f2622,skin:0xf0c8a4,set:0xff7fb0});an.userData.big=1.25;Cs.add(an);
  const B0=new THREE.Scene();const B=booth(B0,r);const nb=nameB(B.me);const fsp=sparkles(B0,10,r);
  const CG=cam(44),CA=cam(44);const nt=noteEl('<b>Flash</b> = emergency teleport');nt.style.top='1360px';const ch=chip('Compliments ×1 · Flash into a wall ×1',230);ch.style.fontSize='54px';const fl=div('flash');const sm=noteEl('1 vs 3');sm.style.top='250px';sm.style.fontSize='92px';sm.style.background='#ff4a5e';
  const DP=[[0,0],[-1.5,0.5],[1.45,0.2],[0.1,1.3]];
  return t=>{fullV();
    if(t<E.cast||(t>=E.game&&t<E.chip-0.02)){setSky('#a8dcd8','#d8f2ea');
      if(t<E.cast){let i=0;E.dg.forEach((q,k)=>{if(t>=q)i=k+1});const q=i?E.dg[i-1]:0,k=i?ease((t-q)/0.16):1;const a=DP[Math.max(0,i-1)],b=DP[i];const x=a[0]+(b[0]-a[0])*k,z=a[1]+(b[1]-a[1])*k;
        standPose(me);me.position.set(x,i?0.35*Math.sin(clamp01((t-q)/0.28)*Math.PI):0,z);me.rotation.y=i?(b[0]>a[0]?0.6:-0.6)+(t-q<0.28?ease((t-q)/0.28)*Math.PI*2:0):0;aimBow(me,0.15);me.userData.hip.rotation.z=i&&k<1?(b[0]>a[0]?-0.35:0.35):0;face(me,{brow:0.9});
        gh.forEach((m,j)=>{const u=t-q;const l=(j+1)/5;m.visible=i>0&&u<0.4;m.position.set(a[0]+(b[0]-a[0])*l,1.15,a[1]+(b[1]-a[1])*l);m.material.opacity=0.5*clamp01(1-u/0.4)*(0.4+l*0.6)});
        foe.forEach((f,j)=>{const A=[[-3.0,-2.6],[3.0,-2.4],[0.3,-4.6]][j],Z=[[-1.75,-1.6],[1.85,-1.5],[0.1,-2.7]][j];const s=ease((t-E.amb-j*0.06)/0.3);f.p.position.set(A[0]+(Z[0]-A[0])*s,1.2*Math.sin(s*Math.PI),A[1]+(Z[1]-A[1])*s);standPose(f.p);f.p.lookAt(me.position.x,f.p.position.y,me.position.z);face(f.p,{brow:1.2});const th=E.dg[j];const u=t-(th-0.2);f.p.userData.arms[1].rotation.x=u<0?-2.7:-2.7+1.6*ease(u/0.15);f.h.position.set(f.p.position.x,3.0+f.p.position.y,f.p.position.z);scaleBubble(f.q,0);
          const o=orbs[j];const v=(t-(th-0.18))/0.42;o.visible=v>0&&v<1.3;const T0=DP[j];const S0=[f.p.position.x,f.p.position.z];o.position.set(S0[0]+(T0[0]-S0[0])*v*1.15,1.35,S0[1]+(T0[1]-S0[1])*v*1.15)});
        gold.forEach(g=>g.visible=false);bst.forEach(s=>s.visible=false);hm.position.set(me.position.x,3.05+me.position.y,me.position.z);hm.visible=true;
        const a0=ease(t/1.8);setCam(CG,lerp3([-1.4,4.0,10.6],[1.1,3.4,9.4],a0),[0,1.75,-0.6],44)}
      else{const fd=t>=E.flash,bk=t>=E.bonk;standPose(me);me.userData.hip.rotation.z=0;const z=fd?-6.15+0.55*Math.max(0,bk?Math.sin(clamp01((t-E.bonk)/0.3)*Math.PI)*0.5:0):-3.0;me.position.set(0,0,z);me.rotation.y=Math.PI;if(bk){me.userData.arms.forEach((a,i)=>{a.rotation.x=-2.7;a.rotation.z=(i?1:-1)*0.6});me.userData.hip.rotation.x=0;const sq=Math.max(0,1-(t-E.bonk)/0.25);me.scale.set(1+0.25*sq,1-0.1*sq,1-0.4*sq);const u=t-E.bonk-0.4;if(u>0){me.rotation.y=Math.PI*(1-ease(u/0.4))+0.15*ease(u/0.4);face(me,{blush:1,smile:1,sweat:1,eye:u>0.4?0.1:1,brow:-0.5});me.userData.arms.forEach((a,i)=>{a.rotation.x=-2.7*(1-ease(u/0.4))-(i?2.75:0)*ease(u/0.4);a.rotation.z=(i?1:-1)*0.6*(1-ease(u/0.4))+(i?0.35:0)*ease(u/0.4)})}}else{me.scale.set(1,1,1);aimBow(me,0);walkPose(me,t*13,0.6)}me.userData.bow.userData.ar.visible=false;
        gh.forEach(m=>m.visible=false);orbs.forEach(o=>o.visible=false);gold.forEach((g,i)=>{const u=t-E.flash;g.visible=u>=0&&u<0.4;g.position.set(0,1.2,i?-5.9:-3.0);g.material.opacity=clamp01(1-u/0.4)});
        bst.forEach((s,i)=>{const u=t-E.bonk;s.visible=u>0&&u<1.7;const a=t*4+i*1.257;s.position.set(Math.cos(a)*0.55,2.75+0.08*Math.sin(t*6+i),me.position.z+Math.sin(a)*0.4)});
        foe.forEach((f,j)=>{const x=[-1.2,1.15,1.6][j],z0=[-3.3,-3.6,-5.0][j];standPose(f.p);f.p.position.set(x,0,z0);f.p.rotation.y=Math.PI-(x)*-0.12;f.p.userData.hip.rotation.z=t>=E.q?(j%2?0.1:-0.1):0;if(!fd)walkPose(f.p,t*13+j,0.6);show(f.q,t,E.q+j*0.12,99);f.h.visible=false});hm.position.set(0,3.35,me.position.z);hm.visible=!bk;
        const k=ease((t-E.bonk-0.3)/2.0),sh=bk?0.09*Math.sin(t*70)*Math.max(0,1-(t-E.bonk)/0.3):0;setCam(CG,lerp3([0.4+sh,3.2,4.9],[0.1+sh,3.0,4.0],k),[0,1.35,-5.0],42)}
      renderer.render(G,CG)}
    else if(t<E.face){setSky(...NIGHT);upd(t);updBeams(cb,t);standPose(an);const e=Math.abs(Math.sin(t*9));an.position.y=0.12*e;an.userData.arms.forEach((a,i)=>{a.rotation.x=-2.55-0.3*e;a.rotation.z=(i?1:-1)*0.35});face(an,{brow:0.9,eye:1.2});mouth(an,si,['d1'],t);const k=ease((t-E.cast)/2.4),sh=0.012*Math.sin(t*47);setCam(CA,lerp3([0.3+sh,1.75,5.4],[0.1+sh,1.75,4.3],k),[0,1.72,0],44);renderer.render(Cs,CA)}
    else{setSky(...NIGHT);updBeams(B.bm,t);const lt=t>=E.chip-0.02;nb.visible=lt;idleCrew(B,t,lt?0:1);const me2=B.me;
      if(!lt){const b=ease((t-E.face-0.1)/0.8);const tw=Math.sin(t*20)*0.5+0.5;const sm2=t>at(si,'y9',0.45);face(me2,{blush:b,smile:sm2||tw>0.6&&t>E.face+0.35,eye:sm2?0.1:1,brow:-0.25});B.crew.forEach(p=>face(p,{brow:0.6}));setCam(CA,lerp3([0,1.62,2.0],[0,1.6,1.6],ease((t-E.face)/1.4)),[0,1.38,0],42);const hp=headPos(me2,0.15);updSpk(fsp,t,[{x:hp.x-0.42,y:hp.y,z:0.2},{x:hp.x+0.42,y:hp.y+0.1,z:0.2},{x:hp.x+0.3,y:hp.y-0.35,z:0.3},{x:hp.x-0.35,y:hp.y+0.3,z:0.1}],b*0.4)}
      else{B.crew.forEach((p,i)=>{p.userData.head.rotation.y=(i<2?1:-1)*1.05;face(p,{brow:-0.6,eye:1.25})});face(me2,{blush:1,smile:1,eye:0.1});me2.userData.head.rotation.z=0.08*Math.sin(t*4);me2.userData.hip.position.x=0.03*Math.sin(t*4);setCam(CA,lerp3([0,1.75,3.3],[0,1.7,2.7],ease((t-E.chip)/2)),[0,1.48,0],42);const hp=headPos(me2,0.15);updSpk(fsp,t,[{x:-0.42,y:hp.y,z:0.2},{x:0.42,y:hp.y+0.1,z:0.2},{x:0.25,y:hp.y+0.36,z:0.1}],0.5)}
      renderer.render(B0,CA)}
    vis(sm,t>=E.amb&&t<E.cast);if(t<E.cast)popEl(sm,t,E.amb,'translateX(-50%)');vis(nt,t>=E.flash&&t<E.chip-0.02);if(t>=E.flash)popEl(nt,t,E.flash,'translateX(-50%)');
    const c=t>=E.chip;vis(ch,c);if(c)chipPop(ch,t,E.chip);fl.style.background=t>=E.flash&&t<E.flash+0.12?`rgba(255,240,170,${0.75*(1-(t-E.flash)/0.12)})`:'transparent';caption(si,t)};
};

// ===== 3. 저기… 혹시… 바론… =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(7404);const url=monsterURL();const A=new THREE.Scene();const B=booth(A,r);B.crew.forEach(p=>p.userData.big=1.35);const CA=cam(44);
  const vc=div('voice','<canvas width="900" height="300"></canvas>'),x=vc.querySelector('canvas').getContext('2d');
  const mm=div('memo',`<img src="${url}">`),d1=div('dot'),d2=div('dot');d1.style.cssText+='left:640px;top:800px;width:46px;height:46px';d2.style.cssText+='left:612px;top:860px;width:26px;height:26px';
  const nt=noteEl('<b>Baron</b> = huge-advantage monster');nt.style.top='1350px';nt.style.fontSize='42px';
  const Yl=[['Dragon, go!!',50,400,160,-8,'t1','#e2382f'],['Push mid!!',310,625,160,6,'k1','#3f5fd8'],['Back off!!',130,1060,170,-5,'k2','#e0801f']].map(([s,l,tp,f,a,n,c])=>{const e=div('yell',s);e.style.cssText+=`left:${l}px;top:${tp}px;font-size:${f}px;-webkit-text-stroke-color:${c}`;return{e,a,t0:at(si,n,-0.04)}});
  const ch=chip('Said "Baron" ×2 · Heard ×0',450);ch.style.fontSize='50px';
  const env=(nm,t)=>{const L=TM[si].lines[nm],q=t-LEAD-L[0];if(q<0||q>L[1])return 0;return TM[si].env[nm][Math.floor(q*30)]||0};
  const NM=['Top','Jungle','ISFP','Mid','Supp'];
  return t=>{setSky(...NIGHT);fullV();updBeams(B.bm,t);const me=B.me,yl=t>=E.yell&&t<E.quiet;const lv=[env('t1',t),env('k1',t),Math.max(env('y10',t),env('y11',t),env('y12',t))*0.13,env('k2',t),Math.max(env('t1',t),env('k2',t))*0.9];const tq=env('t2',t);if(tq)lv[3]=tq;
    x.clearRect(0,0,900,300);x.textAlign='center';x.textBaseline='middle';x.font=`900 40px ${FONT}`;x.fillStyle='#cfd8ff';x.fillText('Team Voice',450,38);NM.forEach((n,i)=>{const X=90+i*180,me_=i===2;x.fillStyle=me_?'#9df2c8':'#fff';x.font=`900 40px ${FONT}`;x.fillText(n,X,262);for(let j=0;j<7;j++){const h=8+lv[i]*150*(0.45+0.55*Math.abs(Math.sin(t*23+j*1.7+i*3)));x.fillStyle=me_?'#9df2c8':(lv[i]>0.05?'#ff8f7a':'#6a7298');rr(x,X-62+j*18,148-h/2,12,h,Math.min(6,h/2));x.fill()}});
    idleCrew(B,t,1.4);B.crew.forEach((p,i)=>{face(p,{brow:0.7});p.userData.head.rotation.y=0.1*Math.sin(t*2+i)});const sh=0.012*Math.sin(t*46)*(t<E.yell?1:0.3);me.position.x=sh*0.6;
    face(me,{sweat:1,brow:-0.9,dx:t<E.yell?0.03*Math.sin(t*3):0,eye:1.05});mouth(me,si,['y10','y11','y12'],t);
    if(t<E.yell){setCam(CA,lerp3([0,1.66,3.0],[0,1.62,2.65],ease(t/2.5)),[0,1.27,0],44)}
    else if(yl){const nm=[['t1'],['k1'],['k2'],['t1','k2']];B.crew.forEach((p,i)=>{face(p,{brow:1.3,eye:1.15});mouth(p,si,nm[i],t);const q=nm[i].some(n=>env(n,t)>0.05);p.userData.head.rotation.y=(i<2?1:-1)*(q?0.5:0.2);p.userData.head.rotation.x=q?-0.2:0;if(q){p.userData.arms[i<2?1:0].rotation.x=-2.3+0.2*Math.sin(t*25)}});face(me,{sweat:1,brow:-1,eye:0.1});me.userData.head.rotation.x=0.2;me.userData.hip.position.y=0.5;const s2=0.03*Math.sin(t*62);setCam(CA,[s2,1.95,3.7],[0,1.34,0],46)}
    else if(t<E.turn){setCam(CA,[0.05,1.66,2.65],[0,1.27,0],44);B.crew.forEach((p,i)=>{if(i!==2)mouth(p,si,[],t)})}
    else{const q=B.P[3];const s=t<E.giveup+0.2?ease((t-E.turn)/0.16):1;face(q,{eye:1.15,brow:-0.3});q.userData.head.rotation.y=-0.75*s;q.rotation.y=-0.2*s;mouth(q,si,['t2'],t);const me_=ease((t-E.turn-0.15)/0.25);me.userData.head.rotation.y=0.5*me_*(1-ease((t-E.giveup)/0.3));const gv=t>=E.giveup;face(me,{sweat:1,eye:gv?0.1:1.35,brow:-1,smile:gv});mouth(me,si,['y12'],t);if(gv){const a=me.userData.arms[0];a.rotation.x=-2.1;a.rotation.z=-0.25+0.3*Math.sin(t*13)*(t<E.chip+0.3?1:0)}
      const k=ease((t-E.turn)/0.35);if(!gv)setCam(CA,lerp3([0.05,1.66,2.65],[0.52,1.7,3.05],k),lerp3([0,1.27,0],[0.52,1.27,0],k),44);else setCam(CA,lerp3([0,1.68,2.7],[0,1.8,3.7],ease((t-E.chip)/1.2)),[0,1.27,0],44)}
    renderer.render(A,CA);
    const mo=t>=E.memo&&t<E.yell;[mm,d1,d2,nt].forEach(e=>vis(e,mo));if(mo){popEl(mm,t,E.memo);popEl(d1,t,E.memo-0.1);popEl(d2,t,E.memo-0.15);popEl(nt,t,E.memo+0.1,'translateX(-50%)')}
    Yl.forEach((q,i)=>{const on=t>=q.t0&&t<E.quiet;vis(q.e,on);if(on){const k=pop((t-q.t0)/0.22);q.e.style.transform=`rotate(${q.a+1.2*Math.sin(t*40+i)}deg) scale(${0.4+0.6*k})`}});
    const c=t>=E.chip;vis(ch,c);if(c)chipPop(ch,t,E.chip);caption(si,t)};
};

// ===== 4. 우승 소감 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(7505);const A=new THREE.Scene();stageL(A,1.05);{const f=new THREE.Mesh(new THREE.PlaneGeometry(60,40),lamb(0x5a50a0));f.rotation.x=-Math.PI/2;A.add(f);const w=new THREE.Mesh(new THREE.PlaneGeometry(40,16),lamb(0x6358b0));w.position.set(0,8,-5);A.add(w);
    const l=new THREE.Mesh(new THREE.PlaneGeometry(7,3.5),ledT(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ffb35e');g.addColorStop(1,'#ff7fb0');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<16;i++){x.beginPath();x.moveTo(w/2,h/2);x.arc(w/2,h/2,900,i*0.3927,i*0.3927+0.196);x.fill()}}));l.position.set(0,4.0,-4.8);A.add(l)}
  const bm=beams(A,[0xff9fd0,0x9fd0ff,0xffe9a0,0x9fffd8,0xd0a0ff],-3.6);const cf=confetti(A,r);
  const me=isfpP(r,{set:null});A.add(me);const nb=nameB(me);const crew=[0,1,2,3].map(i=>{const p=person(r,{shirt:NAVY,team:1,trim:0xff9f7a,...CREW[i]});A.add(p);return p});const tr=trophy();A.add(tr);
  const rp=person(r,{shirt:0xff9fc4,pants:0x4a4468,skin:0xf6d3b3,hair:'long',hc:0x4a2f26});A.add(rp);const mic=micH();rp.userData.arms[0].add(mic);mic.position.set(0,-0.64,0.1);mic.rotation.x=1.35;
  const bag=new THREE.Group();{const b=rbox(0.46,0.24,0.56,0.1,0x5f9fd8);b.rotation.x=Math.PI/2;bag.add(b);const p=rbox(0.34,0.12,0.26,0.06,0x4a86c0);p.rotation.x=Math.PI/2;p.position.set(0,-0.1,-0.16);bag.add(p)}bag.position.set(0,0.36,-0.29);me.userData.hip.add(bag);bag.visible=false;
  // 상상
  const D=new THREE.Scene();D.add(new THREE.HemisphereLight(0xfff0fa,0xb090d0,1.25));{const d=new THREE.DirectionalLight(0xfff4d8,1.3);d.position.set(1,8,6);D.add(d);const f=new THREE.Mesh(new THREE.PlaneGeometry(60,60),lamb(0xd8a8e0));f.rotation.x=-Math.PI/2;f.position.y=-0.8;D.add(f);const s=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.9,0.8,44),smooth(0xfff0f8));s.position.y=-0.4;D.add(s);const e=new THREE.Mesh(new THREE.TorusGeometry(1.7,0.05,8,60),basic(0xffd25e));e.rotation.x=Math.PI/2;D.add(e)}
  const spot=new THREE.Mesh((()=>{const g=new THREE.CylinderGeometry(0.35,1.75,9,34,1,true);g.translate(0,4.5,0);return g})(),new THREE.MeshBasicMaterial({color:0xfff2b8,transparent:true,opacity:0.10,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));D.add(spot);
  const dm=isfpP(r,{set:null});D.add(dm);const cape=new THREE.Mesh(new THREE.PlaneGeometry(0.95,1.25,8,8),new THREE.MeshLambertMaterial({color:0xffffff,side:THREE.DoubleSide}));cape.position.set(0,0.05,-0.24);dm.userData.hip.add(cape);const st=new THREE.Group();{const p=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,1.25,10),smooth(0x5a5a70));p.position.y=0.62;st.add(p);const m=micH();m.position.y=1.28;st.add(m)}st.position.set(0,0,0.62);D.add(st);
  const cd=[crowdSet(D,r,5,{z:3.6,w:11,y:-0.8,dy:0.05,ry:Math.PI})];const wipe=sparkles(D,14,r);const dbm=beams(D,[0xffe9a0,0xff9fd0,0xffe9a0],-3.5);dbm.forEach(m=>m.material.opacity=0.1);const cf2=confetti(D,r,90);
  const CA=cam(44),CD=cam(44);const big=div('big out','Anyway, we won');const dv=div('dreamv'),dc=chip('In their head',150);const ch=chip('Planned 3 min · Actual 4 sec',230);ch.style.fontSize='52px';const fl=div('flash');const gl=div('gloom');const dim=div('dim');const e1=div('end1 out','Which MBTI is the<br>next pro gamer?'),e2=div('end2 out','Follow and stay tuned');
  const p1=at(si,'p1',-0.1);const Z1=at(si,'z1');
  return t=>{fullV();nb.visible=t<E.mic||(t>=E.mic&&t<E.dream)||(t>=E.q2&&t<E.ans)||(t>=E.walk&&t<E.end);const dr=t>=E.dream&&t<E.real;vis(dv,dr);vis(dc,dr);
    if(dr){setSky('#ff8fc4','#ffd0a0');const u=t-E.dream;chipPop(dc,t,E.dream);cd[0](t);cf2(t);updBeams(dbm,t);standPose(dm);const ok=t>=E.ok;const g=(a,b)=>ease((t-Z1-a)/0.25)*(1-ease((t-Z1-b)/0.3));
      const a1=g(0.1,1.5),a2=g(1.6,2.95),a3=g(3.05,4.5),a4=g(4.55,5.4),a5=g(5.5,7.5);const R=dm.userData.arms[1],Lf=dm.userData.arms[0];R.rotation.x=-1.4*a1-2.0*a2-1.0*a3-1.2*a4-2.6*a5;R.rotation.z=0.0*a1+0.95*a2+0.7*a3-0.75*a4+0.2*a5;Lf.rotation.x=-2.0*a2-1.0*a3-1.2*a4;Lf.rotation.z=-0.95*a2-0.7*a3+0.75*a4;
      face(dm,{brow:0.45,eye:a4>0.3?0.1:1,smile:1});mouth(dm,si,['z1'],t);if(ok){face(dm,{smile:1,eye:0.1,brow:0.2});R.rotation.x=-1.9*ease((t-E.ok)/0.25);R.rotation.z=0.5}dm.userData.head.rotation.y=0.18*Math.sin(t*1.3);dm.userData.head.rotation.x=-0.08;
      const pos=cape.geometry.attributes.position;for(let i=0;i<pos.count;i++){const y=pos.getY(i);pos.setZ(i,-(0.62-y)*0.42-0.08*Math.sin(t*5+y*4+pos.getX(i)*2)*(0.62-y))}pos.needsUpdate=true;
      updSpk(wipe,t,[{x:-0.9,y:1.9,z:0.4},{x:0.95,y:2.3,z:0.3},{x:0.8,y:1.2,z:0.5},{x:-0.8,y:1.1,z:0.6}],0.55);
      const c1=Z1+1.5,c2=Z1+3.0,c3=Z1+5.45;if(t<c1)setCam(CD,lerp3([0,1.5,4.0],[0,1.7,3.2],ease(u/1.7)),[0,1.55,0],44);else if(t<c2)setCam(CD,lerp3([1.7,1.0,3.0],[1.2,1.15,2.9],ease((t-c1)/1.5)),[0,1.75,0],44);else if(t<c3){setCam(CD,lerp3([-0.7,3.1,-3.6],[0.5,3.2,-4.1],ease((t-c2)/2.4)),[0,0.9,2.2],54)}else setCam(CD,lerp3([0,1.72,3.2],[0,1.72,2.5],ease((t-c3)/2)),[0,1.46,0],42);
      renderer.render(D,CD)}
    else{setSky('#6a5cc0','#c090d8');updBeams(bm,t);cf(t);const w0=t<E.mic;
      crew.forEach((p,i)=>{standPose(p);const x=[-1.05,-0.45,0.45,1.05][i],j=Math.abs(Math.sin(t*7+i*1.1));p.position.set(x*(w0?0.85:1.35),w0||t>E.walk?0.28*j:0.05*j,w0?0:-1.9);p.rotation.y=0;p.userData.arms.forEach((a,k)=>{a.rotation.x=-2.75;a.rotation.z=(k?1:-1)*0.2});face(p,{smile:1,eye:0.1})});tr.visible=w0;tr.position.set(0,w0?2.0+0.1*Math.sin(t*9):2.25,w0?0.25:-1.75);tr.scale.setScalar(0.95);
      standPose(me);bag.visible=false;
      if(w0){me.position.set(1.2,0,0.8);me.rotation.y=-0.25;const c=Math.sin(t*16);me.userData.arms.forEach((a,i)=>{a.rotation.x=-1.15;a.rotation.z=(i?-1:1)*(0.42+0.13*c)});face(me,{smile:1});rp.visible=false;setCam(CA,lerp3([0.1,1.9,6.2],[0.35,1.8,5.8],ease(t/1)),[0.3,1.65,0],44)}
      else{rp.visible=true;standPose(rp);rp.position.set(0.98,0,0.45);rp.rotation.y=-0.85;rp.userData.arms[0].rotation.x=-1.42;rp.userData.arms[0].rotation.z=0.25;const pk=(t<E.dream)||(t>=E.q2&&t<E.ans);face(rp,{smile:1,eye:1});mouth(rp,si,['p1','p2'],t);me.position.set(-0.05,0,0.35);me.rotation.y=0.12;
        const ps=t>=E.real&&t<E.fail,fa=t>=E.fail&&t<E.q2,an=t>=E.ans&&t<E.walk;
        if(t<E.dream){face(me,{eye:1.3,brow:-0.7,sweat:t>E.mic+0.5});const k=ease((t-E.mic)/0.25);setCam(CA,lerp3([0.5,1.75,4.3],[0.45,1.72,3.7],k),[0.44,1.45,0.3],44)}
        else if(ps){const q=Math.sin(t*37)*0.018;face(me,{sweat:1,brow:-1.1,eye:1.25,dx:q,dy:Math.cos(t*31)*0.012});mouth(me,si,['z3'],t);me.position.x+=0.008*Math.sin(t*50);me.userData.arms.forEach((a,i)=>{a.rotation.x=-0.75;a.rotation.z=(i?-1:1)*0.42});setCam(CA,lerp3([0.12,1.68,2.95],[0.02,1.66,2.5],ease((t-E.real)/3)),[0.0,1.46,0.3],42)}
        else if(fa){face(me,{sweat:1,eye:0.12,brow:-0.9});me.userData.head.rotation.x=0.3;setCam(CA,[0,1.7,2.5],[-0.03,1.46,0.3],42)}
        else if(t<E.ans){face(me,{brow:-0.5,eye:1});setCam(CA,[0.45,1.72,3.7],[0.44,1.45,0.3],44)}
        else if(an){face(me,{brow:0.5,eye:1.05});mouth(me,si,['z5'],t);face(rp,{eye:1.4,brow:-0.9});const k=pop((t-E.ans)/0.2);setCam(CA,lerp3([0.2,1.7,3.0],[0,1.66,2.4],k),[-0.03,1.46,0.3],42)}
        else{bag.visible=true;const u=t-E.walk;me.rotation.y=0.12-(Math.PI+0.35)*ease(u/0.35)*-1;me.position.set(-0.05-u*0.08,0,0.35-Math.max(0,u-0.2)*0.5);walkPose(me,t*9,0.5);const wv=me.userData.arms[1];wv.rotation.x=-2.8;wv.rotation.z=0.35*Math.sin(t*9);face(me,{smile:1});face(rp,{eye:1.35,brow:-0.9});rp.rotation.y=-1.6;crew.forEach((p,i)=>p.position.x+=i<2?-0.35:0.35);tr.position.x=1.9;tr.position.y=2.3;setCam(CA,lerp3([0,1.85,4.1],[-0.3,2.0,4.9],ease(u/3)),[-0.15,1.6,0],44)}}
      renderer.render(A,CA)}
    vis(gl,t>=E.fail&&t<E.q2);
    const b0=t<p1+0.35;vis(big,b0);if(b0)popEl(big,t+0.12,0);
    const c=t>=E.chip&&t<E.q2;vis(ch,c);if(c)chipPop(ch,t,E.chip);
    const en=t>=E.end;[dim,e1,e2].forEach(e=>vis(e,en));if(en){dim.style.opacity=0.75*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    flashCut(fl,t,E.dream,0.9);if(t>=E.real)flashCut(fl,t,E.real,0.55);caption(si,t);if(en){ui.querySelector('.cap').style.opacity=0}};
};
// ===== 커버 =====
S[5]=()=>{ui.classList.add('cover');const r=rng(7606);const A=new THREE.Scene();const B=booth(A,r,{k:1.08});nameB(B.me);const co=coachP(r);co.position.set(0.72,0.04,-0.85);co.scale.setScalar(1.1);A.add(co);const C=cam(44);titleUI();const Z=sparkles(A,8,r);
  return t=>{setSky(...NIGHT);fullV();updBeams(B.bm,1);B.P.forEach((p,i)=>{sitP(p,1,0,i);if(i!==2){p.userData.head.rotation.y=(i<2?1:-1)*(i===1||i===3?1.0:0.8);face(p,{brow:-0.6,eye:1.25})}});face(B.me,{sweat:1,brow:-0.7,dx:0.04,smile:1});standPose(co);co.rotation.y=-0.5;co.userData.arms.forEach((a,i)=>{a.rotation.x=-2.75;a.rotation.z=(i?1:-1)*0.42});face(co,{brow:1.2,eye:1.2});co.userData.hip.rotation.x=0.3;const m=ball(0.06,0.07,0.03,0x6a1f2a);m.position.set(0,0.15,0.238);co.userData.head.add(m);co.userData.flat.visible=false;setCam(C,[0,1.95,3.8],[0,2.12,0],46);renderer.render(A,C)}};
// ===== 머리 시안 =====
S[6]=()=>{const r=rng(1);const L=['A','B','C','D'].map((k,i)=>{const s=new THREE.Scene();s.background=new THREE.Color([0xb7a4ee,0xa8c8f4,0xf6b7cf,0xf8d49a][i]);stageL(s,1.05);const p=isfpP(r,{hair:k});s.add(p);face(p,{});standPose(p);return p.parent});const N=['A','B','C','D'];L.forEach((s,i)=>{const d=div('camtag',N[i]);d.style.cssText+=`left:${(i%2)*540+24}px;top:${Math.floor(i/2)*960+24}px;background:#fff;color:#2a2140;font-size:46px`});const C=cam(34);
  return ()=>{L.forEach((s,i)=>{const x=(i%2)*540,y=Math.floor(i/2)*960,p=s.children.find(o=>o.userData.head);p.userData.head.rotation.y=0;setCam(C,[0,1.75,2.3],[0,1.6,0],34);half(s,C,x,y,540,560);p.userData.head.rotation.y=0.75;half(s,C,x,y+560,270,400);p.userData.head.rotation.y=Math.PI*0.85;half(s,C,x+270,y+560,270,400)});fullV()}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;fullV();curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
window.TXT_=n=>(TXT[n]||[]).map(q=>Array.isArray(q)?q[0]:q);window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
