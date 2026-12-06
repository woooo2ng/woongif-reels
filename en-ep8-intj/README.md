# [EN] What if everyone was INTJ? (woong.if.en #21)

한국판 `ep8-intj`(INTJ 본편 #008) 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 57초, 장면 9개.

- 음성: eleven_v4 Liam(TX3LPaxmHKxFdv7VOQHJ) 내레이션 1테이크(flow tGyIpZDEotCF8y3pfhXM, 869크레딧). `split.py`가 단어 시각 + 가장 조용한 지점에서 자름(`-ss`/`-t`는 `-i` 앞), 1.08배속, 자막 시작도 단어 시각에서 계산해 top.js CAPT에 기록. Scribe 전사 = 대본 일치(0크레딧).
- 현지화: 회식 → 'HAPPY HOUR', 단톡 '번개 ㄱ?/선약 있어' → 그룹챗 "Wings tonight? / Sorry, got plans", 'ㅇㅇ' 도배 → 'k', 대표 선출 → leader election, 유기견 보호소 → ANIMAL SHELTER, 칩·말풍선 영어화. 타이틀 'What if everyone was INTJ?', 시리즈 번호 칩 제거.
- 빌드: `npm i` → `sh build.sh` → `PORT=8124 python3 render.py 0,1,2,3` + `PORT=8125 python3 render.py 4,5,6,7,8` → `python3 mix.py` → `python3 soundcheck.py woongif_INTJ_EN_v1.mp4`. 커버: `thumb.py` → `cover_INTJ_EN.jpg`. 글꼴 Inter. BGM 없음.
