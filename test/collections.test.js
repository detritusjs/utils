const assert = require('node:assert/strict');
const test = require('node:test');

const { BaseCollection, BaseSet, Timers } = require('detritus-utils');

test('BaseCollection LRU limit evicts least-recently-used and get() refreshes order while has() does not', () => {
  const col = new BaseCollection({ limit: 3 });
  col.set('a', 1);
  col.set('b', 2);
  col.set('c', 3);

  assert.equal(col.get('a'), 1); // 'a' becomes most recently used; 'b' is now oldest
  assert.equal(col.has('b'), true); // has() must NOT refresh recency

  col.set('d', 4);
  assert.equal(col.has('b'), false);
  assert.equal(col.has('a'), true);
  assert.equal(col.has('c'), true);
  assert.equal(col.has('d'), true);
});

test('BaseCollection expire evicts lazily on get()/has() without reviving expired entries', async (t) => {
  const col = new BaseCollection({ expire: 40, intervalTime: 5000, unref: true });
  t.after(() => col.clear());

  col.set('k', 'v');
  assert.equal(col.has('k'), true);
  assert.equal(col.get('k'), 'v');

  await Timers.sleep(70);

  assert.equal(col.has('k'), false);
  assert.equal(col.get('k'), undefined);
  assert.equal(col.size, 0);
});

test('BaseCollection getOrInsert, getOrInsertComputed, and clone()', () => {
  const col = new BaseCollection({ limit: 5 });
  assert.equal(col.getOrInsert('a', 10), 10);
  assert.equal(col.getOrInsert('a', 20), 10);

  let calls = 0;
  assert.equal(col.getOrInsertComputed('b', () => { calls++; return 30; }), 30);
  assert.equal(col.getOrInsertComputed('b', () => { calls++; return 40; }), 30);
  assert.equal(calls, 1);

  const cloned = col.clone();
  assert.notEqual(cloned, col);
  assert.equal(cloned.get('a'), 10);
  assert.equal(cloned.get('b'), 30);
});

test('BaseSet clone and helpers', () => {
  const set = new BaseSet(['x', 'y']);
  assert.equal(set.length, 2);
  const cloned = set.clone();
  assert.notEqual(cloned, set);
  assert.deepEqual([...cloned], ['x', 'y']);
});
