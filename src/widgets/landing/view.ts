import type { Dialect, Language, Project, Settings } from '../../types/domain.ts';
import { phraseVersion } from '../../domain/columns.ts';
import { displayWordIpa } from '../../domain/word-ipa.ts';
import { spectrogram } from '../../features/spectrogram/view.ts';
import { button, element } from '../../shared/ui/controls.ts';
import { landingCopy } from './copy.ts';

interface LandingOptions {
  example: Project;
  create: () => void;
  rehearse: () => void;
  skip: () => void;
  speak: (text: string, language: Language, dialect: Dialect) => void;
}
const languages: Record<Language, { name: string; dialect: Dialect }> = {
  es: { name: 'Español', dialect: 'es-ES' },
  en: { name: 'English', dialect: 'en-GB' },
  ru: { name: 'Русский', dialect: 'ru-RU' },
};
/** The fourth phrase of the tale is short and has varied sounds in all three languages. */
const phraseIndex = 3;

/** Built once: the page is rendered again after every change of settings, and the picture must not start over. */
export function landingView(options: LandingOptions): { element: HTMLElement; update: (locale: Language, theme: Settings['theme']) => void } {
  const root = element('section', 'landing');
  root.setAttribute('aria-labelledby', 'landing-title');
  const title = element('h1', 'landing-title');
  title.id = 'landing-title';
  const story = element('p', 'landing-story');
  const create = button('', options.create, 'button primary');
  const rehearse = button('', options.rehearse, 'button');
  const actions = element('div', 'landing-actions');
  actions.append(create, rehearse);
  const text = element('div', 'landing-text');
  text.append(title, story, actions);

  const choice = element('div', 'landing-languages');
  choice.setAttribute('role', 'group');
  const phrase = element('p', 'landing-phrase');
  const hint = element('p', 'landing-hint');
  const demo = element('div', 'landing-demo');
  let copy = landingCopy.en;
  let paused = false;
  const motion = button(
    '',
    () => {
      paused = picture.toggle();
      nameMotion();
    },
    'landing-motion',
  );
  const nameMotion = () => {
    motion.textContent = paused ? copy.resume : copy.pause;
    motion.setAttribute('aria-label', motion.textContent);
  };
  const foot = element('div', 'landing-foot');
  foot.append(hint, motion);
  demo.append(choice, phrase, foot);
  const skip = button('', options.skip, 'landing-skip');
  const picture = spectrogram((word) => {
    [...phrase.children].forEach((item, index) => item.classList.toggle('is-read', index === word));
  });
  const inner = element('div', 'landing-inner');
  inner.append(text, demo);
  root.append(skip, picture.element, inner);

  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  let language: Language = 'es';
  let theme: Settings['theme'] = 'system';
  let shown = '';
  const show = () => {
    const dark = theme === 'dark' || (theme === 'system' && systemDark.matches);
    const key = language + dark;
    if (key === shown) return;
    shown = key;
    const { dialect } = languages[language];
    const annotations = displayWordIpa(phraseVersion(options.example, options.example.phrases[phraseIndex]!, language)) ?? [];
    phrase.lang = language;
    phrase.replaceChildren(
      ...annotations.map(({ word, ipa }, index) => {
        const item = button(
          '',
          () => {
            picture.seek(index);
            options.speak(word, language, dialect);
          },
          'landing-word',
          word,
        );
        const sound = element('span', 'landing-ipa', ipa.replace(/[[\]]/g, ''));
        sound.lang = 'und-fonipa';
        item.append(sound, element('span', '', word));
        return item;
      }),
    );
    for (const item of choice.querySelectorAll('button')) item.setAttribute('aria-pressed', String(item.dataset.language === language));
    picture.show(
      annotations.map(({ ipa }) => ipa),
      dark ? 'dark' : 'light',
    );
  };
  for (const code of Object.keys(languages) as Language[]) {
    const item = button(
      languages[code].name,
      () => {
        language = code;
        show();
        picture.seek(0);
      },
      'landing-language',
    );
    item.dataset.language = code;
    item.lang = code;
    choice.append(item);
  }
  systemDark.addEventListener('change', show);
  return {
    element: root,
    update(locale, nextTheme) {
      copy = landingCopy[locale];
      nameMotion();
      title.textContent = copy.title;
      story.textContent = copy.story;
      for (const [control, label] of [
        [skip, copy.skip],
        [create, copy.create],
        [rehearse, copy.rehearse],
      ] as const) {
        control.textContent = label;
        control.setAttribute('aria-label', label);
      }
      hint.textContent = copy.hint;
      choice.setAttribute('aria-label', copy.language);
      theme = nextTheme;
      show();
    },
  };
}
