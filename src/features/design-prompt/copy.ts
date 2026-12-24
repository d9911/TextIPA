import design from './design.md?raw';

export async function copyDesignPrompt(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(design);
    return true;
  } catch {
    return false;
  }
}
