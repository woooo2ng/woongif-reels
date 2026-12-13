// ---------- 0: 인파 + 카운터 2,000+ 쾅 + 마감 D-3 도장 ----------
S[0]=()=>{
  bgEl.style.background='linear-gradient(#20244f 0%,#4b3f86 40%,#b37aa8 72%,#ffc2a8 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xc0a6c9,16,60);LIGHT(scene);
  const r=rng(971);snowStreet(scene,r,{lamps:[[-2.9,-2],[2.9,-7],[-2.9,-12]]});const sf=snowfall(scene,190,r,[16,22]);xtree(scene,0,-7,1.25);
  const ppl=[];for(let i=0;i<40;i++){const row=Math.floor(i/6),c=i%6;const x=-2.7+c*1.08+(row%2)*0.5+(r()-0.5)*0.3,z=1.6-row*1.25;if(Math.abs(x)>3.2)continue;
    const p=guy(i%3?'남':'여',i+7,{scarf:i%3===0});scene.add(p);givePhone(p);const side=x<0?-1:1;
    ppl.push({p,x,z,sx:side*(5+r()*3),sz:z+4+r()*6,at:0.02+i*0.045,ph:r()*6})}
  const cf=confetti(scene,100,r);
  ui.innerHTML=`<div class="counter"><small>웅이프 크리스마스 MBTI 소개팅</small><div>지금까지 <b class="cn">0</b>명 신청</div></div>
   <div class="boom out" style="opacity:0"><em>2,000명</em><br>넘게 신청!</div><div class="d3"><small>신청 마감</small>D-3</div>`;
  const ce=ui.querySelector('.counter'),cn=ui.querySelector('.cn'),bm=ui.querySelector('.boom'),d3=ui.querySelector('.d3');
  const cam=new THREE.PerspectiveCamera(50,W/H,0.1,200);const END=LEAD+MK[0].boom,TD=LEAD+MK[0].d3;
  return t=>{
    sf(t);
    ppl.forEach(o=>{const k=ease((t-o.at)/0.6);o.p.position.set(o.sx+(o.x-o.sx)*k,0,o.sz+(o.z-o.sz)*k);
      if(k<1){walkPose(o.p,t*14+o.ph,0.65);o.p.rotation.y=Math.atan2(o.x-o.sx,o.z-o.sz)}
      else{stand(o.p);o.p.rotation.y=Math.atan2(-o.x*0.25,1);phonePose(o.p,1);o.p.userData.hip.position.y=0.8+(t>END?Math.abs(Math.sin((t-END)*9+o.ph))*0.15*Math.max(0,1-(t-END)/1.6):0)}});
    const c=t<END?Math.floor(1999*Math.pow(ease(clamp01((t-0.05)/(END-0.05))),1.3)):0;cn.textContent=t>=END?'2,000+':c.toLocaleString();
    const bump=t>=END?1+0.2*Math.max(0,1-(t-END)/0.35):1;ce.style.transform=`translateX(-50%) scale(${pop(t/0.3)*bump})`;
    bm.style.opacity=clamp01((t-END)/0.08);bm.style.transform=`scale(${pop((t-END)/0.35)}) rotate(-3deg)`;
    const k3=t-TD;d3.style.opacity=clamp01(k3/0.05);d3.style.transform=`translateX(-50%) rotate(4deg) scale(${k3<0?2.4:1+1.3*Math.max(0,1-k3/0.15)})`;
    cf(t-END,0,3.5,-3);
    // 정면 낮은 곳에서 위로 솟구치는 카메라 (7편의 사선 하강과 반대)
    const k=ease(t/2.2);cam.position.set(Math.sin(t*0.5)*0.3,1.2+8.2*k,4+6*k);cam.lookAt(0,1.4+0.6*(1-k),-3);
    caption(0,t);renderer.render(scene,cam);
  };
};
// ---------- 단계 배지: 큰 숫자가 가운데 쾅 → 왼쪽 위로 날아가 붙음 ----------
function stepUI(n,word){
  ui.insertAdjacentHTML('beforeend',`<div class="sdots">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div><div class="sbig"><b>${n}</b><span>${word}</span></div>`);
  const el=ui.querySelector('.sbig');
  return t=>{
    const a=pop(t/0.3),m=ease((t-0.55)/0.3);
    const x=540+(140-540)*m,y=760+(150-760)*m,s=(1.35*a)*(1-m)+0.62*m;
    el.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${-8*m}deg)`;
  };
}
function phoneIn(P,t){const k=ease((t-0.45)/0.3);P.w.style.transform=`translateY(${(1-k)*1100}px)`}
// ---------- 1: 하나 — 프로필 링크 → 신청소 → 크리스마스 매칭 ----------
S[1]=()=>{
  const draw=bg3d(981);
  const P=phoneUI([
   `<div class="prof"><div class="av"></div><div class="nm">woong.if</div><div class="st"><div><b>릴스</b>게시물</div><div><b>팔로워</b>♥</div><div><b>팔로잉</b>　</div></div>
     <div class="bio">MBTI '만약에' 릴스<br>크리스마스 MBTI 소개팅 신청 중 ★</div><div class="lk">↗ woongif.pages.dev</div><div class="gr"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>`,
   `<div class="lt"><div class="tt">웅이프 신청소</div><div class="bt x">★ 크리스마스 매칭</div><div class="bt">MBTI 다음 편 투표</div><div class="bt">MBTI 소개팅 게임</div><div class="bt">맞춤 궁합 영상</div></div>`,
   `<div class="hero">올해 크리스마스엔<br>MBTI 맞는 사람이랑<small>2,000명 넘게 신청 중</small></div>
     <div class="stp"><div><b>1</b> 신청하고 입금해요</div><div><b>2</b> 웅이프가 궁합으로 매칭해요</div><div><b>3</b> 12/18 저녁 6시, 상대 공개</div></div><div class="cta2 go">신청하기</div>`]);
  const st=stepUI(1,'하나');
  const tL=Math.max(0.8,LEAD+MK[1].link),tX=LEAD+MK[1].xm;
  const T=[0,tL+0.25,tX+0.25];
  const tl=[[tL,P.at('.prof .lk')],[tX,P.at('.lt .bt.x')],[tX+0.85,P.at('.cta2.go')]];
  return t=>{phoneIn(P,t);showPage(P,t,T);taps(P,t,tl);st(t);caption(1,t);draw(t)};
};
// ---------- 2: 둘 — 내 MBTI, 원하는 MBTI → 나이 → 지역 ----------
S[2]=()=>{
  const draw=bg3d(991);const RG=['서울','경기','인천','부산','대구','대전','광주','울산'];
  const P=phoneUI([`<div class="h">내 MBTI</div>${chips('m')}<div class="lbl2" style="margin-top:26px">만나고 싶은 MBTI (여러 개 OK)</div>${chips('w')}`,
   `<div class="h">원하는 나이</div>
    <div class="agr"><span>나보다 위로</span><span class="bx"><span class="pm">−</span><span class="v v1">1살</span><span class="pm pu">+</span></span></div>
    <div class="agr"><span>나보다 아래로</span><span class="bx"><span class="pm">−</span><span class="v v2">2살</span><span class="pm">+</span></span></div>
    <div class="h" style="margin-top:30px">사는 지역</div><div class="grid">${RG.map(r=>`<div class="ch r${r}">${r}</div>`).join('')}</div>`]);
  const st=stepUI(2,'둘');
  const me=P.w.querySelector('.cmISFJ'),WS=['ENFP','INFP','ESTP'],W3=WS.map(m=>P.w.querySelector('.cw'+m));
  const tM=Math.max(0.85,LEAD+MK[2].me),tW=LEAD+MK[2].w,tA=LEAD+MK[2].age,tR=LEAD+MK[2].reg;
  const tw=[tW,tW+0.25,tW+0.5];
  const v1=P.w.querySelector('.v1'),seoul=P.w.querySelector('.r부산'),gg=P.w.querySelector('.r대구');
  const tl=[[tM,P.at('.cmISFJ')],...WS.map((m,i)=>[tw[i],P.at('.cw'+m)])];
  let aset=false;
  return t=>{
    phoneIn(P,t);const cur=showPage(P,t,[0,tA-0.15]);
    if(cur===1&&!aset){aset=true;tl.push([tA+0.1,P.at('.pu')],[tA+0.4,P.at('.pu')],[tR,P.at('.r부산')],[tR+0.3,P.at('.r대구')])}
    taps(P,t,tl);
    me.classList.toggle('on',t>=tM);
    W3.forEach((e,i)=>{const on=t>=tw[i];e.classList.toggle('on',on);const h=e.querySelector('.hp');const k=t-tw[i];h.style.opacity=on?clamp01(1-(k-0.5)/0.3):0;h.style.transform=`translateY(${on?-k*40:0}px) scale(${pop(k/0.25)})`});
    v1.textContent=(t>=tA+0.4?3:t>=tA+0.1?2:1)+'살';seoul.classList.toggle('on',t>=tR);gg.classList.toggle('on',t>=tR+0.3);
    st(t);caption(2,t);draw(t);
  };
};
// ---------- 3: 셋 — 한 줄 소개 → 신청 → 입금 → 신청 완료 ----------
S[3]=()=>{
  const draw=bg3d(1001);
  const P=phoneUI([
   `<div class="h">한 줄 소개</div><div class="inp i1"></div><div class="h" style="margin-top:26px">인스타그램 아이디</div><div class="inp i2"></div>
    <div class="cta2 sub" style="margin-top:60px;font-size:34px">신청하고 입금 계좌 받기</div>`,
   `<div class="h" style="text-align:center">입금하면 신청 완료!</div><div class="acct"><div class="r2"><i>은행</i><span>토스뱅크</span></div><div class="r2"><i>계좌</i><span>1000-****-****</span></div><div class="r2"><i>금액</i><span>2,900원</span></div></div>
    <div class="timer">10:00</div><div class="cta2 y paid">입금했어요</div><div class="stamp2">신청 완료 ✔</div>`]);
  const st=stepUI(3,'셋');
  const i1=P.w.querySelector('.i1'),i2=P.w.querySelector('.i2'),tm=P.w.querySelector('.timer'),sp=P.w.querySelector('.stamp2');
  const tI=0.7,tS=Math.max(tI+1.0,LEAD+MK[3].pay-0.35),tD=LEAD+MK[3].done;
  const tl=[[tS,P.at('.cta2.sub')],[tD-0.15,[302,700]]];let pset=false;
  return t=>{
    phoneIn(P,t);const cur=showPage(P,t,[0,tS+0.2]);
    if(cur===1&&!pset){pset=true;tl[1][1]=P.at('.paid')}
    taps(P,t,tl);
    typed(i1,'붕어빵이랑 산책 좋아해요',t,tI,0.55);typed(i2,'@my.insta',t,tI+0.6,0.3);
    const left=Math.max(0,600-Math.floor(Math.max(0,t-tS-0.2)*90));tm.textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
    const k=t-tD;sp.style.opacity=clamp01(k/0.05);sp.style.transform=`translate(-50%,0) rotate(-10deg) scale(${k<0?2.2:1+1.2*Math.max(0,1-k/0.14)})`;
    st(t);caption(3,t);draw(t);
  };
};
// ---------- 4: 12/18 6시 카드 뒤집기 → 좋아요 → 마감 카드 ----------
S[4]=()=>{
  bgEl.style.background='linear-gradient(#1f2350 0%,#3b3f7d 40%,#8a6fa8 70%,#f2b8c6 100%)';
  const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xb9a9cf,14,50);LIGHT(scene);
  const r=rng(1011);snowStreet(scene,r,{lamps:[[-2.9,-3],[2.9,-3]]});const sf=snowfall(scene,180,r);xtree(scene,0,-5,0.95);
  const T=['ISFJ','ENFP','INFJ','ESTP','ENTP','INTJ'];const ppl=[];
  [[-1.55,0.5],[-0.55,1.3],[0.55,1.3],[1.55,0.5],[-1.1,-1.3],[1.1,-1.3]].forEach(([x,z],i)=>{const p=guy(i%2?'남':'여',i+31,{scarf:true});p.position.set(x,0,z);p.rotation.y=Math.atan2(-x*0.3,1);scene.add(p);
    const b=mb(T[i],{size:0.0036});b.position.y=2.05;if(i<4)p.add(b);ppl.push({p,b,i})});
  const P=phoneUI([`<div class="h" style="text-align:center">12월 18일 저녁 6시</div><div class="mcard"><div style="font-size:32px;color:#6a6488">당신의 크리스마스 상대</div><div class="tg">ENFP</div>
     <div class="ln">20대 중반 · 부산</div><div class="ln">"바다 보면서 산책 좋아해요"</div><div class="sc2">궁합 93점</div><div class="qm" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:190px;color:#fff;text-shadow:0 6px 0 #1a1a1a">?</div></div>
     <div class="cta2 like" style="margin-top:26px">♥ 좋아요 보내기</div><div class="both">서로 좋아요! ♥</div>`]);
  ui.insertAdjacentHTML('beforeend',`<div class="icard i4" style="opacity:0;top:300px"><span class="k">크리스마스 MBTI 소개팅</span>
    <div class="r"><i>신청 마감</i><b>12/17(목) 밤 12시</b></div><div class="r" style="border-bottom:0"><i>결과 공개</i><b>12/18(금) 저녁 6시</b></div></div>
   <div class="end2" style="opacity:0">프로필 링크 → 크리스마스 매칭</div>`);
  const ic=ui.querySelector('.icard'),e2=ui.querySelector('.end2'),both=P.w.querySelector('.both'),mc=P.w.querySelector('.mcard'),lk=P.w.querySelector('.like'),qm=P.w.querySelector('.qm');
  const tR=LEAD+MK[4].reveal-0.3,tL=tR+0.75,tDL=LEAD+MK[4].dl-0.15;
  const tl=[[tL,P.at('.cta2.like')]];
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,200);
  return t=>{
    sf(t);showPage(P,t,[0]);taps(P,t,tl);P.w.style.opacity=1;
    // 카드가 뒷면에서 뒤집히며 공개
    const f=ease((t-tR)/0.35);mc.style.position='relative';const wg=t<tR?Math.sin(t*22)*4*clamp01(t/0.4):0;mc.style.transform=`perspective(900px) rotateY(${(1-f)*180}deg) rotate(${wg}deg) scale(${pop(t/0.3)})`;mc.style.background=f<0.5?'#e0474f':'';mc.querySelectorAll('*').forEach(e=>e.style.visibility=f<0.5?'hidden':'visible');qm.style.visibility=f<0.5?'visible':'hidden';
    lk.style.opacity=t>=tR?1:0;lk.style.background=t>=tL?'#ff4d6d':'';
    both.style.opacity=clamp01((t-tL-0.3)/0.1);both.style.transform=`scale(${pop((t-tL-0.3)/0.3)})`;
    const k=ease((t-tDL)/0.3);P.w.style.opacity=1-k;P.w.style.transform=`scale(${1-0.3*k})`;
    ppl.forEach(o=>{scaleBubble(o.b,pop((t-tDL-0.1-o.i*0.06)/0.3));const u=o.p.userData;if(t>tDL){u.arms[1].rotation.z=2.3+Math.sin(t*7+o.i)*0.35;u.arms[1].rotation.x=0}else{stand(o.p)}});
    ic.style.opacity=clamp01((t-tDL)/0.1);ic.style.transform=`scale(${pop((t-tDL)/0.35)})`;
    const lK=tDL+0.6;e2.style.opacity=clamp01((t-lK)/0.1);e2.style.transform=`scale(${pop((t-lK)/0.3)*(1+0.04*Math.sin(Math.max(0,t-lK-0.5)*6))})`;
    cam.position.set(0,2.2,9.5-t*0.12);cam.lookAt(0,2.6,-2);
    caption(4,t);renderer.render(scene,cam);
  };
};
let curUpd=null,cur=-1;
window.renderFrame=async(si,t)=>{if(si!==cur){ui.innerHTML='';curUpd=S[si]();cur=si}await curUpd(t)};
document.fonts.load(`900 60px ${FONT}`).then(()=>document.fonts.load(`500 40px ${FONT}`)).then(()=>{window.ready=true});
</script></body></html>
