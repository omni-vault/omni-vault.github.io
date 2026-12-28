title: Security model
description: What OmniVault protects, what it stores, how PIN and device unlock work, and what it cannot protect you from.
---
This page explains the design in plain terms. The complete list of what is stored and sent is in the [privacy policy](/privacy.html).

## The basics

- **No servers of our own.** OmniVault talks to your password manager and to nothing else, apart from the breach check if you allow it. There is no telemetry.
- **Decryption on your computer.** Vaults are decrypted in the browser or by the manager's own program.
- **Master passwords are never stored.** Decrypted keys are kept in the browser's session memory. They are gone when you lock OmniVault or close the browser.
- **Nothing is filled without you.** Websites do not learn which entries you have, and get a login only after you ask for it.
- **Established cryptography.** OmniVault uses the browser's own functions and well-known open-source libraries, listed in the [third-party notices](https://github.com/omni-vault/OmniVault/blob/main/THIRD_PARTY_NOTICES.md). It contains no code from the official password manager apps.

## What stays in your browser

After a restart, OmniVault still has your account settings (such as server address and email address), your preferences, mirror rules, and for Passbolt your private key in its passphrase-protected form. It has no vault contents, no master passwords and no sign-in tokens.

To recognize a site with a passkey while an account is locked, OmniVault stores salted hashes of those websites, not the addresses.

## PIN and device unlock

When OmniVault locks all accounts, automatically or with the lock button, it can keep your session as a sealed copy in memory. The seal opens with your PIN or with your device.

- The PIN itself is not stored. Five wrong attempts discard the sealed copy, which is why a short PIN is enough.
- With device unlock, Windows Hello, Touch ID, your phone or a security key releases the secret only after verifying you.
- The sealed copy is never written to disk. After a browser restart, only your master password opens the account.

## What your choices change

Most risks depend on how you use OmniVault. Each guide has a note marked **Security** next to the feature it is about. These matter most:

| Choice | What to consider |
|---|---|
| Time until OmniVault locks, PIN, device unlock | [Add and unlock accounts](accounts.md#lock-and-unlock) |
| Copying instead of filling | [Clipboard](fill.md#find-an-entry) |
| Access to all websites | [Website features](fill.md#turn-on-the-website-features) |
| One-time codes next to passwords | [Add a one-time code](items.md#add-a-one-time-code) |
| Passkeys in a vault | [Create a passkey](passkeys.md#create-a-passkey) |
| Unencrypted export files | [Export your entries](import-export.md#export-your-entries) |
| Mirroring between accounts | [Mirror one account to another](tools.md#mirror-one-account-to-another) |
| Programs that stay signed in | [The local helper](helper.md) |
| All settings at a glance | [Settings](settings.md#what-the-settings-mean-for-your-security) |

## Changed servers

For Passbolt and Psono, OmniVault remembers the server's key from the first sign-in and refuses to continue if it changes. For the other managers it relies on the `https` connection.

## What OmniVault cannot protect you from

- **Malicious software on your computer.** A program running under your user account can read what your browser holds while OmniVault is unlocked.
- **A changed web page.** Once a login is filled in, the website has it.
- **Someone at your unlocked computer.** Keep the automatic lock on.
- **Losing your master password.** OmniVault cannot recover it. Only your password manager may be able to help.

One more thing is worth weighing: while several accounts are unlocked, one place gives access to all of them. If an account needs to be kept apart, leave it locked or do not add it.

## Review it yourself

OmniVault is a young open-source project and has not had an independent security audit. The [source code](https://github.com/omni-vault/OmniVault) is public, and [release packages can be reproduced](install.md#check-a-release).

## Report a vulnerability

Please report security problems privately through [GitHub's security advisories](https://github.com/omni-vault/OmniVault/security/advisories/new), not in a public issue. This is also the right place for problems in the desktop app.
