title: Contribute
description: Report problems, improve translations, change the code or edit this wiki.
---
## Report a problem

Open an issue in the repository it belongs to:

- [Browser extension and local helper](https://github.com/omni-vault/OmniVault/issues)
- [Desktop app](https://github.com/omni-vault/OmniVault-Desktop/issues)

Say what you did, what you expected and what happened, with your browser, operating system and OmniVault version. Never include passwords, tokens or real entries.

Security problems do not belong in public issues. [Report them privately](security.md#report-a-vulnerability).

## Improve a translation

The interface is translated into eight languages, and corrections from native speakers are welcome. The texts are in [`src/i18n/locales`](https://github.com/omni-vault/OmniVault/tree/main/src/i18n/locales), one file per language. The German text is the key and must stay as it is. `npm test` checks that nothing is missing.

## Work on the extension

```
git clone https://github.com/omni-vault/OmniVault.git
cd OmniVault
npm install
npm run build
npm test
```

The [development guide](https://github.com/omni-vault/OmniVault/blob/main/DEVELOPMENT.md) describes the structure, the tests against real servers and the security rules in the code. A few principles apply to every change:

- Cryptography comes from the browser or from established libraries.
- No code is taken from the official password manager apps.
- Interfaces and web pages have no third-party dependencies.
- Security implications are explained in the interface next to the setting or action, and in this wiki.
- A change to a password manager also updates its row in the [feature list](https://github.com/omni-vault/OmniVault/blob/main/FEATURES.md).

## Work on the desktop app

The app is written in Rust with Tauri. Its [README](https://github.com/omni-vault/OmniVault-Desktop#readme) describes the structure, the build and the tests. The same principles apply.

## Edit this wiki

Every page has an **Edit this page on GitHub** link at the end. The pages are Markdown files in [`wiki-src`](https://github.com/omni-vault/omni-vault.github.io/tree/main/wiki-src), and changes arrive as pull requests.

If you work on a clone, rebuild the pages and commit the result too:

```
node tools/wiki.mjs
```

The script needs only Node.js. It stops if a link points to a page or heading that does not exist. To add a page, create the file and list it in `wiki-src/nav.json`.

Write in English, use the names from the English interface, say whether you mean the app or the extension, and describe only what is in a released version. If a feature affects security, say so right next to it in a note that starts with **Security:**.
