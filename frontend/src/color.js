// Festive yet refined daylight thermal palette for a winter wedding seating planner:
// cool misty slate -> airy sage-blue -> warm champagne -> sunlit marigold -> rich sindoor-terracotta.
const STOPS = [
  [0.0, [78, 122, 158]],   // cool breezy slate-blue
  [0.28, [139, 179, 189]], // soft misty teal-stone
  [0.52, [238, 217, 172]], // sunlit champagne sand
  [0.76, [240, 168, 66]],  // warm haldi marigold
  [1.0, [207, 83, 46]],    // festive sindoor-terracotta
];

const LOW = 54;
const HIGH = 94;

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
  return "rgb(207, 83, 46)";
}

// High-contrast ink color for table numbers on each thermal stop.
export function textOn(w) {
  if (w >= 87) return "#FFFBF5";
  if (w <= 61) return "#F7FBFC";
  return "#2A1F16";
}

export function warmthLabel(w) {
  if (w >= 82) return "Toasty";
  if (w >= 72) return "Warm";
  if (w >= 64) return "Mild";
  return "Cool";
}

export const GRADIENT = `linear-gradient(90deg, ${STOPS.map(
  ([t, c]) => `rgb(${c.join(",")}) ${Math.round(t * 100)}%`
).join(", ")})`;
