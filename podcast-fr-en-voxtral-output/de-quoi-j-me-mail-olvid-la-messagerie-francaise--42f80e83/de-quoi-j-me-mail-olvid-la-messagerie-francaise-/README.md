# De Quoi J'me Mail — Olvid, la messagerie française qui défie WhatsApp — English Voxtral narration

- Episode page: https://www.bfmtv.com/economie/replay-emissions/de-quoi-j-me-mail/olvid-la-messagerie-francaise-qui-defie-whats-app_EN-202612040450.html
- Original audio: https://altice.simplecastaudio.com/fb6e3341-fcf2-486f-b94c-df76a6642ecd/episodes/7a33814e-2fb3-4ff0-b035-527e516c250f/audio/128/default.mp3?aid=rss_feed&awCollectionId=fb6e3341-fcf2-486f-b94c-df76a6642ecd&awEpisodeId=7a33814e-2fb3-4ff0-b035-527e516c250f&category=Technology&episode_published_at=2026-12-04T11%3A10%3A00&episode_title=Olvid%2C+la+messagerie+fran%C3%A7aise+qui+d%C3%A9fie+WhatsApp&feed=4kkgHkzy&network=291091218710&podcast_title=De+quoi+jme+mail
- Host voice: preset `voice_1787`-style input; guest voice likewise (two distinct voices).
- 3 MP3 part(s) staged as `.b64` under `.staging/de-quoi-j-me-mail-olvid-la-messagerie-francaise-/`; decode and concatenate in filename order:

```
for f in .staging/de-quoi-j-me-mail-olvid-la-messagerie-francaise-/*.b64; do base64 -d "$f"; done > de-quoi-j-me-mail-olvid-la-messagerie-francaise--en.mp3
```
