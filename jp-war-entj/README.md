# ENTJ 전쟁편 — 日本語版 (woong_if #11) 「もし世界中がENTJで、戦争が起きたら？」

영어판 `../en-war-entj`(한국판 `../war-entj` 코드 그대로 + 영어 글씨) 코드를 복사해 화면 글씨·자막·음성을 일본어로 바꾼 판(약 98초, 장면 8개). 한국판 최신본 확인: `war-entj`는 2026-11-30 이후 바뀐 것 없음, 별도 브랜치 없음. 대본·역번역·현지화 메모는 claude.ai 프로젝트 `대본/[일본 계정 #11] もし世界中がENTJで、戦争が起きたら？ (日本語).md`.

- **BGM 없음**: 마지막 장면 나팔(fanfare) 호출 제거. 효과음(바람·쿵·북·클릭·펜·반짝·뽁)만 build_audio.py에서 합성
- 현지화: 'Page 17. Where's your data?' → 「17ページ。…それって、あなたの感想ですよね？」(ひろゆき 밈) → 「データなら付録にあります。」, 'I'm a four-star too' → 「自分も星4つですが。」(리뷰 별점 느낌), 'Everyone knew how to give orders…' → 「命令するのは全員得意。命令されるのは全員ムリ。」, PPT → パワポ, 투표용지는 일본식 자서식(候補者名 손글씨, 佐藤·鈴木·高橋·田中·伊藤·渡辺), 나라 카운터 「か国」, 시각은 24시간 표기(翌朝 9:00 · 23:00 …), 'NATION OF ME' → 「わたしの国」, 엔딩 「フォローしてね！ / 次に戦争するのはどのタイプ？」
- 일본어 정밀 검토(별도 에이전트) 반영: 戦争は本気だった→全員、本気だった / 作戦3,000個→3,000通り(칩 作戦案 3,000件) / 私の下→私の指揮下 / では明日の朝→なら、明朝 / こっちのほうが→そっちのほうが(편성표를 들고 상대에게) / 国が6,000個→6,000か国に増えた / 슬라이드 ルート短縮+200%→輸送効率+200%, 付録1/48→付録A 1/48 / 투표용지 동그라미→이름 손글씨. 대사가 바뀐 5줄은 다시 녹음(raw/nar2·ej2·gen2.mp3)
- 장면 점검에서 고친 것: 타이틀 3줄 겹침(위로 모음), 화이트보드 제목이 화살표에 가려짐(제목을 화살표 위에 흰 박스로 다시 그림, 가운데 정렬), 적진 화이트보드가 화면 오른쪽 끝에서 잘리고 'ENE…' 영어가 보임(제목 교체 + 화면 밖으로), 이등병 발견 컷에서 장군 뒤통수가 화면을 막음(옆에서 둘 다 보이게, fov 66), PPT 클로즈업 카메라가 청중 머리 속에 있었고 말풍선이 화면 끝에서 잘림(청중 앞으로·정면), 클로즈업 동안 슬라이드 칩 숨김, 「感想ですよね？」 말풍선을 펀치라인 시점에, 재투표 말풍선 화면 안으로, 통계 카드 「犠牲者」 세로 줄바꿈(nowrap), 'Everyone, fall in!' 말풍선 누락 → 「総員、集合！」
- 자막 버그 수정(jp-war-istp와 같음): `nx[0]-L[idx][0]<0.6`
- 목소리(eleven_v4, 역할별 1테이크, ElevenLabs flow v97VtFpj48HM19canSOB): 내레이터 Sun-taro · 장군 Akio shima · 적장 ryo kazuma · 아군 병사(이등병·군중) Sato · 적 병사(군중) Takeru. 군중 「私が指揮を執ります」는 4목소리×5피치(make_mix_lines.py)
- 순서: `python3 seg.py nar gen ej sol foe` → `python3 split.py`(-ss/-t를 -i 앞에, 대사 평균 -20dB) → `python3 make_mix_lines.py` → `python3 ja.py`(한 번, 적용됨) → `python3 build_audio.py`(1.1배속) → `bash build.sh` → `python3 shot.py 0:1.5,...` + `python3 tile.py out.jpg shots/*.png` → `python3 render.py 7,3,1,2` & `PORT=8148 python3 render.py 6,5,4,0` → `python3 mix.py` → `woongif_JP_011_ENTJ_war.mp4`
- 검사: `python3 check_audio.py woongif_JP_011_ENTJ_war.mp4` · 커버: `python3 thumb.py` → `thumb_ENTJ_war_JP.jpg`(window.thumbMode로 단상 장군·말풍선·칩 숨김, 손 든 장군들 정면)
