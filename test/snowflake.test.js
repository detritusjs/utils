const assert = require('node:assert/strict');
const test = require('node:test');

const { Constants, Snowflake } = require('detritus-utils');

test('generate() and deconstruct() agree on timestamp and components', () => {
  const ts = Constants.DISCORD_SNOWFLAKE_EPOCH + 123456789;
  const generated = Snowflake.generate({
    timestamp: ts,
    workerId: 3,
    processId: 7,
    sequence: 42,
  });

  assert.equal(generated.timestamp, ts);
  assert.equal(generated.workerId, 3);
  assert.equal(generated.processId, 7);
  assert.equal(generated.sequence, 42);

  const decoded = Snowflake.deconstruct(generated.id);
  assert.deepEqual(decoded, generated);
  assert.equal(Snowflake.timestamp(generated.id), ts);
});

test('generate() produces 5000 unique IDs in a tight loop past 4096/ms wrap', () => {
  const seen = new Set();
  for (let i = 0; i < 5000; i++) {
    seen.add(Snowflake.generate().id);
  }
  assert.equal(seen.size, 5000);
});

test('generate() with explicit timestamp and sequence=0 is deterministic', () => {
  const ts = Constants.DISCORD_SNOWFLAKE_EPOCH + 999999;
  const a = Snowflake.generate({ timestamp: ts, sequence: 0 });
  const b = Snowflake.generate({ timestamp: ts, sequence: 0 });
  assert.equal(a.id, b.id);
});
