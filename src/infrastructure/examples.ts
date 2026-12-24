import hello from '/examples/hello-multilingual.json?raw';
import kolobok from '/examples/kolobok-es-ru.json?raw';
import type { ExampleFile } from '../types/api.ts';
import { isLocalServer } from './ipa-engine.ts';

const bundled = new Map([
  ['hello-multilingual.json', hello],
  ['kolobok-es-ru.json', kolobok],
]);

/** `make` also lists personal files from examples/; a published site has only the public ones. */
export async function listExampleFiles(signal: AbortSignal): Promise<ExampleFile[]> {
  if (isLocalServer()) {
    try {
      const response = await fetch('/api/examples', { signal });
      if (response.ok) return (await response.json()) as ExampleFile[];
    } catch (error) {
      if (signal.aborted) throw error;
    }
  }
  return [...bundled].map(([name, text]) => ({ name, size: text.length }));
}
export async function readExampleFile(name: string, signal: AbortSignal): Promise<string> {
  const text = bundled.get(name);
  if (text !== undefined) return text;
  const response = await fetch('/api/examples/file?name=' + encodeURIComponent(name), { signal });
  if (!response.ok) throw new Error('INVALID_FILE');
  return response.text();
}
