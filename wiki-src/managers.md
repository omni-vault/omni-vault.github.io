title: Supported password managers
nav: Overview
description: Which password managers OmniVault supports, how it connects to them and what works with each.
---
OmniVault connects to each password manager in the way that manager allows: directly to its server, or through its official program on your computer.

| Password manager | Connection | Read | Change |
|---|---|---|---|
| [Bitwarden](bitwarden.md) (bitwarden.com, bitwarden.eu) | Direct | Yes | Yes |
| [Vaultwarden](bitwarden.md) and self-hosted Bitwarden | Direct | Yes | Yes |
| [Passbolt](passbolt.md) v4 and v5 | Direct | Yes | Yes |
| [HashiCorp Vault, OpenBao](vault.md) (KV version 2) | Direct | Yes | Yes |
| [Psono](psono.md) | Direct | Yes | Logins and notes |
| [pass](helper.md#pass-and-gopass) | Local helper and `pass` | Yes | Yes |
| [gopass](helper.md#pass-and-gopass) | Local helper and `gopass` | Yes | Yes |
| [1Password](helper.md#1password) | Local helper and `op` | Yes | Yes |
| [LastPass](helper.md#lastpass) | Local helper and `lpass` | Yes | Yes |
| [Dashlane](helper.md#dashlane) | Local helper and `dcli` | Yes, except cards | No |
| [Proton Pass](helper.md#proton-pass) | Local helper and `pass-cli` | Yes | Yes |
| [KeePassXC](keepassxc.md) | KeePassXC's browser integration | Logins | Logins |

If yours is missing, you can still [import an export file](import-export.md) into one of these accounts.

## What works with each manager

Not every manager can store or hand out everything. These are the differences people notice most:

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

Bitwarden's protocol is tested against a real Vaultwarden server, and Passbolt, OpenBao, Psono, pass and gopass against the real software. 1Password, LastPass, Dashlane, Proton Pass and KeePassXC are tested against simulated programs, because the real ones need an account or a desktop session. If you use one of those, keep the official app at hand and [report anything odd](contribute.md#report-a-problem).

The [feature list](https://github.com/omni-vault/OmniVault/blob/main/FEATURES.md) has the details for every feature.
