// ---------- #020 ESTJ 본편 2탄 공용 ----------
const S=[];
renderer.setClearColor(0x000000,0);
function hairColor(p){return p.userData.head.children[1].material.color.getHex()}
function mkWoman(r,o={}){const p=makePerson(r,o);const h=p.userData.head;const hc=o.hair??hairColor(p);
  h.children[1].material=smooth(hc);
  if(!o.noBob){const bk=new THREE.Mesh(new THREE.SphereGeometry(0.268,40,24,Math.PI*0.75,Math.PI*1.5,0,Math.PI*0.72),smooth(hc));bk.position.y=0.25;bk.scale.set(1.04,1.18,1.04);h.add(bk);}
  p.userData.hip.children[0].scale.x=0.9;return p}
function mkP(r,i,o={}){return i%2?mkWoman(r,o):makePerson(r,o)}
function smileMouth(p){const m=new THREE.Mesh(new THREE.TorusGeometry(0.035,0.011,8,16,Math.PI),basic(0xc0506a));m.rotation.z=Math.PI;m.position.set(0,0.165,0.245);p.userData.head.add(m);p.userData.smile=m;return m}
function flatMouth(p){const m=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.014,0.01),basic(0x8a3a4a));m.position.set(0,0.16,0.245);p.userData.head.add(m);return m}
function crossArms(p){const u=p.userData;u.arms[0].rotation.set(-1.35,0,0.95);u.arms[1].rotation.set(-1.35,0,-0.95)}
function holdPose(p){p.userData.arms.forEach((a,i)=>{a.rotation.x=-1.05;a.rotation.z=i?-0.25:0.25})}
function canvasPlane(w,h,px,draw){const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(h*px);const ctx=c.getContext('2d');
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));
  m.userData.redraw=(...a)=>{ctx.clearRect(0,0,c.width,c.height);draw(ctx,c.width,c.height,...a);t.needsUpdate=true};m.userData.redraw();return m}
function floorPlane(scene,col,w=60,d=60){const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),lamb(col));f.rotation.x=-Math.PI/2;scene.add(f);return f}
function wallBox(scene,col,z,w=30,h=8){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.2),lamb(col));m.position.set(0,h/2,z);scene.add(m);return m}
function sweatDrop(){const d=new THREE.Mesh(new THREE.SphereGeometry(0.05,12,10),new THREE.MeshBasicMaterial({color:0x8fd3ff}));d.scale.set(0.8,1.3,0.8);return d}
function box(w,h,d,c,x=0,y=0,z=0,par){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lamb(c));m.position.set(x,y,z);if(par)par.add(m);return m}
function cyl(rt,rb,h,c,x=0,y=0,z=0,par,seg=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),lamb(c));m.position.set(x,y,z);if(par)par.add(m);return m}
function sph(r,c,x=0,y=0,z=0,par,sm){const m=new THREE.Mesh(new THREE.SphereGeometry(r,sm?24:10,sm?18:8),sm?smooth(c):lamb(c));m.position.set(x,y,z);if(par)par.add(m);return m}
// 글자 쓴 판(간판·메뉴판) — 카메라를 보는 면에만 글씨
function signBoard(w,h,draw,px=160){return canvasPlane(w,h,px,draw)}
function txt(x,s,X,Y,f,col,al='center'){x.font=`900 ${f}px ${FONT}`;x.fillStyle=col;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,Y)}
// 의자·테이블
function chair(par,x,z,ry,col=0x8a5a3c){const g=new THREE.Group();box(0.5,0.06,0.5,col,0,0.46,0,g);for(const a of[-0.2,0.2])for(const b of[-0.2,0.2])box(0.05,0.46,0.05,col,a,0.23,b,g);
  box(0.5,0.55,0.05,col,0,0.75,-0.23,g);g.position.set(x,0,z);g.rotation.y=ry;par.add(g);return g}
function roundTable(par,x,z,top=0xf1e4cf,leg=0x5a4636,r=0.5,h=0.74){const g=new THREE.Group();cyl(r,r,0.05,top,0,h,0,g,24);cyl(0.05,0.05,h,leg,0,h/2,0,g);cyl(0.28,0.3,0.04,leg,0,0.02,0,g,16);g.position.set(x,0,z);par.add(g);return g}
// 앉은 포즈(의자 높이 맞춤)
function seat(p){const u=p.userData;u.hip.position.y=0.5;u.legs.forEach(l=>l.rotation.x=-Math.PI/2);u.arms.forEach(a=>{a.rotation.x=-0.7;a.rotation.z=0})}
function eyesClosed(p,on){p.userData.head.children.filter(c=>c.geometry&&c.geometry.parameters&&c.geometry.parameters.width===0.05).forEach(e=>e.scale.y=on?0.25:1)}
function lookAtY(p,x,z){const dx=x-p.position.x,dz=z-p.position.z;return Math.atan2(dx,dz)}
function flash(t,t0,d=0.25){let f=ui.querySelector('.flash');if(!f){f=el('<div class="flash"></div>')}f.style.opacity=t>=t0&&t<t0+d?(1-(t-t0)/d)*0.9:0}
// 김 모락모락
function steam(par,n,x,y,z,r){const a=[];for(let i=0;i<n;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.6}));par.add(s);a.push({s,ph:r(),x:x+(r()-0.5)*0.4,z:z+(r()-0.5)*0.2})}
  return t=>a.forEach(q=>{const lt=(t*0.6+q.ph)%1;q.s.position.set(q.x+Math.sin(lt*6+q.ph*9)*0.06,y+lt*0.9,q.z);q.s.scale.setScalar(0.6+lt*1.4);q.s.material.opacity=0.35*(1-lt)})}
function laptop(par,scr=0x9fd4ff){const g=new THREE.Group();box(0.42,0.025,0.3,0x9aa3ad,0,0,0,g);const lid=new THREE.Group();lid.position.set(0,0.012,-0.15);g.add(lid);
  box(0.42,0.3,0.02,0x9aa3ad,0,0.15,0,lid);const s=new THREE.Mesh(new THREE.PlaneGeometry(0.37,0.25),basic(scr));s.position.set(0,0.15,0.012);lid.add(s);g.userData.lid=lid;g.userData.scr=s;par.add(g);return g}
function nameTag(text,o={}){return labelSprite(text,{bg:o.bg||'#ffffff',fg:o.fg||'#333',fs:o.fs||56,size:o.size||0.004,r:o.r??16})}
