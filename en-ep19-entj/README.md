# [EN] What if everyone was ENTJ? (woong.if.en #25)

한국판 `ep19-entj`(본편 #019, 한국 게시편·코드 있음)의 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 74초, 장면 8개(한국판도 영상에서 뺀 지하철 '왜요?' 장면 제외), BGM 없음·효과음만.

- 음성: eleven_v4, 역할별 1테이크(generations_count 1) 총 1,239크레딧(flow Lk3d83ZgNn0VNvtjwlg7). 내레이터 Liam TX3LPaxmHKxFdv7VOQHJ(910) · ENTJ Jerry B. TxWZERZ5Hc6h9dGxVmXa(98) · 손님 Nelson EaX6rnyDKjJx35tchi80(59) · 김치찌개→칠리 손님 Adam IRHApOXLvnW57QJPQH2P(83) · 합창 Lip DGqQmo441r9TwJq0migX(26) · 친구 Kate Gr7yzR5veVdzPGl3jUYI(63). Scribe 전사(0크레딧) = 대본 일치.
- 자르기: `split.py`(Scribe/TTS 단어 시각 → 두 문장 사이 가장 조용한 지점, `-ss`/`-t`는 `-i` 앞) → `build_audio.py`(장면별 음성·효과음·timing.json/timing.js) → `mix.py`.
- 글씨 교체: `en.py`(`../ep19-entj/*.js` → 영어 `index.html`, 지하철 s2 제외). 글꼴 Inter. 
- 현지화: 붕어빵 → pastry cart(3 for $5, Pastry #N, ENTJ PASTRY HQ), 김치찌개 → chili(v47 패치노트), 윷놀이 → family game night(DEC 25 달력, SCORE 전적표), 썸 → situationship, 착한가게 → LOCAL FAVE, 메뉴 가격 $.
- 순서: `npm i` → `python3 split.py` → `python3 build_audio.py` → `python3 en.py` → `python3 shot.py ...` → `python3 render.py 0,3,7` & `python3 render.py 1,4,5,6,8`(같은 포트 공유) → `python3 mix.py` → `python3 check_audio.py woongif_EN_ENTJ_v1.mp4` → `python3 thumb.py`(index_thumb.html = index.html + 타이틀 확대 CSS) → `cover_ENTJ_EN.jpg`.
