// ---------- ISFP 좀비편 전용 ----------
const MINT='#dff8ee',MINTF='#1f5a45';
function bubS(p,text,o={}){return topB(bub(p,text,{y:o.y??2.3,bg:o.bg||MINT,fg:o.fg||MINTF,fs:o.fs||64,size:o.size||0.0026}))}
const PJ=[0x9df2c8,0xc9b8f2,0xffc9b0,0xfff0a0,0xb8dcff,0xffc0d8,0xd8f0b0];
const BLKS=[0xffd6e6,0xd9ecff,0xfff1c2,0xe6dcff,0xd6f5e6,0xffe2cc];
function isfp(r,o={}){const sh=o.shirt??pick(r,PJ);const p=addFace(makePerson(r,{shirt:sh,pants:o.pants??new THREE.Color(sh).multiplyScalar(0.86).getHex(),hair:o.hair}));setFace(p,true);eyeOpen(p,0.55);return p}
function hero(){return isfp(rng(5151),{shirt:0x9df2c8,pants:0x7fd8b0,hair:0x4a3426})}
function zm(r,o){const z=zombie(r,o);const h=z.userData.head;z.userData.zm=h.children[h.children.length-1];return z}
function mouthOpen(z,k){const m=z.userData.zm;m.scale.set(1+0.4*k,1+5*k,1);m.position.y=0.15-0.04*k}
function cut(el,t,ts){el.style.background=`rgba(255,255,255,${0.6*clamp01(1-(t-ts)/0.15)*(t>=ts?1:0)})`}
function card(text){return div('yr out',text)}
function face(p,tx,tz){p.rotation.y=Math.atan2(tx-p.position.x,tz-p.position.z)}
function signTex(text,bg,fg,w=512,h=160,fs=88){return canvasTex(w,h,(c,W2,H2)=>{c.fillStyle=bg;c.fillRect(0,0,W2,H2);c.fillStyle=fg;c.font=`900 ${fs}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W2/2,H2/2+4)})}
function signPlane(sc,text,bg,fg,x,y,z,w,h,ry=0,fs=88){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:signTex(text,bg,fg,Math.round(160*w/h),160,fs)}));m.position.set(x,y,z);m.rotation.y=ry;sc.add(m);return m}
const wp=new THREE.Vector3();
function headW(p){p.userData.head.children[0].getWorldPosition(wp);return wp.clone()}
// 침대 + 누운 사람 + 이불 (머리는 로컬 -z)
function bedUnit(par,o={}){const g=new THREE.Group();par.add(g);
  bed(g,0,-0.95);const p=o.p||isfp(o.r||rng(1));lie(p,0.71,0.15);g.add(p);p.userData.legs.forEach(l=>l.children[1].visible=false);
  const bm=new THREE.Mesh(new THREE.BoxGeometry(1.44,0.33,1),lamb(o.blk??0xffd6e6));g.add(bm);
  const bl=k=>{const z0=0.32,z1=-1.1-k*0.8;bm.scale.z=z0-z1;bm.position.set(0,0.74,(z0+z1)/2)};bl(o.cover??0.25);return {g,p,bl,bm}}
function zzz(sc,n=3,col='#cfe9ff',size=0.005){const a=[];for(let i=0;i<n;i++){const s=textSprite('Z',80,col,size);s.material.depthTest=false;s.renderOrder=9;sc.add(s);a.push(s)}return a}
function updZ(a,t,pos,on=true,sc=1){a.forEach((s,i)=>{const lt=((t*0.45+i/a.length)%1);s.visible=on;s.position.set(pos.x+0.15+lt*0.45*sc,pos.y+0.1+lt*0.8*sc,pos.z);const k=Math.sin(lt*Math.PI)*sc*(0.6+lt*0.6);s.scale.set(s.userData.base[0]*k,s.userData.base[1]*k,1)})}
function pokePose(z,k){const u=z.userData;u.arms[1].rotation.x=-1.05-0.35*k;u.arms[1].rotation.z=0.05;u.hip.rotation.x=0.28}
function titleEls(){ui.insertAdjacentHTML('beforeend',`<div class="tag" style="background:#9df2c8;color:#134a36">ISFP × ZOMBIES</div><div class="title1 out">What if everyone</div><div class="title2 out" style="color:${C_T}">was ISFP</div><div class="title3 out">and zombies attacked?</div>`);
  const E=['.tag','.title1','.title2','.title3'].map(s=>ui.querySelector(s));
  return (t,TA)=>{const T0=0.05,out=clamp01((t-TA+0.25)/0.25),os=1-out;const [tag,t1,t2,t3]=E;
    tag.style.transform=`translateX(-50%) scale(${pop((t-T0)/0.3)*os})`;tag.style.opacity=os;
    t1.style.transform=`scale(${pop((t-T0-0.1)/0.35)*os})`;t1.style.opacity=clamp01((t-T0-0.1)/0.1)*os;
    t2.style.transform=`scale(${pop((t-T0-0.35)/0.4)*os})`;t2.style.opacity=clamp01((t-T0-0.35)/0.1)*os;
    t3.style.transform=`scale(${pop((t-T0-0.7)/0.4)*os})`;t3.style.opacity=clamp01((t-T0-0.7)/0.1)*os}}
{const st=document.createElement('style');st.textContent=`
.alertb .m{font-size:46px}
.xmap{position:absolute;left:90px;right:90px;top:250px;height:900px;background:#f4ecd8;border-radius:24px;box-shadow:0 30px 70px rgba(0,0,0,.45);padding:40px 46px;box-sizing:border-box;color:#3a3020}
.xmap h1{margin:0 0 26px;text-align:center;font-size:58px;font-weight:900}
.xmap .gr{display:grid;grid-template-columns:repeat(5,1fr);gap:26px 22px}
.xmap .hs{position:relative;height:118px;background:#cfe2c4;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#4a5a40}
.xmap .hs i{position:absolute;inset:-6px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:130px;font-weight:900;color:#e2332d;line-height:1}
.lt{position:absolute;left:50px;right:50px;top:230px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 14px 30px rgba(0,0,0,.35);display:flex;align-items:stretch}
.lt b{background:#e2332d;color:#fff;font-size:46px;font-weight:900;padding:18px 26px;white-space:nowrap}
.lt span{font-size:44px;font-weight:900;color:#222;padding:18px 24px;white-space:nowrap}
.live{position:absolute;left:60px;top:130px;background:#e2332d;color:#fff;font-size:40px;font-weight:900;padding:6px 20px;border-radius:10px}
.room3{position:absolute;left:30px;background:rgba(30,30,40,.75);color:#fff;font-size:38px;font-weight:900;padding:4px 18px;border-radius:12px}
.pet{position:absolute;left:210px;top:220px;width:660px;height:960px;border-radius:74px;background:#1b1b22;padding:20px;box-sizing:border-box;box-shadow:0 30px 70px rgba(0,0,0,.45)}
.pet .screen{position:relative;width:100%;height:100%;border-radius:56px;background:#f6f7fb;overflow:hidden;color:#222}
.pet .hd{background:#2f5bd3;color:#fff;font-size:40px;font-weight:900;padding:70px 36px 26px}
.pet h2{margin:34px 36px 10px;font-size:40px;font-weight:900;line-height:1.3}
.pet .tx{margin:0 36px;font-size:36px;color:#555;line-height:1.45;font-weight:700}
.pet .cnt{margin:40px 36px 0;font-size:40px;font-weight:800;color:#555}
.pet .cnt b{display:block;font-size:64px;color:#2f5bd3;font-variant-numeric:tabular-nums}
.pet .btn{position:absolute;left:36px;right:36px;bottom:50px;height:110px;border-radius:24px;background:#2f5bd3;color:#fff;font-size:48px;font-weight:900;display:flex;align-items:center;justify-content:center}
.pet .typ{border-right:4px solid #2f5bd3}
.sub{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;color:#fff;font-size:40px;font-weight:800;background:rgba(30,30,40,.7);padding:6px 24px;border-radius:999px}
`;document.head.appendChild(st)}

// ---------- 무대 ----------
function courtyard(r){// 평일 오후 3시 아파트 단지 + 놀이터 + 정문으로 쏟아지는 좀비 떼
  const sc=new THREE.Scene();sc.fog=new THREE.Fog(0xc9c2d6,22,70);addLights(sc,{hemi:1.5,dir:1.1,sky:0xf2ecff,ground:0x7a7068});
  const g=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x9cae88));g.rotation.x=-Math.PI/2;sc.add(g);
  const pv=new THREE.Mesh(new THREE.PlaneGeometry(7,60),lamb(0xc9c1b4));pv.rotation.x=-Math.PI/2;pv.position.set(-1,0.01,-10);sc.add(pv);
  const sand=new THREE.Mesh(new THREE.CircleGeometry(4,24),lamb(0xe6d3a6));sand.rotation.x=-Math.PI/2;sand.position.set(3.4,0.02,2.5);sc.add(sand);
  for(const [x,z,w,h,d] of [[-12,-8,6,22,14],[12,-8,6,22,14],[-12,-26,6,20,14],[12,-26,6,20,14],[0,-40,24,22,6]]){const b=makeBuilding(r,w,h,d,{wall:pick(r,['#e3d6c6','#d9cbb8','#e8ddd0','#cfd8cf']),lit:0.02});b.position.set(x,b.position.y,z);sc.add(b)}
  // 정문
  for(const s of[-1,1]){const pl=new THREE.Mesh(new THREE.BoxGeometry(0.6,3.4,0.6),lamb(0xb8aa98));pl.position.set(-1+s*3,1.7,-18);sc.add(pl)}
  const beam=new THREE.Mesh(new THREE.BoxGeometry(6.8,0.6,0.5),lamb(0x8a7a66));beam.position.set(-1,3.5,-18);sc.add(beam);
  signPlane(sc,'HAPPY APTS','#5a6f9a','#ffffff',-1,3.5,-17.74,4.2,0.5,0,96);
  // 그네·미끄럼틀
  const sw=new THREE.Group();sw.position.set(4.6,0,0.5);sc.add(sw);
  for(const s of[-1,1]){for(const k of[-1,1]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,2.8,6),lamb(0xd9534f));leg.position.set(s*1.3,1.35,k*0.55);leg.rotation.x=-k*0.2;sw.add(leg)}}
  const top=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,2.8,8),lamb(0xd9534f));top.rotation.z=Math.PI/2;top.position.y=2.65;sw.add(top);
  const seats=[];for(const x of[-0.6,0.6]){const pv2=new THREE.Group();pv2.position.set(x,2.6,0);sw.add(pv2);
    for(const s of[-1,1]){const ch=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,1.9,4),lamb(0x777777));ch.position.set(s*0.2,-0.95,0);pv2.add(ch)}
    const st=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.06,0.22),lamb(0x3a6fb0));st.position.y=-1.9;pv2.add(st);seats.push(pv2)}
  const sl=new THREE.Group();sl.position.set(-4.4,0,1);sc.add(sl);const pf=new THREE.Mesh(new THREE.BoxGeometry(1,0.12,1),lamb(0xf2c14e));pf.position.y=1.6;sl.add(pf);
  for(const x of[-0.45,0.45])for(const z of[-0.45,0.45]){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.6,6),lamb(0x4f8fd9));l.position.set(x,0.8,z);sl.add(l)}
  const ramp=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.08,2.4),lamb(0x4fbf8f));ramp.position.set(0,0.85,1.5);ramp.rotation.x=0.62;sl.add(ramp);
  tree(sc,-6,-2,1.1);tree(sc,6.5,-4,1.2);tree(sc,-7,-12,1.2);tree(sc,7,-13,1.1);
  const zs=[];for(let i=0;i<26;i++){const z=zm(r);z.position.set(-1+(r()-0.5)*5.6,0,-4-r()*11);z.rotation.y=0;sc.add(z);zs.push({z,x0:z.position.x,z0:z.position.z,sp:2.2+r()*1.3})}
  const red=new THREE.PointLight(0xff3030,0,40,1.2);red.position.set(-1,5,-8);sc.add(red);
  return {sc,seats,zs,red}
}
function aptBeds(r,o={}){// 아파트 단면: 집집마다 침대에 누운 ISFP + 단지 앞을 돌아다니는 좀비
  const sc=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xfff6ee,0x6a6080,1.55);sc.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,0.55);dl.position.set(2,6,8);sc.add(dl);
  const cols=3,rows=4,cw=3.0,chh=2.0,gx=0.3,gy=0.35,D=2.4;const Wt=cols*cw+(cols+1)*gx,Ht=rows*chh+(rows+1)*gy;
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x9cae88));gr.rotation.x=-Math.PI/2;sc.add(gr);
  const pv=new THREE.Mesh(new THREE.PlaneGeometry(60,5),lamb(0xc9c1b4));pv.rotation.x=-Math.PI/2;pv.position.set(0,0.01,3.6);sc.add(pv);
  const sl=lamb(0xe6dccd);
  for(let rr=0;rr<=rows;rr++){const m=new THREE.Mesh(new THREE.BoxGeometry(Wt,gy,D+0.3),sl);m.position.set(0,rr*(chh+gy)+gy/2,-D/2);sc.add(m)}
  for(let c=0;c<=cols;c++){const m=new THREE.Mesh(new THREE.BoxGeometry(gx,Ht,D+0.3),sl);m.position.set(-Wt/2+gx/2+c*(cw+gx),Ht/2,-D/2);sc.add(m)}
  const roof=new THREE.Mesh(new THREE.BoxGeometry(Wt+0.4,0.3,D+0.6),lamb(0xb08a7a));roof.position.set(0,Ht+0.15,-D/2);sc.add(roof);
  const WC=[0xfbeee0,0xe8f2ea,0xf6e6ee,0xeeeafa,0xfff3d6];const rooms=[];
  for(let c=0;c<cols;c++)for(let rr=0;rr<rows;rr++){
    const x=-Wt/2+gx+c*(cw+gx)+cw/2,y=gy+rr*(chh+gy);const wc=pick(r,WC);
    const box=new THREE.Mesh(new THREE.BoxGeometry(cw-0.06,chh-0.06,D-0.06),new THREE.MeshLambertMaterial({color:wc,side:THREE.BackSide,emissive:new THREE.Color(wc).multiplyScalar(0.22)}));box.position.set(x,y+chh/2,-D/2-0.15);sc.add(box);
    const isH=c==1&&rr==1;const p=isH?hero():isfp(r);
    const U=bedUnit(sc,{p,blk:pick(r,BLKS),cover:0});U.g.scale.setScalar(0.9);U.g.rotation.y=Math.PI/2;U.g.position.set(x+0.85,y,-1.25);
    const arm=p.userData.arms[1];arm.rotation.x=-2.25;const ph=phoneMesh(0xbfe3ff);ph.position.set(0,-0.6,0.06);ph.rotation.x=-1.6;arm.add(ph);
    const gl=glowSprite('rgba(200,230,255,1)',0.45);gl.position.set(0,-0.62,0.1);arm.add(gl);
    const lampG=glowSprite('rgba(255,222,170,1)',0.9);lampG.position.set(x+cw/2-0.35,y+0.9,-1.9);sc.add(lampG);
    const b=topB(makeBubble('ISFP',{bg:MINT,fg:MINTF,fs:60,size:0.0044}));b.position.set(x,y+1.45,-0.5);sc.add(b);scaleBubble(b,0);
    const b2=topB(makeBubble('Sigh…',{bg:'#ffffff',fg:'#3a4a60',fs:60,size:0.0044}));b2.position.set(x,y+1.45,-0.5);sc.add(b2);scaleBubble(b2,0);
    const hs=sprinkleHearts(sc,3,r,{x,z:-0.4,w:1.8,col:'#ff9fc0',size:0.0045});
    rooms.push({p,b,b2,hs,x,y,c,rr,isH,k:(c*7+rr*3)%5,box,wc,lampG,U})}
  const zs=[];const NZ=o.nz||9;for(let i=0;i<NZ;i++){const z=zm(r);z.position.set(-9+(i%9)*2.2+(r()-0.5),0,2.6+r()*1.6+(i>=9?1.2:0));z.rotation.y=r()<0.5?Math.PI/2:-Math.PI/2;sc.add(z);zs.push({z,x0:z.position.x,dir:Math.sign(Math.sin(z.rotation.y)),sp:0.5+r()*0.4})}
  tree(sc,-Wt/2-2.2,1,1.3);tree(sc,Wt/2+2.2,0.5,1.4);
  const H=rooms.find(q=>q.isH);return {sc,rooms,zs,H,Wt,Ht,hemi}
}
function updBeds(X,t,o={}){X.zs.forEach((q,i)=>{zPose(q.z,t,1);q.z.position.x=q.x0+q.dir*((t*q.sp)%8)-q.dir*2});
  X.rooms.forEach((q,i)=>{const p=q.p;if(o.breath){const k=o.breath(q);p.userData.hip.scale.set(1,1+0.04*k,1+0.12*k)}else p.userData.hip.scale.set(1,1,1)})}
function bedroom(r,o={}){// 밤 침실 + 복도 끝 현관 (o.day: 오후 햇살)
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(o.day?0xfff2e6:0xaab4ff,o.day?0x8a7a70:0x403850,o.day?1.6:1.05));const mo=new THREE.DirectionalLight(0x9fb0ff,0.35);mo.position.set(4,6,4);sc.add(mo);
  const wm=lamb(0xb9a6d6),wm2=lamb(0xa894c8);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(9,9),lamb(0x9a7f66));fl.rotation.x=-Math.PI/2;fl.position.set(0.5,0,0);sc.add(fl);
  // 뒷벽(문 구멍 x=-1.6)
  const P=(w,h,x,y,z=-3)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.12),wm);m.position.set(x,y,z);sc.add(m);return m};
  P(1.3,3.2,-2.75,1.6);P(4.2,3.2,1.0,1.6);P(1.1,0.9,-1.6,2.75);
  const lw=new THREE.Mesh(new THREE.BoxGeometry(0.12,3.2,8),wm2);lw.position.set(-3.4,1.6,0);sc.add(lw);
  // 침실 문(열려 있다가 닫힘) 경첩 x=-2.15
  const dg=new THREE.Group();dg.position.set(-2.15,0,-2.95);sc.add(dg);const dm=new THREE.Mesh(new THREE.BoxGeometry(1.08,2.3,0.07),lamb(0xf2ece2));dm.position.set(0.54,1.15,0);dg.add(dm);
  const kn=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),lamb(0xe8c050));kn.position.set(0.95,1.05,0.06);dg.add(kn);
  // 복도 + 현관문
  const hf=new THREE.Mesh(new THREE.PlaneGeometry(1.2,5),lamb(0x8a7260));hf.rotation.x=-Math.PI/2;hf.position.set(-1.6,0.005,-5.5);sc.add(hf);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(0.1,3.2,5),lamb(0x8a7aa6));w.position.set(-1.6+s*0.62,1.6,-5.5);sc.add(w)}
  const fd=new THREE.Group();fd.position.set(-2.15,0,-7.9);sc.add(fd);const fdm=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.3,0.1),lamb(0x6a5a7a));fdm.position.set(0.55,1.15,0);fd.add(fdm);
  const fwall=new THREE.Mesh(new THREE.BoxGeometry(1.3,3.2,0.1),lamb(0x7a6a96));fwall.position.set(-1.6,1.6,-8.0);sc.add(fwall);
  const outL=new THREE.PointLight(0x9fe0a0,0,6,1.5);outL.position.set(-1.6,1.8,-7.4);sc.add(outL);
  const hl=new THREE.PointLight(0xffd9a0,1.2,5,1.6);hl.position.set(-1.6,2.6,-5.2);sc.add(hl);
  // 침대(머리 쪽이 뒷벽) x=1.1
  const U=bedUnit(sc,{p:hero(),blk:0xffd6e6,cover:0.2});U.g.position.set(1.1,0,0.55);
  const H=U.p;eyeOpen(H,0.12);
  // 감성 소품: 꼬마전구, 무드등, 협탁, 러그, 액자
  const bulbs=[];for(let i=0;i<14;i++){const k=i/13;const b=new THREE.Mesh(new THREE.SphereGeometry(0.045,8,6),basic([0xfff2b0,0xffc9e0,0xc9f2ff][i%3]));b.position.set(-0.6+k*3.8,2.55-Math.sin(k*Math.PI)*0.35,-2.92);sc.add(b);const gg=glowSprite('rgba(255,230,180,1)',0.3);gg.position.copy(b.position);sc.add(gg);bulbs.push(b)}
  const ns=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.55,0.5),lamb(0xd8c0a0));ns.position.set(2.35,0.28,-2.3);sc.add(ns);
  const lb=new THREE.Mesh(new THREE.SphereGeometry(0.2,24,16),new THREE.MeshBasicMaterial({color:0xffe1b0}));lb.position.set(2.35,0.78,-2.3);sc.add(lb);
  const lg=glowSprite('rgba(255,214,160,1)',1.8);lg.position.copy(lb.position);sc.add(lg);const lp=new THREE.PointLight(0xffc890,3.2,5,1.5);lp.position.set(2.3,1.0,-2.0);sc.add(lp);
  const rug=new THREE.Mesh(new THREE.CircleGeometry(1.2,32),lamb(0xf4c9d9));rug.rotation.x=-Math.PI/2;rug.position.set(-0.4,0.01,0.6);sc.add(rug);
  const fr=new THREE.Mesh(new THREE.PlaneGeometry(0.8,0.6),basic(0xffd9a8));fr.position.set(1.1,2.05,-2.93);sc.add(fr);
  const Z=zm(r,{shirt:0x8a94a6});Z.position.set(-1.6,0,-7.6);sc.add(Z);
  const zz=zzz(sc,3);
  return {sc,U,H,Z,dg,fd,zz,outL,bulbs}
}
function miniRoom(sc,r,x0,o={}){// 몽타주용 작은 방(침대 + 자는 ISFP + 좀비)
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(7,6),lamb(o.floor??0xb89a7a));fl.rotation.x=-Math.PI/2;fl.position.set(x0,0,0);sc.add(fl);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(7,4),lamb(o.wall??0xe6d6ee));bw.position.set(x0,2,-2.6);sc.add(bw);
  const U=bedUnit(sc,{p:isfp(r),blk:pick(r,BLKS),cover:0.3});U.g.rotation.y=Math.PI/2;U.g.position.set(x0+1.2,0,-1.2);eyeOpen(U.p,0.12);
  const Z=zm(r);Z.position.set(x0-1.2,0,-2.1);sc.add(Z);
  const lg=glowSprite('rgba(255,222,170,1)',1.2);lg.position.set(x0+2.6,1.2,-2.4);sc.add(lg);
  return {U,Z,x0}
}
function studio(r){// 뉴스 스튜디오: 앵커가 엎드린 채 진행
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x606080,1.6));const dl=new THREE.DirectionalLight(0xffffff,0.6);dl.position.set(2,5,6);sc.add(dl);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(20,20),lamb(0x2a3050));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const bk=new THREE.Mesh(new THREE.PlaneGeometry(14,7),new THREE.MeshBasicMaterial({map:canvasTex(1024,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#1d3a8a');g.addColorStop(1,'#3a6fd8');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.15)';c.lineWidth=4;for(let i=0;i<12;i++){c.beginPath();c.arc(w*0.7,h*0.5,40+i*40,0,Math.PI*2);c.stroke()}c.fillStyle='#fff';c.font=`900 120px ${FONT}`;c.fillText('NEWS 9',60,150)})}));bk.position.set(0,3,-3);sc.add(bk);
  const desk=new THREE.Mesh(new THREE.BoxGeometry(3.6,0.95,1.2),lamb(0xe8ecf4));desk.position.set(0,0.48,-0.6);sc.add(desk);
  const dt=new THREE.Mesh(new THREE.BoxGeometry(3.7,0.06,1.3),lamb(0x3a6fd8));dt.position.set(0,0.98,-0.6);sc.add(dt);
  const A=addFace(makePerson(r,{shirt:0x2c3352,pants:0x24263a,hair:0x1d1d24}));setFace(A,false);sc.add(A);
  // 엎드린 자세: 책상 위에 몸을 길게 엎드림, 고개만 카메라 쪽
  A.rotation.set(0,0,Math.PI/2);A.position.set(1.25,1.3,-0.55);
  const u=A.userData;u.arms[1].rotation.x=-1.2;u.arms[0].rotation.x=-0.3;
  const tie=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.35,0.02),lamb(0xd9534f));tie.position.set(0,0.42,0.17);u.hip.add(tie);
  const paper=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.01,0.3),lamb(0xffffff));paper.position.set(0.35,1.03,-0.1);paper.rotation.y=0.2;sc.add(paper);
  return {sc,A}
}
function kitchen(r){const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff4ec,0x7a6a60,1.5));const dl=new THREE.DirectionalLight(0xffffff,0.5);dl.position.set(3,5,5);sc.add(dl);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(10,10),lamb(0xd9c9b0));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(10,4),lamb(0xd6ecdf));bw.position.set(0,2,-1.6);sc.add(bw);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.9,0.7),lamb(0xf2ece2));cab.position.set(-1.9,0.45,-1.2);sc.add(cab);
  const fb=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.2,0.8),lamb(0xeef2f6));fb.position.set(0.6,1.1,-1.15);sc.add(fb);
  const inside=new THREE.Mesh(new THREE.PlaneGeometry(0.95,2.0),basic(0xe9eef2));inside.position.set(0.6,1.1,-0.74);sc.add(inside);
  for(const y of[0.6,1.1,1.6]){const sh=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.03,0.5),lamb(0xdfe8ee));sh.position.set(0.6,y,-0.98);sc.add(sh)}
  const ket=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.08,0.3,10),lamb(0xd9342b));ket.position.set(0.8,1.27,-0.95);sc.add(ket);
  const fdg=new THREE.Group();fdg.position.set(0.05,0,-0.74);sc.add(fdg);const fdm=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.2,0.08),lamb(0xeef2f6));fdm.position.set(0.55,1.1,0);fdg.add(fdm);
  const fgl={};
  const H=hero();H.position.set(-0.75,0,0.35);H.rotation.y=Math.PI*0.75;sc.add(H);
  return {sc,H,fdg,fgl}
}
function entry(r){const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff0ea,0x6a5a60,1.4));
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(10,10),lamb(0xcbb89c));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const tile=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.02,1.4),lamb(0x8f8a84));tile.position.set(0,0.01,-1.1);sc.add(tile);
  const step=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.22,0.6),lamb(0xb08a62));step.position.set(0,0.11,-0.1);sc.add(step);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(10,4),lamb(0xe9dccf));bw.position.set(0,2,-1.85);sc.add(bw);
  const dgp=new THREE.Group();dgp.position.set(-0.55,0,-1.8);sc.add(dgp);const dm=new THREE.Mesh(new THREE.BoxGeometry(1.1,2.3,0.08),lamb(0x7a8fb0));dm.position.set(0.55,1.15,0);dgp.add(dm);
  const kn=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),lamb(0xe8c050));kn.position.set(0.95,1.05,0.06);dgp.add(kn);
  const outP=new THREE.Mesh(new THREE.PlaneGeometry(1.1,2.3),basic(0xfdf6e0));outP.position.set(0,1.15,-1.86);sc.add(outP);
  const sk=new THREE.Mesh(new THREE.BoxGeometry(0.6,1.8,0.35),lamb(0xd2b48c));sk.position.set(1.6,0.9,-1.6);sc.add(sk);
  const H=hero();setFace(H,false);sc.add(H);return {sc,H,dgp}
}
function streetMart(r){// 단지 앞 거리 + 행복마트 입구
  const sc=new THREE.Scene();sc.fog=new THREE.Fog(0xd8d0e0,18,60);addLights(sc,{hemi:1.5,dir:1.0,sky:0xf4f0ff});
  const g=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x8a8e96));g.rotation.x=-Math.PI/2;sc.add(g);
  const sw=new THREE.Mesh(new THREE.BoxGeometry(80,0.12,3),lamb(0xd8d2c6));sw.position.set(0,0.06,-2.5);sc.add(sw);
  for(let x=-30;x<30;x+=3){const l=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.15),basic(0xf2f2f2));l.rotation.x=-Math.PI/2;l.position.set(x,0.01,1.5);sc.add(l)}
  let x=-34;while(x<14){const w=4+r()*3,h=6+r()*8;const b=makeBuilding(r,w,h,4,{wall:pick(r,['#e3d6c6','#d9cbb8','#c9d3dc','#e8ddd0']),lit:0.02});b.position.set(x+w/2,b.position.y,-6.2);sc.add(b);x+=w+0.3}
  const mart=new THREE.Mesh(new THREE.BoxGeometry(10,5,4),lamb(0xfaf4ea));mart.position.set(19,2.5,-6.2);sc.add(mart);
  signPlane(sc,'HAPPY MART','#e25a3a','#ffffff',19,4.2,-4.18,5,1.0,0,100);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(3,2.6),basic(0x9fd6ff));gl.position.set(17.5,1.3,-4.18);sc.add(gl);
  const zs=[];for(let i=0;i<10;i++){const z=zm(r);z.position.set(-12+i*3.2+(r()-0.5),0,1+r()*4);z.rotation.y=r()*6;sc.add(z);zs.push({z,x0:z.position.x,z0:z.position.z})}
  const H=hero();H.position.set(-6,0.12,-2.4);H.rotation.y=Math.PI/2;sc.add(H);
  const Zc=zs[3].z;Zc.position.set(-8.5,0,0.8);zs[3].x0=-8.5;zs[3].z0=0.8;
  return {sc,zs,H,Zc}
}
function bedding(r){// 마트 침구 코너: 전시 침대 격자
  const sc=new THREE.Scene();const hemi=new THREE.HemisphereLight(0xffffff,0x8a8090,1.6);sc.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,0.5);dl.position.set(3,8,6);sc.add(dl);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshLambertMaterial({map:(()=>{const t=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#e9e4dc';c.fillRect(0,0,w,h);c.strokeStyle='rgba(140,120,100,.25)';c.lineWidth=3;c.strokeRect(0,0,w,h)});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(30,30);return t})()}));fl.rotation.x=-Math.PI/2;sc.add(fl);
  const bw=new THREE.Mesh(new THREE.PlaneGeometry(80,12),lamb(0xf6efe4));bw.position.set(0,6,-12);sc.add(bw);
  signPlane(sc,'BEDDING','#7fd8b0','#ffffff',0,4.6,-11.9,5,1.1,0,100);
  signPlane(sc,'FLUFFY BLANKETS 50% OFF','#ff6b8a','#ffffff',7.5,3.6,-11.9,5,1.0,0,90);
  for(let i=-3;i<=3;i++){const gg=glowSprite('rgba(255,250,230,1)',2.2);gg.position.set(i*5,8,-4);sc.add(gg)}
  const units=[];const hero0={x:0,z:2.2};
  for(let row=0;row<5;row++)for(let col=-3;col<=3;col++){const x=col*3.2,z=2.2-row*3.4;const isH=row==0&&col==0;
    const p=isH?hero():isfp(r);const U=bedUnit(sc,{p,blk:pick(r,BLKS),cover:isH?0.0:0.3});U.g.position.set(x,0,z+0.95);
    if(!isH){eyeOpen(p,r()<0.6?0.12:0.55)}
    const tag=signPlane(sc,'DISPLAY','#ffffff','#e25a3a',x-0.5,0.55,z+0.28,0.7,0.22,0,80);
    units.push({U,p,isH,x,z,tag});if(isH){U.p.visible=false}}
  const H=units.find(q=>q.isH);
  const Z=zm(r);Z.position.set(-4,0,4);sc.add(Z);
  const runner=hero();sc.add(runner);
  return {sc,units,H,Z,runner,hemi}
}
function border(r){const sc=new THREE.Scene();sc.fog=new THREE.Fog(0xe8eef6,25,80);addLights(sc,{hemi:1.6,dir:1.0});
  const g=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0xa9c28e));g.rotation.x=-Math.PI/2;sc.add(g);
  const rd=new THREE.Mesh(new THREE.PlaneGeometry(6,200),lamb(0x6a6e78));rd.rotation.x=-Math.PI/2;rd.position.y=0.01;sc.add(rd);
  for(const s of[-1,1]){const pl=new THREE.Mesh(new THREE.BoxGeometry(0.6,5,0.6),lamb(0x8a8f9a));pl.position.set(s*4,2.5,-30);sc.add(pl)}
  const bm=new THREE.Mesh(new THREE.BoxGeometry(8.6,0.9,0.5),lamb(0x3a5a8a));bm.position.set(0,5.2,-30);sc.add(bm);
  signPlane(sc,'BORDER · GOODBYE','#3a5a8a','#ffffff',0,5.2,-29.74,7.6,0.8,0,92);
  for(let z=-4;z>-60;z-=6){tree(sc,-6,z,1.2);tree(sc,6.5,z-3,1.1)}
  const zs=[];for(let i=0;i<22;i++){const z=zm(r);z.position.set((i%2?0.8:-0.8)+(r()-0.5)*0.4,0,-2-i*1.3);z.rotation.y=Math.PI;sc.add(z);zs.push({z,z0:z.position.z})}
  // 맨 앞 좀비가 든 피켓
  const lead=zs[2].z;const pk=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,1.6,6),lamb(0x8a6a4e));st.position.y=0.8;pk.add(st);
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.8),new THREE.MeshBasicMaterial({map:canvasTex(640,320,(c,w,h)=>{c.fillStyle='#fffdf2';c.fillRect(0,0,w,h);c.strokeStyle='#3a3a3a';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#2a2a2a';c.textAlign='center';c.textBaseline='middle';c.font=`900 66px ${FONT}`;c.fillText('NO SURVIVORS.',w/2,110);c.fillStyle='#d9342b';c.font=`900 110px ${FONT}`;c.fillText('RETREAT.',w/2,225)}),side:THREE.DoubleSide}));
  bd.position.y=1.75;bd.rotation.y=Math.PI;pk.add(bd);pk.position.set(0.25,0.6,-0.1);lead.userData.hip.add(pk);
  return {sc,zs,lead}
}
function megaCar(r){// 확성기 차량이 단지를 돎
  const sc=new THREE.Scene();sc.fog=new THREE.Fog(0xe6eef8,25,70);addLights(sc,{hemi:1.6,dir:1.1});
  const g=new THREE.Mesh(new THREE.PlaneGeometry(200,200),lamb(0x9cae88));g.rotation.x=-Math.PI/2;sc.add(g);
  const rd=new THREE.Mesh(new THREE.PlaneGeometry(60,5),lamb(0xc9c1b4));rd.rotation.x=-Math.PI/2;rd.position.set(0,0.01,0);sc.add(rd);
  for(const [x,z] of [[-14,-10],[0,-12],[14,-10]]){const b=makeBuilding(r,9,20,6,{wall:pick(r,['#e3d6c6','#d9cbb8','#e8ddd0']),lit:0.02});b.position.set(x,b.position.y,z);sc.add(b)}
  tree(sc,-6,-4,1.2);tree(sc,7,-4.5,1.1);
  const car=new THREE.Group();sc.add(car);
  const body=new THREE.Mesh(new THREE.BoxGeometry(3.2,1.1,1.6),lamb(0xf2f2f2));body.position.y=0.85;car.add(body);
  const cab=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.9,1.5),lamb(0x4f8fd9));cab.position.set(1.15,1.8,0);car.add(cab);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.5),basic(0xbfe3ff));win.position.set(1.15,1.9,0.76);car.add(win);
  const stripe=new THREE.Mesh(new THREE.PlaneGeometry(3.2,0.25),basic(0x4f8fd9));stripe.position.set(0,0.9,0.81);car.add(stripe);
  for(const x of[-1,1.1])for(const z of[-0.8,0.8]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.22,14),lamb(0x2a2a2a));wh.rotation.x=Math.PI/2;wh.position.set(x,0.32,z);car.add(wh)}
  const horns=[];for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.ConeGeometry(0.28,0.6,14,1,true),new THREE.MeshLambertMaterial({color:0xdddddd,side:THREE.DoubleSide}));h.rotation.z=s*Math.PI/2;h.position.set(-0.6+s*0.45,1.75,0);car.add(h);horns.push(h)}
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.4,6),lamb(0x888888));pole.position.set(-0.6,1.55,0);car.add(pole);
  const rings=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.02,6,24),new THREE.MeshBasicMaterial({color:0xffe066,transparent:true}));m.rotation.y=Math.PI/2;sc.add(m);return m});
  return {sc,car,rings}
}

// ===== 0. 평일 오후 3시 단지에 쏟아지는 좀비 떼(타이틀) → 재난문자 → 집집마다 누워 문자 보는 ISFP → '…나라에서' → 전국 동시 안도의 한숨 =====
S[0]=()=>{
  const E=EV(0);const r=rng(311);
  const C=courtyard(r),X=aptBeds(r,{nz:16}),B0=bedroom(r,{day:true});B0.Z.visible=false;B0.zz.forEach(z=>z.visible=false);eyeOpen(B0.H,0.55);
  {const arm=B0.H.userData.arms[0];arm.rotation.x=-1.75;arm.rotation.z=-0.25;const ph=phoneMesh(0xffffff);ph.position.set(0,-0.62,0.06);ph.rotation.x=-1.6;arm.add(ph);const gl=glowSprite('rgba(255,120,120,1)',0.5);gl.position.set(0,-0.64,0.1);arm.add(gl)}
  const c1=cam(52),c2=cam(42),c0=cam(48);
  const title=titleEls();const vig=div('vig');const fl=div('flash');
  const clk=div('clock','WEEKDAY 3:00 PM');clk.style.top='120px';clk.style.fontSize='46px';
  const al=div('alertb','<div class="h"><i>EMERGENCY ALERT</i> now</div><div class="m">Zombie outbreak.<br>Do not leave your home until further notice.</div>');
  const ch=div('chip2','Nationwide sighs of relief: <b>51 million</b>');ch.style.top='300px';
  const ch0=div('chip2','Zombie outbreak · People who reacted: <b>0</b>');ch0.style.top='820px';
  const TH1=at(0,'h1'),TH2=endOf(0,'h2');
  return t=>{
    const TAL=E.alert,TC=E.cut,TS=E.sigh,TW=E.wide,TC0=E.cut0;
    setSky(t<TC?'#b9b0cf':'#f6e6dc',t<TC?'#e9dce6':'#fff6ec');
    C.zs.forEach((q,i)=>{zPose(q.z,t,2.2);mouthOpen(q.z,0.5+0.4*Math.abs(Math.sin(t*9+i)));q.z.position.z=q.z0+t*q.sp;q.z.position.x=q.x0+Math.sin(t*0.8+i)*0.25});
    C.seats.forEach((s,i)=>s.rotation.x=Math.sin(t*1.9+i*0.8)*(i?0.25:0.4));
    C.red.intensity=1.5+1.5*Math.sin(t*6);
    // 단면
    const br=q=>t>=TS?Math.max(0,Math.sin(clamp01((t-TS-q.k*0.03)/1.0)*Math.PI)):0.15*Math.sin(t*1.4+q.k);
    updBeds(X,t,{breath:br});
    X.rooms.forEach(q=>{scaleBubble(q.b,(t>=TC+0.1+q.k*0.05&&t<TH1-0.2)?pop((t-TC-0.1-q.k*0.05)/0.25):0);
      scaleBubble(q.b2,(t>=TS+q.k*0.04&&t<TW+0.6)?pop((t-TS-q.k*0.04)/0.25):0);
      updHearts(q.hs,t,TS+0.15,q.y+0.6,1.4);
      const ph=q.p.userData.arms[1];ph.rotation.x=t>=TS+0.3?-2.25+1.3*ease((t-TS-0.3)/0.5):-2.25;
      eyeOpen(q.p,t>=TS?0.12:0.55)});
    title(t,TAL+0.1);
    let S2,Cm;
    if(t<TC0){S2=C.sc;Cm=c1;const k=ease(t/TC0);c1.position.set(0.4,1.3,4.6-k*0.5);c1.lookAt(-0.6,2.4,-12)}
    else if(t<TC){S2=X.sc;Cm=c2;const k=ease(clamp01((t-TC0)/(TC-TC0)));c2.position.set(0.4-k*0.2,3.4,8.8-k*0.6);c2.lookAt(0.2,1.6,-1)}
    else if(t>=TH1-0.3&&t<TS){S2=B0.sc;Cm=c0;const k=ease(clamp01((t-TH1+0.3)/(TS-TH1+0.3)));c0.position.set(2.9-k*0.25,1.75-k*0.1,0.3-k*0.2);c0.lookAt(1.0,1.0,-1.0)}
    else{S2=X.sc;Cm=c2;const H=X.H;const hp=headW(H.p);
      const wide=[0,X.Ht/2+0.3,23.5],close=[hp.x+0.25,hp.y+0.45,hp.z+1.35];
      let k;if(t<TS)k=0.55*ease(clamp01((t-TC-0.3)/(TH1-0.3-TC-0.3)));else k=0;
      const k2=1-ease(clamp01((t-TC)/0.6));const wd=[wide[0]+(0.2-wide[0])*k2,wide[1]+(3.4-wide[1])*k2,wide[2]+(8.2-wide[2])*k2];
      const pos=wd.map((v,i)=>v+(close[i]-v)*k);c2.position.set(...pos);
      const la=[0,X.Ht/2+0.1,-1].map((v,i)=>v+((t<TS?[0.2,1.6,-1][i]:0)-v)*k2).map((v,i)=>v+([hp.x+0.4,hp.y-0.1,hp.z][i]-v)*k);c2.lookAt(...la)}
    cut(fl,t,[TC0,TH1-0.3,TS].filter(x=>t>=x).pop()??-9);
    vig.style.opacity=t<TS?(0.2+0.5*beatPulse(0,t)):0;
    clk.style.opacity=(t>0.9&&t<TAL)?1:0;
    // 재난문자 배너: 위에서 내려오고 h1 직전까지
    const ak=t<TAL?0:t<TH1-0.3?ease((t-TAL)/0.25):1-ease((t-TH1+0.3)/0.25);al.style.transform=`translateY(${(ak-1)*320}px) rotate(${t<TAL+0.5?Math.sin(t*60)*0.6*(1-(t-TAL)/0.5):0}deg)`;al.style.opacity=ak;
    chipPop(ch,t,E.chip);if(t<E.chip)ch.style.opacity=0;
    chipPop(ch0,t,TC0+0.45);if(t<TC0+0.45||t>=TAL)ch0.style.opacity=0;
    caption(0,t);renderer.render(S2,Cm);
  };
};

// ===== 1. 밤: 현관문 부서지고 좀비 침입 → 곤히 자는 ISFP → 킁킁·툭툭 → '생체 반응: 없음' → 죽은 줄 알고 문 닫아 주고 나감 → 뒤척이며 이불만 끌어올림 =====
S[1]=()=>{
  const E=EV(1);const r=rng(412);
  const B=bedroom(r);const c1=cam(50),c2=cam(60);
  const vig=div('vig');const fl=div('flash');
  const chp=div('chip2','Vital signs: <b>none</b>');chp.style.top='300px';
  const bz=bubZ(B.Z,'sniff sniff',{size:0.0022,y:2.35});const bq=bubZ(B.Z,'?',{size:0.0024,y:2.35});
  const H=B.H,Z=B.Z;
  // 좀비 경로: 현관 → 복도 → 침실 문 → 침대 왼쪽
  const path=[[-1.6,-7.4],[-1.6,-3.4],[-1.2,-2.2],[0.05,-0.6]];
  const exitP=[[0.05,-0.6],[-1.2,-2.2],[-1.6,-3.6]];
  const T0=E.break+0.35,TA=E.arrive;
  return t=>{
    setSky('#1a1830','#2c2a50');
    const bangs=[E.b1,E.b2,E.b3];let bk=0;bangs.forEach(b=>{const d=t-b;if(d>=0&&d<0.22)bk=Math.max(bk,1-d/0.22)});
    // 현관문: 흔들리다가 부서지며 열림
    B.fd.rotation.y=t<E.break?0.04*bk*Math.sin(t*90):-1.7*ease((t-E.break)/0.25);
    B.outL.intensity=t>=E.break?3:0;
    // 침실 문: 반쯤 열려 있다가 좀비가 밀고 들어옴 → 나가면서 닫아 줌
    let dA=-1.45;if(t>=E.door2)dA=-1.45-0.1*ease((t-E.door2)/0.35);if(t>=E.close-0.6)dA=-1.55+1.55*ease((t-E.close+0.6)/0.6);B.dg.rotation.y=dA;
    // 좀비
    zPose(Z,t,0);mouthOpen(Z,0);
    const za=at(1,'z1'),ze=endOf(1,'z1');
    if(t<T0){Z.visible=t>=E.break;Z.position.set(-1.6,0,-7.6);Z.rotation.y=0}
    else if(t<TA){Z.visible=true;const k=ease(clamp01((t-T0)/(TA-T0)));const [x,z]=pathAt(path,k);Z.position.set(x,0,z);zPose(Z,t,1.3);const [x2,z2]=pathAt(path,Math.min(1,k+0.03));if(k<0.99)Z.rotation.y=Math.atan2(x2-x,z2-z);else Z.rotation.y=Math.PI/2}
    else if(t<E.turn){Z.visible=true;Z.position.set(0.05,0,-0.6);Z.rotation.y=Math.PI/2}
    else{const k=ease(clamp01((t-E.leave)/(E.close-0.7-E.leave)));const [x,z]=pathAt(exitP,k);Z.position.set(x,0,z);zPose(Z,t,k>0&&k<1?1:0);Z.rotation.y=t<E.leave?Math.PI/2+Math.PI*ease((t-E.turn)/0.25):Math.atan2(-1.6-x,-3.6-z);Z.visible=t<E.close-0.05}
    if(t>=za&&t<ze){mouthOpen(Z,0.6+0.4*Math.abs(Math.sin(t*12)));const u=Z.userData;u.arms[0].rotation.x=-2.2;u.arms[1].rotation.x=-2.3}
    if(t>=TA&&t<E.turn){const u=Z.userData;u.hip.rotation.x=0.35;u.head.rotation.x=0.5;
      if(t>=E.sniff&&t<E.poke1-0.2)u.head.rotation.y=Math.sin(t*14)*0.18;
      let pk=0;for(const k of[E.poke1,E.poke2,E.poke3,E.poke4]){const d=t-k;if(d>-0.12&&d<0.18)pk=Math.max(pk,1-Math.abs(d)/0.15)}pokePose(Z,pk);
      const z2=at(1,'z2');if(t>=z2-0.1&&t<E.poke3-0.1)u.head.rotation.z=0.28+0.45*ease((t-z2+0.1)/0.3);
      const z3=at(1,'z3');if(t>=z3){const k=ease((t-z3)/0.4);u.head.rotation.x=0.5+0.3*k;u.arms.forEach(a=>{a.rotation.x=-1.4+1.2*k})}}
    show(bz,t,E.sniff,E.poke1-0.1);show(bq,t,at(1,'z2'),E.poke3);
    // 주인공: 계속 잠, 찌를 때만 살짝 흔들림, 마지막에 뒤척이며 이불 끌어올림
    let jig=0;for(const k of[E.poke1,E.poke2,E.poke3,E.poke4]){const d=t-k;if(d>=0&&d<0.25)jig=Math.max(jig,Math.sin(d/0.25*Math.PI))}
    H.position.x=0.03*jig;const rk=ease(clamp01((t-E.roll)/0.5));H.rotation.z=0.35*rk;B.U.bl(0.2+0.3*rk);
    H.userData.hip.scale.set(1,1+0.03*Math.sin(t*2),1+0.08*Math.max(0,Math.sin(t*2)));
    updZ(B.zz,t,headW(H),true,0.9);
    let S2=B.sc,Cm;const shk=bk*0.03;
    if(t<TA-0.1){Cm=c1;const k=ease(clamp01((t-E.break)/1.2));c1.position.set(-0.7+shk,1.75,4.6-k*0.4);c1.lookAt(-1.55,1.3,-6.5+k*2.5)}
    else if(t<E.turn){Cm=c2;Z.visible=true;c2.position.set(3.5,1.95,0.45);c2.lookAt(0.55,1.15,-0.9)}
    else{Cm=c1;const k=ease(clamp01((t-E.close-0.3)/2.5));c1.position.set(0.9+k*0.9,1.9+k*0.1,4.6-k*1.6);c1.lookAt(-0.6+k*1.5,1.2-k*0.2,-3.0+k*1.5)}
    cut(fl,t,[E.break,TA-0.1,E.turn].filter(x=>t>=x).pop()??-9);
    vig.style.opacity=t<E.turn?(0.15+0.55*beatPulse(1,t)):0;
    chipPop(chp,t,E.chip);if(t<E.chip||t>=E.turn)chp.style.opacity=0;
    caption(1,t);renderer.render(S2,Cm);
  };
};

// ===== 2. 전국 몽타주(3분할 툭툭) → 좀비 지도 X → '확인된 생존자 0명' → 엎드린 앵커 뉴스 → 평소대로 사는 단지 =====
S[2]=()=>{
  const E=EV(2);const r=rng(513);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xc8ceff,0x403850,1.3));
  const M=[miniRoom(sc,r,-30,{wall:0xe6d6ee}),miniRoom(sc,r,0,{wall:0xd6ecdf,floor:0xa98a6c}),miniRoom(sc,r,30,{wall:0xf2e2cc})];
  const cs=M.map(()=>cam(40,1080/630));
  const ST=studio(r),X=aptBeds(r);const c3=cam(45),c4=cam(42);
  const zmap=new THREE.Scene();zmap.add(new THREE.HemisphereLight(0xc8ceff,0x403850,1.4));const mz=[];for(let i=0;i<5;i++){const z=zm(r);z.position.set(-2.4+i*1.2,0,-1-Math.abs(i-2)*0.4);z.rotation.y=Math.PI;zmap.add(z);mz.push(z)}const c5=cam(45);
  const tags=['Apt 302','Apt 1104','Apt 708'].map((s,i)=>{const d=div('room3',s);d.style.top=(40+i*640)+'px';return d});
  const lines=[630,1270].map(y=>{const d=div('splitline');d.style.top=(y-3)+'px';return d});
  const mp=div('xmap','<h1>Zombie patrol map</h1><div class="gr">'+Array.from({length:25},(_,i)=>`<div class="hs">${101+Math.floor(i/5)*100+(i%5)}<i>✕</i></div>`).join('')+'</div>');
  const xs=[...mp.querySelectorAll('.hs i')];
  const ch=div('chip2','Confirmed survivors: <b>0</b>');ch.style.top='1170px';
  const live=div('live','LIVE');const lt=div('lt','<b>BREAKING</b><span>Zombies: "No one alive here"</span>');
  const fl=div('flash');
  return t=>{
    const TM2=E.map,TV=E.tv,TN=at(2,'n4');
    // 3분할 방
    M.forEach((m,i)=>{const p0=[E.p1,E.p2,E.p3][i];const Z=m.Z;zPose(Z,t,0);
      const lt2=t-p0;if(lt2<-0.3){Z.position.set(m.x0-1.2,0,-2.1);Z.rotation.y=Math.PI/2}
      else if(lt2<0.45){Z.position.set(m.x0+0.05,0,-2.15);Z.rotation.y=0;const u=Z.userData;u.hip.rotation.x=0.35;u.head.rotation.x=0.5;let pk=0;for(const k of[0,0.18]){const d=lt2-k;if(d>-0.1&&d<0.15)pk=1-Math.abs(d)/0.12}pokePose(Z,Math.max(0,pk))}
      else{const k=ease(clamp01((lt2-0.45)/0.8));Z.rotation.y=-Math.PI/2*ease(clamp01((lt2-0.45)/0.2));Z.position.set(m.x0+0.05-k*2.6,0,-2.15);zPose(Z,t,1);Z.userData.head.rotation.x=0.4}
      m.U.p.userData.hip.scale.set(1,1+0.03*Math.sin(t*2+i),1+0.08*Math.max(0,Math.sin(t*2+i)))});
    const hemiT=t<TM2;
    tags.forEach(d=>d.style.opacity=hemiT?1:0);lines.forEach(d=>d.style.opacity=hemiT?1:0);
    // 지도
    const onMap=t>=TM2&&t<TV;mp.style.opacity=onMap?1:0;mp.style.transform=`scale(${onMap?0.9+0.1*pop((t-TM2)/0.3):1})`;
    xs.forEach((x,i)=>{const t0=TM2+0.12+i*0.035;x.style.opacity=t>=t0?1:0;x.style.transform=`scale(${t>=t0?pop((t-t0)/0.18)*1:0})`});
    chipPop(ch,t,E.chip);if(t<E.chip||t>=TV)ch.style.opacity=0;
    mz.forEach((z,i)=>{zPose(z,t,0);z.userData.head.rotation.x=-0.3;z.userData.head.rotation.z=Math.sin(t*1.5+i)*0.2});
    // 뉴스
    live.style.opacity=(t>=TV&&t<TN)?1:0;lt.style.opacity=(t>=TV&&t<TN)?1:0;lt.style.transform=`translateX(${t>=TV?(1-ease((t-TV-0.1)/0.3))*-900:-900}px)`;
    ST.A.userData.head.rotation.x=Math.sin(t*6)*0.04*(t>=at(2,'k1')&&t<endOf(2,'k1')?1:0);
    updBeds(X,t,{breath:q=>0.2*Math.sin(t*1.4+q.k)});X.rooms.forEach(q=>{eyeOpen(q.p,q.k%2?0.12:0.55);q.p.userData.arms[1].rotation.x=q.k%2?-0.95:-2.25});
    renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);
    if(t<TM2){setSky('#1a1830','#1a1830');renderer.setScissorTest(true);
      M.forEach((m,i)=>{const y0=H-(i+1)*640+(i==2?0:0);const hh=i==2?640:630;const c=cs[i];c.aspect=1080/hh;c.updateProjectionMatrix();c.position.set(m.x0+1.3,2.1,2.8);c.lookAt(m.x0+0.3,0.95,-1.3);
        renderer.setViewport(0,H-(i*640)-hh,W,hh);renderer.setScissor(0,H-(i*640)-hh,W,hh);renderer.render(sc,c)});
      renderer.setScissorTest(false);renderer.setViewport(0,0,W,H)}
    else if(t<TV){setSky('#2a2540','#4a4070');c5.position.set(0,1.6,3.2);c5.lookAt(0,2.4,-2);renderer.render(zmap,c5)}
    else if(t<TN){setSky('#0e1430','#0e1430');const k=ease(clamp01((t-TV)/3));c3.position.set(0,1.9,4.2-k*0.6);c3.lookAt(0,1.45,-0.6);renderer.render(ST.sc,c3)}
    else{setSky('#bfe0ff','#f2f8ff');const k=ease(clamp01((t-TN)/4));c4.position.set(-2+k*4,X.Ht/2+0.4,21-k*2);c4.lookAt(-1+k*2,X.Ht/2-0.4,-1);renderer.render(X.sc,c4)}
    cut(fl,t,[TM2,TV,TN].filter(x=>t>=x).pop()??-9);
    caption(2,t);
  };
};

// ===== 3. 외출 금지 21일째 텅 빈 냉장고 → 현관 멍 → '딱 장만' → 거리에서 좀비에게 쫓김 → 마트 침구 코너에 몸을 던짐 → 또 죽은 줄 앎 → 이 침대 좋다 → 침대마다 ISFP =====
S[3]=()=>{
  const E=EV(3);const r=rng(614);
  const K=kitchen(r),N=entry(r),Q=streetMart(r),Bd=bedding(r);
  const c1=cam(48),c2=cam(48),c3=cam(46),c4=cam(42);
  const fl=div('flash');const vig=div('vig');
  const k1=div('chip2','Lockdown <b>day 21</b>');k1.style.top='300px';
  const k2=div('chip2','Delivery app opened and closed: <b>0x</b>');k2.style.top='410px';const k2s=div('sub','(the driver is asleep too)');k2s.style.top='510px';
  const k3=div('chip2','Waiting at the door: <b>1h 12m</b>');k3.style.top='300px';
  const k4=div('chip2','Vital signs: <b>none</b>');k4.style.top='300px';
  const k5=div('chip2','Entered the store <b>312</b> · Left <b>0</b>');k5.style.top='300px';
  const bz=bubZ(Bd.Z,'?',{size:0.0026,y:2.35});
  const hb=sprinkleHearts(Bd.sc,4,r,{x:0,z:1.2,w:1.2,col:'#ff9fc0',size:0.004});
  const runner=Bd.runner,HU=Bd.H;const hp=new THREE.Vector3(0,0.71,1.35);
  return t=>{
    const TD=E.door,TST=E.street,TM=E.mart,TDV=E.dive;
    // 부엌
    K.fdg.rotation.y=-1.5*ease((t-0.05)/0.3);const u=K.H.userData;standPose(K.H);u.head.rotation.x=0.1;
    if(t>=E.app){phoneUp(K.H,1,ease((t-E.app)/0.2))}
    const cnt=Math.round(1+47*ease(clamp01((t-E.app)/0.7)));k2.innerHTML=`Delivery app opened and closed: <b>${cnt}x</b>`;
    // 현관
    const NH=N.H;
    if(t<E.out){sitPose(NH);NH.position.set(0,0.0,-0.25);NH.rotation.y=0;NH.userData.head.rotation.x=0.15;N.dgp.rotation.y=0}
    else{const k=ease(clamp01((t-E.out)/0.4));standPose(NH);NH.rotation.y=Math.PI*k;NH.position.set(0,0.2*(1-k),-0.3-1.5*clamp01((t-E.out-0.4)/0.8));if(t>E.out+0.4)walkPose(NH,t*8,0.5);N.dgp.rotation.y=-1.4*ease((t-E.out-0.2)/0.3)}
    // 거리
    const H=Q.H;let hx;
    if(t<E.run){const k=clamp01((t-TST)/(E.run-TST));hx=-6+k*3.2;walkPose(H,t*5,0.35);H.userData.hip.rotation.x=0.15}
    else{const k=clamp01((t-E.run)/(TM-E.run));hx=-2.8+k*14;walkPose(H,t*13,0.8);H.userData.hip.rotation.x=0.25;armUp(H,0,0.6);armUp(H,1,0.6)}
    H.position.x=hx;
    Q.zs.forEach((q,i)=>{const z=q.z;if(z===Q.Zc)return;zPose(z,t,0.6);z.position.x=q.x0+Math.sin(t*0.4+i)*0.4});
    const Zc=Q.Zc;zPose(Zc,t,0);
    if(t<E.spot){Zc.rotation.y=Math.PI*0.9;Zc.position.set(-8.5,0,0.8)}
    else if(t<E.run){Zc.position.set(-8.5,0,0.8);Zc.rotation.y=Math.PI*0.9-(Math.PI*0.9-Math.PI/2)*ease((t-E.spot)/0.25);const za=at(3,'z1');if(t>=za){mouthOpen(Zc,0.6+0.4*Math.abs(Math.sin(t*12)));Zc.userData.arms[0].rotation.x=-2.2;Zc.userData.arms[1].rotation.x=-2.3}}
    else{const k=clamp01((t-E.run)/(TM-E.run));Zc.position.set(-8.5+k*16,0,0.8-k*2.6);Zc.rotation.y=Math.PI/2;zPose(Zc,t,1.6);mouthOpen(Zc,0.5)}
    // 마트 침구 코너
    const Z=Bd.Z;zPose(Z,t,0);
    if(t<TDV){const k=clamp01((t-TM)/(TDV-TM));runner.visible=true;HU.p.visible=false;standPose(runner);walkPose(runner,t*13,0.8);runner.position.set(-5+k*4.7,0,4.6);runner.rotation.y=Math.PI/2;
      runner.rotation.x=0;if(k>0.75){const d=(k-0.75)/0.25;runner.rotation.x=-1.3*d;runner.position.y=0.12+Math.sin(d*Math.PI)*0.5}}
    else{runner.visible=false;HU.p.visible=true}
    const za2=E.arrive;
    if(t<za2-0.6){Z.position.set(-5,0,2.6);Z.visible=t>=TM+0.4}
    else if(t<za2){const k=ease((t-za2+0.6)/0.6);Z.position.set(-5+k*4.1,0,2.6-k*0.9);zPose(Z,t,1.4);Z.rotation.y=Math.PI/2;Z.visible=true}
    else if(t<E.leave){Z.position.set(-0.9,0,1.7);Z.rotation.y=Math.PI/2;const uz=Z.userData;uz.hip.rotation.x=0.35;uz.head.rotation.x=0.5;let pk=0;for(const k of[E.poke1,E.poke2]){const d=t-k;if(d>-0.12&&d<0.18)pk=Math.max(pk,1-Math.abs(d)/0.15)}pokePose(Z,pk);
      const z4=at(3,'z4');if(t>=z4){const k=ease((t-z4)/0.4);uz.head.rotation.x=0.5+0.3*k;uz.arms.forEach(a=>a.rotation.x=-1.4+1.2*k)}}
    else{const k=ease(clamp01((t-E.leave)/1.4));Z.rotation.y=-Math.PI/2;Z.position.set(-0.9-k*4,0,1.7+k*0.6);zPose(Z,t,1);Z.visible=k<1}
    show(bz,t,E.poke2,at(3,'z4'));
    const P=HU.p;let jig=0;for(const k of[E.poke1,E.poke2]){const d=t-k;if(d>=0&&d<0.25)jig=Math.max(jig,Math.sin(d/0.25*Math.PI))}
    const h5=at(3,'h5');P.position.x=0.03*jig;eyeOpen(P,t<at(3,'h4')?0.12:t<h5?0.4:0.12);setFace(P,t>=h5);
    const rk=ease(clamp01((t-h5)/0.5));HU.U.bl(0.0+0.5*rk);P.rotation.z=0.25*rk;
    updHearts(hb,t,h5+0.3,1.2,1.2);hb.forEach(q=>q.h.visible=t>h5+0.3&&t<E.pull+0.6);
    Bd.units.forEach((q,i)=>{if(!q.isH)q.p.userData.hip.scale.set(1,1+0.03*Math.sin(t*2+i),1+0.06*Math.max(0,Math.sin(t*2+i)))});
    // 카메라
    let S2,Cm;
    if(t<TD){S2=K.sc;Cm=c1;const k=ease(t/TD);c1.position.set(1.6,1.85,4.3-k*0.4);c1.lookAt(-0.1,1.1,-0.6)}
    else if(t<TST){S2=N.sc;Cm=c2;const k=ease(clamp01((t-TD)/(TST-TD)));c2.position.set(0.5,1.45,3.4-k*0.4);c2.lookAt(0,1.0,-0.8)}
    else if(t<TM){S2=Q.sc;Cm=c3;c3.position.set(hx+1.2,2.0,9.0);c3.lookAt(hx+1.0,1.3,-1.5)}
    else if(t<E.pull){S2=Bd.sc;Cm=c4;const hw=headW(HU.p);
      if(t<at(3,'h4')-0.2){c4.position.set(-2.4,2.6,10.5);c4.lookAt(-1.4,0.9,2.6)}
      else{const k=ease(clamp01((t-at(3,'h4')+0.2)/0.4));c4.position.set(1.3-k*0.2,1.85,hw.z+2.0);c4.lookAt(hw.x-0.1,hw.y-0.05,hw.z)}}
    else{S2=Bd.sc;Cm=c4;const k=ease(clamp01((t-E.pull)/2.2));const hw=headW(HU.p);c4.position.set(1.1+k*0.4,1.85+k*9.5,hw.z+2.0+k*7);c4.lookAt(hw.x*(1-k),hw.y*(1-k)+0.0,hw.z-k*7.5)}
    setSky(t<TST?'#f6efe8':t<TM?'#d8d4ea':'#fbf6ee',t<TST?'#fff8f0':'#f2eef8');
    cut(fl,t,[TD,TST,TM,at(3,'h4')-0.2].filter(x=>t>=x).pop()??-9);
    vig.style.opacity=(t>=TST&&t<E.leave)?(0.15+0.5*beatPulse(3,t)):0;
    chipPop(k1,t,E.chip1);if(t>=TD)k1.style.opacity=0;
    chipPop(k2,t,E.chip2);popEl(k2s,t,E.chip2+0.2,'translateX(-50%)');if(t<E.chip2||t>=TD){k2.style.opacity=0;k2s.style.opacity=0}
    chipPop(k3,t,E.chip3);if(t<E.chip3||t>=TST)k3.style.opacity=0;
    chipPop(k4,t,E.chip4);if(t<E.chip4||t>=E.leave)k4.style.opacity=0;
    chipPop(k5,t,E.chip5);if(t<E.chip5)k5.style.opacity=0;
    caption(3,t);renderer.render(S2,Cm);
  };
};

// ===== 4. 1년 후: '산 사람 없음. 철수.' 국경 밖으로 떠나는 좀비 → 확성기 차 '사태 종료' → '…아.' → 외출 금지 해제 문자 → 정적 → 전국 동시 실망의 한숨 → 연장 국민청원 =====
S[4]=()=>{
  const E=EV(4);const r=rng(715);
  const Bo=border(r),Mc=megaCar(r),X=aptBeds(r),B4=bedroom(r,{day:true});B4.Z.visible=false;B4.zz.forEach(z=>z.visible=false);eyeOpen(B4.H,0.55);
  const c1=cam(48),c2=cam(48),c3=cam(42),c0=cam(48);
  const yr=card('1 YEAR LATER');const fl=div('flash');
  const al=div('alertb','<div class="h"><i>EMERGENCY ALERT</i> now</div><div class="m">The zombie crisis is over.<br>The lockdown is lifted.</div>');
  const pt=div('pet','<div class="screen"><div class="hd">Online Petition</div><h2 class="ttl"></h2><div class="tx">The zombies are gone,<br>but we are not mentally<br>ready to go out yet…<br>just a little longer…</div><div class="cnt">Signed<b>0</b></div><div class="btn">Sign</div></div>');
  const ttl=pt.querySelector('.ttl'),cn=pt.querySelector('.cnt b');
  const ch=div('chip2','Petition signatures: <b>51 million</b>');ch.style.top='120px';
  const e1=div('endt1 out','Which type is next?'),e2=div('endt2 out','Tell us in the comments');
  const TT='Please extend the lockdown';
  return t=>{
    const TCAR=E.car,TH6=at(4,'h6'),TAL=E.alert,TSG=E.sigh,TP=E.pet,TE=E.end;
    yr.style.opacity=t<0.6?1:clamp01(1-(t-0.6)/0.1);
    Bo.zs.forEach((q,i)=>{zPose(q.z,t,1);q.z.position.z=q.z0-t*1.1;q.z.userData.head.rotation.z=0.1;q.z.userData.arms.forEach(a=>a.rotation.x=-0.2)});
    {const u=Bo.lead.userData;u.arms[1].rotation.x=-2.2}
    const ck=clamp01((t-TCAR)/(TH6-0.3-TCAR));Mc.car.position.set(-9+ck*14,0,0.3);
    const ring=t>=at(4,'m1')&&t<endOf(4,'m1');Mc.rings.forEach((m,i)=>{const ph=((t*1.6+i/3)%1);m.visible=ring;m.position.set(Mc.car.position.x-1.5-ph*1.2,1.75,0.3);m.scale.setScalar(1+ph*2);m.material.opacity=1-ph});
    // 단면: 실망의 한숨
    const sad=t>=TSG;const br=q=>sad?Math.max(0,Math.sin(clamp01((t-TSG-q.k*0.03)/1.2)*Math.PI)):0.15*Math.sin(t*1.4+q.k);
    updBeds(X,t,{breath:br});X.zs.forEach(q=>q.z.visible=false);
    X.hemi.intensity=sad?1.55-0.45*ease((t-TSG)/0.6):1.55;
    X.rooms.forEach(q=>{scaleBubble(q.b2,(t>=TSG+q.k*0.04&&t<TP)?pop((t-TSG-q.k*0.04)/0.25):0);scaleBubble(q.b,0);updHearts(q.hs,t,999,0);eyeOpen(q.p,0.5);
      setFace(q.p,!sad);q.p.userData.arms[1].rotation.x=-2.25});
    // 청원 타이핑
    const n=Math.round(TT.length*clamp01((t-TP)/0.8));ttl.textContent=TT.slice(0,n);
    const c=Math.round(51000000*ease(clamp01((t-TP-0.7)/0.8)));cn.textContent=c.toLocaleString('en-US');
    pt.style.opacity=(t>=TP&&t<TE)?1:0;pt.style.transform=`translateY(${t>=TP?(1-ease((t-TP)/0.3))*300:300}px)`;
    let S2,Cm;
    if(t<TCAR){S2=Bo.sc;Cm=c1;setSky('#bfe0ff','#f2f8ff');const k=ease(clamp01((t-0.6)/1.4));c1.position.set(1.2,2.0,4.5-k*0.6);c1.lookAt(0,1.8,-12)}
    else if(t<TH6-0.3){S2=Mc.sc;Cm=c2;setSky('#bfe0ff','#f2f8ff');const cx=Mc.car.position.x;c2.position.set(cx*0.6,2.6,11);c2.lookAt(cx*0.8,1.6,0)}
    else if(t<TSG-0.15){S2=B4.sc;Cm=c0;setSky('#f6e6dc','#fff6ec');const k=ease(clamp01((t-TH6+0.3)/2));c0.position.set(2.9-k*0.3,1.75-k*0.1,0.3-k*0.2);c0.lookAt(1.0,1.0,-1.0);
      setFace(B4.H,false);const u=B4.H.userData;u.head.rotation.y=t>=TAL?-0.25*ease((t-TAL)/0.3):0}
    else{S2=X.sc;Cm=c3;setSky(sad?'#cfd6e2':'#f6e6dc',sad?'#e8ecf2':'#fff6ec');const hp=headW(X.H.p);
      const close=[hp.x+0.25,hp.y+0.45,hp.z+1.35],wide=[0,X.Ht/2+0.3,23.5];
      const k=0;const pos=wide.map((v,i)=>v+(close[i]-v)*k);c3.position.set(...pos);
      const la=[0,X.Ht/2+0.1,-1].map((v,i)=>v+([hp.x+0.4,hp.y-0.1,hp.z][i]-v)*k);c3.lookAt(...la)}
    cut(fl,t,[0.6,TCAR,TH6-0.3,TSG-0.15].filter(x=>t>=x).pop()??-9);
    const ak=t<TAL?0:t<TSG-0.2?ease((t-TAL)/0.25):1-ease((t-TSG+0.2)/0.2);al.style.transform=`translateY(${(ak-1)*320}px)`;al.style.opacity=ak;
    chipPop(ch,t,E.chip);if(t<E.chip||t>=TE)ch.style.opacity=0;
    const eo=t>=TE;popEl(e1,t,TE);popEl(e2,t,TE+0.2);if(!eo){e1.style.opacity=0;e2.style.opacity=0}
    if(!eo)caption(4,t);else{const cc=ui.querySelector('.cap');if(cc)cc.style.opacity=0}
    renderer.render(S2,Cm);
  };
};
function pathAt(pts,k){let L=0;const seg=[];for(let i=0;i<pts.length-1;i++){const d=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(d);L+=d}
  let s=clamp01(k)*L;for(let i=0;i<seg.length;i++){if(s<=seg[i]||i==seg.length-1){const u=seg[i]?Math.min(1,s/seg[i]):0;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]}s-=seg[i]}}

let curUpd=null,cur=-1;
window.renderFrame=(si,t)=>{if(si!==cur){ui.innerHTML='';renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);curUpd=S[si]();cur=si}curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
