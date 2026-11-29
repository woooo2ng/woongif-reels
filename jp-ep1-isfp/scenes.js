const BUBM={bg:'#c8f7e0',fg:'#14563a'};
function grass(scene,c=0xc5d9a2){const g=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(c));g.rotation.x=-Math.PI/2;scene.add(g);return g}
function tree(scene,x,z,s=1){const t=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.1*s,0.14*s,1.4*s,6),lamb(0x7a5a3c));tr.position.y=0.7*s;t.add(tr);const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(0.8*s,0),lamb(0x6fae6a));cr.position.y=1.9*s;t.add(cr);t.position.set(x,0,z);scene.add(t);return t}
function scaleSprite(s,k){const b=s.userData.base;s.scale.set(b[0]*k,b[1]*k,1);s.visible=k>0.01}
const pinkMint=['#c8f7e0','#ffd6e5','#d9d2ff','#fff1b8','#cfe8ff'];

// ---------- S0: street, people wandering slowly (title) ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#8cc8f5,#cfe8fb 55%,#eaf5fb)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdfeefa,25,70);addLights(scene);
  const r=rng(101);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(7,200),lamb(0x55575f));road.rotation.x=-Math.PI/2;road.position.y=0.01;scene.add(road);
  for(let z=-80;z<20;z+=4){const l=new THREE.Mesh(new THREE.PlaneGeometry(0.16,1.8),basic(0xffffff));l.rotation.x=-Math.PI/2;l.position.set(0,0.02,z);scene.add(l)}
  for(const s of[-1,1]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(6,200),lamb(0xd8d2c4));sw.rotation.x=-Math.PI/2;sw.position.set(s*6.5,0.015,0);scene.add(sw);
    for(let i=0;i<9;i++){const b=makeBuilding(r,4,10+r()*12,4);b.position.set(s*(12+r()*2),b.position.y,-60+i*8);scene.add(b)}
    for(let z=-50;z<10;z+=6)tree(scene,s*4.4,z,0.9)}
  const people=[];
  for(let i=0;i<26;i++){const p=makePerson(r);const side=r()<0.5?-1:1;const onRoad=r()<0.4;
    const x=onRoad?(r()-0.5)*5:side*(5+r()*2.8);const z=-34+r()*30;p.position.set(x,0,z);
    const dir=r()*Math.PI*2;p.rotation.y=dir;p.userData.dir=dir;p.userData.sp=0.25+r()*0.35;p.userData.ph=r()*6;p.userData.turn=(r()-0.5)*0.6;scene.add(p);people.push(p);
    if(i%3===0){const l=labelSprite('ISFP',{bg:pick(r,pinkMint),fg:'#14563a',fs:56,r:22,size:0.0052});l.position.y=2.25;p.add(l);p.userData.lab=l}}
  const cam=new THREE.PerspectiveCamera(52,W/H,0.1,200);
  ui.innerHTML=`<div class="tag">#001</div><div class="title1 out" style="font-size:118px;top:350px;letter-spacing:0">もし世界中が</div><div class="title2 out" style="color:${MINT};font-size:124px;top:500px;letter-spacing:-2px">ISFPだったら？</div>`;
  const tag=ui.querySelector('.tag'),t1=ui.querySelector('.title1'),t2=ui.querySelector('.title2');
  return t=>{
    people.forEach(p=>{const u=p.userData;const d=u.dir+Math.sin(t*0.5+u.ph)*u.turn;p.rotation.y=d;p.position.x+=Math.sin(d)*u.sp/30;p.position.z+=Math.cos(d)*u.sp/30;walkPose(p,t*3.2+u.ph,0.35);if(u.lab)scaleSprite(u.lab,pop((t-0.3-u.ph*0.05)/0.3))});
    cam.position.set(0,2.8,9-t*0.5);cam.lookAt(0,2.0,-12);
    tag.style.transform=`translateX(-50%) scale(${pop(t/0.25)})`;
    t1.style.transform=`scale(${pop((t-0.05)/0.3)})`;t1.style.opacity=clamp01((t-0.05)/0.08);
    t2.style.transform=`scale(${pop((t-0.25)/0.35)})`;t2.style.opacity=clamp01((t-0.25)/0.08);
    caption(0,t);renderer.render(scene,cam);
  };
};

// ---------- S1: apartment windows — blanket lumps, Zz ----------
function aptFacadeTex(r,cols,rows){
  const BL=['#8fd3b6','#f4a7c0','#a9b8f0','#f6d27a','#9fd0f0','#c9a8ff'];
  return canvasTex(cols*160,rows*170,(x,w,h)=>{
    x.fillStyle='#cdbba3';x.fillRect(0,0,w,h);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const X=i*160+22,Y=j*170+30;
      x.fillStyle='#e8d9c3';x.fillRect(X-8,Y-8,132,116);
      x.fillStyle='#a9d1ee';x.fillRect(X,Y,116,100);
      x.fillStyle='rgba(255,255,255,0.35)';x.fillRect(X,Y,116,10);
      // blanket lump
      x.fillStyle=BL[(i*7+j*3)%BL.length];x.beginPath();x.ellipse(X+62,Y+78,46,18,0,0,Math.PI*2);x.fill();
      x.fillStyle='#4a3426';x.beginPath();x.arc(X+18,Y+76,11,0,Math.PI*2);x.fill();
      x.fillStyle='rgba(0,0,0,0.12)';x.fillRect(X,Y+92,116,8);
    }
  });
}
S[1]=()=>{
  bgEl.style.background='linear-gradient(#8cc8f5,#d6ecfb)';
  const scene=new THREE.Scene();addLights(scene,{hemi:1.7,dir:1.2});
  const r=rng(111);grass(scene,0xbcd49a);
  const cols=6,rows=9,bw=12,bh=rows*1.7;
  const b=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,4),[lamb(0xbfae96),lamb(0xbfae96),lamb(0x9c8c76),lamb(0x9c8c76),new THREE.MeshLambertMaterial({map:aptFacadeTex(r,cols,rows)}),lamb(0xbfae96)]);
  b.position.set(0,bh/2,-2);scene.add(b);
  const roof=box(scene,bw+0.4,0.3,4.4,0x8a6a50,0,bh+0.15,-2);
  for(const s of[-1,1]){const o=makeBuilding(r,5,12+r()*6,4);o.position.set(s*10,o.position.y,-6);scene.add(o)}
  const road=new THREE.Mesh(new THREE.PlaneGeometry(200,4),lamb(0x55575f));road.rotation.x=-Math.PI/2;road.position.set(0,0.02,3);scene.add(road);
  const zz=[];for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){if((i+j)%2)continue;const z=textSprite('Zz',54,'#ffffff',0.0045);z.userData.x=-bw/2+(i+0.85)*bw/cols;z.userData.y=bh-(j+0.25)*1.7;z.userData.ph=(i*3+j)*0.37;scene.add(z);zz.push(z)}
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('AM 9:00・出勤時間');let sw=false;const c2=cs(1,1);
  return t=>{
    if(t>=c2&&!sw){sw=true;ch.textContent='出勤キャンセル界隈';ch.style.background='#c8f7e0';ch.style.color='#14563a'}
    chipPop(ch,t,t>=c2?c2:0.1);
    zz.forEach(z=>{const u=((t*0.6+z.userData.ph)%1.6)/1.6;z.position.set(z.userData.x+u*0.3,z.userData.y+u*0.7,0.3);z.material.opacity=Math.sin(u*Math.PI)});
    const k=ease(t/ (VOICE[1]||5));
    cam.position.set(0,3+k*6,15-k*2);cam.lookAt(0,6+k*4,-2);
    caption(1,t);renderer.render(scene,cam);
  };
};

// ---------- S2: meeting — "..." then なんでもいいよ ----------
S[2]=()=>{
  bgEl.style.background='#d6cbbd';
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xd6cbbd);addLights(scene,{hemi:1.6,dir:1.0});
  const r=rng(121);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(40,40),lamb(0xcfc0a8));f.rotation.x=-Math.PI/2;scene.add(f);
  box(scene,30,10,0.3,0xd6cbbd,0,5,-4);
  const boardT=canvasTex(1024,560,(x,w,h)=>{x.fillStyle='#f2f0ec';x.fillRect(0,0,w,h);x.fillStyle='#3b4a6b';x.textAlign='center';x.font=`900 64px ${FONT}`;x.fillText('今日の議題',w/2,120);x.fillStyle='#c0392b';x.font=`900 100px ${FONT}`;x.fillText('ランチメニュー決め',w/2,290);x.fillStyle='#777';x.font=`700 54px ${FONT}`;x.fillText('ご意見ある方？',w/2,430)});
  const board=new THREE.Mesh(new THREE.PlaneGeometry(5.6,3.06),basic(0xffffff));board.material.map=boardT;board.material.needsUpdate=true;board.position.set(0,4.3,-3.8);board.scale.setScalar(0.85);scene.add(board);
  const table=box(scene,5.4,0.18,1.6,0x9a6a44,0,1.05,0.4);for(const x of[-2.4,2.4])box(scene,0.15,1.0,1.3,0x7a5233,x,0.5,0.4);
  const P=[],B=[];
  [-1.55,0,1.55].forEach((x,i)=>{const p=makePerson(r,{shirt:[0xa58cd0,0xc7a3c9,0x8cc9a0][i]});p.position.set(x,0,-0.6);sitPose(p);scene.add(p);P.push(p);
    const cup=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.08,0.2,10),lamb(0xffffff));cup.position.set(x+0.5,1.24,0.6);scene.add(cup);
    const bb=makeBubble('…',{...BUBW,fs:70,size:0.0062});bb.position.set(x,2.45,-0.6);scene.add(bb);B.push(bb)});
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  const c2=cs(2,2);let sw=false;
  return t=>{
    if(t>=c2&&!sw){sw=true;B.forEach((b,i)=>{setBubble(b,'なんでもいいよ',{...BUBM,fs:60,size:0.0036});b.position.y=[2.35,2.95,2.35][i]})}
    B.forEach((b,i)=>scaleBubble(b,t<c2?pop((t-0.3-i*0.25)/0.25):pop((t-c2-i*0.12)/0.25)));
    P.forEach((p,i)=>{p.userData.head.rotation.y=Math.sin(t*1.5+i*2)*0.25;p.userData.head.rotation.x=0.08});
    cam.position.set(0,3.0,10.0-t*0.12);cam.lookAt(0,1.5,-1.5);
    caption(2,t);renderer.render(scene,cam);
  };
};

// ---------- S3: sunset — everyone stops for photos ----------
S[3]=()=>{
  bgEl.style.background='linear-gradient(#5a4a8a 0%,#a8648f 40%,#f39a6b 72%,#ffd29a 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb06a80,18,55);addLights(scene,{sky:0xffc6a0,ground:0x503050,hemi:1.2,dir:0.9,sun:0xffb070,dpos:[0,4,-10]});
  const r=rng(131);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(100,100),lamb(0x6d4a5a));g.rotation.x=-Math.PI/2;scene.add(g);
  for(let i=0;i<9;i++){const b=makeBuilding(r,3+r()*2,6+r()*10,3,{wall:'#7a5878',win:'#5a3f62',lit:0.2});b.position.set(-16+i*4+(r()-0.5),b.position.y,-24-r()*4);scene.add(b)}
  const sun=new THREE.Mesh(new THREE.CircleGeometry(1.6,32),basic(0xffd08a));sun.position.set(1.5,4.0,-30);scene.add(sun);
  const sg=glowSprite('rgba(255,200,130,1)',14);sg.position.set(1.5,4.0,-29.5);scene.add(sg);
  const P=[];
  for(let i=0;i<22;i++){const p=makePerson(r);p.position.set((r()-0.5)*12,0,-r()*8);p.rotation.y=Math.PI+(r()-0.5)*0.3;scene.add(p);P.push(p);
    const ph=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.18,0.02),lamb(0x1b1b22));ph.position.set(0,-0.66,0.08);p.userData.arms[1].add(ph);p.userData.d=r()*0.8;p.userData.ph=r()*6}
  const clicks=[];['カシャ','カシャ','カシャ','エモ…'].forEach((s,i)=>{const b=makeBubble(s,i===3?{...BUBM,fs:64,size:0.0055}:{bg:'#fff2d6',fg:'#a1501e',fs:64,size:0.0055});b.position.set([-1.3,1.4,0.1,-0.6][i],[3.1,3.5,4.2,3.6][i],[-2,-4,-6,-1][i]);scene.add(b);clicks.push(b)});
  const flashes=P.slice(0,8).map(p=>{const s=glowSprite('rgba(255,255,255,1)',0.55);s.position.set(0,-0.7,0.1);p.userData.arms[1].add(s);s.visible=false;return s});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  const ch=chip('PM 6:40・夕焼け');
  return t=>{
    chipPop(ch,t,0.1);
    P.forEach(p=>{const u=p.userData;const k=ease((t-0.2-u.d)/0.5);u.arms[1].rotation.x=-2.5*k;u.arms[1].rotation.z=0.25*k;u.hip.position.y=0.8});
    flashes.forEach((f,i)=>{const ph=(t*1.3+i*0.37)%1.4;f.visible=t>0.8&&ph<0.08});
    clicks.forEach((c,i)=>scaleBubble(c,pop((t-0.7-i*0.45)/0.25)));
    cam.position.set(0,2.4,7-t*0.15);cam.lookAt(0,3.0,-20);
    caption(3,t);renderer.render(scene,cam);
  };
};

// ---------- phone DOM helpers ----------
function phoneHTML(title,clock){return `<div class="phone"><div class="screen"><div class="sbar"><span class="clk">${clock}</span><span>▮▮▮ 100%</span></div><div class="head">‹ ${title}</div><div class="msgs"></div></div></div>`}
function msgEl(o){const d=document.createElement('div');
  if(o.div){d.className='div';d.textContent=o.div;return d}
  d.className='row'+(o.me?' me':'');
  if(o.me)d.innerHTML=`<div class="b">${o.text}</div>`;
  else d.innerHTML=`<div class="av" style="background:${o.c||'#9fd0f0'}"></div><div><div class="who">${o.who||''}</div><div class="b">${o.text}${o.react?`<br><span class="react">${o.react}</span>`:''}</div></div>`;
  return d}

// ---------- S4: 1:1 chat — excited plans → silent morning ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#efe6ff,#ffe6ef)';
  const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(50,W/H,0.1,10);
  ui.insertAdjacentHTML('beforeend',phoneHTML('みさき','21:00'));
  const box_=ui.querySelector('.msgs'),clk=ui.querySelector('.clk');
  const c2=cs(4,1);
  const A=[{div:'11月1日(金)'},{who:'みさき',text:'土曜会お！！めっちゃ楽しみ',c:'#f4a7c0'},{me:1,text:'わかる〜 おいしい店探しとく'},{who:'みさき',text:'最高すぎ',c:'#f4a7c0'}];
  const Bm=[{div:'11月2日(土)・当日'},{me:1,text:'今日の約束、大丈夫そ？'},{who:'みさき',text:'<span class="dots"><span></span><span></span><span></span></span>',c:'#f4a7c0'}];
  const els=[];
  return t=>{
    const want=t<c2?Math.min(A.length,Math.floor((t-0.2)/0.5)+1):A.length+Math.min(Bm.length,Math.floor((t-c2)/0.45)+1);
    while(els.length<Math.max(0,want)){const i=els.length;const e=msgEl(i<A.length?A[i]:Bm[i-A.length]);box_.appendChild(e);els.push({e,t0:t})}
    els.forEach(o=>{const k=pop((t-o.t0)/0.25);o.e.style.transform=`scale(${0.6+0.4*k})`;o.e.style.opacity=clamp01((t-o.t0)/0.1)});
    if(t>=c2){const m=Math.floor(clamp01((t-c2)/2.5)*22);clk.textContent=`9:${String(m).padStart(2,'0')}`}
    const dots=ui.querySelectorAll('.dots span');dots.forEach((d,i)=>d.style.transform=`translateY(${-Math.max(0,Math.sin(t*8-i))*8}px)`);
    caption(4,t);renderer.clear();
  };
};

// ---------- S5: group chat — 次にする？ → everyone agrees in 1 sec ----------
S[5]=()=>{
  bgEl.style.background='linear-gradient(#fff0e2,#efe6ff)';
  ui.insertAdjacentHTML('beforeend',phoneHTML('週末の集まり 8','9:00'));
  const box_=ui.querySelector('.msgs');
  const c2=cs(5,1);
  const A=[{who:'ゆい',text:'じゃあ土曜2時に決定！',c:'#f6d27a'},{who:'ゆな',text:'でも…次にする？',c:'#a9b8f0',react:'♥ 100'}];
  const Bm=[{who:'りく',text:'いいね！！',c:'#8fd3b6'},{who:'そうた',text:'うんうん次にしよ〜',c:'#f4a7c0'},{who:'はると',text:'ちょうど言おうと思ってた',c:'#9fd0f0'},{who:'あおい',text:'賛成！！',c:'#c9a8ff'}];
  const els=[];
  const ch=chip('賛成まで 1秒',215);ch.style.opacity=0;
  return t=>{
    const want=t<c2?Math.min(A.length,Math.floor((t-0.2)/0.9)+1):A.length+Math.min(Bm.length,Math.floor((t-c2+0.3)/0.18)+1);
    while(els.length<Math.max(0,want)){const i=els.length;const e=msgEl(i<A.length?A[i]:Bm[i-A.length]);box_.appendChild(e);els.push({e,t0:t})}
    els.forEach(o=>{const k=pop((t-o.t0)/0.22);o.e.style.transform=`scale(${0.6+0.4*k})`;o.e.style.opacity=clamp01((t-o.t0)/0.08)});
    if(t>=c2+0.6)chipPop(ch,t,c2+0.6);
    caption(5,t);renderer.clear();
  };
};

// ---------- S6: bump → both apologize → both go home ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#cfe3f5,#e9f2f8)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xdde9f3,18,50);addLights(scene);
  const r=rng(161);
  const sw=new THREE.Mesh(new THREE.PlaneGeometry(60,8),lamb(0xd8d2c4));sw.rotation.x=-Math.PI/2;sw.position.z=0;scene.add(sw);
  const rd=new THREE.Mesh(new THREE.PlaneGeometry(60,10),lamb(0x55575f));rd.rotation.x=-Math.PI/2;rd.position.set(0,-0.01,8);scene.add(rd);
  for(let i=0;i<6;i++){const b=makeBuilding(r,4.2,9+r()*6,4);b.position.set(-11+i*4.4,b.position.y,-6);scene.add(b)}
  const A=makePerson(r,{shirt:0xe0786a}),B=makePerson(r,{shirt:0x5b8ac9});scene.add(A,B);
  const sA=makeBubble('すみません…',{...BUBW,fs:60,size:0.0042}),sB=makeBubble('いえ、こちらこそ…',{...BUBW,fs:60,size:0.0042});
  const hA=makeBubble('帰ろ…',{...BUBM,fs:60,size:0.0052}),hB=makeBubble('帰ろ…',{...BUBM,fs:60,size:0.0052});
  sA.position.set(-0.55,2.3,0);sB.position.set(0.45,2.8,0);scene.add(sA,sB,hA,hB);
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,100);
  const tb=1.3,c2=cs(6,1),tturn=c2+1.2;
  return t=>{
    // approach
    const ax=t<tb?-4+t*(3.6/tb):-0.4, bx=t<tb?4-t*(3.6/tb):0.4;
    let bounce=t>tb?Math.max(0,0.35-(t-tb)*1.2):0;
    A.position.set(ax-bounce,0,0);B.position.set(bx+bounce,0,0);
    if(t<tb){A.rotation.y=Math.PI/2;B.rotation.y=-Math.PI/2;walkPose(A,t*7);walkPose(B,t*7+1)}
    else if(t<tturn){standPose(A);standPose(B);A.rotation.y=Math.PI/2;B.rotation.y=-Math.PI/2;const bow=Math.min(1,(t-c2)/0.3)*(t>c2?1:0)*Math.max(0,1-Math.max(0,t-c2-0.8)/0.3);A.userData.hip.rotation.x=0;A.userData.head.rotation.x=0.5*bow;B.userData.head.rotation.x=0.5*bow;A.rotation.x=0}
    else{const u=t-tturn;A.userData.head.rotation.x=0;B.userData.head.rotation.x=0;A.rotation.y=-Math.PI/2;B.rotation.y=Math.PI/2;A.position.x=-0.4-bounce-u*0.6;B.position.x=0.4+bounce+u*0.6;walkPose(A,u*5,0.3);walkPose(B,u*5+1,0.3)}
    scaleBubble(sA,t<tturn?pop((t-c2)/0.25):0);scaleBubble(sB,t<tturn?pop((t-c2-0.45)/0.25):0);
    hA.position.set(Math.max(-1.1,A.position.x),2.35,0);hB.position.set(Math.min(1.1,B.position.x),2.35,0);
    scaleBubble(hA,pop((t-tturn-0.2)/0.25));scaleBubble(hB,pop((t-tturn-0.4)/0.25));
    cam.position.set(0,1.9,7.5);cam.lookAt(0,1.4,0);
    caption(6,t);renderer.render(scene,cam);
  };
};

// ---------- S7: dusk village, lights on, hearts ----------
S[7]=()=>{
  const scene=new THREE.Scene();addLights(scene,{sky:0xb0a8ff,ground:0x302848,hemi:1.0,dir:0.5,sun:0xffc890});
  const r=rng(171);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(100,100),lamb(0x4a4870));g.rotation.x=-Math.PI/2;scene.add(g);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(3,100),lamb(0x3a3a55));road.rotation.x=-Math.PI/2;road.position.y=0.01;scene.add(road);
  const wins=[];
  for(let i=0;i<18;i++){const s=i%2?1:-1;const h=makeHouse(r,{w:2.2+r()*0.8});h.position.set(s*(3.2+r()*1.5),0,-2-Math.floor(i/2)*3.2);h.rotation.y=-s*Math.PI/2;scene.add(h);
    h.children.forEach(c=>{if(c.geometry&&c.geometry.type==='PlaneGeometry'){c.material=basic(0x2e3250);c.userData.on=0.8+r()*2.6;wins.push(c)}})}
  const lamps=[];for(let z=0;z>-30;z-=5)for(const s of[-1,1]){box(scene,0.08,2.2,0.08,0x30304a,s*1.9,1.1,z);const gl=glowSprite('rgba(255,210,140,1)',1.4);gl.position.set(s*1.9,2.3,z);scene.add(gl);lamps.push(gl)}
  const hearts=[];for(let i=0;i<10;i++){const h=textSprite('♥',90,'#ff8fb3',0.004);h.userData.x=(r()-0.5)*8;h.userData.z=-2-r()*18;h.userData.ph=r()*3;scene.add(h);hearts.push(h)}
  const cam=new THREE.PerspectiveCamera(52,W/H,0.1,200);
  return t=>{
    const k=clamp01(t/3);
    bgEl.style.background=`linear-gradient(rgb(${40+20*(1-k)|0},${40+30*(1-k)|0},${90+20*(1-k)|0}),rgb(${120+60*(1-k)|0},${90+40*(1-k)|0},${130}) 70%)`;
    wins.forEach(w=>w.material.color.set(t>w.userData.on?0xffe39a:0x2e3250));
    lamps.forEach(l=>l.visible=t>0.5);
    hearts.forEach(h=>{const u=((t*0.4+h.userData.ph)%2)/2;h.visible=t>cs(7,1);h.position.set(h.userData.x,2+u*4,h.userData.z);h.material.opacity=Math.sin(u*Math.PI)});
    cam.position.set(0,5.5-t*0.3,8-t*0.6);cam.lookAt(0,1.5,-14);
    caption(7,t);renderer.render(scene,cam);
  };
};

// ---------- S8: question ending ----------
S[8]=()=>{
  bgEl.style.background='linear-gradient(#121735,#28306a 60%,#3e3f7a)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x2a3068,14,40);addLights(scene,{sky:0x9aa8ff,ground:0x202040,hemi:1.1,dir:0.6,sun:0xd0d8ff});
  const r=rng(808);
  stars(scene,200,r,{y0:6,h:22,z:-22,w:50});
  const moon=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),basic(0xfff0c0));moon.position.set(-3.4,9.5,-20);scene.add(moon);
  const mg=glowSprite('rgba(255,240,190,1)',6);mg.position.copy(moon.position);scene.add(mg);
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(80,80),lamb(0x3a3f5e));gr.rotation.x=-Math.PI/2;scene.add(gr);
  for(let i=0;i<5;i++){const b=makeBuilding(r,3.2,4+r()*3,3,{wall:'#4a4f86',win:'#2c3160',lit:0.55});b.position.set(-7+i*3.5,b.position.y,-7-(i%2)*1.5);scene.add(b)}
  const P=[[-1.4,0x8cc9a0],[0,0xc7a3c9],[1.4,0x9fd0f0]].map(([x,c],i)=>{const p=makePerson(r,{shirt:c});p.position.set(x,0,i===1?0.3:0);p.rotation.y=-x*0.12;scene.add(p);return p});
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  ui.innerHTML=`<div class="end1 out" style="font-size:100px;top:400px;letter-spacing:0">あなたのまわりの<br><span style="color:${MINT}">ISFP</span>は<br>どんな人？</div><div class="end2 out" style="top:830px;font-size:50px;left:60px;right:60px;line-height:1.35">ISFPの友達をタグしてね！</div>`;
  const e1=ui.querySelector('.end1'),e2=ui.querySelector('.end2');
  return t=>{
    P.forEach((p,i)=>{const u=p.userData;const w=Math.sin(t*3+i*1.3);u.arms[1].rotation.z=2.4+w*0.25;u.hip.position.y=0.8+Math.abs(Math.sin(t*2.5+i))*0.04});
    e1.style.transform=`scale(${pop((t-0.1)/0.35)})`;e1.style.opacity=clamp01((t-0.1)/0.1);
    const t2=Math.min(vt(8,1.6),(VOICE[8]||3)*0.7);e2.style.transform=`scale(${pop((t-t2)/0.3)})`;e2.style.opacity=clamp01((t-t2)/0.1);
    cam.position.set(0,1.8,9.0-t*0.15);cam.lookAt(0,3.1,0);
    renderer.render(scene,cam);
  };
};

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
