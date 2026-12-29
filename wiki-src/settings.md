title: Settings and shortcuts of the extension
nav: Settings and shortcuts
description: All settings of the OmniVault extension with their defaults, and the keyboard shortcuts.
---
The app has its own [security settings](desktop-settings.md).

Open the settings with the gear at the top of OmniVault. Changes are saved immediately.

## Settings and their defaults

| Setting | Default |
|---|---|
| Language | Your browser's language |
| Clicking the OmniVault icon opens | Popup |
| Lock after inactivity | 15 minutes |
| Lock when the computer locks | On |
| Clear copied passwords from the clipboard after | 30 seconds |
| Copy the verification code (TOTP) after filling in a login | Off |
| PIN and device unlock | Not set up |
| Show an OmniVault button in login fields | Off |
| Offer to save new logins and updated passwords | Off |
| Create passkeys with OmniVault and sign in with them | Off |
| Sync unlocked accounts | Off |

The interface is available in English, German, Spanish, French, Italian, Portuguese (Brazil), Simplified Chinese and Japanese.

Settings belong to this browser profile. OmniVault does not sync them.

## What the settings mean for your security

| Setting | If you change it |
|---|---|
| Lock after inactivity | A longer time leaves your vaults open longer when you walk away. [More](accounts.md#lock-and-unlock) |
| Lock when the computer locks | When off, OmniVault stays unlocked behind the lock screen until its own time runs out |
| Clear copied passwords from the clipboard after | A longer time gives other programs more time to read them. [More](fill.md#find-an-entry) |
| Copy the verification code (TOTP) after filling in a login | Puts a code on the clipboard each time you fill such a login |
| PIN and device unlock | Keeps a sealed copy of the session in memory while locked. [More](security.md#pin-and-device-unlock) |
| The three options under **On websites** | OmniVault gets access to all websites. [More](fill.md#turn-on-the-website-features) |
| Clicking the OmniVault icon opens | An open sidebar can be read by people looking at your screen |
| Sync unlocked accounts | [Mirror rules](tools.md#mirror-one-account-to-another) then run without a click |

## Keyboard shortcuts

| Action | Windows, Linux | macOS |
|---|---|---|
| Open OmniVault | `Alt+Shift+O` | `Alt+Shift+O` |
| Fill the login for this site | `Ctrl+Shift+L` | `⌘+Shift+L` |

To change them, open `chrome://extensions/shortcuts` in a Chromium browser. In Firefox, open the add-ons page and choose *Manage Extension Shortcuts* from the gear menu. The settings show the shortcuts that are active now. If one says **Not set**, another extension or your browser probably uses the same keys.

In OmniVault itself, `Esc` goes back one view.
