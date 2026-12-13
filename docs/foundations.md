# Foundations

Every value here is a token in `tokens/`. Use the semantic name in code
(`--nedaa-color-ink`), never the primitive under it. Exact values for each
theme are in `dist/theme/<theme>.json` after a build.

## Themes

| Theme | Use |
| --- | --- |
| `light` | Day; the default. |
| `dark` | Night. |

Set the theme with `data-theme` on the root element. Set the hour with
`data-phase`: `plain` (no attribute), `dawn`, `asr` or `maghrib`.

Every day sky is opaque: a vertical base gradient, the horizon's light low on
the inline start, and the edge wash. Dawn runs cool to a faint peach, Asr is
blue with a gold light, Maghrib runs violet to rose to peach. At night, Dawn
fades to a faint lilac, Asr has a faint gold light low down, and every sky
has the moon's light.

The sky is fixed to the viewport and the page scrolls over it. A full-page
capture shows the sky in the first viewport only; this is expected.

Where these values differ from the app, the change and its reason are in
[differences-from-app.md](differences-from-app.md).

### Wide sky

`data-sky="wide"` swaps the day sky for one without its edge wash. Use it when
text sits on the sky at wide page widths: there the wash takes text under 4.5:1
at the top corners. The night sky has no wash, so in `dark` the wide sky is the
same as the default. The wide sky awaits approval; see
[awaiting-approval.md](awaiting-approval.md).

## Colour

Each role names a job, not a colour. The value changes with the theme; the job
does not.

### Grounds

| Role | Job |
| --- | --- |
| `sky.plain`, `sky.dawn`, `sky.asr`, `sky.maghrib` | The ground of a screen. Read through `--nedaa-sky`, which follows `data-phase` and `data-sky`. |
| `sky.wide.*` | The same four skies for wide pages with text on the sky. |
| `skyline` | The flat skyline drawn at the foot of the page sky. |
| `ground` | The opaque colour under the sky. Never the visible background on its own. |
| `surface` | A resting card or list group: glass over the sky. |
| `surface-quiet` | A thinner card, for a list of equal items. |
| `surface-float` | A bar, toast, floating control or sheet header. |
| `surface-raised` | An opaque sheet or bar. |
| `surface-field` | An input's fill. |

### Text and where it may sit

The contrast check (`scripts/check-contrast.mjs`) tests exactly these pairs,
against every colour each sky can show.

| Role | May sit on | Minimum |
| --- | --- | --- |
| `ink` | the sky; any surface | 4.5:1 |
| `ink-muted` | `surface`, `surface-float`, `surface-raised` | 4.5:1 |
| `ink-muted-on-sky` | the sky; `surface-quiet` | 4.5:1 |
| `accent-text` | the sky; any surface | 4.5:1 |
| `accent-text` | `accent-soft` (selected prayer rows) | 4.5:1 |
| `ink-on-accent` | `accent` | 4.5:1 |
| `danger` | `surface` | 4.5:1 |
| `success` | `surface`, `surface-float`, `surface-raised`, and its `success-tint` tile over them | 4.5:1 |
| `warn` | `surface`, `surface-float`, `surface-raised`, and its `warn-tint` tile over them | 4.5:1 |

`success` and `warn` are never set on `surface-quiet`: they fall under 4.5:1 there.

`ink-muted` is never set straight on the sky: it loses contrast there. Use
`ink-muted-on-sky` instead.

### Boundaries

| Role | May sit on | Minimum |
| --- | --- | --- |
| `focus` | the sky; any surface | 3:1 |
| `accent` (a button's fill) | the sky | 3:1 |
| `field-border` (an input's edge) | `surface-field` | 3:1 |

`border` is the edge of the compact segmented choice. `hairline` and
`highlight` are decoration, not boundaries. A control never
relies on them alone to show its edge.

### Accent

`accent` fills the primary action, chosen states and the next-prayer ring.
`accent-text` is the accent for words. `accent-tint`, `accent-edge`,
`accent-line`, `accent-ring` and `accent-glow` are its softer forms for pills,
rings and the one glow on a screen. Deep Gulf Teal serves as the day accent.
Cool blue (`#9CCBE6`) serves as the night accent for selected prayer rows,
primary controls and focus indicators. Amber marks warnings.

### Brand mark

Use `color.brand-mark` for the Nedaa logo over themed grounds. The day mark
uses Deep Gulf Teal (`#005372`) on Day Sky (`#D8EBF6`). The night mark uses
soft white (`#DCEAF2`) on Night Sky (`#000103`). Use the same colours in icon,
splash, and social image exports. System-tinted icons use the mark as a
monochrome template.

### State

`success`, `warn` and `danger`, each with a `-tint` for a glyph tile. Colour is
never the only sign of a state: a word or a glyph goes with it.

## Type

One family, IBM Plex: Plex Sans for Latin, Plex Sans Arabic for Arabic and
Urdu. Quran text is never set in Plex; it takes the app's own Quran text font.

| Role | Size | Weight | Latin line | Arabic line | Job |
| --- | --- | --- | --- | --- | --- |
| `page-display` | 40 to 96 | 700 | 1.05 | 1.3 | The first screen's headline on a website page. |
| `page-title` | 26 to 56 | 700 | 1.1 | 1.3 | A full-screen section's title on a website page. |
| `display` | 40 | 600 | 52 | at least 1.3 | A page's single largest moment. |
| `figure` | 32 | 600 | 40 | at least 1.3 | A time or count that is the point of its card. |
| `heading` | 26 | 700 | 34 | at least 1.3 | A page or section title. |
| `headline` | 22 | 600 | 30 | at least 1.3 | A card or sheet title. |
| `body` | 16 | 400 | 24 | at least 1.5 | Reading text. |
| `label` | 15 | 600 | 21 | at least 1.5 | Button labels and row names. |
| `helper` | 13 | 500 | 20 | at least 1.5 | A row's state, captions and hints. |

Sizes are in px and emitted as rem, so they follow the reader's text size.
The two `page-` roles are for the website only and grow with the window: the
token holds the largest size, and the component's `clamp()` starts it at
`display` or `heading`. Their line heights are relative, because a fixed line
height cannot follow a size that changes. Both await approval.
Fully vowelled Arabic takes a line height of 1.85.

## Space

A 4px step: 4, 8, 12, 16, 20, 24 and up, with 2, 6, 10 and 14 between.

| Role | Value | Job |
| --- | --- | --- |
| `tight` | 4 | Parts that read as one, such as an icon and its count. |
| `inline` | 8 | Items in a row. |
| `stack` | 12 | Stacked items in a group. |
| `group` | 16 | Between groups. |
| `card-pad` | 16 | Inside a card. |
| `screen` | 20 | The page's inline margin. |
| `hero-gap` | 22 | Below a hero. |
| `section` | 24 | Between sections. |
| `gutter-wide` | 64 | The page's inline margin at its widest, and the gap between a page's two columns. |
| `screen-block` | 80 | Block padding of a section that fills the screen. |

## Shape

| Role | Radius | Job |
| --- | --- | --- |
| `chip` | 8 | Small icons and stepper buttons. |
| `control` | 12 | Buttons, inputs and tabs. |
| `card` | 16 | Cards, rows and list groups. |
| `sheet` | 18 | Sheets and state panels. |
| `hero` | 24 | Place heroes, occasion cards and screenshots. |
| `pill` | 999 | Switches, pills, progress tracks and the tab bar. |

## Elevation

Shadows are drawn in the theme's `shadow` hue, never black.

| Role | Job |
| --- | --- |
| `e1` | A resting card lifted off the sky. |
| `e2` | Floating material: a bar, toast or floating control. |
| `e3` | A sheet rising from the bottom edge; the shadow falls upward. |
| `contact` | A thumb or indicator lifted inside a track. |
| `glow-card` | The accent glow under the card that matters now. |
| `glow-button` | The accent glow under the primary button. |

Glass surfaces blur what is behind them: `blur.float` (28) for bars,
`blur.sheet` (40) for sheets.

## Size

| Role | Value | Job |
| --- | --- | --- |
| `target` | 44 | The smallest touch or click target, both ways. |
| `target-tab` | 56 | A tab bar's or header's height. |
| `control` | 50 | A default button's height. |
| `control-lg` | 56 | A large button, for sticky action bars. |
| `row` | 56 | A list row's minimum height. |
| `focus-width` | 2 | The keyboard focus ring's width. |

## Motion

| Role | Duration | Job |
| --- | --- | --- |
| `press` | 80ms | A press dims the control. |
| `quick` | 160ms | A small change in place, such as a colour. |
| `settle` | 220ms | A surface settling or leaving. |
| `dissolve` | 350ms | A theme change. |
| `sky` | 720ms | One sky crossfading into the next. |
| `reduced-fade` | 200ms | What replaces a movement when motion is reduced. |

A press dims to `opacity.pressed` (0.8). A disabled control sits at
`opacity.disabled` (0.4). When the reader asks for less motion, nothing slides
or scales; a change fades in `reduced-fade` or happens at once.

## Layout

| Token | Value | Job |
| --- | --- | --- |
| `size.column` | 600 | The widest a column of content runs. |
| `width.dialog` | 540 | The widest a dialog runs. |
| `width.tab-bar` | 420 | The widest the tab bar runs. |
| `size.page` | 1080 | The widest a website page's content runs. |
| `size.shot-framed` | 360 | The widest a framed phone screenshot runs. |
| `breakpoint.expanded` | 560 | Above this width a layout may use two columns. |

In the app the page margin is `space.screen` on every width. On a website page
it grows from `space.screen` to `space.gutter-wide` (`--nedaa-page-gutter`,
set on `.nedaa-ground`). Content centres in the column; the sky runs edge to
edge.

To fade from one hour's sky to the next, put a `.nedaa-ground__next` element
in the page with its own `data-sky` and `data-phase`, and set `data-on` on it.
It fades in `motion.sky`, or `motion.reduced-fade` when motion is reduced.
