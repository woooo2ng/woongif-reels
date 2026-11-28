# [EN] If everyone was ESFP… and a war broke out? (woong.if.en #5)

한국판 `war-esfp` 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편.

- 음성(eleven_v4, ElevenLabs flow rGXS4G3vAE1vCPxuueAn, 역할별 1테이크): 내레이터 Liam(TX3LPaxmHKxFdv7VOQHJ) · 장군 Jerry B.(TxWZERZ5Hc6h9dGxVmXa) · 적장 Adam(IRHApOXLvnW57QJPQH2P) · 적 병사·후원 TTS Nelson(EaX6rnyDKjJx35tchi80, TTS는 기계음 필터) · 병사·참모 Lip(DGqQmo441r9TwJq0migX)
- `split.py`(Scribe 단어 타임스탬프로 대사 자르기, raw/·lines/·trim/은 커밋 안 함) → `build_audio.py`(내레이션 1.08·대사 1.05배, 셔터음·띵 합성, voice.json 생성) → `build.sh` → `render.py` 2워커 → `mix.py`
- 장면 안 연출 타이밍(vt 값)은 영어 대사 시작 시점에 맞춰 다시 잡음. 터미널 춤은 5번 장면 끝에 1.6초 늘림, 엔딩 장면도 0.8초 늘림.
- 현지화: 별풍선 → gifts, ESFP짱 → ESFP_King, 출정식 현수막 → RALLY, 맞팔로우 → Follow back, 항복 반려 도장 → REJECTED, 전쟁 포토존 → WAR PHOTO ZONE. 엔딩 카드 Follow for more! / Which type goes to war next?
- 커버: `thumb.py` → `thumb_ESFP_war_EN.jpg` (첫 장면 타이틀 크게, 자막 없이)
- 글꼴 Inter.
