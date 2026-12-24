# eSpeak NG for the browser

- `espeak-ng.js`: eSpeak NG compiled to JavaScript and WebAssembly, from the npm package [`@echogarden/espeak-ng-emscripten` 0.3.5](https://www.npmjs.com/package/@echogarden/espeak-ng-emscripten). The only change is the list of data files.
- `espeak-ng.data`: phonemes, Spanish and English from the same package. The other languages were removed to keep the download small.
- `ru_dict.gz`: the Russian dictionary from the same package, downloaded only when Russian IPA is needed.
- `worker.js`: runs the program in a separate worker and exchanges only text with the page.

eSpeak NG is a separate program under the GNU GPL v3 or later, see `COPYING`. Source code: <https://github.com/espeak-ng/espeak-ng>, build scripts: <https://github.com/echogarden-project/espeak-ng-emscripten>.
