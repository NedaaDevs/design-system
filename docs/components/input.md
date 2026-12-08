# Input

A single line the reader types into: a city, a name, a number.

## When to use

- The answer is short and free: the reader's own words or numbers.

## When not to use

- A choice from a known list: use a list of rows or a segmented choice.

## Anatomy

1. Label: `label` type, above the field, always visible.
2. Field: `surface-field` fill, `field-border` edge, `radius.control`, at least
   `size.control` tall.

## Variants

One.

## States

| State | Look |
| --- | --- |
| Rest | Fill and edge as above. |
| Focus | `color.focus` ring outside the edge. |

## Behaviour

The label is a `<label>` that wraps or points at the input. The input takes the
`autocomplete` value that matches what it asks for.

## Accessibility

- The edge is at least 3:1 against the field, so the field is found without its
  label.
- At least 44px tall.
- A placeholder never replaces the label.

## Direction

Text starts at the inline start. A field for a number, an email or a web address
takes `dir="ltr"`.

## Content

- The label is a noun: "City", not "Enter your city".

## Tokens

`input.height`, `input.padding-inline`, `input.radius`, `input.fill`,
`input.ink`, `input.edge`, `input.label-gap`, `input.label-size`,
`input.label-weight`, `input.font-size`, `input.focus-ring`,
`input.focus-width`.
