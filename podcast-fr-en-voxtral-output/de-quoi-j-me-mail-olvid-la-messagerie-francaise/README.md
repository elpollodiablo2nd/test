# De Quoi J'me Mail (BFM Business) — Olvid, la messagerie française qui défie WhatsApp — English Voxtral narration

Source episode page: https://www.bfmtv.com/economie/replay-emissions/de-quoi-j-me-mail/olvid-la-messagerie-francaise-qui-defie-whats-app_EN-202612040450.html (15:07 segment, 04/12/2026; media resolved via the show's public RSS feed on Simplecast, enclosure on altice.simplecastaudio.com — bfmtv.com blocks automated page access, so the workflow's new `audio_url` input was used)

- `de-quoi-j-me-mail-olvid-la-messagerie-francaise--en.mp3` — interview re-voiced in English by Voxtral TTS (`voxtral-mini-tts-3-0`), two voices: host Anthony Morel = `voice_1788` (David, UK male), guest Thomas Baignères = `voice_3150` (James, US male). ~6.9 MB, ~18 min, VBR MPEG2 mono 22.05 kHz with a proper Xing header.
- `sample-part-c01p01.mp3` — first ~5 min sample.
- `transcript-en.md` / `transcript-fr.md` — full EN/FR transcripts (223 segments, 39 turns, 0 dropped duplicates).

Pipeline: direct audio_url -> chunked Voxtral ASR (12-min chunks, 60 s overlap) -> FR->EN translation (mistral-large-latest) -> multi-voice TTS -> git. Workflow: `podcast-fr-en-voxtral` (PR #13).
