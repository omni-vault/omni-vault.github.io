title: Install the browser extension
nav: Install the extension
description: Install the OmniVault browser extension from the Chrome Web Store or Firefox Add-ons, or build it from source.
---
This page is about the browser extension. There is a separate page for the [desktop app](desktop-install.md).

## From your browser's store

- **Chrome, Edge, Brave and other Chromium browsers:** [OmniVault in the Chrome Web Store](https://chromewebstore.google.com/detail/omnivault/nkikoegklogmlgcecbmfcamcgjmpjkpi)
- **Firefox 140 or later on the desktop:** [OmniVault on Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/omnivault/)

Your browser keeps the extension up to date. Mobile browsers are not supported.

After installing, pin the OmniVault icon to your toolbar so that you can reach it with one click. Then [add your accounts](accounts.md).

## Try it first

The [OmniVault website](/index.html) has a live demo with sample accounts. It runs in the page and needs no installation.

## Build from source

You need [Node.js](https://nodejs.org/) and git.

```
git clone https://github.com/omni-vault/OmniVault.git
cd OmniVault
npm install
npm run build
```

This creates `dist/chrome` and `dist/firefox`.

- **Chromium browsers:** open `chrome://extensions`, turn on *Developer mode*, click *Load unpacked* and select `dist/chrome`.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, click *Load Temporary Add-on…* and select `dist/firefox/manifest.json`. Firefox removes temporary add-ons when it closes.

An unpacked build in a Chromium browser has its own extension ID. You need that ID if you also use the [local helper](helper.md#register-the-helper).

> **Security:** your browser does not update a build you loaded yourself, so security fixes reach you only when you build again. For everyday use, take the version from the store. Install OmniVault only from the two store pages above or from its own repository.

## Check a release

The packages in the stores are built from the public source with `npm run package`, and the same source always gives identical archives. Each [release on GitHub](https://github.com/omni-vault/OmniVault/releases) carries the packages and a `SHA256SUMS` file, so you can build the version yourself and compare. [Build targets](build-targets.md) explains what each package is for.

## Uninstall

Removing OmniVault from your browser deletes everything it stored there. Your vaults are not affected. If you installed the local helper, [remove it as well](helper.md#update-or-remove-the-helper).
