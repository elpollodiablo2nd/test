#!/usr/bin/env node
/* Fetches species and park images from Wikipedia/Wikimedia Commons (freely licensed)
 * into assets/img/ so the app is fully offline on device. Also maintains credits.json
 * and CREDITS.md.
 *
 * Uses curl (respects https_proxy env and system CA store) with retries and pacing.
 * Wikimedia now only serves standard thumbnail sizes; we try 500px first and fall
 * back to the size given by the summary API, then the original image.
 *
 * Usage: node tools/fetch-images.js
 * Existing images are kept; missing credits entries are rebuilt without re-downloading.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const D = require('../data.js');

const OUT_DIR = path.join(__dirname, '..', 'assets', 'img');
const CREDITS_JSON = path.join(OUT_DIR, 'credits.json');
const UA = 'TanzaniaSafariAtlas/1.0 (offline field-guide demo app)';

function curl(args, opts) {
  opts = opts || {};
  const full = ['-sL', '--max-time', '40', '--retry', '4', '--retry-delay', '3', '--retry-all-errors',
    '-A', UA].concat(args);
  try {
    return execFileSync('curl', full, { encoding: 'buffer', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 });
  } catch (e) {
    if (opts.allowFail) return null;
    throw new Error('curl failed: ' + (e.stderr ? e.stderr.toString().slice(0, 200) : e.message));
  }
}

function getJson(url) {
  const buf = curl([url]);
  return JSON.parse(buf.toString('utf8'));
}

function download(url, dest) {
  const tmp = dest + '.part';
  const buf = curl(['-o', tmp, '-w', '%{http_code}', url], { allowFail: true });
  if (!buf) { try { fs.unlinkSync(tmp); } catch (e) {} return false; }
  const code = buf.toString('utf8').trim();
  if (code !== '200') {
    try { fs.unlinkSync(tmp); } catch (e) {}
    return false;
  }
  fs.renameSync(tmp, dest);
  return true;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// Danish display name for credits (ids are stored in credits.json)
function displayName(id) {
  if (id.indexOf('park-') === 0) {
    const p = D.getPark(id.slice(5));
    return p ? p.name : id;
  }
  const s = D.getSpecies(id);
  return s ? s.name : id;
}

function sizedThumb(url, width) {
  return url.replace(/\/(\d+)px-/, '/' + width + 'px-');
}

async function fetchOne(id, wikiTitle, outName, creditsMap) {
  const dest = path.join(OUT_DIR, outName);
  const exists = fs.existsSync(dest) && fs.statSync(dest).size > 1000;
  if (exists && creditsMap.has(id)) {
    console.log('skip ' + outName + ' (exists)');
    return true;
  }
  try {
    const summary = getJson('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(wikiTitle));
    const thumb = summary.thumbnail && summary.thumbnail.source;
    const original = summary.originalimage && summary.originalimage.source;

    if (!exists) {
      if (!thumb && !original) {
        console.log('NO IMAGE for ' + id + ' (' + wikiTitle + ')');
        return false;
      }
      // Try a sharper standard size first, then the API-provided thumb, then the original.
      const candidates = [];
      if (thumb) candidates.push(sizedThumb(thumb, 500), thumb);
      if (original) candidates.push(original);
      let good = false;
      for (const url of candidates) {
        if (download(url, dest)) { good = true; break; }
      }
      if (!good) {
        console.log('DOWNLOAD FAILED for ' + id);
        return false;
      }
    }

    let license = null;
    const url = thumb || original || '';
    try {
      const m = url.match(/\/([^/]+)\/\d+px-[^/]+$/) || url.match(/\/([^/]+)$/);
      if (m) {
        const fileName = decodeURIComponent(m[1].split('?')[0]);
        const info = getJson('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata&titles=' +
          encodeURIComponent('File:' + fileName));
        const pages = info.query && info.query.pages;
        if (pages) {
          const page = pages[Object.keys(pages)[0]];
          const meta = page.imageinfo && page.imageinfo[0] && page.imageinfo[0].extmetadata;
          if (meta && meta.LicenseShortName) license = meta.LicenseShortName.value;
        }
      }
    } catch (e) { /* license lookup is best-effort */ }

    creditsMap.set(id, {
      name: id,
      source: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(wikiTitle.replace(/ /g, '_')),
      license: license || (creditsMap.get(id) || {}).license || 'see source page'
    });
    console.log((exists ? 'credit ' : 'ok ') + outName + (license ? ' [' + license + ']' : ''));
    return true;
  } catch (e) {
    console.log('FAIL ' + id + ': ' + e.message);
    return false;
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Merge with existing credits so partial runs don't wipe earlier entries.
  const creditsMap = new Map();
  try {
    JSON.parse(fs.readFileSync(CREDITS_JSON, 'utf8')).forEach(c => creditsMap.set(c.name, c));
  } catch (e) { /* no existing credits file */ }

  let ok = 0, fail = 0;
  const failed = [];
  const jobs = [];
  D.SPECIES.forEach(s => jobs.push([s.id, s.wiki, s.id + '.jpg']));
  D.PARKS.forEach(p => jobs.push(['park-' + p.id, p.wiki, 'park-' + p.id + '.jpg']));

  for (const [id, wiki, out] of jobs) {
    const good = await fetchOne(id, wiki, out, creditsMap);
    if (good) ok++; else { fail++; failed.push(id); }
    await sleep(350);
  }

  const credits = jobs.map(j => creditsMap.get(j[0])).filter(Boolean);
  fs.writeFileSync(CREDITS_JSON, JSON.stringify(credits, null, 2));

  let md = '# Billedkreditering\n\nAlle billeder stammer fra Wikipedia/Wikimedia Commons under frie licenser.\n';
  md += 'Hvert opslag linker til kildeartiklen; følg videre til filsiden for fuld licens- og ophavsmandsdetaljer.\n\n';
  credits.forEach(c => { md += '- **' + displayName(c.name) + '** — [' + (c.license || 'se kilde') + '](' + c.source + ')\n'; });
  fs.writeFileSync(path.join(__dirname, '..', 'CREDITS.md'), md);

  console.log('\nDone: ' + ok + ' ok, ' + fail + ' failed' + (failed.length ? ' (' + failed.join(', ') + ')' : ''));
  process.exit(fail ? 1 : 0);
}

main();
