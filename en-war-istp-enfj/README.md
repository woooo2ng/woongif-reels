# [EN] What if ISTP Nation & ENFJ Nation went to war? (woong.if.en #8)

한국판 `war-istp-enfj`(롤링페이퍼 장면 뺀 최종본) 코드를 그대로 쓰고 화면 글씨·자막·음성만 영어로 바꾼 영어 계정 편. 약 102초.

- 음성(eleven_v4, ElevenLabs flow cTuGeYwigmXpT1npe3d2, 역할별 1테이크): 내레이터 Liam(TX3LPaxmHKxFdv7VOQHJ) · ENFJ 장군 Jerry B.(TxWZERZ5Hc6h9dGxVmXa) · ISTP 장군 Adam(IRHApOXLvnW57QJPQH2P) · ENFJ 병사 Nelson(EaX6rnyDKjJx35tchi80) · ENFJ 병사2 Kate(bshPAWYM9E3kueiqa6gJ) · ISTP 병사 Lip(DGqQmo441r9TwJq0migX)
- `split.py`(Scribe 단어 타임스탬프 + silencedetect 무음 중간점, `-ss`/`-t`는 `-i` 앞, 클립마다 mean_volume·길이 검사) → `build_audio.py`(대사 1.1배 기본, 감정 대사 1.0~1.05, 대사별 활성 RMS -20dBFS로 음량 맞춤 — 속삭임 e1·e5도 들리게) → `build.sh` → `render.py` 2워커 → `mix.py`
- 장면 4(롤링페이퍼)는 렌더하지 않음(mix.py INC). build_audio가 돌도록 lines/g2.wav·n6.wav는 무음 2초 더미.
- 화면 글씨 현지화: 타이틀(What if / ISTP Nation / & ENFJ Nation / went to war?), 단상 ♥ OPEN HEARTS(폭에 맞게 106px), SPEECH TIME 2h 40m, Talk Log, 칩(1 new heart-to-heart request · ISTP problems: 0 · 87 compliments · 0 reactions · 4:00 AM · Overthinking · Problem solved in: 3 sec · 6:00 AM · The next morning · Warm canned coffee · One earbud · Listened to all 2h 40m · #1 weekend getaway for ENFJs: ISTP Nation), 플레이어 Not Playing, 회상 2h 40m earlier, WAR Year 1 / CASUALTIES 0, 엔딩 Which nations fight next? / Tell us in the comments 👇
- 장면 점검에서 고친 것: 영어 타이틀이 넘쳐 겹침 → 4줄 구성으로 재배치 / 단상 글씨 잘림 → 축소 / 'Not Playing' 휴대폰이 장군 말풍선을 가림 → 휴대폰을 0.8배로 줄이고 아래로 / 엔딩 두 줄이 겹침 → 아래 줄 내림 / 긴 말풍선(e6, g3) 너무 작게 떠서 짧게 / n7 자막 3줄 → 2줄씩 나눔
- 커버: `thumb.py` → `thumb_ISTP_ENFJ_war_EN.jpg` (첫 장면 좌우 분할 + 타이틀 크게, 자막 없이)
- 주의: 같은 장면을 두 워커가 동시에 렌더하면 out/tmp_N.mp4를 같이 써서 영상이 깨진다(이번에 장면 3이 깨져 다시 렌더함). 렌더 후 `ffmpeg -v error -i out/scene_N.mp4 -f null -`로 확인.
- 글꼴 Inter.
