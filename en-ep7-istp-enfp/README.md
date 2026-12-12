# [EN] What if an ISTP and an ENFP were a couple? (woong.if.en #33)

한국판 `ep7-istp-enfp`(궁합편 #007, 한국 게시편) 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 65초, 장면 10개, BGM 없음.

- 음성: eleven_v4 Liam(TX3LPaxmHKxFdv7VOQHJ) 내레이션 1테이크(flow VCDGvET7E95LmcdB5rtB, 373크레딧, generations_count 1). 생성 응답의 단어 시각으로 장면별로 자름(`build_voice.py`, `-ss`/`-t`는 `-i` 앞, 클립 -20dB 정규화, 배속 없음) → `audio/v*.mp3`, `voice.json`. Scribe 0크레딧.
- 글씨 교체: `en.py`(한국판 → 영어, 한 번 실행·적용됨). 글꼴 Inter. 말풍선 크기·위치는 영어 길이에 맞춰 손봄(scenes.js).
- 현지화: 카톡 장문 → 문자(Babe ♥ / 'k' 한 글자), 떡볶이·파스타 → Tacos·Pasta, 포토존 → PHOTO SPOT, '머리 감았어?' → "Did you wash your hair?", 오락실 인형뽑기 → ARCADE/CLAW(원 → $), '굳이?' → "Do we have to?", 시리즈 번호 칩 제거.
- 순서: `python3 build_voice.py` → `python3 en.py` → `sh build.sh` → `python3 shot.py ...` → `PORT=8124 python3 render.py 0,2,4,6,8` & `PORT=8125 python3 render.py 1,3,5,7,9` → `python3 mix.py` → `python3 check_audio.py woongif_EN_ISTPxENFP_v1.mp4` → 커버 `python3 thumb.py` → `cover_ISTPxENFP_EN.jpg`. (`npm i` 필요: three)
