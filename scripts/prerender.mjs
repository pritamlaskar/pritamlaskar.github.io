// Writes each page's HTML into the build, so it is readable without JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pages } from '../dist-ssr/entry-server.js';

for (const [file, render] of Object.entries(pages)) {
  const path = `dist/${file}`;
  const html = readFileSync(path, 'utf8').replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
  writeFileSync(path, html);
}
rmSync('dist-ssr', { recursive: true, force: true });
