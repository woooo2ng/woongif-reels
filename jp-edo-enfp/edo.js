// ===== 江戸時代編(ENFP) 전용 부품: jp-edo-isfp/edo.js에서 가져옴 =====
const WOOD=0x8a5a38,WOOD2=0x6a4228;
function andon(scene,x,y,z,s=1){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.62,0.4),basic(0xffe2a6));p.position.y=0.42;g.add(p);const w=lamb(0x4a2e22);for(const a of[-1,1])for(const b of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.045,0.85,0.045),w);l.position.set(a*0.21,0.42,b*0.21);g.add(l)}
  for(const q of[0.1,0.42,0.74])for(const a of[-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.025,0.03),w);m.position.set(0,q,a*0.21);g.add(m);const n=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.025,0.42),w);n.position.set(a*0.21,q,0);g.add(n)}
  g.position.set(x,y,z);g.scale.setScalar(s);scene.add(g);return g}
const TATA=canvasTex(1024,1024,(x,w,h)=>{x.fillStyle='#cfc48a';x.fillRect(0,0,w,h);for(let i=0;i<256;i++){x.fillStyle=i%2?'rgba(120,120,50,.10)':'rgba(255,250,200,.12)';x.fillRect(0,i*4,w,2)}
  x.fillStyle='rgba(190,200,120,.25)';x.fillRect(0,512,512,512);x.fillStyle='rgba(150,130,60,.35)';x.fillRect(0,0,6,512);x.fillRect(w-6,0,6,512);x.fillRect(506,512,12,512);
  x.fillStyle='#3d5a4a';for(const y of[0,488,512,1000])x.fillRect(0,y,w,24);x.fillStyle='#c9b25a';for(const y of[11,499,523,1011])for(let i=0;i<32;i++)x.fillRect(i*32+12,y,8,3)});
function tatami(scene,w,d,y=0,z=0,x=0){const T=TATA.clone();T.needsUpdate=true;T.wrapS=T.wrapT=THREE.RepeatWrapping;T.repeat.set(w/2.2,d/2.2);T.anisotropy=8;const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:T}));f.rotation.x=-Math.PI/2;f.position.set(x,y,z);scene.add(f);return f}
function gold(x,w,h){x.fillStyle='#e6bd58';x.fillRect(0,0,w,h);for(let i=0;i<w/64;i++)for(let j=0;j<h/64;j++){x.fillStyle=`rgba(${(i*7+j*13)%3?'255,235,160':'190,130,40'},${0.05+((i*31+j*17)%5)*0.025})`;x.fillRect(i*64,j*64,63,63)}}
function pine(x,cx,cy,s){x.fillStyle='#2f6a4a';for(const [a,b,r] of[[-60,12,46],[0,-14,60],[62,10,48],[-24,16,52],[30,18,50]]){x.beginPath();x.ellipse(cx+a*s,cy+b*s,r*s,r*0.5*s,0,0,7);x.fill()}x.fillStyle='#4f9468';for(const [a,b,r] of[[-60,2,36],[0,-26,46],[60,0,36]]){x.beginPath();x.ellipse(cx+a*s,cy+b*s,r*s,r*0.34*s,0,0,7);x.fill()}}
const MATSU=canvasTex(1600,900,(x,w,h)=>{gold(x,w,h);x.strokeStyle='#6a4632';x.lineCap='round';x.lineJoin='round';const L=(p,q)=>{x.lineWidth=q;x.beginPath();x.moveTo(...p[0]);for(let i=1;i<p.length;i++)x.quadraticCurveTo(...p[i]);x.stroke()};
  L([[760,900],[700,720,800,600],[900,500,820,340]],74);L([[790,620],[600,560,430,470]],40);L([[840,520],[1050,500,1210,390]],38);L([[830,420],[700,330,640,240]],28);L([[440,475],[330,460,240,380]],24);L([[1190,400],[1320,390,1400,300]],24);
  pine(x,250,360,1.6);pine(x,480,430,1.5);pine(x,640,225,1.6);pine(x,850,300,1.9);pine(x,1080,460,1.4);pine(x,1230,350,1.7);pine(x,1420,270,1.4);
  x.fillStyle='rgba(255,244,200,.55)';for(const [a,b,c] of[[160,700,150],[330,740,190],[1250,690,200],[1440,730,150]]){x.beginPath();x.ellipse(a,b,c,34,0,0,7);x.fill()}
  x.fillStyle='#4a2c20';x.fillRect(0,0,w,22);x.fillRect(0,h-26,w,26);for(let i=0;i<=4;i++)x.fillRect(i*w/4-(i===0?0:i===4?20:10),0,20,h);x.fillStyle='#d8a83a';for(let i=1;i<4;i++)for(const s of[-1,1]){x.beginPath();x.arc(i*w/4+s*44,520,13,0,7);x.fill()}});
const BYO=[0,1,2,3].map(i=>canvasTex(200,400,(x,w,h)=>{x.fillStyle='#4a2c20';x.fillRect(0,0,w,h);x.save();x.beginPath();x.rect(12,12,w-24,h-24);x.clip();x.translate(12,12);gold(x,w,h);x.translate(-12,-12);
  x.fillStyle='#7fb0c4';x.beginPath();x.moveTo(0,400);x.lineTo(0,300+i*8);x.quadraticCurveTo(100,250+(i%2)*40,200,308+i*8);x.lineTo(200,400);x.fill();x.strokeStyle='#e8f2f4';x.lineWidth=4;for(let k=0;k<3;k++){x.beginPath();x.moveTo(0,340+k*20);x.quadraticCurveTo(100,320+k*20,200,344+k*20);x.stroke()}
  pine(x,60+i*28,120+(i%2)*50,0.8);pine(x,130-i*14,215,0.6);x.restore()}));
function bedroom(scene,o={}){tatami(scene,20,13,0,3.56);{const e=new THREE.Mesh(new THREE.BoxGeometry(20,0.12,3.4),new THREE.MeshLambertMaterial({map:planks('#9a6a44','#8d5f3c')}));e.position.set(0,-0.055,-4.66);scene.add(e)}
  const W=lamb(o.wall??0xeadcc0),wd=lamb(WOOD2);const z=-3;
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.PlaneGeometry(4,9),W);w.position.set(s*4.55,4.5,z);scene.add(w);const c=new THREE.Mesh(new THREE.BoxGeometry(0.22,5,0.22),wd);c.position.set(s*2.62,2.5,z);scene.add(c);
    const sw=new THREE.Mesh(new THREE.PlaneGeometry(14,9),W);sw.rotation.y=-s*Math.PI/2;sw.position.set(s*3.7,4.5,2);scene.add(sw);const nb=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.2,14),wd);nb.position.set(s*3.66,3.05,2);scene.add(nb)}
  const top=new THREE.Mesh(new THREE.PlaneGeometry(5.4,6),W);top.position.set(0,6.0,z);scene.add(top);const bm=new THREE.Mesh(new THREE.BoxGeometry(8,0.22,0.24),wd);bm.position.set(0,3.05,z);scene.add(bm);
  const ds=[];for(let i=0;i<4;i++){const d=doorP();d.position.set(-1.92+i*1.28,0,z);scene.add(d);ds.push(d)}
  for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.8,1.7,0.04),[wd,wd,wd,wd,new THREE.MeshLambertMaterial({map:BYO[i]}),wd]);b.position.set(-3.0,0.85,-1.9+i*0.72);b.rotation.y=Math.PI/2+(i%2?0.35:-0.35);scene.add(b)}
  andon(scene,2.6,0,-1.7,1.15);const gl=glowSprite('rgba(255,210,130,1)',2.4);gl.position.set(2.6,0.6,-1.4);gl.material.opacity=0.4;scene.add(gl);if(o.candle!==false){const L=new THREE.PointLight(0xffc070,5,8,1.3);L.position.set(2.2,1.3,-1.2);scene.add(L)}
  return ds}
