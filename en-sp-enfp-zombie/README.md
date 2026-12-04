# [EN] What if everyone was ENFP… and zombies attacked? (woong.if.en #17)

한국판 `sp-enfp-zombie`(ENFP 좀비편 v3) 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 86초, 장면 5개.

- 음성(eleven_v4, ElevenLabs flow Yi2VFuiA3RHUnHiJLddm, 역할별 1테이크, 1,306크레딧): 내레이터 Liam · 앵커 Jay(rhrTtcf6LsELC9peEFwi) · ENFP 여 Bella - Bubbly Best Friend(wrxvN1LZJIfL3HHvffqe) · ENFP 남 Brooks - Bright and Affable(sUzXYdokj3o9QQ91yPRF). 좀비 신음은 한국판 클립 재사용(`raw_ko/zom.mp3` = `../sp-enfp-zombie/raw/zom.mp3`). 떼창(Welcome!!·Yesss!!!·비명)은 Bella+Brooks 피치 변형 겹치기(build_audio GROUP).
- `split.py`: Scribe 단어 사이 가장 조용한 지점에서 자름(`-ss`/`-t`는 `-i` 앞). Bella는 대사 사이 쉼이 짧아 경계가 붙어 있음 — 'Yesss!!!'와 비명 사이는 쉼이 아예 없어 수동 구간(ya 17.31~18.27, e5 18.40~19.23).
- `build_audio.py`: n1 1.0배(한국판 제목 압축 처리 끔), 내레이션 1.08배, 대사 1.05배, 대사별 활성 RMS -18dBFS. 한국판 실로폰·행진 BGM은 빼고 웅성거림·발소리 효과음으로. `mix.py` 효과음 0.75(장면 2·3은 0.6).
- 현지화: 긴급재난문자 방 → iMessage 풍 "Emergency Alert" 스레드 + 호수 "Apt 301" 답장(omg I'm so scared 😭 / can I come in pajamas? / bringing ramen!! …), '회신이 불가능한 번호입니다' → "This number does not accept replies.", '좀비 잡는 귀요미들' → "Zombie Squad", 아이디어 카드 → Survival vlog / Befriend zombies / Zombie keychains / Welcome parties, 똑똑 → knock!, 쿵 → THUD…, 뿅 → pop!, '33번째 손님: 좀비' → "Guest #33: zombie", 좀비 단톡방(카톡 하늘색) → 밝은 그룹챗 "Zombie Squad 30" + "uhh lol / uhh LMAOOO", 이름 Mia·Jake·Chloe 등.
- 장면 점검에서 고친 것: 아이디어 카드가 길어져 말풍선을 가림 → 카드 문구 짧게·42px / 'So many guests!!'·'Welcome!!' 말풍선 화면 끝 잘림 → 크기 0.0024, 문 앞 클로즈업에선 숨김 / 'knock knock' 글자 화면 밖 → 'knock!'로 가운데 쪽 / 'Pajamas OK, right?' 잘림 → 'PJs OK?' / 'Zombie or survivor? Can't tell' 배지 잘림 → 50px / 자막 'thirty-three' 하이픈 줄바꿈 → 'number 33.' / 타이틀 3줄 0.5초 안에.
- 커버: `thumb.py` → `cover_ENFP_zombie_EN.jpg`. 글꼴 Inter.
