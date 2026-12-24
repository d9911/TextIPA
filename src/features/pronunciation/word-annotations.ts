import type { Dialect, Language, WordIpa } from '../../types/domain.ts';
import { requestIpa } from '../../infrastructure/ipa-engine.ts';
import { ipaWords, validateWordIpa } from '../../domain/word-ipa.ts';

/** Generate isolated-word annotations without replacing the existing sentence transcription. */
export async function requestWordAnnotations(text: string, language: Language, dialect: Dialect): Promise<WordIpa[]> {
  const words = ipaWords(text);
  const unique = [...new Set(words)];
  const result = new Map<string, string>();
  for (let at = 0; at < unique.length; at += 40) {
    const batch = unique.slice(at, at + 40);
    const ipa = await requestIpa({ texts: batch, language, dialect });
    if (ipa.some((value) => !value.trim())) throw new Error('ENGINE_FAILED');
    batch.forEach((word, index) => result.set(word, ipa[index]!));
  }
  return validateWordIpa(
    words.map((word) => ({ word, ipa: result.get(word)! })),
    text,
  );
}
