# ENFP 전쟁편 1탄 — 日本語版 (woong_if #24) 「もし世界中がENFPで、戦争が起きたら？」

한국판 1탄(92만)은 레포·프로젝트에 대본/코드가 없어 **처음부터 새로 쓴** 판(102.7초, 장면 7개). 2탄 `../jp-war-enfp-2`의 모델·연출 코드를 베이스로 사용. 대본·역번역: `script_ja.md`.

- 공식: ENFP = 인사하다 친해져서. 인사 돌격 → 둘 다 ENFP '운명!' → 작전회의가 드라마 최종회 감상회 → 휴전 조건은 안 정해지고 티셔츠 디자인만 5분 → LINE 단톡방이 たこ焼き 상담으로 → 「またね」가 끝나지 않음 → 불꽃놀이 아래 '내년 오늘' 약속(2탄 1주년 축제로 연결)
- 일본 문화: ドラマ最終回 / たこ焼き屋台(提灯) / LINE 단톡 / 「またね」 반복 / 花火
- BGM 없음(효과음만 build_audio.py 합성)
- 목소리(eleven_v4, 역할별 1테이크, flow yCwoo06DJqbzyW3oeq7h, 약 590크레딧): 내레이터 Sun-taro · 장군 Akio shima · 적장 ryo kazuma · 아군 병사 Sato · 적 병사 Takeru
- 순서: `python3 split.py` → `python3 build_audio.py` → `bash build.sh` → `WK=0 python3 render.py 0,2,4,6` & `WK=1 python3 render.py 1,3,5` → `python3 mix.py` → `python3 check_audio.py woongif_JP_024_ENFP_war1.mp4` → `python3 thumb.py 1.2`
- (node_modules는 `../jp-war-enfp-2/node_modules`를 링크해 사용)
- 소리 검사: 대사 창 -12~-28dB(2연속 -27 이하 없음), 최대 -1.3dB, FAIL 0
- 커버: thumb_ENFP_war1_JP.jpg
