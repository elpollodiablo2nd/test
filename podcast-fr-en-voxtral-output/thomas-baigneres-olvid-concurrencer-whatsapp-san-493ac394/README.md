# Thomas Baignères (Olvid) — In Security We Trust — English Voxtral narration

Source episode: https://podcast.ausha.co/in-security-we-trust/olvid-thomas-baigneres (78 min, French)

- `thomas-baigneres-olvid-concurrencer-whatsapp-san-en.mp3` — full interview re-voiced in English by Voxtral TTS (`voxtral-mini-tts-3-0`), two voices: host Léna Jakubowicz = `voice_1787`, guest Thomas Baignères = `voice_485`. ~33 MB, ~1h19, no repeated passages (v2: chunked transcription, ASR loops removed; VBR MPEG2 mono 22.05 kHz with a proper Xing header so players show the full duration).
- `sample-part-c01p01.mp3` — first ~3.5 min sample for quick playback.
- `.staging/` — base64 source parts the workflow pushed (superseded by the full MP3; kept for provenance).
- `transcript-en.md` / `transcript-fr.md` — full EN/FR transcripts (added by the transcript-only run).

Pipeline: Ausha RSS -> Voxtral ASR `voxtral-small-transcribe-3` (fr, diarize, frame-aligned 12-min chunks with 60 s overlap to avoid long-audio looping) -> FR->EN translation (mistral-large-latest) -> multi-voice TTS -> git. Workflow: `podcast-fr-en-voxtral` (PR #13). v2 artifacts (run `491837ed`) replaced the v1 looped output.
