#!/usr/bin/env node
// Builds the wiki (wiki/) from the Markdown pages in wiki-src/. No dependencies.
//
//   node tools/wiki.mjs           write wiki/*.html, wiki/search.json and the wiki entries of sitemap.xml
//   node tools/wiki.mjs --check   write nothing; fail if the committed files are not up to date
//
// Every page starts with "title:" and "description:" lines and a "---" line. wiki-src/nav.json sets the order.
// Markdown: ## and ### headings, paragraphs, nested - and 1. lists (two or three spaces), pipe tables, ``` blocks,
// > notes, **bold**, *italic*, `code`, [links](url). Raw HTML is escaped. Links to other pages are written as
// [text](page.md#heading); the build fails if a page or heading does not exist.

import { mkdirSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'wiki-src');
const OUT = join(root, 'wiki');
const SITE = 'https://omnivau.lt';
const REPO = 'https://github.com/omni-vault/omni-vault.github.io';
const check = process.argv.includes('--check');

const errors = [];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => s.toLowerCase().replace(/[`*'’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*\*|`/g, '').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1$2');
const fileOf = (id) => (id === 'index' ? './' : `${id}.html`);

// ---------- read ----------

const nav = JSON.parse(readFileSync(join(SRC, 'nav.json'), 'utf8'));
const order = nav.flatMap((g) => g.pages);
const pages = new Map();
for (const id of order) {
  const [head, ...rest] = readFileSync(join(SRC, `${id}.md`), 'utf8').split(/^---$/m);
  const meta = Object.fromEntries(head.trim().split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  if (!meta.title || !meta.description) errors.push(`${id}.md: title or description missing`);
  pages.set(id, { id, ...meta, body: rest.join('---').trim(), headings: [], sections: [], links: [] });
}
for (const f of readdirSync(SRC)) {
  if (f.endsWith('.md') && !pages.has(f.slice(0, -3))) errors.push(`${f} is not listed in nav.json`);
}

// ---------- Markdown ----------

function link(page, url) {
  if (/^https?:/.test(url)) return url;
  if (url.startsWith('/')) {
    if (!existsSync(join(root, url.replace(/[?#].*/, '')))) errors.push(`${page.id}.md: ${url} does not exist`);
    return `..${url}`;
  }
  const [, id = page.id, hash] = url.match(/^(?:([a-z0-9-]+)\.md)?(?:#(.+))?$/) ?? [];
  if (!url || !pages.has(id)) { errors.push(`${page.id}.md: unknown link ${url}`); return '#'; }
  if (hash) page.links.push([id, hash]);
  return (id === page.id && hash ? '' : fileOf(id)) + (hash ? `#${hash}` : '');
}

function inline(page, text) {
  const codes = [];
  const s = text.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  return esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${link(page, u)}">${t}</a>`)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[i])}</code>`);
}

const LIST = /^(\s*)(-|\d+\.) (.*)$/;

function blocks(page, lines) {
  const out = [];
  const record = (text) => page.sections.at(-1).text.push(plain(text));
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (line.startsWith('```')) {
      const code = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) code.push(lines[i]);
      if (i === lines.length) errors.push(`${page.id}.md: code block is not closed`);
      i++;
      record(code.join(' '));
      out.push(`<pre tabindex="0"><code>${esc(code.join('\n'))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(##|###) (.+)$/);
    if (heading) {
      const [, marks, text] = heading;
      const id = slug(text);
      if (page.headings.some((h) => h.id === id)) errors.push(`${page.id}.md: heading "${text}" occurs twice`);
      page.headings.push({ id, text: plain(text), level: marks.length });
      page.sections.push({ id, title: plain(text), text: [] });
      out.push(`<h${marks.length} id="${id}">${inline(page, text)}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></h${marks.length}>`);
      i++;
      continue;
    }
    if (line.startsWith('#')) errors.push(`${page.id}.md: only ## and ### headings are supported`);

    if (line.startsWith('>')) {
      const quote = [];
      for (; i < lines.length && lines[i].startsWith('>'); i++) quote.push(lines[i].replace(/^> ?/, ''));
      out.push(`<div class="note">${blocks(page, quote)}</div>`);
      continue;
    }

    if (line.startsWith('|')) {
      const rows = [];
      for (; i < lines.length && lines[i].startsWith('|'); i++) rows.push(lines[i].trim().slice(1, -1).split('|').map((c) => c.trim()));
      const [head, , ...body] = rows;
      if (body.some((r) => r.length !== head.length)) errors.push(`${page.id}.md: table "${head.join(' | ')}" has rows of different length`);
      for (const r of body) record(r.join(' '));
      const cells = (r, tag) => r.map((c, n) => (tag === 'td' && n === 0 ? `<th scope="row">${inline(page, c)}</th>`
        : `<${tag}${tag === 'th' ? ' scope="col"' : ''}>${inline(page, c)}</${tag}>`)).join('');
      out.push(`<div class="table" tabindex="0"><table><thead><tr>${cells(head, 'th')}</tr></thead><tbody>\n${body.map((r) => `<tr>${cells(r, 'td')}</tr>`).join('\n')}\n</tbody></table></div>`);
      continue;
    }

    const item = line.match(LIST);
    if (item) {
      const indent = item[1].length;
      const ordered = item[2] !== '-';
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(LIST);
        if (m && m[1].length === indent) {
          if ((m[2] !== '-') !== ordered) break;
          items.push([m[3]]);
          i++;
        } else if (/^\s/.test(lines[i]) && lines[i].search(/\S/) > indent) {
          items.at(-1).push(lines[i++]);
        } else if (!lines[i].trim() && lines.slice(i).find((l) => l.trim())?.search(/\S/) > indent) {
          items.at(-1).push(lines[i++]);
        } else break;
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>\n${items.map(([first, ...more]) => {
        const text = [first];
        while (more.length && more[0].trim() && !LIST.test(more[0]) && !more[0].trim().startsWith('```')) text.push(more.shift().trim());
        const depth = Math.min(...more.filter((l) => l.trim()).map((l) => l.search(/\S/)));
        record(text.join(' '));
        return `<li>${inline(page, text.join(' '))}${more.length ? `\n${blocks(page, more.map((l) => l.slice(depth)))}` : ''}</li>`;
      }).join('\n')}\n</${tag}>`);
      continue;
    }

    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#|>|\||```)/.test(lines[i]) && !(para.length && LIST.test(lines[i]))) para.push(lines[i++].trim());
    if (!para.length) { i++; continue; } // an unsupported heading, reported above
    record(para.join(' '));
    out.push(`<p>${inline(page, para.join(' '))}</p>`);
  }
  return out.join('\n');
}

for (const page of pages.values()) {
  page.sections.push({ id: '', title: page.title, text: [page.description] });
  page.html = blocks(page, page.body.split('\n'));
}
for (const page of pages.values()) {
  for (const [id, hash] of page.links) {
    if (!pages.get(id).headings.some((h) => h.id === hash)) errors.push(`${page.id}.md: ${id}.md has no heading #${hash}`);
  }
}

// ---------- page ----------

const LOGO = '<svg class="logo" viewBox="0 0 20 20" aria-hidden="true"><rect width="20" height="20" rx="5"/><circle cx="10" cy="10" r="5.2"/><circle class="hub" cx="10" cy="10" r="1.6"/><path d="M11.99 5.2L12.53 3.9M14.8 8.01L16.1 7.47M14.8 11.99L16.1 12.53M11.99 14.8L12.53 16.1M8.01 14.8L7.47 16.1M5.2 11.99L3.9 12.53M5.2 8.01L3.9 7.47M8.01 5.2L7.47 3.9"/></svg>';

const navHtml = (current) => nav.map((g) => `<p>${esc(g.title)}</p>
<ul>
${g.pages.map((id) => `<li><a href="${fileOf(id)}"${id === current ? ' aria-current="page"' : ''}>${esc(pages.get(id).nav ?? pages.get(id).title)}</a></li>`).join('\n')}
</ul>`).join('\n');

function render(page) {
  const url = `${SITE}/wiki/${page.id === 'index' ? '' : `${page.id}.html`}`;
  const title = page.id === 'index' ? 'OmniVault Wiki' : `${page.title} – OmniVault Wiki`;
  const n = order.indexOf(page.id);
  const step = (id, rel, label) => (id ? `<a rel="${rel}" href="${fileOf(id)}"><span>${label}</span>${esc(pages.get(id).title)}</a>` : '<span></span>');
  const toc = page.headings.filter((h) => h.level === 2);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:site_name" content="OmniVault">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1400">
<meta property="og:image:height" content="560">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ff4d9a">
<link rel="icon" href="../icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="preload" href="../fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../site.css">
<link rel="stylesheet" href="wiki.css">
<script src="wiki.js" defer></script>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>

<header class="top">
  <div class="wrap">
    <a class="brand" href="../" aria-label="OmniVault home">${LOGO}OmniVault</a>
    <nav aria-label="Site">
      <a href="../#app">Desktop app</a>
      <a href="../#extension">Browser extension</a>
      <a href="../#managers">Managers</a>
      <a href="../#security">Security</a>
      <a class="gh" href="./" aria-current="true">Wiki</a>
      <a class="gh" href="https://github.com/omni-vault">GitHub</a>
    </nav>
  </div>
</header>

<div class="wrap wiki">
<aside class="side">
<div class="search" id="search" role="search" hidden>
<input type="search" id="q" placeholder="Search the wiki" aria-label="Search the wiki" autocomplete="off" spellcheck="false">
<ul id="results" aria-label="Search results" hidden></ul>
<p id="search-status" role="status"></p>
</div>
<details class="menu" open>
<summary>All pages</summary>
<nav aria-label="Wiki pages">
${navHtml(page.id)}
</nav>
</details>
</aside>

<main id="content">
<article>
<h1>${esc(page.title)}</h1>
${page.html}
</article>
<nav class="steps" aria-label="Previous and next page">${step(order[n - 1], 'prev', 'Previous')}${step(order[n + 1], 'next', 'Next')}</nav>
<p class="edit"><a href="${REPO}/edit/main/wiki-src/${page.id}.md">Edit this page on GitHub</a></p>
</main>
${toc.length > 1 ? `
<nav class="toc" aria-label="On this page">
<p>On this page</p>
<ol>
${toc.map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join('\n')}
</ol>
</nav>
` : ''}</div>

<footer>
  <div class="wrap">
    <div>
      <p>OmniVault is licensed under the Mozilla Public License 2.0. © The OmniVault contributors.</p>
      <p>OmniVault is an independent project. Bitwarden, Passbolt, 1Password, LastPass, Dashlane, Proton Pass, KeePassXC, HashiCorp Vault, OpenBao and Psono are trademarks of their respective owners and are named only to describe compatibility.</p>
    </div>
    <nav aria-label="Project links">
      <a href="./">Wiki</a>
      <a href="https://github.com/omni-vault/OmniVault-Desktop">Source code of the app</a>
      <a href="https://github.com/omni-vault/OmniVault">Source code of the extension</a>
      <a href="./contribute.html#report-a-problem">Report a bug</a>
      <a href="../privacy.html">Privacy policy</a>
      <a href="https://github.com/omni-vault/OmniVault/blob/main/LICENSE">License</a>
    </nav>
  </div>
</footer>
</body>
</html>
`;
}

// ---------- write ----------

const files = new Map();
for (const page of pages.values()) files.set(join(OUT, `${page.id}.html`), render(page));
files.set(join(OUT, 'search.json'), `${JSON.stringify([...pages.values()].flatMap((p) => p.sections.map((s) => ({
  url: fileOf(p.id) + (s.id ? `#${s.id}` : ''), page: p.title, title: s.title, text: s.text.join(' '),
}))))}\n`);
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8').replace(/ {2}<url><loc>[^<]*\/wiki\/[^<]*<\/loc><\/url>\n/g, '');
files.set(join(root, 'sitemap.xml'), sitemap.replace('</urlset>', `${order.map((id) => `  <url><loc>${SITE}/wiki/${id === 'index' ? '' : `${id}.html`}</loc></url>\n`).join('')}</urlset>`));

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
const stale = existsSync(OUT) ? readdirSync(OUT).filter((f) => f.endsWith('.html') && !files.has(join(OUT, f))) : [];
if (check) {
  const old = [...files].filter(([f, text]) => !existsSync(f) || readFileSync(f, 'utf8') !== text).map(([f]) => f).concat(stale);
  if (old.length) {
    console.error(`Not up to date, run "node tools/wiki.mjs":\n${old.join('\n')}`);
    process.exit(1);
  }
  console.log('The wiki is up to date.');
} else {
  mkdirSync(OUT, { recursive: true });
  for (const [f, text] of files) writeFileSync(f, text);
  for (const f of stale) rmSync(join(OUT, f));
  console.log(`${pages.size} pages written to wiki/`);
}
