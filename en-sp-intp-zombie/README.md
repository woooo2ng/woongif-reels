# [EN] What if everyone was INTP… and zombies attacked? (woong.if.en #16)

한국판 `sp-intp-zombie`(INTP 좀비편 v4) 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 70초, 장면 5개.

- 음성(eleven_v4, ElevenLabs flow cT7jsOYnW2uQtFRwavS5 — 2026-12-01에 미리 뽑아 둔 1테이크 재사용, 이번 실행 생성 0크레딧): 내레이터 Liam · 앵커 Jay(rhrTtcf6LsELC9peEFwi) · INTP 주인공 David Ashby(Z9hrfEHGU3dykHntWvIY). 좀비 신음은 한국판 클립 재사용(`raw_ko/`는 `../sp-intp-zombie/raw/zom.mp3`, `zom3.mp3` 복사본).
- `split.py`: Scribe 단어 사이 가장 조용한 10ms 지점에서 자름(`-ss`/`-t`는 `-i` 앞). s2(속삭임) +9dB, s1 +3dB GAIN.
- `build_audio.py`: n1 1.0배, 내레이션 1.08배, 대사 1.05배, 질문 폭탄 1.1배. 대사별 활성 RMS -18dBFS. 한국판 '출동 비장 BGM'은 빼고 붐+휙 효과음으로(영어판 BGM 없음 규칙). 질문 폭탄 시각은 실제 음성 onset(1.14/2.85/3.96/4.92초)에 맞춤. `mix.py` 효과음 0.75(긴장 장면 2·3은 0.6).
- 현지화: 긴급재난문자 → Emergency Alert, 배달 앱 → Food Delivery "No restaurants open", '생활 변화 0%' → Lifestyle change: 0%, '외출 21일 만' → Days since going out: 21, '어색한 사람 회피 경력 15년' → Dodging awkward people: 15 yrs, 기술 1~4 → Move 1~4 (Fake-check phone / Fake-tie shoelace / Fake phone call / Casually turn away), '질문 N개' → Questions: N, 현관 표지 → "⚠ WARNING / ASKS QUESTIONS / Do NOT bite this human", 엔딩 → "Which type is next? / Tell us in the comments".
- 장면 점검에서 고친 것: 뉴스 하단 바가 잘림 → "BREAKING ZOMBIES"로 짧게 / 회피 경력 칩·성공 배지가 화면 밖 → 52px, "Dodged ✔ · 100% success" / 질문 말풍선이 오른쪽 끝에서 잘림·자막과 겹침 → 크기 0.0016, 가로 간격 축소, 낮은 말풍선 올림 / 엔딩 문구가 경고 표지와 겹침 → 위로 / 타이틀 3줄이 0.5초 안에 뜨게 팝 시간 단축.
- 커버: `thumb.py` → `cover_INTP_zombie_EN.jpg` (좀비 떼 + 타이틀 크게). 글꼴 Inter.
