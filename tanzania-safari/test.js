/* Node-tests for den rene logik i data.js. Kør: node test.js */
'use strict';

const D = require('./data.js');

let passed = 0, failed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log('ok - ' + name);
  } catch (e) {
    failed++;
    console.error('FAIL - ' + name + ': ' + e.message);
  }
}
function assert(cond, msg) { if (!cond) throw new Error(msg || 'assertion failed'); }
function eq(a, b, msg) { assert(a === b, (msg || 'expected equality') + ' (got ' + JSON.stringify(a) + ', wanted ' + JSON.stringify(b) + ')'); }

test('data validerer uden fejl', () => {
  const errors = D.validateData();
  eq(errors.length, 0, 'valideringsfejl: ' + errors.join('; '));
});

test('præcis fem Big Five-arter', () => {
  eq(D.bigFive().length, 5);
  const ids = D.bigFive().map(s => s.id).sort();
  eq(ids.join(','), ['african-buffalo', 'african-elephant', 'black-rhino', 'leopard', 'lion'].join(','));
});

test('alle arter har dansk og engelsk navn', () => {
  D.SPECIES.forEach(s => {
    assert(s.name && s.name.length > 1, 'mangler dansk navn: ' + s.id);
    assert(s.nameEn && s.nameEn.length > 1, 'mangler engelsk navn: ' + s.id);
    assert(s.status && s.status.label, 'mangler status: ' + s.id);
  });
});

test('hver park har mindst én lodge og bestFor-arter', () => {
  D.PARKS.forEach(p => {
    assert(D.lodgingsByPark(p.id).length > 0, 'park ' + p.id + ' har ingen lodges');
    assert(p.bestFor.length > 0, 'park ' + p.id + ' har ingen bestFor');
    assert(D.speciesByPark(p.id).length > 0, 'park ' + p.id + ' har ingen arter');
  });
});

test('filterSpecies efter kategori', () => {
  const birds = D.filterSpecies(D.SPECIES, { category: 'bird' });
  assert(birds.length > 0, 'ingen fugle fundet');
  birds.forEach(s => eq(s.category, 'bird'));
  eq(D.filterSpecies(D.SPECIES, { category: 'all' }).length, D.SPECIES.length);
});

test('filterSpecies matcher dansk navn, engelsk navn, latin og swahili', () => {
  eq(D.filterSpecies(D.SPECIES, { query: 'løve' })[0].id, 'lion');
  eq(D.filterSpecies(D.SPECIES, { query: 'lion' })[0].id, 'lion', 'engelsk navn skal også kunne søges');
  eq(D.filterSpecies(D.SPECIES, { query: 'simba' })[0].id, 'lion');
  eq(D.filterSpecies(D.SPECIES, { query: 'panthera leo' })[0].id, 'lion');
  eq(D.filterSpecies(D.SPECIES, { query: 'LØVE' })[0].id, 'lion');
  eq(D.filterSpecies(D.SPECIES, { query: 'xyzzy-findes-ikke' }).length, 0);
});

test('filterSpecies kombinerer kategori og søgning', () => {
  const res = D.filterSpecies(D.SPECIES, { category: 'bird', query: 'ørn' });
  assert(res.length >= 1, 'forventede mindst én fugl med ørn');
  res.forEach(s => eq(s.category, 'bird'));
});

test('filterLodgings efter type og favoritter', () => {
  const manyara = D.lodgingsByPark('lake-manyara');
  assert(manyara.length >= 5, 'forventede de seks Manyara-lodges fra designet');
  D.filterLodgings(manyara, 'lodges').forEach(l => eq(l.type, 'Lodge'));
  D.filterLodgings(manyara, 'camps').forEach(l => eq(l.type, 'Camp'));
  D.filterLodgings(manyara, 'favourites').forEach(l => assert(l.favourite, 'ikke en favorit'));
  eq(D.filterLodgings(manyara, 'all').length, manyara.length);
});

test('haversine-afstand giver mening', () => {
  const d = D.haversineKm(-2.3333, 34.8333, -3.2333, 35.55); // Serengeti -> Ngorongoro
  assert(d > 80 && d < 160, 'Serengeti-Ngorongoro-afstand urimelig: ' + d);
  eq(Math.round(D.haversineKm(0, 0, 0, 0)), 0);
});

test('nearestPark vælger den rigtige park', () => {
  const nearCrater = D.nearestPark(-3.24, 35.55);
  eq(nearCrater.park.id, 'ngorongoro');
  const nearRufiji = D.nearestPark(-7.85, 37.98);
  eq(nearRufiji.park.id, 'nyerere');
});

test('arter set + Big Five-tællinger', () => {
  const state = { spotted: { lion: 'x', 'african-elephant': 'x', impala: 'x' }, sightings: [] };
  eq(D.speciesSeenCount(state), 3);
  eq(D.bigFiveSeenCount(state), 2);
  eq(D.bigFiveSeenCount({ spotted: {}, sightings: [] }), 0);
});

test('groupSightings opdeler Big Five og sorterer nyeste først', () => {
  const state = {
    spotted: {},
    sightings: [
      { id: 'a', speciesId: 'impala', ts: 100 },
      { id: 'b', speciesId: 'lion', ts: 300 },
      { id: 'c', speciesId: 'leopard', ts: 200 }
    ]
  };
  const g = D.groupSightings(state);
  eq(g.bigFive.length, 2);
  eq(g.other.length, 1);
  eq(g.bigFive[0].id, 'b', 'nyeste Big Five først');
  eq(g.bigFive[1].id, 'c');
  eq(g.other[0].id, 'a');
});

test('formatCoord bruger fem decimaler', () => {
  eq(D.formatCoord(-2.314583, 34.838312), '-2.31458, 34.83831');
});

test('sightingsWithCoords filtrerer observationer uden gyldig GPS', () => {
  const state = { sightings: [
    { id: 'a', lat: -2.3, lng: 34.8 },
    { id: 'b', lat: null, lng: null },
    { id: 'c' },
    { id: 'd', lat: 91, lng: 0 },          // ugyldig breddegrad
    { id: 'e', lat: -7.7, lng: 37.9 }
  ] };
  eq(D.sightingsWithCoords(state).map(s => s.id).join(','), 'a,e');
  eq(D.sightingsWithCoords({ sightings: [] }).length, 0);
});

test('routePoints returnerer kronologiske [lat, lng]-par', () => {
  const state = { sightings: [
    { id: 'a', lat: -2.3, lng: 34.8, ts: 300 },
    { id: 'b', lat: null, lng: null, ts: 100 },
    { id: 'c', lat: -3.2, lng: 35.5, ts: 100 },
    { id: 'd', lat: -7.7, lng: 37.9, ts: 200 }
  ] };
  const pts = D.routePoints(state);
  eq(pts.length, 3);
  eq(JSON.stringify(pts[0]), JSON.stringify([-3.2, 35.5]), 'ældste først');
  eq(JSON.stringify(pts[2]), JSON.stringify([-2.3, 34.8]), 'nyeste sidst');
});

test('formatTime bruger dansk 24-timers ur', () => {
  const morning = new Date(2026, 0, 18, 10, 18).getTime();
  const evening = new Date(2026, 0, 18, 17, 6).getTime();
  const midnight = new Date(2026, 0, 18, 0, 5).getTime();
  eq(D.formatTime(morning), '10:18');
  eq(D.formatTime(evening), '17:06');
  eq(D.formatTime(midnight), '00:05');
});

test('formatDate bruger dansk datoformat', () => {
  eq(D.formatDate(new Date(2026, 0, 18, 12).getTime()), '18. jan. 2026');
  eq(D.formatDate(new Date(2026, 4, 9, 12).getTime()), '9. maj 2026');
  eq(D.formatDate(new Date(2026, 11, 31, 12).getTime()), '31. dec. 2026');
});

test('artsbilleder og wiki-titler findes til fetch-scriptet', () => {
  D.SPECIES.forEach(s => {
    assert(s.wiki && s.wiki.length > 2, 'mangler wiki-titel for ' + s.id);
    assert(/^[a-z0-9-]+$/.test(s.id), 'ugyldigt arts-id ' + s.id);
  });
  D.PARKS.forEach(p => assert(p.wiki && p.wiki.length > 2, 'mangler wiki-titel for park ' + p.id));
});

test('lydfiler (Voxtral-oplæsning) findes for alle arter og parker', () => {
  const fs = require('fs');
  const path = require('path');
  const dir = path.join(__dirname, 'assets', 'audio');
  const expected = D.SPECIES.map(s => s.id + '.mp3').concat(D.PARKS.map(p => 'park-' + p.id + '.mp3'));
  const actual = fs.readdirSync(dir).filter(f => f.endsWith('.mp3'));
  eq(actual.length, expected.length, 'antal mp3-filer i assets/audio');
  expected.forEach(f => {
    const p = path.join(dir, f);
    assert(fs.existsSync(p), 'mangler lydfil ' + f);
    assert(fs.statSync(p).size > 1000, 'lydfil for lille: ' + f);
  });
});

console.log('\n' + passed + ' bestået, ' + failed + ' fejlet');
process.exit(failed ? 1 : 0);
