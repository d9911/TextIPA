/** A schematic spectrogram: typical formants for every IPA sound, not a measurement of a recording. */
export interface Sound {
  symbol: string;
  word: number;
  kind: 'vowel' | 'sonorant' | 'fricative' | 'stop' | 'pause';
  /** Centres of the bands, Hz. */
  formants: readonly number[];
  /** Relative length. */
  length: number;
  voiced: boolean;
  stressed: boolean;
}

const vowels: Record<string, readonly number[]> = {
  i: [280, 2250, 2900],
  ɪ: [400, 1950, 2550],
  y: [300, 1800, 2300],
  e: [430, 2050, 2600],
  ɛ: [580, 1800, 2500],
  æ: [690, 1700, 2400],
  a: [750, 1400, 2500],
  ɐ: [650, 1450, 2450],
  ʌ: [640, 1200, 2400],
  ə: [500, 1500, 2450],
  ɜ: [520, 1350, 2400],
  ɑ: [720, 1100, 2450],
  ɒ: [600, 950, 2400],
  ɔ: [540, 850, 2400],
  o: [450, 850, 2400],
  ʊ: [420, 1050, 2250],
  u: [310, 800, 2250],
};
const sonorants: Record<string, readonly number[]> = {
  m: [250, 1100, 2100],
  n: [260, 1500, 2500],
  ɲ: [260, 2000, 2700],
  ŋ: [260, 1900, 2300],
  l: [340, 1250, 2700],
  ɭ: [360, 900, 2600],
  ʎ: [290, 2050, 2800],
  r: [430, 1350, 1900],
  ɾ: [430, 1450, 2300],
  ɹ: [340, 1150, 1650],
  j: [290, 2200, 2950],
  w: [300, 700, 2200],
  β: [320, 1000, 2250],
  ð: [320, 1450, 2550],
  ɣ: [320, 1500, 2300],
  ʝ: [290, 2150, 2900],
};
const fricatives: Record<string, readonly number[]> = {
  s: [4300, 5000],
  z: [4200, 4900],
  ʃ: [2700, 3500],
  ʒ: [2600, 3400],
  ɕ: [3100, 3900],
  f: [3300, 4700],
  v: [3000, 4500],
  θ: [3900, 4800],
  x: [1500, 2900],
  h: [1400, 2500],
};
const stops: Record<string, readonly number[]> = { p: [900], b: [900], t: [3400], d: [3200], k: [1900], g: [1800], ɡ: [1800] };
const voicedNoise = new Set(['z', 'ʒ', 'v', 'b', 'd', 'g', 'ɡ']);

function soundOf(symbol: string, word: number, stressed: boolean): Sound | undefined {
  const base = { symbol, word, stressed };
  if (vowels[symbol]) return { ...base, kind: 'vowel', formants: vowels[symbol], length: stressed ? 1.7 : 1.15, voiced: true };
  if (sonorants[symbol]) return { ...base, kind: 'sonorant', formants: sonorants[symbol], length: 0.85, voiced: true };
  if (fricatives[symbol]) return { ...base, kind: 'fricative', formants: fricatives[symbol], length: 1.05, voiced: voicedNoise.has(symbol) };
  if (stops[symbol]) return { ...base, kind: 'stop', formants: stops[symbol], length: 0.8, voiced: voicedNoise.has(symbol) };
  return undefined;
}

/** Each word is one IPA string; the stress mark belongs to the next vowel. */
export function soundsOf(words: readonly string[]): Sound[] {
  const result: Sound[] = [];
  words.forEach((word, index) => {
    let stressed = false;
    for (const character of word.normalize('NFD')) {
      const last = result.at(-1);
      if (character === 'ˈ') stressed = true;
      else if (character === 'ː' && last) last.length *= 1.4;
      else {
        const sound = soundOf(character, index, stressed);
        if (sound) {
          result.push(sound);
          if (sound.kind === 'vowel') stressed = false;
        }
        // A modifier such as ʲ or the non-syllabic arch is drawn together with its sound.
        else if (last?.word === index && /[ʲʰʷ̯]/u.test(character)) last.symbol += character;
      }
    }
    result.push({ symbol: '', word: index, kind: 'pause', formants: [], length: index === words.length - 1 ? 3 : 0.45, voiced: false, stressed: false });
  });
  return result;
}
