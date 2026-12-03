# Detritus Utils
![npm](https://img.shields.io/npm/v/detritus-utils?style=flat-square)

Shared collections, event emitters, Discord snowflakes, and timers used across the Detritus packages.

- [API Documentation](https://detritusjs.com/utils/)
- [npm](https://www.npmjs.com/package/detritus-utils)

## Installation

Requires **Node.js 22.19.0** or newer. Supports both ESM (`import`) and CommonJS (`require`).

```sh
npm install detritus-utils
```

Related packages: [`detritus-rest`](https://github.com/detritusjs/rest), [`detritus-client-rest`](https://github.com/detritusjs/client-rest), [`detritus-client-socket`](https://github.com/detritusjs/client-socket), [`detritus-client`](https://github.com/detritusjs/client).

## Quick Start

```js
import { BaseCollection, EventSpewer, Snowflake, Timers } from 'detritus-utils';
// CommonJS: const { BaseCollection, EventSpewer, Snowflake, Timers } = require('detritus-utils');

const cache = new BaseCollection({ limit: 1000, expire: 60_000, unref: true });
cache.set('key', 'value');

const { id, timestamp } = Snowflake.generate();
console.log(id, timestamp, Snowflake.deconstruct(id));

const emitter = new EventSpewer();
const sub = emitter.subscribe('tick', (n) => console.log('tick', n));
emitter.emit('tick', 1);
sub.remove();

await Timers.sleep(50);
```
