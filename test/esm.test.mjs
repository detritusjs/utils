import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

import defaultExport, * as esm from 'detritus-utils';

const require = createRequire(import.meta.url);
const cjs = require('detritus-utils');

test('ESM and CJS exports share identical keys and constructors', () => {
  const esmKeys = Object.keys(esm).filter((k) => k !== 'default').sort();
  const cjsKeys = Object.keys(cjs).filter((k) => k !== 'default' && k !== '__esModule').sort();

  assert.deepEqual(esmKeys, cjsKeys);
  assert.equal(defaultExport, cjs);
  assert.equal(esm.BaseCollection, cjs.BaseCollection);
  assert.equal(esm.BaseSet, cjs.BaseSet);
  assert.equal(esm.EventSpewer, cjs.EventSpewer);
  assert.equal(esm.Snowflake, cjs.Snowflake);
  assert.equal(esm.Timers, cjs.Timers);
  assert.equal(esm.Tools, cjs.Tools);

  const instance = new cjs.BaseCollection();
  assert.equal(instance instanceof esm.BaseCollection, true);
});
