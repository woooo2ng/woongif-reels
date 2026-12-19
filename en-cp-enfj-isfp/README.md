# [EN] What if an ENFJ and an ISFP were a couple? (woong.if.en #39)

Korean original: couple ENFJ♂×ISFP♀ (`../cp-enfj-isfp`, Korean views ~87k, rank 33). Code copied; on-screen text translated by `en.py`, Inter font. ~74.4 s, 6 scenes, no BGM (sfx only).
- Voice: eleven_v4 Liam (TX3LPaxmHKxFdv7VOQHJ), one take (flow zoXxPtTvx8ekAsbMkrjc, 524 credits, generations_count 1). No word timestamps from TTS, so `build_voice.py` cuts at silencedetect gaps (INTERNAL gaps inside a paragraph skipped; paragraph speed 13-17 chars/s sanity-checked). `-ss/-t` before `-i`, no speed-up.
- Order: `python3 build_voice.py` -> update CAPS/CAPT in top.js -> `sh build.sh` -> `python3 shot.py ...` -> `PORT=8170 python3 render.py 0,2,4` & `PORT=8171 python3 render.py 1,3,5` -> `python3 sfx.py` (sfx+voice -> voice.m4a) -> `python3 mix.py` -> `python3 check_audio.py <mp4>` -> `python3 thumb.py` (cover). `npm i` needed (three).
