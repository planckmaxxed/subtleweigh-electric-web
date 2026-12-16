import test from 'node:test';
import assert from 'node:assert/strict';
import {GestureGate, nextStop, chapterPositions, easeStep} from '../dist/panel-navigation.js';

test('a large wheel gesture advances only once, even after the animation ends', () => {
  const gate = new GestureGate();
  assert.equal(gate.input(3000, 0, false), 1);
  for (let t = 16; t < 1600; t += 16) assert.equal(gate.input(200, t, t < 720), 0);
  assert.equal(gate.input(120, 1900, false), 1);
});
test('momentum arriving during a move cannot queue another move', () => {
  const gate = new GestureGate();
  assert.equal(gate.input(120, 0, true), 0);
  assert.equal(gate.input(100, 100, false), 0);
  assert.equal(gate.input(100, 400, false), 1);
});
test('small trackpad deltas accumulate once and fresh reverse input works', () => {
  const gate = new GestureGate();
  assert.equal(gate.input(12, 0, false), 0);
  assert.equal(gate.input(12, 16, false), 0);
  assert.equal(gate.input(12, 32, false), 1);
  assert.equal(gate.input(-120, 900, false), -1);
});
test('direction change before threshold does not inherit opposite momentum', () => {
  const gate = new GestureGate();
  assert.equal(gate.input(20, 0, false), 0);
  assert.equal(gate.input(-20, 16, false), 0);
  assert.equal(gate.input(-20, 32, false), -1);
});
test('final text advances to next panel intro, never its specs', () => {
  const stops = ['pcc-intro','pcc-specs','pcc-operation','mcc-intro','mcc-specs'].map((name, i) => ({name, y:i*640}));
  const gate = new GestureGate();
  let y = 1280;
  for (let t = 0; t < 1500; t += 16) {
    const direction = gate.input(900, t, t > 0 && t < 720);
    if (direction) y = nextStop(stops, y, direction).y;
  }
  assert.equal(y, 1920);
  assert.equal(nextStop(stops, y, -1).name, 'pcc-operation');
});
test('scrollbar positions and page boundaries select a valid next stop', () => {
  const stops = [0,640,1280].map(y => ({y}));
  assert.equal(nextStop(stops, 900, 1).y, 1280);
  assert.equal(nextStop(stops, 900, -1).y, 640);
  assert.equal(nextStop(stops, 0, -1).y, 0);
  assert.equal(nextStop(stops, 1280, 1).y, 1280);
});
test('tall mobile content has overlapping stops including its last line', () => {
  const positions = chapterPositions(1000, 2500, 346, 900);
  assert.equal(positions[0],654);
  assert.equal(positions.at(-1),1600);
  for(let i=1;i<positions.length;i++) assert.ok(positions[i]-positions[i-1] <= 554);
});
test('animation settles at exact endpoints with monotonic motion', () => {
  assert.equal(easeStep(0),0);
  assert.equal(easeStep(1),1);
  let last = 0;
  for(let i=1;i<=100;i++){const value=easeStep(i/100);assert.ok(value>=last);last=value;}
});

test('a deliberate reversal and two quick scrolls need no animation cooldown', () => {
  const gate = new GestureGate({threshold:4,quiet:115});
  assert.equal(gate.input(100,0,false),1);
  assert.equal(gate.input(32,16,false),0);
  assert.equal(gate.input(4,32,false),0);
  assert.equal(gate.input(100,220,false),1);
  assert.equal(gate.input(-100,300,false),-1);
});
