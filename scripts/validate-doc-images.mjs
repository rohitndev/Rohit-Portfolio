/**
 * Document-image usage validator.
 * Reports how many of the 36 client-document images are referenced in the
 * built bundle, plus any unused or duplicate references.
 *
 *   npm run build && node scripts/validate-doc-images.mjs
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const manifest = JSON.parse(readFileSync('content/asset-manifest.json', 'utf8'));
const distDir = 'dist/assets';
const bundle = readdirSync(distDir)
  .filter((f) => f.endsWith('.js') || f.endsWith('.css') || f.endsWith('.html'))
  .map((f) => readFileSync(join(distDir, f), 'utf8'))
  .join('\n');
// include built index.html too
let html = '';
try { html = readFileSync('dist/index.html', 'utf8'); } catch { /* ignore */ }
const haystack = bundle + html;

const occurrences = (s) => haystack.split(s).length - 1;

const used = [];
const unused = [];
const duplicates = [];
for (const img of manifest) {
  const n = occurrences(img.public_path);
  if (n === 0) unused.push(img.filename);
  else used.push(img.filename);
  if (n > 1) duplicates.push(`${img.filename} (×${n})`);
}

console.log('===== DOCUMENT IMAGE USAGE =====');
console.log(`Total document images : ${manifest.length}`);
console.log(`Used                  : ${used.length}`);
console.log(`Unused                : ${unused.length}`);
console.log(`Duplicate references  : ${duplicates.length}`);
if (unused.length) console.log('UNUSED:\n  - ' + unused.join('\n  - '));
if (duplicates.length) console.log('DUPLICATES:\n  - ' + duplicates.join('\n  - '));

const ok = manifest.length === 36 && used.length === 36 && unused.length === 0;
console.log(ok ? '\nRESULT: PASS — 36 total, 36 used, 0 unused' : '\nRESULT: FAIL');
process.exit(ok ? 0 : 1);
