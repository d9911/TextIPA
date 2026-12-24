// Runs eSpeak NG away from the page. Message in: { id, voice, texts }. Message out: { id, ipa } or { id, error }.
import createEspeak from './espeak-ng.js';

const VOICES = { es: 'roa/es', 'en-gb': 'gmw/en', 'en-us': 'gmw/en-US', ru: 'zle/ru' };
const DATA = '/usr/share/espeak-ng-data';
let engine;
let russian;

async function load() {
  const module = await createEspeak();
  return { module, speaker: new module.eSpeakNGWorker() };
}

/** The Russian dictionary is several times larger than everything else, so it is loaded on demand. */
async function loadRussian(module) {
  const response = await fetch(new URL('./ru_dict.gz', import.meta.url));
  if (!response.ok) throw new Error('ENGINE_MISSING');
  let bytes = new Uint8Array(await response.arrayBuffer());
  // Some servers unpack .gz files themselves.
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  }
  module.FS_createDataFile(DATA, 'ru_dict', bytes, true, true);
}

async function transcribe({ voice, texts }) {
  engine ??= load();
  let loaded;
  try {
    loaded = await engine;
    if (voice === 'ru') await (russian ??= loadRussian(loaded.module));
  } catch {
    // The next request tries again: the connection may be back.
    if (!loaded) engine = undefined;
    russian = undefined;
    throw new Error('ENGINE_MISSING');
  }
  loaded.speaker.set_voice(VOICES[voice]);
  // This build separates sounds with "_"; the desktop program does not.
  return texts.map((text) => loaded.speaker.synthesize_ipa(text.replaceAll('_', ' ')).ipa.replaceAll('_', ''));
}

let queue = Promise.resolve();
self.addEventListener('message', ({ data }) => {
  queue = queue.then(async () => {
    try {
      self.postMessage({ id: data.id, ipa: await transcribe(data) });
    } catch (error) {
      self.postMessage({ id: data.id, error: error instanceof Error && error.message === 'ENGINE_MISSING' ? 'ENGINE_MISSING' : 'ENGINE_FAILED' });
    }
  });
});
