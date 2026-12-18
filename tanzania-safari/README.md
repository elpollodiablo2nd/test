# Tanzania Safari Atlas

En offline-først feltguide til dyrelivet i Tanzanias nationalparker, bygget som en
single-page web-app og paket ind som Android APK (se `../tanzania-safari-android/`).
Hele appen er på dansk.

## Funktioner

- **Udforsk (Safari-atlas)** — de seks store tanzanianske parker med størrelse, highlight
  og en guide til, hvad hver park er bedst til, plus lodges og camps.
- **Kort (Parkkort)** — lodges og camps pr. park med filtre (Alle / Favoritter /
  Lodges / Camps) og navigation med ét tryk (`geo:`-intent åbner Google Maps på enheden).
- **Dyreliv (Feltguide)** — 49 arter (pattedyr, fugle, krybdyr) med foto, latinsk navn,
  swahili-navn, bevaringsstatus og fakta i felten. Søgning (dansk, engelsk, latin og
  swahili) og kategorifiltre. Hver art lister de bedste parker at se den i; hver park
  lister sine bedste arter.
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
assets/img/     medfølgende billeder (committet, så appen er helt offline)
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

## Byg Android APK

Se `../tanzania-safari-android/README.md`.
