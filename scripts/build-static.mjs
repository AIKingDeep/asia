import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');

const entries = [
  'index.html',
  'tech.html',
  'cases.html',
  'contact.html',
  'css',
  'js',
  '_headers',
  '_redirects',
  'robots.txt'
];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const entry of entries) {
  const source = join(root, entry);

  if (!existsSync(source)) {
    continue;
  }

  cpSync(source, join(dist, entry), { recursive: true });
}

console.log(`Static site built to ${dist}`);
