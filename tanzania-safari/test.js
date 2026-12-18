/* Node tests for the pure logic in data.js. Run: node test.js */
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

test('data validates cleanly', () => {
  const errors = D.validateData();
  eq(errors.length, 0, 'validation errors: ' + errors.join('; '));
});

test('exactly five Big Five species', () => {
  eq(D.bigFive().length, 5);
  const ids = D.bigFive().map(s => s.id).sort();
  eq(ids.join(','), ['african-buffalo', 'african-elephant', 'black-rhino', 'leopard', 'lion'].join(','));
});

test('every park has at least one lodging and bestFor species', () => {
  D.PARKS.forEach(p => {
    assert(D.lodgingsByPark(p.id).length > 0, 'park ' + p.id + ' has no lodgings');
    assert(p.bestFor.length > 0, 'park ' + p.id + ' has no bestFor');
    assert(D.speciesByPark(p.id).length > 0, 'park ' + p.id + ' has no species');
  });
});

test('filterSpecies by category', () => {
  const birds = D.filterSpecies(D.SPECIES, { category: 'bird' });
  assert(birds.length > 0, 'no birds found');
  birds.forEach(s => eq(s.category, 'bird'));
  eq(D.filterSpecies(D.SPECIES, { category: 'all' }).length, D.SPECIES.length);
});

test('filterSpecies by query matches name, latin, swahili', () => {
  eq(D.filterSpecies(D.SPECIES, { query: 'simba' })[0].id, 'lion');
  eq(D.filterSpecies(D.SPECIES, { query: 'panthera leo' })[0].id, 'lion');
  eq(D.filterSpecies(D.SPECIES, { query: 'LION' })[0].id, 'lion');
  eq(D.filterSpecies(D.SPECIES, { query: 'xyzzy-nonexistent' }).length, 0);
});

test('filterSpecies combines category and query', () => {
  const res = D.filterSpecies(D.SPECIES, { category: 'bird', query: 'eagle' });
  assert(res.length >= 1, 'expected at least one bird matching eagle');
  res.forEach(s => eq(s.category, 'bird'));
});

test('filterLodgings by type and favourites', () => {
  const manyara = D.lodgingsByPark('lake-manyara');
  assert(manyara.length >= 5, 'expected the six Manyara lodges from the design');
  D.filterLodgings(manyara, 'lodges').forEach(l => eq(l.type, 'Lodge'));
  D.filterLodgings(manyara, 'camps').forEach(l => eq(l.type, 'Camp'));
  D.filterLodgings(manyara, 'favourites').forEach(l => assert(l.favourite, 'not a favourite'));
  eq(D.filterLodgings(manyara, 'all').length, manyara.length);
});

test('haversine distance sanity', () => {
  const d = D.haversineKm(-2.3333, 34.8333, -3.2333, 35.55); // Serengeti -> Ngorongoro
  assert(d > 80 && d < 160, 'Serengeti-Ngorongoro distance unreasonable: ' + d);
  eq(Math.round(D.haversineKm(0, 0, 0, 0)), 0);
});

test('nearestPark picks the right park', () => {
  const nearCrater = D.nearestPark(-3.24, 35.55);
  eq(nearCrater.park.id, 'ngorongoro');
  const nearRufiji = D.nearestPark(-7.85, 37.98);
  eq(nearRufiji.park.id, 'nyerere');
});

test('species seen + big five counts', () => {
  const state = { spotted: { lion: 'x', 'african-elephant': 'x', impala: 'x' }, sightings: [] };
  eq(D.speciesSeenCount(state), 3);
  eq(D.bigFiveSeenCount(state), 2);
  eq(D.bigFiveSeenCount({ spotted: {}, sightings: [] }), 0);
});

test('groupSightings splits big five and sorts newest first', () => {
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
  eq(g.bigFive[0].id, 'b', 'newest big five first');
  eq(g.bigFive[1].id, 'c');
  eq(g.other[0].id, 'a');
});

test('formatCoord uses five decimals', () => {
  eq(D.formatCoord(-2.314583, 34.838312), '-2.31458, 34.83831');
});

test('formatTime 12-hour clock', () => {
  const morning = new Date(2026, 0, 18, 10, 18).getTime();
  const evening = new Date(2026, 0, 18, 17, 6).getTime();
  const midnight = new Date(2026, 0, 18, 0, 5).getTime();
  eq(D.formatTime(morning), '10:18 AM');
  eq(D.formatTime(evening), '5:06 PM');
  eq(D.formatTime(midnight), '12:05 AM');
});

test('formatDate', () => {
  eq(D.formatDate(new Date(2026, 0, 18, 12).getTime()), 'Jan 18, 2026');
  eq(D.formatDate(new Date(2026, 11, 31, 12).getTime()), 'Dec 31, 2026');
});

test('species images and wiki titles present for fetch script', () => {
  D.SPECIES.forEach(s => {
    assert(s.wiki && s.wiki.length > 2, 'missing wiki title for ' + s.id);
    assert(/^[a-z0-9-]+$/.test(s.id), 'bad species id ' + s.id);
  });
  D.PARKS.forEach(p => assert(p.wiki && p.wiki.length > 2, 'missing wiki title for park ' + p.id));
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
