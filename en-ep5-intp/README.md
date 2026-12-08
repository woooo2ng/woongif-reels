# [EN] What if everyone was INTP? (woong.if.en #24)

한국판 `ep5-intp`(본편 #005, 한국 게시편·코드 있음)의 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 47초, 장면 10개, BGM 없음.

- 음성: eleven_v4 Liam(TX3LPaxmHKxFdv7VOQHJ) 내레이션 1테이크(flow sfBLdzcci7pDUJS8BSoH, 685크레딧, generations_count 1). Scribe 전사(0크레딧) = 대본 일치. `build_voice.py`가 Scribe 단어 시각으로 문장 경계 → 두 문장 사이 가장 조용한 지점으로 자름(`-ss`/`-t`는 `-i` 앞, 클립 -20dB 정규화, 1.15배속) → `audio/v*.mp3`, `voice.json`, `capt.json`, `capw.json`.
- 글씨 교체: `en.py`(`../ep5-intp/index.html` → 영어 `index.html`). 글꼴 Inter.
- 현지화: 이상형 월드컵 → "Dream Date Madness"(March Madness 풍 브래킷), 포장마차 → Night market, 땅굴 깊이 → "Rabbit hole depth", 칼답 → INSTANT!, 읽씹 → Read, 지식 구름 → Cats: why cute?/Hot dog = sandwich? 등, #005 칩 제거.
- 순서: `python3 build_voice.py` → `python3 en.py` → `python3 shot.py ...` → `PORT=8124 python3 render.py 0,2,4,6,8` & `PORT=8125 python3 render.py 1,3,5,7,9`(각각 `python3 -m http.server`) → `python3 mix.py` → `python3 check_audio.py woongif_EN_INTP_v1.mp4` → `python3 thumb.py`(index_thumb.html) → `cover_INTP_EN.jpg`. (`npm i` 필요: three)
