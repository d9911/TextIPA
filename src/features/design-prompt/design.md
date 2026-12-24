# Design: a voice you can see

Apply this design to the interface I describe next. If I have not described one yet, ask me what to build. Keep the existing behaviour and texts of the project; change only the presentation. Source: https://d9911.github.io/TextIPA/

## Idea

A calm, clean product page with one living thing in it: a spectrogram of a real phrase that runs along the bottom of the first screen from edge to edge. A butter-yellow playhead stands still, the sounds pass under it, and the word that is being read is marked in the card above with the same yellow, like a highlighter on a script. Replace speech with the raw material of your own subject: the picture must be made from real content, not from decoration.

## Colours

| Name    | Light     | Dark      | Use                                        |
| ------- | --------- | --------- | ------------------------------------------ |
| page    | `#f6f9f3` | `#0d1813` | background                                 |
| surface | `#ffffff` | `#15231c` | cards, fields                              |
| ink     | `#12241a` | `#eef4ec` | text                                       |
| muted   | `#55685c` | `#a5b8ab` | secondary text                             |
| line    | `#d8e2d6` | `#2c4036` | borders                                    |
| green   | `#0b6b3f` | `#8fdcae` | the only brand colour: buttons, links, IPA |
| marker  | `#f6d34a` | `#f6d34a` | only for "being read now"                  |

The spectrogram goes from transparent mint through green to the marker yellow at the loudest points. The part after the playhead has 38% opacity.

## Typography

- Yeseva One for the page title, script titles and dialog titles. It is round and cheerful and has Latin and Cyrillic.
- Onest for everything else, 400 to 650.
- Charis for phonetic signs only.
- Title `clamp(2.6rem, 5.6vw, 5rem)`, line height 1.02. Body 1.125rem. The smallest text is 12px. Sentence case, no capitals for labels.

## Layout

- First screen: the title, a short story and two buttons on the left; a white card with the live phrase on the right; the spectrogram under both, 300px high, with the sound signs along its lower edge.
- Content is up to 1320px wide, the spectrogram is as wide as the window.
- Below: the working tool itself, not a list of features.
- Corners: 10px for controls, 16px for cards. One thin border, one soft shadow.

## Motion

- The spectrogram moves at 84px a second, stops off the screen, can be dragged and has a visible pause button. Reduced motion shows a still picture.
- Pressing a word moves the picture to it and reads it aloud. Nothing else moves by itself.

## Accessibility

- Text contrast of at least 4.5:1 in both themes, targets of 44px, visible focus.
- The picture is hidden from assistive technology, because the same phrase is written in the card.
