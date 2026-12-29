title: Questions and answers
description: Short answers about the OmniVault app and extension: cost, accounts, offline use, mobile, safety and its relation to the password managers.
---
## Is OmniVault a password manager?

Not by itself. It has no vault of its own. It is one interface for the password managers you already use, and your entries stay with them.

## Do I need the app, the extension or both?

One is enough. The extension fills logins on websites, and the app gives you a window of its own, opens KeePass files and types into other programs. See [App, extension or both](app-or-extension.md).

## What does it cost?

Nothing. OmniVault is open source under the Mozilla Public License 2.0. Some features need a paid plan at your password manager, such as attachments in the Bitwarden cloud or the command-line program of Proton Pass.

## Do I need an OmniVault account?

No. There is none.

## Does it replace the official extension?

For everyday searching and filling, it can. Keep access to the official app or website for what OmniVault leaves out, such as account settings, inviting people and billing. If two extensions offer to fill the same field, turn that off in one of them.

## Is it affiliated with Bitwarden, 1Password or the others?

No. OmniVault is an independent project. It is neither made nor endorsed by the password managers it supports.

## Does it work offline?

The app does: it keeps an encrypted copy of Bitwarden and Vaultwarden accounts that you can read without a connection. The extension keeps no copy, so signing in to a server needs one. KeePass, pass and gopass work with data on your computer anyway.

## Is there a version for phones?

No. OmniVault runs in desktop browsers and as an app for Windows and Linux.

## Does it work in Safari?

No. The extension supports Firefox and Chromium-based browsers such as Chrome, Edge and Brave.

## What happens to my entries if I remove OmniVault?

Nothing. They stay in your password managers. Removing the extension deletes the settings it kept in your browser. The app's [files](desktop.md#what-it-stores-on-your-computer) stay until you delete them. A KeePass file or a password store on your computer is your vault itself, so keep it.

## Can it move everything from one manager to another?

Logins and notes, yes. What else comes along depends on both managers. OmniVault tells you what the target cannot store before it starts. See [Move to another password manager](tools.md#move-to-another-password-manager).

## Has it been audited?

No. See [Security model](security.md#review-it-yourself).
