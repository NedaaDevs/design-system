# Right to left and Arabic

Every screen is drawn for both directions. The direction comes from `dir` on
the root, set from the language; nothing below it sets `dir` again.

## Layout

1. Use logical properties only: `margin-inline-start`, `padding-inline`,
   `inset-inline-end`, `text-align: start`. Never left or right.
2. The order of a row follows the reading direction. Do not reverse it by hand.
3. An icon that points the way (back, next, an arrow in a link) flips in right
   to left. Give it the class `nedaa-directional`.
4. An icon that shows a thing (a clock, a moon, a play mark) does not flip.
5. A gradient that follows the reading direction uses
   `--nedaa-reading-angle`: 90deg left to right, 270deg right to left.

## Arabic type

1. The family is Plex Sans Arabic. It carries Latin glyphs, so mixed text
   needs no second family.
2. Letter spacing is always 0. Any tracking pulls connected letters apart.
3. Line heights never fall under 1.3 for display roles and 1.5 for body,
   label and helper. The tokens use `max(px, em)`, so the floor holds at any
   size.
4. Fully vowelled text, such as athkar, takes a line height of 1.85.
5. No italic and no capitals: Arabic has neither. Emphasis is weight.

## Quran text

Quran text is never set in Plex. It takes the Quran text font the app ships
with, with the credit that font requires. This system does not choose that
font; `font.quran` in `tokens/script/arabic.tokens.json` is left empty on
purpose.

## Mixed text

1. A Latin word or a number inside an Arabic sentence is wrapped in an
   element with its own `dir="ltr"` or `<bdi>`, so its punctuation stays put.
2. An Arabic sentence uses Arabic punctuation: «،» and «؟».
3. Numbers are written in Western digits.
4. A time keeps its own order: `5:12` reads the same in both directions.

## Writing Arabic

Arabic copy is written for an Arabic reader, not translated from English. It
addresses the reader in the singular masculine. It says what the thing is in
the product, in the words a person would say it.
