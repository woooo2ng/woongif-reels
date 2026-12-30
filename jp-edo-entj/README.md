# [JP #51] もし世界中がENTJで、江戸時代だったら？ (woong_if)
한국 조선시대 ENTJ 유배편(`jo-entj`, 한국 110,396→115,750)을 **에도시대로 현지화**한 일본판(島流し編). 79초 5장면, BGM 없음.
- 바뀐 것: 王→殿様(月代に茶筅髷·丸に眠り猫の紋), 죄인→罪人(縄), 병사→役人(陣笠), 사또 사무→受付, 대궐→御城, 유배→島流し, 주막→旅籠·횟집→海鮮処·전망대→物見櫓, 단청 기둥·들보→갈색 목재. 대본은 일본어로 새로 씀(`script_ja.md`, 역번역 표 포함, 별도 에이전트 일본어 검토 반영).
- 코드: `jo-entj`(origin/jo-entj) 복사 → helpers.js의 person()을 `jp-edo-infp`의 mage/jingasa 방식으로 교체 + 肩衣(off), beam() 단청 제거.
- 순서: `npm install` → `python3 split_ja.py`(raw_ja 역할별 음성 → lines/) → `python3 build_audio.py` → `bash build.sh` → `WK=0 python3 render.py 4,1` & `WK=1 python3 render.py 0,2,3` → `python3 mix.py` → `python3 thumb.py`.
- 최종 영상 `woongif_JP_051_ENTJ_edo.mp4`, 커버 `thumb_ENTJ_edo_JP.jpg`, 미리보기 `contact_sheet.jpg`, Scribe 검사용 `scribe_voice.mp3`.
