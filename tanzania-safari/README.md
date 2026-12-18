# Tanzania Safari Atlas

An offline-first field guide to the wildlife of Tanzania's national parks, built as a
single-page web app and wrapped as an Android APK (see `../tanzania-safari-android/`).

## Features

- **Explore (Safari Atlas)** — the six major Tanzanian parks with size, highlight and a
  guide to what each park is best for, plus lodges and camps.
- **Map (Park Maps)** — lodges and camps per park with filters (All / Favourites /
  Lodges / Camps) and one-tap navigation (`geo:` intent opens Google Maps on device).
- **Wildlife (Field Guide)** — 40 species (mammals, birds, reptiles) with photo, Latin
  name, Swahili name, conservation status and field facts. Search and category filters.
  Each species lists the best parks to see it; each park lists its best species.
- **Journal (Daily Log)** — log sightings with photo (camera or gallery), GPS location
  (auto-detected via the in-project SafariGeo Capacitor plugin on Android, or entered
  manually), park and notes. Species are checked off automatically; track Species Seen
  and Big Five x/5. Export the journal as JSON.

All data and photos are stored **locally on the device** (localStorage + IndexedDB).
No account, no network required after install. Bundled species/park images are fetched
from Wikipedia/Wikimedia Commons at build time — see `CREDITS.md`.

## Layout

```
index.html      app shell
styles.css      dark safari theme (matches the design screenshots)
data.js         species / parks / lodgings data + pure helpers (UMD, testable in Node)
app.js          UI logic (views, storage, geolocation, photo capture)
test.js         Node unit tests for the pure logic:  node test.js
tools/fetch-images.js   downloads bundled images + writes credits.json / CREDITS.md
assets/img/     bundled images (committed, so the app is fully offline)
```

## Develop

Open `index.html` in a browser, or serve the folder statically. Run tests with:

```bash
node test.js
```

Refresh bundled images (requires network):

```bash
node tools/fetch-images.js
```

## Build the Android APK

See `../tanzania-safari-android/README.md`.
