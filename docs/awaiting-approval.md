# Awaiting approval

Values that the app's code does not define. Each one is marked "awaiting the
owner's approval" in its token's description. None adds a new colour.

| Token | Value | Why it is needed |
| --- | --- | --- |
| `color.skyline` | the app's place-hero skyline | A flat skyline at the foot of the page sky. The app draws it only on place heroes. |
| `sky.wide.*` | the day sky without its edge wash | The wash takes text on the sky under 4.5:1 at the top corners of a wide page. |
| `color.focus` | `accent-text` | The app has no keyboard focus ring; `border` is too faint for one (1.6:1). |
| `size.focus-width` | 2px | Same reason: the app has no ring to take a width from. |
| header as a floating pill | `radius.pill`, `surface-float` | The app has no page header; the pill reuses the tab bar's material and shape. |
| `type.page-display`, `type.page-title` | up to 96px and 56px, bold | The app sets no size above 40px. A website's first screen and full-screen sections need larger headlines. |
| `size.page`, `size.shot-framed` | 1080px, 360px | The app has one 600px column. A website page sets text and a phone screenshot side by side. |
| `space.gutter-wide`, `space.screen-block` | 64px, 80px | The app's 20px margin is too tight on a wide window. Both are steps of the app's own scale. |
| header, plain variant | no fill | The approved first screen holds the name and the language switch and nothing else. |
| horizon and skyline | `assets/skyline.svg`, lit windows in `accent`, stars in `ink` at 0.4 | The website's first screen. The app has no such screen. |
| feature block, Screen and Framed shot | `page-title` type, drop shadow in `color.shadow` | One feature per screen; the screenshots already carry a phone frame. |
| button hover | a wash of `color.pressed` | The app has no pointer hover. |
| `.nedaa-ground__next` | a second sky layer | Lets a page fade to another hour's sky as it scrolls. |
| moon | `size.target` disc, `quiet-tint` with the lit part in `ink`, tilted 28deg | The night sky of a website's first screen shows the moon in its real phase. |
| night falls | stars, then the moon, then the windows one by one | The first screen's entrance at night. |
| timelapse (`lapse.*`, `sun.*`) | steps of 0.75 x `motion.sky`; a sun in `thumb` and `trail` | Changing theme plays the hours between day and night instead of a cut. |
| link list | `headline` names over one `body` line, hairlines between | One screen that names what else the app has. |

## Open, with no value yet

- The night sky's moonlight is sized in px for a phone. On a wide window it is
  a small patch in the top corner. It needs a wide form, as the day sky has.
- The `.woff2` fonts in `reference/fonts/` hold every glyph: about 580 KB for
  all eight. A website must subset them to the Latin and Arabic ranges, each
  behind `unicode-range`, and load only the weights a page uses. The type
  tokens use all four: 400 (body), 500 (helper), 600 (label, headline,
  figure, display) and 700 (heading, page title, page display).
- The reference page does not show the horizon, the skyline or the Screen
  feature yet.
