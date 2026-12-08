# Header

The bar at the top of a website page: the name and the main sections.

## When to use

- Every page of the website.

## When not to use

- Inside the app: the app uses its own tab bar.
- For page actions: put them in the page.

## Anatomy

1. Container: a floating pill of `surface-float` glass, `blur.float`, `e2`
   shadow, no wider than `size.column`.
2. Brand: the product name, `headline` size, linking to the home page.
3. Navigation: quiet links, pushed to the inline end.

## Variants

| Variant | Class | Use |
| --- | --- | --- |
| Pill | `nedaa-header` | A floating pill that stays in view. |
| Plain | `nedaa-header nedaa-header--plain` | The name at the start and links at the end, on the sky, scrolling away with the page. For a first screen that should hold nothing else. |

Both await the owner's approval; see
[awaiting-approval.md](../awaiting-approval.md).

## States

| State | Look |
| --- | --- |
| Rest | Floats `space.inline` below the top of the page. |
| Scrolled | Stays in place; the sky and content pass under the glass. |
| Current section | Its link is underlined and has `aria-current="page"`. |

## Behaviour

The header is sticky. Anchors scroll far enough to clear it. It sits after the
skip link, which comes first on the page.

## Accessibility

- `<header>` with a `<nav aria-label>` inside.
- Every link is at least 44px tall.
- A skip link to the main content comes before the header.

## Direction

The brand sits at the inline start and the links at the inline end, so both
directions need nothing extra.

## Content

- The brand is the product name only.
- Three to five links, one or two words each.

## Tokens

`header.height`, `header.padding-inline`, `header.gap`, `header.fill`,
`header.blur`, `header.edge`, `header.shadow`, `header.radius`,
`header.max-width`, `header.brand-size`, `header.brand-weight`,
`header.brand-ink`.
