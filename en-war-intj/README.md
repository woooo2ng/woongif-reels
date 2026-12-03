# [EN] What if everyone was INTJ… and a war broke out? (woong.if.en #14)

한국판 INTJ 전쟁편은 저장소에 코드가 없어서(지웅이 완성 영상 woongif_INTJ_war.mp4만 줌) 영상을 장면별로 보고 3D 장면을 새로 짠 영어판. 전쟁편 공용 파일(head·common·base·scenes_base)은 en-war-intp에서 가져옴. 약 98초, 장면 5개.

- 음성(eleven_v4, ElevenLabs flow ffFTeDkEa1R6mE0HgPnd, 역할별 1테이크, 1,235크레딧): 내레이터 Liam · 장군 Jerry B. · 적장 Adam · 병사 Lip · 적 병사 Nelson. '…Halt.'·'…Amateurs.'는 장군+적장 두 목소리를 0.06초 차로 겹침(h1·h2). 무전 속삭임(e4·g9)은 밴드패스 필터.
- `split.py`: Scribe 단어 시각 사이 가장 조용한 지점에서 자름(`-ss`/`-t`는 `-i` 앞). 작게 말한 대사(g8·s1·f3)는 자동으로 음량 올림.
- `build_audio.py`: 대사별 활성 RMS -18dBFS. BGM 없음 — 돌격 북·포성·군화 소리는 '…Halt.'에서 뚝 끊김, 고양이 '야옹'은 numpy 합성(톱니 성대 + 움직이는 포먼트), 야옹 뒤로는 그르렁·새근새근만.
- 장면: ① 적 기지 철벽 정면(철조망 3겹·대전차 장애물·지뢰·포) 너머로 아군 돌격 → 적장 망원경 → 사거리 1m 밖 정지(CANNON RANGE 선) → 정면 돌파 0.3% → 위아래 분할 화면 '…Amateurs.' → 지도 핀(10분) ② 숲 다과회(찻잔 312개, 아군 몫 빈 의자, WELCOME 팻말) → 평가 D- → …? → 지도 찢기 ③ 작전 텐트 '이미 검토 후 폐기한 안 1→2→18→47' → 혼자 탱크 출격(양쪽) → 1인 텐트 ④ 밤 탱크 위 PLAN A~E 찢어 날림·식은땀 → 갈지자 질주 → 적 본부 PREDICTION #313… → 성벽 도착 ⑤ 발사 버튼 3cm→1cm → 야옹 → 포신 위 고양이 → 적 포구 안 새끼 고양이 셋 → 양국 병사 둘러앉음 → 적 병사 녹은 얼굴 'Rating: N/A (too cute)' → 엔딩 문구.
- 현지화: 허접하네 → "…Amateurs." / 예상했습니다. 앉으세요 → "Called it. Please, have a seat." / 계획이 읽히는 걸 가장 싫어했습니다 → "hated most… being predictable." / 남한테 맡기느니 → "Why delegate… when doing it yourself is faster?" / 누가 이렇게 생겼어 → "Who made you this cute?" / 고양이가 깰까 봐 끝난 전쟁 → "a war ended so a cat could sleep."
- 커버: `thumb.py` → `cover_INTJ_war_EN.jpg` (적 기지 너머 돌격하는 아군 + 타이틀 크게)
- 글꼴 Inter. `ss.sh`: 장면 프레임 찍어 타일로 보기.
