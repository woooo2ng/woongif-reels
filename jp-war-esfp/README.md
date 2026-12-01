# ESFP 전쟁편 — 日本語版 (woong_if #7) 「もし世界中がESFPで、戦争が起きたら？」

영어판 `../en-war-esfp` 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판. 대본·역번역·현지화 메모는 claude.ai 프로젝트 `대본/[일본 계정 #7] もし世界中がESFPで、戦争が起きたら？ (日本語).md`.

- **v2 (2026-12-01, 지웅 피드백)**: 연설·NG(「逆光です」) 장면이 재미없어서 뺌 → 타이틀 내레이션 뒤 장군 「前置きはいい。戦争、始めるぞ！」로 바로 국경 장면(75.5초). mix.py·check_audio.py SKIP {1}, 장군 대사는 raw/gen2.mp3. 영상 `woongif_JP_007_ESFP_war_v2.mp4` (v1은 지웅이 삭제)
- 첫 장면 순서를 바꿈: 타이틀 내레이션(넓은 화면, 폰 든 병사들) 먼저 → 장군 대사에 맞춰 카메라가 당겨 들어감
- 타이밍: 영어판 장면은 영어 대사 시점(vt 값)을 직접 썼음 → `build_audio.py`가 만드는 `timing.js`(TIM_EN·TIM_JP)로 같은 이름 대사의 시작·끝을 기준점 삼아 구간별 선형 대응(`top.js` mapT). 자막도 대사 이름으로 시작 시점을 읽음(CAPN)
- 현지화: follow back → フォロバ, What's your @ → インスタ教えて, find your angles → 盛れる角度, gifts → 投げ銭(1,000コイン) + 기계음 읽기(棒読み風), ESFP_King → ESFP王, COMEBACK → 逆転！, 채팅 LMAO → 草/ｗｗｗ/切り抜き確定, RALLY → 出陣式, REJECTED → 却下, WAR PHOTO ZONE → 戦争フォトスポット, 아이디는 로마자 일본식(teki_hei_7, sensha_mama 등)
- 장면 점검에서 고친 것: 타이틀 3줄째 겹침(top 740), 타이틀 줄 사이에 끼는 出陣式 현수막(타이틀 동안 숨김), NG 장면 「…」 말풍선이 현수막 글씨를 가림(숨김), 却下 도장이 적장 머리를 가림(위로), 항복 장면 첫머리에 걸어오는 적장이 화면 오른쪽 끝에서 잘림(카메라가 적장 쪽을 같이 봄)
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow 9bEXoCDld0n0YG1TWnUf): 내레이터 Sun-taro · 우리 장군 Akio shima · 적장 ryo kazuma · 우리 병사·참모 Sato · 적 병사 Takeru(투げ銭 읽기 = Takeru + 기계음 필터)
- 순서: `python3 seg.py` 무음 구간 → `split.py`(-ss/-t를 -i 앞에, 대사 평균 -20dB, 길이·음량 검사) → `build_audio.py`(내레이션 1.1·대사 1.05배, v*.wav·x*.wav 효과음·timing.json·timing.js) → `bash build.sh` → `python3 shot.py 0:3.0,...` → `python3 render.py 4,2` / `python3 render.py 5,6,0,3,1` → `python3 mix.py`(패드 BGM RMS -35dB + 효과음 + 대사, loudnorm -14) → `woongif_JP_007_ESFP_war_v2.mp4`
- 검사: `python3 check_audio.py woongif_JP_007_ESFP_war_v2.mp4` · 커버: `python3 thumb.py` → `thumb_ESFP_war_JP.jpg`
