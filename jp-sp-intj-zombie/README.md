# JP INTJ 좀비편 (woong_if #21)
もし世界中がINTJで、ゾンビが襲ってきたら？ — 한국판 sp-intj-zombie(v1.3) 코드 기반, 화면 글씨·자막·음성 전부 일본어. 대본·역번역: script_ja.md
- 음성(ElevenLabs eleven_v4, flow f7ieMz4HEbpqvQreP6V9, 역할별 1테이크·재생성 없음, 약 500크레딧): 내레이터 Sun-taro / 주인공 ryo kazuma(속마음 [whispering]) / 안내방송 Nachu(UlyI7f5plwlFlmUjcHLX) / 속마음 합창 Sato+Takeru+Nao / 좀비는 한국판 클립 재사용
- 빌드: `python3 split.py`(raw/*.mp3 → lines/, ffmpeg -ss/-t는 -i 앞) → `python3 build_audio.py` → `bash build.sh`(index.html) → `python3 render.py 0,3` & `python3 render.py 1,2,4` → `python3 mix.py` → `python3 thumb.py`
- ja.py: 한국어 화면 글씨 → 일본어 일괄 교체 (head.html 글꼴 Noto Sans CJK JP, 자막 white-space:pre-line)
- 소리 검사: `python3 soundcheck.py woongif_JP_021_INTJ_zombie.mp4` PASS (대사 창 -14~-29dB, 최대 -1.2dB). BGM 없음.
- 길이 85.5초, 커버 thumb_INTJ_zombie_JP.jpg
