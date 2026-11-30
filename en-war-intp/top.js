// ===== [EN] What if everyone was INTP… and a war broke out? (영어 계정 오리지널) =====
const C_T='#c9a8ff';
const TM=await (await fetch('audio/timing.json')).json();
const TXT={
 n1:['What if everyone was INTP…\nand a war broke out?'],
 e1:['Thirty days from now!','We settle this at the border!!'],g1:['Fine!\nSee you in thirty days!!'],
 n2:['Both nations had time to prepare.','A whole thirty days.'],
 g2:['How are the preparations going?'],s1:['…We still have\nthree whole days.'],
 n3:['They had thirty days to prepare.','They actually prepared…\nfor the last seven hours.'],
 x1:['…What time did you start?'],s2:['…11 PM.'],x2:["…Yeah. That's normal."],
 g3:['All units! Form up…','and CHARGE!!'],g4:["…That's an ORDER!!"],s3:["…I'm just not convinced."],x3:["…Wait, you weren't\nconvinced either?"],s4:['…Nope.'],
 n4:['For an INTP, an order\nis only an order…','if it makes sense.'],
 cv:['(everyone) …Convinced.'],g5:['All units… CHARGE!!!'],x4:['(sniffling) …It hurts.'],
 s5:[['There are three causes.',0],['Visibility.',0],['Speed.',0],['And… honestly?',0],['Human knees were never\noptimized for walking upright.',0]],
 x5:["…Oh.\nI didn't know that."],n5:['In this nation,\nroot-cause analysis…','counts as comfort.'],
 g6:['You are the pride\nof our nation!!'],s6:['…No. Statistically,\nthat was just luck.'],g7:['Ha! So humble!'],s7:["…It's not humility,\nthe probability is literally—"],
 n6:['A soldier who stayed calm\nunder artillery fire…','froze for forty seconds\nafter one compliment.'],
 e2:["Let's finish the peace treaty\nwithin thirty days."],g8:['Agreed. This time,\nwe actually finish it.'],
 n7:['This time, it was real.','It even said "REAL"\nin the file name.'],
 g9:['…Requesting…\na deadline extension.'],e3:['…Requesting…\na deadline extension.'],
 n8:[['Five years into the war.\nZero casualties.',0],['The peace treaty is still…\n"FINAL_final_REAL."',0]],
};
{const o=TM[3].offs.s5,d=TM[3].lines.s5[1];TXT.s5[1][1]=o[0]-0.05;TXT.s5[2][1]=o[1]-0.05;TXT.s5[3][1]=o[1]+0.75;TXT.s5[4][1]=o[2]-0.05;}
TXT.n8[1][1]=TM[6].offs.n8[1]-0.05;
const CAPL={};
TM.forEach((sc,si)=>{const L=[];for(const [nm,[st,d]] of Object.entries(sc.lines)){const parts=TXT[nm]||[''];
  if(Array.isArray(parts[0])){parts.forEach(([p,o])=>L.push([st+o,p]))}
  else{const tot=parts.reduce((a,p)=>a+Math.max(1,p.length),0);let acc=st;parts.forEach(p=>{L.push([acc,p]);acc+=d*Math.max(1,p.length)/tot})}
  L.push([st+d+0.15,null])}
  L.sort((a,b)=>a[0]-b[0]);CAPL[si]=L});
const LN=(si,nm)=>TM[si].lines[nm]; // [시작, 길이] (음성 기준)
const EV=si=>TM[si].ev;
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){if(window.noCap)return;
  const L=CAPL[si];if(!L)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  let idx=-1;for(let i=0;i<L.length;i++)if(t>=LEAD+L[i][0]-0.05)idx=i;
  // 다음 줄 전까지는 이전 자막 유지(null은 짧은 공백 뒤 다음 줄이 없을 때만 숨김)
  while(idx>=0&&L[idx][1]===null){const nx=L[idx+1];if(nx&&t>=LEAD+nx[0]-0.6&&nx[0]-L[idx][0]<0.9){idx--;}else break}
  if(idx<0||!L[idx][1]){el.style.opacity=0;return}
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=L[idx][1]}
  const st=LEAD+L[idx][0];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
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
.kphone .screen{position:relative;width:100%;height:100%;border-radius:60px;background:#ffffff;overflow:hidden}
.kphone .head{height:130px;display:flex;align-items:center;justify-content:center;gap:14px;padding:30px 40px 0;font-size:46px;font-weight:800;color:#111;background:#f6f6f8;border-bottom:2px solid #e2e2e6}
.kphone .head small{font-size:32px;color:#666;font-weight:700}
.kphone .msgs{position:absolute;left:0;right:0;top:180px;bottom:120px;padding:20px 30px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;gap:16px;overflow:hidden}
.kphone .row{display:flex;align-items:flex-end;gap:10px}
.kphone .row.me{justify-content:flex-end}
.kphone .b{max-width:520px;font-size:46px;line-height:1.3;padding:16px 26px;border-radius:36px;background:#e9e9eb;color:#111;font-weight:500}
.kphone .me .b{background:#0a84ff;color:#fff}
.kphone .un{font-size:28px;font-weight:700;color:#8e8e93;min-width:10px;text-align:right}
.kphone .tm{font-size:26px;color:#556;}
.kphone .meta{display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.kphone .sys{align-self:center;font-size:26px;color:#8e8e93;background:transparent;padding:6px 22px;border-radius:999px}
.kphone .inp{position:absolute;left:0;right:0;bottom:0;height:120px;background:#fff;display:flex;align-items:center;padding:0 30px;gap:18px;box-sizing:border-box}
.kphone .inp .box{flex:1;height:76px;border-radius:38px;background:#fff;border:3px solid #d8d8dc;display:flex;align-items:center;padding:0 28px;font-size:42px;color:#222;font-weight:600;white-space:nowrap;overflow:hidden}
.kphone .inp .sd{width:72px;height:72px;border-radius:50%;background:#0a84ff;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:#fff}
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
