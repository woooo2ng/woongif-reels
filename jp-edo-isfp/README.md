# [JP #46] もし世界中がISFPで、江戸時代だったら？ (woong_if) — 2026-12-27 게시, media id 18658449127035695
한국 조선시대편 jo-isfp(일본판 jp-jo-isfp)의 대본·상황·카메라 그대로, 배경만 에도시대의 가상 성으로 바꿈(지웅 지시 2026-12-27). 84.7초 6장면, BGM 없음. 대본·역사 점검표·캡션은 `script_ja.md`.
- `edo.js`: 일본 부품 — 月代 상투(mage)·裃·羽織·陣笠·兜, 가상 문양 丸に眠り猫(EMB), 다다미(tatami, 2:1·십자 이음 없음), 大広間(hall: 上段の間·松 襖絵·格天井), 寝所(bedroom), 燭台(stand)·行灯(andon)·提灯(chochin), 膳과 음식 12종(DISH). helpers.js에서 조선 부품은 삭제.
- 순서: `npm i` → `python3 split.py` → `python3 build_audio.py` → `bash go.sh "장면:초,…"` → `WK=0 python3 render.py 0,2,4` & `WK=1 python3 render.py 3,1,5` → `python3 mix.py` → crf23 재인코딩 → `python3 soundcheck.py <mp4>` → `python3 thumb.py`
- 회상 사진 img/flash.jpg는 장면0 6.5초 프레임에서 잘라 만든 것.
- 검사: 소리 FAIL 0(-15~-28dB, 2연속 없음, max -1.4dB). 음성 독립 전사는 도구 제한으로 못 함(지웅이 들어 보고 확인).
