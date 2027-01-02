// The studio site has its own domain. With VITE_STUDIO_ROOT=/ this assembles it in dist-studio/.
// Otherwise, once MOVED is true, the old addresses on the personal site forward to it.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const DOMAIN = 'scrantonanimation.com';
const MOVED = false;
const OLD = 'https://pritamlaskar.github.io';
const NEW = `https://${DOMAIN}`;
const folder = 'dist/scranton-animation-lab';
const pages = readdirSync(folder).filter((f) => f.endsWith('.html'));
const moved = (f) => `${NEW}/${f === 'index.html' ? '' : f}`;

if (process.env.VITE_STUDIO_ROOT === '/') {
  rmSync('dist-studio', { recursive: true, force: true });
  mkdirSync('dist-studio');
  for (const dir of ['art', 'assets']) cpSync(`dist/${dir}`, `dist-studio/${dir}`, { recursive: true });
  for (const file of pages) {
    const html = readFileSync(`${folder}/${file}`, 'utf8')
      .replaceAll(`${OLD}/scranton-animation-lab/`, `${NEW}/`)
      .replaceAll(`${OLD}/art/`, `${NEW}/art/`);
    writeFileSync(`dist-studio/${file}`, html);
  }
  const urls = pages.map((f) => `  <url><loc>${moved(f)}</loc></url>`).join('\n');
  writeFileSync('dist-studio/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  writeFileSync('dist-studio/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${NEW}/sitemap.xml\n`);
  writeFileSync('dist-studio/CNAME', `${DOMAIN}\n`);
} else if (MOVED) {
  for (const file of pages) {
    const to = moved(file);
    writeFileSync(`${folder}/${file}`, `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8" /><title>Moved to ${DOMAIN}</title>
<link rel="canonical" href="${to}" /><meta http-equiv="refresh" content="0; url=${to}" />
<script>location.replace('${to}' + location.search + location.hash)</script></head>
<body><p>This page has moved to <a href="${to}">${to}</a>.</p></body></html>
`);
  }
  const map = readFileSync('dist/sitemap.xml', 'utf8').split('\n').filter((l) => !l.includes('/scranton-animation-lab/')).join('\n');
  writeFileSync('dist/sitemap.xml', map);
}
