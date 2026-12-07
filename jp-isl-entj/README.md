# [JP] もし世界中がENTJで、無人島に流れ着いたら？ (woong_if #20)

한국판 isl-entj(ENTJ 무인도편) 코드를 일본어로 재구성. 대본은 처음부터 일본어로 새로 씀(名刺→就活·求人·内定·ノルマ·イグジット 밈으로 현지화), 86.2초, 장면 7개, BGM 없음(효과음만).

- `ja.py`: 화면 글씨(타이틀·칩·말풍선·라벨·간판·엔딩)와 글꼴(Noto Sans CJK JP) 교체. 자막·음성 대본은 `build_audio.py`의 `TXT`.
- 음성: ElevenLabs eleven_v4 역할별 1테이크(flow WcFEvvdaIM5ahNQx5v6Z, 약 510크레딧, 재생성 없음). 내레이터 Sun-taro(1.15배속) / 리더 Akio shima / 구조대원 ryo kazuma. `raw/nar·lead·res.mp3` 원본 → `build_audio.py`가 silencedetect 무음 구간 중간점으로 자름(atrim, 배속, 쉼 압축) → timing.json.
- 빌드: `npm install` → `bash build.sh` → `python3 build_audio.py` → `PORT=8131 python3 render.py 0,2,4,6` & `PORT=8148 python3 render.py 1,3,5` → `bash mix.sh` → 커버 `python3 thumb.py`. 검사 `python3 check_audio.py 영상.mp4`(대사 창 -16~-27dB, -27dB 이하 2연속 없음, 최대 -4.1dB).
- 최종: `woongif_JP_020_ENTJ_island.mp4`, 커버 `thumb_ENTJ_island_JP.jpg`, `contact_sheet.jpg`(2초 간격).
