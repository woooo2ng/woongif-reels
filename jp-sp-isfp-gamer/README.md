# [JP #53] もし世界中が…ではなく「もしISFPが、プロゲーマーになったら？」 (woong_if)
한국판 `sp-isfp-gamer`(2026-12-29, 한국 68,005) → 영어판 `en-sp-isfp-gamer` 코드를 일본어로 바꾼 일본판. 5장면, BGM 없음(효과음만).
- 대본은 일본어로 새로 씀(한국어 번역 아님). 별도 검토 에이전트 지적 반영(칩 숫자 정합, コメント, 게임 용어 등).
- 순서: `npm install` → `python3 split_ja.py`(raw_ja 역할별 음성 → lines/) → `python3 build_audio.py` → `bash build.sh` → `WK=0 python3 render.py 4,3` & `WK=1 python3 render.py 1,0,2` → `python3 mix.py` → `python3 thumb.py`.
- 목소리(역할별 1테이크): 내레이터 Sun-taro · コーチ Akio shima · ISFP Sato(2테이크: 본 대사/상상 연설) · サポート Takeru · 解説 Tetsu · チームメイト ryo kazuma(t1,t2)·Gon(k1,k2) · 記者 Nao. flow PPMN8Tgxbv0MVctIvdsP.
