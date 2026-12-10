# [EN] What if everyone was ISTJ… and zombies attacked? (woong.if.en #29)

한국판 `sp-istj-zombie`(주민센터 번호표 좀비편) 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 68.7초, 장면 4개, BGM 없음(효과음만).

- 음성: eleven_v4 역할별 1테이크(generations_count 1, flow Zw6WCgTfP6HDfWAPMOZi, 약 328크레딧) — 내레이터 Liam TX3LPaxmHKxFdv7VOQHJ(1.1배속) · 주인공 David Ashby Z9hrfEHGU3dykHntWvIY · 직원·안내방송 Kate bshPAWYM9E3kueiqa6gJ(안내는 스피커 필터). 좀비 신음은 한국판 클립 재사용(raw/zom.mp3).
- 자르기: split_en.py — TTS 응답 단어 시각 기준, 문장 사이 가장 조용한 지점에서 자름(-ss/-t는 -i 앞). build_audio.py가 활성 RMS -18dBFS로 정규화.
- 순서: `npm i` → (split_en.py: raw_en/*.mp3 필요) → `python3 build_audio.py` → `bash build.sh` → `PORT=8151 python3 render.py 0,3` & `PORT=8152 python3 render.py 1,2` → `python3 mix.py` → `python3 soundcheck.py <mp4>` → `python3 thumb.py`.
- 현지화: 주민센터(행복동 주민센터·민원 창구) → CITY HALL/county services 창구, '감염 신청서' → Infection Form, '서류 미비로 반려됩니다. 다음 분.' → "Incomplete form. Application denied. Next.", 번호표 → Take a number / Now serving, 업무 종료 → CLOSED · Back tomorrow 9:00, 재난문자 → EMERGENCY ALERT 배너.
- 검사: 소리 PASS(대사 구간 -14~-26dB, max -1.2dB), Scribe 전사 대본 일치(0크레딧).
- 남은 작은 흠: 카메라가 벽 간판에 가까이 갈 때 CITY HALL 글씨가 화면 가장자리에서 일부 잘림(한국판도 동일), 'Back tomorrow 9:00' 판 일부가 좀비 머리에 가림.
