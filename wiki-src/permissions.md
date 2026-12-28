title: Browser permissions
description: Why OmniVault asks for each browser permission, when it asks, and what still works without it.
---
OmniVault starts with few permissions and asks for more only when a feature needs them.

## From the start

| Permission | Used for |
|---|---|
| Access to bitwarden.com and bitwarden.eu | Signing in to Bitwarden's cloud |
| The current tab, when you use OmniVault on it | Finding matching logins, filling them and scanning a QR code |
| Storage | Settings, and the unlocked session in memory |
| Clipboard (write only) | Copying and clearing values; OmniVault never reads your clipboard |
| Idle state and alarms | Locking, clearing the clipboard and automatic sync |
| Context menu | The two right-click entries |

## Only when you need them

| Permission | Asked when | Without it |
|---|---|---|
| Your own server's address | You add a self-hosted account | That account cannot connect |
| All websites | You turn on a [website feature](fill.md#turn-on-the-website-features) | You can still fill from the popup, by shortcut and by right-click |
| Native applications | You connect an account that uses the [helper](helper.md) or KeePassXC | Those accounts cannot connect |
| Cookies | You enter a second factor for [Passbolt](passbolt.md#second-factor) | Passbolt asks for the code more often |
| `*.blob.core.windows.net` | You upload a file to Bitwarden's cloud | No uploads there |
| `api.pwnedpasswords.com` | You start the [breach check](tools.md#find-duplicates-and-weak-passwords) | The other password checks still work |

You can withdraw these at any time in your browser's settings for the extension.

> **Security:** if you no longer use a feature, withdraw its permission. Turning the feature off in OmniVault does not take the permission back.
