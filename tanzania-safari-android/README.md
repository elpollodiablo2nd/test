# Tanzania Safari — Android (Capacitor)

Android-wrapper til web-appen i `../tanzania-safari/`. Producerer en debug-signeret APK
med alle artsdata, billeder og dagbogslager på enheden (localStorage + IndexedDB).
Appen er på dansk.

## Struktur

```
capacitor.config.json     app-id com.safariatlas.tanzania, webDir www
tools/sync-www.sh         kopierer web-appen + medfølgende billeder ind i www/
tools/make-icons.js       genererer launcher-ikonsættet (orange pote, ingen afhængigheder)
tools/apply-launcher.sh   anvender ikoner + app-navn i android/ (kør efter hvert cap sync)
tools/launcher/           genererede icon-kilder (committet)
www/                      synket kopi af web-appen (genereret af sync-www.sh, gitignored)
android/                  Capacitor Android-projekt (committet)
app-debug.apk             den byggede debug APK (committet til direkte download)
```

## Build (Linux, JDK 21 + Android SDK 36)

```bash
npm install
bash tools/sync-www.sh
CI=true npx cap sync android
bash tools/apply-launcher.sh

echo "sdk.dir=$ANDROID_HOME" > android/local.properties
cd android
JAVA_HOME=/path/to/jdk21 ANDROID_HOME=/path/to/sdk ./gradlew assembleDebug
cp app/build/outputs/apk/debug/app-debug.apk ../app-debug.apk
```

Noter:

- **GPS** bruger en lille indbygget Capacitor-plugin,
  `android/app/src/main/java/com/safariatlas/tanzania/SafariGeoPlugin.java`
  (registreret i `MainActivity`, JS: `Capacitor.Plugins.SafariGeo.getCurrentPosition()`).
  Den bruger kun de stabile `android.location`-API'er og beder selv om
  lokationstilladelse. Den er skrevet i projektet, fordi
  `@capacitor/geolocation@9.0.1`s afhængighedskæde
  (`io.ionic.libs:iongeolocation-android` m.fl.) deklarerer `minCompileSdk=37`,
  mens ingen android-37-platform findes, og projektet bygger med AGP 8.13 (maks 36).
  I web-buildet falder appen tilbage på `navigator.geolocation`.
- `ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION` er deklareret i
  `android/app/src/main/AndroidManifest.xml`.
- Fotos tages med `<input type="file" accept="image/*" capture="environment">`
  (delegerer til kamera-appen — ingen CAMERA-tilladelse nødvendig), komprimeres til
  maks 1280px JPEG i et canvas og gemmes i IndexedDB.
- Hvis sandbox/CI sidder bag en authenticerende HTTPS-proxy, kør Gradle og
  sdkmanager med proxy-env-vars **fjernet** (`env -u https_proxy -u http_proxy ...`)
  — direkte egress virker, og Java-værktøjerne håndterer proxy-godkendelse forkert.
- Debug-signeret APK: fin til sideloading/test, ikke til Play Store-udgivelse.
