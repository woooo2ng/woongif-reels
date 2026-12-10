# [EN] What if everyone was ISTP… and Santa came? (woong.if.en #28)

한국판 `sp-istp-santa` 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 91초, 장면 7개, 한국판 징글벨·종소리 BGM(퍼블릭 도메인 합성) 유지.

- 음성: eleven_v4 역할별 1테이크(generations_count 1) — 내레이터 Liam TX3LPaxmHKxFdv7VOQHJ(1.12배속) · 산타 Jerry B. TxWZERZ5Hc6h9dGxVmXa · 요정 Nelson EaX6rnyDKjJx35tchi80 · 아이 Brooks sUzXYdokj3o9QQ91yPRF · 엄마 Kate bshPAWYM9E3kueiqa6gJ. 약 870크레딧. flow rSu1JVb1tT7oo1wqoZYj.
- 자르기: build_audio.py가 TTS 응답 단어 시각 기준으로 문장 사이 가장 조용한 지점에서 자름(quiet/cutq), 활성 RMS 정규화.
- 순서: `npm i` → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py` → `PORT=8141 python3 render.py 4,0,3` & `PORT=8142 python3 render.py 2,1,5,6` → `bash mux.sh` → `python3 soundcheck.py <mp4>` → `python3 thumb.py`.
- 현지화: 기프티콘/배민 → gift card, 단톡 → North Pole Elves 그룹챗, '말 안 걸어 줌' → No small talk, 산타 작업장 간판 → ELF HQ.
- raw/*.mp3는 TTS 원본(커밋 제외).
