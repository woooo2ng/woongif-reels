# [EN] What if everyone was ENTJ… and got stranded on a desert island? (woong.if.en #26)

한국판 `isl-entj` 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 74.7초, 장면 7개, 효과음만(BGM 없음).

- 음성: eleven_v4 역할별 1테이크(generations_count 1) — 내레이터 Liam TX3LPaxmHKxFdv7VOQHJ(615) · ENTJ Jerry B. TxWZERZ5Hc6h9dGxVmXa(285) · 구조대원 Nelson EaX6rnyDKjJx35tchi80(40), 총 940크레딧. flow OLwjx8vhWzeijiB59Ayp. Scribe 전사(0크레딧) = 대본 일치.
- 자르기: `build_audio.py`가 TTS 단어 시각 기준 문장 사이 가장 조용한 지점(5ms RMS 최소)에서 자르고, 앞뒤 무음 제거 + 활성 RMS -18dBFS로 맞춤(`quiet()`, `cutq()`).
- 글씨 교체는 소스 직접 수정(글꼴 Inter). 자막은 `text-wrap:balance`, `capcheck.py`로 줄 수 확인.
- 순서: `npm i` → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py 장면:초,...` → `PORT=8131 python3 render.py 0,2,6` & `PORT=8132 python3 render.py 5,3,1,4` → ffmpeg concat + `audio/full.wav` loudnorm(I=-14) → `python3 thumb.py`(cover_ENTJ_ISLAND_EN.jpg, 자막 숨기고 타이틀 크게).
