import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  ALIEN_BASE_VERSION, ALIEN_BASE_COUNTS, getSharedRecord,
  getSharedCardId, validateSharedGameCards,
} from '../src/alien-base-bridge.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const data = read('src/data.js');
const cards = JSON.parse(data.slice(data.indexOf('{'), data.lastIndexOf('}') + 1)).cards;

test('archival V1 preserves its recorded reference counts and exact 158 game card IDs', () => {
  assert.equal(ALIEN_BASE_VERSION.schema, 'alien-base-public-v1');
  assert.equal(ALIEN_BASE_COUNTS.profiles, 115);
  assert.equal(ALIEN_BASE_COUNTS.weapons, 200);
  assert.equal(ALIEN_BASE_COUNTS.tcgCards, 158);
  assert.equal(ALIEN_BASE_COUNTS.enemyFamilies, 52);
  assert.equal(ALIEN_BASE_COUNTS.mediaCoverage, 29);
  assert.equal(cards.length, 158);
  assert.equal(new Set(cards.map(card => card.id)).size, 158);
  assert.deepEqual(validateSharedGameCards(cards), { valid: true, count: 158 });
  for (const card of cards) {
    const id = getSharedCardId(card);
    assert.equal(id, 'avptcg:card:' + card.id);
    assert.equal(getSharedRecord('tcgCards', id)?.name, card.name);
  }
  assert.equal(cards[0].cost, 1);
});

test('historical source-only V1 cannot silently promote lore or gameplay', () => {
  assert.equal(getSharedRecord('__proto__', 'x'), null);
  assert.equal(getSharedRecord('invalid', 'x'), null);
  assert.equal(getSharedCardId({ id: '../../evil' }), null);
  assert.equal(getSharedCardId({ id: 'NOT_IMPORTED_CARD' }), null);
  assert.equal(getSharedRecord('weapons', 'tantalus:proposed-m41a3-burst-rifle')?.admission, 'research-only');
  assert.equal(getSharedRecord('profiles', 'yhw:XEN-002')?.visual1to1, false);
});

test('live V3 is served and cached, historical V1 is never automatically loaded', () => {
  const index = read('index.html');
  const server = read('scripts/serve.mjs');
  const worker = read('sw.js');
  assert.match(index, /src="\/src\/alien-base\.js"/);
  assert.ok(server.includes("'src/alien-base.js'"));
  assert.ok(worker.includes("'/src/alien-base.js'"));
  for (const path of ['alien-base-public-v1.js', 'alien-base-bridge.js']) {
    assert.equal(index.includes(path), false, path + ' leaked into HTML');
    assert.equal(server.includes(path), false, path + ' exposed by HTTP allowlist');
    assert.equal(worker.includes(path), false, path + ' precached offline');
  }
  assert.equal(read('src/alien-base.js').includes('"schema": "alien-base/tcg-public-v3"'), true);
});

test('pre-existing browser Alien Base export cannot be replaced by archival bridge', async () => {
  const previousWindow = globalThis.window, previousDocument = globalThis.document;
  try {
    const v3 = Object.freeze({ schema: 'alien-base/tcg-public-v3', registry: { gameCards: 158 } });
    globalThis.window = { AVP_ALIEN_BASE: v3, AVP_DATA: { cards } };
    globalThis.document = { readyState: 'complete' };
    await import('../src/alien-base-bridge.js?archive-isolation-check');
    assert.equal(globalThis.window.AVP_ALIEN_BASE, v3);
  } finally {
    if (previousWindow === undefined) delete globalThis.window; else globalThis.window = previousWindow;
    if (previousDocument === undefined) delete globalThis.document; else globalThis.document = previousDocument;
  }
});
