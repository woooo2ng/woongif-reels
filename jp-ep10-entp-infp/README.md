# #010 궁합편 ENTP♂×INFP♀ — 日本語版 (woong_if #9 예정) 「ENTP彼氏×INFP彼女のカップルなら？」

한국판 `../ep10-entp-infp` 코드를 복사해 자막·화면 글씨·내레이션을 일본어로 바꾼 판(101.8초, 장면 8개, BGM 없음). 대본·역번역·현지화 메모·캡션은 `script_ja.md`.

- 지웅 요청(2026-12-02): ① 캐릭터를 웅이프 궁합편 표준 디자인으로(`vote-page/public/char3d.js`와 같은 bigEyes·hairINFP — 여자 몸 0.8배·머리 1.4배, 남자 큰 눈+눈썹·ENTP 삐죽머리) ② 장소 퀄리티 업(`deco.js`: 나무 바닥·벽지·걸레받이·펜던트 조명·화분·액자·러그·커튼·전구줄·플로어 램프·책장, 거리에 인도 타일·일본어 간판·자판기·가로등, 이자카야 초롱 生·酒, 발밑 그림자) ③ 올리기 전에 보여 주기
- 현지화: 바퀴벌레 → 「もし私が虫になったら？」(일본 커플 질문 유행), 카톡 프사 → LINE アイコン, 마침표 → 「わかった。」(マルハラ), 술자리 → 飲み会·이자카야
- 음성: 내레이터 Sun-taro 1테이크(문장마다 문단) → `build_voice.py`(Scribe 문장 경계 + 소리 구간으로 자르고 -ss/-t는 -i 앞, 문장 음량 -20dB, 쉼 0.2초, 1.2배속) → audio/v*.mp3·voice.json·capt.json(자막 시작 시각) → `ja.py`
- 장면 점검에서 고친 것: 클로즈업 말풍선 잘림(벌레 질문·역질문·「全部同じじゃん？」·「拗ねてる？」·「音声入力」·「…俺のせい？」·약속 태그), 역질문 말풍선끼리 겹침(간격 넓힘), 타이틀이 벌레 질문 말풍선과 겹침(타이틀을 일찍 페이드), 벌레 질문과 첫 역질문 겹침
- 순서: `python3 build_voice.py` → `python3 ja.py`(한 번, 적용됨) → `bash build.sh` → `python3 shot.py 0:3.0,...` → `python3 render.py 1,3,5,7` & `PORT=8148 python3 render.py 0,2,4,6` → `python3 mix.py` → `woongif_JP_009_ENTPxINFP.mp4` · 검사 `python3 check_audio.py woongif_JP_009_ENTPxINFP.mp4` · 커버 `python3 thumb.py` → `thumb_ENTPxINFP_JP.jpg`
