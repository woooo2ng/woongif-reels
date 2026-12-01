# ENTP 전쟁편 — 日本語版 (woong_if #8) 「もし世界中がENTPで、戦争が起きたら？」

한국판 최신본(`entp-war-v2` 브랜치 `war-entp-v2/`, 대본 v17: 누르지 마시오 버튼 → 케첩 몰카 → 민초 국경선 → 장르 바꾸기 엔딩) 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판(약 90초, 장면 4개). 대본·역번역·현지화 메모는 `script_ja.md`와 claude.ai 프로젝트 `대본/[일본 계정 #8] もし世界中がENTPで、戦争が起きたら？ (日本語).md`.
※ 옛 영어판 기반으로 만들었던 `../jp-war-entp/`는 지웅 피드백(BGM·엽사·엔딩)으로 버리고 이 판으로 다시 만듦.

- **BGM 없음**(지웅 결정: BGM은 산타편만): build_audio.py에서 warbgm·bounce_bgm·fanfare 호출 제거, mix.py도 패드 BGM 0
- 지웅 피드백 반영: 확성기를 입에 대고 앞을 향하게(`mouthMega()` 나팔·빨간 테·손잡이, `megaArm` -1.45/-0.75), 케첩 콸콸(통 1.8배, 물줄기 90방울이 뚜껑에서 바닥까지 + 바닥 웅덩이, squeeze 효과음 연속), 케첩 컷 카메라를 적 병사 머리에 안 가리게
- 현지화: 「絶対に押すなよ」(押すなよ 밈), ピンポーン(버튼 음성 Nao), ドッキリ大成功, チョコミン党/アンチ, 味方/敵 이름표, 장르 칩 銃撃戦→水鉄砲バトル→雪合戦→まくら投げ→しりとり, しりとり 마무리 せんそう→うみ→みかん→「「ん」ついた〜ｗ」
- 장면 점검에서 고친 것: 타이틀이 버튼 팻말 글씨를 덮음(타이틀을 위로 모으고 첫 카메라 시선을 올림), 클로즈업 말풍선이 화면 양끝에서 잘림(크기 줄이고 문구 줄임), 경고 사격 장전 컷 너무 가까움, 도파민 클로즈업에서 「ドッキリ大成功」 팻말이 잘림(클로즈업 동안 숨김), しりとり 장면에서 통계 칩이 「しりとり戦争」 현수막을 가림(しりとり 시작 1초 뒤 칩 숨김), 'MAX' → 「満タン」
- 자막 버그 수정(jp-war-istp와 같음): `nx[0]-L[idx][0]<0.6`
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow P5CInLaU1YoktblAEicC): 내레이터 Sun-taro · 장군 Akio shima · 적장 ryo kazuma · 아군 병사 Sato(병사2는 피치 1.07) · 적 병사 Takeru(적 병사2는 피치 0.93) · 버튼 Nao
- 순서: `python3 split.py`(-ss/-t를 -i 앞에, 대사 평균 -20dB, 속삭임 -23dB) → `python3 ja.py`(한 번, 적용됨) → `python3 build_audio.py`(대사·내레이션 1.1배) → `cat head.html top.js common.js base.js helpers.js scenes.js > index.html` → `python3 shot.py 0:3.0,...` + `python3 tile.py out.jpg shots/*.png` → `python3 render.py 1,3` & `PORT=8148 python3 render.py 2,0` → `python3 mix.py` → `woongif_JP_008_ENTP_war_v4.mp4`
- 검사: `python3 check_audio.py woongif_JP_008_ENTP_war_v4.mp4` · 커버: `python3 thumb.py` → `thumb_ENTP_war_JP_v2.jpg`
