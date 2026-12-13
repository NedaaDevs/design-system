#!/usr/bin/env node
import { contrast, over } from "./lib/color.mjs";
import { skySamples } from "./lib/sky.mjs";
import { load, resolveTheme } from "./lib/tokens.mjs";

const TEXT = 4.5;
const BOUNDARY = 3;

const ALL = ["surface", "surface-quiet", "surface-float", "surface-raised"];
const SOLID = ["surface", "surface-float", "surface-raised"];

// Each role, the grounds docs/foundations.md lets it sit on, and its minimum.
const PAIRS = [
  { fg: "ink", on: ["sky"], min: TEXT },
  { fg: "brand-mark", on: ["sky"], min: BOUNDARY },
  { fg: "ink", on: ALL, min: TEXT },
  { fg: "ink-muted", on: SOLID, min: TEXT },
  { fg: "ink-muted-on-sky", on: ["sky"], min: TEXT },
  { fg: "ink-muted-on-sky", on: ["surface-quiet"], min: TEXT },
  { fg: "accent-text", on: ["sky"], min: TEXT },
  { fg: "accent-text", on: ALL, min: TEXT },
  { fg: "accent-text", on: ["accent-soft"], min: TEXT },
  { fg: "ink-on-accent", on: ["accent"], min: TEXT },
  { fg: "danger", on: ["surface"], min: TEXT, note: "a danger button's label" },
  { fg: "success", on: SOLID, min: TEXT },
  { fg: "success", on: ["success-tile"], min: TEXT, note: "a success badge or glyph tile" },
  { fg: "warn", on: SOLID, min: TEXT },
  { fg: "warn", on: ["warn-tile"], min: TEXT, note: "a warn pill or glyph tile" },
  { fg: "focus", on: ["sky"], min: BOUNDARY },
  { fg: "focus", on: ALL, min: BOUNDARY },
  { fg: "accent", on: ["sky"], min: BOUNDARY, note: "the primary button's fill" },
  { fg: "field-border", on: ["field"], min: BOUNDARY, note: "an input's edge" },
];

const all = load();
const failures = [];
let checked = 0;

// The night sky has no edge wash, so only day has a distinct wide sky.
const RUNS = [
  { name: "light", label: "light", sky: /^sky\.[a-z]+$/ },
  { name: "light", label: "light-wide", sky: /^sky\.wide\./ },
  { name: "dark", label: "dark", sky: /^sky\.[a-z]+$/ },
];

for (const { name, label, sky: skyPaths } of RUNS) {
  const theme = resolveTheme(all, name);
  const color = (role) => theme.semantic.get(`color.${role}`).value;
  const skies = [...theme.semantic].filter(([path]) => skyPaths.test(path));

  const sky = skies.flatMap(([path, leaf]) =>
    skySamples(leaf.value).map((hex) => ({ hex, where: path }))
  );
  const onSky = (role) =>
    sky.map(({ hex, where }) => ({ hex: over(color(role), hex), where: `${role} on ${where}` }));
  const grounds = {
    sky,
    accent: [{ hex: color("accent"), where: "color.accent" }],
    "accent-soft": [{ hex: color("accent-soft"), where: "color.accent-soft" }],
    field: onSky("surface-field"),
    ...Object.fromEntries(ALL.map((s) => [s, onSky(s)])),
  };
  // A state's tile: its tint over any solid surface.
  for (const state of ["success", "warn"]) {
    grounds[`${state}-tile`] = SOLID.flatMap((s) =>
      grounds[s].map(({ hex, where }) => ({ hex: over(color(`${state}-tint`), hex), where: `${state}-tint on ${where}` }))
    );
  }

  for (const pair of PAIRS) {
    let worst = null;
    for (const ground of pair.on.flatMap((g) => grounds[g])) {
      const ratio = contrast(over(color(pair.fg), ground.hex), ground.hex);
      if (!worst || ratio < worst.ratio) worst = { ratio, ...ground };
    }
    checked += 1;
    const ok = worst.ratio >= pair.min;
    const line = `${ok ? "pass" : "FAIL"}  ${label.padEnd(10)} ${pair.fg.padEnd(16)} on ${(pair.on.length > 1 ? "surfaces" : pair.on[0]).padEnd(13)} ${worst.ratio.toFixed(2)}:1 (min ${pair.min}) worst: ${worst.where} ${worst.hex}`;
    console.log(line);
    if (!ok) failures.push(`${line}${pair.note ? ` [${pair.note}]` : ""}`);
  }
}

console.log(`\n${checked} checks, ${failures.length} under the minimum.`);
if (failures.length) {
  console.log(failures.join("\n"));
  process.exit(1);
}
