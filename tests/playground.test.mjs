import test from 'node:test';
import assert from 'node:assert/strict';
import { games, secrets, badges, zones, readProfile } from '../dist/fun/profile.js';
import { titles } from '../dist/fun/jukebox.js';
import { sprite } from '../dist/fun/sprites.js';

const load = data => readProfile({ getItem: () => JSON.stringify(data) });

test('every cabinet has a sprite and achievement, every secret has a clue', () => {
  assert.equal(Object.keys(games).length, 6);
  assert.equal(Object.keys(secrets).length, 12);
  assert.equal(Object.keys(badges).length, 39);
  assert.equal(new Set(titles).size, 7);
  for (const [id, [name, , icon]] of Object.entries(games)) {
    assert.equal(badges['play-'+id][0], name);
    assert.match(sprite(icon), /<path /);
    assert.doesNotMatch(sprite(icon), /undefined/);
  }
  for (const [id, [name, hint]] of Object.entries(secrets)) {
    assert.ok(hint.length > 0);
    assert.equal(badges[id][0], name);
  }
});

test('all six golden finds and valid high scores survive the round trip', () => {
  const complete = {
    ...load(null),awards:Object.keys(badges), gold:Object.keys(zones).map(Number),
    visits:[0,1,2,3,4,5,6,7,8,9], tracks:[0,1,2,3,4,5], cats:5,
    name:'SW1', scores:{kiln:{name:'SW1',score:2300},ore:{name:'AAA',score:0}}
  };
  assert.deepEqual(load(complete),complete);
});

test('numbered finds are unique and stale or malformed profile data is ignored', () => {
  const profile=load({
    awards:['cat','cat','__proto__'],gold:[1,1,3,'2',7],tracks:[-1,2,7,2],visits:[0,10],cats:40,
    name:'<b>',scores:{ore:{name:'<x>',score:5},kiln:{name:'ABC',score:-1}}
  });
  assert.deepEqual(profile, {...load(null),awards:['cat'],gold:[1,7],tracks:[2],visits:[0],cats:0,name:'AAA',scores:{}});
});

test('the tour can start even with unavailable or invalid storage', () => {
  const empty=load(null);
  assert.deepEqual(readProfile({getItem:()=>'{'}),empty);
  assert.deepEqual(readProfile({getItem:()=>{throw Error('storage disabled')}}),empty);
});

test('existing players keep their initials, awards and scores when SW-OS is added', () => {
  const legacy={name:'ABC',awards:['retro','tracks'],tracks:[0,1,2,3,4,5],scores:{ore:{score:600,name:'ABC'}}};
  assert.deepEqual(load(legacy),{...load(null),...legacy});
});

test('SW-OS keeps restored files and settings and filters invalid entries', () => {
  const settings={wallpaper:'orbit',volume:0,reducedMotion:true,
    tracks:[6],restored:['forbidden_track.wav','definitely_not_secret'],awards:['wallpaper','track']};
  assert.deepEqual(load(settings),{...load(null),...settings});
  assert.deepEqual(load({volume:-3,wallpaper:'toString',reducedMotion:'no',
    restored:[1,{},'../../disk','<b>']}),load(null));
});
