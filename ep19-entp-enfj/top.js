// ===== 궁합편: ENTP♂ × ENFJ♀ 커플이라면? (한 커플 시점) =====
const C_T='#ffb84d', C_F='#ff8fa8';
const TB={bg:'#fff0d4',fg:'#7a4a00'}, FB={bg:'#ffe3ea',fg:'#9a2346'};
const TM=await (await fetch('timing.json')).json();   // build_audio.py 가 만든 장면 길이·자막 시각·효과음 마크
const CAPS={
 0:["ENTP 남자랑 ENFJ 여자가 사귀면?","ENTP가 말도 안 되는 아이디어를 내도,","ENFJ는 \"천재다!\"라고 해 줘요.","신난 ENTP는 하루에 아이디어를 마흔일곱 개 내요.","실행한 건, 하나도 없어요."],
 1:["ENFJ는 친구들 고민 상담만","하루 두 시간이에요.","옆에서 기다리던 ENTP는,","몰래 웃긴 쪽지를 들이밀어요.","결국 ENFJ는,","상담하다 웃음이 터졌어요."],
 2:["ENFJ는 남자친구도 키워요.","미루기 대장 ENTP한테,","칭찬 스티커판을 줬어요.","\"나 애야?\" 하던 ENTP는,","지금 스티커 112개 모았어요."],
 3:["ENFJ가 부모님께 인사드리는 날,","ENTP한테 예상 질문 카드까지 만들어 줬어요.","그런데 ENTP는 카드 대신,","아버지랑 아재 개그를 주고받았어요.","지금은 둘이,","따로 낚시 다녀요."],
 4:["싸우면 ENFJ는","두 시간짜리 진지한 대화를 준비해요.","ENTP 집중력은 15분이에요.","근데 이상하게,","그 15분이면 화해가 끝나요."],
 5:["모두를 챙기는 ENFJ도,","지치는 날이 있어요.","그날 ENTP가,","처음으로 아이디어 하나를","끝까지 만들었어요.","여자친구 전용,","칭찬 자판기요."],
};
const CAPT=TM.capt;   // 장면별 자막 시작 시각(장면 기준 초, LEAD 포함)
let LEAD=0.25,VOICE=[];
window.setTiming=(lead,voice)=>{LEAD=lead;VOICE=voice};
function caption(si,t){
  const parts=CAPS[si];if(!parts)return;
  let el=ui.querySelector('.cap');if(!el){el=document.createElement('div');el.className='cap out';ui.appendChild(el)}
  const starts=CAPT[si];const vEnd=TM.vend[si];
  let idx=0;for(let i=0;i<parts.length;i++)if(t>=starts[i]-0.05)idx=i;
  if(el.dataset.i!=idx){el.dataset.i=idx;el.textContent=parts[idx]}
  const st=starts[idx];
  const k=pop((t-st+0.05)/0.18);el.style.transform=`scale(${0.85+0.15*k})`;el.style.opacity=Math.min(clamp01((t-st+0.1)/0.1),1-clamp01((t-vEnd-0.6)/0.25));
}
const capAt=(si,i)=>CAPT[si][i];
const MK=(si,k)=>TM.M[si][k];
{const st=document.createElement('style');st.textContent=`
.slip{position:absolute;left:170px;right:170px;top:330px;background:#fffdf4;border-radius:14px;box-shadow:0 24px 60px rgba(40,20,40,.35);padding:46px 50px 56px;box-sizing:border-box;text-align:center;transform-origin:50% 100%;
  background-image:radial-gradient(circle at 20px 50%,transparent 9px,#fffdf4 10px);}
.slip .sh{font-size:32px;color:#c58aa0;font-weight:900;letter-spacing:3px;margin-bottom:20px}
.slip .sb{font-size:68px;color:#4a2a3a;font-weight:900;line-height:1.3;word-break:keep-all}
.slip .sf{font-size:30px;color:#999;font-weight:700;margin-top:26px}
.ideas{position:absolute;left:120px;right:120px;top:300px;background:#fffef2;border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.35);padding:36px 46px 40px;box-sizing:border-box;
  background-image:repeating-linear-gradient(#fffef2 0 62px,#d6e2f4 62px 65px);transform-origin:50% 0}
.ideas .ih{font-size:46px;font-weight:900;color:#a85a00;margin-bottom:18px;display:flex;justify-content:space-between;align-items:baseline}
.ideas .ih small{font-size:30px;color:#999}
.ideas .ir{font-size:40px;font-weight:700;color:#555;height:65px;line-height:65px;display:flex;gap:18px;align-items:center}
.ideas .ir .n{color:#bbb;width:70px;font-weight:900}
.ideas .ir.dim{opacity:.45}
.ideas .ir.go{color:#c2185b;font-weight:900;background:rgba(255,143,168,.18);border-radius:12px;padding:0 10px;margin:0 -10px}
.ideas .ck{display:inline-block;width:56px;height:56px;border-radius:50%;background:#3cc47a;color:#fff;text-align:center;line-height:56px;font-size:40px;font-weight:900;margin-left:auto}
.cta{position:absolute;left:90px;right:90px;top:1250px;text-align:center;background:#fff;border-radius:999px;padding:22px 30px;font-size:46px;font-weight:900;color:#c2185b;box-shadow:0 14px 40px rgba(0,0,0,.3)}
.cta b{color:#f08a00}
.gauge{position:absolute;left:50%;top:330px;width:560px;margin-left:-280px;background:rgba(255,255,255,.95);border-radius:30px;padding:18px 26px;box-sizing:border-box;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.gauge .gl{font-size:36px;font-weight:900;color:#555;display:flex;justify-content:space-between;margin-bottom:10px}
.gauge .gb{height:34px;border-radius:17px;background:#eee;overflow:hidden}
.gauge .gf{height:100%;border-radius:17px;background:linear-gradient(90deg,#ff7a5a,#ffb84d)}
`;document.head.appendChild(st)}
