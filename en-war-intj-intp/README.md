# [EN] What if INTJ Nation & INTP Nation went to war? (woong.if.en #15)

영어 계정 오리지널(한국판 없음). 댓글 대결 요청 "INTP VS INTJ" + 계정 흥행 유형 두 개(INTP 74k·INTJ)를 붙인 나라 대결 전쟁편. 약 90초, 장면 5개.
코드 기반: `en-war-intj`의 공용 파일(head·common·base·scenes_base·audiolib·render·shot·split·soundcheck·capcheck) + 새 `scenes_main.js`.
INTJ 나라 = 초록 군복(ALLY·GEN), INTP 나라 = 보라 군복(FOE·ENEMYG). 땅에 'INTJ NATION / INTP NATION' 글씨 + 흰 국경선.

- 음성(eleven_v4, ElevenLabs flow n6NC6QLoB5TVixqJVB2H, 역할별 1테이크, 1,024크레딧): 내레이터 Liam · INTJ 장군 Jerry B. · INTP 장군 Adam · INTJ 병사(정찰) Lip · INTP 병사 Nelson. g1은 확성기 필터, s1·s2는 무전 필터. s3·f2는 [whispering] 태그 → split.py가 음량 자동 보정.
- 장면: ① 부감 타이틀(격자 INTJ 대군 vs 눕고·앉고·책 읽는 INTP) → 확성기 "Surrender by 6 A.M." → INTP 장군 손 들고 "Define 'surrender.'… philosophically." → INTJ 병사들 머리 위 '?' → 국경선에서 두 장군 토론, 'Shots fired: 0' + 타이머 00:40:00 ② INTJ 작전 텐트 화이트보드 'ENEMY MOVES: 312' → 정찰병 무전 → 분해된 탱크 옆 기어 든 INTP("To see how it works.", 'Purpose: curiosity') → 구름 보기·문어 책·카드탑 → 'Predicted: 312 · Correct: 0' ③ FINAL ULTIMATUM 편지 → 해먹 "Yeah… I'll get to it." → 타이머 빨리 감기(낮→밤, zzz) → 밤 책상 미친 듯이 쓰기 → 00:00:03 제출 → 40쪽 더미 → page 3 'Flaw: Step 31 assumes we show up on time.' → "…He's right." → 'INTJ annoyance: 100%' ④ 밤 모닥불, 화이트보드 'WHY THIS WAR IS ILLOGICAL', Debate: hour 7, 잠든 양국 병사 → 누운 두 병사 "Are they… friends now?" / "Shh. Don't make it weird." ⑤ 'Year 3 of the war', PEACE TREATY 탁자, INTJ 쪽 DRAFT 47 더미 vs INTP 빈 종이('INTP: 0 pages') "Almost done." → 엔딩 문구 + "INTJ or INTP: who wins?"
- 커버: `thumb.py 2.0` → `cover_INTJ_INTP_war_EN.jpg` (1장면 부감 + 타이틀 크게)
- 검사: `soundcheck.py`(대사 1초 창 -27dB 2연속 없음), `capcheck.py`(자막 줄바꿈), `ss.sh`(장면 프레임 타일).
