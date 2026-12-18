// Thermal palette: cold indigo -> violet -> rose -> orange -> gold.
const STOPS = [
  [0.0, [29, 42, 107]],
  [0.3, [106, 61, 154]],
  [0.55, [200, 70, 107]],
  [0.78, [242, 139, 48]],
  [1.0, [255, 211, 107]],
];
const LOW = 52;
const HIGH = 96;

export function warmthColor(w) {
  const t = Math.max(0, Math.min(1, (w - LOW) / (HIGH - LOW)));
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const [t0, c0] = STOPS[i - 1];
      const [t1, c1] = STOPS[i];
      const k = (t - t0) / (t1 - t0);
      const rgb = c0.map((v, j) => Math.round(v + (c1[j] - v) * k));
      return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
    }
  }
  return "rgb(255, 211, 107)";
}

// Dark or light text, whichever reads better on the given warmth.
export function textOn(w) {
  return w >= 74 ? "#1a1230" : "#ffffff";
}

export const GRADIENT = `linear-gradient(90deg, ${STOPS.map(([t, c]) => `rgb(${c.join(",")}) ${Math.round(t * 100)}%`).join(", ")})`;
