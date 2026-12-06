// Launch check (build step 11): fail the build on dead or placeholder links.
// Checks every href in dist/: no "#" or "[PLACEHOLDER]" links, every internal
// page and #anchor must exist. External links are only checked for https.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p);
});
walk(dist);

const ids = new Map(pages.map((p) => [p, new Set([...readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const pageFor = (path) => {
  const clean = path.replace(/\/$/, '');
  for (const c of [join(dist, clean, 'index.html'), join(dist, clean + '.html'), join(dist, clean)]) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
};

const problems = [];
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const where = relative(dist, page);
  if (/\[[A-Z][A-Z :_-]{3,}\]/.test(html.replace(/<[^>]+>/g, ' '))) problems.push(`${where}: placeholder text like [ADD ...]`);
  for (const [, href] of html.matchAll(/\shref="([^"]*)"/g)) {
    if (href === '' || href === '#') { problems.push(`${where}: empty or "#" link`); continue; }
    if (/^(mailto:|tel:)/.test(href)) continue;
    if (/^http:\/\//.test(href)) { problems.push(`${where}: insecure link ${href}`); continue; }
    if (/^https:\/\//.test(href)) continue;
    const [pathPart, hash] = href.split('#');
    const path = pathPart.split('?')[0];
    const target = path ? pageFor(path) : page;
    if (!target) { problems.push(`${where}: missing page ${href}`); continue; }
    if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) problems.push(`${where}: missing anchor ${href}`);
  }
}

if (problems.length) {
  console.error(`Link check failed (${problems.length}):\n` + problems.map((p) => `  - ${p}`).join('\n'));
  process.exit(1);
}
console.log(`Link check passed: ${pages.length} pages, no dead or placeholder links.`);
