import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (name) => JSON.parse(readFileSync(new URL(`../public/district-facilities/${name}.json`, import.meta.url), 'utf8'));

test('district snapshots match their index, have source attribution, and include state supplements', () => {
  const index = read('index');
  assert.equal(index.states.length, 36);
  const types = new Set();
  let nationwide = 0;
  for (const { code, count, districts: expected } of index.states) {
    assert.match(code, /^[A-Z]{2}$/);
    const districts = read(code);
    assert.equal(new Set(districts.map(([district]) => district)).size, expected);
    let actual = 0;
    for (const [district, entries] of districts) {
      assert.ok(district.trim());
      assert.equal(new Set(entries.map((entry) => JSON.stringify(entry))).size, entries.length);
      for (const [name, kind, locality, source] of entries) {
        assert.ok(name.trim());
        assert.equal(typeof locality, 'string');
        assert.ok(index.types[kind], 'source rows must have a known facility type');
        assert.ok(index.sources[source]?.url.startsWith('https://'));
        types.add(index.types[kind]);
      }
      actual += entries.length;
    }
    assert.equal(actual, count, code);
    nationwide += count;
  }
  assert.ok(nationwide > 160000);
  for (const type of ['District Hospital', 'Taluk Hospital', 'Primary Health Centre', 'Community Health Centre', 'Sub-centre']) {
    assert.ok(types.has(type), type);
  }

  const karnataka = read('KA');
  assert.equal(karnataka.length, 31);
  assert.equal(karnataka.find(([district]) => district === 'Vijayanagara')[1].length, 6);
  const kerala = read('KL');
  assert.equal(kerala.length, 14);
  assert.ok(kerala.flatMap(([, rows]) => rows).some((row) => index.sources[row[3]].id === 'kerala'));
  assert.equal(read('LA').length, 7);
});
