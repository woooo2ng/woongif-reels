// ---------- 크리스마스 매칭 홍보 9편: 2,000명 넘게 + 마감 D-3 + '하나·둘·셋' 3단계 신청 방법 (성비·환불은 캡션에만) ----------
const EXTRA9=document.createElement('style');EXTRA9.textContent=`
.d3{position:absolute;left:50%;top:800px;white-space:nowrap;background:#e0474f;color:#fff;border:10px solid #1a1a1a;border-radius:34px;box-shadow:0 14px 0 #1a1a1a;padding:10px 44px 14px;font-weight:900;font-size:92px;letter-spacing:-2px;opacity:0}
.d3 small{font-size:52px;margin-right:16px;color:#ffd84d}
.sbig{position:absolute;left:0;top:0;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;background:#e0474f;border:12px solid #1a1a1a;box-shadow:0 16px 0 #1a1a1a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;z-index:20;box-sizing:border-box}
.sbig b{font-size:160px;line-height:0.95}
.sbig span{font-size:52px}
.sdots{position:absolute;left:50%;top:40px;transform:translateX(-50%);display:flex;gap:16px;z-index:19}
.sdots i{width:66px;height:22px;border-radius:11px;background:rgba(255,255,255,.35);border:4px solid #1a1a1a}
.sdots i.on{background:#ffd84d}
`;document.head.appendChild(EXTRA9);
const TJ=await (await fetch('timing.json')).json();
const CAPT=TJ.CAPT,MK=TJ.MK;
const CAPS={0:["크리스마스 MBTI 소개팅,","벌써 2,000명 넘게 신청했어요!","마감까지 사흘 남았어요."],1:["하나, 프로필 링크에서","크리스마스 매칭 누르기!"],2:["둘, 내 MBTI랑","만나고 싶은 MBTI,","나이랑 지역 고르기!"],3:["셋, 소개 적고","10분 안에 입금하면 끝!"],4:["18일 저녁 6시에 상대 공개!","마감은 17일 밤 12시예요."]};
