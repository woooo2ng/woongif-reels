# [EN] What if everyone was ENFJ… and Santa came? (woong.if.en #30)

한국판 `sp-enfj-santa`(한국 woong.if 2026-12-08 게시) 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 76초, 장면 6개, 징글벨·오르골 BGM(퍼블릭 도메인 합성) 유지.

- 음성: eleven_v4 역할별 1테이크(generations_count 1, flow f7MvW8mwLjtwdJg0SLLl, 약 405크레딧) — 내레이터 Liam TX3LPaxmHKxFdv7VOQHJ(1.12배속) · 산타 Jerry B. TxWZERZ5Hc6h9dGxVmXa · 아이 Brooks sUzXYdokj3o9QQ91yPRF.
- 자르기: build_audio.py — TTS 응답 단어 시각 기준, 앞 문장 끝~다음 문장 시작 사이 무음 구간 한가운데에서 자름(ffmpeg atrim), 활성 RMS 정규화.
- 순서: `npm i` → `raw/nar.mp3, santa.mp3, kid.mp3` 준비 → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py` → `PORT=8141 python3 render.py 5,1,3` & `PORT=8142 python3 render.py 2,0,4` → `bash mux.sh` → `python3 soundcheck.py <mp4>` → `python3 thumb.py`.
- 현지화: 산타 규칙 칩 → "Santa Rule #1 · Drop gifts. Leave.", 카톡 → 문자 스레드(Lily), 메모·칩·태그 영어, 두근두근 → "Thump thump".
- 수정: 분할 화면 태그(Behind the curtain/couch)는 left 300px(가운데 기준), 아이 'Thump thump' 풍선을 자막과 안 겹치게 아래로, ENFJ 풍선은 분할 전까지만.
- raw/*.mp3는 TTS 원본(커밋 제외).
