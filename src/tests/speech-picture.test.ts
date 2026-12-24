import test from 'node:test';
import assert from 'node:assert/strict';
import { soundsOf } from '../domain/speech-picture.ts';

test('every sound keeps its word, and stress goes to the next vowel', () => {
  const sounds = soundsOf(['[roˈðo]', '[ˈentɾe]']);
  assert.deepEqual(
    sounds.map((sound) => sound.symbol),
    ['r', 'o', 'ð', 'o', '', 'e', 'n', 't', 'ɾ', 'e', ''],
  );
  assert.deepEqual(
    sounds.filter((sound) => sound.kind === 'vowel').map((sound) => sound.stressed),
    [false, true, true, false],
  );
  assert.deepEqual([...new Set(sounds.map((sound) => sound.word))], [0, 1]);
});
test('modifiers join their sound and unknown signs are skipped', () => {
  assert.deepEqual(
    soundsOf(['[dʲirʲ?]']).map((sound) => sound.symbol),
    ['dʲ', 'i', 'rʲ', ''],
  );
});
