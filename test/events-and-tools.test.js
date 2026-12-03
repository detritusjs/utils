const assert = require('node:assert/strict');
const test = require('node:test');

const { EventSpewer, Timers, Tools } = require('detritus-utils');

test('EventSpewer subscription.remove() does not remove a separate once() listener for the same function', () => {
  const spewer = new EventSpewer();
  let count = 0;
  const listener = () => { count++; };

  const sub = spewer.subscribe('x', listener);
  spewer.once('x', listener);

  sub.remove();
  assert.equal(sub.active, false);

  spewer.emit('x');
  spewer.emit('x');
  assert.equal(count, 1);
  assert.equal(spewer.listenerCount('x'), 0);
});

test('EventSpewer removeAllSubscriptions() leaves plain on() listeners intact', () => {
  const spewer = new EventSpewer();
  let onCount = 0;
  let subCount = 0;

  spewer.on('ping', () => { onCount++; });
  spewer.subscribe('ping', () => { subCount++; });

  spewer.removeAllSubscriptions();
  spewer.emit('ping');

  assert.equal(onCount, 1);
  assert.equal(subCount, 0);
});

test('Timers Timeout and Interval lifecycle', async (t) => {
  const timeout = new Timers.Timeout();
  const interval = new Timers.Interval();
  t.after(() => {
    timeout.stop();
    interval.stop();
  });

  let fired = false;
  timeout.unref();
  timeout.start(20, () => { fired = true; });
  assert.equal(timeout.hasStarted, true);
  assert.equal(timeout.hasRef(), false);
  await Timers.sleep(45);
  assert.equal(fired, true);
  assert.equal(timeout.hasStarted, false);

  let ticks = 0;
  interval.unref();
  interval.start(15, () => { ticks++; });
  assert.equal(interval.hasStarted, true);
  await Timers.sleep(50);
  interval.stop();
  assert.equal(interval.hasStarted, false);
  assert.ok(ticks >= 1);
});

test('Tools guildIdToShardId and URIEncodeWrap', () => {
  assert.equal(Tools.guildIdToShardId('175928847299117063', 4), 0);
  assert.equal(Tools.guildIdToShardId(String(1n << 22n), 4), 1);

  const routes = Tools.URIEncodeWrap({
    USER: (id) => `/users/${id}`,
  });
  assert.equal(routes.USER('123/456'), '/users/123%2F456');
  assert.equal(routes.USER('..'), '/users/%252E%252E');
});
