// Makes smaller WebP copies of the site's photos in public/sized/. Runs before each build.
import { readdir, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import { widths } from '../src/data/image-widths.mjs';
for (const dir of ['images', 'people']) {
  await mkdir(`public/sized/${dir}`, { recursive: true });
  for (const f of (await readdir(`public/${dir}`)).filter((f) => f.endsWith('.jpg') && f !== 'share.jpg')) {
    for (const w of widths[dir]) {
      await sharp(`public/${dir}/${f}`).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/sized/${dir}/${f.replace('.jpg', '')}-${w}.webp`);
    }
  }
}
