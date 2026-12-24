import type { Language } from '../types/domain.ts';

const copy = {
  ru: {
    offline: 'Без подключения: тексты доступны. Новая IPA доступна для языков, которые уже загружались.',
    update: 'Есть обновление приложения. Закройте все окна Text IPA и откройте снова.',
    failed: 'Офлайн-режим не подготовлен. Перезагрузите страницу, когда будет соединение.',
  },
  en: {
    offline: 'Offline: your texts are available. New IPA works for languages already used on this device.',
    update: 'An app update is ready. Close all Text IPA windows and reopen.',
    failed: 'Offline mode is not ready. Reload the page when you are online.',
  },
  es: {
    offline: 'Sin conexión: tus textos están disponibles. La nueva IPA funciona con los idiomas ya usados en este dispositivo.',
    update: 'Hay una actualización. Cierra todas las ventanas de Text IPA y vuelve a abrir.',
    failed: 'El modo sin conexión no está preparado. Recarga la página cuando tengas conexión.',
  },
};

export function setupPwa(locale: () => Language, notify: (message: string) => void): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  window.addEventListener('offline', () => notify(copy[locale()].offline));
  if (!navigator.onLine) notify(copy[locale()].offline);
  void navigator.serviceWorker
    .register('sw.js', { updateViaCache: 'none' })
    .then((registration) => {
      const updated = () => {
        if (registration.waiting && navigator.serviceWorker.controller) notify(copy[locale()].update);
      };
      updated();
      registration.addEventListener('updatefound', () => {
        registration.installing?.addEventListener('statechange', updated);
      });
      // Keep an edited script intact: updates activate after all app windows close.
      window.addEventListener('focus', () => {
        void registration.update().catch(() => {});
      });
    })
    .catch(() => notify(copy[locale()].failed));
}
