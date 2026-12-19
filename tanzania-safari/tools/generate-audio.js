#!/usr/bin/env node
/* Generates Danish MP3 narration for every info box using Voxtral TTS 3
 * (Mistral API, POST /v1/audio/speech) with the cloned "Dansk Safari" voice
 * (see tts-config.json). Only the facts text is narrated — not name/status.
 *
 *   species -> assets/audio/{id}.mp3      (text: facts only)
 *   parks   -> assets/audio/park-{id}.mp3 (text: "Om" description only)
 *
 * Usage: node tools/generate-audio.js [--force]
 * Requires MISTRAL_API_KEY in env. Skips existing files unless --force.
 * Cost: ~$13/1M characters (total ~12k chars ≈ $0.16).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const D = require('../data.js');

const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, 'tts-config.json'), 'utf8'));
const OUT_DIR = path.join(__dirname, '..', 'assets', 'audio');
const FORCE = process.argv.includes('--force');
const API_KEY = process.env.MISTRAL_API_KEY;

if (!API_KEY) {
  console.error('MISTRAL_API_KEY mangler i env');
  process.exit(1);
}

function normalize(t) {
  return t
    .replace(/—/g, ', ')
    .replace(/–/g, ', ')
    .replace(/\bkm\b/g, 'kilometer')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildJobs() {
  const jobs = [];
  D.SPECIES.forEach(s => {
    jobs.push({ file: s.id + '.mp3', text: normalize(s.facts.join(' ')), label: s.name });
  });
  D.PARKS.forEach(p => {
    jobs.push({ file: 'park-' + p.id + '.mp3', text: normalize(p.desc), label: p.name });
  });
  return jobs;
}

function generate(job) {
  const payload = {
    model: CONFIG.model,
    input: job.text,
    voice_id: CONFIG.voice_id,
    response_format: CONFIG.response_format || 'mp3'
  };
  const payloadFile = '/tmp/tts-payload.json';
  const respFile = '/tmp/tts-response.json';
  fs.writeFileSync(payloadFile, JSON.stringify(payload, null, 0));
  let code;
  try {
    code = execFileSync('curl', [
      '-s', '--max-time', '300', '--retry', '2', '--retry-delay', '3',
      '-X', 'POST', 'https://api.mistral.ai/v1/audio/speech',
      '-H', 'Authorization: Bearer ' + API_KEY,
      '-H', 'Content-Type: application/json',
      '--data-binary', '@' + payloadFile,
      '-o', respFile, '-w', '%{http_code}'
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 8 * 1024 * 1024 }).trim();
  } catch (e) {
    return { ok: false, error: 'curl: ' + e.message };
  }
  if (code !== '200') {
    let detail = '';
    try { detail = fs.readFileSync(respFile, 'utf8').slice(0, 200); } catch (e) {}
    return { ok: false, error: 'HTTP ' + code + ' ' + detail };
  }
  const resp = JSON.parse(fs.readFileSync(respFile, 'utf8'));
  const audio = Buffer.from(resp.audio_data, 'base64');
  fs.writeFileSync(path.join(OUT_DIR, job.file), audio);
  return { ok: true, bytes: audio.length };
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const jobs = buildJobs();
  let totalChars = 0, ok = 0, skipped = 0, fail = 0, totalBytes = 0;
  const failed = [];

  for (const job of jobs) {
    const dest = path.join(OUT_DIR, job.file);
    if (!FORCE && fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
      skipped++;
      continue;
    }
    totalChars += job.text.length;
    let result = null;
    for (let attempt = 1; attempt <= 3 && !result; attempt++) {
      const r = generate(job);
      if (r.ok) result = r;
      else if (attempt === 3) { failed.push(job.file + ' (' + r.error + ')'); fail++; }
      else await sleep(2000);
    }
    if (result && result.ok) { ok++; totalBytes += result.bytes; }
    if ((ok + fail) % 10 === 0) console.log('progress: ' + ok + ' ok, ' + fail + ' fejlet, ' + skipped + ' sprunget over');
    await sleep(250);
  }

  console.log('\nFærdig: ' + ok + ' genereret, ' + skipped + ' sprunget over, ' + fail + ' fejlet');
  console.log('Tegn sendt: ' + totalChars + ' (est. pris $' + (totalChars / 1e6 * 13).toFixed(3) + ')');
  console.log('Lyd i alt: ' + (totalBytes / 1024 / 1024).toFixed(1) + ' MB');
  if (failed.length) { console.log('Fejlede: ' + failed.join(', ')); process.exit(1); }
}

main().catch(e => { console.error(e); process.exit(1); });
