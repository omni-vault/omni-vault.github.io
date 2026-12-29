title: App, extension or both
description: What the OmniVault desktop app and browser extension each do best, what only one of them can do, and how they work together.
---
The desktop app and the browser extension are two ways to the same password managers. Each works on its own.

- **Take the extension** if you mostly sign in to websites. It knows the address of the page, fills the form and handles passkeys.
- **Take the app** if you want your entries outside the browser, use KeePass files or need logins in other programs.
- **Take both** if you want to keep accounts out of the browser and still fill their logins there. You then confirm each login in the app. See [Connect app and extension](connect.md).

## Compare them

| | Desktop app | Browser extension |
|---|---|---|
| Runs on | Windows and Linux | Chrome, Edge, Brave and other Chromium browsers, Firefox 140 or later |
| Search, create, edit, copy, move and mirror entries | Yes | Yes |
| Import and export files | Yes | Yes |
| Generate and check passwords | Yes | Yes |
| Fill logins on websites | Through the connected extension | Yes |
| Type logins into other programs | [Auto-type](desktop-autotype.md) | No |
| Sign in to websites with passkeys | No, only show and keep them | [Yes](passkeys.md) |
| Open KeePass files (`.kdbx`) | Yes | Import only |
| KeePassXC while it is running | No | [Yes](keepassxc.md) |
| Proton Pass | Import only | [Yes](helper.md#proton-pass) |
| pass, gopass, 1Password, LastPass, Dashlane | Without a helper | With the [local helper](helper.md) |
| Bitwarden without a connection | Read-only copy | No |
| Unlock without the master password | [PIN or Windows Hello](desktop-unlock.md) | [PIN or your device](accounts.md#lock-and-unlock) |

The app and the extension keep separate accounts and settings. An account you add to one does not appear in the other.

> **Security:** every program that holds an unlocked account is one more place where it can be read. If you use both, add each account only where you need it.
