/**
 * Image optimization script
 * Usage: npm run optimize-images
 *
 * For each image in /public/furniture-pics:
 *   - Outputs a full-size .webp at max 1600px wide, quality 78
 *   - Outputs a -thumb.webp at 600px wide, quality 72 (used in gallery grid)
 */

import sharp from 'sharp';
import { readdir, stat } from 'fs/promises';
import { join, basename, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const INPUT_DIR  = join(__dirname, '../public/furniture-pics');
const OUTPUT_DIR = INPUT_DIR; // Output alongside originals

const SUPPORTED = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];

async function optimizeImages() {
  const files = await readdir(INPUT_DIR);
  const images = files.filter((f) => {
    const ext = extname(f).toLowerCase();
    return SUPPORTED.includes(ext) && !f.includes('-thumb') && !f.endsWith('.webp');
  });

  if (images.length === 0) {
    console.log('No images to optimize (or all already .webp).');
    return;
  }

  console.log(`\nOptimizing ${images.length} images...\n`);
  let totalSaved = 0;

  for (const file of images) {
    const inputPath  = join(INPUT_DIR, file);
    const name       = basename(file, extname(file));
    const fullOut    = join(OUTPUT_DIR, `${name}.webp`);
    const thumbOut   = join(OUTPUT_DIR, `${name}-thumb.webp`);

    try {
      const before = (await stat(inputPath)).size;

      // Full version — max 1600px wide
      await sharp(inputPath)
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 78, effort: 4 })
        .toFile(fullOut);

      // Thumbnail — 600px wide
      await sharp(inputPath)
        .resize({ width: 600, withoutEnlargement: true })
        .webp({ quality: 72, effort: 4 })
        .toFile(thumbOut);

      const afterFull  = (await stat(fullOut)).size;
      const afterThumb = (await stat(thumbOut)).size;
      const saved = before - afterFull;
      totalSaved += saved;

      console.log(
        `✓ ${file}\n` +
        `   Original: ${(before / 1024).toFixed(0)} KB\n` +
        `   Full webp: ${(afterFull / 1024).toFixed(0)} KB  |  Thumb: ${(afterThumb / 1024).toFixed(0)} KB\n` +
        `   Saved: ${(saved / 1024).toFixed(0)} KB`
      );
    } catch (err) {
      console.error(`✗ ${file}: ${err.message}`);
    }
  }

  console.log(`\n✅ Done. Total saved: ${(totalSaved / 1024).toFixed(0)} KB`);
}

optimizeImages().catch(console.error);
