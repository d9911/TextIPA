import { spawn } from 'node:child_process';
import { espeakVoice, normalizeIpa } from '../../domain/ipa-format.ts';
import type { Dialect, Language } from '../../types/domain.ts';
export function runEspeak(args: string[], text = ''): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.env.ESPEAK_BIN || 'espeak-ng', args, { stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
    let output = '';
    let settled = false;
    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (error) reject(error);
      else resolve(output.trim());
    };
    const timer = setTimeout(() => {
      child.kill();
      finish(new Error('ENGINE_TIMEOUT'));
    }, 4000);
    child.stdout.on('data', (chunk: Buffer) => {
      output += chunk.toString('utf8');
      if (output.length > 20000) {
        child.kill();
        finish(new Error('ENGINE_OUTPUT_LIMIT'));
      }
    });
    child.stdin.on('error', () => {});
    child.on('error', () => finish(new Error('ENGINE_MISSING')));
    child.on('close', (code) => finish(code === 0 ? undefined : new Error('ENGINE_FAILED')));
    // eSpeak's stdin reader needs a final line terminator, including for a single word.
    child.stdin.end(text.endsWith('\n') ? text : text + '\n');
  });
}
export async function generateIpa(texts: string[], language: Language, dialect: Dialect): Promise<string[]> {
  const voice = espeakVoice(language, dialect);
  const result: string[] = [];
  const start = Date.now();
  for (const text of texts) {
    if (Date.now() - start > 30000) throw new Error('ENGINE_TIMEOUT');
    result.push(normalizeIpa(await runEspeak(['-q', '--ipa=3', '-v', voice, '--stdin'], text), language, dialect));
  }
  return result;
}
