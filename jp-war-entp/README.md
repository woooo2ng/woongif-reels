# ENTP 전쟁편 — 日本語版 (woong_if #8) 「もし世界中がENTPで、戦争が起きたら？」

> ⚠ 이 판(옛 영어판 en-war-entp 기반)은 올리지 않음. 지웅 피드백으로 한국판 최신본 기반 `../jp-war-entp-v2/`로 다시 만들어 #8로 올림(2026-12-02).

영어판 `../en-war-entp` 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판(v2 94.1초, 장면 5개). 대본·역번역·현지화 메모는 `script_ja.md`와 claude.ai 프로젝트 `대본/[일본 계정 #8] もし世界中がENTPで、戦争が起きたら？ (日本語).md`.

- **v2 (2026-12-02, 지웅 피드백)**: BGM 제거(웅이프 규칙: BGM은 산타편만, 효과음만), 엽사(최후통첩 삑사리 → 짤·LINE 스탬프·아이콘) 장면 뺌 → mix.py·check_audio.py SKIP {4}. 영상 `woongif_JP_008_ENTP_war_v2.mp4`
- **v3 (2026-12-02, 지웅 피드백)**: 확성기를 입에 대고 앞을 향하게(`megaHead()` — 머리에 붙인 나팔·빨간 테·손잡이, 손 각도 -1.45/-0.75, 1장면 point(EG,0)이 팔을 내리던 버그 제거), 케첩통 2.2배·머리 위로 들고 뚜껑이 아래로 향하게 짜기, 몰카 반응 컷 카메라 [3.3,2.3,-7.6]
- 현지화: 파인애플 피자 → **唐揚げにレモン 논쟁**(「ソースは？」 = 출처/소스 이중 의미), 몰카/PRANK → ドッキリ大成功, 밈 → LINEスタンプ·LINEアイコン, SQUEAK → 「声、裏返った！」「けいこくだッ↑」, lol → 草/ｗｗｗ, 표지판 「越えたら撃つ」, 단상 현수막 「最後通告」
- 소품: `tangsu()`를 양상추 위 唐揚げ + 레몬즙 방울로, 적장이 드는 그릇은 레몬 반쪽으로
- 타이밍: build_audio.py가 대사 길이로 timing.json을 다시 만듦. 장면 안 연출: swap g5 +2.0초(「よし」), cold n4 +2.4초(「唐揚げは」), smirk e6 +1.0초(「てか」)
- 장면 점검에서 고친 것: 타이틀 3줄째 겹침(top 690), 0장면 장군 클로즈업에서 앞 병사 뒤통수가 화면을 막음(카메라를 병사 줄 앞으로), 표지판 뒷면 글씨가 거꾸로 보임(뒷면 판 추가)·왼쪽 끝 잘림(x -4.2), 공포탄 장전 컷 너무 가까움, 몰카 반응 컷 앞 병사 머리, 4장면 말풍선 왼쪽/오른쪽 잘림, 편 바꾼 뒤 「じゃあ俺はなし派」가 도파민 게이지에 가려짐(게이지 숨김), 짤 위 草/ｗｗｗ 말풍선이 짤 글씨를 가림(말풍선 낮춤)
- 자막 버그 수정(jp-war-istp와 같음): `nx[0]-L[idx][0]<0.6`
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow P5CInLaU1YoktblAEicC): 내레이터 Sun-taro · 장군 Akio shima · 적장 ryo kazuma · 아군 병사 Sato · 적 병사 Takeru
- 순서: `python3 ja.py`(한 번, 적용됨) → `python3 seg.py` → `python3 split.py`(-ss/-t를 -i 앞에, 대사 평균 -20dB) → `python3 build_audio.py` → `bash build.sh` → `python3 shot.py 0:3.0,...` + `python3 tile.py out.jpg shots/*.png` → `python3 render.py 3,1,5` & `PORT=8148 python3 render.py 2,4,0` → `python3 mix.py` → `woongif_JP_008_ENTP_war_v3.mp4`
- 검사: `python3 check_audio.py woongif_JP_008_ENTP_war_v3.mp4` · 커버: `python3 thumb.py` → `thumb_ENTP_war_JP.jpg`
