# jp-sp-isfp-zombie — woong_if #33 もし世界中がISFPで、ゾンビが襲ってきたら？

한국판 sp-isfp-zombie 코드(브랜치 sp-isfp-zombie 최종본)를 일본어로 새로 작성한 판. 100.7초, 장면 5개. 대본·역번역·캡션: script_ja.md.
- 음성: ElevenLabs eleven_v4, 역할별 1테이크(flow 66Ao58Ic7XooAZFJLaqU): 내레이터 Sun-taro / 주인공 Sato / 앵커 Akio shima / 확성기 Tetsu(megaphone) / 「あ」 단독 1테이크. 좀비 신음·한숨은 한국판 클립(lines/z*.wav, s*.wav) 재사용. 약 223크레딧.
- 공정: split.py(silencedetect 중간점, 말하는 구간 RMS -23dB 정규화) → build_audio.py → ja.py(화면 글씨 일본어화) → build.sh → render.py 0,2,4 / 1,3 → mix.py → soundcheck.py → thumb.py
- 검사: 소리 PASS(대사 창 -13~-31dB, 2연속 -27 이하 없음), max -1.4dB, contact_sheet.jpg·커버 목시 확인.
- 출력: woongif_JP_033_ISFP_zombie.mp4 / thumb_ISFP_zombie_JP.jpg(커버)
- 주의: node_modules는 `npm install`로 복원, audio/는 build_audio.py로 재생성. raw_ko/는 한국판 원본 음성.
