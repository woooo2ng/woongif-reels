# [JP] もし世界中がESTPで、外出禁止令が出たら？ (woong_if #37)

한국판 `sp-estp-lockdown`(ESTP 외출금지, 한국 조회수 32위 약 10.3만) 코드를 영어판 `en-sp-estp-lockdown`을 거쳐 일본어로 바꾼 편. 대본은 일본어로 새로 씀 → `script_ja.md`(장면별 한국어 역번역 포함). 98.8초, 장면 6개, BGM 없음(효과음만).

- 화면 글씨: `ja.py`가 영어판 `estp.js`·`scenes.js`·`head.html`의 영어를 일본어로 치환(한 번만 실행, 적용됨). 글꼴 Noto Sans CJK JP, 자막은 `\n` 직접 줄바꿈 + `white-space:pre-line`. 현지화: 콜→「乗った！」, 층→「階」, 동→「号棟」, 경비실→「警備室」, 택배→「お荷物でーす」, 속보→「速報」.
- 장면 점검에서 고친 것: 장면 1 말풍선 「乗った！！！」가 왼쪽에서 잘림 → 큰 글씨 버스트 크기 100·위치 안쪽으로, 장면 1 함성 「乗った！」 오른쪽 잘림 → 느낌표 1개, 장면 3 「警備室」 라벨이 화면 왼쪽에서 잘림 → 위치·크기 조정.
- 음성: ElevenLabs eleven_v4, 역할별 1테이크(generations_count 1, flow fQ03vObVkCgFeejBQzXT, 약 241크레딧, 재생성 없음). 내레이터 Sun-taro(1.08배속) · 주인공 Sato · 이웃/리더 Takeru · 택배 기사 Akio shima · 경비원 Tetsu - Friendly(MCeSRA6qoxUn6XL5DiCp, 무전기 필터) · 장관 ryo kazuma. 낭독용 표기: 七日間→なのかかん, 三日目→みっかめ, 103号棟→ひゃくさんごうとう 등.
- 자르기: 역할별 raw 음성에서 무음 구간(-45dB 이하 30ms 이상)의 중앙을 경계로 사용(생성기의 단어 시각은 최대 0.2초 어긋나서 쓰지 않음). `build_audio.py`가 컷(-ss/-t 대신 numpy 슬라이스, 앞뒤 12ms 페이드) + -20dB 정규화 + 효과음 → `audio/full.wav`, `timing.json`.
- 빌드: `npm i` → `python3 ja.py`(이미 적용) → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py 0:1.0,...` → `python3 render.py 0,2,4` & `PORT=8148 python3 render.py 1,3,5` → `ffmpeg -f concat -i list.txt -i audio/full.wav ...` → `python3 soundcheck.py woongif_JP_037_ESTP_lockdown.mp4` → `python3 thumb.py 1.0`.
- 소리 검사: 대사 창 -29~-18.5dB, -27dB 이하 2연속 없음, 최대 -1.6dB (PASS).
- 최종 영상 `woongif_JP_037_ESTP_lockdown.mp4`, 커버 `thumb_ESTP_lockdown_JP.jpg`, 미리보기 `contact_sheet.jpg`(2초 간격).
