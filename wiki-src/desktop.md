title: OmniVault Desktop
nav: Desktop app (preview)
description: What the OmniVault desktop app can do today, how to build it, and what is still missing.
---
OmniVault Desktop puts the same idea into a window of its own: several password managers in one app, outside the browser.

> **The desktop app is a preview.** It has not been reviewed by others, and work on its security is still going on. Try it with a test vault, and do not make it your only way into an important one.

The app and the browser extension are separate programs. They do not exchange accounts, settings or entries.

## Security notes

- **Exports, mirrors, sharing and one-time codes** have the same consequences as in the extension. See [Import and export](import-export.md#export-your-entries) and [Copy, move, mirror and check](tools.md#mirror-one-account-to-another).
- **Copied values** can be read by other programs, and clipboard histories may keep them.
- **Auto-type** sends the username and password as keystrokes to the window that was active before. Make sure that this is the right window. Unlike the extension, the app cannot check the address of a website.
- **Bitwarden offline copies** are stored on your disk with their contents encrypted. How well they are protected depends on your master password and your key derivation settings in Bitwarden.
- **Your own build** does not update itself. Pull and build again regularly to get fixes.

## Supported accounts

| Kind | Notes |
|---|---|
| Bitwarden, Vaultwarden | No Duo, SSO, security keys as second factor or encryption v2 yet |
| KeePass files (`.kdbx`) | KDBX 4 can be read and changed, older formats only read |
| pass, gopass | Uses your store folder and GnuPG directly |
| HashiCorp Vault, OpenBao | KV version 2 |
| Passbolt | v4 and v5, including sharing |
| Psono | With authenticator app or YubiKey |
| 1Password, LastPass, Dashlane | Through the official programs; tested against simulated programs only; Dashlane is read-only |

Unlike the extension, the app opens `.kdbx` files directly and needs no helper for pass, gopass and the command-line programs.

## What it can do

- Search, create, edit, copy and move entries across accounts, and mirror them with rules
- Show one-time codes, attachments and password history
- Generate passwords and check them for weakness, reuse and known breaches
- Import and export files

Passkeys can be shown, kept and copied, but the app cannot sign in with them. Biometric unlock, an installer and automatic updates do not exist yet.

## Platforms

The app is developed and tested on Linux. It can also be built for Windows, where it is less tested. On macOS it is untested.

## Get it

There are no official downloads yet. You need [Rust](https://www.rust-lang.org/tools/install) and, on Linux, the WebKitGTK development packages listed in the [repository](https://github.com/omni-vault/OmniVault-Desktop#build-and-measure-linux). Then run:

```
git clone https://github.com/omni-vault/OmniVault-Desktop.git
cd OmniVault-Desktop
cargo build --release -p omnivault-app --features omnivault-app/custom-protocol
```

The finished program is in `target/release`. Please [report what does not work](https://github.com/omni-vault/OmniVault-Desktop/issues).
