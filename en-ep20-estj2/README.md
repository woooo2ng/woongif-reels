# [EN #45] What if everyone was ESTJ? (Part 2) (woong.if.en)
Korean `../ep20-estj2` code (Korean views 55,603, posted 2026-12-12), on-screen text/captions/voice in English. 54.5s, 7 scenes, no BGM (synth SFX only).
- Localization: 패키지 여행 가이드 31명 -> package tour, 31 guides; 조기축구 -> weekend soccer; 추석 -> Holiday; 중국집 -> Chinese restaurant (menu in English); 고백 제안서 -> Confession proposal (Presenter Daniel / Reviewer Grace); 이삿날 unchanged.
- Voice (eleven_v4, flow H9Qf2yPcpgKuiCG7fVUk, 1 take per role, generations_count 1, 256+15+22+27+22 = 342 credits): narrator Liam TX3LPaxmHKxFdv7VOQHJ · guide Lip DGqQmo441r9TwJq0migX · uncle Jerry B. TxWZERZ5Hc6h9dGxVmXa · nephew Brooks sUzXYdokj3o9QQ91yPRF · girl Sarah EXAVITQu4vr4xnSDxMaL.
- Order: put TTS mp3s in raw/{nar,kkc,kang,junho,jy}.mp3 -> `python3 split.py` (-ss/-t before -i) -> `python3 build_audio.py` -> `bash build.sh` -> `WK=0 python3 render.py 0,2,4` & `WK=1 python3 render.py 1,3,5,6` -> `python3 mix.py` -> `python3 check_audio.py woongif_ESTJ2_EN.mp4` -> `python3 cover.py`. `npm i` needed (three).
- `en.py`: one-shot KO->EN text patch (already applied). Font Inter.
- Audio check: dialogue windows -23..-12 dB, no two consecutive <= -27 dB, max -1.3 dB, mean -18.1 dB.
- Output: woongif_ESTJ2_EN.mp4, cover_ESTJ2_EN.jpg, contact_sheet.jpg (2s interval).
