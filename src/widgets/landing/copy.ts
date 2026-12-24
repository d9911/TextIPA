import type { Language } from '../../types/domain.ts';

export const landingCopy: Record<
  Language,
  { title: string; story: string; create: string; rehearse: string; hint: string; pause: string; resume: string; skip: string; language: string }
> = {
  en: {
    title: 'Sound first, then record',
    story: 'Paste a script and see how every word sounds in Spanish, English or Russian. Then rehearse it phrase by phrase, pauses included.',
    create: 'Paste your text',
    rehearse: 'Rehearse the example',
    hint: 'Press a word to hear it',
    pause: 'Pause the movement',
    resume: 'Resume the movement',
    skip: 'Skip to your scripts',
    language: 'Language of the phrase',
  },
  ru: {
    title: 'Сначала звук, потом запись',
    story: 'Вставьте текст и посмотрите, как звучит каждое слово на испанском, английском или русском. Потом отрепетируйте его по фразам, вместе с паузами.',
    create: 'Вставить свой текст',
    rehearse: 'Репетировать на примере',
    hint: 'Нажмите на слово, чтобы услышать его',
    pause: 'Остановить движение',
    resume: 'Продолжить движение',
    skip: 'Перейти к текстам',
    language: 'Язык фразы',
  },
  es: {
    title: 'Primero el sonido, luego la grabación',
    story: 'Pega un guion y mira cómo suena cada palabra en español, inglés o ruso. Después ensáyalo frase por frase, con sus pausas.',
    create: 'Pegar tu texto',
    rehearse: 'Ensayar con el ejemplo',
    hint: 'Pulsa una palabra para oírla',
    pause: 'Detener el movimiento',
    resume: 'Reanudar el movimiento',
    skip: 'Ir a tus guiones',
    language: 'Idioma de la frase',
  },
};
