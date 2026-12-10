# jp-sp-infp-zombie — woong_if #27 もし世界中がINFPで、ゾンビが襲ってきたら？

영어판 `en-sp-infp-zombie`(한국판 sp-infp-zombie v9 기반) 코드를 일본어로 새로 작성한 판. 약 91초, 장면 5개.
- 대본: script_ja.md (한국어 역번역·캡션 포함). 번역이 아니라 일본어로 다시 씀(타메구치 내레이션).
- 음성: ElevenLabs eleven_v4, 역할별 1테이크(flow k0Gknznc9Rxdqv3c60I2): 내레이터 Sun-taro / 남 Sato / 여 Nao / 확성기 Tetsu(megaphone) / 비명 Nao(별도 1테이크 16크레딧) / 좀비 신음은 한국판 클립(raw_ko/zom.mp3). 총 약 247크레딧. Scribe 전사 = 음성용 대본 일치.
- 공정: split.py(silencedetect 중간점, -ss/-t는 -i 앞) → build_audio.py → ja.py(화면 글씨 일본어화) → build.sh → render.py 0,2 / render.py 1,3,4 → mix.py → soundcheck.py → thumb.py
- 검사: 소리 -12~-27dB(2연속 -27 이하 없음, SOUND PASS), max -1.3dB, contact_sheet.jpg 목시 확인.
- 출력: woongif_JP_027_INFP_zombie.mp4 / thumb_INFP_zombie_JP.jpg(커버)
- 주의: node_modules는 `npm install`로 복원, lines/는 split.py로 재생성.
