import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSerialBars, wrapCanvasText } from '../src/lib/passFormat.ts';

test('buildSerialBars is deterministic and bounded for any pass code', () => {
  const a = buildSerialBars('KV-4821', 28);
  const b = buildSerialBars('KV-4821', 28);
  assert.deepEqual(a, b);
  assert.equal(a.length, 28);
  assert.ok(a.every((w) => w >= 1 && w <= 4));
  assert.equal(buildSerialBars('', 12).length, 12);
});

test('wrapCanvasText wraps long hub names without clipping and respects maxLines', () => {
  const lines = wrapCanvasText('Iloilo International Airport (Cabatuan)', 22, 2);
  assert.equal(lines.length, 2);
  assert.ok(lines.every((l) => l.length <= 23));
});

test('wrapCanvasText handles empty strings gracefully', () => {
  assert.deepEqual(wrapCanvasText('   ', 20), ['—']);
});
