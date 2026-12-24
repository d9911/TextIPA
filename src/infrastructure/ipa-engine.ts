import { espeakVoice, normalizeIpa } from '../domain/ipa-format.ts';
import type { HealthResponse, IpaRequest, IpaResponse } from '../types/api.ts';

type Answer = { id: number; ipa?: string[]; error?: string };
const waiting = new Map<number, { resolve: (ipa: string[]) => void; reject: (error: Error) => void }>();
const timeoutMs = 90000;
let worker: Worker | undefined;
let lastId = 0;
let useServer = false;

/** The desktop eSpeak behind `make` goes first; everywhere else the browser runs its own copy. */
export async function detectEngine(): Promise<boolean> {
  if (isLocalServer()) {
    try {
      const response = await fetch('/api/health', { signal: AbortSignal.timeout(10000) });
      useServer = response.ok && ((await response.json()) as HealthResponse).engineAvailable === true;
    } catch {
      useServer = false;
    }
  }
  return useServer || (location.protocol.startsWith('http') && typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined');
}
export function isLocalServer(): boolean {
  return location.protocol === 'http:' && /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
}
export async function requestIpa(input: IpaRequest): Promise<string[]> {
  const ipa = useServer ? await askServer(input) : await askWorker(input);
  if (!Array.isArray(ipa) || ipa.length !== input.texts.length || ipa.some((value) => typeof value !== 'string')) throw new Error('ENGINE_FAILED');
  return ipa;
}
async function askServer(input: IpaRequest): Promise<string[] | undefined> {
  const response = await fetch('/api/ipa', {
    signal: AbortSignal.timeout(45000),
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const data = (await response.json()) as IpaResponse;
  if (!response.ok) throw new Error(data.error ?? 'ENGINE_FAILED');
  return data.ipa;
}
function failAll(code: string): void {
  worker?.terminate();
  worker = undefined;
  for (const { reject } of waiting.values()) reject(new Error(code));
  waiting.clear();
}
function engine(): Worker {
  if (worker) return worker;
  worker = new Worker(new URL('src/public/espeak/worker.js', document.baseURI), { type: 'module' });
  worker.addEventListener('message', ({ data }: MessageEvent<Answer>) => {
    const request = waiting.get(data.id);
    waiting.delete(data.id);
    if (data.ipa) request?.resolve(data.ipa);
    else request?.reject(new Error(data.error ?? 'ENGINE_FAILED'));
  });
  worker.addEventListener('error', () => failAll('ENGINE_MISSING'));
  return worker;
}
async function askWorker({ texts, language, dialect }: IpaRequest): Promise<string[]> {
  const id = ++lastId;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const raw = await new Promise<string[]>((resolve, reject) => {
      waiting.set(id, { resolve, reject });
      timer = setTimeout(() => failAll('ENGINE_TIMEOUT'), timeoutMs);
      engine().postMessage({ id, voice: espeakVoice(language, dialect), texts });
    });
    return raw.map((value) => normalizeIpa(value, language, dialect));
  } finally {
    clearTimeout(timer);
  }
}
