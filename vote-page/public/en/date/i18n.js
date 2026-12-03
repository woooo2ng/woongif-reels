// 영어판 소개팅: 3D 배경(scene3d.js) 속 한글 간판·메뉴판·카드를 영어로 바꿔 그린다.
// scene3d.js는 한국판과 같은 파일을 쓰고, 여기서 캔버스 fillText/strokeText/measureText를 가로채 글자만 바꿈.
// scene3d.js보다 먼저 불러와야 함.
(() => {
'use strict';
const KO = /[가-힣ㄱ-ㅎㅏ-ㅣ]/;
const T = {
  // 메뉴판 · 가게
  '라떼': 'Latte', '딸기 에이드': 'Strawberry soda', '수제 케이크': 'Homemade cake', '오마카세 런치': 'Omakase lunch',
  '모둠 초밥': 'Sushi platter', '스시 오늘': 'Sushi', '우동': 'Udon', '모밀': 'Soba', '정식 11:30~': 'Lunch 11:30~',
  '국밥': 'Gukbap', '돼지국밥': 'Pork soup', '순대국밥': 'Sundae soup', '수육': 'Boiled pork', '수육 小': 'Boiled pork (S)',
  '3대째 국밥': '3rd-gen soup house', '60년 전통': 'Since 1966',
  '마라탕': 'Mala soup', '마라 MENU': 'MALA MENU', '마라 맵기 1~5': 'Spice level 1-5', '꿔바로우': 'Sweet & sour pork',
  '재료 셀프바': 'Topping bar', '토마토 계란': 'Tomato & egg', '짜조': 'Spring rolls',
  '반반 피자': 'Half & half pizza', '페퍼로니': 'Pepperoni', '고르곤졸라': 'Gorgonzola', '🍕 테두리 클럽': '🍕 Crust Club',
  '소고기 쌀국수': 'Beef pho', '분짜': 'Bun cha', '스크린 골프 1번 방': 'Golf sim · Room 1',
  '떡볶이': 'Tteokbokki', '떡볶이 맛집': 'Tteokbokki spot', '순대': 'Korean sausage', '모둠 튀김': 'Fried combo', '분식 MENU': 'STREET FOOD',
  '치즈 사리': 'Add cheese', '볶음밥': 'Fried rice', '볶음밥 필수': 'Fried rice = must',
  '오늘의 파스타': "Today's pasta", '크림 파스타': 'Cream pasta', '리조또': 'Risotto', '하우스 와인': 'House wine',
  '돈가스': 'Katsu', '등심 돈가스': 'Pork katsu', '치즈 돈가스': 'Cheese katsu', '돈가스 카레': 'Katsu curry', '치킨 카레': 'Chicken curry', '난': 'Naan',
  '냉면': 'Cold noodles', '물냉면': 'Cold noodles', '비빔냉면': 'Spicy cold noodles', '평양냉면': 'COLD', '칼국수': 'Knife noodles',
  '삼겹살': 'Pork belly', '목살': 'Pork neck', '숯불 고기': 'Charcoal BBQ', '고기 굽는 집': 'Korean BBQ',
  '닭갈비 2인': 'Spicy chicken ×2', '춘천 닭갈비': 'Dakgalbi', '샤브샤브': 'Shabu-shabu', '샤브샤브 2인': 'Shabu-shabu ×2', '죽 추가': 'Add porridge',
  '채소 무한리필': 'Free veggie refills', '된장찌개': 'Soybean stew',
  '중화요리': 'Chinese food', '짜장면': 'Black bean noodles', '짬뽕': 'Spicy seafood noodles', '짜장 짬뽕': 'Jjajang · Jjamppong', '탕수육': 'Sweet & sour pork',
  '닭발 15,000': 'Chicken feet $12', '계란말이 9,000': 'Egg roll $7', '오뎅탕 12,000': 'Fish cake soup $9', '소주 5,000': 'Soju $4',
  '포장마차': 'Tent Bar', '시장 골목': 'Market Alley', '시장 골목 호떡': 'Market hotteok', '호떡 1,500': 'Hotteok $1',
  '에그 베네딕트': 'Eggs Benedict', '팬케이크': 'Pancakes', '과일 요거트': 'Fruit yogurt', '안심 스테이크': 'Filet steak', '티본': 'T-bone',
  '더블 버거': 'Double burger', '감자튀김': 'Fries', '밀크셰이크': 'Milkshake', '앞치마': 'Aprons', '셀프': 'Self-serve',
  '과자 · 음료': 'Snacks · Drinks', '1+1 행사': 'BOGO', '오늘 특가': "Today's deal", '24 편의점': '24/7 Store',
  '1,000원': '$1', '20구': '20 balls', '솜사탕': 'Cotton candy', '스탬프': 'Stamps',
  // 간판
  '작은 책방': 'Little Bookshop', '소품샵 ♡': 'Gift Shop ♡', '고양이 카페': 'Cat Café', '꽃집 🌷': 'Flowers 🌷', '원데이 베이킹': 'Baking Class',
  '도자기 공방': 'Pottery Studio', '전망대 340m': 'Sky Deck 340m', '인생네컷': 'Photo Booth', '보드게임 카페': 'Board Game Café',
  'VR 롤러코스터': 'VR Coaster', '좀비 탈출': 'Zombie Escape', '숲길 1.2km →': 'Trail 1.2 mi →', '오늘의 꽃': "Today's flower",
  '사랑의 자물쇠': 'Love locks', '다음 정류장 ▶': 'Next stop ▶', '열차 도착 2분 전': 'Train in 2 min',
  '원데이 체험 13:00': 'Class 1:00 PM', '① 반죽': '① Knead', '② 물레': '② Wheel', '③ 굽기 (2주 뒤)': '③ Fire (2 wks)', '가마': 'Kiln',
  '♪ 노래 제목 ♪': '♪ Song title ♪', '점수 100': 'Score 100', '예약 3곡': '3 songs queued', '♪ 처음 같이 부른 날': '♪ Our first duet',
  '비거리': 'Distance', '명예의 전당 ★': 'Hall of Fame ★', '이번 달 최고 기록': 'Best this month', '그만둔 취미 9개': '9 hobbies quit',
  '나': 'ME', '상대': 'YOU', '돈': 'TON', '가': 'KAT', '스': 'SU', '평': 'C', '양': 'O', '냉': 'L', '면': 'D',
  // 도시(여행 카드)
  '강릉': 'Big Sur', '경주': 'Kyoto', '군산': 'Portland', '목포': 'San Diego', '부산': 'Miami', '속초': 'Maine', '순천': 'Savannah',
  '안동': 'Nashville', '여수': 'Santa Cruz', '전주': 'New Orleans', '통영': 'Seattle', '포항': 'Malibu',
  // 히든 카드 · 소품 글
  '"오늘도 둘이 왔네?': '"You two again today?', '하나 더 넣었어 ♥"': 'Added an extra one ♥"', '오늘도 따로 포장 ♥': 'Packed separately again ♥',
  '1. 웃는 게 좋았음': '1. Loved your laugh', '2. 대화가 편했음': '2. Talking felt easy', '3. 같이 있으면 계획을': '3. With you, no plan', '    안 세워도 불안하지 않음': "    doesn't scare me.",
  '2027 · 토요일': '2027 · Saturday', '2027 연간 계획': '2027 Annual Plan', '2027.11.24 · 같은 날짜': '11.24.2027 · Same date',
  '2인 · 당일': 'For 2 · Same day', '우선순위': 'Priorities', '주간 일정': 'Weekly plan', '주간 회의': 'Weekly sync', '운동': 'Workout', '장보기': 'Groceries',
  '러닝 (같이)': 'Run (together)', '월 09:00': 'Mon 09:00', '수 19:00': 'Wed 19:00', '금 18:00': 'Fri 18:00', '토 10:00': 'Sat 10:00',
  '비워 둠 = 이 사람과의 시간': 'Left blank = time with them',
  '가설 #1': 'Hypothesis #1', '둘이 먹으면 다 맛있음': 'Everything tastes good for two', '검증 365회 ✔': 'Tested 365× ✔', '결론: 참': 'Conclusion: TRUE', '공동 연구자: ♥': 'Co-researcher: ♥',
  '오늘 이 길,': 'This path today,', '나중에': "I'll think", '생각날 것': 'about it', '같다.': 'later.', '정말로,': 'And I really', '매일': 'did,', '생각났다.': 'every day.',
  '사업 계획서': 'Business Plan', '공동 대표 2명': 'Co-founders: 2', '실행한 것: 0개': 'Things executed: 0', '같이 웃은 날: 365일': 'Days we laughed: 365',
  '두 집 찬장': 'Two Cupboards', '우리 집': 'Mine', '그쪽 집': 'Yours', '삐뚤한 거 하나, 반듯한 거 하나': 'One wonky, one perfect',
  '좋았던 점': 'Things I liked', '채택!': 'Approved!', '소품': 'Props', '제일 예쁜 거': 'The prettiest one',
  // 표정 이모트
  '흐엉': 'waah', '흥': 'hmph', 'ㅋㅋ': 'lol', 'ㅋㅋㅋ': 'lmao', 'ㅋ': 'lol', 'ㅎㅎ': 'haha',
};
// 정확히 안 맞는 글(숫자가 붙은 것 등)
const RULES = [
  [/(\d[\d,]*)원/g, (_, n) => '$' + Math.max(1, Math.round(+n.replace(/,/g, '') / 1300))],
  [/(\d+)인/g, 'for $1'],
  [/(\d+)회/g, '$1×'],
  [/(\d+)개/g, '$1'],
  [/(\d+)일/g, '$1 days'],
  [/(\d+)분/g, '$1 min'],
];
const miss = window.__koMiss = new Set();
function tr(s) {
  if (typeof s !== 'string' || !KO.test(s)) return s;
  if (T[s] != null) return T[s];
  const t = s.trim();
  if (T[t] != null) return s.replace(t, T[t]);
  let out = s;
  for (const [re, rep] of RULES) out = out.replace(re, rep);
  // 부분 일치: 알려진 단어를 길이순으로 치환
  if (KO.test(out)) for (const k of KEYS) if (out.includes(k)) out = out.split(k).join(T[k]);
  if (KO.test(out)) { miss.add(s); out = out.replace(/[가-힣ㄱ-ㅎㅏ-ㅣ]+/g, '').replace(/\s{2,}/g, ' ').trim(); }
  return out;
}
const KEYS = Object.keys(T).filter(k => k.length > 1).sort((a, b) => b.length - a.length);
window.SG_TR = tr;
const P = CanvasRenderingContext2D.prototype;
for (const fn of ['fillText', 'strokeText']) { const o = P[fn]; P[fn] = function (text, ...a) { return o.call(this, tr(text), ...a); }; }
const mt = P.measureText; P.measureText = function (text) { return mt.call(this, tr(text)); };
})();
