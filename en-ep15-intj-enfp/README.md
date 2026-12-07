# [EN] What if an INTJ boyfriend & ENFP girlfriend were a couple? (woong.if.en #23)

한국판 `ep15-intj-enfp`(궁합편 #015, 한국 게시편·코드 있음)의 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 91초, 장면 8개, BGM 없음.

- 음성: eleven_v4 Liam(TX3LPaxmHKxFdv7VOQHJ) 내레이션 1테이크(flow nPrNyApOh2mwvKIceaZw, 1,334크레딧, generations_count 1). Scribe 전사 = 대본 일치(0크레딧, TTS generation 전사). `build_voice.py`가 Scribe 단어 시각으로 문장 경계 → 두 문장 사이 가장 조용한 지점으로 자름(`-ss`/`-t`는 `-i` 앞, 클립 -20dB 정규화, 자막 단위 사이 쉼 0.2초, 1.15배속) → `audio/v*.mp3`, `voice.json`, `capt.json`.
- 글씨 교체: `en.py`(한국판 → 영어; 원본 head.html/top.js/scenes.js에서 한 번 실행). 글꼴 Inter. 자막 54px.
- 현지화: 고백 계획서 → Confession Plan v12.pptx, 한강 공원 → Riverside Park, 팀장님 → "My manager just…", 해결책 3개·공감 0개 → "3 solutions · 0 empathy", "그랬구나" → "That sounds rough.", ㅇㅇ → "ok.", 카톡 → 문자(iMessage 풍 노란 말풍선), 알림 설정 목록(가족방·단톡·동아리 → Family·Work Team·College Group·Hobby Club), 강아지 이름 콩이·두부·감자 → Biscuit·Potato, 사과문 → APOLOGY(Root Cause Analysis·Prevention Plan).
- 순서: `python3 build_voice.py` → `python3 en.py` → `sh build.sh` → `python3 shot.py ...` → `PORT=8124 python3 render.py 0,2,4,6` & `PORT=8125 python3 render.py 1,3,5,7` → `python3 mix.py` → `python3 check_audio.py woongif_EN_INTJxENFP_v1.mp4` → 커버 `python3 thumb.py`(index_thumb.html = 본 코드 + thumb_en.js) → `cover_INTJxENFP_EN.jpg`. (`npm i` 필요: three)
