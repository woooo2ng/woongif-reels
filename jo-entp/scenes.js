// ===== 온 세상이 ENTP인데, 조선시대라면? (심심한 왕의 북편) =====
function titleAnim(T,t,tEnd){T.forEach((el,k)=>{el.style.opacity=t<tEnd?1:clamp01(1-(t-tEnd)/0.15);el.style.transform=(k===0?'translateX(-50%) ':'')+`scale(${t<0.22?1.16-0.16*ease(t/0.22):1})`})}
function shout(K,t,si,n){standPose(K);setFace(K,false);brow(K,1);eyeSet(K,1.05);const s=Math.sin(t*46)*0.03;K.userData.arms[1].rotation.set(-1.62+s,0,-0.12);K.userData.arms[0].rotation.set(0.25,0,-0.7);K.userData.head.rotation.set(0.06,0,0);mouth(K,si,n,t)}
function lazy(p,t,ph=0,o=0.62){setFace(p,false);brow(p,0);eyeSet(p,o*blink(t,ph))}
function reset(p){const u=p.userData;u.hip.rotation.set(0,0,0);u.hip.position.set(0,0.8,0);u.head.rotation.set(0,0,0);u.skirt.scale.y=1;u.skirt.position.y=p.userData.sy;u.arms.forEach(a=>a.rotation.set(0,0,0));u.legs.forEach(l=>l.rotation.set(0,0,0))}
function mk(scene,r,o){const p=person(r,o);p.userData.sy=p.userData.skirt.position.y;glossy(p);scene.add(p);return p}
function dash(p,q,ph=0){walkPose(p,q*19+ph,0.95);p.userData.hip.rotation.x=0.22;p.position.y=0.06*Math.abs(Math.sin(q*19+ph))}
function dust(scene,n=8,col=0xfff8e8){const a=steam(scene,n);a.forEach(s=>s.material.color.set(col));return a}
function updDust(a,q,x,z,dx=0,dz=0,on=true){a.forEach((s,i)=>{const k=(i/a.length)*0.5,l=(q-k)/0.75;const v=on&&l>0&&l<1;s.visible=v;if(!v)return;s.position.set(x+dx*k+Math.sin(i*2.4)*0.25,0.15+l*0.5,z+dz*k+Math.cos(i*1.7)*0.2);s.material.opacity=0.85*(1-l);const w=0.45+l*1.0;s.scale.set(w,w,1)})}
function peak(scene,x,y,z,s=1,col=0x3d4a66){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.CylinderGeometry(2.6,11,14,9),lamb(col));m.position.y=-7;g.add(m);const gr=new THREE.Mesh(new THREE.CylinderGeometry(2.62,2.9,0.22,9),lamb(0x55688a));gr.position.y=-0.05;g.add(gr);g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);return g}
// ================= 북편 부품 =================
const STAR_PJ=canvasTex(256,256,(x,w,h)=>{x.fillStyle='#8fb8f0';x.fillRect(0,0,w,h);const R=rng(4);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const X=i*64+(j%2)*32+16,Y=j*64+32;x.fillStyle=(i+j)%2?'#ffe98a':'#ffffff';x.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,r=k%2?7:16;x[k?'lineTo':'moveTo'](X+Math.cos(a)*r,Y+Math.sin(a)*r)}x.closePath();x.fill()}});
const GPJ={kind:'pag',col:0x8fb8f0,pants:0x8fb8f0,skin:0xebb995,belt:0xffffff},GAR={kind:'lead',skin:0xebb995,col:0x35508a};
const PJS=[{kind:'pa',col:0xf7f1e2,pants:0xf7f1e2,skin:0xf3cfae,belt:0xd9ccb0},{kind:'pa',col:0xf6dfe4,pants:0xf6dfe4,skin:0xebb995,belt:0xe2b4c0},{kind:'pa',col:0xd9ecd8,pants:0xd9ecd8,skin:0xf3cfae,belt:0xa8cfa6},{kind:'pa',col:0xe3def6,pants:0xe3def6,skin:0xebb995,belt:0xb9aee4}];
const HERO={kind:'pa',col:0xffdf8a,pants:0xffdf8a,skin:0xf3cfae,belt:0xffffff};
const SASIN={kind:'off',col:0x2f8f7a,skin:0xebb995};
function genPJ(p){const m=new THREE.MeshLambertMaterial({map:STAR_PJ});const u=p.userData;u.hip.children[0].material=m;u.arms.forEach(a=>a.children[0].material=m);u.skirt.material=m;return p}
const SKINT=canvasTex(512,512,(x,w,h)=>{x.fillStyle='#8a2f28';x.fillRect(0,0,w,h);x.fillStyle='#fbeecb';x.beginPath();x.arc(256,256,238,0,7);x.fill();const g=x.createRadialGradient(256,256,60,256,256,240);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(190,140,70,.45)');x.fillStyle=g;x.beginPath();x.arc(256,256,238,0,7);x.fill();
  const C=['#d8382f','#2f62b8','#f2b52e'];for(let i=0;i<3;i++){x.save();x.translate(256,256);x.rotate(i*2.0944);x.fillStyle=C[i];x.beginPath();x.arc(0,0,122,-Math.PI/2,-Math.PI/2+2.0944);x.arc(Math.cos(-Math.PI/2+2.0944)*61,Math.sin(-Math.PI/2+2.0944)*61,61,-Math.PI/2+2.0944,-Math.PI/2+2.0944+Math.PI,false);x.arc(0,-61,61,Math.PI/2,-Math.PI/2,true);x.fill();x.restore()}x.strokeStyle='#8a2f28';x.lineWidth=8;x.beginPath();x.arc(256,256,136,0,7);x.stroke()});
const BARR=canvasTex(1024,256,(x,w,h)=>{x.fillStyle='#c8372f';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){const X=i*128+64;for(const [r,c] of[[46,'#f4c44a'],[38,'#2f8a6e'],[26,'#f7efdc'],[15,'#3f67a8']]){x.fillStyle=c;x.beginPath();x.arc(X,128,r,0,7);x.fill()}}x.fillStyle='#2f8a6e';x.fillRect(0,0,w,22);x.fillRect(0,h-22,w,22);x.fillStyle='#f4c44a';x.fillRect(0,22,w,8);x.fillRect(0,h-30,w,8)});
// 북: 면이 +z, 중심 높이 y
function drumM(R=1.15,D=1.25,stand=true){const g=new THREE.Group();const b=new THREE.Group();g.add(b);const cy=R+0.5;b.position.y=cy;
  const pts=[];for(let i=0;i<=12;i++){const v=i/12;pts.push(new THREE.Vector2(R*(0.94+0.16*Math.sin(v*Math.PI)),(v-0.5)*D))}const ba=new THREE.Mesh(new THREE.LatheGeometry(pts,48),new THREE.MeshLambertMaterial({map:BARR,side:THREE.DoubleSide}));ba.rotation.x=Math.PI/2;b.add(ba);
  const sk=new THREE.Mesh(new THREE.CircleGeometry(R*0.95,48),new THREE.MeshLambertMaterial({map:SKINT}));sk.position.z=D/2+0.012;b.add(sk);const bk=sk.clone();bk.rotation.y=Math.PI;bk.position.z=-D/2-0.012;b.add(bk);
  const n=28;for(let i=0;i<n;i++){const a=i/n*6.283;const s=ball(0.04*R,0.04*R,0.03*R,GOLD);s.position.set(Math.cos(a)*R*0.9,Math.sin(a)*R*0.9,D/2+0.02);b.add(s)}
  if(stand){const w=smooth(0x7a3324);for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.16,cy*1.25,0.2),w);p.position.set(s*(R*1.12+0.1),cy*0.625,0);g.add(p);const f=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.16,D*1.1),w);f.position.set(s*(R*1.12+0.1),0.08,0);g.add(f);const k=ball(0.13,0.13,0.13,GOLD);k.position.set(s*(R*1.12+0.1),cy*1.25+0.08,0);g.add(k)}const c=new THREE.Mesh(new THREE.BoxGeometry(R*2.24+0.2,0.13,0.14),w);c.position.y=0.3;g.add(c)}
  g.userData={b,sk,R,D,cy};return g}
function vibe(d,t,H){let k=0;for(const h of H){const q=t-h;if(q>=0&&q<0.45)k+=Math.exp(-q*9)*Math.sin(q*75)}const u=d.userData;u.sk.position.z=u.D/2+0.012+0.05*k*u.R;u.b.scale.setScalar(1+0.035*k)}
function mallet(p,side){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(0.026,0.032,0.62,10),smooth(0xb9793f));s.position.y=0.24;g.add(s);const b=ball(0.095,0.11,0.095,0xd8382f);b.position.y=0.58;g.add(b);const r=new THREE.Mesh(new THREE.TorusGeometry(0.07,0.015,8,20),smooth(0xffffff));r.rotation.x=Math.PI/2;r.position.y=0.49;g.add(r);g.position.set(0,-0.62,0.02);g.rotation.x=2.15;p.userData.arms[side].add(g);(p.userData.ml=p.userData.ml||[])[side]=g;return g}
function mallets(p){mallet(p,0);mallet(p,1);return p}
function mlOn(p,on){p.userData.ml.forEach(m=>m.visible=on)}
// 북 치는 팔: H 시각마다 번갈아(both면 양손)
function beatPose(p,t,H,both=false,pre=0.2){const u=p.userData;[0,1].forEach(s=>{let a=-1.75;H.forEach((h,i)=>{if(!both&&i%2!==s)return;const q=t-h;if(q>=-pre&&q<0){const k=1+q/pre;a=k<0.55?-1.75-1.25*ease(k/0.55):-3.0+1.62*Math.pow((k-0.55)/0.45,2)}else if(q>=0&&q<0.3)a=-1.38-0.37*ease(q/0.3)});u.arms[s].rotation.set(a,0,(s?-1:1)*0.16)})}
function ringFx(scene,x,y,z,s=1){const a=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.RingGeometry(0.93,1,56),new THREE.MeshBasicMaterial({color:0xfff1b8,transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,y,z);scene.add(m);a.push(m)}return {a,s}}
function updRing(R,t,H){R.a.forEach((m,i)=>{let on=false;H.forEach((h,j)=>{if(j%4!==i)return;const q=(t-h)/0.5;if(q>0&&q<1){on=true;const k=(0.9+2.2*Math.pow(q,0.6))*R.s;m.scale.set(k,k,1);m.material.opacity=0.75*(1-q)}});m.visible=on})}
{const st=document.createElement('style');st.textContent=`.dung{position:absolute;color:#ffd23e;font-weight:900;font-size:300px;line-height:1;white-space:nowrap;-webkit-text-stroke:30px #2a1420;paint-order:stroke fill;letter-spacing:-10px}
.who2{position:absolute;left:50%;transform:translateX(-50%);background:#2f8f7a;color:#fff;font-weight:900;font-size:60px;padding:8px 38px;border-radius:999px;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.25)}`;document.head.appendChild(st)}
function dung(txt,x,y,fs,rot=-8){const d=div('dung',txt);d.style.left=x+'px';d.style.top=y+'px';d.style.fontSize=fs+'px';d.rot=rot;vis(d,false);return d}
function updDung(d,t,h,life=0.6){const q=t-h,on=q>=0&&q<life;vis(d,on);if(!on)return;const k=q<0.09?1.7-0.7*q/0.09:1+0.04*Math.sin(q*60)*Math.exp(-q*8);d.style.transform=`translate(-50%,-50%) rotate(${d.rot}deg) scale(${k})`;d.style.opacity=clamp01((life-q)/0.15)}
function shake(t,H,a=0.06){let s=0;for(const h of H){const q=t-h;if(q>=0&&q<0.35)s+=Math.sin(q*95)*a*(1-q/0.35)}return s}
// 밤의 궁궐 마당
function nyard(scene,o={}){nightL(scene,o.k??1.12);const Y=yard(scene,{day:false,sign:'대궐',trees:o.trees});Y.sg.visible=false;const g=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0xa98d72));g.rotation.x=-Math.PI/2;g.position.y=-0.03;scene.add(g);const r=rng(9);stars(scene,140,r,{w:110,y0:9,h:40,z:-60,size:0.3});moonS(scene,-6.5,13.5,-55,2.6);const T=[[-3.1,2.3,-2.6],[3.1,2.3,-2.6]].map(q=>torch(scene,...q,true,1.35));return {Y,T}}
const BUFF={};
// 달려오는/서 있는 잠옷 군사들
function troops(scene,P,mode,ry=0){const G=[new THREE.Group(),new THREE.Group()];G.forEach(g=>scene.add(g));const PL=PJS.map(()=>[]);P.forEach((q,i)=>PL[(i*3+(i>>2))%4].push([q[0],q[1],ry+(q[2]||0)]));
  const mk1=(i,ph)=>{const p=person(rng(60+i),PJS[i]);p.userData.sy=p.userData.skirt.position.y;glossy(p);if(mode==='run'){walkPose(p,ph,0.95);p.userData.hip.rotation.x=0.16;setFace(p,false);brow(p,1);if(i%2){const s=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.9,8),lamb(0x8a5a34));s.position.set(0,-0.6,0.1);s.rotation.x=1.35;const t=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.26,8),lamb(0xcfdae6));t.position.y=1.05;s.add(t);p.userData.arms[1].rotation.set(-1.2,0,0);p.userData.arms[1].add(s)}else if(i===2){const w=pillow(0xff9ab0);w.position.set(0,0.3,0.32);p.userData.hip.add(w);hug(p,1)}}else{setFace(p,false);brow(p,-0.3)}return p};
  PJS.forEach((_,i)=>{if(!PL[i].length)return;if(mode==='run'){inst(G[0],mk1(i,1.4),PL[i]);inst(G[1],mk1(i,-1.4),PL[i])}else inst(G[0],mk1(i,0),PL[i])});return G}
function runG(G,t,z,on=true){const f=Math.floor(t*8)%2;G.forEach((g,i)=>{g.visible=on&&i===f;g.position.z=z;g.position.y=0.09*Math.abs(Math.sin(t*25))})}
function grid(n,m,dx,dz,x0,z0,seed=2,j=0.35){const R=rng(seed),P=[];for(let a=0;a<m;a++)for(let i=0;i<n;i++)P.push([x0+(i-(n-1)/2)*dx+(a%2)*dx*0.4+(R()-0.5)*j,z0+a*dz+(R()-0.5)*j,(R()-0.5)*0.25]);return P}
const PLAT=0.28;
function platform(scene,z=-2.4,w=4.6,d=4.2){const m=new THREE.Mesh(new THREE.BoxGeometry(w,PLAT,d),lamb(0xb9aea6));m.position.set(0,PLAT/2,z+0.7);scene.add(m);const e=new THREE.Mesh(new THREE.BoxGeometry(w+0.2,PLAT*0.5,d+0.2),lamb(0x978d88));e.position.set(0,PLAT*0.25,z+0.7);scene.add(e)}
// 첫 컷: 화면 아래에서 들어오는 두 팔만(누가 치는지는 안 보임)
function armsRig(scene){const A=[-1,1].map(s=>{const g=new THREE.Group();const sl=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.2,1.3,14),smooth(0xc8372f));sl.position.y=0.4;g.add(sl);const cu=new THREE.Mesh(new THREE.TorusGeometry(0.145,0.035,10,24),smooth(0xffffff));cu.rotation.x=Math.PI/2;cu.position.y=1.05;g.add(cu);const h=ball(0.12,0.13,0.12,0xf3cfae);h.position.y=1.17;g.add(h);const st=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.036,0.8,10),smooth(0xb9793f));st.position.y=1.5;g.add(st);const b=ball(0.15,0.17,0.15,0xd8382f);b.position.y=1.98;g.add(b);const w=new THREE.Mesh(new THREE.TorusGeometry(0.1,0.022,8,20),smooth(0xffffff));w.rotation.x=Math.PI/2;w.position.y=1.83;g.add(w);g.position.set(s*0.72,0.25,-0.75);scene.add(g);return g});return A}
function updArms(A,t,H,on){A.forEach((g,s)=>{g.visible=on;let a=-0.05;H.forEach((h,i)=>{if(i%2!==s)return;const q=t-h;if(q>=-0.16&&q<0)a=0.35-0.95*Math.pow((q+0.16)/0.16,2);else if(q>=0&&q<0.3)a=-0.6+0.65*ease(q/0.26)});g.rotation.set(a,0,(s?1:-1)*0.3)})}
// 혼자 북 앞에 서서 들킨 자세
function caught(p,t){const u=p.userData;u.arms[0].rotation.set(-0.95,0,0.42);u.arms[1].rotation.set(-0.95,0,-0.42);u.head.rotation.set(0.05,0,0)}

// ===== 0. 둥둥둥!! → 적은 어디 있사옵니까 → …심심해서 =====
S[0]=()=>{
  const si=0,E=EV(si),r=rng(8101);const scene=new THREE.Scene();const N=nyard(scene);platform(scene);const D=drumM();D.position.set(0,PLAT,-2.6);scene.add(D);const cy=PLAT+D.userData.cy;
  const K=mallets(mk(scene,r,KNG)),J=genPJ(mk(scene,r,GPJ));const sw=holdSword(J);const R=ringFx(scene,0,cy,-1.9);
  const A=troops(scene,grid(9,22,1.15,1.35,0,6.2,3).map(q=>[q[0],q[1],q[2]]),'run',Math.PI);const B=troops(scene,grid(9,26,1.05,1.05,0,5.6,5),'stand',Math.PI);const AR=armsRig(scene);const FT=[];for(const x of[-4.4,4.4])for(const z of[7,12])FT.push(torch(scene,x,2.3,z,false,1.2));
  gateBack(scene,36);const D1=dust(scene,10,0xd8c4a8);
  const C=cam(50),T=titleUI(),fl=div('flash'),tEnd=endOf(si,'n1',0.05);const c1=chip('출동한 군사 3,000명',820);c1.style.fontSize='62px';
  return t=>{setSky(...NIGHT);[...N.T,...FT].forEach(q=>flick(q,t));titleAnim(T,t,tEnd);reset(K);reset(J);const u=K.userData,v=J.userData;vibe(D,t,E.H);updRing(R,t,E.H);
    K.position.set(0,PLAT,-1.0);
    updArms(AR,t,E.H,t<E.run);if(t<E.run){K.visible=false}
    else{K.rotation.y=0;caught(K,t);setFace(K,false);brow(K,-0.8);eyeSet(K,1.1*blink(t,0.3));K.visible=t>=E.wide;
      if(t>=E.king&&t<E.k2){sweat(K,t,1);eyeSet(K,1.15*blink(t,0.3),t<at(si,'k1')?0.02*Math.sin(t*7):0)}
      if(t>=E.k2){eyeSet(K,0.95*blink(t,0.15),t<endOf(si,'k2')?-0.03:0,-0.01);u.head.rotation.set(0.12,-0.28,0.06);u.arms[0].rotation.set(-0.62,0,0.5);u.arms[1].rotation.set(-0.62,0,-0.5)}
      mouth(K,si,['k1','k2'],t)}
    // 달려온 장군
    const run=t<E.stop+0.25;runG(A,t,-(Math.min(t,E.ask)-E.run)*2.2,t<E.wide&&t>=E.run);B[0].visible=t>=E.wide;
    if(t<E.wide){const k=clamp01((t-E.run)/(E.stop+0.3-E.run));J.rotation.y=Math.PI;J.position.set(0,0,5.6-2.0*k);if(run)dash(J,t-E.run);else{shout(J,t,si,[]);J.userData.arms[1].rotation.set(-1.5,0,-0.1)}setFace(J,false);brow(J,1);eyeSet(J,1.1);if(!run)v.head.rotation.y=t>=E.ask?0.55*Math.sin((t-E.ask)*6.5):0;mouth(J,si,['j1'],t)}
    else{J.position.set(0,0,2.2);J.rotation.y=Math.PI;v.arms[1].rotation.set(-0.3,0,0.1);setFace(J,false);brow(J,t>=E.j2?-0.7:0.6);eyeSet(J,1.05*blink(t,0.6));if(t>=E.j2&&t<E.k2){v.head.rotation.set(0.02,0,0.16)}mouth(J,si,['j2'],t)}
    updDust(D1,t-E.stop,0,3.6,0,-0.4,t<E.wide);
    const s=shake(t,E.H,0.05);
    if(t<E.run){const k=t/E.run;setCam(C,lerp3([0.25+s,1.6+s,2.0],[0.2+s,1.65,1.6],k),[0,2.25,-2.0],54)}
    else if(t<E.wide){const k=ease((t-E.run)/0.55),z=ease((t-E.ask)/1.2);setCam(C,lerp3([0,1.75,-0.2],[0,1.75,0.35+0.25*z],k),lerp3([0,1.7,8],[0,1.95,4.2],k),52)}
    else if(t<E.king){const k=ease((t-E.wide)/3.8);setCam(C,lerp3([0,5.6,16.5],[0,3.6,8.6],k),lerp3([0,2.6,-1],[0,2.85,-2],k),50)}
    else if(t<E.j2){const k=ease((t-E.king)/1.7);setCam(C,lerp3([0,1.75,2.3],[0,1.8,1.55],k),[0,1.86,-1.4],50)}
    else if(t<E.k2){const k=ease((t-E.j2)/2.6);setCam(C,lerp3([0.35,1.55,0.05],[0.28,1.6,0.42],k),[0,1.72,2.2],50)}
    else{const k=ease((t-E.k2)/1.7);setCam(C,lerp3([0.15,1.85,1.15],[0.1,1.88,0.85],k),[0,1.82,-1.0],48)}
    J.visible=t>=E.run&&!(t>=E.king&&t<E.j2)&&t<E.k2;if(t>=E.king)B[0].visible=t>=E.j2&&t<E.k2;
    const co=t>=E.chip&&t<E.king;vis(c1,co);if(co)chipPop(c1,t,E.chip);
    flashCut(fl,t,t>=E.wide?E.wide:E.run,0.3);caption(si,t);renderer.render(scene,C)};
};

// ===== 1. 전하. …미안하다. → 저도, 한 번만 → 둥!! =====
S[1]=()=>{
  const si=1,E=EV(si),r=rng(8202);const scene=new THREE.Scene();const N=nyard(scene);platform(scene);const D=drumM();D.position.set(0,PLAT,-2.6);scene.add(D);const cy=PLAT+D.userData.cy;
  const K=mallets(mk(scene,r,KNG)),J=mallets(genPJ(mk(scene,r,GPJ)));const R=ringFx(scene,0,cy,-1.88);const sp=sparkles(scene,10,r);const B0=troops(scene,grid(9,14,1.05,1.05,0,4.4,5),'stand',Math.PI);const D1=dust(scene,8);
  const C=cam(50),fl=div('flash'),dg=dung('둥!!',560,420,400);
  return t=>{setSky(...NIGHT);N.T.forEach(q=>flick(q,t));reset(K);reset(J);const u=K.userData,v=J.userData;vibe(D,t,E.H);updRing(R,t,E.H);const H=E.H[0];
    const gv=t>=E.give;B0[0].visible=t<E.up||t>=E.wind;
    // 장군
    if(!gv){J.position.set(0.55,PLAT,0.15);J.rotation.y=Math.PI+0.0;J.rotation.y=-2.55;const tr=t<E.up?0.018*Math.sin(t*58):0;J.position.x+=tr;v.arms.forEach((a,i)=>a.rotation.set(0.05,0,(i?1:-1)*0.12));setFace(J,false);
      if(t<E.up){v.head.rotation.set(0.62,0,0);brow(J,1);eyeSet(J,0.55);v.arms.forEach(a=>a.rotation.x=0.05+tr*2);mouth(J,si,['j3'],t)}
      else{const k=pop((t-E.up)/0.25);v.head.rotation.set(0.62*(1-k)-0.06*k,0,0);brow(J,-0.9);eyeSet(J,1.3*blink(t,0.62));setFace(J,true);v.arms[0].rotation.set(-1.0*k,0,0.45);v.arms[1].rotation.set(-1.0*k,0,-0.45);v.hip.position.y=0.8+0.03*Math.abs(Math.sin((t-E.up)*7));mouth(J,si,['j4'],t)}
      mlOn(J,false);mlOn(K,true)}
    else{mlOn(J,true);mlOn(K,false);J.position.set(0,PLAT,-1.05);J.rotation.y=Math.PI;beatPose(J,t,E.H,true,0.4);v.hip.rotation.x=t<H?-0.14*ease((t-E.wind)/0.2):0.1*Math.exp(-(t-H)*4);setFace(J,true);
      if(t>=E.joy){J.rotation.y=0;J.position.z=-0.85;v.hip.rotation.x=0;brow(J,-0.9);eyeSet(J,1.55*blink(t,0.2));v.arms[0].rotation.set(-2.65,0,-0.4);v.arms[1].rotation.set(-2.65,0,0.4);v.hip.position.y=0.8+0.05*Math.abs(Math.sin((t-E.joy)*8));const m=v.mo;if(m){m.visible=true;m.scale.set(1.35,0.95,0.4);v.smile.visible=v.flat.visible=false}}else if(v.mo)v.mo.visible=false}
    // 왕
    K.position.set(gv?-1.35:-0.5,PLAT,gv?-0.7:-0.75);K.rotation.y=gv?2.4:0.35;setFace(K,false);
    if(!gv){caught(K,t);brow(K,-0.9);eyeSet(K,1.15*blink(t,0.3),0.012);sweat(K,t,t<E.up?1:0);if(t>=E.k3){const k=ease((t-E.k3)/0.25)*(1-ease((t-E.up)/0.2));K.position.z-=0.12*k;u.head.rotation.set(0.26*k,0,0.05);u.arms[0].rotation.set(-0.6,0,0.45);u.arms[1].rotation.set(-0.6,0,-0.45)}mouth(K,si,['k3'],t);K.visible=t<E.up}
    else{K.visible=true;setFace(K,true);if(t>=H){u.arms.forEach((a,i)=>a.rotation.set(-2.7,0,(i?1:-1)*-0.3));u.hip.position.y=0.8+0.08*Math.abs(Math.sin((t-H)*9))}if(t>=E.joy){K.rotation.y=0.15;K.position.set(-1.0,PLAT,-1.2);eyeSet(K,1.2)}}
    updDust(D1,t-H,0,-1.4,0,0.5);const hp=headPos(J,0.35);updSpk(sp,t,[{x:hp.x-0.35,y:hp.y-0.25,z:hp.z},{x:hp.x+0.35,y:hp.y-0.2,z:hp.z}],(t>=E.up&&!gv)||t>=E.joy?1:0);
    const s=shake(t,E.H,0.11);
    if(t<E.k3){const k=ease(t/1.7);setCam(C,lerp3([0.02,1.2,-1.35],[0.08,1.22,-1.02],k),[0.55,1.72,0.15],50)}
    else if(t<E.up){const k=ease((t-E.k3)/1.4);setCam(C,lerp3([-0.15,1.85,1.35],[-0.2,1.85,1.05],k),[-0.5,1.84,-0.9],50)}
    else if(!gv){const k=ease((t-E.up)/0.25),z=ease((t-E.up)/2.8);setCam(C,lerp3([-0.4,1.6,-1.45],[-0.33,1.72,-1.22+0.15*z],k),[0.55,1.8,0.15],50)}
    else if(t<E.joy){const k=ease((t-E.give)/0.55);setCam(C,lerp3([1.5+s,1.75,2.4],[1.15+s,1.6+s,2.05],k),[-0.1,2.15,-1.8],56)}
    else{const k=ease((t-E.joy)/1.2);setCam(C,lerp3([-0.2,1.85,2.3],[-0.3,1.9,1.9],k),[-0.35,2.0,-1.0],52)}
    updDung(dg,t,H,0.42);flashCut(fl,t,t>=E.joy?1e9:gv&&t>=H?H:gv?E.give:E.up,0.5);caption(si,t);renderer.render(scene,C)};
};


// ===== 2. 또 출동 → …없는데 → …다음, 저요 =====
S[2]=()=>{
  const si=2,E=EV(si),r=rng(8303);const scene=new THREE.Scene();const N=nyard(scene);platform(scene);const D=drumM();D.position.set(0,PLAT,-2.6);scene.add(D);const cy=PLAT+D.userData.cy;const R=ringFx(scene,0,cy,-1.88);
  const J=mallets(genPJ(mk(scene,r,GPJ))),G=mallets(mk(scene,r,HERO)),K=mk(scene,r,KNG);const A=troops(scene,grid(9,20,1.15,1.35,0,6.4,3),'run',Math.PI),B=troops(scene,grid(9,14,1.05,1.05,0,4.4,5),'stand',Math.PI);gateBack(scene,36);const D1=dust(scene,10,0xd8c4a8);
  // 줄: 북 앞에서 구불구불
  const Q=[];for(let row=0;row<9;row++)for(let i=0;i<7;i++){const x=(row%2?1:-1)*(i-3)*1.12;Q.push([x,1.5+row*1.35,row%2?-Math.PI/2:Math.PI/2])}const L=troops(scene,Q,'stand',0);
  // 막사(따로 떨어진 세트)
  const Z=new THREE.Group();scene.add(Z);Z.position.set(200,0,0);{const f=floorP(Z,14,30,'#8a6248','#7c563e',3,6);f.position.y=-0.01;const w=new THREE.Mesh(new THREE.PlaneGeometry(16,7),lamb(0xb59a80));w.position.set(0,3.5,-3.4);Z.add(w);for(let i=0;i<5;i++){const d=doorP(1.25,2.6);d.position.set(-2.6+i*1.3,0,-3.35);d.userData.m.emissive.set(0x9fb4ff);d.userData.m.emissiveIntensity=0.35;Z.add(d)}}
  const SL=[-1.6,0,1.6].map((x,i)=>{const s=sleeper(rng(30+i),{kind:'pa',p:person(rng(30+i),i===1?HERO:PJS[i?2:1]),q:QC[i]});glossy(s.userData.p);s.position.set(x,0,-0.9);Z.add(s);return s});const zs=zzz(Z,4);
  const C=cam(50),fl=div('flash'),c1=chip('오늘 출동 2번째',230),c2=chip('오늘 출동 47번째',230),dgs=[[240,560,-14],[850,470,10],[300,820,9],[830,760,-9],[540,420,-4],[540,640,5]].map(([x,y,a])=>dung('둥!',x,y,210,a));[c1,c2].forEach(c=>c.style.fontSize='72px');
  return t=>{setSky(...NIGHT);N.T.forEach(q=>flick(q,t));[J,G,K].forEach(reset);const v=J.userData,g=G.userData;const bed=t<E.run;Z.visible=bed;vibe(D,t,E.H);updRing(R,t,E.H);
    if(bed){SL.forEach((s,i)=>{const p=s.userData.p;setFace(p,false);const up=t>=E.eye+i*0.05;eyeSet(p,up?1.45:0.1);brow(p,up?0.8:0);breathe(s,t,i);s.position.y=t>=E.jump?0.45*ease((t-E.jump)/0.12):0});updZ(zs,t+0.5,0.25,0.6,-1.9,t<E.F[0],0.8)}
    const run=!bed&&t<E.gen;runG(A,t,-(Math.min(t,E.run+0.7)-E.run)*2.2,run);B[0].visible=!bed&&!run&&t>=E.sol&&t<E.line;L[0].visible=t>=E.line;
    // 군사 주인공
    const ln=t>=E.line;if(run){const k=clamp01((t-E.run)/0.55);G.rotation.y=Math.PI;G.position.set(0,0,5.6-2.0*k);if(k<1)dash(G,t-E.run);else{shout(G,t,si,[]);g.arms[1].rotation.set(-0.6,0,0);g.arms[0].rotation.set(-0.6,0,0);g.head.rotation.y=0.5*Math.sin((t-E.run)*5)}setFace(G,false);brow(G,1);eyeSet(G,1.15);mlOn(G,false);mouth(G,si,['s1'],t);updDust(D1,t-E.run-0.45,0,3.6,0,-0.4)}
    else if(!ln){updDust(D1,-1,0,0);mlOn(G,false);G.position.set(0,0,2.1);G.rotation.y=Math.PI;setFace(G,false);const lk=t>=E.look;brow(G,lk?-0.7:0.5);eyeSet(G,(lk?1.35:1)*blink(t,0.45),lk&&t<at(si,'s2')?-0.03:0,lk?0.012:0);const hs=ease((t-at(si,'s2',0.55))/0.2);g.arms[1].rotation.set(-2.75*hs,0,0.1*hs);if(t>=at(si,'s2',0.5))setFace(G,true);mouth(G,si,['s2'],t)}
    else{mlOn(G,true);G.position.set(0,PLAT,-1.05);G.rotation.y=Math.PI;beatPose(G,t,E.H,false,0.22)}G.visible=!bed&&!(t>=E.gen&&t<E.sol);
    // 장군
    J.visible=!bed&&!run&&!(t>=E.sol&&!ln);mlOn(J,!ln);if(!ln){J.position.set(0,PLAT,-1.0);caught(J,t);setFace(J,false);brow(J,-0.8);eyeSet(J,1.15*blink(t,0.3),t<at(si,'j5')?0.02*Math.sin(t*7):0);sweat(J,t,1);mouth(J,si,['j5'],t)}else{sweat(J,t,0);J.position.set(1.75,PLAT,-1.35);J.rotation.y=-0.75;setFace(J,true);v.arms.forEach((a,i)=>a.rotation.set(-1.5-0.5*Math.abs(Math.sin((t-E.H[0])*12.5)),0,(i?-1:1)*0.45));v.hip.position.y=0.8+0.05*Math.abs(Math.sin((t-E.H[0])*12.5))}
    K.visible=ln;if(ln){K.position.set(-1.75,PLAT,-1.35);K.rotation.y=0.75;setFace(K,true);K.userData.arms.forEach((a,i)=>a.rotation.set(-1.5-0.5*Math.abs(Math.sin((t-E.H[0])*12.5+0.4)),0,(i?-1:1)*0.45));K.userData.hip.position.y=0.8+0.05*Math.abs(Math.sin((t-E.H[0])*12.5+0.4))}
    const s=shake(t,E.H,0.04);
    if(bed){const k=ease((t-E.eye)/0.25);setCam(C,lerp3([200,5.6,2.0],[200,2.9,-0.35],k),lerp3([200,0.2,-0.75],[200,0.55,-1.5],k),lerp3([54],[52],k)[0])}
    else if(run){const k=ease((t-E.run)/0.5);setCam(C,lerp3([0,1.75,0.35],[0,1.7,1.45],k),lerp3([0,1.7,8],[0,1.86,4.2],k),56)}
    else if(t<E.sol){const k=ease((t-E.gen)/1.7);setCam(C,lerp3([0,1.75,2.3],[0,1.8,1.55],k),[0,1.86,-1.4],50)}
    else if(!ln){const k=ease((t-E.sol)/2);setCam(C,lerp3([0.2,1.5,-0.1],[0.12,1.55,0.35],k),[0,1.74,2.1],50)}
    else{const k=ease((t-E.line)/1.7);setCam(C,lerp3([0+s,2.6,5.2],[s,7.2,15.5],k),lerp3([0,1.9,-2],[0,2.1,0.6],k),52)}
    const o1=t>=E.chip&&t<E.sol,o2=t>=E.line+0.2;vis(c1,o1);vis(c2,o2);if(o1)chipPop(c1,t,E.chip);if(o2)chipPop(c2,t,E.line+0.2);dgs.forEach((d,i)=>updDung(d,t,E.H[i],0.45));
    flashCut(fl,t,ln?E.line:t>=E.sol?1e9:E.run,0.3);caption(si,t);renderer.render(scene,C)};
};

// ===== 3. 한숨도 못 잤소!! → …어디서 샀소? =====
S[3]=()=>{
  const si=3,E=EV(si),r=rng(8404);const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xfff4e6,0xa87868,1.6));const d0=new THREE.DirectionalLight(0xfff0d8,1.35);d0.position.set(3,7,8);scene.add(d0);const d3=new THREE.DirectionalLight(0xfff0dc,1.1);d3.position.set(-3,5,-7);scene.add(d3);hall(scene,{hw:3.6});
  const DZ=11;for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(4.2,9),new THREE.MeshLambertMaterial({color:0x8a3a30,side:THREE.DoubleSide}));w.position.set(s*3.7,4.5,DZ);scene.add(w);const c=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,5,14),smooth(0xb8382c));c.position.set(s*1.6,2.5,DZ-0.1);scene.add(c)}
  const dr=[-1,1].map(s=>{const g=new THREE.Group();const m=doorP(1.6,3.9);m.position.x=-s*0.8;g.add(m);g.position.set(s*1.6,0,DZ-0.15);scene.add(g);return g});
  const tp=new THREE.Mesh(new THREE.PlaneGeometry(4,5),new THREE.MeshLambertMaterial({color:0x8a3a30,side:THREE.DoubleSide}));tp.position.set(0,6.4,DZ);scene.add(tp);const g=new THREE.Mesh(new THREE.PlaneGeometry(80,60),lamb(0xe6d2a6));g.rotation.x=-Math.PI/2;g.position.set(0,-0.03,DZ+30);scene.add(g);gateBack(scene,DZ+16);
  const D=drumM(0.95,1.05);D.position.set(2.15,0,-2.6);D.rotation.y=-0.35;scene.add(D);
  const K=mk(scene,r,KNG),J=mk(scene,r,GAR),X=mk(scene,r,SASIN);circles(X);circles(X);beard(X.userData.head);const sp=sparkles(scene,8,r);const D1=dust(scene,10,0xe8d8c0);
  const C=cam(50),fl=div('flash'),w2=div('who2','이웃 나라 사신'),c1=chip('수면 시간 0시간',350);w2.style.top='225px';c1.style.fontSize='62px';
  return t=>{setSky('#8fd0f5','#eaf6fd');[K,J,X].forEach(reset);const u=K.userData,v=J.userData,x=X.userData;const op=ease(t/0.14);dr[0].rotation.y=-1.75*op;dr[1].rotation.y=1.75*op;
    // 사신
    const cl=t>=E.e2,ins=t>=E.look+0.42&&t<E.e2;X.position.set(cl?0.0:0.15,0,t<E.bow?3.4-1.2*ease((t-0.05)/0.7):cl?0.55:2.2);X.rotation.y=Math.PI;x.head.children.forEach(()=>{});setFace(X,false);
    if(t<E.sil){brow(X,1);eyeSet(X,0.55*blink(t,0.4)+0.0);if(t<0.7)walkPose(X,t*17,0.6);const k=ease((t-0.45)/0.15);x.arms[1].rotation.set(-1.55*k+0.05*Math.sin(t*40)*k,0,-0.05);x.arms[0].rotation.set(0.25,0,-0.5);x.head.rotation.set(0,0,0.03*Math.sin(t*34)*(t<endOf(si,'e1')?1:0));mouth(X,si,['e1'],t)}
    else if(!cl){const k=ease((t-E.look)/0.2);brow(X,1-1.6*k);eyeSet(X,0.55+0.75*k,0.04*k);x.head.rotation.set(0,-0.42*k,0);x.arms[1].rotation.set(-1.5*(1-k),0,0)}
    else{brow(X,-0.8);eyeSet(X,1.35*blink(t,0.35),t<at(si,'e2',1.2)&&t>=at(si,'e2',0.3)?0.03:0);x.hip.rotation.x=0.2;x.head.rotation.set(-0.12,t<at(si,'e2',1.2)&&t>=at(si,'e2',0.3)?-0.3:0,0.05);x.arms[1].rotation.set(-2.05,0,0.75);setFace(X,t>=E.react);mouth(X,si,['e2'],t)}
    // 왕·장군 나란히 고개 숙임
    K.position.set(-0.52,0,-1.7);J.position.set(0.52,0,-1.7);const b=ease((t-E.bow)/0.2)*(1-ease((t-E.react)/0.18)),up=t>=E.react;
    [[K,u,0.5],[J,v,-0.5]].forEach(([p,w,s])=>{setFace(p,false);brow(p,-0.9);eyeSet(p,up?1.4:t<E.bow?1.25*blink(t,0.7):0.8,0,b>0.5&&!up?-0.012:0);w.head.rotation.set(0.42*b,0,0);w.hip.rotation.x=0.13*b;w.arms[0].rotation.set(-0.72,0,0.42);w.arms[1].rotation.set(-0.72,0,-0.42);if(up){w.head.rotation.y=s*0.9*ease((t-E.react-0.32)/0.2);setFace(p,t>=E.react+0.45)}sweat(p,t,!up&&t>=0.5?1:0)});mouth(K,si,['k4'],t);
    updDust(D1,t,0,9,0,-1);const hp=headPos(X,0.3);updSpk(sp,t,[{x:hp.x-0.5,y:hp.y-0.2,z:hp.z+0.25},{x:hp.x+0.5,y:hp.y-0.15,z:hp.z+0.25}],t>=E.look&&t<E.react&&!ins?1:0);if(ins)updSpk(sp,t*1.4,[{x:1.35,y:2.0,z:-1.9},{x:2.7,y:2.3,z:-1.9},{x:1.6,y:0.9,z:-1.9},{x:2.8,y:1.2,z:-1.9}],1);
    const s=t<0.35?Math.sin(t*95)*0.08*(1-t/0.35):0;
    if(t<E.close){const k=ease(t/1.6);setCam(C,lerp3([-0.35+s,1.5,-1.2],[-0.2+s,1.5,0.0],k),[0.12,1.62,2.6],54)}
    else if(t<E.bow){const k=ease((t-E.close)/1.9);setCam(C,lerp3([0.0,1.45,0.35],[0.05,1.47,0.62],k),[0.15,1.66,2.2],50)}
    else if(t<E.sil){const k=ease((t-E.bow)/1.4);setCam(C,lerp3([0,1.35,1.45],[0,1.35,1.15],k),[0,1.56,-1.7],52)}
    else if(ins){const k=ease((t-E.look-0.42)/0.5);setCam(C,lerp3([1.55,1.6,2.0],[1.7,1.6,1.3],k),[2.12,1.65,-2.6],50)}
    else if(!cl){const k=ease((t-E.sil)/0.8);setCam(C,lerp3([-0.05,1.5,0.25],[-0.02,1.5,0.5],k),[0.15,1.66,2.2],50)}
    else if(t<E.react){const k=ease((t-E.e2)/2.3);setCam(C,lerp3([0.15,1.5,-1.25],[0.12,1.5,-1.0],k),[0.0,1.6,0.75],50)}
    else{setCam(C,[0,1.5,1.05],[0,1.62,-1.7],52)}
    if(t>=E.sil&&t<E.react){K.visible=J.visible=false}else K.visible=J.visible=t>=E.bow;X.visible=!(t>=E.bow&&t<E.sil)&&t<E.react;D.visible=true;
    const co=t>=E.chip&&t<E.bow;vis(w2,co);vis(c1,co&&t>=E.close);if(co)chipPop(w2,t,E.chip);if(co)chipPop(c1,t,E.close);
    flashCut(fl,t,t>=E.react?1e9:t>=E.sil?1e9:0,0.5);caption(si,t);renderer.render(scene,C)};
};

// ===== 4. 적이 쳐들어오고 있사옵니다!! → …저건, 심심한 거다 → 더 큰 북 =====
S[4]=()=>{
  const si=4,E=EV(si),r=rng(8505);const scene=new THREE.Scene();const M=new THREE.Group();scene.add(M);const N=nyard(M,{k:0.0001});nightL(scene,1.12);platform(M);const D=drumM();D.position.set(0,PLAT,-2.6);M.add(D);const cy=PLAT+D.userData.cy;const R=ringFx(M,0,cy,-1.88);
  const K=mallets(mk(M,r,KNG)),J=mk(M,r,GAR);const sw=holdSword(J);
  // 산 너머 북소리 표시(먼 산 + 울림 고리)
  for(const [x,z,s] of[[-22,40,1],[-6,46,1.25],[13,42,1.05],[30,46,1.2]]){const m=new THREE.Mesh(new THREE.ConeGeometry(15*s,20*s,7),lamb(0x39446e));m.position.set(x,3,z);M.add(m)}
  // 이웃 나라 산꼭대기
  const V=new THREE.Group();scene.add(V);V.position.set(300,0,0);peak(V,0,0,0,1.25,0x45506e);const gd=new THREE.Mesh(new THREE.PlaneGeometry(400,400),lamb(0x333c5c));gd.rotation.x=-Math.PI/2;gd.position.y=-11;V.add(gd);for(const [x,z,s,h] of[[-22,-62,1,13],[-4,-72,1.2,12],[14,-66,1.1,14],[32,-70,1.3,15]]){const m=new THREE.Mesh(new THREE.ConeGeometry(17*s,h*2,7),lamb(0x2c3557));m.position.set(x,-11+h*0.15,z);V.add(m)}stars(V,130,rng(4),{w:110,y0:6,h:44,z:-75,size:0.32});moonS(V,-5,12.5,-60,3);const D2=drumM(1.05,1.1);D2.position.set(0.75,0,-1.05);D2.rotation.y=0.5;V.add(D2);const X=mallets(mk(V,r,SASIN));circles(X);beard(X.userData.head);const R2=ringFx(V,0.75,1.55,-0.5);const T2=torch(V,-1.7,1.5,-0.9,false,1.1);
  // 초대형 북
  const W=new THREE.Group();scene.add(W);W.position.set(-300,0,0);{const g=new THREE.Mesh(new THREE.PlaneGeometry(300,300),lamb(0xa98d72));g.rotation.x=-Math.PI/2;W.add(g);const y=new THREE.Group();yard(y,{day:false,sign:'대궐',trees:false}).sg.visible=false;y.position.set(0,0,-9);W.add(y);stars(W,130,rng(6),{w:120,y0:12,h:50,z:-70,size:0.35})}
  const BG=drumM(4.6,3.6);BG.position.set(0,0,-6);W.add(BG);const R3=ringFx(W,0,BG.userData.cy,-3.9,4.4);const sc=new THREE.Group();W.add(sc);{const w=lamb(0x9a6a40);for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.13,4.2,0.13),w);l.position.set(s*1.0,2.1,-3.0);sc.add(l);const l2=l.clone();l2.position.z=-1.9;sc.add(l2)}const p=new THREE.Mesh(new THREE.BoxGeometry(2.5,0.16,1.6),w);p.position.set(0,4.2,-2.45);sc.add(p);for(let i=0;i<7;i++){const q=new THREE.Mesh(new THREE.BoxGeometry(2,0.08,0.08),w);q.position.set(0,0.5+i*0.55,-1.85);sc.add(q)}}
  const K2=mallets(mk(W,r,KNG)),J2=mk(W,r,GAR);const CR=troops(W,grid(9,12,1.1,1.1,0,0.6,5),'stand',Math.PI);const cf=[];{const c=rng(9);for(let i=0;i<60;i++){const m=glowSprite('rgba(255,220,140,1)',0.5);W.add(m);cf.push({m,a:c()*6.28,v:3+c()*6,ph:c()})}}
  const C=cam(50),fl=div('flash'),dg=dung('둥!',800,430,300,8),dv=[dung('두',250,330,250,-10),dung('둥!',640,400,290,5)],dG=dung('두우웅!!',540,430,205,-5),far1=[0,1,2,3,4].map(i=>dung('둥',i%2?830:250,[330,430,300,360,470][i],120,i%2?8:-8)),dm=div('dim'),e1=div('end1 out','다음 조선시대편은?'),e2=div('end2 out','팔로우하고 기다려 주세요');far1.forEach(d=>{d.style.color='#c9d6ff';d.style.webkitTextStrokeWidth='16px'});
  return t=>{setSky(...NIGHT);[...N.T,T2].forEach(q=>flick(q,t));[K,J,X,K2,J2].forEach(reset);const u=K.userData,v=J.userData,x=X.userData;const en=t>=E.env&&t<E.k7,bg=t>=E.big;M.visible=!en&&!bg;V.visible=en;W.visible=bg;vibe(D,t,E.H);updRing(R,t,E.H);
    if(M.visible){
      // 왕
      setFace(K,false);const hit=t>=E.hit&&t<E.env;K.position.set(-0.45,PLAT,-0.75);K.rotation.y=0.12;brow(K,0);eyeSet(K,1*blink(t,0.35));u.arms.forEach((a,i)=>a.rotation.set(-0.35,0,(i?-1:1)*0.1));
      if(t>=E.k5&&!hit&&t<E.k7){u.arms[1].rotation.set(-1.7*ease((t-E.k5)/0.2)*(t<E.ear?1:1-ease((t-E.ear)/0.2)),0,-0.12);if(t>=E.ear){const k=ease((t-E.ear)/0.25);u.head.rotation.set(0.03,-0.42*k*(t<E.k6?1:0.4),0.2*k);eyeSet(K,t<E.k6?0.12:0.85*blink(t,0.1));u.arms[1].rotation.set(-2.35*k,0,0.62*k);if(t>=E.k6)u.arms[1].rotation.set(-0.4,0,-0.1)}}
      if(hit){K.position.set(0,PLAT,-1.05);K.rotation.y=Math.PI;beatPose(K,t,E.H,true,0.32)}
      if(t>=E.k7){K.position.set(0,PLAT,-0.95);K.rotation.y=0;const c=t>=E.k8;brow(K,c?1:0.75);eyeSet(K,c?1.05:0.65,c?0:0.02);u.arms.forEach((a,i)=>a.rotation.set(-0.6,0,(i?-1:1)*0.3));u.head.rotation.set(0.05,0,c?0:0.1);if(c){shout(K,t,si,[]);u.arms[1].rotation.set(-2.75,0,0.12);u.arms[0].rotation.set(-0.5,0,0.2)}}
      mouth(K,si,['k5','k6','k7','k8'],t);
      // 장군
      J.visible=!hit&&t<E.k7;J.position.set(0.62,PLAT,-0.7);J.rotation.y=-0.15;setFace(J,false);
      if(t<E.j6){eyeSet(J,1.3);brow(J,0.5);v.head.rotation.y=0.6*Math.sin(t*9);sw.visible=false}
      else if(t<E.k5){sw.visible=true;shout(J,t,si,[]);J.rotation.y=-0.3;const k=ease((t-E.j6)/0.15);v.arms[1].rotation.set(-2.6*k+0.03*Math.sin(t*40),0,0.15);eyeSet(J,1.15);mouth(J,si,['j6'],t)}
      else{sw.visible=true;const k=ease((t-E.k5-0.1)/0.3);v.arms[1].rotation.set(-2.6*(1-k)-0.35*k,0,0.1);brow(J,-0.7);eyeSet(J,1.2*blink(t,0.6),-0.02);v.head.rotation.set(0,-0.35*k,t>=E.k6+0.6?0.14:0)}}
    if(en){vibe(D2,t,E.V);updRing(R2,t,E.V);X.position.set(-0.45,0,0.35);X.rotation.y=0.28;setFace(X,true);brow(X,-0.6);eyeSet(X,1.35*blink(t,0.3));const L=E.V[1];
      // 북을 옆에 두고 앞을 보며 두둥
      [0,1].forEach(s=>{const h=E.V[1-s],q=t-h;let a=-1.6;if(q>-0.22&&q<0)a=-1.6-1.2*ease((q+0.22)/0.14)*(q<-0.08?1:0)-(q>=-0.08?1.2*(-q/0.08):0);x.arms[s].rotation.set(a,0,s?-0.05:-0.42)});if(t>=L+0.12){x.arms[0].rotation.set(-2.7,0,-0.25);x.arms[1].rotation.set(-2.7,0,0.25);x.hip.position.y=0.8+0.05*Math.abs(Math.sin((t-L)*9));if(!x.mo)mouth(X,si,[],t);x.mo.visible=true;x.mo.scale.set(1.3,0.9,0.4);x.smile.visible=false}else if(x.mo)x.mo.visible=false}
    if(bg){const G=E.G[0];vibe(BG,t,E.G);updRing(R3,t,E.G);K2.position.set(0,4.28,-2.75);K2.rotation.y=Math.PI;beatPose(K2,t,E.G,true,0.5);J2.position.set(2.1,0,-1.6);J2.rotation.y=2.6;J2.userData.arms.forEach((a,i)=>a.rotation.set(-2.7,0,(i?1:-1)*0.3));const h=t-G;CR[0].position.y=h>0?0.38*Math.exp(-h*0.9)*Math.abs(Math.sin(h/0.42*Math.PI)):0;if(h>0.45){K2.userData.arms.forEach((a,i)=>a.rotation.set(-2.8,0,(i?1:-1)*-0.3));K2.userData.hip.position.y=0.8+0.1*Math.abs(Math.sin(h*7));K2.rotation.y=0}CR[1].visible=false;cf.forEach(c=>{c.m.visible=h>0&&h<1.4;const q=Math.max(0,h);c.m.position.set(Math.cos(c.a)*(4.4+c.v*q*0.9),BG.userData.cy+Math.sin(c.a)*(4.4+c.v*q*0.9),-3.6);c.m.material.opacity=clamp01(1.3-q)});}
    const s=shake(t,E.H,0.08);
    if(t<E.j6){const k=ease(t/0.9);setCam(C,lerp3([0.05,1.8,3.3],[0.05,1.8,2.9],k),[0.08,1.85,-0.9],52)}
    else if(t<E.k5){const k=ease((t-E.j6)/2);setCam(C,lerp3([0.35,1.65,1.45],[0.42,1.68,1.1],k),[0.62,2.0,-0.7],52)}
    else if(t<E.ear){setCam(C,[0.05,1.8,2.2],[0.05,1.88,-0.75],50)}
    else if(t<E.hit){const k=ease((t-E.ear)/2.6);setCam(C,lerp3([-0.3,1.8,1.25],[-0.36,1.82,0.75],k),[-0.42,1.86,-0.75],50)}
    else if(t<E.env){setCam(C,[1.25+s,1.65+s,2.2],[-0.05,2.1,-1.8],54)}
    else if(t<E.k7){const k=ease((t-E.env)/0.9),z=shake(t,E.V,0.06);setCam(C,lerp3([300.1+z,1.75,4.4],[300.05+z,1.7,3.6],k),[300.05,1.65,0],52)}
    else if(t<E.k8){const k=ease((t-E.k7)/2.2);setCam(C,lerp3([0.05,1.8,1.25],[0.04,1.84,0.8],k),[0,1.88,-0.95],50)}
    else if(!bg){const k=ease((t-E.k8)/0.3);setCam(C,lerp3([0,1.5,1.1],[0,1.35,1.75],k),[0,2.05,-0.95],54)}
    else{const k=ease((t-E.big)/1.2),z=shake(t,E.G,0.28);setCam(C,lerp3([-300+z,5.6,6.5],[-300+z,4.2+z,17.5],k),lerp3([-300,5.6,-4],[-300,6.6,-4],k),54)}
    far1.forEach((d,i)=>updDung(d,t,E.F[i],0.5));updDung(dg,t,E.H[0],0.4);dv.forEach((d,i)=>updDung(d,t,E.V[i],i?0.6:0.77));updDung(dG,t,E.G[0],0.8);
    const e=t>=E.end;[dm,e1,e2].forEach(q=>vis(q,e));if(e){dm.style.opacity=0.45*ease((t-E.end)/0.4);popEl(e1,t,E.end);popEl(e2,t,E.end+0.2)}
    flashCut(fl,t,bg?(t>=E.G[0]?E.G[0]:E.big):t>=E.H[0]?E.H[0]:1e9,0.45);caption(si,t);if(e){const c=ui.querySelector('.cap');if(c)c.style.opacity=0}renderer.render(scene,C)};
};

// ===== 5. 커버 =====
S[5]=()=>{window.noCap=true;ui.classList.add('cover');const r=rng(8101);const scene=new THREE.Scene();const N=nyard(scene,{k:1.25});platform(scene);const D=drumM(1.35,1.25);D.position.set(0,PLAT,-2.7);scene.add(D);const K=mallets(mk(scene,r,KNG));titleUI();const C=cam(50);
  return()=>{setSky(...NIGHT);N.T.forEach(q=>flick(q,1));reset(K);K.position.set(0,PLAT,-0.9);const u=K.userData;caught(K,1);u.arms[0].rotation.set(-1.15,0,0.62);u.arms[1].rotation.set(-1.15,0,-0.62);setFace(K,false);brow(K,-0.85);eyeSet(K,1.15,-0.03);u.head.rotation.set(0.06,-0.2,0.08);sweat(K,0.4,1);setCam(C,[0.05,2.0,2.05],[0,2.45,-1.2],54);renderer.render(scene,C)}};
let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';ui.classList.remove('cover');window.noCap=false;curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
window.TXT_=n=>TXT[n].map(x=>Array.isArray(x)?x[0]:x);window.capOnly=(si,t)=>{if(cur!==-9-si){ui.innerHTML='';cur=-9-si}caption(si,t)};
