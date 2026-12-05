# [EN] What if everyone was INTP… and a war broke out? (woong.if.en #10)

영어 계정 오리지널 편(한국판 영상 없음). 원작 대본: 프로젝트 `대본/[초안] 온 세상이 INTP인데 전쟁이 난다면? (새 버전 · 마감편)` v2. 2026-12-01 지웅 요청(INTP 요청이 많아서 → 고정 댓글 "요청이 많아서 만들어 왔다"). 약 120초, 장면 7개.

- 코드 기반: `en-war-estj-isfp`의 공용 파일(head·common·base·scenes_base·audiolib·render·shot) + 새 `scenes_main.js`(장면 7개 + 커버 S[7]).
- 양쪽 다 INTP 나라: 같은 군복(UNI·GENU), 완장 색으로 구분 `band()` — 우리 파랑 #3d8bff / 적 주황 #ff8a2b.
- 음성(eleven_v4, flow OwaeCjYqhUBtTJUgd0nm, 역할별 1테이크): 내레이터 Liam · 우리 장군 Jerry B. · 적장 Adam · 병사 Lip · 적 병사 Nelson. 1장 선전포고 두 줄은 확성기 필터(MEGA). '…Convinced.'(cv)는 c1·c2 + 피치 변형 4겹.
- `split.py`: Scribe 단어 타임스탬프 사이 가장 조용한 지점에서 자름(`-ss`/`-t`는 `-i` 앞). 작게 말한 대사(x1)는 말소리가 있으면 음량을 올려 다시 저장.
- `build_audio.py`: 대사 1.1~1.12배, 활성 RMS -20dBFS. s5(원인 분석)와 n8은 쉼을 안 줄이고 단어 onset을 timing.json `offs`에 넣어 자막·카드가 단어에 맞게 뜸. BGM 없음, 효과음만.
- 커버: `thumb.py` → `cover_INTP_war_EN.jpg` (S[7], 팔짱 낀 병사들 + CHARGE!! / …not convinced.)
- 장면 점검에서 고친 것: 확성기가 화면 앞에 크게 걸림 → 주먹 들고 외치기로 / 넓은 컷이 길 따라 찍혀 양군이 화면 끝에만 → 대각선 부감 / 막사 D-29·D-15 카메라·달력 카드 위치 / 11 PM 기상 컷을 벌떡 앉아 손 드는 컷으로 / 돌격 명령 컷에서 앞 병사 헬멧이 장군을 가림 → 반대편 카메라 / 철조망 두 병사 투샷이 화면 밖 → 간격 좁힘 / 충돌 후 두 병사 얼굴을 카드가 가림 → 카드를 자막 아래로 / 집무실 카메라가 벽 뒤 → 안으로 / 긴 칩 문구 줄임
