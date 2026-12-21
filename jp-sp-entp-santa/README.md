# [EN] What if everyone was ENTP… and Santa came? (woong.if.en #40)

한국판 `sp-entp-santa`(브랜치, 한국 woong.if 2026-11-30 게시) 코드를 복사해 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 75.4초, 장면 6개.

- 음성(eleven_v4, flow ecviNZp2DfTSKzYaX1Nb, 역할별 1테이크 generations_count 1): 내레이터 Liam TX3LPaxmHKxFdv7VOQHJ(1.1배속) · 산타 Jerry B. TxWZERZ5Hc6h9dGxVmXa · 아이 Brooks sUzXYdokj3o9QQ91yPRF.
- 자르기: build_audio.py — TTS 응답 단어 시각의 문장 사이 틈(±0.05초 안 가장 조용한 지점)에서 자름.
- 순서: `npm i` → `raw/nar.mp3, santa.mp3, kid.mp3` 준비 → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py` → `PORT=8141 python3 render.py 5,1,3` & `PORT=8142 python3 render.py 2,0,4` → `bash mux.sh` → `python3 soundcheck.py <mp4>` → `python3 thumb.py`.
- 현지화: 화이트보드·칩·간판(TRAP LAB / ELF HQ)·달력(JAN~DEC) 영어, 간판은 카메라에 잘리지 않게 짧게/왼쪽 정렬.
- raw/*.mp3는 TTS 원본(커밋 제외).
