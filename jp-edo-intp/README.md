# [JP #52] もし世界中がINTPで、江戸時代だったら？ (woong_if)
한국 조선시대 INTP 독방편(`jo-intp`, 한국 122,641)을 **에도시대로 현지화**한 일본판(座敷牢編). 73초 5장면, BGM 없음.
- 바뀐 것: 사또→お奉行(同心/叩き棒), 이방→家老, 왕→殿様, 독방→座敷牢, 잔치→宴, 단청 제거. 대본은 일본어로 새로 씀(역번역 표는 프로젝트 문서 `대본/[일본 계정 #52]…`).
- 코드: `jo-intp` 복사 → helpers.js는 `jp-edo-entj`의 에도판(mage/jingasa) 기반 + wideLegs, 제목 INTP.
- 순서: `npm install` → `python3 split_ja.py`(raw_ja 역할별 음성 → lines/) → `python3 build_audio.py` → `bash build.sh` → `WK=0 python3 render.py 4,1` & `WK=1 python3 render.py 0,2,3` → `python3 mix.py` → `python3 thumb.py`.
- 목소리: 내레이터 Sun-taro · お奉行 Akio shima · 同心 Takeru · 罪人 Sato · 殿様 Gon(pNnz8KZl3zbQAS9wtkEk, 신규) · 家老 ryo kazuma. 역할별 1테이크.
- 최종 영상 `woongif_JP_052_INTP_edo.mp4`, 커버 `thumb_INTP_edo_JP.jpg`, 미리보기 `contact_sheet.jpg`, Scribe 검사용 `scribe_voice.mp3`.
