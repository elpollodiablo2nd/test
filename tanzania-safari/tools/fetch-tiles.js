#!/usr/bin/env node
/* Downloads offline map tiles (Esri basemaps via public REST endpoints, with attribution)
 * into assets/tiles/{layer}/{z}/{x}/{y}.jpg plus assets/tiles/manifest.json, so the map
 * works in the bush without internet. The app also caches any tile viewed while online
 * (IndexedDB), so areas you have viewed online work offline later.
 *
 * Layers:
 *   sat — Esri World_Imagery (satellite; best for game drives: terrain, rivers, roads)
 *   map — Esri World_Street_Map (street map with place names)
 *
 * Coverage:
 *   sat: zoom 5-8 all of Tanzania; zoom 9-12 rings around each park centre
 *   map: zoom 5-7 all of Tanzania; zoom 8-9 rings around each park centre
 *
 * Usage:
 *   node tools/fetch-tiles.js --dry-run   # print tile counts only
 *   node tools/fetch-tiles.js             # download + write manifest
 *
 * Polite by design: sequential requests, small delay, descriptive User-Agent.
 * Attribution is shown in the app (required): Esri, Maxar, Earthstar Geographics /
 * Esri, HERE, Garmin, © OpenStreetMap contributors.
 * Note: these are Esri's public keyless REST endpoints — fine for a personal app with
 * attribution; for heavy or public production use, get an Esri developer key.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const D = require('../data.js');

const OUT_DIR = path.join(__dirname, '..', 'assets', 'tiles');
const UA = 'TanzaniaSafariAtlas/1.0 (offline map bundle for personal safari app)';
const DRY_RUN = process.argv.includes('--dry-run');

const TZ = { minLat: -11.8, maxLat: -0.4, minLng: 28.8, maxLng: 40.6 };

const LAYERS = {
  sat: { service: 'World_Imagery', ext: 'jpg' },
  map: { service: 'World_Street_Map', ext: 'jpg' }
};

// nationwide zooms + [zoom, radius in degrees around each park centre]
const COVERAGE = {
  sat: { nationwide: [5, 6, 7, 8], rings: [[9, 0.8], [10, 0.8], [11, 0.6], [12, 0.35]] },
  map: { nationwide: [5, 6, 7], rings: [[8, 0.8], [9, 0.8]] }
};

function lon2tile(lon, z) { return Math.floor((lon + 180) / 360 * Math.pow(2, z)); }
function lat2tile(lat, z) {
  const r = lat * Math.PI / 180;
  return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * Math.pow(2, z));
}

function addBbox(set, prefix, z, minLat, maxLat, minLng, maxLng) {
  const x0 = lon2tile(minLng, z), x1 = lon2tile(maxLng, z);
  const y0 = lat2tile(maxLat, z), y1 = lat2tile(minLat, z);
  for (let x = x0; x <= x1; x++) {
    for (let y = y0; y <= y1; y++) {
      set.add(prefix + '/' + z + '/' + x + '/' + y);
    }
  }
}

function collectTiles() {
  const set = new Set();
  for (const [layer, cfg] of Object.entries(COVERAGE)) {
    for (const z of cfg.nationwide) {
      addBbox(set, layer, z, TZ.minLat, TZ.maxLat, TZ.minLng, TZ.maxLng);
    }
    for (const [z, r] of cfg.rings) {
      for (const p of D.PARKS) {
        const latR = r;
        const lngR = r / Math.cos(p.lat * Math.PI / 180);
        addBbox(set, layer, z, p.lat - latR, p.lat + latR, p.lng - lngR, p.lng + lngR);
      }
    }
  }
  return set;
}

// Esri REST tile URL: note the {z}/{y}/{x} order
function tileUrl(fullKey) {
  const [layer, z, x, y] = fullKey.split('/');
  return 'https://server.arcgisonline.com/ArcGIS/rest/services/' +
    LAYERS[layer].service + '/MapServer/tile/' + z + '/' + y + '/' + x;
}

function destPath(fullKey) {
  const [layer, z, x, y] = fullKey.split('/');
  return path.join(OUT_DIR, layer, z, x, y + '.' + LAYERS[layer].ext);
}

function download(url, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const tmp = dest + '.part';
  try {
    const code = execFileSync('curl', ['-sL', '--max-time', '30', '--retry', '3', '--retry-delay', '2',
      '-A', UA, '-o', tmp, '-w', '%{http_code}', url], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    if (code !== '200') { try { fs.unlinkSync(tmp); } catch (e) {} return false; }
    fs.renameSync(tmp, dest);
    return true;
  } catch (e) {
    try { fs.unlinkSync(tmp); } catch (e2) {}
    return false;
  }
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
  const tiles = Array.from(collectTiles()).sort();
  const byLayerZoom = {};
  tiles.forEach(t => {
    const parts = t.split('/');
    const k = parts[0] + ' z' + parts[1];
    byLayerZoom[k] = (byLayerZoom[k] || 0) + 1;
  });
  console.log('Tiles per layer/zoom:', JSON.stringify(byLayerZoom, null, 1));
  console.log('Total:', tiles.length, '(est. size ~' + Math.round(tiles.length * 13 / 1024) + ' MB at ~13 KB/tile)');
  if (DRY_RUN) return;

  fs.mkdirSync(OUT_DIR, { recursive: true });
  let ok = 0, fail = 0, skipped = 0;
  const failed = [];
  for (const key of tiles) {
    const dest = destPath(key);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 200) { skipped++; continue; }
    const good = download(tileUrl(key), dest);
    if (good) ok++; else { fail++; failed.push(key); }
    if ((ok + fail) % 100 === 0) console.log('progress: ' + ok + ' ok, ' + fail + ' failed, ' + skipped + ' skipped');
    await sleep(140);
  }

  // Manifest of bundled tiles (the app checks this before trying the network)
  const bundled = tiles.filter(t => fs.existsSync(destPath(t)));
  const manifest = {
    generated: new Date().toISOString(),
    source: 'Esri World_Imagery / World_Street_Map (© Esri, Maxar, Earthstar Geographics; © Esri, HERE, Garmin, © OpenStreetMap contributors)',
    tiles: bundled
  };
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest));
  console.log('\nDone: ' + ok + ' downloaded, ' + skipped + ' skipped, ' + fail + ' failed, manifest: ' + bundled.length + ' tiles');
  if (failed.length) console.log('Failed: ' + failed.slice(0, 20).join(', '));
  process.exit(fail ? 1 : 0);
}

main();
