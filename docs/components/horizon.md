# Horizon

The first screen of a website page: one headline and one action on the sky,
over the skyline. Awaits the owner's approval.

## When to use

- The first screen of the home page.
- The last screen, as the closing call to act.

## When not to use

- Inside the app.
- More than twice on a page.

## Anatomy

1. Screen: `nedaa-screen nedaa-horizon`, as tall as the window.
2. Copy: `nedaa-horizon__copy`, at the inline start, at mid height.
3. Headline: `nedaa-horizon__headline`, `page-display` type, two short lines.
4. Row: `nedaa-horizon__row`, one primary button and a short line of facts.
5. Facts: `nedaa-horizon__facts`, `label` size, `ink-muted-on-sky`.
6. [Skyline](skyline.md) at the foot, and stars at night.

## Variants

One. The closing screen may put two outline buttons beside the primary one.

## Behaviour

The headline grows with the window from `display` (40px) to `page-display`
(96px). The copy keeps clear of the skyline.

## Accessibility

- The headline is the page's `h1` on the first screen and an `h2` on the last.
- The skyline and stars are decoration: `aria-hidden="true"`.
- Text sits on the sky, so the page takes `data-sky="wide"`.

## Direction

The copy follows the reading direction. The skyline is a picture and does not
flip.

## Content

- Headline: two short lines.
- Facts: three or four words or pairs, set apart by middle dots.

## Tokens

`horizon.headline-*`, `horizon.max-width`, `horizon.row-gap`,
`horizon.row-gap-block`, `horizon.facts-*`.
