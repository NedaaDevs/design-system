# Sky pieces

What a website page adds to the sky: hours that follow the scroll, the moon,
night falling over the horizon, and the timelapse between the two themes.
All await the owner's approval.

## Hours

A day passes as the page scrolls. Put one `nedaa-ground__next` layer per hour
after the opening sky, in order, each with its own `data-sky` and
`data-phase`. Set `data-on` on every layer up to the current hour, so one
layer fades at a time.

## Moon

`nedaa-moon`: an SVG with a `nedaa-moon__disc` circle and a
`nedaa-moon__lit` path. The page's script draws the lit path from the date
(the mean lunar month; no location). Night only. It sits at the right edge
in both directions, inside the night sky's moonlight.

## Night falls

With `data-motion` on the root and `data-lit` on a horizon, the stars come
out, the moon lifts, then the windows light one by one (`--i` on each window
sets its turn). Without `data-motion` they are simply there.

## Timelapse

Changing theme plays the hours between day and night.

- `nedaa-lapse`: a fixed sky layer with its own `data-theme`, `data-sky` and
  `data-phase`. `data-on` shows it; `data-slow` doubles the fade;
  `data-now` removes it.
- `nedaa-sun-track` holding `nedaa-sun`: the sun, seen only while it crosses.
- `data-lapse` on the root names the hour: `dusk` then `night` on the way to
  night; `late` then `dawn` on the way to day.

To night: the afternoon sky, the sun sets, Maghrib, then the theme changes
and the stars wheel in as the moon rises. To day: stars and moon leave, the
dawn sky, the theme changes and the sun rises.

## Accessibility

- Every piece is decoration: `aria-hidden="true"`, no pointer events.
- With reduced motion the theme changes at once, the hours change with a
  short fade, and nothing wheels, rises or sets.

## Direction

None of it flips in right to left: the moon and the sun keep their side of
the sky, as the sky tokens do.

## Tokens

`moon.*`, `lapse.*`, `sun.*`, `skyline.window-stagger`.
