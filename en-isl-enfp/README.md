# [EN] What if everyone was ENFP… and got stranded on a desert island? (woong.if.en #27)

한국판 `isl-enfp` 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 83초, 장면 5개(생일 장면은 한국판처럼 제외), 효과음만(BGM 없음).

- 음성: eleven_v4 역할별 1테이크(generations_count 1) — 내레이터 Liam TX3LPaxmHKxFdv7VOQHJ · ENFP1 Kate bshPAWYM9E3kueiqa6gJ · ENFP2 Brooks sUzXYdokj3o9QQ91yPRF · 리더 Jerry B. TxWZERZ5Hc6h9dGxVmXa · 떼창 Rose grNi3FzebPHA7xE0IOs6 · 구조대원 Nelson EaX6rnyDKjJx35tchi80(무전 필터). 총 약 1,141크레딧. flow 8TLJPzNUVJnFFZD8fedU.
- 자르기: build_audio.py가 TTS 응답 단어 시각 기준으로 문장 사이 가장 조용한 지점에서 자르고 1.12배속, 앞뒤 무음 제거 + 활성 RMS 정규화(cutq). 떼창은 4개 목소리 + 피치 변형 겹침.
- 순서: `npm i` → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py` → `PORT=8141 python3 render.py 4,5` & `PORT=8142 python3 render.py 1,0,2` → `bash mux.sh` → `python3 thumb.py`(cover_ENFP_ISLAND_EN.jpg).
- 영어화 메모: 타이틀 "What if everyone / was ENFP… / stranded on an island?", 칩 숫자 카운트 유지, 칩은 장면 0에서 타이틀이 사라진 뒤(RUN+0.25)에 뜨게 늦춤, 엔딩 "Which type is next? / Tell us in the comments"(100px 한 줄).
- raw/*.mp3는 TTS 원본(단어 시각은 build_audio.py ITEMS에 기록).
