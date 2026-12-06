# Rubbrband, recut for Reels

A concept page by Dhruv Paleja. Not Rubbrband's official site.

Six of Rubbrband's public portfolio films, cut into finished 9:16 Reels (1080×1920) with a type hook in frame one, word-by-word captions from the voiceover, a progress bar and an end card.

- `tools/tr.py` transcribes each film (faster-whisper, word timestamps).
- `tools/render.py` builds the ASS subtitle files and renders each Reel with ffmpeg.
- `src/` is the page (Vite, React, Tailwind 4, framer-motion, lenis).

Live: https://rubbrband-by-dhruv.chindhru.workers.dev
