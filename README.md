# Nedaa design system

Tokens, a component stylesheet and a reference page for the Nedaa app and
website.

## Open the reference page

```bash
node scripts/build.mjs
node scripts/serve.mjs
```

Then open <http://localhost:4321/reference/>. The page uses the Plex font files in
`reference/fonts/`, which are not tracked; copy the IBM Plex Sans and IBM Plex
Sans Arabic `.woff2` files there, or the page falls back to a system face.

Node 20 or later. Nothing to install.

## What is here

| Path | What |
| --- | --- |
| `tokens/` | Primitive, semantic and component tokens; a light and a dark theme; Latin and Arabic script tokens. |
| `scripts/` | The build, the contrast check and a local server. |
| `css/components.css` | Button, link, input, header, feature block, horizon, skyline, sky pieces and link list. |
| `assets/` | The skyline drawing. |
| `reference/` | The reference page. |
| `docs/` | Principles, foundations, accessibility, right to left, differences from the app, and one page per component. |

## Change a value

1. Edit the token in `tokens/`. A primitive's description names where its value
   comes from.
2. Run `node scripts/build.mjs`. It writes `dist/tokens.css` and
   `dist/theme/<theme>.json`.
3. Run `node scripts/check-contrast.mjs`. It exits non-zero when a pair falls
   under its minimum.
