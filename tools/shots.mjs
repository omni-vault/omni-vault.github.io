#!/usr/bin/env node
// Takes the pictures of the desktop app for the website: the app's real window with made-up accounts, light and dark.
//
//   node tools/shots.mjs ../OmniVault-Desktop
//
// Needs Playwright with Chromium. Writes img/app-*.webp and og-image.png, the preview that chats and social networks
// show for a link; that one also shows the popup of the demo. Run it again when the window of the app has changed.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const checkout = process.argv[2];
if (!checkout) {
  console.error('usage: node tools/shots.mjs <checkout of OmniVault-Desktop>');
  process.exit(1);
}
const { chromium } = createRequire(import.meta.url)('playwright');
const ui = join(resolve(checkout), 'ui');
const site = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(site, 'img');
const TYPES = { '.json': 'application/json', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };
const server = createServer((req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname; // resolves every ".."
    const file = path.startsWith('/site/') ? join(site, path.slice(6)) : join(ui, basename(path) || 'index.html');
    const data = readFileSync(file);
    res.setHeader('content-type', `${TYPES[extname(file)] ?? 'text/plain'}; charset=utf-8`);
    res.end(data);
  } catch { res.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const base = `http://127.0.0.1:${server.address().port}`;

/** Plays the core of the app with sample accounts. */
function mock() {
  const caps = { write: true, types: [1, 2, 3, 4, 5], folders: true, moves: true, favorites: true, trash: true, fields: true, totp: true, notes: true, attachments: true, passkeys: true, history: true, share: false };
  const accounts = [
    { key: 'a', kind: 'bitwarden', email: 'Personal', server: 'https://vault.bitwarden.com', count: 86 },
    { key: 'b', kind: 'passbolt', email: 'Team', server: 'https://passbolt.example.com', count: 31 },
    { key: 'c', kind: 'kdbx', email: 'Family.kdbx', server: '/home/ada/Family.kdbx', count: 24 },
    { key: 'd', kind: 'pass', email: 'Servers', server: '/home/ada/.password-store', count: 12 },
  ].map((a) => ({ ...a, online: true, unlocked: true, caps }));
  const folders = [['f1', 'Work', 'a', 18], ['f2', 'Shopping', 'a', 22], ['f3', 'Infrastructure', 'b', 9]].map(([id, name, account, count]) => ({ id, name, account, count }));
  const items = [
    ['a', 1, 'Example Mail', 'ada@example.com', true, true],
    ['b', 1, 'Build server', 'deploy@example.com', false, true],
    ['a', 1, 'City library', 'ada.byron', false, false],
    ['c', 1, 'Electricity', 'family@example.net', false, false],
    ['a', 3, 'Example Bank card', 'Visa, *4242', true, false],
    ['b', 1, 'Issue tracker', 'ada@example.com', false, true],
    ['c', 1, 'Media server', 'family', false, false],
    ['d', 1, 'node-1.example.org', 'root', false, false],
    ['d', 1, 'node-2.example.org', 'root', false, false],
    ['a', 1, 'Online shop', 'ada@example.com', false, true],
    ['a', 2, 'Recovery codes', '', false, false],
    ['c', 1, 'Streaming', 'family@example.net', true, false],
    ['b', 1, 'Team calendar', 'team@example.com', false, false],
    ['a', 1, 'Travel account', 'ada@example.com', false, false],
  ].map(([account, type, title, subtitle, favorite, totp], i) => ({ id: `i${i}`, account, type, title, subtitle, favorite, totp, password: type === 1, uri: 'https://example.com/' }));
  const item = {
    id: 'i0', account: 'a', type: 1, name: 'Example Mail', notes: 'Shared calendar: see Team.', favorite: true, folderId: 'f1', deleted: false, reprompt: false, organization: false, editable: true, canEdit: true, revisionDate: '2026-12-01T10:00:00Z',
    login: { username: 'ada@example.com', password: 'sample-password', totp: 'otpauth://totp/x?secret=JBSWY3DPEHPK3PXP', uris: ['https://mail.example.com/'], passkeys: [] },
    fields: [], history: [], attachments: [],
  };
  const answers = {
    settings_get: { language: 'en', autolockSecs: 300, clipboardSecs: 30, hotkey: 'CommandOrControl+Shift+Space', closeToTray: true, showOnStart: true, syncMins: 10, lockWithScreen: true, pin: false, maxSessionHours: 0, offlineDays: 0, hideFromCapture: true, canHideFromCapture: true, canSeeScreenLock: true, noCopy: false },
    hello_status: { system: false, ready: false, set: false, restart: false, items: [] },
    autotype_target: { supported: false },
    browsers_status: { open: false, waiting: null, hosts: [], browsers: [] },
    saved_accounts: accounts,
    list_items: { locked: false, total: items.length, items, accounts, folders, online: true, counts: { all: 153, favorites: 9, type1: 131, type2: 11, type3: 5, type4: 3, type5: 3, nofolder: 104, trash: 2 } },
    get_item: item, totp_code: { code: '492039', remaining: 21 }, password_strength: 4,
    fill_view: { no: 1, browser: 'Firefox', several: true, accounts: 4, foreign: false, total: 2, page: { sub: 'mail.', domain: 'example.com', port: null, secure: true, punycode: false },
      items: [{ id: 'i0', title: 'Example Mail', user: 'ada@example.com', account: 'Personal', uris: ['https://mail.example.com/'], write: true, fit: 'fits' }, { id: 'i12', title: 'Team calendar', user: 'team@example.com', account: 'Team', uris: ['https://example.com/'], write: true, fit: 'fits' }] },
  };
  window.__TAURI__ = { core: { invoke: async (cmd) => structuredClone(answers[cmd] ?? null) }, event: { listen: async () => () => {} } };
}

const SHOTS = [
  ['app-window', '', 900, 760, "openItem('i0')"],
  ['app-confirm', 'fill.html', 460, 340, "document.querySelector('#choices button').click()"],
];
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const colorScheme of ['light', 'dark']) {
  for (const [name, path, width, height, run] of SHOTS) {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, colorScheme });
    const page = await context.newPage();
    page.on('pageerror', (e) => { console.error(`${name}: ${e.message}`); process.exitCode = 1; });
    await page.addInitScript(mock);
    await page.goto(`${base}/${path}`);
    await page.waitForTimeout(200);
    await page.evaluate(run);
    await page.waitForTimeout(900);
    const png = (await page.screenshot()).toString('base64');
    // Chromium itself turns the picture into WebP, so no other program is needed
    const webp = await context.newPage().then((p) => p.evaluate(async (data) => {
      const image = new Image();
      image.src = `data:image/png;base64,${data}`;
      await image.decode();
      const canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height });
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', 0.9).split(',')[1];
    }, png));
    writeFileSync(join(out, `${name}-${colorScheme}.webp`), Buffer.from(webp, 'base64'));
    if (process.env.PNG_DIR) writeFileSync(join(process.env.PNG_DIR, `${name}-${colorScheme}.png`), Buffer.from(png, 'base64'));
    await context.close();
  }
}

const PREVIEW = `<!doctype html><link rel="stylesheet" href="/site/site.css"><style>
body { width: 1400px; height: 560px; overflow: hidden; position: relative; background: linear-gradient(100deg, #2a0a17, #430d24); color: #fff; }
.text { position: absolute; left: 80px; top: 92px; width: 520px; }
.name { display: flex; align-items: center; gap: 22px; font-weight: 800; font-size: 60px; letter-spacing: -.03em; line-height: 1; }
.name img { width: 84px; height: 84px; }
h1 { font-size: 46px; line-height: 1.12; letter-spacing: -.025em; font-weight: 700; margin: 40px 0 22px; }
p { font-size: 23px; line-height: 1.45; margin: 0; color: #f6c9da; }
.shot { position: absolute; border-radius: 12px; box-shadow: 0 20px 60px #000a; }
</style><div class="text"><div class="name"><img src="/site/icon.svg" alt="">OmniVault</div>
<h1>All your password managers in one place</h1><p>Desktop app and browser extension.<br>Open source. No tracking, no servers of its own.</p></div>
<img class="shot" style="left:650px;top:64px;width:640px" src="/site/img/app-window-light.webp" alt="">
<iframe class="shot" style="left:976px;top:112px;width:392px;height:614px;border:0" src="/site/demo/index.html"></iframe>`;
const page = await browser.newPage({ viewport: { width: 1400, height: 560 }, colorScheme: 'light' });
await page.route('**/preview', (route) => route.fulfill({ contentType: 'text/html', body: PREVIEW }));
await page.goto(`${base}/preview`);
await page.waitForTimeout(2500);
await page.screenshot({ path: join(site, 'og-image.png') });
await browser.close();
server.close();
console.log(`${SHOTS.length * 2} pictures written to img/, and og-image.png`);
