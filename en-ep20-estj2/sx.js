// ---------- #020 ESTJ 2탄 추가 부품 ----------
// 말하는 입(대사 음량 곡선으로 열고 닫음)
function talkMouth(p){const m=new THREE.Mesh(new THREE.SphereGeometry(0.04,16,10),basic(0x7a2a3a));m.scale.set(1,0.25,0.4);m.position.set(0,0.16,0.235);p.userData.head.add(m);p.userData.tm=m;return m}
function talk(p,k){const m=p.userData.tm;if(!m)return;m.scale.y=0.25+Math.min(1,k)*1.1}
// 가리키기 포즈(오른팔 앞으로)
function pointPose(p,k=1,side=1){const a=p.userData.arms[side];a.rotation.x=-1.5*k;a.rotation.z=(side?-0.1:0.1)*k}
// 깃발(손에 쥐는 깃대 + 삼각기) — 팔(arms[i])에 붙임, 팔을 들면 위로 섬
function makeFlag(col,text){const g=new THREE.Group();
  const pole=cyl(0.018,0.018,1.15,0xd9d9d9,0,-0.425,0,g,6);
  const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(0.46,-0.15);sh.lineTo(0,-0.32);sh.lineTo(0,0);
  let mat;
  if(text){if(typeof col==='number')col='#'+col.toString(16).padStart(6,'0');const c=document.createElement('canvas');c.width=256;c.height=180;const x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,256,180);x.translate(256,0);x.scale(-1,1);x.font=`900 44px ${FONT}`;x.fillStyle='#fff';x.textAlign='left';x.textBaseline='middle';x.fillText(text,8,90);
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;mat=new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide})}
  else mat=new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide});
  const geo=new THREE.ShapeGeometry(sh);
  if(text){const uv=geo.attributes.uv,pos=geo.attributes.position;for(let i=0;i<uv.count;i++){uv.setXY(i,pos.getX(i)/0.46,1+pos.getY(i)/0.32)}}
  const f=new THREE.Mesh(geo,mat);const fg=new THREE.Group();fg.add(f);fg.position.set(0.0,-1.0,0);fg.rotation.z=Math.PI;g.add(fg);
  // 깃대 꼭대기 공
  sph(0.035,0xffd84d,0,-1.02,0,g,true);
  g.userData.cloth=fg;g.position.set(0,-0.6,0.0);return g}
function waveFlag(fl,t,ph=0){fl.userData.cloth.rotation.y=Math.sin(t*7+ph)*0.45}
// 모자(챙 모자)
function capHat(p,col){const h=p.userData.head;const c=new THREE.Mesh(new THREE.SphereGeometry(0.272,40,20,0,Math.PI*2,0,Math.PI*0.42),smooth(col));c.position.y=0.27;h.add(c);
  const br=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.025,24,1,false,-Math.PI/2,Math.PI),smooth(col));br.position.set(0,0.33,0.14);br.rotation.x=0.12;br.scale.z=1.1;h.add(br);return c}
function glasses(p,col=0x333333){const h=p.userData.head;for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.TorusGeometry(0.055,0.01,8,20),basic(col));r.position.set(s*0.09,0.25,0.25);h.add(r)}
  const br=box(0.06,0.01,0.01,col,0,0.255,0.25,h);return br}
function grayHair(p,col=0xc9c9c9){p.userData.head.children[1].material=smooth(col)}
function vest(p,col){const b=p.userData.hip.children[0];const v=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.5,0.35),lamb(col));v.position.set(0,0.38,0);p.userData.hip.add(v);return v}
function apron(p,col=0xffffff){const a=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.75,0.02),lamb(col));a.position.set(0,0.05,0.17);p.userData.hip.add(a);return a}
function bib(p,col,num){const t=canvasTex(128,128,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);txt(x,String(num),w/2,h/2+4,70,'#fff')});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.4),new THREE.MeshBasicMaterial({map:t}));m.position.set(0,0.36,0.165);p.userData.hip.add(m);
  const back=m.clone();back.position.z=-0.165;back.rotation.y=Math.PI;p.userData.hip.add(back);return m}
function sweatOn(p){const d=sweatDrop();d.position.set(0.24,0.4,0.15);p.userData.head.add(d);d.visible=false;return d}
function sweatUpd(d,t,t0){d.visible=t>t0;if(!d.visible)return;const k=((t-t0)*0.9)%1;d.position.y=0.42-k*0.15;d.scale.set(0.8,1.3,0.8).multiplyScalar(0.6+0.6*Math.min(1,(t-t0)*4))}
function cardEl(html,top){const e=el(html);if(top!=null)e.style.top=top+'px';return e}
// 여러 줄 말풍선
function makeBubbleML(lines,o={}){const fs=o.fs||60,bg=o.bg||'#fff',fg=o.fg||'#2b2b3a';
  const c=document.createElement('canvas'),ctx=c.getContext('2d');ctx.font=`900 ${fs}px ${FONT}`;const tw=Math.max(...lines.map(l=>ctx.measureText(l).width));
  const pad=fs*0.6,lh=fs*1.25,h=lh*lines.length+fs*0.55,tail=fs*0.32;c.width=Math.ceil(tw+pad*2)+8;c.height=Math.ceil(h+tail)+8;ctx.translate(4,4);
  const w=c.width-8;ctx.fillStyle='rgba(0,0,0,0.18)';rr(ctx,0,4,w,h,fs*0.6);ctx.fill();ctx.fillStyle=bg;rr(ctx,0,0,w,h,fs*0.6);ctx.fill();
  ctx.beginPath();ctx.moveTo(w/2-tail*0.8,h-2);ctx.lineTo(w/2,h+tail);ctx.lineTo(w/2+tail*0.8,h-2);ctx.fill();
  ctx.font=`900 ${fs}px ${FONT}`;ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,i)=>ctx.fillText(l,w/2,fs*0.28+lh*(i+0.5)+fs*0.04));
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,depthTest:false}));s.renderOrder=10;const k=o.size||0.004;s.scale.set(c.width*k,c.height*k,1);s.center.set(0.5,0);s.userData.base=[c.width*k,c.height*k];return s}
