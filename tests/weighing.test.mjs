import test from 'node:test';
import assert from 'node:assert/strict';
import { beltSpeed, cycle, fillHeight, hopperWeight, response } from '../dist/weighing/model.js';

test('hopper follows the graph at every change of phase', () => {
  for (const [t, w] of cycle) assert.ok(Math.abs(hopperWeight(t) - w) < 1e-9);
  assert.ok(hopperWeight(0.2) > hopperWeight(0.4));
  assert.ok(hopperWeight(0.5) < hopperWeight(0.55));
  assert.ok(hopperWeight(0.75) > hopperWeight(0.9));
});
test('the tapered hopper fills continuously from empty to full', () => {
  assert.equal(fillHeight(0), 0);
  assert.equal(fillHeight(1), 1);
  for (let i = 1; i <= 100; i++) assert.ok(fillHeight(i / 100) > fillHeight((i - 1) / 100));
  assert.ok(fillHeight(0.25) > 0.25);
});
test('the simulated belt speed corresponds to the measured flow', () => {
  for (const flow of [10, 24, 50, 70]) {
    const speed = beltSpeed(flow, 10);
    assert.ok(Math.abs((10 * speed * 3600) / 1000 - flow) < 1e-9);
  }
});
test('response starts at the last reading and approaches the new set point from either direction', () => {
  for (const [start, target] of [
    [10, 70],
    [50, 25],
  ]) {
    assert.equal(response(start, target, 0), start);
    assert.ok(Math.abs(response(start, target, 5.4) - target) < 0.05);
    assert.ok(
      Math.abs(response(start, target, 0.1) - target) > Math.abs(response(start, target, 1) - target),
    );
  }
});
