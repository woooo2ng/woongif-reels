# [EN] ENFP war part 2 (woong.if.en #43) — "What if everyone was ENFP… and war broke out again?"

Korean `../war-enfp-2` code (ㅋ x1 -> hurt feelings -> treaty), on-screen text/captions/voice in English. 103.4s, 5 scenes, no BGM (synth SFX only).

- Localization: ㅋ -> a single "K" / "k." reply; 읽씹 -> LEFT ON READ; 카톡 -> text chat; 친한 친구 -> Close Friends (green circle); treaty Article 1 = 3+ exclamation marks.
- Voice (eleven_v4, flow 8rilzehQpKnj7lWeI2EW, 1 take per role, generations_count 1, 232+205+52 = ~489 credits): narrator Liam TX3LPaxmHKxFdv7VOQHJ · general Jerry B. TxWZERZ5Hc6h9dGxVmXa · enemy general Adam IRHApOXLvnW57QJPQH2P.
- Order: `python3 split.py` (cut at quietest point in TTS word-time gaps, -ss/-t before -i, normalize) -> `python3 build_audio.py` -> `bash build.sh` -> `python3 shot.py ...` -> `WK=0 python3 render.py 0,2,4` & `WK=1 python3 render.py 1,3` -> `python3 mix.py` -> `python3 check_audio.py <mp4>` -> `python3 thumb.py 1.2`
- `en.py`: one-shot KO->EN text patch (already applied). Font Inter.
- Audio check: dialogue windows -13..-24 dB, no two consecutive <= -27 dB, max -1.3 dB.
- Cover: cover_ENFP_WAR2_EN.jpg
