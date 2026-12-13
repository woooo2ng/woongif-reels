// ===== [EN] ISFP × ISFP couple (영어판, 일본판 코드 기반) =====
const C_M='#7fe3b4', C_W='#9df2c8';
const MB={bg:'#e3fbef',fg:'#1f6b4a'}, WB={bg:'#fff0f5',fg:'#8a2f56'};
const CAPS={
 "0":["What if an ISFP boyfriend\nand an ISFP girlfriend\nwere a couple?","First date.\nThey both showed up\n30 minutes early.","But going in first\nfelt too embarrassing,","so they both hid.","Behind the same pillar."],
 "1":["Even at karaoke, neither\nof them wants to sing first.","Two hours. 24 songs queued.\nZero songs sung.","And they even extended."],
 "2":["\"Let's take a trip!\"\nThey both say it, thrilled.","They saved 87\nplaces to stay.","Three months later, they took\na walk around the neighborhood\nand said,","\"That trip was so fun.\""],
 "3":["On date day at home,\nsix hours of just lying around.","They talked three times.","And both call it\nthe best date ever."],
 "4":["When they fight, neither\nof them can say a word.","So they decided to\nwrite it all in a letter.","But the complaint was one line.\nThe things they love?\nThree pages."],
 "5":["Fifty years later,\ntheir dates haven't changed.","And every single time,\nit's still the best date ever."]
};
const CAPT={"0": [0, 5.07, 8.51, 10.99, 12.35], "1": [0.09, 3.37, 7.73], "2": [0, 3.55, 6.03, 8.91], "3": [0.04, 3.8, 5.52], "4": [0.09, 2.93, 5.17], "5": [0.07, 2.83], "6": [0.05, 2.17]};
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
{const st=document.createElement('style');st.textContent=`
.lchat{position:absolute;left:70px;right:70px;top:340px;border-radius:44px;background:#8cabd9;box-shadow:0 24px 60px rgba(20,20,60,.35);padding:0 0 30px;overflow:hidden}
.lchat .cht{height:96px;display:flex;align-items:center;padding:0 40px;font-size:42px;font-weight:900;color:#fff;background:rgba(0,0,0,.15);margin-bottom:24px}
.lchat .rw{display:flex;align-items:flex-end;gap:14px;padding:10px 30px;transform-origin:left bottom}
.lchat .rw.me{flex-direction:row-reverse;transform-origin:right bottom}
.lchat .av2{width:70px;height:70px;border-radius:50%;background:${C_M};flex:none}
.lchat .bb{font-size:46px;font-weight:700;background:#fff;color:#222;border-radius:34px;padding:18px 30px;line-height:1.3}
.lchat .me .bb{background:#8de055}
.lchat .tm{font-size:26px;color:#fff;font-weight:700;white-space:nowrap}
.fav{position:absolute;left:70px;right:70px;top:250px;border-radius:44px;background:#fff;box-shadow:0 24px 60px rgba(20,40,40,.3);overflow:hidden}
.fav .hd{height:100px;display:flex;align-items:center;justify-content:space-between;padding:0 40px;font-size:46px;font-weight:900;color:#222;border-bottom:3px solid #eee}
.fav .hd b{color:#ff4f7b}
.fav .it{display:flex;align-items:center;gap:24px;padding:18px 34px;border-bottom:2px solid #f1f1f1}
.fav .ph{width:120px;height:90px;border-radius:18px;flex:none}
.fav .nm{flex:1;font-size:40px;font-weight:800;color:#333}
.fav .hr{font-size:52px;color:#ff4f7b}
.letter{position:absolute;left:110px;right:110px;top:330px;height:880px;border-radius:20px;background:#fffdf6;box-shadow:0 24px 60px rgba(60,40,20,.3);padding:56px 60px;box-sizing:border-box;
 background-image:repeating-linear-gradient(transparent 0 86px,#cfe3f5 86px 89px);background-position:0 150px}
.letter h3{margin:0 0 20px;font-size:52px;font-weight:900;color:#c0476e}
.letter p{margin:0;font-size:42px;line-height:89px;font-weight:700;color:#333;white-space:nowrap}
.letter .pg{position:absolute;right:44px;bottom:30px;font-size:36px;font-weight:900;color:#999}
.tvs{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:900}
`;document.head.appendChild(st)}
