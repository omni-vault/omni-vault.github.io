title: Accounts in the extension
nav: Accounts
description: Connect your password managers to the OmniVault extension, keep several accounts apart, and lock and unlock them.
---
These steps are for the browser extension. For the app, see [Accounts in the app](desktop-accounts.md).

## Add an account

1. Click the OmniVault icon in your toolbar.
2. Click the plus sign (**New**) at the top right and choose **Add account**.
3. Pick your password manager and fill in the form.

What the form asks for depends on the manager:

| Password manager | What you need |
|---|---|
| [Bitwarden, Vaultwarden](bitwarden.md) | Email address, server and master password |
| [Passbolt](passbolt.md) | Server address, user ID, private key and its passphrase |
| [HashiCorp Vault, OpenBao](vault.md) | Server address, and a token or a username and password |
| [Psono](psono.md) | Server address, username and password |
| [pass, gopass, 1Password, LastPass, Dashlane, Proton Pass](helper.md) | The manager's own command-line tool and the OmniVault helper |
| [KeePassXC](keepassxc.md) | KeePassXC with browser integration turned on |

For a self-hosted server, your browser asks once whether OmniVault may access that address. For the managers that run through a program on your computer, it asks for permission to communicate with native applications.

> **Security:** enter server addresses with `https://`. OmniVault also accepts `http://` for test servers, but then others on the network can read or change what is sent.

## Use several accounts

You can add as many accounts as you like, including several of the same manager. Give each one a name, a short badge and a color, so that you can tell its entries apart in the list.

To change or remove an account later, open **Settings** and scroll to **Accounts**. Removing an account deletes only what OmniVault stored about it. The data in your password manager stays.

## Lock and unlock

OmniVault locks itself after 15 minutes without activity and when your computer locks. The lock button at the top locks all accounts immediately. When the browser closes, everything is locked as well.

You can change both rules under **Settings → Security**.

> **Security:** while an account is unlocked, anyone at your computer can use it. A longer time or **Never** makes that window larger. With **Never**, OmniVault stays open until you lock it or close the browser, unless it also locks with the computer.

After an automatic lock, or when you lock everything with the lock button, there are two faster ways to get back in. Both are optional and set up under **Settings → Security**:

- **PIN:** 4 to 12 digits. After five wrong attempts the PIN no longer works and you need your master password.
- **Your device:** Windows Hello, Touch ID, your phone or a security key. This is available in Chrome and other Chromium browsers. Firefox does not let extensions create the passkey that is needed for it.

Neither survives a browser restart, and neither opens an account that you locked on its own from its menu. In both cases you sign in with your master password.

> **Security:** with a PIN or device unlock, a sealed copy of your session stays in memory while OmniVault is locked. Without them, locking discards the session. Choose a PIN that people around you cannot guess, and not the one of your phone or bank card. Anyone who can pass your device's own check, such as a second fingerprint stored there, can also use device unlock. [Security model](security.md#pin-and-device-unlock) explains why.

## Sync

OmniVault loads an account when you unlock it. To pick up changes made elsewhere, open the account's menu and choose **Sync now**, or let OmniVault do it regularly with **Settings → Sync unlocked accounts**. Automatic sync is off by default.
