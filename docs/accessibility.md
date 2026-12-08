# Accessibility

These are rules, not goals. `scripts/check-contrast.mjs` tests the colour
rules on every build of the tokens; the rest are checked by hand.

## Contrast

1. Text is at least 4.5:1 against every colour behind it, including the
   lightest and darkest points of each sky it can sit on.
2. A control's edge, a button's fill and the focus ring are at least 3:1
   against what is around them.
3. Glass is measured as it renders: the surface composited over each sky
   sample, then the text over that.
4. A role sits only on the grounds [foundations.md](foundations.md) lists for
   it. A new pairing is added to the check before it ships.
5. A failing pair is fixed or listed; the thresholds are never lowered.

## Targets

Every control is at least 44px in both directions (`size.target`), even when
it looks smaller. A link in a sentence is the one exception: it takes the line
it sits on.

## Focus

Every control shows a ring when it has keyboard focus: `color.focus`,
`size.focus-width` wide, drawn outside the control so it never covers
its label. The ring appears only for
keyboard focus (`:focus-visible`), never on a tap. Nothing removes it.

## Motion

Transitions run only when the reader has not asked for less motion. With less
motion, nothing slides, scales or crossfades skies; a change happens at once or
fades in `motion.reduced-fade`.

## Meaning

1. Colour is never the only sign of a state. A word or a glyph goes with it.
2. An icon that acts alone has an accessible name that says what it does.
3. Headings follow the page's outline, one level at a time.
4. Every page has a link to skip to its main content.
5. Text resizes with the reader's setting: sizes are in rem.
