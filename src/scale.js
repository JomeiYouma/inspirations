// Each axis runs from the smallest value in the data to 100.

export function domain(entries, key) {
  return [Math.min(...entries.map(e => e[key])), 100];
}

// Relative position (0 to 1) of a value on its axis.
export function frac(v, [lo, hi]) {
  return (v - lo) / (hi - lo);
}

// CSS position in the graph. The --inset margin (see styles.css) is a little more
// than a disc radius, so no point overlaps an axis or the edge.
export function pos(v, d) {
  return `calc(var(--inset) + (100% - 2 * var(--inset)) * ${frac(v, d)})`;
}

export function ticks([lo, hi], count = 5) {
  return Array.from({ length: count }, (_, i) => Math.round(lo + (i * (hi - lo)) / (count - 1)));
}
