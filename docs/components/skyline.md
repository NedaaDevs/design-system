# Skyline

A flat skyline at the foot of a screen: roofs, a dome and two minarets.
Awaits the owner's approval.

## When to use

- At the foot of a [horizon](horizon.md).

## When not to use

- Behind text.
- Inside the app: the app draws its own skyline on place heroes.

## Anatomy

1. Shape: `assets/skyline.svg`, placed inline. One path in `color.skyline`.
2. Windows: six small lights in `accent`. Night only.
3. Stars: a `nedaa-stars` SVG of small circles in `ink` at
   `opacity.behind-text`. Night only.

## Behaviour

The skyline spans the window. Below 900px it keeps that width and the dome
stays near the middle. The shape is one path with every part wound the same
way: the fill is see-through, and separate overlapping shapes would show
darker where they meet.

## Accessibility

Decoration only: `aria-hidden="true"`, and it takes no pointer events.

## Direction

It does not flip in right to left.

## Tokens

`skyline.fill`, `skyline.window`, `skyline.star`, `skyline.star-opacity`,
`skyline.min-width`.
