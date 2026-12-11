# jp-sp-istp-zombie — woong_if #29 もし世界中がISTPで、ゾンビが襲ってきたら？

한국판 `sp-istp-zombie`(지하철·무음 엄마 전화·화상회의·헬기 수색) 코드를 일본어로 새로 쓴 판. 장면 5개, BGM 없음(효과음만).
- 화면 글씨: ja.py(1차) + ja2.py(일본어 검토 반영). 일본 소품(자판기·전봇대+전선·가게 간판)은 jp.js, 길 장면에 추가.
- 음성: ElevenLabs eleven_v4, 역할별 1테이크(flow IQBXQMLSqAnFxA7X1zZq, 약 197크레딧, 재생성 없음): 내레이터 Sun-taro(1.12배속) / ISTP Sato / 확성기·무전 Tetsu(megaphone·radio 필터) / 엄마 Emiko(rsZCadinsYbG8kk3giyJ) / 부장 Akio shima / 좀비 신음 한국판 클립(raw_ko/zom.mp3).
- 공정: split.py(silencedetect 중간점, -ss/-t는 -i 앞) → build_audio.py → build.sh → render.py(PORT로 2워커) → mix.py → soundcheck.py → thumb.py
- node_modules는 `npm install`, lines/는 split.py로 재생성.
