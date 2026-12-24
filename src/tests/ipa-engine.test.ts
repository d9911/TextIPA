import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { espeakVoice, normalizeIpa } from '../domain/ipa-format.ts';
import type { Dialect, Language, PhraseVersion } from '../types/domain.ts';

const file = (path: string) => new URL('../../' + path, import.meta.url);

test('the browser engine gives the same IPA as the desktop eSpeak in the example', async () => {
  const { default: createEspeak } = (await import(file('src/public/espeak/espeak-ng.js').href)) as { default: () => Promise<any> };
  const voices = JSON.parse(
    readFileSync(file('src/public/espeak/worker.js'), 'utf8')
      .match(/VOICES = (\{.*?\})/)![1]!
      .replace(/'/g, '"')
      .replace(/(\w+):/g, '"$1":'),
  ) as Record<string, string>;
  const module = await createEspeak();
  module.FS_createDataFile('/usr/share/espeak-ng-data', 'ru_dict', gunzipSync(readFileSync(file('src/public/espeak/ru_dict.gz'))), true, true);
  const speaker = new module.eSpeakNGWorker();
  const { phrases } = JSON.parse(readFileSync(file('examples/kolobok-es-ru.json'), 'utf8')) as {
    phrases: (PhraseVersion & { translations: Record<string, PhraseVersion> })[];
  };
  const languages: [Language, Dialect][] = [
    ['es', 'es-ES'],
    ['en', 'en-GB'],
    ['ru', 'ru-RU'],
  ];
  for (const [language, dialect] of languages) {
    speaker.set_voice(voices[espeakVoice(language, dialect)]);
    for (const phrase of phrases) {
      const version = language === 'es' ? phrase : phrase.translations[language]!;
      for (const { text, ipa } of [version, ...version.wordIpa!.map(({ word, ipa }) => ({ text: word, ipa }))])
        assert.equal(normalizeIpa(speaker.synthesize_ipa(text).ipa.replaceAll('_', ''), language, dialect), ipa);
    }
  }
});
