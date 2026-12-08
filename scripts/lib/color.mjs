const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const alphaOf = (hex) => (hex.length === 9 ? parseInt(hex.slice(7, 9), 16) / 255 : 1);
const toHex = (rgb) =>
  `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("").toUpperCase()}`;

/** `top`, which may carry alpha, laid over an opaque `bottom`. */
export const over = (top, bottom) => {
  const a = alphaOf(top);
  const under = channels(bottom);
  return toHex(channels(top).map((c, i) => c * a + under[i] * (1 - a)));
};

const linear = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

export const luminance = (hex) => {
  const [r, g, b] = channels(hex).map(linear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const OKLCH = /^oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+%?)\s*)?\)$/i;

export const isOklch = (text) => typeof text === "string" && OKLCH.test(text.trim());

const parseOklch = (text) => {
  const m = text.trim().match(OKLCH);
  if (!m) throw new Error(`Not an oklch() colour: ${text}`);
  const raw = m[4];
  const alpha = raw === undefined ? 1 : raw.endsWith("%") ? Number(raw.slice(0, -1)) / 100 : Number(raw);
  return { l: Number(m[1]) / 100, c: Number(m[2]), h: Number(m[3]), alpha };
};

/** Linear-light sRGB, outside 0–1 when the colour is out of gamut. */
const toLinearSrgb = ({ l, c, h }) => {
  const rad = (h * Math.PI) / 180;
  const [a, b] = [c * Math.cos(rad), c * Math.sin(rad)];
  const [L, M, S] = [
    l + 0.3963377774 * a + 0.2158037573 * b,
    l - 0.1055613458 * a - 0.0638541728 * b,
    l - 0.0894841775 * a - 1.291485548 * b,
  ].map((v) => v ** 3);
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
};

const EPSILON = 1e-6;
const inGamut = (rgb) => rgb.every((v) => v >= -EPSILON && v <= 1 + EPSILON);

/** Reduces chroma until the colour fits sRGB, holding lightness and hue. */
const gamutMap = (colour) => {
  const direct = toLinearSrgb(colour);
  if (inGamut(direct)) return direct;
  let [low, high] = [0, colour.c];
  let best = toLinearSrgb({ ...colour, c: 0 });
  for (let i = 0; i < 24; i++) {
    const mid = (low + high) / 2;
    const candidate = toLinearSrgb({ ...colour, c: mid });
    if (inGamut(candidate)) [best, low] = [candidate, mid];
    else high = mid;
  }
  return best;
};

const encodeGamma = (v) => {
  const c = Math.min(1, Math.max(0, v));
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
};

const toByte = (v) => Math.round(v * 255).toString(16).padStart(2, "0").toUpperCase();

const hexOf = (colour, alpha) => {
  const rgb = gamutMap(colour).map(encodeGamma).map(toByte).join("");
  return alpha >= 1 ? `#${rgb}` : `#${rgb}${toByte(alpha)}`;
};

/** OKLCH to sRGB hex, the same way the app converts its palette. */
export const oklchToHex = (text) => {
  const { alpha, ...colour } = parseOklch(text);
  return hexOf(colour, alpha);
};

const hexToOklch = (hex) => {
  const [r, g, b] = channels(hex).map(linear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const c = Math.hypot(A, B);
  return { l: L, c, h: c < 1e-6 ? null : (Math.atan2(B, A) * 180) / Math.PI, alpha: alphaOf(hex) };
};

const hueDelta = (from, to) => {
  const raw = (to - from) % 360;
  return raw > 180 ? raw - 360 : raw < -180 ? raw + 360 : raw;
};

/** `color-mix(in oklch, base, tint P%)`, the way the app mixes its tints. */
export const mixOklch = (baseHex, tintHex, percentTint) => {
  const t = percentTint / 100;
  const [base, tint] = [hexToOklch(baseHex), hexToOklch(tintHex)];
  const alpha = base.alpha * (1 - t) + tint.alpha * t;
  const weighted = (x, y) =>
    alpha === 0 ? 0 : (x * base.alpha * (1 - t) + y * tint.alpha * t) / alpha;
  const from = base.h ?? tint.h ?? 0;
  const to = tint.h ?? base.h ?? 0;
  return hexOf(
    { l: weighted(base.l, tint.l), c: weighted(base.c, tint.c), h: from + hueDelta(from, to) * t },
    alpha
  );
};

const toLab = ({ l, c, h }) => {
  const rad = ((h ?? 0) * Math.PI) / 180;
  return [l, c * Math.cos(rad), c * Math.sin(rad)];
};

/** `color-mix(in oklab, base, tint P%)`: no hue path, so no detour. */
export const mixOklab = (baseHex, tintHex, percentTint) => {
  const t = percentTint / 100;
  const [base, tint] = [hexToOklch(baseHex), hexToOklch(tintHex)];
  const alpha = base.alpha * (1 - t) + tint.alpha * t;
  const [x, y] = [toLab(base), toLab(tint)];
  const weight = (i) =>
    alpha === 0 ? 0 : (x[i] * base.alpha * (1 - t) + y[i] * tint.alpha * t) / alpha;
  const [l, a, b] = [weight(0), weight(1), weight(2)];
  return hexOf({ l, c: Math.hypot(a, b), h: (Math.atan2(b, a) * 180) / Math.PI }, alpha);
};

/** A hex colour as an `oklch(...)` string, for reports. */
export const describeOklch = (hex) => {
  const { l, c, h, alpha } = hexToOklch(hex);
  const tail = alpha === 1 ? "" : ` / ${Number(alpha.toFixed(2))}`;
  return `oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${h === null ? 0 : ((h + 360) % 360).toFixed(0)}${tail})`;
};
