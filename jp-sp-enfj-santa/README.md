# [JP] もし世界中がENFJで、サンタが来たら？ (woong_if #44)

한국판 sp-enfj-santa(한국 조회수 72,146 · 기준표 39위)의 영어판 en-sp-enfj-santa 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`(한국어 역번역 포함). 84.5초, 장면 6개, 징글벨·오르골 BGM 유지(크리스마스 특별편 예외).

- 화면 글씨: head.html 글꼴 Noto Sans CJK JP, top.js 타이틀, scenes.js 칩·메모·말풍선·LINE·엔딩 카드·소품(算数ドリル・カイロ)을 일본어로 교체. 자막은 build_audio.py TXT에서 \n으로 직접 줄바꿈(white-space:pre-line).
- 일본어 검토(별도 에이전트, 녹음 전): s2 주어·n2 문체 통일·s7 「引き返せ」·k1 주어 명시·s3 「ちょっとだけ」·s5 「ぜんぶ」·s6 제1조 회수·n6 「たった一軒」·LINE T_T 삭제 등 반영.
- 음성: ElevenLabs eleven_v4 역할별 1테이크(generations_count 1, flow YGzyifYn0p0ruxNY9eqk, 약 227크레딧, 재생성 없음). 내레이터 Sun-taro(ujUcDW4TqX87xpsTzJZd, 1.12배속) / 산타 Akio shima(BSPow8LcoXJ0UVg1ws3x) / 아이 Takeru(mWOVfPBSOPWsUxKpIoEg). `raw/*.mp3` 원본 포함. 낭독 표기: ENFJ→イーエヌエフジェー, 一晩→ひとばんじゅう, 一軒→いっけん, 次の家→つぎのいえ.
- 자르기: build_audio.py ITEMS — TTS 응답 단어 시각 기준, 문장 사이 가장 조용한 지점에서 자름.
- 빌드: `npm i` → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py "0:1,1:5,…"` → `PORT=8141 python3 render.py 5,1,3` & `PORT=8142 python3 render.py 2,0,4` → `bash mux.sh` → `python3 soundcheck.py woongif_JP_044_ENFJ_santa.mp4` → `python3 thumb.py`.
- 소리 검사: 대사 창 -16~-30dB(2연속 -27 이하 없음), 최대 샘플 -3.8dB (PASS). 완성본 독립 Scribe 전사 = 대본 일치.
- 최종 영상 `woongif_JP_044_ENFJ_santa.mp4`, 커버 `thumb_ENFJ_santa_JP.jpg`.
