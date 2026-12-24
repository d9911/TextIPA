import { listExampleFiles, readExampleFile } from '../../infrastructure/examples.ts';
import type { Copy } from '../../i18n/locales.ts';
import { button, dialog, element } from '../../shared/ui/controls.ts';

export function showExamples(copy: Copy, importFiles: (files: File[]) => void, error: (error: unknown) => void): void {
  const view = dialog(copy.examples, copy.close);
  view.dialog.classList.add('examples-dialog');
  const status = element('p', 'muted', copy.loading);
  const list = element('div', 'example-list');
  view.body.append(element('p', 'muted', copy.examplesHint), status, list);
  view.dialog.showModal();
  const controller = new AbortController();
  view.dialog.addEventListener('close', () => controller.abort());
  void listExampleFiles(controller.signal)
    .then((files) => {
      status.textContent = files.length ? '' : copy.examplesEmpty;
      status.hidden = files.length > 0;
      for (const file of files) {
        const entry = button(
          '',
          () => {
            entry.disabled = true;
            void readExampleFile(file.name, controller.signal)
              .then((text) => {
                view.dialog.close();
                importFiles([new File([text], file.name, { type: file.name.endsWith('.json') ? 'application/json' : 'text/plain' })]);
              })
              .catch((reason) => {
                if (!controller.signal.aborted) {
                  entry.disabled = false;
                  error(reason);
                }
              });
          },
          'example-entry',
          copy.openFile + ': ' + file.name,
        );
        entry.append(element('strong', '', file.name), element('span', 'muted small', file.name.split('.').pop()!.toUpperCase()), element('span', '', '↑'));
        list.append(entry);
      }
    })
    .catch((reason) => {
      if (!controller.signal.aborted) {
        status.textContent = copy.error;
        error(reason);
      }
    });
}
