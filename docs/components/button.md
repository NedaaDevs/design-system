# Button

Starts an action: download, continue, save.

## When to use

- The reader is about to do something, here or on the next screen.
- A screen needs one clear next step.

## When not to use

- Going to another page to read: use a [link](link.md).
- Several equal choices: use a list of rows or a segmented choice.

## Anatomy

1. Container: `radius.control`, at least `size.control` tall.
2. Label: `label` type, one line.
3. Icon (optional): before the label, 1.25em square.

## Variants

| Variant | Class | Use |
| --- | --- | --- |
| Primary | `nedaa-button` | The one main action on a screen. Accent fill, accent glow. |
| Outline | `nedaa-button--outline` | Any other action. Glass fill, hairline ring. |
| Large | `nedaa-button--lg` | A sticky action bar. Combines with either variant. |
| Icon | `nedaa-button--icon` | One icon and no label, such as the theme switch. Square. Combines with either variant. |

One primary button per screen. A screen may have none.

## States

| State | Look |
| --- | --- |
| Rest | As above. |
| Hover | A wash of `color.pressed` over the fill. The app has no hover; this awaits approval. |
| Pressed | Dims to `opacity.pressed` in `motion.press`. |
| Focus | `color.focus` ring outside the container. |
| Disabled | `opacity.disabled`; no pointer. |

## Behaviour

Use `<button>` for an action on this page and `<a class="nedaa-button">` for
one that opens another page. A disabled button that must still explain itself
uses `aria-disabled="true"` instead of `disabled`, so it keeps focus.

## Accessibility

- At least 44px in both directions.
- An icon-only button has an `aria-label` that names the action.
- The label is the accessible name; do not repeat it in `aria-label`.

## Direction

Icons that point the way take `nedaa-directional` and flip in right to left.
Padding is inline, so the container needs no change.

## Content

- A verb and its object: "Download Nedaa", "See what's new".
- One line. Two or three words is usual.
- No full stop and no exclamation mark.

## Tokens

`button.height`, `button.height-lg`, `button.padding-block`,
`button.padding-inline`, `button.padding-inline-lg`, `button.gap`,
`button.radius`, `button.font-size`, `button.font-weight`,
`button.line-height`, `button.pressed-opacity`, `button.disabled-opacity`,
`button.press-duration`, `button.primary.*`, `button.outline.*`,
`button.focus-ring`, `button.focus-width`, `button.hover-tint`.
