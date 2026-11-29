# INFP 전쟁편 — 日本語版 (woong_if #3) 「もし世界中がINFPで、戦争が起きたら？」

한국판 원본·코드가 없어서 **영어판 최종 mp4(`../en-war-infp/woongif_INFP_war_EN.mp4`) 위의 영어 글씨를 지우고 일본어로 다시 그린** 판.

- `render_jp.py` — 타이틀(첫 프레임 클린 플레이트를 ECC로 맞춰 덮음)·칩·화자 알약·말풍선·편지 카드·자막을 일본어로 교체. 영어판이 대사 창 앞뒤 0.6초까지 자막을 그렸으므로 영어 자막이 보이면 가장 가까운 창의 일본어 자막을 씀. → `video_jp.mp4`
- `fix_xfade.py` — 영어판의 전환 크로스페이드 프레임(735→740, 806→813, 998→1003)을 일본어 앞뒤 프레임으로 다시 크로스페이드 (안 하면 영어 편지가 비침)
- `split.py` — 역할별 1테이크 음성(audio/*.mp3)을 대사별로 자름(`-ss`/`-t`를 `-i` 앞에), 창보다 길면 최대 1.25배속, 대사별 음량 -20dB(속마음 -23dB)로 맞춤 → `voice.json`
- `mix.py` — 패드 BGM + 효과음(북·팝·종이·종소리) + 대사 → `woongif_JP_003_INFP_war.mp4`
- `cover.py frame0.png thumb_INFP_war_JP.jpg` — 커버(자막 줄 아래를 잘라 낸 첫 프레임 + 큰 타이틀)
- 목소리(eleven_v4): 내레이터 Sun-taro(ujUcDW4TqX87xpsTzJZd) · 兵士 Sato(kzpmPsjen3reh7rf4N6r) · 隊長 Akio shima(BSPow8LcoXJ0UVg1ws3x) · 敵の兵士 Takeru(mWOVfPBSOPWsUxKpIoEg) · 敵の隊長 ryo kazuma(jyogAI7BN5DyoykAgSk6)
- 글꼴: Noto Sans CJK JP Black/Bold (ttc index 0)

순서: `python3 split.py` → `python3 render_jp.py` → `python3 fix_xfade.py video_jp.mp4 v2.mp4 && mv v2.mp4 video_jp.mp4` → `python3 mix.py`
