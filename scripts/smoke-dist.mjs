import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';

const dist = resolve('dist');
const html = await readFile(resolve(dist, 'index.html'), 'utf8');
const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map((match) => match[1]);
if (!assets.some((asset) => asset.endsWith('.js')) || !assets.some((asset) => asset.endsWith('.css'))) {
  throw new Error('Production HTML must reference both JavaScript and CSS assets.');
}
for (const asset of assets) await access(resolve(dist, asset));
await assert.rejects(access(resolve(dist, 'francisco-soares-cv.pdf')), { code: 'ENOENT' });
await assert.rejects(access(resolve(dist, 'event-horizon.webp')), { code: 'ENOENT' });
const source = (await Promise.all(['src/main.ts', 'src/views.ts'].map((path) => readFile(resolve(path), 'utf8')))).join('\n');
for (const anchor of ['work', 'expertise', 'about', 'contact']) {
  if (!source.includes(`id="${anchor}"`)) throw new Error(`Missing internal anchor: #${anchor}`);
}
const bundle = (await Promise.all(assets.filter((asset) => asset.endsWith('.js'))
  .map((asset) => readFile(resolve(dist, asset), 'utf8')))).join('\n');
assert.ok(!bundle.includes('francisco-soares-cv.pdf'), 'Production bundle must omit the résumé download.');
for (const destination of [
  'https://github.com/fsoaz',
  'https://www.linkedin.com/in/francisco-soares-b89299427/',
  'https://github.com/fsoaz/enterprise-rag',
  'https://github.com/fsoaz/agentfirewall',
  'https://github.com/fsoaz/pix-collector',
  'https://github.com/fsoaz/proofpilot',
  'https://agentfirewall-rose.vercel.app/',
]) {
  assert.ok(bundle.includes(`"${destination}"`), `Missing external destination: ${destination}`);
}
console.log('Production assets, résumé removal, navigation anchors, and external destinations verified.');
