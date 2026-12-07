// ===== [EN] #010 couples edition: ENTP boyfriend × INFP girlfriend (한 커플 시점, 영어판) =====
const C_T='#ffc04d', C_F='#c9a8ff';
const TB={bg:'#fff0cc',fg:'#6a4300'}, FB={bg:'#ece2ff',fg:'#4a2f86'};
const CAPS={"0": ["What if an ENTP boyfriend\nand an INFP girlfriend\nstarted dating?", "\"What would you do\nif I turned into a bug?\"", "Before answering, the ENTP\nfires back twenty questions.", "Since when? Can you talk?", "He checks every condition.\nThen, finally, he answers.", "\"…I'd keep you.\""], "1": ["An INFP can't just\nchange a profile pic.", "She picks 47 candidates\nand agonizes for three days.", "Then the ENTP\nglances at it.", "\"They all look the same.\"", "Hurt, the INFP deleted her\nprofile pic that night.", "Seeing the blank icon,\nthe ENTP felt guilty."], "2": ["An ENTP shows love\nby teasing.", "And an INFP has\nthe cutest reactions.", "So honestly,\nthey're a perfect match."], "3": ["An INFP can write a whole\nnovel from one period.", "Boredom, a breakup,\ngrowing old with three cats.\nShe went through all of it.", "The ENTP was just using\nvoice-to-text while driving."], "4": ["An ENTP has\nway too many plans.", "The INFP says,\n\"It's fine!\"", "But quietly, she keeps a tally\nof every little hurt.", "The ENTP genuinely\nthinks she's fine."], "5": ["When it comes to \"what ifs,\"\nneither of them ever stops.", "\"What if only the two of us\nwere left on Earth?\"", "By 4 AM, they've founded\na country together."], "6": ["An ENTP can win\nany argument.", "But with an INFP,\nhe loses on purpose.", "And the INFP remembers\nthe sneakers he mentioned\nthree months ago.", "Then she buys them for him."]};
// 음성의 실제 쉼 위치(silencedetect)로 맞춘 자막 시작 시각(음성 기준 초)
const CAPT={"0": [0.0, 4.41, 7.62, 11.11, 13.12, 17.3], "1": [0.0, 2.83, 6.67, 8.87, 10.35, 13.86], "2": [0.0, 2.63, 5.25], "3": [0.0, 3.32, 7.72], "4": [0.0, 2.66, 4.75, 7.83], "5": [0.0, 3.13, 6.53], "6": [0.0, 2.45, 5.07, 9.82]};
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
{const st=document.createElement('style');st.textContent=`
.pgrid{position:absolute;left:24px;right:24px;top:180px;bottom:24px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:150px;gap:10px;align-content:start}
.pt{border-radius:16px;position:relative;overflow:hidden}
.pt .hd{position:absolute;left:50%;top:34px;width:56px;height:56px;margin-left:-28px;border-radius:50%;background:#f3cfae}
.pt .hr{position:absolute;left:50%;top:26px;width:64px;height:40px;margin-left:-32px;border-radius:32px 32px 10px 10px;background:#5a3826}
.pt .bd{position:absolute;left:50%;top:92px;width:86px;height:70px;margin-left:-43px;border-radius:30px 30px 0 0;background:#c9a8ff}
.pt .ck{position:absolute;right:8px;top:6px;font-size:26px;font-weight:900;color:#fff}
.prof{position:absolute;left:0;right:0;top:170px;text-align:center}
.prof .av{width:340px;height:340px;border-radius:50%;margin:0 auto;position:relative;overflow:hidden}
.prof .nm{margin-top:26px;font-size:54px;font-weight:900;color:#222}
.prof .st{margin-top:10px;font-size:34px;color:#888;font-weight:700}
.btn{position:absolute;left:60px;right:60px;height:110px;border-radius:30px;font-size:46px;font-weight:900;display:flex;align-items:center;justify-content:center}
.tap{position:absolute;width:90px;height:90px;border-radius:50%;background:rgba(80,80,90,.35);border:6px solid rgba(255,255,255,.9)}
.bigmsg{position:absolute;left:90px;right:90px;top:360px;border-radius:44px;background:#fff;box-shadow:0 24px 60px rgba(30,20,70,.35);padding:30px 40px;box-sizing:border-box}
.bigmsg .who{font-size:34px;color:#888;font-weight:700;margin:0 0 10px 4px}
.bigmsg .b{font-size:96px;font-weight:900;color:#222;max-width:none;background:#ffe3a8;display:inline-block;border-radius:40px;padding:14px 44px}
.chatp{position:absolute;left:80px;right:80px;top:330px;border-radius:44px;background:#c9dbea;box-shadow:0 24px 60px rgba(20,20,60,.4);padding:0 0 30px;overflow:hidden}
.chatp .cht{height:96px;display:flex;align-items:center;padding:0 40px;font-size:42px;font-weight:900;color:#222;background:rgba(255,255,255,.55);margin-bottom:20px}
.chatp .rw{display:flex;align-items:flex-end;gap:14px;padding:10px 34px;transform-origin:left bottom}
.chatp .av2{width:70px;height:70px;border-radius:26px;background:#ffc04d;flex:none}
.chatp .bb{font-size:46px;font-weight:700;background:#fff;color:#222;border-radius:30px;padding:16px 28px}
.chatp .old .bb{opacity:.75}
.chatp .tm{font-size:26px;color:#5a6a7a;font-weight:700}
.chatp .dv{align-self:center;margin:14px auto 4px;width:140px;text-align:center;font-size:28px;color:#fff;background:rgba(0,0,0,.2);border-radius:999px;padding:4px 0}
.chatp .big{font-size:84px;font-weight:900;padding:12px 70px 12px 36px;background:#fff}
.dot{display:inline-block;position:relative;color:#222}
.ring{position:absolute;border-radius:50%;border:12px solid #e2335a}
`;document.head.appendChild(st)}
