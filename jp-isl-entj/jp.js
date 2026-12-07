// ---------- 일본 거리 소품 (자판기·전봇대+전선·간판·표찰) ----------
const _sh=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.16,depthWrite:false});
function vending(scene,x,z,ry=0,body=0xe23b3b){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.9,1.8,0.7),lamb(body));b.position.y=0.9;g.add(b);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.8),new THREE.MeshBasicMaterial({map:canvasTex(140,160,(c,w,h)=>{c.fillStyle='#eef6ff';c.fillRect(0,0,w,h);const cs=['#ff6b6b','#ffd84d','#6bc5ff','#7be38a','#c58bff'];
    for(let j=0;j<3;j++)for(let i=0;i<5;i++){c.fillStyle=cs[(i+j)%5];c.fillRect(8+i*26,10+j*50,16,32);c.fillStyle='#333';c.fillRect(8+i*26,46+j*50,16,4)}})}));f.position.set(0,1.25,0.351);g.add(f);
  const gl=new THREE.PointLight(0xdff0ff,1.4,3.2,1.6);gl.position.set(0,1.3,0.9);g.add(gl);
  const sl=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.14,0.02),lamb(0x222222));sl.position.set(0,0.35,0.36);g.add(sl);g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);
  const s=new THREE.Mesh(new THREE.CircleGeometry(1,20),_sh);s.rotation.x=-Math.PI/2;s.scale.set(0.6,0.45,1);s.position.set(x,0.012,z);scene.add(s);return g}
function shopSign(scene,text,x,y,z,w,bg,fg,h=0.38,fs=60){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:canvasTex(Math.round(w*240),Math.round(h*240),(c,W2,H2)=>{c.fillStyle=bg;rr(c,0,0,W2,H2,18);c.fill();c.fillStyle=fg;c.font=`900 ${fs}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W2/2,H2/2+3)})}));m.position.set(x,y,z);scene.add(m);return m}
// 전봇대: 기둥 + 가로대 + 변압기 통 + 전선(처짐)
function utilityPole(scene,x,z,h=6.2){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.12,h,8),lamb(0x8a8378));p.position.y=h/2;g.add(p);
  for(const [yy,w] of [[h-0.35,1.5],[h-0.9,1.1]]){const a=new THREE.Mesh(new THREE.BoxGeometry(w,0.07,0.07),lamb(0x6c665c));a.position.y=yy;g.add(a)}
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.55,12),lamb(0x9aa3a8));tr.position.set(0.28,h-1.5,0);g.add(tr);
  g.position.set(x,0,z);scene.add(g);return g}
function wires(scene,x,z0,z1,h=6.2,n=3){for(let k=0;k<n;k++){const dx=(k-1)*0.45,y0=h-0.35-(k===1?0.55:0);const pts=[];for(let i=0;i<=16;i++){const t=i/16;pts.push(new THREE.Vector3(x+dx,y0-Math.sin(t*Math.PI)*0.4,z0+(z1-z0)*t))}
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x14141c})))}}
function nameplate(scene,text,x,y,z){const m=new THREE.Mesh(new THREE.PlaneGeometry(0.16,0.34),new THREE.MeshBasicMaterial({map:canvasTex(64,136,(c,w,h)=>{c.fillStyle='#f4ecd8';c.fillRect(0,0,w,h);c.strokeStyle='#8a7a5a';c.lineWidth=4;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#222';c.font=`900 44px ${FONT}`;c.textAlign='center';c.textBaseline='middle';[...text].forEach((ch,i)=>c.fillText(ch,w/2,h/2+(i-(text.length-1)/2)*50))})}));m.position.set(x,y,z);scene.add(m);return m}
function menuBoard(scene,x,y,z){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.0),new THREE.MeshBasicMaterial({map:canvasTex(300,400,(c,w,h)=>{c.fillStyle='#2f3b34';rr(c,0,0,w,h,14);c.fill();c.strokeStyle='#caa46a';c.lineWidth=8;c.strokeRect(10,10,w-20,h-20);
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`900 36px ${FONT}`;c.fillText('本日のおすすめ',w/2,58);c.font=`900 32px ${FONT}`;c.fillStyle='#ffe9a8';
  ['ナポリタン','クリームソーダ','たまごサンド','プリン'].forEach((t,i)=>c.fillText(t,w/2,125+i*62))})}));m.position.set(x,y,z);scene.add(m);return m}
