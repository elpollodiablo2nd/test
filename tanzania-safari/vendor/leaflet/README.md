# Vendored Leaflet 1.9.4

Source: https://unpkg.com/leaflet@1.9.4/dist/ (leaflet.js, leaflet.css, images/)
License: BSD-2-Clause — see `LICENSE` in this folder.
Upstream: https://leafletjs.com

Vendored so the app works without a CDN. Map tiles are NOT vendored here — they are
bundled separately in `../assets/tiles/` (see `../../tools/fetch-tiles.js`) and cached
at runtime in IndexedDB, so the map works offline in the bush.

Tile sources at runtime (Esri public REST endpoints, keyless, with attribution shown
on the map): Esri World_Imagery (satellite) and Esri World_Street_Map.
© Esri, Maxar, Earthstar Geographics / © Esri, HERE, Garmin, © OpenStreetMap contributors.
