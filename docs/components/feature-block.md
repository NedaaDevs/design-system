# Feature block

One feature of the product, on a website page: what it is, what it does, and
how it looks.

## When to use

- A page that introduces the product, one feature per block.

## When not to use

- Inside the app.
- For a list of small, equal features: use a list.

## Anatomy

1. Label (optional): the feature's name, `helper` type, `accent-text`. Leave
   it out when the headline names the feature.
2. Headline: what the reader gets, `heading` type.
3. Explanation: one or two sentences, `body` type, `ink-muted-on-sky`.
4. Facts: a glass card of three to five rows, each with an accent mark.
5. Screenshot: the feature on a phone, `radius.hero`, hairline ring.

## Variants

Above `breakpoint.expanded` the screenshot moves beside the text; below it,
the screenshot follows the text.

| Variant | Class | Use |
| --- | --- | --- |
| Default | `nedaa-feature` | A feature among other content. |
| Screen | `nedaa-feature--screen` | One feature filling the window, inside a `nedaa-screen`. The headline takes `page-title` type and the block runs to `size.page`. |
| Flipped | `nedaa-feature--flip` | With Screen: the screenshot sits at the inline start. Alternate it down a page. |
| Framed shot | `nedaa-feature__shot--framed` | A screenshot that carries its own phone frame. The ring and radius come off, the shadow follows the frame, and it runs to `size.shot-framed`. |

For one screenshot per theme, put both images in the figure and mark them
`data-shot="light"` and `data-shot="dark"`. The Screen and Framed variants
await approval.

## States

None. The block does not respond to input.

## Behaviour

The text never runs wider than `size.column`. The screenshot is never wider
than half of it.

## Accessibility

- The headline is a real heading and names the section
  (`aria-labelledby`).
- The facts are a list.
- The screenshot has alt text that says what the screen shows, not that it is
  a screenshot.

## Direction

Columns follow the reading direction: the text sits at the inline start, the
screenshot at the inline end. The screenshot shows the app in the page's
language.

## Content

- Label: the feature's name, two or three words.
- Headline: the benefit, in one line where it fits.
- Facts: one short line each, with no full stop.

## Tokens

`feature.gap`, `feature.text-gap`, `feature.label-*`, `feature.headline-*`,
`feature.explanation-*`, `feature.facts-*`, `feature.fact-*`,
`feature.shot-*`, `feature.text-max-width`, `feature.two-column-from`, `feature.screen-*`,
`feature.shot-framed-*`.
