title: OmniVault Desktop
nav: Desktop app (preview)
description: What the OmniVault desktop app can do today, how to build it, and what is still missing.
---
OmniVault Desktop puts the same idea into a window of its own: several password managers in one app, outside the browser.

> **The desktop app is a preview.** It has not been reviewed by others, and work on its security is still going on. Try it with a test vault, and do not make it your only way into an important one.

The app and the browser extension are separate programs. They do not exchange accounts, settings or entries.

## Security notes

- **Exports, mirrors, sharing and one-time codes** have the same consequences as in the extension. See [Import and export](import-export.md#export-your-entries) and [Copy, move, mirror and check](tools.md#mirror-one-account-to-another).
- **Copied values** can be read by other programs until they are cleared. The app asks Windows and Linux clipboard managers not to keep them, but programs can ignore that.
- **Weak key settings:** the app refuses to sign in to a Bitwarden or Vaultwarden account whose key derivation settings are far too weak, such as fewer than 5,000 PBKDF2 iterations. Raise them in the web vault first.
- **Auto-type** sends the username and password as keystrokes to the window that was active before. Make sure that this is the right window. Unlike the extension, the app cannot check the address of a website.
- **Bitwarden offline copies** are stored on your disk with their contents encrypted. How well they are protected depends on your master password and your key derivation settings in Bitwarden.
- **Your own build** does not update itself. Pull and build again regularly to get fixes.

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

Unlike the extension, the app opens `.kdbx` files directly and needs no helper for pass, gopass and the command-line programs.

## What it can do

- Search, create, edit, copy and move entries across accounts, and mirror them with rules
- Show one-time codes, attachments and password history
- Generate passwords and check them for weakness, reuse and known breaches
- Import and export files

Passkeys can be shown, kept and copied, but the app cannot sign in with them. Touch ID, an installer and automatic updates do not exist yet.

## Unlock with a PIN or Windows Hello

After the app has locked, a PIN or, on Windows, Windows Hello can open your accounts again. Set them up in the app's settings. The PIN has 4 to 12 digits, works until you close the app and is discarded after five wrong attempts. Windows Hello accepts your face, your fingerprint or your Windows Hello PIN, and it needs no installed version of the app.

The key is tied to Windows Hello. Without your confirmation, no program can read it.

> **Security:** anyone who knows your Windows Hello PIN can open OmniVault. Malicious software in your user account can show a Windows Hello prompt too, so confirm one only if you have just clicked in OmniVault.

### Also after a restart

Normally you need your master password after a restart. If you turn on **Also after a restart of OmniVault or the computer**, Windows Hello is enough. This needs a TPM 2.0, the security chip found in most current computers. KeePass and Passbolt accounts always ask for their password, because OmniVault does not store master passwords.

> **Security:** with this option, the keys of your accounts stay on your computer, encrypted with the key behind Windows Hello. It is off by default. Leave it off if other people know your Windows Hello PIN. To delete the stored keys, turn the option off again or choose **Use the master password** on the lock screen.

### Entries that ask for the master password

Some entries ask for the master password before they open. You can let Windows Hello answer instead, separately for each account: enter the master password once and tick **From now on, accept Windows Hello instead for this account**. Exports do not accept Windows Hello.

> **Security:** the extra question then protects these entries only as well as your Windows Hello PIN. You can turn this off for each account in the settings.

Setting up, locking and unlocking have been tried on Windows 11. The restart option and the protected entries have not been tested on Windows yet.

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
