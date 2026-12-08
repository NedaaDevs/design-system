import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { isOklch, mixOklab, mixOklch, oklchToHex } from "./color.mjs";

export const ROOT = new URL("../../", import.meta.url).pathname;
const TOKENS = join(ROOT, "tokens");

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

const isLeaf = (node) => node !== null && typeof node === "object" && "value" in node;

/** Every leaf of a token tree, keyed by its dotted path. */
export const flatten = (tree, prefix = "") => {
  const out = new Map();
  for (const [key, node] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isLeaf(node)) out.set(path, node);
    else if (node && typeof node === "object") for (const [p, n] of flatten(node, path)) out.set(p, n);
  }
  return out;
};

const REF = /\{([a-z0-9.-]+)\}/g;
const WHOLE_REF = /^\{([a-z0-9.-]+)\}$/;

/** Replaces each `{path}` with what `lookup` gives, through any depth. */
export const resolveValue = (value, lookup, seen = []) => {
  if (Array.isArray(value)) return value.map((v) => resolveValue(v, lookup, seen));
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveValue(v, lookup, seen)]));
  if (typeof value !== "string") return value;
  const whole = value.match(WHOLE_REF);
  if (whole) return lookup(whole[1], seen);
  return value.replace(REF, (_, path) => String(lookup(path, seen)));
};

export const refsIn = (value) => {
  const text = JSON.stringify(value);
  return [...text.matchAll(REF)].map((m) => m[1]);
};

export const load = () => {
  const primitive = flatten(readJson(join(TOKENS, "primitive.tokens.json")));
  const semantic = flatten(readJson(join(TOKENS, "semantic.tokens.json")));
  const component = flatten(readJson(join(TOKENS, "component.tokens.json")));
  const scripts = Object.fromEntries(
    readdirSync(join(TOKENS, "script"))
      .filter((f) => f.endsWith(".tokens.json"))
      .map((f) => {
        const { script, ...tree } = readJson(join(TOKENS, "script", f));
        return [script.name, { meta: script, tokens: flatten(tree) }];
      })
  );
  const themes = Object.fromEntries(
    readdirSync(join(TOKENS, "theme"))
      .filter((f) => f.endsWith(".tokens.json"))
      .map((f) => {
        const { theme, semantic: overrides } = readJson(join(TOKENS, "theme", f));
        return [theme.name, { meta: theme, overrides: flatten(overrides) }];
      })
  );
  return { primitive, semantic, component, scripts, themes };
};

const fail = (errors) => {
  if (errors.length === 0) return;
  throw new Error(`Token errors:\n  ${errors.join("\n  ")}`);
};

const MIX = /^mix(-oklab)?\((#[0-9A-Fa-f]{6,8}),\s*(#[0-9A-Fa-f]{6,8}),\s*([\d.]+)%\)$/;

// A primitive may be oklch() or mix[-oklab](base, tint, P%); each becomes
// hex here, so no hex in tokens/ is typed by hand for a new colour.
const derive = (value) => {
  if (isOklch(value)) return oklchToHex(value);
  const mix = typeof value === "string" && value.match(MIX);
  if (!mix) return value;
  return (mix[1] ? mixOklab : mixOklch)(mix[2], mix[3], Number(mix[4]));
};

const primitiveLookup = (primitive, errors, from) => {
  const lookup = (path, seen) => {
    const leaf = primitive.get(path);
    if (!leaf) {
      errors.push(`${from}: {${path}} is not a primitive token`);
      return `{${path}}`;
    }
    if (seen.includes(path)) {
      errors.push(`${from}: reference loop through {${path}}`);
      return `{${path}}`;
    }
    return derive(resolveValue(leaf.value, lookup, [...seen, path]));
  };
  return lookup;
};

/** A theme's semantic tokens: the semantic file, then each theme it extends. */
const themeChain = (themes, name) => {
  const chain = [];
  for (let at = name; at; at = themes[at]?.meta.extends) {
    if (!themes[at]) throw new Error(`Theme ${name} extends unknown theme ${at}`);
    chain.unshift(themes[at]);
  }
  return chain;
};

// Semantic and script values point at primitives; components at roles.
export const resolveTheme = (all, name) => {
  const { primitive, semantic, component, scripts, themes } = all;
  const errors = [];

  const merged = new Map([...semantic].map(([p, leaf]) => [p, { ...leaf }]));
  for (const layer of themeChain(themes, name)) {
    for (const [path, leaf] of layer.overrides) {
      if (!semantic.has(path)) errors.push(`${layer.meta.name}: ${path} is not a semantic token`);
      else merged.set(path, { ...merged.get(path), ...leaf });
    }
  }

  const resolvedSemantic = new Map();
  for (const [path, leaf] of merged) {
    if (leaf.value === null) {
      errors.push(`${name}: ${path} has no value`);
      continue;
    }
    resolvedSemantic.set(path, {
      ...leaf,
      value: resolveValue(leaf.value, primitiveLookup(primitive, errors, `${name} ${path}`)),
    });
  }

  const resolvedScripts = Object.fromEntries(
    Object.entries(scripts).map(([script, { meta, tokens }]) => {
      const out = new Map();
      for (const [path, leaf] of tokens) {
        if (leaf.value === null) continue;
        const lookup = primitiveLookup(primitive, errors, `${script} ${path}`);
        out.set(path, { ...leaf, value: resolveValue(leaf.value, lookup) });
      }
      return [script, { meta, tokens: out }];
    })
  );

  const latin = resolvedScripts.latin.tokens;
  const resolvedComponent = new Map();
  for (const [path, leaf] of component) {
    const lookup = (ref) => {
      const hit = resolvedSemantic.get(ref) ?? latin.get(ref);
      if (hit) return hit.value;
      const why = primitive.has(ref) ? "a primitive; point at a role" : "not a semantic or script token";
      errors.push(`component ${path}: {${ref}} is ${why}`);
      return `{${ref}}`;
    };
    resolvedComponent.set(path, { ...leaf, value: resolveValue(leaf.value, lookup) });
  }

  fail(errors);
  return {
    meta: themes[name].meta,
    semantic: resolvedSemantic,
    component: resolvedComponent,
    scripts: resolvedScripts,
  };
};
