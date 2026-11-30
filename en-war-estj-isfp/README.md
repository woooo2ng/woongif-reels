# [EN] What if ESTJ Nation & ISFP Nation went to war? (woong.if.en #9)

한국판 `war-estj-isfp`(v3, 종이접기 장면 교체본) 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 110초.

- 음성(eleven_v4, ElevenLabs flow btCY6mI1BmCitcD0MAA4, 역할별 1테이크): 내레이터 Liam(TX3LPaxmHKxFdv7VOQHJ) · ESTJ 장군 Jerry B.(TxWZERZ5Hc6h9dGxVmXa) · ISFP 장군 Adam(IRHApOXLvnW57QJPQH2P) · ESTJ 부관·병사 Nelson(EaX6rnyDKjJx35tchi80) · ISFP 병사·주민 Lip(DGqQmo441r9TwJq0migX)
- `split.py`(Scribe 단어 타임스탬프 사이 가장 조용한 지점, `-ss`/`-t`는 `-i` 앞, 클립마다 mean_volume·길이 검사, lines/cuts.json에 자른 위치 기록) → `build_audio.py`(대사 1.06~1.08배, 대사별 활성 RMS -20dBFS. 카운트다운 g2와 통계 내레이션 n5는 쉼을 안 줄이고, 단어 시작 위치를 onset으로 찾아 timing.json `offs`에 넣음 → 3·2·1 숫자, CHARGE 자막, 일정표 등장 시점이 음성에 맞음) → `build.sh` → `render.py` 2워커 → `mix.py`
- 화면 글씨 현지화: 타이틀(What if / ESTJ Nation / & ISFP Nation / went to war?), 카톡 → iMessage 풍(파란·회색 말풍선, Read), Declaration_of_War.pdf · Read ✓, ISFP BARRACKS, BOOKS/MUGS/PILLOWS/MUG RACK, INTERROGATION, ISFP POW, Spring flowers / Summer beach, 도장 …prob won't go, ESTJ OCCUPATION HQ(폭 자동 맞춤), Residents' Daily Schedule, To-Do + 포스트잇 Rest for 1 day, ESTJ Nation Schedule(Nap (ISFP-style)), 칩 전부 영어
- 장면 점검에서 고친 것: 장군·부관 대화에서 부관 뒤통수만 보임 → 부관을 카메라 쪽으로 돌림 + 카메라 낮춤, 공문 태블릿 카드가 두 얼굴을 가림 → 화면 위로 / 긴 영어 글씨가 잘림(INTERROGATION 팻말, 점령 본부 현수막, 생각 구름, 도장, 'Vibes…' 말풍선, 잠꼬대 말풍선, 연간 계획 칩) → 크기·문구 조정 / 선반 라벨이 머그 거치대와 겹침 → 왼쪽으로 / 일정표 시간이 두 줄로 꺾임 → 칸 넓힘 / 'typing… 47 min' 칩이 0.9초만 보임 → 앞 간격 늘림
- 커버: `thumb.py` → `cover_ESTJ_ISFP_war_EN.jpg` (전용 장면 S[6], 타이틀 크게, 자막 없음)
- 글꼴 Inter.
