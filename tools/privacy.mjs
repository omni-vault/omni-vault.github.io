#!/usr/bin/env node
// Builds privacy.html from PRIVACY.md of the OmniVault repository. No dependencies.
//
//   node tools/privacy.mjs ../OmniVault/PRIVACY.md
//
// Handles the Markdown that PRIVACY.md uses: headings, paragraphs, bullet lists, pipe tables,
// **bold**, *italic*, `code` and [links](url). Relative links point into the OmniVault repository.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const REPO = 'https://github.com/omni-vault/OmniVault';
const source = process.argv[2];
if (!source) {
  console.error('usage: node tools/privacy.mjs <path to PRIVACY.md>');
  process.exit(1);
}
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'privacy.html');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function href(url) {
  if (/^[a-z]+:/i.test(url) || url.startsWith('#')) return url;
  const path = url.replace(/^\.\//, '');
  return `${REPO}/${path.endsWith('/') ? 'tree' : 'blob'}/main/${path}`;
}

function inline(text) {
  const codes = [];
  let s = text.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${esc(href(u))}">${t}</a>`)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
  // code spans inside link text keep their link
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`);
}

const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

const lines = readFileSync(source, 'utf8').replace(/\r\n/g, '\n').split('\n');
let title = 'Privacy Policy';
let updated = '';
const html = [];
const toc = [];

for (let i = 0; i < lines.length;) {
  const line = lines[i];
  if (!line.trim()) { i++; continue; }

  const h = /^(#{1,4})\s+(.*)$/.exec(line);
  if (h) {
    const level = h[1].length;
    if (level === 1) title = h[2].trim();
    else {
      const id = slug(h[2]);
      if (level === 2) toc.push({ id, text: inline(h[2]) });
      html.push(`<h${level} id="${id}">${inline(h[2])}</h${level}>`);
    }
    i++;
    continue;
  }

  if (/^\|/.test(line) && /^\|[\s|:-]+\|$/.test(lines[i + 1] || '')) {
    const head = cells(line);
    i += 2;
    const rows = [];
    while (i < lines.length && /^\|/.test(lines[i])) rows.push(cells(lines[i++]));
    html.push('<div class="table"><table>',
      `<thead><tr>${head.map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead>`,
      '<tbody>',
      ...rows.map((r) => `<tr>${r.map((c, j) => j === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`).join('')}</tr>`),
      '</tbody></table></div>');
    continue;
  }

  if (/^[-*]\s+/.test(line)) {
    const items = [];
    while (i < lines.length && lines[i].trim()) {
      if (/^[-*]\s+/.test(lines[i])) items.push(lines[i].replace(/^[-*]\s+/, ''));
      else items[items.length - 1] += ' ' + lines[i].trim();
      i++;
    }
    html.push('<ul>', ...items.map((t) => `<li>${inline(t)}</li>`), '</ul>');
    continue;
  }

  const para = [];
  while (i < lines.length && lines[i].trim() && !/^(#|\||[-*]\s)/.test(lines[i])) para.push(lines[i++].trim());
  const text = para.join(' ');
  const date = /^\*Last updated:\s*(.+)\*$/.exec(text);
  if (date) updated = date[1];
  else html.push(`<p>${inline(text)}</p>`);
}

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="What data the OmniVault browser extension and desktop app handle, where it is kept and where it is sent.">
<link rel="canonical" href="https://omnivau.lt/privacy.html">
<meta property="og:type" content="article">
<meta property="og:url" content="https://omnivau.lt/privacy.html">
<meta property="og:title" content="OmniVault Privacy Policy">
<meta property="og:description" content="What data the OmniVault browser extension and desktop app handle, where it is kept and where it is sent.">
<meta property="og:site_name" content="OmniVault">
<meta property="og:image" content="https://omnivau.lt/og-image.png">
<meta property="og:image:width" content="1400">
<meta property="og:image:height" content="560">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ff4d9a">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="site.css">
<style>
.policy { padding: 64px 0 88px; }
.policy .wrap { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 56px; align-items: start; }
.policy h1 { font-size: clamp(36px, 5vw, 56px); line-height: 1.05; letter-spacing: -.03em; font-weight: 800; margin: 0 0 12px; text-wrap: balance; }
.policy .meta { color: var(--muted); margin: 0 0 40px; font-size: 15px; }
.policy article { max-width: 46em; min-width: 0; }
.policy h2 { font-size: 26px; line-height: 1.2; letter-spacing: -.015em; margin: 56px 0 14px; padding-top: 14px; border-top: 2px solid var(--accent); scroll-margin-top: 80px; }
.policy h3 { font-size: 19px; margin: 32px 0 10px; scroll-margin-top: 80px; }
.policy p, .policy ul { margin: 0 0 16px; }
.policy ul { padding-left: 1.2em; }
.policy li { margin-bottom: 8px; }
.policy li::marker { color: var(--accent); }
.policy .table { overflow-x: auto; margin: 8px 0 24px; border: 1px solid var(--border); border-radius: 12px; background: var(--panel); }
.policy table { border-collapse: collapse; font-size: 15px; line-height: 1.5; min-width: 720px; }
.policy th, .policy td { text-align: left; vertical-align: top; padding: 14px 16px; }
.policy thead th { font-size: 13px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); border-bottom: 1px solid var(--border); }
.policy tbody tr + tr > * { border-top: 1px solid var(--border); }
.policy tbody th { font-weight: 400; width: 26%; }
.policy th code, .policy a code { font-size: .86em; background: var(--accent-soft); padding: 1px 5px; border-radius: 4px; }
.policy tbody td:nth-child(2) { width: 22%; color: var(--muted); }
.toc { position: sticky; top: 92px; font-size: 14px; }
.toc p { margin: 0 0 10px; font-weight: 700; font-size: 13px; text-transform: uppercase; letter-spacing: .05em; color: var(--muted); }
.toc ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.toc a { color: var(--muted); text-decoration: none; }
.toc a:hover { color: var(--text); }
@media (max-width: 900px) {
  .policy { padding: 40px 0 64px; }
  .policy .wrap { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .toc { display: none; }
}
@media print {
  .top, .toc, footer { display: none; }
  .policy .wrap { display: block; }
  .policy table { min-width: 0; }
}
</style>
</head>
<body>

<header class="top">
  <div class="wrap">
    <a class="brand" href="./" aria-label="OmniVault home"><svg class="logo" viewBox="0 0 20 20" aria-hidden="true"><rect width="20" height="20" rx="5"/><circle cx="10" cy="10" r="5.2"/><circle class="hub" cx="10" cy="10" r="1.6"/><path d="M11.99 5.2L12.53 3.9M14.8 8.01L16.1 7.47M14.8 11.99L16.1 12.53M11.99 14.8L12.53 16.1M8.01 14.8L7.47 16.1M5.2 11.99L3.9 12.53M5.2 8.01L3.9 7.47M8.01 5.2L7.47 3.9"/></svg>OmniVault</a>
    <nav aria-label="Site">
      <a href="./#app">Desktop app</a>
      <a href="./#extension">Browser extension</a>
      <a href="./#managers">Managers</a>
      <a href="./#security">Security</a>
      <a class="gh" href="wiki/">Wiki</a>
      <a class="gh" href="https://github.com/omni-vault">GitHub</a>
    </nav>
  </div>
</header>

<main class="policy">
  <div class="wrap">
    <nav class="toc" aria-label="On this page">
      <p>On this page</p>
      <ol>
${toc.map((t) => `        <li><a href="#${t.id}">${t.text}</a></li>`).join('\n')}
      </ol>
    </nav>
    <article>
      <h1>${inline(title)}</h1>
      <p class="meta">${updated ? `Last updated: ${esc(updated)}. ` : ''}This page shows <a href="${REPO}/blob/main/PRIVACY.md">PRIVACY.md</a> from the OmniVault repository, where its <a href="${REPO}/commits/main/PRIVACY.md">history</a> is kept.</p>
${html.map((l) => '      ' + l).join('\n')}
    </article>
  </div>
</main>

<footer>
  <div class="wrap">
    <div>
      <p>OmniVault is licensed under the Mozilla Public License 2.0. © The OmniVault contributors.</p>
      <p>Bitwarden, Passbolt, 1Password, LastPass, Proton Pass and KeePassXC are trademarks of their respective owners and are named only to describe compatibility.</p>
    </div>
    <nav aria-label="Project links">
      <a href="wiki/">Wiki</a>
      <a href="https://github.com/omni-vault/OmniVault-Desktop">Source code of the app</a>
      <a href="https://github.com/omni-vault/OmniVault">Source code of the extension</a>
      <a href="wiki/contribute.html#report-a-problem">Report a bug</a>
      <a href="privacy.html">Privacy policy</a>
      <a href="https://github.com/omni-vault/OmniVault/blob/main/LICENSE">License</a>
    </nav>
  </div>
</footer>
</body>
</html>
`;

writeFileSync(out, page);
console.log(`wrote ${out}`);
