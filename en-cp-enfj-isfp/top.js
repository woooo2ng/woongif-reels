// ===== 궁합편: ENFJ♂ × ISFP♀ 커플이라면? (한 커플 시점) =====
const C_E='#ff8fa8', C_W='#9df2c8';
const EB={bg:'#ffe3ea',fg:'#a8304e'}, WB={bg:'#e3fbef',fg:'#1f6b4a'};
const CAPS={"0": ["What if an ENFJ boyfriend\nand an ISFP girlfriend\nwere a couple?", "On day 100, the ENFJ planned\nan event with every customer\nin the café.", "The ISFP was happy.", "And also wanted\nto sink into the ground."], "1": ["ENFJs hand out compliments\nlike breathing.", "Every time, the ISFP goes \"Oh, noooo~\"\nthen replays it at home\nfor three hours."], "2": ["The ISFP had been going to the same little shop for three years.\nShe finally brought the ENFJ.", "She had never said a word to the owner.\nIn five minutes, the ENFJ followed the owner back\nand got a free gift."], "3": ["The ISFP always replies \"yup.\"", "But the ENFJ can read her\nwhole mood from those three letters.", "One day, a \"k.\" came.", "Twelve minutes later,\nthe ENFJ was at her door\nwith hot taiyaki."], "4": ["The ENFJ remembers everyone's birthday,\nbut on his own, nobody reached out.", "…Everyone must be busy?", "That day, the ISFP, terrified of crowds,\nthrew a party for the first time.", "She made 21 phone calls\nto invite everyone."], "5": ["Do you know any\nENFJ and ISFP couples?", "Tag them in the comments!"]};
const CAPT={"0": [0, 4.98, 10.26, 12.13], "1": [0, 3.01], "2": [0, 6.15], "3": [0, 2.72, 6.45, 8.45], "4": [0, 5.29, 7.09, 12.86], "5": [0, 3.0]};
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  const starts=CAPT[si].map(x=>LEAD+x);
  let idx=0;for(let i=0;i<parts.length;i++)if(t>=starts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=starts[idx];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=clamp01((t-st+0.1)/0.1);
}
const capAt=(si,i)=>LEAD+CAPT[si][i];
const vEnd=si=>LEAD+VOICE[si];
// 효과음 이벤트: 장면 안 시각(초) — sfx.py가 읽어서 배치
const EV={};
function ev(si,t,kind,vol=1){(EV[si]=EV[si]||[]).push([+t.toFixed(3),kind,vol])}
window.getEV=()=>EV;
{const st=document.createElement('style');st.textContent=`
.kphone{position:absolute;left:150px;top:230px;width:780px;height:980px;border-radius:80px;background:#1b1b22;padding:22px;box-sizing:border-box;box-shadow:0 30px 70px rgba(60,40,90,.35)}
.kscr{position:relative;width:100%;height:100%;border-radius:60px;background:#b9d0e4;overflow:hidden}
.khd{height:96px;display:flex;align-items:center;gap:18px;padding:0 44px;font-size:42px;font-weight:900;color:#222;background:rgba(255,255,255,.6)}
.kms{position:absolute;left:0;right:0;top:96px;bottom:0;padding:20px 30px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;overflow:hidden}
.krw{display:flex;gap:12px;align-items:flex-end;transform-origin:left bottom;flex:none}
.krw.me{justify-content:flex-end;transform-origin:right bottom}
.kav{width:68px;height:68px;border-radius:26px;background:${C_E};flex:none}
.kb{font-size:40px;font-weight:600;background:#fff;color:#222;border-radius:28px;padding:14px 24px;max-width:470px}
.me .kb{background:#ffe86b}
.kpic{width:300px;height:220px;border-radius:24px;flex:none;box-shadow:0 4px 10px rgba(0,0,0,.12)}
.popup{position:absolute;left:120px;right:120px;top:250px;background:#fff;border-radius:28px;box-shadow:0 24px 60px rgba(20,20,60,.4);overflow:hidden;transform-origin:50% 100%}
.popup .bar{height:70px;background:#26307a;display:flex;align-items:center;gap:14px;padding:0 26px;color:#fff;font-size:32px;font-weight:900}
.popup .bar i{width:22px;height:22px;border-radius:50%;display:inline-block}
.popup .bd{padding:24px 36px 30px;font-size:44px;font-weight:800;color:#333;line-height:1.55;min-height:250px}
.popup .bd b{color:#e2455a}
.popup .cur{display:inline-block;width:5px;height:46px;background:#26307a;vertical-align:middle;margin-left:4px}
.check{position:absolute;left:540px;top:120px;width:470px;background:#fff;border-radius:26px;box-shadow:0 16px 40px rgba(20,20,60,.3);padding:18px 26px;box-sizing:border-box;transform-origin:50% 0}
.check .ct{font-size:34px;font-weight:900;color:#26307a;margin-bottom:6px;display:flex;justify-content:space-between}
.check .ln{font-size:32px;font-weight:700;color:#444;padding:4px 0;display:flex;gap:12px;align-items:center}
.check .bx{width:32px;height:32px;border-radius:8px;border:4px solid #7a8cff;box-sizing:border-box;flex:none;position:relative}
.check .bx.on{background:#7a8cff}
.check .bx.on::after{content:'✔';position:absolute;left:3px;top:-8px;color:#fff;font-size:26px;font-weight:900}
.photo{position:absolute;width:560px;height:660px;left:260px;top:330px;background:#fff;border-radius:10px;box-shadow:0 20px 50px rgba(0,0,0,.35);padding:26px 26px 0;box-sizing:border-box;transform-origin:50% 100%}
.photo canvas{width:508px;height:508px;border-radius:4px;display:block}
.photo .pc{font-size:34px;font-weight:900;color:#555;text-align:center;margin-top:20px}
.album{position:absolute;left:40px;right:40px;top:230px;height:900px;border-radius:30px;background:#f4ead8;box-shadow:0 30px 70px rgba(40,20,0,.4);display:flex;padding:30px;box-sizing:border-box;gap:30px}
.album .pg{flex:1;background:#fffdf6;border-radius:14px;padding:34px 26px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;position:relative}
.album .pg canvas{width:400px;height:400px;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,.2);background:#fff}
.album .dt{margin-top:28px;font-size:34px;font-weight:900;color:#26307a}
.album .mm{margin-top:12px;font-size:40px;font-weight:800;color:#333;text-align:center;line-height:1.35;word-break:keep-all}
.album .tp{position:absolute;top:14px;width:120px;height:40px;background:rgba(255,216,77,.75);transform:rotate(-4deg)}
.acover{position:absolute;left:190px;right:190px;top:280px;height:860px;border-radius:24px;background:#7a8cff;box-shadow:0 30px 70px rgba(20,20,80,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;transform-origin:0 50%}
.acover .lb{background:#fffdf6;border-radius:16px;padding:30px 40px;font-size:60px;font-weight:900;color:#26307a;text-align:center;line-height:1.3}
.acover .sm{font-size:40px;font-weight:900;color:#fff}
.split{position:absolute;left:0;right:0;top:956px;height:8px;background:#fff;box-shadow:0 0 12px rgba(0,0,0,.4)}
.slab{position:absolute;left:40px;background:rgba(255,255,255,.92);border-radius:999px;padding:8px 26px;font-size:40px;font-weight:900;color:#333}
`;document.head.appendChild(st)}
