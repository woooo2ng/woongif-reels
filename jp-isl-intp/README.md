# [JP] もし世界中がINTPで、無人島に流れ着いたら？ (woong_if #35, 한국 조회수 29위 INTP 무인도편)

한국판 isl-intp 코드를 일본어로 재구성(같은 장면·연출, 새 연출 없음). 대본은 처음부터 일본어로 새로 씀. 87.5초, 장면 5개, BGM 없음(효과음만).

- `ja.py`: 화면 글씨(타이틀·칩·말풍선·뉴스·엔딩)와 글꼴(Noto Sans CJK JP) 교체. 자막·음성 대본은 `build_audio.py`의 `TXT`.
- 음성: ElevenLabs eleven_v4, 역할별 1테이크(flow uexoYqrl3iwER7LaF2Cj, 약 241크레딧, 재생성 없음). 내레이터 Sun-taro(1.14배속) / INTP 4명 Nao·Sato·Takeru·Akio shima(1.12배속) / 수학자 Tetsu / 구조대원 ryo kazuma. `raw/*.mp3` 원본 → `build_audio.py`가 silencedetect 무음 구간 중간점(BND)으로 자름.
- 빌드: `npm install` → `bash build.sh` → `python3 build_audio.py` → `PORT=8131 python3 render.py 0,2,4` & `PORT=8148 python3 render.py 1,3` → `bash mix.sh` → 커버 `python3 thumb.py`. 검사 `python3 check_audio.py 영상.mp4`.
- 최종: `woongif_JP_035_INTP_island.mp4`, 커버 `thumb_INTP_island_JP.jpg`, `contact_sheet.jpg`(2초 간격).
