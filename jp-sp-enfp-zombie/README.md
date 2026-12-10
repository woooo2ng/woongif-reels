# jp-sp-enfp-zombie — woong_if #26 もし世界中がENFPで、ゾンビが襲ってきたら？

韓国語原作 `sp-enfp-zombie` v3 を日本語で作り直した版。
- 台本: script_ja.md（韓国語逆訳つき）
- 音声: ElevenLabs eleven_v4, 役ごと1テイク（flow f5AuA5HWxEnZHRLInx4E, 約489クレジット）。ナレーター Sun-taro / アンカー Tetsu / ENFP女 Nao / ENFP男 Sato / ゾンビ声は韓国語版クリップ再利用。Scribe 転写で台本と一致を確認。
- 工程: split.py（silencedetect で切り出し、-ss/-t は -i の前）→ build_audio.py → ja.py（画面文字の日本語化）→ build.sh → render.py → mix.py → soundcheck.py → thumb.py
- 検査: 音声窓 -13〜-25dB（SOUND PASS）、max -1.4dB、contact_sheet.jpg 目視OK。
- 出力: woongif_JP_026_ENFP_zombie.mp4 / thumb_ENFP_zombie_JP.jpg（カバー）
- 注意: node_modules は `npm install` で復元。
