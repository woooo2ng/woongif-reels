# [EN] If everyone was ENTP… and a war broke out? (woong.if.en #6)

한국판 `war-entp` 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편.

- 음성(eleven_v4, ElevenLabs flow Td8283Z04uXGypQq29co, 역할별 1테이크): 내레이터 Liam(TX3LPaxmHKxFdv7VOQHJ) · 장군 Jerry B.(TxWZERZ5Hc6h9dGxVmXa) · 적장 Adam(IRHApOXLvnW57QJPQH2P) · 적 병사 Nelson(EaX6rnyDKjJx35tchi80) · 아군 병사 Lip(DGqQmo441r9TwJq0migX)
- `split.py`(Scribe 단어 타임스탬프로 대사 자르기, raw/·lines/는 커밋 안 함) → `build_audio.py`(대사·내레이션 1.1배, 군중 '쏴 봐~'는 sc·fc 피치 6겹, 삑사리는 'WARNING!'을 asetrate 1.55 + 떨림) → `build.sh` → `render.py` 2워커 → `mix.py`
- 장면 안 연출 타이밍: 편 바꾸기(swap) g5 +2.5초, 식은 피자(cold) n4 +1.9초, 적장 씩 웃음(smirk) e6 +1.3초로 영어 대사에 맞춤.
- 현지화: 부먹/찍먹 탕수육 → 파인애플 피자(pro-/anti-pineapple). `tangsu()`를 피자(도우·치즈·페퍼로니 + 붓는 동안 커지는 파인애플 조각)로 바꿈. 공포탄 → BLANKS, 넘으면 발포 → CROSS = FIRE, 몰래카메라/몰카 → PRANK!, 최후통첩 → ULTIMATUM, 삑 → SQUEAK(짤 자막 *SQUEAK*), ㅋㅋㅋ → lol/LMAOOO, 카톡 프사 → 일반 프로필 화면(Message · Edit profile · Story), 창업합니다 → Launching a startup. 엔딩 카드 Follow for more! / Which type goes to war next?
- 커버: `thumb.py` → `thumb_ENTP_war_EN.jpg` (첫 장면 타이틀 크게, 자막 없이)
- 글꼴 Inter.
