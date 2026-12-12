import assert from 'node:assert/strict';
import { SYSTEM_NODES } from '../src/content/stations.js';
import { isWalkable, detectRoom } from '../src/content/world-logic.js';
import { distanceToSystemsConsole, shouldShowSystemsConsole, CONSOLE_OPEN_DISTANCE, CONSOLE_CLOSE_DISTANCE } from '../src/content/console-proximity.js';

assert.equal(SYSTEM_NODES.length, 4, 'Four concrete tech skill categories');
assert.equal(new Set(SYSTEM_NODES.map(n => n.id)).size, 4);
for (const node of SYSTEM_NODES) {
  for (const key of ['label','headline','responsibility','proof'])
    assert.ok(typeof node[key] === 'string' && node[key].length > 10, `${node.id}: ${key} needs descriptive copy`);
  assert.ok(node.technologies?.length >= 3, `${node.id}: at least three technical tags`);
}
assert.ok(CONSOLE_CLOSE_DISTANCE > CONSOLE_OPEN_DISTANCE, 'Hysteresis thresholds must be ordered');
const entry = {x:-9,z:-4.65};
const front = {x:-9,z:-4.82};
const left = {x:-11.15,z:-6.4};
const right = {x:-6.85,z:-6.4};
const far = {x:-11.5,z:-4.10};
for (const [name,p] of Object.entries({front,left,right})) {
  assert.ok(isWalkable(p.x,p.z), `${name} console approach must be walkable`);
  assert.equal(detectRoom(p.x,p.z), 'systems', `${name} is in Systems`);
  assert.ok(shouldShowSystemsConsole(p.x,p.z,false), `${name} should open from a valid approach`);
}
assert.ok(!isWalkable(-9,-6.35), 'Solid console remains blocked');
assert.ok(!shouldShowSystemsConsole(far.x,far.z,false), 'Do not show from across the room');
assert.ok(distanceToSystemsConsole(front.x,front.z) < distanceToSystemsConsole(entry.x,entry.z));
const between = {x:-9,z:-4.33};
assert.ok(!shouldShowSystemsConsole(between.x,between.z,false), 'Beyond activation threshold');
assert.ok(shouldShowSystemsConsole(between.x,between.z,true), 'Remain open during short step back');
console.log('PASS: skill copy, near/far gating, hysteresis, doorway and walkable console approaches');
