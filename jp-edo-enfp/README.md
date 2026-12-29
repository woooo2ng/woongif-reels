# [JP #50] もし世界中がENFPで、江戸時代だったら？ (woong_if)
한국 조선시대 ENFP 자객편(`jo-enfp`, 한국 216,988)을 **에도시대로 현지화**한 일본판(지웅 지시 2026-12-29: 조선 배경 그대로 쓰지 않고 일본 문화로). 71.7초 5장면, BGM 없음.
- 바뀐 것: 王→殿様(羽織·袴·月代に茶筅髷·丸に眠り猫の紋), 자객→刺客(黒装束の忍び風), 대감→家老(裃), 병사→足軽(陣笠), 방→畳·障子·行灯·金屏風, 곶감걸이→干し柿, 보따리→風呂敷. 대본은 일본어로 새로 씀(`script_ja.md`).
- 코드: `jo-enfp` 복사 → helpers.js는 `jp-edo-infp/helpers.js` 기반 + jo-enfp 자객 부품(jagHead·mask 등), edo.js는 `jp-edo-isfp/edo.js`에서 tatami·bedroom·MATSU·andon 가져옴.
- 순서: `npm install` → `python3 split_ja.py`(raw_ja 역할별 음성 → lines/) → `python3 build_audio.py` → `bash build.sh` → `WK=0 python3 render.py 4,1` & `WK=1 python3 render.py 2,0,3` → `python3 mix.py` → `python3 thumb.py`.
- 최종 영상 `woongif_JP_050_ENFP_edo.mp4`, 커버 `thumb_ENFP_edo_JP.jpg`, 미리보기 `contact_sheet.jpg`.
