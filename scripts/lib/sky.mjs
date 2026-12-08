import { over } from "./color.mjs";

const pct = (n) => `${Number((n * 100).toFixed(2))}%`;
const stopList = (stops) => stops.map(([c, at]) => `${c} ${pct(at)}`).join(", ");
const clear = (hex) => `${hex.slice(0, 7)}00`;

const LAYER_CSS = {
  fill: (l) => `linear-gradient(${l.color}, ${l.color})`,
  linear: (l) => `linear-gradient(${l.angle}deg, ${stopList(l.stops)})`,
  ellipse: (l) =>
    `radial-gradient(${pct(l.rx)} ${pct(l.ry)} at ${pct(l.cx)} ${pct(l.cy)}, ${stopList(l.stops)})`,
  disc: (l) =>
    `radial-gradient(circle at calc(100% - ${l.right}px) ${l.top}px, ` +
    `${l.color} ${l.radius - l.fade}px, ${clear(l.color)} ${l.radius + l.fade}px)`,
  wash: (l) => `linear-gradient(var(--nedaa-reading-angle), ${stopList(l.stops)})`,
};

/** A sky's layers, bottom first, as one CSS background with the top first. */
export const skyCss = ({ layers }) =>
  layers
    .map((layer) => LAYER_CSS[layer.type](layer))
    .reverse()
    .join(", ");

const layerColors = (layer) =>
  layer.type === "fill" || layer.type === "disc" ? [layer.color] : layer.stops.map(([c]) => c);

const COVERS_ALL = new Set(["fill", "linear"]);

// Every opaque colour the sky can show; a layer covering the box hides
// everything below it.
export const skySamples = ({ layers }) => {
  let samples = ["#000000"];
  for (const layer of layers) {
    const painted = samples.flatMap((under) => layerColors(layer).map((c) => over(c, under)));
    samples = COVERS_ALL.has(layer.type) ? painted : [...samples, ...painted];
    samples = [...new Set(samples)];
  }
  return samples;
};
