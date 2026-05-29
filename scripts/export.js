/**
 * Export script — produces a zero-dependency fallback.html
 *
 * Run: npm run export
 *
 * This script takes the built dist/index.html, inlines all referenced CSS and JS
 * assets from dist/assets/, and writes a single self-contained fallback.html.
 * If the Astro build breaks and the site needs to go live immediately,
 * drop fallback.html into Netlify Drop as a last resort.
 *
 * TODO (Session 3): implement full asset inlining.
 * For now this is a stub — run `npm run build` first, then this script
 * copies dist/index.html to fallback.html as a placeholder.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const distIndex = join(root, 'dist', 'index.html');
const fallbackOut = join(root, 'fallback.html');

if (!existsSync(distIndex)) {
  console.error('ERROR: dist/index.html not found. Run `npm run build` first.');
  process.exit(1);
}

const html = readFileSync(distIndex, 'utf8');

// TODO (Session 3): replace asset references with inlined content
// For now, copy as-is as a placeholder
writeFileSync(fallbackOut, html);
console.log('fallback.html written (stub — full inlining scheduled for Session 3)');
