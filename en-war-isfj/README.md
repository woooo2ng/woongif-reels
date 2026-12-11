# [EN] What if everyone was ISFJ… and a war broke out? (woong.if.en #31)

한국판 ISFJ 전쟁편(릴스 DfyI7ZaTyM8)은 저장소에 영상·코드가 없어서 프로젝트 대본(`대본/ISFJ 전쟁편.md`)만 보고 3D 장면을 새로 짠 영어판. 지웅 요청("외국 계정 느낌에 맞춰서")대로 영어권 정서로 현지화. 약 110초, 7장면. 전쟁편 공용 파일은 en-war-intj에서 복사.
- 음성(eleven_v4, flow MCPt2U5zcra0U9CLzmvA, 역할별 1테이크, 약 700크레딧): 내레이터 Liam · 장군 Jerry B. · 적장 Adam · 병사 Lip · 적 병사 Nelson. TTS 단어 시각 사이 가장 조용한 지점에서 자름(`split.py`).
- 현지화: 반찬통 → 캐서롤·타파웨어(라자냐·맥앤치즈·미트볼 ↔ 파이·그린빈·매시), '죄송해요' → "I'm so sorry!", '괜찮아요~' → "It's no trouble! / It's fine!", 김병장 → Sergeant Miller, 가스불 걱정 → "did I turn off the stove?", 군장 38kg → 85 lb, 일기·고맙다는 말 → "Today, again… nobody said thank you." / "I should have said thank you. …Probably."
- 새 연출: 세로 화면용 깊이(z) 배치, 군장 아이템 호 던지기·걸터앉아 지퍼 잠그기, 철조망 점프·넘어진 적 병사 응급처치 + 'So sorry!' 말풍선 반복, 365일 생일 달력 넘김·파티 모자, 슬로모션 반찬통 포격·뚜껑 뻥·적 병사 눈물 + 되받아치는 반찬통(카메라 쪽으로 날아옴), 야간 경계/벽 페인트 몽타주, 분할 화면 일기(서운함 87% / 못 한 고맙다 87개), 평화 회담 눈물 → 피크닉.
- 빌드: `npm i` → `split.py` → `build_audio.py` → `bash build.sh` → `render.py`(장면 번호들, WK=워커번호) → `mix.py` → `soundcheck.py` → `thumb.py`.
