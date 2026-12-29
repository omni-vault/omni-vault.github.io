title: OmniVault Desktop
nav: Desktop app (preview)
description: What the OmniVault desktop app can do today, how to build it, and what is still missing.
---
OmniVault Desktop puts the same idea into a window of its own: several password managers in one app, outside the browser.

> **The desktop app is a preview.** It has not been reviewed by others, and work on its security is still going on. Try it with a test vault, and do not make it your only way into an important one.

The app and the browser extension are separate programs. They do not exchange accounts, settings or entries.

## Security notes

- **Exports, mirrors, sharing and one-time codes** have the same consequences as in the extension. Before an export, the app asks for the password of every account in it, or, for accounts without a password, for your PIN if one is set. After five wrong attempts it locks everything. See [Import and export](import-export.md#export-your-entries) and [Copy, move, mirror and check](tools.md#mirror-one-account-to-another).
- **Copied values** can be read by other programs until they are cleared. The app asks Windows and Linux clipboard managers not to keep them, but programs can ignore that.
- **Weak key settings:** the app refuses to sign in to a Bitwarden or Vaultwarden account whose key derivation settings are far too weak, such as fewer than 5,000 PBKDF2 iterations. Raise them in the web vault first.
- **Questions about changes:** the app asks before it uses a server without encryption (`http://`), a weaker key derivation than last time, a new or changed external program such as `gpg` or `op`, or a new or changed key of a Passbolt recipient. If you did not expect the change, refuse and find out why.
- **Auto-type** cannot see which field is active or check the address of a website. See [Auto-type](#auto-type).
- **Bitwarden offline copies** are stored on your disk with their contents encrypted. How well they are protected depends on your master password and your key derivation settings in Bitwarden. In the settings you can have copies deleted that were not renewed for some days.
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

## Auto-type

Auto-type enters the username, Tab and the password into the window that was active before OmniVault. Click into the username field there, open OmniVault, select the entry and check the window name next to **Type into**. The app asks before it types into a program for the first time, separately for each entry. For browsers, terminals, remote desktops and runtimes such as Java it asks every time.

> **Security:** the app cannot see which field is active. If another window comes to the front, typing stops, but a few characters can still end up there. In a browser the app sees only the page title, and a fake page can choose any title. Use the browser extension for websites, because it checks the address. Browsers that the app does not know are treated like ordinary programs.

Under **Options** next to an entry you can let auto-type press Enter at the end and remove confirmed programs. Enter is off by default, so that you can check where the text went before you send it.

Auto-type works on Windows and on Linux with X11. It is off with Wayland and on macOS, where the app cannot tell which window is active. It has not been tested on Windows yet.

## Security settings

| Setting | Default | What to consider |
|---|---|---|
| Lock the vault after | 5 minutes | Until then, anyone at your computer can open and copy your passwords. |
| Also lock when the screen is locked or the computer was asleep | On | On some Linux systems the app cannot notice a locked screen. The settings then say so. |
| Ask for the master passwords again after | Off | Ends the session even while you are working, and also with a PIN, Windows Hello or after a restart. |
| Clear the clipboard after | 30 seconds | Until then, other programs can read what you copied. |
| Turn off copying to the clipboard | Off | Protects against programs that read the clipboard. You then enter passwords with auto-type or by hand. On Linux with X11, text you select in an input field can still be read. |
| Keep the window out of screenshots, recordings and shared screens | On | Not available on Linux. It does not help against a camera or a program with administrator rights. |
| Delete offline copies not renewed for | Never | Whoever steals a copy can try master passwords without limit. |

## Unlock with a PIN or Windows Hello

After the app has locked, a PIN or, on Windows, Windows Hello can open your accounts again. Set them up in the app's settings. The PIN has 4 to 12 digits, works until you close the app and is discarded after five wrong attempts. Windows Hello accepts your face, your fingerprint or your Windows Hello PIN, and it needs no installed version of the app.

The key is tied to Windows Hello. Without your confirmation, no program can read it.

> **Security:** anyone who knows your Windows Hello PIN can open OmniVault. Malicious software in your user account can show a Windows Hello prompt too, so confirm one only if you have just clicked in OmniVault.

### Also after a restart

Normally you need your master password after a restart. If you turn on **Also after a restart of OmniVault or the computer**, Windows Hello is enough. KeePass and Passbolt accounts always ask for their password, because OmniVault does not store master passwords.

> **Security:** with this option, the keys of your accounts stay on your computer, encrypted with the key behind Windows Hello. It is off by default. Leave it off if other people know your Windows Hello PIN. To delete the stored keys, turn the option off again or choose **Use the master password** on the lock screen.

The option needs a Windows Hello key that is in the TPM, the security chip found in most current computers. The app asks Windows where the key is and shows the answer in the settings. If Windows protects the key by software only, someone with a copy of your disk could try out your Windows Hello PIN. The option is therefore not available then, and the app turns it off if it was on.

An active TPM is not enough: if Windows Hello was set up before the TPM was turned on, new keys can still be protected by software only. Setting up Windows Hello again in OmniVault does not change that. You have to reset Windows Hello in Windows.

> **Security:** resetting Windows Hello deletes your PIN, face and fingerprint and, on current versions of Windows 11, [all passkeys stored in Windows](https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq). Set up another way to sign in for each of these passkeys first, and make sure that you can sign in to Windows with your password.

The [steps](https://github.com/omni-vault/OmniVault-Desktop#moving-windows-hello-into-the-tpm) are in the repository. They have worked on one computer with Windows 11, but Microsoft does not document that they move the key, so check the result in the app's settings.

### Entries that ask for the master password

Some entries ask for the master password before they open. You can let Windows Hello answer instead, separately for each account: enter the master password once and tick **From now on, accept Windows Hello instead for this account**. Exports do not accept Windows Hello.

> **Security:** the extra question then protects these entries only as well as your Windows Hello PIN. You can turn this off for each account in the settings.

Setting up, locking and unlocking have been tried on Windows 11. So has moving the key into the TPM. The restart option with such a key and the protected entries have not been tested on Windows yet.

## Platforms

The app is developed and tested on Linux. It can also be built for Windows, where it is less tested. On macOS it is untested.

## Get it

There are no official downloads yet. You need [Rust](https://www.rust-lang.org/tools/install) and, on Linux, the WebKitGTK development packages listed in the [repository](https://github.com/omni-vault/OmniVault-Desktop#build-and-measure-linux). Then run:

```
git clone https://github.com/omni-vault/OmniVault-Desktop.git
cd OmniVault-Desktop
cargo build --release -p omnivault-app -p omnivault-host --features omnivault-app/custom-protocol
```

The two finished programs are in `target/release`. [Build targets](build-targets.md#desktop-app) lists the systems it is built for. Please [report what does not work](https://github.com/omni-vault/OmniVault-Desktop/issues).
