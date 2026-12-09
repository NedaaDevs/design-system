# Differences from the app

Every token whose value here differs from the app on `origin/v3`. The app team
reads this to follow. Colours are given in OKLCH; each hex is derived from it.

## Skies

**Decided.** On 2026-12-08 the owner chose these skies over the app's, so the
app is the side that changes. The app's values stay in the table as the
record of what it has today.

| Token | App value | New value | Reason |
| --- | --- | --- | --- |
| `color.sky.day.base.0` (plain, top stop) | `oklch(72% 0.12 250)` `#67AAED` | `oklch(74% 0.115 250)` `#70B0F1` | Muted text, accent text and the accent fill fell under their minimum at the top of the day sky. |
| `sky.dawn` (day) | translucent tint over `tintGround` | opaque base `oklch(79% 0.075 255)` `#9ABDEB` → `oklch(83% 0.06 270)` `#B8C6EF` → `oklch(87% 0.05 320)` `#E3CAE9` → `oklch(90% 0.055 50)` `#FDD4BE`, then horizon and edge wash | The tint over a near-black ground composited to grey (saturation 21–42% against plain's 79–86%), and Dawn and Asr started from the same colour. |
| `sky.asr` (day) | translucent tint over `tintGround` | opaque base `oklch(73.5% 0.105 248)` `#72AFE8` → `oklch(76% 0.095 244)` `#7BB8E9` → `oklch(80% 0.08 235)` `#8AC7EA` → `oklch(84% 0.065 220)` `#9BD5E8`; gold light `oklch(90% 0.11 85 / .6)` → `oklch(90% 0.08 85 / .22)` → clear, centred low (cy 0.35); then horizon and edge wash | Same grey problem; the gold tint did not read. |
| `sky.maghrib` (day) | translucent tint over `tintGround` | opaque base `oklch(74% 0.1 265)` `#8CAAEB` → `oklch(74.5% 0.095 300)` `#B59FE0` → `oklch(80% 0.09 345)` `#E8A7CB` → `oklch(87% 0.085 55)` `#FFC7A1`, then horizon and edge wash | Same grey problem; the rose tint did not read. |
| `sky.dawn` (night) | the plain night sky | night surface → OKLab mix of surface and `#BFAFCF` at 14%, `#1F2F4E`, at 160° | Night showed one sky for three of four phases. |
| `sky.asr` (night) | the plain night sky | the night surface with a gold light low on the reading-end side: `oklch(78% 0.11 85 / .14)` `#D8B26024` fading to clear at 0.7, the day Asr geometry | Night showed one sky for three of four phases. A flat mix greyed the navy; light keeps it navy. |

The day skies no longer use `tintGround`. No sky layer is translucent over a
dark colour. The night Dawn tint is mixed in OKLab, which blends
straight across instead of around the hue circle. Night Asr is not mixed:
gold mixed into the navy greys it, so Asr adds a gold light instead. Night
Maghrib keeps the app's OKLCH mix.

## Text and edges

| Token | App value | New value | Reason |
| --- | --- | --- | --- |
| `color.ink-muted-on-sky` (day) | `oklch(35% 0.05 240)` `#203E52` | `oklch(32% 0.05 240)` `#18364A` | Under 4.5:1 on the plain, Asr and Maghrib day skies. |
| `color.ink-muted-on-sky` (night) | `oklch(72% 0.035 245)` `#93A7BA` | `oklch(73% 0.035 245)` `#96ABBD` | 4.47:1 on the quiet surface at night. |
| `color.success` (day) | `oklch(47% 0.105 155)` `#196C40` | `oklch(41.5% 0.09 155)` `#175A35` | 3.69:1 on its own tile, and 4.43:1 on `surface` with no tile, over the Asr day sky. A lighter tint cannot fix it: the green itself is too light. |
| `color.success-tint` (day) | `oklch(50.5% 0.137 150.1 / .14)` `#05793724` | `oklch(41.5% 0.09 155 / .14)` `#175A3524` | Built from an older green. Now `success` at alpha .14, the app's rule for a tint. |
| `color.success-tint` (night) | `oklch(87% 0.136 154.5 / .14)` `#86EFAC24` | `oklch(72% 0.11 175 / .14)` `#4ABBA124` | Same: built from an older green. |
| `color.warn` (day) | `oklch(57% 0.11 72)` `#9F6B1E` | `oklch(43% 0.09 70)` `#6F4606` | 3.14:1 as text on `surface` and 2.70:1 on its own tile, under even the 3:1 a glyph needs. Now safe as text by day. |
| `color.warn-tint` (day) | `oklch(57% 0.11 72 / .14)` `#9F6B1E24` | `oklch(43% 0.09 70 / .14)` `#6F460624` | Follows `warn`, at alpha .14. |
| `color.field-border` (day) | none; inputs use `border` `oklch(80% 0.045 230)` `#A1C4D5` | `oklch(62% 0.05 235)` `#698CA0` | `border` is about 1.6:1 on the field; an input's edge needs 3:1. |
| `color.field-border` (night) | none; inputs use `border` `oklch(37% 0.055 257)` `#2D415D` | `oklch(52% 0.05 250)` `#536B85` | Same. |
| `color.focus` | none; the app has no keyboard focus ring | `accent-text` | `border` is too faint to be a ring. |
| `size.focus-width` | none | 2px | The app has no ring to take a width from. |

## Additions with no app equivalent

| Token | Value | Use |
| --- | --- | --- |
| `sky.wide.*` | the day skies without the edge wash | Wide pages with text on the sky. |
| `color.skyline` | the app's place-hero skyline | The foot of a page sky. |
