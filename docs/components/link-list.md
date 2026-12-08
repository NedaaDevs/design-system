# Link list

A few named things on the sky, each with one line. Awaits the owner's
approval.

## When to use

- One screen that names what else there is, after the features that each
  took a screen of their own.

## When not to use

- For navigation. Use the [header](header.md).
- For more than six rows.

## Anatomy

1. List: `nedaa-linklist`, a `ul`. One column; two from 560px.
2. Row: `nedaa-linklist__row`, a `li` with a hairline above it.
3. Name: `nedaa-linklist__name`, `headline` type. An `a` when there is a page
   to read, a `span` when there is not.
4. Note: `nedaa-linklist__note`, one line in `ink-muted-on-sky`.

## Accessibility

- A linked name's text says where it leads on its own.
- Rows are at least 56px tall.

## Tokens

`linklist.*`.
