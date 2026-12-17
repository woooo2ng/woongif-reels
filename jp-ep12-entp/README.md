# [JP] もし世界中がENTPだったら？ (woong_if #36)

한국판 ep12-entp(ENTP 본편 #012, 한국 조회수 31위 약 10.5만) 코드를 영어판 `en-ep12-entp`를 거쳐 일본어로 바꾼 편. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`(장면별 한국어 역번역 포함). 62.9초, 장면 7개, BGM·효과음 없음(원작과 동일).

- 화면 글씨: `ja.py`가 `../en-ep12-entp/{head.html,top.js,scenes.js}`의 영어를 일본어로 치환해 `index.html` 생성(글꼴 Noto Sans CJK JP, 자막 \n 직접 줄바꿈 + `white-space:pre-line`). 현지화: 2배속 영화관(倍速視聴 문화에 맞춤)·勉強法 검색·フリマ·会社の飲み会 토론('猫が人間サイズなら')·マンション LINE 단수 공지·濡れ衣.
- 음성: ElevenLabs eleven_v4 Sun-taro(ujUcDW4TqX87xpsTzJZd) 내레이션 1테이크(generations_count 1, flow ElZIf9W9bECPsVl4LA4M, 223크레딧, 재생성 없음), 1.12배속. 낭독용: 유형명 카타카나, みっかご·ぬれぎぬ. Scribe 전사 = 음성용 대본 전 문장 일치(`raw/scribe_words.json`).
- 자르기: `split.py` — Scribe 글자 시각으로 장면 경계를 찾고 silencedetect(-38dB) 무음 구간 안에서 앞 0.06초·뒤 0.12초만 남기고 트림(-ss/-t는 -i 앞), 클립 -20dB 정규화, 자막 시작(CAPT)은 파트 경계 무음에서 계산.
- 템포: 장면 앞뒤 여백 LEAD 0.1 + TAIL 0.15 (`render.py`·`mix.py`·`soundcheck.py`·`shot.py`·`thumb.py`).
- 빌드: `npm i` → `python3 ja.py` → `python3 split.py` → `cat head.html top.js common.js scenes.js > index.html` → `python3 shot.py 0:5.6,...` → `python3 render.py 0,3,5,6` & `python3 render.py 1,2,4` → `python3 mix.py` → `python3 soundcheck.py woongif_JP_036_ENTP.mp4` → `python3 thumb.py 1.3`.
- 소리 검사: 대사 창 -14~-24dB, -27dB 이하 2연속 없음, 최대 -1.3dB (PASS).
- 최종 영상 `woongif_JP_036_ENTP.mp4`, 커버 `thumb_ENTP_JP.jpg`, 미리보기 `contact_sheet.jpg`(2초 간격).
