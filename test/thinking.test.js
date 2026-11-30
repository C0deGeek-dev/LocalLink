import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readShowThinking, saveShowThinking } from '../src/thinking.js';

function storage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), removeItem: (key) => data.delete(key) };
}

test('thinking is hidden until the person turns it on, and the choice is kept on this device', () => {
  const store = storage();
  assert.equal(readShowThinking(store), false);
  saveShowThinking(store, true);
  assert.equal(readShowThinking(store), true);
  saveShowThinking(store, false);
  assert.equal(readShowThinking(store), false);
});

test('blocked storage leaves thinking hidden and never throws', () => {
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } };
  assert.equal(readShowThinking(blocked), false);
  assert.doesNotThrow(() => saveShowThinking(blocked, true));
  assert.equal(readShowThinking(null), false);
});
