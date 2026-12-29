// ===== 온 세상이 ISFP인데, 조선시대라면? =====
const C_P='#9df2c8';
const TM=await (await fetch('audio/timing.json')).json();
const TXT={
 n1:['ISFP가 롤 프로게이머가','된다면?'],
 c1:['10초 남았어!','카운터 그거 해, 그거!'],y1:['네!'],y2:['…근데 그건','스킨이 안 예쁜데.'],c2:['야, 그거 아니잖아!!'],y3:['…손이 미끄러졌어요.'],
 u1:['앗, 대포 내가 먹었다!','미안!'],y4:['괜찮아요~'],u2:['어, 또 먹었네?'],y5:['괜찮아요.'],u3:['어?'],y6:['…괜찮아요.'],y7:['…내 대포.'],u4:['어?','원딜 어디 가?'],y8:['…산책이요.'],
 n2:['ISFP는 화내지 않습니다.','조용히, 멀어질 뿐이죠.'],
 d1:['이 선수,','진짜 예술입니다!!'],y9:['…예술이래.'],n3:['적의 공격은 다 피했지만,','칭찬은 피하지 못했습니다.'],
 y10:['저기… 혹시… 바론…'],t1:null,k1:null,k2:null,y11:['…바론…'],t2:['어? 뭐라고?'],y12:['…아니에요.'],
 p1:['우승 소감','한마디 해 주세요!'],
 z1:[['이 우승은 저 혼자가 아닌,',0],['우리 모두의 것입니다!',1.6],['끝까지 믿어 주신 팬 여러분,',3.08],['사랑합니다!',4.6],['그리고 대포는…',5.52],['용서하겠습니다.',6.58]],
 z2:['좋아, 완벽해.'],z3:[['어… 그… 저…',0],['가, 감사… 함니다…',1.95]],z4:['…망했다.'],p2:['그럼 지금','가장 하고 싶은 건…'],z5:['누워서 쉬고 싶어요.'],
 n4:['그날 유일하게,','한 번도 안 더듬은 한마디였습니다.'],
};
// 말하는 사람 이름표 · 속마음 구분
const WHO={n:null,c:['감독','#ffd84d','#3a2a00'],y:['ISFP','#9df2c8','#134a36'],z:['ISFP','#9df2c8','#134a36'],u:['서포터','#ffb7a0','#5a1f10'],d:['해설','#ffe9a0','#4a3600'],t:['팀원','#cfd8ff','#23306a'],k:['팀원','#cfd8ff','#23306a'],p:['기자','#ffd0e4','#5a1838']};
const INNER=new Set(['y2','y7','y9','z1','z2','z4']);
const CAPL={};
TM.forEach((sc,si)=>{const L=[];for(const [nm,[st,d]] of Object.entries(sc.lines)){if(TXT[nm]===null)continue;const parts=TXT[nm]||[''];
  if(Array.isArray(parts[0])){parts.forEach(([p,o])=>L.push([st+o,p]))}
  else{const tot=parts.reduce((a,p)=>a+Math.max(1,p.length),0);let acc=st;parts.forEach(p=>{L.push([acc,p]);acc+=d*Math.max(1,p.length)/tot})}
  L.push([st+d+0.15,null])}
  // 다음 대사가 바로 이어지면 '자막 끄기'가 다음 자막을 지우지 않게 뺀다
  L.sort((a,b)=>a[0]-b[0]);{const on=L.filter(x=>x[1]!==null);const off=L.filter(x=>x[1]===null).filter(o=>!on.some(q=>q[0]<=o[0]&&q[0]>o[0]-0.16&&!Object.values(sc.lines).some(([st,d])=>Math.abs(st+d+0.15-o[0])<1e-6&&q[0]>=st&&q[0]<st+d)));L.length=0;L.push(...on,...off);L.sort((a,b)=>a[0]-b[0])}CAPL[si]=L});
const LN=(si,nm)=>TM[si].lines[nm]; // [시작, 길이] (음성 기준)
const EV=si=>TM[si].ev;
let LEAD=0.1,VOICE=[];
window._p=0;window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){if(window.noCap)return;
  const L=CAPL[si];if(!L)return;
  {const w=ui.querySelector('.spk');if(w)w.style.display='none'}
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  let idx=-1;for(let i=0;i<L.length;i++)if(t>=LEAD+L[i][0]-0.05)idx=i;
  // 다음 줄 전까지는 이전 자막 유지(null은 짧은 공백 뒤 다음 줄이 없을 때만 숨김)
  while(idx>=0&&L[idx][1]===null){const nx=L[idx+1];if(nx&&t>=LEAD+nx[0]-0.6&&nx[0]-L[idx][0]<0.9){idx--;}else break}
  if(idx<0||!L[idx][1]){el.style.opacity=0;return}
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=L[idx][1]}
  const st=LEAD+L[idx][0];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=1;
  let nm=null;for(const [n,[a]] of Object.entries(TM[si].lines))if(TXT[n]&&a<=L[idx][0]+0.01)nm=(nm===null||a>=TM[si].lines[nm][0])?n:nm;
  let w=ui.querySelector('.spk');if(!w){w=document.createElement('div');w.className='spk';ui.appendChild(w)}
  const W=nm?WHO[nm[0]]:null,inn=INNER.has(nm);el.classList.toggle('inner',inn);
  if(W){w.style.display='';w.textContent=W[0]+(inn?' 속마음':'');w.style.background=W[1];w.style.color=W[2]}else w.style.display='none';
}
const vt=x=>LEAD+x; // 음성 기준 초 -> 장면 시간
const at=(si,nm,k=0)=>LEAD+LN(si,nm)[0]+k; // 줄 시작(장면 시간)
const endOf=(si,nm,k=0)=>LEAD+LN(si,nm)[0]+LN(si,nm)[1]+k;
{const st=document.createElement('style');st.textContent=`
.title3{position:absolute;left:0;right:0;top:640px;text-align:center;font-size:120px;letter-spacing:-3px}
.tag{top:250px}
.title1{top:320px;font-size:120px}
.title2{top:455px;font-size:150px;letter-spacing:-4px}
.flash{position:absolute;inset:0;pointer-events:none}
.kphone{position:absolute;left:150px;top:150px;width:780px;height:1060px;border-radius:80px;background:#1b1b22;padding:22px;box-sizing:border-box;box-shadow:0 30px 70px rgba(60,40,90,.35)}
.kphone .screen{position:relative;width:100%;height:100%;border-radius:60px;background:#b2c7da;overflow:hidden}
.kphone .head{height:110px;display:flex;align-items:center;gap:14px;padding:0 40px;font-size:48px;font-weight:900;color:#222;background:rgba(255,255,255,.35)}
.kphone .head small{font-size:32px;color:#666;font-weight:700}
.kphone .msgs{position:absolute;left:0;right:0;top:180px;bottom:120px;padding:20px 30px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;gap:16px;overflow:hidden}
.kphone .row{display:flex;align-items:flex-end;gap:10px}
.kphone .row.me{justify-content:flex-end}
.kphone .b{max-width:500px;font-size:48px;line-height:1.35;padding:16px 24px;border-radius:28px;background:#fff;color:#222;font-weight:600}
.kphone .me .b{background:#ffe86b}
.kphone .un{font-size:38px;font-weight:900;color:#e8b400;min-width:10px;text-align:right}
.kphone .tm{font-size:26px;color:#556;}
.kphone .meta{display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.kphone .sys{align-self:center;font-size:26px;color:#fff;background:rgba(0,0,0,.2);padding:6px 22px;border-radius:999px}
.kphone .inp{position:absolute;left:0;right:0;bottom:0;height:120px;background:#fff;display:flex;align-items:center;padding:0 30px;gap:18px;box-sizing:border-box}
.kphone .inp .box{flex:1;height:76px;border-radius:38px;background:#f1f1f4;display:flex;align-items:center;padding:0 28px;font-size:42px;color:#222;font-weight:600;white-space:nowrap;overflow:hidden}
.kphone .inp .sd{width:80px;height:72px;border-radius:24px;background:#ffe86b;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;color:#3a3000}
.kphone .av{width:70px;height:70px;border-radius:26px;flex:none;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#fff}
.kphone .who{font-size:32px;color:#445;margin:0 0 6px 4px;font-weight:700}
.doc{position:absolute;left:150px;top:200px;width:780px;height:960px;background:#fffdf5;border-radius:18px;box-shadow:0 30px 70px rgba(0,0,0,.35);padding:60px 64px;box-sizing:border-box;color:#2a2a2a}
.doc h1{margin:0;text-align:center;font-size:76px;font-weight:900;letter-spacing:6px}
.doc .ln{height:4px;background:#2a2a2a;margin:26px 0 40px}
.doc p{font-size:40px;line-height:1.6;margin:0 0 18px;font-weight:600}
.doc .why{margin-top:40px;padding:34px;border:4px dashed #c9a96b;border-radius:20px;font-size:54px;font-weight:900;line-height:1.45;text-align:center}
.doc .why b{color:#e2552d}
.doc .sg{position:absolute;left:64px;right:64px;bottom:70px;display:flex;justify-content:space-between}
.doc .sg div{width:300px;text-align:center;font-size:32px;font-weight:700;color:#555}
.doc .sg span{display:block;margin-top:14px;border-bottom:4px solid #444;font-size:70px;font-weight:900;color:#1d3b8f;height:96px;font-family:'Noto Sans CJK KR'}
.stamp2{position:absolute;left:50%;top:600px;transform:translateX(-50%) rotate(-12deg);border:14px solid #e23b3b;color:#e23b3b;font-size:120px;font-weight:900;padding:4px 44px;border-radius:30px;white-space:nowrap;background:rgba(255,255,255,.55)}
.end1{position:absolute;left:0;right:0;top:300px;text-align:center;font-size:92px;letter-spacing:-3px}
.end2{position:absolute;left:0;right:0;top:440px;text-align:center;font-size:58px}
.cut{position:absolute;left:50%;top:150px;transform:translateX(-50%);background:#3b3466;color:#fff;font-weight:900;font-size:44px;padding:8px 30px;border-radius:999px;white-space:nowrap}
.cmpbox{position:absolute;left:50%;top:200px;transform:translateX(-50%);display:flex;gap:26px}
.cmpbox div{background:rgba(255,255,255,.94);border-radius:28px;padding:14px 34px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.15)}
.cmpbox small{display:block;font-size:40px;font-weight:700;color:#666}
.cmpbox b{display:block;white-space:nowrap;font-size:96px;font-weight:900}
.cmpbox .c1 b{color:#ff5a2d}.cmpbox .c2 b{color:#9a9a9a;font-size:76px;line-height:1.26}
.statbox{position:absolute;left:50%;top:330px;transform:translateX(-50%);display:flex;gap:30px}
.statbox div{background:rgba(255,255,255,.95);border-radius:30px;padding:16px 46px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.statbox small{display:block;font-size:40px;font-weight:700;color:#666}
.statbox b{display:block;white-space:nowrap;font-size:110px;font-weight:900;color:#e2552d;line-height:1.1}
`;document.head.appendChild(st)}
