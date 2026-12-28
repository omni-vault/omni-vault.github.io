title: Passbolt
description: Connect a Passbolt v4 or v5 server to OmniVault, stay signed in with a second factor, and share entries.
---
OmniVault talks to your Passbolt server directly and does the OpenPGP encryption in your browser. It supports Passbolt v4 and v5, including encrypted metadata.

## Connect

You need three things:

- the full address of your server, starting with `https://`
- your user ID
- your private key, which you saved as the *recovery kit* when you set up Passbolt

Choose **Add account → Passbolt**, enter the address and the user ID, and load the key file with **Load recovery kit …**. Unlock with your passphrase. OmniVault keeps the private key in the passphrase-protected form it came in and never stores the passphrase.

On the first sign-in OmniVault remembers your server's key. If that key ever changes, OmniVault refuses to sign in. If you did not expect a change, ask your administrator before you do anything else.

## Second factor

An authenticator app and YubiKey OTP work. Duo does not work with Passbolt yet.

Passbolt sessions are short, usually five minutes. To stay signed in, use one of these:

- **Allow the cookies permission** when OmniVault asks for it. OmniVault then renews the session by itself. It reads and deletes only Passbolt's own session cookie. This needs `https`.
- **Tick "Remember the second factor for 30 days".** This also applies to the Passbolt web app in the same browser.

Without either, OmniVault asks for the code again when the session ends.

> **Security:** both options trade some protection for comfort. The cookies permission covers all sites OmniVault may access, although OmniVault uses it only for the Passbolt cookie. Remembering the second factor means that for 30 days your key and passphrase are enough in this browser. Do not use it on a shared computer.

## Share

Open an entry and choose **Share …** to give people or groups access or to change it. Folders can be shared too. The change is passed on to the entries you own inside the folder.

> **Security:** new members of a group you share with get access too. Removing someone's access does not take back a password they have already seen, so change it.

## Good to know

- Notes without a password and custom fields need Passbolt v5 with encrypted metadata, which an administrator turns on.
- Passbolt has no trash. Deleting an entry is permanent.
- Passbolt cannot store passkeys.
