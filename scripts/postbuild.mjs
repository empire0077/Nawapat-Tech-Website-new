// Runs after `next build` (static export to ./out).
// The root layout is shared by both languages, so it always renders <html lang="en">.
// Rewrite it to lang="th" for every page under /th so crawlers see the right language.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = fileURLToPath(new URL('../out/', import.meta.url));

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []))
  );
  return files.flat();
}

const thaiPages = [
  ...(await htmlFiles(join(outDir, 'th'))),
  // Without trailingSlash, Next writes /th as out/th.html next to the folder.
  ...(await readdir(outDir)).filter((f) => f === 'th.html').map((f) => join(outDir, f)),
];

let changed = 0;
for (const file of thaiPages) {
  const html = await readFile(file, 'utf8');
  const updated = html.replace('<html lang="en"', '<html lang="th"');
  if (updated !== html) {
    await writeFile(file, updated);
    changed++;
  }
}
console.log(`postbuild: set lang="th" on ${changed} of ${thaiPages.length} Thai pages`);
