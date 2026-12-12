# [EN] What if everyone was ISTP… and zombies attacked? (woong.if.en #32)

한국판 `sp-istp-zombie`(지하철·무음 엄마 전화·화상회의·헬기 수색) 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 84.6초, 장면 5개, BGM 없음(효과음만).

- 음성: eleven_v4 역할별 1테이크(generations_count 1, flow Lwg7mk7Qk8gqOhgQXJ34, 약 388크레딧) — 내레이터 Liam TX3LPaxmHKxFdv7VOQHJ(1.1배속) · ISTP David Ashby Z9hrfEHGU3dykHntWvIY · 방송·구조대원 Jay rhrTtcf6LsELC9peEFwi(megaphone/radio 필터) · 엄마 Kate bshPAWYM9E3kueiqa6gJ · 팀장 Jerry B. TxWZERZ5Hc6h9dGxVmXa. 좀비 신음은 한국판 클립 재사용(lines/z1,z2).
- 자르기: split_en.py — 생성 응답의 단어 시각 기준, 문장 사이 가장 조용한 지점(-ss/-t는 -i 앞). build_audio.py가 활성 RMS -18dBFS로 정규화.
- 순서: `npm i` → `python3 split_en.py`(raw_en/*.mp3 필요, lines/z1.wav·z2.wav는 한국판 sp-istp-zombie/lines에서 복사) → `python3 build_audio.py` → `bash build.sh` → `python3 render.py 0,3` & `python3 render.py 4,1,2` → `python3 mix.py` → `python3 soundcheck.py <mp4>` → `python3 thumb.py`.
- 화면 글씨 치환은 en.py(한 번만), 자막 문구는 top.js TXT.
- 현지화: 긴급재난문자 → EMERGENCY ALERT, '…뭐지. 빌런인가.' → "…Huh. Is that a villain?", 방송 '여럿이 모여 계십시오' → "stay together in groups", 무음 엄마 전화 '살아 있냐/어/밥은/먹음/그래' → "You alive?/Yeah./Did you eat?/Ate./Okay.", 재택 회의 김 대리 → Kevin(Employee of the Month), '…김 대리님만 열정 있네요' → "…Kevin's really bringing the energy.", 헬기 확성기 → "Any survivors out there?", 단톡·대피소 표지 → iMessage 풍·SHELTER, 엔딩 → "Which type is next? / Tell us in the comments".
- 한국판 2호차 간판은 타이틀과 겹쳐 뺌.
- 검사: 소리 PASS(대사 구간 -12~-23dB, max -1.3dB), 내용 = TTS 단어 시각이 대본과 일치.
