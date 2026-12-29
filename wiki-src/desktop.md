title: The desktop app
nav: Get to know the app
description: What the OmniVault desktop app does, how to get started with it, what it stores and what it cannot do yet.
---
The OmniVault desktop app shows the entries of several password managers in a window of its own, outside the browser. A keyboard shortcut shows and hides it, `Ctrl+Shift+Space` unless you change it.

> **The app is new.** It has not been independently reviewed. Keep another way into your important vaults.

## Start

1. [Install the app](desktop-install.md).
2. [Add your first account](desktop-accounts.md).
3. Set up a [PIN or Windows Hello](desktop-unlock.md) if you do not want to enter your master password every time.
4. If you also use the extension, [connect the two](connect.md).

## When you close the window

The app keeps running in the tray, next to the clock. On Windows its icon may be behind the small arrow. A click on the icon opens the window again, and a right click lets you quit. The first time you close the window, the app explains this and offers **Quit instead**. You can change your choice in the settings.

> **Security:** in the tray, open accounts stay unlocked until OmniVault locks them after the time in the settings, or until you lock it.

## What it can do

- Search, create, edit, copy and move entries across accounts, and mirror them with rules
- Show one-time codes, attachments and password history
- Type logins into other programs with [auto-type](desktop-autotype.md)
- Fill logins in your browser, once you have [connected the extension](connect.md)
- Generate passwords and check them for weakness, reuse and known breaches
- Import and export files

> **Security:** exports, mirrors, sharing and one-time codes have the same consequences as in the extension. See [Import and export](import-export.md#export-your-entries) and [Copy, move, mirror and check](tools.md#mirror-one-account-to-another). Before an export, the app asks for the password of every account in it, or, for accounts without a password, for your PIN if one is set. After five wrong attempts it locks everything.

## What it cannot do yet

- Sign in with passkeys. They can be shown, kept and copied.
- Use Touch ID or other fingerprint readers outside Windows Hello.

## What it stores on your computer

The app keeps its files in `%APPDATA%\OmniVault` on Windows and in `~/.config/omnivault` on Linux:

- the list of your accounts, without passwords, and settings such as the language, all readable
- your [security settings and confirmations](desktop-settings.md#how-the-settings-are-protected), mirror rules and the programs you confirmed for auto-type, all encrypted
- offline copies of Bitwarden and Vaultwarden accounts, with the contents of the entries encrypted; the names of your organizations, for example, are readable
- the keys for connected browsers and, if you set them up, for the PIN and Windows Hello, all encrypted

It also keeps one key in the Windows Credential Manager or the Linux keyring. The [privacy policy](/privacy.html) has the complete list.

The app has no telemetry and talks only to your password managers, to Have I Been Pwned if you start the check for known breaches, and to GitHub if you let it [look for updates](desktop-settings.md#updates).

## Platforms

The app is developed and tested on Linux. It also runs on Windows, where it is less tested. On macOS it is untested. [Build targets](build-targets.md#desktop-app) has the details.
