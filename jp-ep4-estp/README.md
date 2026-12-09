# #004 ESTP — 日本語版 (woong_if #25) 「もし世界中がESTPだったら？」

영어판 `../en-ep4-estp` 장면 코드를 베이스로 화면 글씨·자막·음성을 일본어로 새로 쓴 판(50.7초, 장면 9개). 대본·한국어 역번역: `script_ja.md`.
- 글씨 교체: `ja.py`(영어→일본어 치환), 글꼴 Noto Sans CJK JP, 자막은 \n 직접 줄바꿈 + white-space:pre-line, 타이틀 3줄(もし世界中が / ESTP / だったら？)
- 자막·장면 전환은 실제 음성의 무음 구간에서 구한 `audio/timing.json`(split.py가 생성)을 따름: render.py/shot.py/mix.py가 읽음
- 목소리: ElevenLabs eleven_v4 Sun-taro(ujUcDW4TqX87xpsTzJZd), 1테이크(flow qplBH1N3jdLXhBwienYZ, 339크레딧, 재생성 없음), 1.1배속. 원본 `raw/nar.mp3`
- BGM·효과음 없음(원작 본편과 동일)
- 순서: `python3 split.py` → `bash build.sh` → `python3 -m http.server 8147` → `python3 render.py 0,2,4,6,8` & `python3 render.py 1,3,5,7` → `python3 mix.py` → `python3 check_audio.py woongif_JP_025_ESTP.mp4` → `python3 thumb.py 1.6`
- 소리 검사: 대사 창 -14~-22dB(2연속 -27 이하 없음), 최대 -1.3dB, FAIL 0
- 커버: thumb_ESTP_JP.jpg
