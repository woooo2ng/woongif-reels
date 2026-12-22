// ===== 빼빼로데이 특별편: 빼빼로 받았을 때 MBTI별 반응 (음성 없음) =====
const TYPES=[['ISTP', '#ffd166', "굳이? 하고 자기 전에 또 들어감"], ['ENFP', '#ff8fc8', '친구한테 전화해서 걱정부터 함'], ['ISTJ', '#8fbfff', '사기인지 아닌지 후기부터 찾아봄'], ['INFP', '#c3a6ff', '설레긴 하는데… 결국 창을 닫음'], ['ESTP', '#ff6b6b', '진 사람이 신청하기 했는데 본인이 짐'], ['INTJ', '#8fa0ff', '안 믿는다면서 조건은 다 읽음'], ['ESFJ', '#ff9e8a', '민망해서 같이 할 친구부터 구함'], ['ISFP', '#6fe0aa', '내일 하려다 신청 기간이 지남'], ['ENTP', '#ffa94d', '안 믿는다면서 궁합표는 보고 있음'], ['ISFJ', '#a8e6a1', '아는 사람이 볼까 봐 그게 제일 걱정'], ['ESTJ', '#66c2a5', '언제 만나는지 일정부터 확인'], ['INFJ', '#e0a3ff', '관심 없는 척하는데 캡처는 해 놓음'], ['ESFP', '#c8ff4d', '한다고 다 말해 놓고 신청은 안 함'], ['INTP', '#6fd3e0', '궁금해서 댓글만 40개 읽음'], ['ENFJ', '#ffb3d9', '난 괜찮다면서 친구한테 링크 보냄'], ['ENTJ', '#b58cff', '안 되면 말고. 3분 만에 끝내고 잊음']];
let DURS=[2.4,...TYPES.map(()=>3.0),3.8],LEAD=0.1;
window.setTiming=(lead,voice)=>{LEAD=lead;DURS=voice.map((v,i)=>v+lead+0.15+(i==voice.length-1?2:0))};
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
