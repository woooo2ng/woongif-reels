// ===== #008 온 세상이 INTJ라면? =====
const C_T='#8fa0ff';
const TB={bg:'#dfe4ff',fg:'#2a3570'};
const CAPS={
 0:["What if everyone was INTJ?","Everyone's smiling…","but really, they're all just\nin social mode."],
 1:["Last-minute plans?","Everyone already has plans.","The plan is being\nhome alone."],
 2:["Even the election is online,","because meeting in person\nis inefficient.","Everyone joins\nten minutes early,","and being late\nis against the law."],
 3:["The outgoing leader skips\nthe farewell speech,","because the future\nmatters more.","Platforms were shared\nin advance,","and of course,\neveryone read them."],
 4:["Voting takes three seconds,","and the winning platform is\nmostly animal welfare.","Humans? You're on your own."],
 5:["On trips, they plan\nA, B, and C.","So when it rains,\nnobody panics."],
 6:["They know they fall\nhopelessly in love,","so they start with denial.","But in the end,\nit's one person.","For life."],
 7:["Robots, you say?","They actually cry the most.","Only around animals."],
};
// 음성의 실제 쉼 위치(silencedetect)로 맞춘 자막 시작 시각(음성 기준 초)
const CAPT=/*CAPT*/{"0": [0, 2.3, 3.7], "1": [0.05, 1.16, 2.71], "2": [0.01, 1.6, 3.78, 5.49], "3": [0.06, 2.28, 4.13, 5.58], "4": [0.06, 1.58, 4.43], "5": [0.07, 2.62], "6": [0.08, 2.16, 3.53, 5.71], "7": [0.08, 1.27, 3.16]}/*END*/;
const CAPW={};
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  let starts;
  if(CAPT[si])starts=CAPT[si].map(x=>LEAD+x);
  else{const L=CAPW[si]||parts.map(p=>p.length);const v=VOICE[si]||3,tot=L.reduce((a,b)=>a+b,0);starts=[];let acc=LEAD;for(let i=0;i<parts.length;i++){starts.push(acc);acc+=v*L[i]/tot}}
  let idx=0;for(let i=0;i<parts.length;i++)if(t>=starts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=starts[idx];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const capAt=(si,i)=>LEAD+CAPT[si][i];
// 추가 스타일
{const st=document.createElement('style');st.textContent=`
.conf{position:absolute;left:50px;right:50px;top:300px;height:900px;border-radius:44px;background:#20243a;box-shadow:0 30px 70px rgba(30,30,80,.35);overflow:hidden}
.confh{height:84px;display:flex;align-items:center;justify-content:space-between;padding:0 34px;color:#fff;font-size:36px;font-weight:900}
.confh .rec{background:#ff5a6e;border-radius:999px;padding:4px 18px;font-size:28px}
.grid{position:absolute;left:18px;right:18px;top:96px;bottom:18px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.tile{position:relative;border-radius:20px;background:#3a4060;overflow:hidden}
.tile .nm{position:absolute;left:10px;bottom:6px;font-size:22px;color:#fff;font-weight:700;opacity:.9}
.tile .ok{position:absolute;right:10px;top:8px;font-size:30px;font-weight:900;color:#7dffb0}
.face{position:absolute;left:50%;top:50%;width:92px;height:92px;margin:-56px 0 0 -46px;border-radius:50%}
.face .hair{position:absolute;left:-4px;right:-4px;top:-8px;height:46px;border-radius:50px 50px 14px 14px}
.face .eye{position:absolute;top:44px;width:9px;height:13px;background:#1a1a1a;border-radius:4px}
.face .mouth{position:absolute;left:36px;top:68px;width:20px;height:4px;background:#5a2a2a;border-radius:2px}
.face .book{position:absolute;left:-22px;top:46px;width:136px;height:92px;border-radius:8px;background:#fff7d6;box-shadow:0 4px 0 rgba(0,0,0,.25)}
.face .book i{position:absolute;left:12px;height:9px;border-radius:3px;background:#fff06a}
.face .book b{position:absolute;top:-14px;width:16px;height:26px;border-radius:3px}
.wait{background:#2b2f45!important}
.wait .face{opacity:.35}
.wait .ld{position:absolute;left:0;right:0;top:50%;margin-top:-20px;text-align:center;color:#fff;font-size:30px;font-weight:900}
.big{position:absolute;left:0;right:0;text-align:center}
.poster{position:absolute;left:110px;right:110px;top:300px;height:880px;border-radius:30px;background:#fffdf4;box-shadow:0 30px 70px rgba(60,40,90,.35);padding:50px 56px;box-sizing:border-box;color:#2a3570}
.poster h1{margin:0;font-size:84px;letter-spacing:-3px;text-align:center}
.poster h2{margin:6px 0 34px;font-size:40px;text-align:center;color:#7a83b8}
.poster li{font-size:52px;font-weight:900;margin:10px 0;list-style:none}
.poster .small{position:absolute;right:56px;bottom:40px;font-size:30px;color:#9a9ab0;font-weight:700}
.chat{position:absolute;overflow:hidden;border-radius:30px;background:#2a2f48}
.chat .ln{color:#fff;font-size:30px;font-weight:700;padding:4px 18px;white-space:nowrap}
.chat .ln b{color:#9fb0ff;margin-right:8px}
.heartfill{position:absolute;left:50%;top:50%;font-size:300px;color:#ff7aa8;line-height:1;transform:translate(-50%,-50%)}
`;document.head.appendChild(st)}
