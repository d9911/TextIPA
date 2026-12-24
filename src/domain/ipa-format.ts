import type { Dialect, Language } from '../types/domain.ts';

/** eSpeak voice for the chosen pronunciation. */
export function espeakVoice(language: Language, dialect: Dialect): string {
  return language === 'en' ? (dialect === 'en-US' ? 'en-us' : 'en-gb') : language;
}
function spanishToken(token: string): string {
  token = token.replace(/ˌ/g, '').replace(/ɛ/g, 'e').replace(/ɪ/g, 'i').replace(/ʊ/g, 'u').replace(/ʎ/g, 'ʝ').replace(/g/g, 'ɡ').replace(/uˈe/g, 'wˈe');
  const vowels = 'aeiouəɑ';
  const onsets = new Set(['pɾ', 'bɾ', 'βɾ', 'tɾ', 'dɾ', 'ðɾ', 'kɾ', 'ɡɾ', 'ɣɾ', 'fɾ', 'pl', 'bl', 'βl', 'kl', 'ɡl', 'ɣl', 'fl', 'tʃ']);
  while (token.includes('ˈ')) {
    const pos = token.indexOf('ˈ');
    const bare = token.slice(0, pos) + token.slice(pos + 1);
    let start = pos;
    while (start > 0 && !vowels.includes(bare[start - 1]!)) start--;
    const cluster = bare.slice(start, pos);
    let next = 0;
    if (start !== 0) {
      const glide = /[jw]$/.test(cluster) ? cluster.slice(-1) : '';
      const root = glide ? cluster.slice(0, -1) : cluster;
      const onset = onsets.has(root.slice(-2)) ? root.slice(-2) : root.slice(-1);
      next = pos - onset.length - glide.length;
    }
    token = bare.slice(0, next) + '§' + bare.slice(next);
  }
  return token
    .replace(/§/g, 'ˈ')
    .replace(/tʃ/g, 't͡ʃ')
    .replace(/([aeou])i(?![aeiou])/g, '$1i̯')
    .replace(/([aeio])u(?![aeiou])/g, '$1u̯');
}
export function normalizeIpa(raw: string, language: Language, dialect: Dialect): string {
  let value = raw
    .replace(/[​-‍﻿]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (language === 'es') {
    value = value.split(' ').map(spanishToken).join(' ');
    if (dialect === 'es-419') value = value.replace(/θ/g, 's');
  }
  return '[' + value + ']';
}
