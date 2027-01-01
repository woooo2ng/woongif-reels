// ===== 새해 특집: MBTI별 새해 계획, 3일 뒤 (빼빼로편과 같은 16칸 아파트 · 태형 내레이션) =====
const TYPES=[
 ['ISFP','#6fe0aa','첫날은 쉬고, 월요일부터 하기로 함'],
 ['ESTJ','#66c2a5','가족 계획까지 전부 관리함'],
 ['INFP','#c3a6ff','새해 첫 곡을 3일째 고르는 중'],
 ['INTJ','#8fa0ff','10년 치 계획을 이미 세워 놓음'],
 ['ESFP','#c8ff4d','아껴 쓰겠다고 가계부부터 삼'],
 ['INTP','#6fd3e0','왜 1월 1일이 새해인지부터 찾아봄'],
 ['ESFJ','#ff9e8a','약속 줄인다더니 달력이 꽉 참'],
 ['INFJ','#e0a3ff','남 신경 안 쓴다더니 새벽까지 신경 씀'],
 ['ESTP','#ff6b6b','계획표 쓸 시간에 벌써 다 하고 옴'],
 ['ISFJ','#a8e6a1','귀찮은 일 거절하기로 하고 바로 들어줌'],
 ['ENTJ','#b58cff','1년 목표를 3일 만에 끝냄'],
 ['ISTJ','#8fbfff','작년 계획표에서 연도만 고침'],
 ['ENFJ','#ffb3d9','친구 계획만 챙기다 내 계획은 빈칸'],
 ['ENTP','#ffa94d','계획 안 세우기가 계획'],
 ['ENFP','#ff8fc8','목표 100개 적고 플래너를 잃어버림'],
 ['ISTP','#ffd166','계획이 없어서 스트레스도 없음'],
];
let DURS=[2.4,...TYPES.map(()=>3.0),3.8],LEAD=0.1;
window.setTiming=(lead,voice)=>{LEAD=lead;DURS=voice.map((v,i)=>v+lead+0.15+(i==voice.length-1?1:0))};
{const st=document.createElement('style');st.textContent=`
.ptag{position:absolute;left:50%;transform:translateX(-50%);top:215px;background:#ffd84d;color:#3a2a00;font-weight:900;font-size:50px;padding:6px 28px;border-radius:16px;white-space:nowrap}
.mb{position:absolute;left:0;right:0;top:290px;text-align:center;font-size:190px;letter-spacing:-4px;line-height:1.1}
.num{position:absolute;right:60px;top:228px;font-size:40px;font-weight:900;color:#fff;background:rgba(0,0,0,.28);border-radius:999px;padding:4px 20px}
.tag{top:240px}
.title1{top:330px;font-size:120px}
.title2{top:480px;font-size:170px;color:#ff5a6e}
.cap{font-size:60px;top:1300px}
.end3{position:absolute;left:50%;top:1330px;white-space:nowrap;background:rgba(255,255,255,.92);color:#3a2a55;font-weight:900;font-size:44px;padding:14px 40px;border-radius:999px;opacity:0}
.flash{position:absolute;inset:0;background:#fff;pointer-events:none;opacity:0}
.end1{position:absolute;left:0;right:0;top:250px;text-align:center;font-size:100px;letter-spacing:-3px;line-height:1.2}
.end2{position:absolute;left:0;right:0;top:520px;text-align:center;font-size:56px}
`;document.head.appendChild(st)}
function div(cls,html,parent=ui){const d=document.createElement('div');d.className=cls;if(html!=null)d.innerHTML=html;parent.appendChild(d);return d}
function popEl(el,t,t0,base=''){const k=pop((t-t0)/0.3);el.style.transform=`${base} scale(${k})`;el.style.opacity=clamp01((t-t0)/0.08)}
