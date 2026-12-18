#!/usr/bin/env node
/* Generates the Tanzania Safari launcher icon set into tools/launcher/:
 *  - ic_launcher_foreground.xml  (adaptive icon vector, orange paw)
 *  - mipmap-{density}/ic_launcher.png, ic_launcher_round.png, ic_launcher_foreground.png
 * No dependencies — minimal PNG encoder included. Run: node tools/make-icons.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT = path.join(__dirname, 'launcher');
const ORANGE = [0xE8, 0x96, 0x3C, 255];
const DARK = [0x0B, 0x0B, 0x0D, 255];

/* ---------- minimal PNG encoder (RGBA, 8-bit) ---------- */
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(width, height, rgba) {
  const sig = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 6;  // color type RGBA
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0; // filter: none
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

/* ---------- paw geometry (normalized 0..1 coords) ---------- */
// toes: [cx, cy, r]; pad: ellipse [cx, cy, rx, ry]
const TOES = [[0.315, 0.395, 0.072], [0.435, 0.305, 0.078], [0.565, 0.305, 0.078], [0.685, 0.395, 0.072]];
const PAD = [0.5, 0.635, 0.185, 0.145];

function pawCoverage(x, y) {
  let cov = 0;
  const aa = 0.012;
  for (const [cx, cy, r] of TOES) {
    const d = Math.hypot(x - cx, y - cy);
    cov = Math.max(cov, Math.min(1, Math.max(0, (r - d) / aa + 0.5)));
  }
  const [cx, cy, rx, ry] = PAD;
  const dx = (x - cx) / rx, dy = (y - cy) / ry;
  const d = Math.hypot(dx, dy);
  cov = Math.max(cov, Math.min(1, Math.max(0, (1 - d) * Math.min(rx, ry) / aa + 0.5)));
  return cov;
}

function renderIcon(size, opts) {
  const buf = Buffer.alloc(size * size * 4);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const x = (px + 0.5) / size, y = (py + 0.5) / size;
      let r = 0, g = 0, b = 0, a = 0;
      if (opts.background) {
        // full-bleed dark background (optionally round-masked)
        let bgA = 1;
        if (opts.round) {
          const d = Math.hypot(x - 0.5, y - 0.5);
          bgA = Math.min(1, Math.max(0, (0.5 - d) * size + 0.5));
        }
        r = DARK[0]; g = DARK[1]; b = DARK[2]; a = bgA * 255;
      }
      // paw, scaled into the target region
      const s = opts.pawScale || 1;
      const px2 = (x - 0.5) / s + 0.5, py2 = (y - 0.5) / s + 0.5;
      const cov = pawCoverage(px2, py2) * (opts.pawAlpha || 1);
      if (cov > 0) {
        r = ORANGE[0]; g = ORANGE[1]; b = ORANGE[2];
        a = Math.max(a, cov * 255);
      }
      const i = (py * size + px) * 4;
      buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = Math.round(a);
    }
  }
  return encodePng(size, size, buf);
}

/* ---------- adaptive icon foreground vector ---------- */
function circlePath(cx, cy, r) {
  return 'M' + (cx - r) + ',' + cy + 'a' + r + ',' + r + ' 0 1,0 ' + (2 * r) + ',0a' + r + ',' + r + ' 0 1,0 ' + (-2 * r) + ',0Z';
}
function ellipsePath(cx, cy, rx, ry) {
  return 'M' + (cx - rx) + ',' + cy + 'a' + rx + ',' + ry + ' 0 1,0 ' + (2 * rx) + ',0a' + rx + ',' + ry + ' 0 1,0 ' + (-2 * rx) + ',0Z';
}
function foregroundXml() {
  // 108x108dp viewport; keep the paw inside the central ~66dp safe zone.
  // Map normalized paw coords (0..1) into 108 space with scale 0.62 centered.
  const S = 66, C = 54;
  const map = (v) => (C + (v - 0.5) * S).toFixed(2);
  const paths = TOES.map(([x, y, r]) =>
    '      <path android:fillColor="#E8963C" android:pathData="' + circlePath(+map(x), +map(y), +(r * S).toFixed(2)) + '"/>')
    .join('\n');
  const pad = '      <path android:fillColor="#E8963C" android:pathData="' +
    ellipsePath(+map(PAD[0]), +map(PAD[1]), +(PAD[2] * S).toFixed(2), +(PAD[3] * S).toFixed(2)) + '"/>';
  return '<?xml version="1.0" encoding="utf-8"?>\n' +
    '<vector xmlns:android="http://schemas.android.com/apk/res/android"\n' +
    '    android:width="108dp"\n    android:height="108dp"\n' +
    '    android:viewportWidth="108"\n    android:viewportHeight="108">\n' +
    paths + '\n' + pad + '\n</vector>\n';
}

/* ---------- main ---------- */
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'ic_launcher_foreground.xml'), foregroundXml());

const densities = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
for (const [d, size] of Object.entries(densities)) {
  const dir = path.join(OUT, 'mipmap-' + d);
  fs.mkdirSync(dir, { recursive: true });
  // legacy full icon (paw fills ~62% of the tile)
  fs.writeFileSync(path.join(dir, 'ic_launcher.png'), renderIcon(size, { background: true, pawScale: 0.62 }));
  fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), renderIcon(size, { background: true, round: true, pawScale: 0.62 }));
  // adaptive foreground: 108dp raster, transparent, paw inside safe zone
  const fgSize = Math.round(size * 108 / 48);
  fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), renderIcon(fgSize, { pawScale: 66 / 108 }));
  console.log('mipmap-' + d + ': ' + size + 'px icons + ' + fgSize + 'px foreground');
}
console.log('launcher icon sources written to ' + OUT);
