title: Accounts in the app
nav: Accounts
description: Which password managers the OmniVault desktop app supports, how it opens KeePass files and what works offline.
---
You can open any number of accounts at once, also several of the same kind. The app shows their entries together or by account.

## Supported accounts

| Kind | Notes |
|---|---|
| Bitwarden, Vaultwarden | With Duo and SSO; security keys are experimental; accounts with encryption v2 are read-only; no accounts without a master password |
| KeePass files (`.kdbx`) | KDBX 4 can be read and changed, older formats only read |
| pass, gopass | Uses your store folder and GnuPG directly |
| HashiCorp Vault, OpenBao | KV version 2 |
| Passbolt | v4 and v5, including sharing |
| Psono | With authenticator app or YubiKey |
| 1Password, LastPass, Dashlane | Through the official programs; tested against simulated programs only; Dashlane is read-only |

The app needs no [local helper](helper.md). For pass, gopass, 1Password, LastPass and Dashlane, you install the manager's own programs, and the app uses them directly.

[Supported password managers](managers.md) compares this with the extension.

## KeePass files

The app opens `.kdbx` files directly, with a password, a key file or both. It can change files in the KDBX 4 format. Older formats can only be read.

## Bitwarden sign-in

- **Duo** opens in a separate window.
- **Single sign-on** opens in your browser. You still need your master password to decrypt the vault.
- **Security keys** are experimental and have not been tried with a real key. On Linux, keys that ask for a PIN do not work yet.

> **Security:** the app refuses to sign in to a Bitwarden or Vaultwarden account whose key derivation settings are far too weak, such as fewer than 5,000 PBKDF2 iterations. Raise them in the web vault first.

## Work offline

The app keeps a copy of your Bitwarden and Vaultwarden accounts, so that you can read them without a connection.

> **Security:** the copies are on your disk with their contents encrypted. How well they are protected depends on your master password and your key derivation settings in Bitwarden, because whoever steals a copy can try passwords without limit. In the [settings](desktop-settings.md) you can have copies deleted that were not renewed for some days.
