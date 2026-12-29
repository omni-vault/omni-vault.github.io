title: Supported password managers
nav: Password managers
description: Which password managers the OmniVault desktop app and browser extension support, and what works with each.
---
The app and the extension connect to each password manager in the way that manager allows: directly to its server, through its official program on your computer, or by opening its files.

| Password manager | Desktop app | Browser extension |
|---|---|---|
| [Bitwarden](bitwarden.md) (bitwarden.com, bitwarden.eu) | Read and change | Read and change |
| [Vaultwarden](bitwarden.md) and self-hosted Bitwarden | Read and change | Read and change |
| [Passbolt](passbolt.md) v4 and v5 | Read and change | Read and change |
| [HashiCorp Vault, OpenBao](vault.md) (KV version 2) | Read and change | Read and change |
| [Psono](psono.md) | Read and change | Read, change logins and notes |
| [pass, gopass](helper.md#pass-and-gopass) | Read and change | Read and change, with the helper |
| [1Password](helper.md#1password) | Read and change, with `op` | Read and change, with the helper and `op` |
| [LastPass](helper.md#lastpass) | Read and change, with `lpass` | Read and change, with the helper and `lpass` |
| [Dashlane](helper.md#dashlane) | Read, with `dcli` | Read except cards, with the helper and `dcli` |
| [Proton Pass](helper.md#proton-pass) | Import only | Read and change, with the helper and `pass-cli` |
| [KeePass files](desktop-accounts.md#keepass-files) (`.kdbx`) | Read and change (KDBX 4) | Import only |
| [KeePassXC](keepassxc.md) while it is running | No | Logins, through its browser integration |

The guides for each manager describe the extension. [Accounts in the app](desktop-accounts.md) has the notes for the app.

If yours is missing, you can still [import an export file](import-export.md) into one of these accounts.

## What works with each manager

Not every manager can store or hand out everything. In the extension, these are the differences people notice most:

| Feature | Available with |
|---|---|
| Create and use [passkeys](passkeys.md) on websites | Bitwarden, Vaultwarden |
| Notes | All except pass, gopass and KeePassXC |
| Change one-time code (TOTP) secrets | Bitwarden, Vaultwarden, Passbolt, Vault and OpenBao, Psono, pass, gopass, 1Password |
| Create and edit cards and identities | Bitwarden, Vaultwarden, 1Password |
| Download attachments | Bitwarden, Vaultwarden, 1Password, LastPass, Proton Pass |
| Upload attachments | Bitwarden, Vaultwarden |
| Restore from the trash in OmniVault | Bitwarden, Vaultwarden, Vault and OpenBao, Psono |
| Share entries | Passbolt (people and groups), Bitwarden and Vaultwarden (organizations) |

Favorites work everywhere. Where the manager has none of its own, OmniVault remembers them in your browser.

## How well each one is tested

Bitwarden's protocol is tested against a real Vaultwarden server, and Passbolt, OpenBao, Psono, pass and gopass against the real software. 1Password, LastPass, Dashlane, Proton Pass and KeePassXC are tested against simulated programs because the real ones need an account or a desktop session. If you use one of those, keep the official app at hand and [report anything odd](contribute.md#report-a-problem).

The [feature list](https://github.com/omni-vault/OmniVault/blob/main/FEATURES.md) has the details for the extension, the [README](https://github.com/omni-vault/OmniVault-Desktop#accounts) those for the app.
