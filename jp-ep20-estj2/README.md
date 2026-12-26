# [JP #45] もし世界中がESTJだったら？ その2 (woong_if)

한국판 ep20-estj2(한국 조회수 58,520)의 영어판 en-ep20-estj2 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀 → `script_ja.md`(한국어 역번역 포함). 60.7초, 7장면, BGM 없음(효과음만).
- 화면 글씨: ja.py(일회성 치환)로 head.html 글꼴 Noto Sans CJK JP, 자막·칩·말풍선·간판·슬라이드·메일·전표를 일본어로 교체. 설날→お正月, 짜장면집→町中華, 이삿날 등 현지화.
- 일본어 검토(별도 에이전트, 녹음 전): 試合 60分, 天津飯 あん別, ▲→↑, 確認者 敬称, Re:, 「ただ、」 접속 등 반영.
- 음성: ElevenLabs eleven_v4, generations_count 1, flow BwjnsvpGvOKNITM3rqXQ. 내레이터 Sun-taro(ujUcDW4TqX87xpsTzJZd) · 가이드 Sato(kzpmPsjen3reh7rf4N6r) · 삼촌 ryo kazuma(jyogAI7BN5DyoykAgSk6) · 조카 Takeru(mWOVfPBSOPWsUxKpIoEg) · 여성 Nachu(UlyI7f5plwlFlmUjcHLX). 역할별 1테이크, raw/*.mp3 포함. 내레이션은 Scribe 단어 시각(words.json)으로 문단 경계를 잡아 split.py가 자름(-ss/-t는 -i 앞).
- 빌드: `npm i` → `python3 split.py` → `python3 build_audio.py` → `bash build.sh` → `WK=0 python3 render.py 0,2,4` & `WK=1 python3 render.py 1,3,5,6` → `python3 mix.py` → `python3 check_audio.py woongif_JP_045_ESTJ2.mp4` → `python3 cover.py`.
- 소리 검사: 대사 창 -26~-13dB(2연속 -27 이하 없음), max -1.3dB, 클립 전부 -35dB 초과. 완성본 독립 Scribe 전사 = 대본 일치(동시 대사 구간은 한쪽만 잡힘, k_line 단독 전사로 「ライン上げろ」 확인).
- 최종 영상 `woongif_JP_045_ESTJ2.mp4`, 커버 `thumb_ESTJ2_JP.jpg`, 장면 미리보기 `contact_sheet.jpg`.
