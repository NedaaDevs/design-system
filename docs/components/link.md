# Link

Takes the reader somewhere: another page, another part of this page.

## When to use

- Going to read something: a policy, a help page, a section.
- A way back or out that should not compete with the main action.

## When not to use

- Doing something (download, save, send): use a [button](button.md).

## Anatomy

1. Label, underlined.
2. Icon (optional): after the label, when it points the way.

## Variants

| Variant | Class | Use |
| --- | --- | --- |
| Accent | `nedaa-link` | A way on: the next step. `accent-text` ink. |
| Quiet | `nedaa-link--quiet` | A way out: back, cancel, skip. `ink`. |
| In a sentence | `nedaa-prose a` | A link inside running text. |

## States

| State | Look |
| --- | --- |
| Rest | Underlined. |
| Current page | `aria-current="page"`; in the header, the only underlined item. |
| Focus | `color.focus` ring round the link. |

## Behaviour

A link always goes somewhere: it is an `<a href>`. A link that leaves the site
says so in its label.

## Accessibility

- A standalone link is at least 44px tall.
- A link in a sentence keeps its underline, so it is not found by colour alone.
- The label says where it goes, read on its own: never "here" or "more".

## Direction

An arrow after the label takes `nedaa-directional` and flips in right to left.

## Content

- Name the destination: "How prayer times are calculated".
- No full stop, unless the link ends a sentence.

## Tokens

`link.min-height`, `link.padding-inline`, `link.ink-accent`, `link.ink-quiet`,
`link.font-weight`, `link.focus-ring`, `link.focus-width`.
