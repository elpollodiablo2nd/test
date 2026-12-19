# Tanzania Safari Atlas

En offline-først feltguide til dyrelivet i Tanzanias nationalparker, bygget som en
single-page web-app og paket ind som Android APK (se `../tanzania-safari-android/`).
Hele appen er på dansk.

## Funktioner

- **Udforsk (Safari-atlas)** — de seks store tanzanianske parker med størrelse, highlight
  og en guide til, hvad hver park er bedst til, plus lodges og camps.
- **Kort (Parkkort)** — rigtigt kort (Leaflet + Esri-fliser) med to baggrunde:
  **Satellit** (Esri World_Imagery — terræn, floder og veje, bedst på game drive) og
  **Kort** (Esri World_Street_Map med stednavne). Zoom med knib, dobbelttryk og +/- knapper,
  parkvælger der flyver til parken, lag-filter (Observationer / Lodges / Camps),
  "find min position" og markører for dine loggede observationer præcis hvor du så dem —
  tryk på en markør for foto, dato og link til observationen. En stiplet rute forbinder
  observationerne i kronologisk rækkefølge.
  **Offline i bushen:** fliser for hele Tanzania (satellit zoom 5-8, kort zoom 5-7) og
  detaljer omkring alle 6 parker (satellit zoom 9-12, kort zoom 8-9) er pakket ind i
  appen (`tools/fetch-tiles.js`), og alle fliser du ser, mens du har internet, caches i
  IndexedDB på enheden (maks 1500) — så kortet virker uden netværk for medfølgende og
  tidligere sete områder. Kilder: Esri public REST endpoints med attribution i appen
  (© Esri, Maxar, Earthstar Geographics / © Esri, HERE, Garmin, © OpenStreetMap-bidragydere).
- **Dyreliv (Feltguide)** — 49 arter (pattedyr, fugle, krybdyr) med foto, latinsk navn,
  swahili-navn, bevaringsstatus og fakta i felten. Søgning (dansk, engelsk, latin og
  swahili) og kategorifiltre. Hver art lister de bedste parker at se den i; hver park
  lister sine bedste arter.
- **Oplæsning (Voxtral TTS)** — alle fakta-bokse kan læses op: tryk på **Afspil**-knappen
  ved "Fakta i felten" på en art eller ved "Om" på en park. Lyden er genereret med
  Mistral Voxtral (`voxtral-mini-tts-3-0`) med en klonet dansk stemme og ligger som
  MP3-filer i `assets/audio/` — afspilning er helt offline. Kun fakta-teksten læses op,
  ikke navn/status. Små infobokse (navn, truet-status) har ingen lyd.
- **Dagbog (Dagbog)** — log observationer med foto (kamera eller galleri), GPS-position
  (auto-registreret via SafariGeo-pluginet, eller indtastet manuelt), park og noter.
  Arter krydses automatisk af; følg Arter set og Big Five x/5. Eksportér dagbogen som JSON.

Alle data og fotos gemmes **lokalt på enheden** (localStorage + IndexedDB).
Ingen konto, ingen netværk påkrævet efter installation. Medfølgende arts-/parkbilleder
hentes fra Wikipedia/Wikimedia Commons ved build-tid — se `CREDITS.md`.

## Struktur

```
index.html      app-skal (lang="da")
styles.css      mørkt safari-tema (matcher design-screenshots)
data.js         arts-/park-/lodge-data + rene hjælpefunktioner (UMD, testbar i Node)
app.js          UI-logik (visninger, lager, geolokation, fototagning)
test.js         Node unit-tests for den rene logik:  node test.js
tools/fetch-images.js   henter medfølgende billeder + skriver credits.json / CREDITS.md
tools/generate-audio.js genererer oplæsnings-MP3'er via Mistral Voxtral TTS-api'et
tools/tts-config.json   model/voice_id/response_format til lydgenerering (ingen hemmeligheder)
assets/img/     medfølgende billeder (committet, så appen er helt offline)
assets/audio/   medfølgende oplæsnings-MP3'er, én pr. art + én pr. park (committet)
```

## Udvikling

Åbn `index.html` i en browser, eller servér mappen statisk. Kør tests med:

```bash
node test.js
```

Opdatér medfølgende billeder (kræver netværk):

```bash
node tools/fetch-images.js
```

Generér oplæsningslyden igen (kræver netværk og `MISTRAL_API_KEY` i miljøet;
springer filer over, der allerede findes):

```bash
node tools/generate-audio.js
```

## Byg Android APK

Se `../tanzania-safari-android/README.md`.
