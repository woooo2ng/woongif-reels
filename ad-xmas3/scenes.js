// ---------- 크리스마스 매칭 홍보 3편: MBTI마다 신청하는 방법이 다르다 ----------
const EXTRA=document.createElement('style');EXTRA.textContent=`
.counter{top:170px}
.toast{position:absolute;right:46px;width:470px;display:flex;align-items:center;gap:16px;background:rgba(255,255,255,.96);border-radius:30px;padding:16px 22px;box-shadow:0 10px 26px rgba(20,20,50,.3);font-weight:900;color:#1a1a1a;font-size:32px}
.toast i{flex:none;width:58px;height:58px;border-radius:16px;background:#e0474f;color:#fff;font-style:normal;display:flex;align-items:center;justify-content:center;font-size:34px}
.toast small{display:block;font-size:24px;color:#777;font-weight:700}
.toast.l{right:auto;left:46px}
.chip2{white-space:nowrap;position:absolute;left:50%;transform:translateX(-50%);top:300px;background:#1a1a1a;color:#fff;font-weight:900;font-size:50px;padding:12px 34px;border-radius:999px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.chip2 b{color:#ffd84d}
.stamp{position:absolute;left:50%;top:640px;transform:translate(-50%,-50%) rotate(-8deg);border:12px solid #e0474f;color:#e0474f;background:rgba(255,255,255,.9);font-weight:900;font-size:110px;padding:6px 40px;border-radius:30px;white-space:nowrap}
.doc{position:absolute;left:80px;right:80px;top:170px;background:#fffdf4;border:8px solid #1a1a1a;border-radius:44px;box-shadow:0 16px 0 #1a1a1a;padding:34px 40px 40px}
.doc h3{margin:0 0 10px;text-align:center;font-size:54px;font-weight:900;color:#1a1a1a}
.doc .ln{position:relative;display:flex;gap:20px;align-items:center;padding:20px 8px;border-bottom:4px dashed #ddd3b0;font-weight:900;color:#1a1a1a;font-size:46px}
.doc .ln i{flex:none;font-style:normal;width:170px;color:#7a6a3a;font-size:38px}
.doc .ln .hl{position:absolute;left:-6px;top:14px;bottom:14px;width:0;background:#ffe95c;border-radius:10px;z-index:0;opacity:.85}
.doc .ln span,.doc .ln i{position:relative;z-index:1}
.doc .fine{font-size:30px;color:#8a8a8a;font-weight:700;padding:14px 8px 0;line-height:1.5}
.mag{position:absolute;width:190px;height:190px;border-radius:50%;border:16px solid #3a3f4a;background:rgba(200,230,255,.25);box-shadow:inset 0 0 0 6px rgba(255,255,255,.5)}
.mag:after{content:'';position:absolute;left:150px;top:150px;width:110px;height:34px;background:#3a3f4a;border-radius:16px;transform:rotate(45deg);transform-origin:0 50%}
.qt{position:absolute;left:0;right:0;top:250px;text-align:center;font-size:92px;line-height:1.2;letter-spacing:-3px}
.qt em{font-style:normal;color:#ffd84d}
`;document.head.appendChild(EXTRA);
const CAPS={0:["크리스마스 MBTI 소개팅,","벌써 380명 넘게 신청했어요!"],1:["근데 신청하는 방법이,","MBTI마다 달랐어요."],2:["ENFP는,","혼자 신청하지 않았어요."],3:["INFP는 버튼 하나 누르는 데,","40분이 걸렸어요."],4:["ISTJ는 환불 규정까지 다 읽고 나서야,","신청했죠."],5:["ISFP는…","누워서 끝냈어요."],6:["여러분은 어떤 MBTI로 신청할 건가요?","12월 17일까지,","프로필 링크에서 신청하세요!"]};
// 자막 전환 시각(장면 안 초, 받아쓰기 단어 시각 기준)
const CAPT={0:[0,1.85],1:[0,1.75],2:[0,1.05],3:[0,2.33],4:[0,2.98],5:[0,1.45],6:[0,2.76,4.18]};
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  if(t<LEAD-0.1){el.style.opacity=0;return}
  const ts=CAPT[si];let idx=0;for(let i=0;i<ts.length;i++)if(t>=LEAD+ts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=LEAD+ts[idx];const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const S=[];
function setBubble(s,text,o={}){if(s.userData.txt===text)return;s.userData.txt=text;const {t,w,h}=bubbleTex(text,o.bg||'#ffffff',o.fg||'#2b2b3a',o.fs||72);s.material.map=t;s.material.needsUpdate=true;const k=o.size||0.0068;s.userData.base=[w*k,h*k]}
const smCache={};function smooth(c){return smCache[c]||(smCache[c]=new THREE.MeshLambertMaterial({color:c}))}
function sitPose(p){const u=p.userData;u.hip.position.y=0.56;u.legs.forEach(l=>l.rotation.x=-Math.PI/2)}
// 폰 들기: 오른손에 폰
function givePhone(p,col=0x2b2b36){const u=p.userData;const ph=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.3,0.035),lamb(col));ph.add(b);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.14,0.25),basic(0xbfe3ff));sc.position.z=0.019;ph.add(sc);
  ph.position.set(0,-0.66,0.05);ph.rotation.x=Math.PI/2-0.25;u.arms[1].add(ph);u.phone=ph;return ph}
function phonePose(p,k=1){const u=p.userData;u.arms[1].rotation.x=-1.25*k;u.arms[1].rotation.z=0.25*k;u.arms[0].rotation.x=-1.05*k;u.arms[0].rotation.z=-0.3*k}
function envelope(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.28,0.03),lamb(0xfff6e0));g.add(b);
  const h=new THREE.Mesh(new THREE.CircleGeometry(0.06,12),basic(0xe0474f));h.position.z=0.02;g.add(h);return g}
// ---------- 0: 신청함이 터진다 (380+) ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,55);LIGHT(scene);
  const r=rng(31);snowStreet(scene,r,{lamps:[[-2.9,-1],[2.9,-6]]});const sf=snowfall(scene,170,r);xtree(scene,-1.9,-8,0.9);
  // 빨간 신청함
  const box=new THREE.Group();box.position.set(0,0,-1.2);scene.add(box);
  const body=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.9,1.1),lamb(0xe0474f));body.position.y=0.95;box.add(body);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(0.75,0.75,1.1,20,1,false,0,Math.PI),lamb(0xd63c47));top.rotation.z=Math.PI/2;top.rotation.y=Math.PI/2;top.position.y=1.9;box.add(top);
  const slot=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.09,0.05),basic(0x1a1a1a));slot.position.set(0,1.55,0.56);box.add(slot);
  const snowcap=new THREE.Mesh(new THREE.SphereGeometry(0.8,20,10,0,Math.PI*2,0,Math.PI*0.5),lamb(0xffffff));snowcap.scale.set(1,0.25,0.75);snowcap.position.y=2.25;box.add(snowcap);
  const lab=textSprite('신청함',70,'#ffffff',0.005);lab.position.set(0,1.15,0.6);box.add(lab);
  // 사방에서 날아오는 편지(신청서)
  const envs=[];for(let i=0;i<46;i++){const e=envelope();scene.add(e);const a=r()*Math.PI*2;envs.push({e,at:0.1+i*0.05,sx:Math.cos(a)*(4+r()*3),sy:0.5+r()*4,sz:-1.2+Math.sin(a)*2+3,spin:(r()-0.5)*8})}
  // 줄 선 사람들 (폰 들고)
  const ppl=[];[[-2.3,0.4],[-1.5,1.2],[2.2,0.6],[1.4,1.4],[-2.7,-2.4],[2.6,-2.8]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+1);p.position.set(x,0,z);p.rotation.y=Math.atan2(-x,-1.2-z);givePhone(p);phonePose(p);scene.add(p);ppl.push(p)});
  ui.innerHTML=`<div class="counter"><small>웅이프 크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div>
   <div class="toast" style="top:560px"><i>♥</i><div>새 신청이 도착했어요<small>방금 · ENFP</small></div></div>
   <div class="toast l" style="top:700px"><i>♥</i><div>새 신청이 도착했어요<small>방금 · ISTJ</small></div></div>
   <div class="toast" style="top:840px"><i>♥</i><div>새 신청 +99<small>방금</small></div></div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),toasts=[...ui.querySelectorAll('.toast')];
  const cam=new THREE.PerspectiveCamera(48,W/H,0.1,200);const END=2.4;
  return t=>{
    sf(t);
    envs.forEach(o=>{const k=clamp01((t-o.at)/0.55);o.e.visible=k>0&&k<1;if(!o.e.visible)return;const kk=ease(k);
      o.e.position.set(o.sx*(1-kk),o.sy*(1-kk)+1.55*kk+Math.sin(k*Math.PI)*1.2,o.sz*(1-kk)+(-1.2+0.6)*kk);o.e.rotation.set(0,0,o.spin*(1-k));});
    const jig=t<END?Math.sin(t*38)*0.03*clamp01(t/0.4):Math.sin((t-END)*30)*0.12*Math.max(0,1-(t-END)/0.6);
    box.scale.set(1+(t<END?0.06*ease(t/END):0.06+jig),1+(t<END?0.06*ease(t/END):0.06-jig),1);box.rotation.z=jig*0.4;
    ppl.forEach((p,i)=>{p.userData.hip.position.y=0.8+(t>END?Math.abs(Math.sin((t-END)*9+i))*0.12*Math.max(0,1-(t-END)/1.5):0)});
    const c=t<END?Math.floor(380*ease(clamp01((t-0.1)/(END-0.1)))):380;cn.textContent=t>=END?'380+':c;
    const bump=t>=END?1+0.18*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    toasts.forEach((el,i)=>{const a=0.45+i*0.45;const k=pop((t-a)/0.3);el.style.opacity=clamp01((t-a)/0.1)*(t>END+0.6?Math.max(0,1-(t-END-0.6)/0.3):1);el.style.transform=`translateX(${(1-k)*(el.classList.contains('l')?-120:120)}px)`});
    cam.position.set(Math.sin(t*0.3)*0.4,4.2,8.6-t*0.25);cam.lookAt(0,0.4,-2);
    caption(0,t);renderer.render(scene,cam);
  };
};
// ---------- 1: 줌아웃 — 다들 폰 들고 신청 중, MBTI 말풍선 ----------
S[1]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 45%,#a58bbd 75%,#f4c6cf 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,16,60);LIGHT(scene);
  const r=rng(44);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-9],[-2.9,-16]]});const sf=snowfall(scene,200,r,[18,24]);xtree(scene,0,-14,1.2);
  const T16=['ENFP','INFP','ISTJ','ISFP','ENTP','INTJ','ESFJ','ISTP','ENFJ','INFJ','ESTP','ISFJ','ENTJ','INTP','ESFP','ESTJ'];
  const ppl=[];let k=0;
  for(let row=0;row<5;row++)for(let c=0;c<4;c++){const x=-2.6+c*1.75+(row%2)*0.5+(r()-0.5)*0.3,z=1-row*2.3;if(Math.abs(x)>3.1)continue;
    const p=guy(k%2?'남':'여',k+2);p.position.set(x,0,z);p.rotation.y=(r()-0.5)*0.8;givePhone(p);scene.add(p);
    const b=mb(T16[k%16],{size:0.0036});b.position.y=2.05;p.add(b);ppl.push({p,b,k,ph:r()*6});k++}
  ui.innerHTML='<div class="chip2">MBTI별 <b>신청 방법</b>은?</div>';const ch=ui.querySelector('.chip2');
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);
  return t=>{
    sf(t);
    ppl.forEach(o=>{phonePose(o.p,ease((t-0.1-o.k*0.03)/0.4));o.p.userData.head.rotation.x=0.35*ease((t-0.2-o.k*0.03)/0.4);
      scaleBubble(o.b,pop((t-0.3-o.k*0.06)/0.3));o.b.position.y=2.05+Math.sin(t*3+o.ph)*0.03});
    const z=ease(t/3.6);cam.position.set(0,3.0+z*2.8,7.6+z*4.5);cam.lookAt(0,1.4-z*0.2,-3-z*1);
    ch.style.transform=`translateX(-50%) scale(${pop((t-1.2)/0.35)})`;ch.style.opacity=clamp01((t-1.2)/0.1);
    caption(1,t);renderer.render(scene,cam);
  };
};
// ---------- 2: ENFP — "같이 하자!!" 친구 5명 소환 ----------
S[2]=()=>{
  bgEl.style.background='linear-gradient(#ffb3c7 0%,#ffd6a5 55%,#fff1c9 100%)';
  const scene=new THREE.Scene();LIGHT(scene,{k:1.7});
  const r=rng(52);const fl=new THREE.Mesh(new THREE.CircleGeometry(9,40),lamb(0xfff7e8));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const sf=snowfall(scene,90,r,[12,10]);
  const C=guy('여',0,{hair:'tied',cl:1,hat:'beanie',scarf:true});C.position.set(0,0,0);scene.add(C);givePhone(C,0xff6b7a);
  const shout=makeBubble('얘들아!! 같이 하자!!!',{bg:'#ffd84d',fg:'#1a1a1a',fs:70,size:0.0034});shout.position.y=2.0;C.add(shout);
  const me=mb('ENFP',{size:0.0034});me.position.y=2.45;C.add(me);
  const F=[];[[-1.25,-0.5],[1.25,-0.5],[-0.75,-1.6],[0.75,-1.6],[0,-2.5]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+3,{scarf:true});scene.add(p);givePhone(p);
    const a=Math.atan2(x,z);const sx=x*4.2,sz=z*2+5;const b=mb('ENFP',{size:0.0032});b.position.y=2.05;p.add(b);
    const ok=makeBubble('신청 완료 ✔',{bg:'#9df2c8',fg:'#14462f',fs:64,size:0.0028});ok.position.y=2.5;p.add(ok);F.push({p,x,z,sx,sz,at:0.35+i*0.13,b,ok,ot:1.35+i*0.2})});
  ui.innerHTML='<div class="chip2">신청 <b class="n">1명</b></div>';const ch=ui.querySelector('.chip2'),cn=ch.querySelector('.n');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,100);
  return t=>{
    sf(t);
    phonePose(C,ease(t/0.2));C.userData.hip.position.y=0.8+Math.abs(Math.sin(t*10))*0.1;C.userData.arms[0].rotation.z=-2.4*ease(t/0.2);C.userData.arms[0].rotation.x=0;
    scaleBubble(shout,pop((t-0.05)/0.25));scaleBubble(me,pop((t-0.1)/0.25));
    let done=0;
    F.forEach(o=>{const k=ease((t-o.at)/0.6);o.p.position.set(o.sx+(o.x-o.sx)*k,0,o.sz+(o.z-o.sz)*k);
      if(k>0&&k<1){walkPose(o.p,t*13,0.6);o.p.rotation.y=Math.atan2(o.x-o.sx,o.z-o.sz)}else if(k>=1){o.p.rotation.y=Math.atan2(-o.x,-o.z)*0.6+Math.PI*0;o.p.rotation.y=Math.atan2(0-o.x,0.8-o.z);phonePose(o.p,1);o.p.userData.hip.position.y=0.8+Math.abs(Math.sin(t*9+o.at*7))*0.08}
      scaleBubble(o.b,t<o.ot?pop((t-o.at-0.5)/0.25):0);scaleBubble(o.ok,pop((t-o.ot)/0.25));o.ok.position.y=2.05;if(t>=o.ot)done++});
    cn.textContent=(1+done)+'명';ch.style.transform=`translateX(-50%) scale(${pop(t/0.3)*(1+0.12*Math.max(0,1-((t-1.35)%0.2)/0.15)*(done>0&&done<5?1:0))})`;
    cam.position.set(0,3.6,8.6-t*0.25);cam.lookAt(0,1.3,-1);
    caption(2,t);renderer.render(scene,cam);
  };
};
// 방 무대(침실)
function room(scene,r,o={}){
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(14,14),lamb(o.floor??0xd9b99a));fl.rotation.x=-Math.PI/2;scene.add(fl);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(14,8),lamb(o.wall??0xf1dcd0));wall.position.set(0,4,-2.6);scene.add(wall);
  const wl=new THREE.Mesh(new THREE.PlaneGeometry(14,8),lamb(o.wall2??0xe9d1c4));wl.position.set(-3.4,4,2);wl.rotation.y=Math.PI/2;scene.add(wl);
  // 창문(눈 오는 밤)
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.5),basic(0x2b3270));win.position.set(1.6,2.6,-2.58);scene.add(win);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(1.95,1.65,0.05),lamb(0xffffff));fr.position.set(1.6,2.6,-2.62);scene.add(fr);
  for(let i=0;i<14;i++){const s=glow(GW,0.06+r()*0.05);s.position.set(1.6+(r()-0.5)*1.6,2.6+(r()-0.5)*1.3,-2.55);scene.add(s)}
  // 전구 줄
  const cols=[0xff6b7a,0xffd84d,0x7fd3ff,0x9df2c8];for(let i=0;i<16;i++){const x=-3+i*0.4;const b=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,6),basic(cols[i%4]));b.position.set(x,3.9-Math.sin(i/15*Math.PI)*0.3,-2.5);scene.add(b)}
}
function bed(scene,x,z,col=0x9cc9ff){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(2.0,0.45,3.0),lamb(0xb98a64));fr.position.y=0.22;g.add(fr);
  const mt=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.22,2.9),lamb(0xffffff));mt.position.y=0.55;g.add(mt);
  const hb=new THREE.Mesh(new THREE.BoxGeometry(2.0,1.2,0.15),lamb(0xa77a56));hb.position.set(0,0.6,-1.5);g.add(hb);
  const pl=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.22,0.55),lamb(0xfff6e8));pl.position.set(0,0.77,-1.05);g.add(pl);return g}
// ---------- 3: INFP — 버튼 하나에 40분 ----------
S[3]=()=>{
  bgEl.style.background='#000';
  const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xb8c0ff,0x4a3a5a,1.1));const lamp=new THREE.PointLight(0xffd9a0,6,8);lamp.position.set(-0.8,2.4,1.2);scene.add(lamp);
  const r=rng(63);room(scene,r,{wall:0xd8cde6,wall2:0xcbbfe0,floor:0xb89a86});const b=bed(scene,0,-0.6,0xc7b6f0);
  const P=guy('여',1,{hair:'long',cl:4,top:'hood'});P.position.set(0,0.48,0.75);sitPose(P);scene.add(P);givePhone(P,0xa58cd0);
  const tag=mb('INFP',{size:0.0018});tag.position.y=2.3;P.add(tag);
  const th=makeBubble('할까…?',{bg:'#ffffff',fg:'#3a3a55',fs:66,size:0.0018});th.position.y=1.95;P.add(th);
  const TH=['할까…?','말까…','이상한 사람이면?','…할까?','다시 써 볼까','…말까'];
  ui.innerHTML='<div class="clock">PM <b class="hh">11:20</b></div><div class="chip2" style="top:300px">썼다 지움 <b class="n">0번</b></div><div class="stamp" style="opacity:0;top:1040px">신청 완료!</div>';
  const hh=ui.querySelector('.hh'),ch=ui.querySelector('.chip2'),n=ch.querySelector('.n'),stp=ui.querySelector('.stamp');
  const cam=new THREE.PerspectiveCamera(40,W/H,0.1,60);const PRESS=3.05;
  return t=>{
    phonePose(P,1);const u=P.userData;u.head.rotation.x=0.35;
    const m=Math.min(40,Math.floor(40*ease(clamp01((t-0.15)/2.7))));const mm=20+m;hh.textContent=mm>=60?`12:${String(mm-60).padStart(2,'0')}`:`11:${mm}`;
    ui.querySelector('.clock').firstChild.textContent=mm>=60?'AM ':'PM ';
    const ti=Math.min(TH.length-1,Math.floor(clamp01((t-0.2)/2.7)*TH.length));setBubble(th,t>=PRESS?'(꾹)':TH[ti],{bg:t>=PRESS?'#ffd84d':'#ffffff',fg:'#3a3a55',fs:66,size:0.0018});
    scaleBubble(th,pop((t-0.15)/0.25)*(t>=PRESS?pop((t-PRESS)/0.2):1));scaleBubble(tag,pop(t/0.25));
    n.textContent=Math.min(3,Math.floor(clamp01((t-0.4)/2.5)*4))+'번';
    ch.style.transform=`translateX(-50%) scale(${pop((t-0.3)/0.3)})`;ch.style.opacity=clamp01((t-0.3)/0.1);
    // 손가락이 망설이며 들썩
    u.arms[1].rotation.x=-1.25+(t<PRESS?Math.sin(t*7)*0.08:-0.15*Math.max(0,1-(t-PRESS)/0.25));
    u.head.position.x=t<PRESS?Math.sin(t*1.6)*0.02:0;
    stp.style.opacity=clamp01((t-PRESS-0.05)/0.08);stp.style.transform=`translate(-50%,-50%) rotate(-8deg) scale(${t>PRESS?2-pop((t-PRESS)/0.25):2})`;
    const z=ease(t/PRESS);cam.position.set(0.3,2.3,5.2-z*0.8);cam.lookAt(0,1.75,0);
    caption(3,t);renderer.render(scene,cam);
  };
};
// ---------- 4: ISTJ — 안내문 정독, 환불 규정 형광펜 ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#cfe0f5,#eef4fb)';
  const scene=new THREE.Scene();LIGHT(scene,{k:1.6});
  const r=rng(74);room(scene,r,{wall:0xdfe7f0,wall2:0xd2dce8,floor:0xc9b39a});
  const desk=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.12,1.2),lamb(0x9a7552));desk.position.set(0,1.0,-0.3);scene.add(desk);
  for(const sx of[-1,1])for(const sz of[-1,1]){const lg=new THREE.Mesh(new THREE.BoxGeometry(0.1,1.0,0.1),lamb(0x7a5a3c));lg.position.set(sx*1.2,0.5,-0.3+sz*0.5);scene.add(lg)}
  const P=guy('남',2,{gl:true,top:'shirt',cl:3});P.position.set(0,0.0,0.55);P.rotation.y=Math.PI;scene.add(P);
  const tag=mb('ISTJ',{size:0.003});tag.position.y=2.05;P.add(tag);
  ui.innerHTML=`<div class="doc"><h3>크리스마스 매칭 안내</h3>
   <div class="ln"><i>신청 마감</i><span>12/17(목) 밤 12시</span></div>
   <div class="ln"><i>결과 공개</i><span>12/18(금) 저녁 6시</span></div>
   <div class="ln"><i>참가비</i><span>2,900원</span></div>
   <div class="ln"><div class="hl"></div><i>환불 규정</i><span>상대가 없으면 전액 환불</span></div>
   <div class="fine">※ 장난 신청 방지를 위한 참가비예요.<br>※ 매칭 이후 연락·만남은 본인 책임이에요.</div></div>
   <div class="mag"></div><div class="chip2" style="top:1090px;background:#1d5a3c">정독 <b>100%</b> · 확인 완료 ✔</div>`;
  const doc=ui.querySelector('.doc'),mag=ui.querySelector('.mag'),hl=ui.querySelector('.hl'),ch=ui.querySelector('.chip2'),lines=[...ui.querySelectorAll('.ln')];
  const cam=new THREE.PerspectiveCamera(45,W/H,0.1,60);
  const HL=1.5,DONE=3.2;
  return t=>{
    doc.style.transform=`scale(${pop(t/0.3)})`;doc.style.opacity=clamp01(t/0.1);
    // 돋보기: 한 줄씩 내려감 → 환불 줄에서 멈춤
    const rowsY=lines.map(l=>l.offsetTop+doc.offsetTop+l.offsetHeight/2);const pos=clamp01((t-0.25)/(HL-0.25))*3;const i0=Math.floor(pos),f=ease(pos-i0);
    const y=i0>=3?rowsY[3]:rowsY[i0]+(rowsY[i0+1]-rowsY[i0])*f;const x=560+Math.sin(t*5)*120*(t<HL?1:0.2);
    mag.style.left=(x-95)+'px';mag.style.top=(y-95)+'px';mag.style.opacity=clamp01((t-0.2)/0.1)*(t>DONE?Math.max(0,1-(t-DONE)/0.2):1);
    hl.style.width=(ease((t-HL)/0.5)*(lines[3].offsetWidth+12))+'px';
    ch.style.transform=`translateX(-50%) scale(${pop((t-DONE)/0.3)})`;ch.style.opacity=clamp01((t-DONE)/0.1);
    const nod=t>DONE?Math.sin((t-DONE)*12)*0.25*Math.max(0,1-(t-DONE)/0.8):0;P.userData.head.rotation.x=-0.2+nod;
    scaleBubble(tag,pop((t-0.2)/0.25));
    cam.position.set(0.2,2.5,-2.4);cam.lookAt(0,1.6,1.5);
    caption(4,t);renderer.render(scene,cam);
  };
};
// ---------- 5: ISFP — 이불 속에서 팔만 쏙 ----------
S[5]=()=>{
  bgEl.style.background='#000';
  const scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xc9d4ff,0x5a4a6a,1.25));const d=new THREE.DirectionalLight(0xfff0e0,0.8);d.position.set(3,8,4);scene.add(d);
  const r=rng(85);room(scene,r,{wall:0xcfe9df,wall2:0xc1e0d4,floor:0xc4a88e});bed(scene,0,-0.6);
  // 이불 덩어리 + 밖으로 나온 머리 꼭대기
  const lump=new THREE.Mesh(new THREE.SphereGeometry(1,28,18),smooth(0x9df2c8));lump.scale.set(0.95,0.42,1.35);lump.position.set(0,0.75,-0.1);scene.add(lump);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(0.28,30,20),smooth(0x4a3426));hair.position.set(0,0.95,-1.05);hair.scale.set(1,0.8,1);scene.add(hair);
  // 팔 + 폰
  const arm=new THREE.Group();arm.position.set(0.55,0.9,-0.6);scene.add(arm);
  const am=new THREE.Mesh(new THREE.BoxGeometry(0.15,0.6,0.17),lamb(0x9df2c8));am.position.y=0.3;arm.add(am);
  const hand=new THREE.Mesh(new THREE.BoxGeometry(0.13,0.13,0.13),lamb(0xf1c6a2));hand.position.y=0.66;arm.add(hand);
  const ph=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.17,0.035),lamb(0x2b2b36));ph.position.set(0,0.78,0.06);arm.add(ph);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.25,0.14),basic(0xbfe3ff));sc.position.set(0,0.78,0.08);arm.add(sc);
  const tag=mb('ISFP',{size:0.0032});tag.position.set(0,1.45,-0.6);scene.add(tag);
  const tok=makeBubble('톡',{bg:'#ffd84d',fg:'#1a1a1a',fs:80,size:0.0032});tok.position.set(0.75,1.75,-0.6);scene.add(tok);
  const ok=makeBubble('신청 완료 ✔',{bg:'#9df2c8',fg:'#14462f',fs:64,size:0.0032});ok.position.set(-0.2,1.95,-0.6);scene.add(ok);
  const zz=makeBubble('Zz',{bg:'#ffffff',fg:'#5a6a8a',fs:70,size:0.003});zz.position.set(-0.5,1.6,-0.9);scene.add(zz);
  ui.innerHTML='<div class="chip2" style="top:230px">신청 자세: <b>누움</b> · 걸린 시간 <b>30초</b></div>';const ch=ui.querySelector('.chip2');
  const cam=new THREE.PerspectiveCamera(42,W/H,0.1,60);const OUT=1.6,TAP=1.95,IN=2.55;
  return t=>{
    lump.scale.y=0.42+Math.sin(t*2.2)*0.015;
    const k=t<IN?ease((t-OUT)/0.3):1-ease((t-IN)/0.3);arm.scale.y=Math.max(0.001,k);arm.visible=k>0.02;arm.rotation.x=-0.3+(t>TAP&&t<TAP+0.15?0.12:0);
    scaleBubble(tag,pop((t-0.1)/0.25));scaleBubble(tok,t>TAP&&t<IN+0.2?pop((t-TAP)/0.2):0);scaleBubble(ok,pop((t-TAP-0.15)/0.25));scaleBubble(zz,pop((t-IN-0.25)/0.3));zz.position.y=1.6+Math.sin(t*3)*0.05;
    ch.style.transform=`translateX(-50%) scale(${pop((t-TAP)/0.3)})`;ch.style.opacity=clamp01((t-TAP)/0.1);
    cam.position.set(1.2,5.6-t*0.1,4.4);cam.lookAt(0,0.6,-0.7);
    caption(5,t);renderer.render(scene,cam);
  };
};
// ---------- 6: 질문 + 정리 카드 ----------
S[6]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,50);LIGHT(scene);
  const r=rng(96);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-3]]});const sf=snowfall(scene,180,r);const tr=xtree(scene,0,-5,0.95);
  const T=['ENFP','INFP','ISTJ','ISFP','ENTJ','ESFJ'];const ppl=[];
  [[-1.55,0.5],[-0.55,1.3],[0.55,1.3],[1.55,0.5],[-1.1,-1.3],[1.1,-1.3]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+4,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.3,1);scene.add(p);
    const b=mb(T[i],{size:0.0036});b.position.y=2.05;if(i<4)p.add(b);ppl.push({p,b,i})});
  ui.innerHTML=`<div class="qt out">여러분은<br>어떤 <em>MBTI</em>로<br>신청할 건가요?</div>
   <div class="icard" style="opacity:0"><span class="k">크리스마스 MBTI 매칭</span>
    <div class="r"><i>신청</i><b>12/17(목) 밤 12시까지</b></div><div class="r"><i>결과</i><b>12/18(금) 저녁 6시</b></div><div class="r"><i>참가비</i><b>2,900원</b></div>
    <div class="gd"><i><svg width="46" height="52" viewBox="0 0 46 52"><path d="M23 3 L41 10 V25 C41 37 33 45 23 49 C13 45 5 37 5 25 V10 Z" fill="#fff" stroke="#1a1a1a" stroke-width="5"/><path d="M14 26 L21 33 L33 19" fill="none" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></i><b>상대가 없으면 전액 환불</b></div></div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`;
  const qt=ui.querySelector('.qt'),ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2');
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);const CARD=2.95;
  return t=>{
    sf(t);
    ppl.forEach(o=>{scaleBubble(o.b,pop((t-0.15-o.i*0.08)/0.3));const u=o.p.userData;u.arms[1].rotation.z=2.3+Math.sin(t*7+o.i)*0.35;u.arms[1].rotation.x=0});
    qt.style.transform=`scale(${pop(t/0.35)})`;qt.style.opacity=clamp01(t/0.1)*(t>CARD?Math.max(0,1-(t-CARD)/0.15):1);
    ic.style.opacity=clamp01((t-CARD)/0.1);ic.style.transform=`scale(${pop((t-CARD)/0.35)})`;
    e2.style.opacity=clamp01((t-CARD-0.7)/0.1);e2.style.transform=`scale(${pop((t-CARD-0.7)/0.3)*(1+0.04*Math.sin(Math.max(0,t-CARD-1.2)*6))})`;
    cam.position.set(0,2.2,9.5-t*0.15);cam.lookAt(0,2.6,-2);
    caption(6,t);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
