import { soundsOf, type Sound } from '../../domain/speech-picture.ts';
import { element } from '../../shared/ui/controls.ts';

const rows = 120;
const topFrequency = 5400;
const columnsPerSound = 26;
const pixelsPerColumn = 2.3;
const speed = 84;
const playheadAt = (width: number) => (width > 900 ? 0.63 : 0.5);

interface Strip {
  image: HTMLCanvasElement;
  marks: { x: number; sound: Sound }[];
  words: number[];
  width: number;
}
type Stop = readonly [level: number, red: number, green: number, blue: number, alpha: number];
const palettes: Record<'light' | 'dark', readonly Stop[]> = {
  light: [
    [0, 205, 236, 210, 0],
    [0.18, 190, 230, 200, 0.55],
    [0.45, 84, 188, 122, 0.85],
    [0.72, 11, 122, 71, 0.95],
    [0.84, 104, 164, 60, 1],
    [1, 246, 211, 74, 1],
  ],
  dark: [
    [0, 20, 60, 42, 0],
    [0.18, 20, 78, 53, 0.6],
    [0.45, 18, 128, 80, 0.85],
    [0.75, 74, 196, 125, 0.95],
    [1, 250, 224, 120, 1],
  ],
};
const height = (frequency: number) => rows * (1 - Math.min(1, frequency / topFrequency) ** 0.62);

function colourTable(stops: readonly Stop[]): Uint8ClampedArray {
  const table = new Uint8ClampedArray(256 * 4);
  for (let i = 0; i < 256; i++) {
    const level = i / 255;
    const next = Math.max(
      1,
      stops.findIndex((stop) => stop[0] >= level),
    );
    const from = stops[next - 1]!;
    const to = stops[next]!;
    const part = (level - from[0]) / (to[0] - from[0]);
    for (let c = 0; c < 3; c++) table[i * 4 + c] = from[c + 1]! + (to[c + 1]! - from[c + 1]!) * part;
    table[i * 4 + 3] = 255 * (from[4] + (to[4] - from[4]) * part);
  }
  return table;
}
/** Repeatable noise: the picture of one phrase is always the same. */
function noise(x: number, y: number): number {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return value - Math.floor(value);
}
function draw(words: readonly string[], theme: 'light' | 'dark'): Strip {
  const sounds = soundsOf(words);
  const starts: number[] = [];
  let columns = 0;
  for (const sound of sounds) {
    starts.push(columns);
    columns += Math.round(sound.length * columnsPerSound);
  }
  const image = element('canvas');
  image.width = columns;
  image.height = rows;
  const context = image.getContext('2d')!;
  const pixels = context.createImageData(columns, rows);
  const colours = colourTable(palettes[theme]);
  sounds.forEach((sound, index) => {
    const start = starts[index]!;
    const size = (starts[index + 1] ?? columns) - start;
    const previous = sounds[index - 1];
    const next = sounds[index + 1];
    for (let column = 0; column < size; column++) {
      const part = (column + 0.5) / size;
      const x = start + column;
      // Neighbouring voiced sounds flow into each other, as they do in speech.
      const neighbour = part < 0.5 ? previous : next;
      const blend =
        neighbour?.voiced && sound.voiced && neighbour.formants.length === 3 && sound.formants.length === 3
          ? Math.max(0, Math.abs(part - 0.5) - 0.18) / 0.64
          : 0;
      const edge = Math.min(1, Math.min(part, 1 - part) * 7);
      const swell = 0.75 + 0.25 * Math.sin(Math.PI * part);
      const pulse = sound.voiced ? 0.74 + 0.26 * Math.cos((x * Math.PI * 2) / 4.5) : 1;
      for (let row = 0; row < rows; row++) {
        let energy = 0;
        if (sound.kind === 'vowel' || sound.kind === 'sonorant') {
          const strength = sound.kind === 'vowel' ? (sound.stressed ? 1.12 : 0.86) : 0.55;
          sound.formants.forEach((formant, band) => {
            const centre = height(formant + ((neighbour?.formants[band] ?? formant) - formant) * blend);
            const spread = 5.2 + band * 1.1;
            energy += [1, 0.82, 0.5][band]! * Math.exp(-(((row - centre) / spread) ** 2));
          });
          energy *= strength * swell * pulse * (neighbour?.voiced ? 1 : edge);
        } else if (sound.kind === 'fricative') {
          for (const formant of sound.formants) energy += 0.62 * Math.exp(-(((row - height(formant)) / 11) ** 2));
          energy *= (0.45 + 0.75 * noise(x, row)) * edge;
          if (sound.voiced) energy += 0.4 * Math.exp(-(((row - height(220)) / 5) ** 2)) * pulse;
        } else if (sound.kind === 'stop' && part > 0.55) {
          const burst = Math.exp(-((part - 0.62) * 9));
          energy = (0.25 + 0.6 * Math.exp(-(((row - height(sound.formants[0]!)) / 16) ** 2))) * burst * (0.5 + 0.6 * noise(x, row));
        } else if (sound.kind === 'stop' && sound.voiced) energy = 0.42 * Math.exp(-(((row - height(200)) / 4) ** 2)) * pulse;
        const colour = Math.min(255, Math.max(0, Math.round(energy * (0.9 + 0.16 * noise(row, x)) * 262))) * 4;
        const at = (row * columns + x) * 4;
        for (let c = 0; c < 4; c++) pixels.data[at + c] = colours[colour + c]!;
      }
    }
  });
  context.putImageData(pixels, 0, 0);
  const wordStarts: number[] = [];
  sounds.forEach((sound, index) => (wordStarts[sound.word] ??= starts[index]! * pixelsPerColumn));
  return {
    image,
    words: wordStarts,
    width: columns * pixelsPerColumn,
    marks: sounds.flatMap((sound, index) => (sound.symbol ? [{ sound, x: (starts[index]! + (sound.length * columnsPerSound) / 2) * pixelsPerColumn }] : [])),
  };
}

export interface Spectrogram {
  element: HTMLCanvasElement;
  show: (words: readonly string[], theme: 'light' | 'dark') => void;
  seek: (word: number) => void;
  /** Stops or resumes the movement; returns whether it is paused now. */
  toggle: () => boolean;
}
/** The phrase runs under a fixed playhead; `reached` reports the word that is being passed. */
export function spectrogram(reached: (word: number) => void): Spectrogram {
  const canvas = element('canvas', 'spectrogram');
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d')!;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let strip: Strip | undefined;
  let position = 0;
  let word = -1;
  let before = 0;
  let frame = 0;
  let visible = false;
  let paused = false;
  let dragFrom: number | undefined;

  const paint = () => {
    const width = canvas.clientWidth;
    const tall = canvas.clientHeight;
    if (!strip || !width) return;
    const ratio = Math.min(2, devicePixelRatio);
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(tall * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(tall * ratio);
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, tall);
    const style = getComputedStyle(canvas);
    const playhead = Math.round(width * playheadAt(width));
    const base = tall - 46;
    let left = playhead - position;
    while (left > 0) left -= strip.width;
    context.textAlign = 'center';
    for (const [from, to, alpha] of [
      [0, playhead, 1],
      [playhead, width, 0.38],
    ] as const) {
      context.save();
      context.beginPath();
      context.rect(from, 0, to - from, tall);
      context.clip();
      context.globalAlpha = alpha;
      for (let x = left; x < width; x += strip.width) context.drawImage(strip.image, x, 0, strip.width, base);
      context.restore();
    }
    context.font = "21px 'Charis', serif";
    for (let start = left; start < width; start += strip.width)
      for (const { x, sound } of strip.marks) {
        const at = start + x;
        if (at < -30 || at > width + 30) continue;
        context.fillStyle = at > playhead ? style.getPropertyValue('--muted') : style.getPropertyValue('--ink');
        context.fillText((sound.stressed && sound.kind === 'vowel' ? 'ˈ' : '') + sound.symbol, at, tall - 16);
      }
    context.fillStyle = style.getPropertyValue('--marker');
    context.fillRect(playhead - 1.5, 0, 3, tall - 40);
    context.beginPath();
    context.arc(playhead, tall - 40, 7, 0, Math.PI * 2);
    context.fill();
  };
  const report = () => {
    if (!strip) return;
    const passed = strip.words.findLastIndex((start) => start <= position);
    if (passed !== word) reached((word = passed));
  };
  const step = (now: number) => {
    frame = 0;
    if (strip && dragFrom === undefined) position = (position + (Math.min(60, now - before) / 1000) * speed) % strip.width;
    before = now;
    report();
    paint();
    run();
  };
  const run = () => {
    if (!frame && visible && !paused && !calm.matches && !document.hidden) frame = requestAnimationFrame(step);
  };
  const refresh = () => {
    report();
    paint();
    run();
  };
  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    before = performance.now();
    if (visible) refresh();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }).observe(canvas);
  new ResizeObserver(paint).observe(canvas);
  document.addEventListener('visibilitychange', () => {
    before = performance.now();
    run();
  });
  calm.addEventListener('change', run);
  void document.fonts.load("21px 'Charis'").then(paint);
  canvas.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button) return;
    dragFrom = event.clientX;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (dragFrom === undefined || !strip) return;
    position = (((position + dragFrom - event.clientX) % strip.width) + strip.width) % strip.width;
    dragFrom = event.clientX;
    refresh();
  });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => (dragFrom = undefined));
  return {
    element: canvas,
    show(words, theme) {
      strip = draw(words, theme);
      position = Math.min(position, strip.width - 1);
      word = -1;
      refresh();
    },
    toggle() {
      paused = !paused;
      before = performance.now();
      if (paused) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else run();
      return paused;
    },
    seek(target) {
      position = strip?.words[target] ?? 0;
      refresh();
    },
  };
}
