# jp-sp-istj-zombie — woong_if #28 もし世界中がISTJで、ゾンビが襲ってきたら？

영어판 `en-sp-istj-zombie`(한국판 sp-istj-zombie 주민센터 번호표 좀비편) 코드를 일본어로 새로 작성한 판. 약 76초, 장면 4개, BGM 없음(효과음만).
- 대본: script_ja.md (한국어 역번역·캡션 포함). 번역이 아니라 일본어로 다시 씀(市役所·番号札·不備スタンプ·受付終了).
- 음성: ElevenLabs eleven_v4, 역할별 1테이크(flow jULN67uothWpfg6tyl5w, 약 172크레딧, 재생성 없음): 내레이터 Sun-taro(1.1배속) / ISTJ ryo kazuma(1.05) / 窓口職員·放送 Nachu(放送은 스피커 필터) / 좀비 신음은 한국판 클립(raw_ko/zom.mp3). Scribe 전사 = 음성용 대본 일치.
- 공정: split.py(silencedetect 중간점, -ss/-t는 -i 앞) → build_audio.py → ja.py(화면 글씨 일본어화, 3차 수정 포함) → build.sh → render.py(2워커) → mix.py → soundcheck.py → thumb.py
- 검사: 소리 -14~-24dB(2연속 -27 이하 없음, SOUND PASS), max -1.1dB, contact_sheet.jpg 목시 확인.
- 출력: woongif_JP_028_ISTJ_zombie.mp4 / thumb_ISTJ_zombie_JP.jpg(커버)
- 주의: node_modules는 `npm install`로 복원, lines/는 split.py로 재생성.
