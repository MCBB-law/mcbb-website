// Per-headshot brightness and contrast for the grayscale display, so the
// photos look even side by side (Dec. 15, 2026). Values were set by measuring
// each photo's tone and matching it to the group's median. [brightness, contrast]
// Photos not listed use the default (1.08, 0.9). Color on hover is unaffected.
// Bio pages show the photo in full color (Dec. 17, 2026).
const tones: Record<string, [number, number]> = {
  '/people/alan-bradshaw.jpg': [1, 1], // Dec. 21, 2026: new 2026 headshot, properly exposed
  '/people/austin-sabin.jpg': [1.11, 0.91],
  '/people/brent-manning.jpg': [1.22, 0.78],
  '/people/brett-gilmore.jpg': [1.11, 0.83],
  '/people/brianna-espinosa.jpg': [1.26, 0.78],
  '/people/candice-vogel.jpg': [0.98, 1.01],
  '/people/chad-derum.jpg': [1.0, 0.95],
  '/people/christian-michalik.jpg': [1.01, 1.0],
  '/people/kendra-brown.jpg': [1.3, 0.78],
  '/people/legrand-curtis.jpg': [1.27, 0.75],
  '/people/madelyn-jacobsen.jpg': [1.07, 0.91],
  '/people/matthew-church.jpg': [1.04, 0.98],
  '/people/meg-kelly.jpg': [1.01, 1.12],
  '/people/mitch-longson.jpg': [0.98, 1.18],
  '/people/sara-blamires.jpg': [1.18, 0.86],
  '/people/steven-bednar.jpg': [1.07, 0.89],
  '/people/taylor-kordsiemon.jpg': [1.08, 0.82],
  '/people/trent-ferrin.jpg': [1, 1], // Dec. 21, 2026: new 2026 headshot, properly exposed
  // Dec. 18, 2026: new headshot is properly exposed, so no darkening.
  // [1, 1] is neutral. Unlisted photos still use the grid default (1.08, 0.9).
  '/people/trevor-lee.jpg': [1, 1],
  '/people/trevor-lee-card.jpg': [1, 1],
  '/people/victoria-bindrup.jpg': [1.3, 0.78],
};

export function toneStyle(src?: string): string | undefined {
  const t = src ? tones[src] : undefined;
  return t ? `--pb:${t[0]};--pc:${t[1]}` : undefined;
}
