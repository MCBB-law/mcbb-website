// Widths of the smaller photo copies made by scripts/image-sizes.mjs.
export const widths = { images: [400, 800, 1200, 1800, 2400], people: [240, 440, 640] };
// Lists the sizes of a photo so the browser can download the one that fits the screen.
export function srcset(src) {
  const m = src?.match(/^\/(images|people)\/([^/]+)\.jpg$/);
  return m ? widths[m[1]].map((w) => `/sized/${m[1]}/${m[2]}-${w}.webp ${w}w`).join(', ') : undefined;
}
