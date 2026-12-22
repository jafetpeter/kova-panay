import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildElevationSvgPath,
  getHubStamp,
  interpolateElevation,
} from '../src/lib/routeTelemetry.ts';

const STOPS = [
  { pathFrac: 0, elevationM: 6 },
  { pathFrac: 0.25, elevationM: 138 },
  { pathFrac: 0.5, elevationM: 12 },
  { pathFrac: 1, elevationM: 44 },
];

test('interpolateElevation clamps out-of-range and NaN inputs cleanly', () => {
  assert.equal(interpolateElevation(-0.5, STOPS), 6);
  assert.equal(interpolateElevation(1.8, STOPS), 44);
  assert.equal(interpolateElevation(Number.NaN, STOPS), 6);
});

test('interpolateElevation interpolates linearly between stops', () => {
  assert.equal(interpolateElevation(0.125, STOPS), 72);
  assert.equal(interpolateElevation(0.25, STOPS), 138);
  assert.equal(interpolateElevation(0.75, STOPS), 28);
});

test('buildElevationSvgPath produces valid SVG path and bounded points', () => {
  const result = buildElevationSvgPath(STOPS, 520, 48, 6);
  assert.equal(result.points.length, 4);
  assert.equal(result.points[0].x, 0);
  assert.equal(result.points[3].x, 520);
  assert.equal(result.maxElevation, 138);
  assert.ok(result.linePath.startsWith('M0,'));
  assert.ok(result.areaPath.endsWith('Z'));
});

test('getHubStamp maps known Panay hubs and degrades gracefully for legacy names', () => {
  assert.equal(
    getHubStamp('Iloilo International Airport (Cabatuan)'),
    'ILO · CABATUAN'
  );
  assert.equal(
    getHubStamp('Iloilo Business Park (Megaworld)'),
    'ILO · MEGAWORLD'
  );
  assert.equal(
    getHubStamp('Roxas City Airport / Pueblo de Panay'),
    'ROX · CAPIZ'
  );
  assert.equal(getHubStamp('Kalibo / Caticlan Jetty Port'), 'MPH · CATICLAN');
  assert.equal(getHubStamp('Custom Legacy Pickup'), 'PANAY · HUB');
});
